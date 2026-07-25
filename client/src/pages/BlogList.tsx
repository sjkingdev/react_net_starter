import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { getPosts } from "../api/blogApi";
import type { BlogPost } from "../types/BlogPost";


export default function BlogList(){

    const [posts,setPosts] =
        useState<BlogPost[]>([]);


    useEffect(()=>{

        getPosts()
            .then(setPosts);

    },[]);



    return (

        <main>

            <h1>
                Blog
            </h1>


            {
                posts.map(post => (

                    <article key={post.id}>


                        <h2>

                            <Link
                                to={`/blog/${post.id}`}
                            >
                                {post.title}
                            </Link>

                        </h2>


                        {/* <p>
                            {post.content.substring(0,150)}
                            ...
                        </p> */}


                        <small>
                            By {post.author}
                        </small>


                    </article>

                ))
            }


        </main>

    );
}