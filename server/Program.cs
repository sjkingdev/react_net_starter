using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;

using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;

using server.Data;
using server.Models;

var builder = WebApplication.CreateBuilder(args);


// DATABASE

builder.Services.AddDbContext<AppDbContext>(options =>
{
    options.UseNpgsql(
        builder.Configuration
        .GetConnectionString("DefaultConnection")
    );
});


// IDENTITY

builder.Services
    .AddIdentity<ApplicationUser, IdentityRole>()
    .AddEntityFrameworkStores<AppDbContext>()
    .AddDefaultTokenProviders();


// JWT

var jwtKey =
    "THIS_IS_MY_SECRET_KEY_CHANGE_IT_123456";


// builder.Services
//     .AddAuthentication()
//     .AddJwtBearer(options =>
//     {
//         options.TokenValidationParameters =
//             new TokenValidationParameters
//             {
//                 ValidateIssuer = false,

//                 ValidateAudience = false,

//                 ValidateLifetime = true,

//                 ValidateIssuerSigningKey = true,

//                 IssuerSigningKey =
//                     new SymmetricSecurityKey(
//                         Encoding.UTF8.GetBytes(jwtKey)
//                     )
//             };
//     });


// builder.Services.AddAuthorization();


builder.Services
    .AddAuthentication(options =>
    {
        options.DefaultAuthenticateScheme =
            JwtBearerDefaults.AuthenticationScheme;

        options.DefaultChallengeScheme =
            JwtBearerDefaults.AuthenticationScheme;
    })
    .AddJwtBearer(options =>
    {
        options.TokenValidationParameters =
            new TokenValidationParameters
            {
                ValidateIssuer = false,

                ValidateAudience = false,

                ValidateLifetime = true,

                ValidateIssuerSigningKey = true,

                IssuerSigningKey =
                    new SymmetricSecurityKey(
                        Encoding.UTF8.GetBytes(jwtKey)
                    )
            };
    });


builder.Services.AddAuthorization();


// CORS

builder.Services.AddCors(options =>
{
    options.AddPolicy(
        "ReactClient",
        policy =>
        {
            policy
                .AllowAnyHeader()
                .AllowAnyMethod()
                .WithOrigins(
                    "http://localhost:5173"
                );
        });
});


// OPEN API

builder.Services.AddOpenApi();



var app = builder.Build();



// DATABASE SEED ADMIN USER

using(var scope = app.Services.CreateScope())
{
    var userManager =
        scope.ServiceProvider
        .GetRequiredService<UserManager<ApplicationUser>>();


    var roleManager =
        scope.ServiceProvider
        .GetRequiredService<RoleManager<IdentityRole>>();



    const string roleName = "Admin";


    if(!await roleManager.RoleExistsAsync(roleName))
    {
        await roleManager.CreateAsync(
            new IdentityRole(roleName)
        );
    }



    const string email =
        "admin@test.com";


    const string password =
        "Admin123!";



    var existingUser =
        await userManager.FindByEmailAsync(email);



    if(existingUser == null)
    {

        var user =
            new ApplicationUser
            {
                UserName = email,

                Email = email,

                EmailConfirmed = true
            };


        var result =
            await userManager.CreateAsync(
                user,
                password
            );


        if(result.Succeeded)
        {
            await userManager.AddToRoleAsync(
                user,
                roleName
            );
        }
    }
}



// MIDDLEWARE


app.UseCors("ReactClient");


app.UseAuthentication();

app.UseAuthorization();



// AUTH LOGIN


app.MapPost(
"/api/auth/login",
async (
    LoginRequest request,
    UserManager<ApplicationUser> userManager
) =>
{

    var user =
        await userManager
        .FindByEmailAsync(
            request.Email
        );


    if(user == null)
        return Results.Unauthorized();



    var valid =
        await userManager
        .CheckPasswordAsync(
            user,
            request.Password
        );


    if(!valid)
        return Results.Unauthorized();



    var roles =
        await userManager
        .GetRolesAsync(user);



    var claims =
        new List<Claim>
        {
            new Claim(
                JwtRegisteredClaimNames.Sub,
                user.Id
            ),

            new Claim(
                JwtRegisteredClaimNames.Email,
                user.Email!
            )
        };



    foreach(var role in roles)
    {
        claims.Add(
            new Claim(
                ClaimTypes.Role,
                role
            )
        );
    }



    var key =
        new SymmetricSecurityKey(
            Encoding.UTF8.GetBytes(jwtKey)
        );



    var token =
        new JwtSecurityToken(

            claims: claims,

            expires:
                DateTime.UtcNow.AddHours(2),

            signingCredentials:
                new SigningCredentials(
                    key,
                    SecurityAlgorithms
                    .HmacSha256
                )
        );



    return Results.Ok(
        new
        {
            token =
            new JwtSecurityTokenHandler()
            .WriteToken(token)
        }
    );

});




// BLOG PUBLIC READ


app.MapGet(
"/api/blogposts",
async (
    AppDbContext db
) =>
{
    return await db.BlogPosts
        .OrderByDescending(x => x.CreatedAt)
        .ToListAsync();
});



app.MapGet(
"/api/blogposts/{id}",
async (
    int id,
    AppDbContext db
) =>
{
    var post =
        await db.BlogPosts
        .FindAsync(id);


    return post == null
        ? Results.NotFound()
        : Results.Ok(post);
});




// BLOG ADMIN CREATE


app.MapPost(
"/api/blogposts",
async (
    BlogPost post,
    AppDbContext db
) =>
{

    db.BlogPosts.Add(post);

    await db.SaveChangesAsync();

    return Results.Created(
        $"/api/blogposts/{post.Id}",
        post
    );

})
.RequireAuthorization(policy =>
{
    policy.RequireRole("Admin");
});




// BLOG ADMIN UPDATE


app.MapPut(
"/api/blogposts/{id}",
async (
    int id,
    BlogPost updatedPost,
    AppDbContext db
) =>
{

    var post =
        await db.BlogPosts.FindAsync(id);


    if(post == null)
        return Results.NotFound();



    post.Title =
        updatedPost.Title;


    post.Content =
        updatedPost.Content;


    post.Author =
        updatedPost.Author;


    post.UpdatedAt =
        DateTime.UtcNow;



    await db.SaveChangesAsync();


    return Results.Ok(post);

})
.RequireAuthorization(policy =>
{
    policy.RequireRole("Admin");
});




// BLOG ADMIN DELETE


app.MapDelete(
"/api/blogposts/{id}",
async (
    int id,
    AppDbContext db
) =>
{

    var post =
        await db.BlogPosts.FindAsync(id);



    if(post == null)
        return Results.NotFound();



    db.BlogPosts.Remove(post);


    await db.SaveChangesAsync();


    return Results.NoContent();

})
.RequireAuthorization(policy =>
{
    policy.RequireRole("Admin");
});





app.MapGet("/", () =>
{
    return new
    {
        message =
        "React Fullstack API running",

        status =
        "OK"
    };
});



if(app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}



app.Run();





record LoginRequest(
    string Email,
    string Password
);