import {
    useState
} from "react";

import {
    useNavigate
} from "react-router-dom";

import {
    login
} from "../api/authApi";

import {
    useAuth
} from "../auth/AuthContext";


function Login(){

    const [email,setEmail] =
        useState("");

    const [password,setPassword] =
        useState("");

    const [error,setError] =
        useState("");


    const auth = useAuth();

    const navigate = useNavigate();



    async function handleSubmit(
        e:React.FormEvent
    ){

        e.preventDefault();


        try {

            const response =
                await login({
                    email,
                    password
                });


            auth.login(
                response.token
            );


            navigate(
                "/admin"
            );


        }
        catch(err){

            console.error(err);

            setError(
                "Invalid email or password"
            );
        }

    }



    return (

        <main>

            <h1>
                Admin Login
            </h1>


            <form
                onSubmit={handleSubmit}
            >


                <div>

                    <label>
                        Email
                    </label>

                    <input
                        type="email"
                        value={email}
                        onChange={
                            e=>setEmail(
                                e.target.value
                            )
                        }
                        required
                    />

                </div>



                <div>

                    <label>
                        Password
                    </label>

                    <input
                        type="password"
                        value={password}
                        onChange={
                            e=>setPassword(
                                e.target.value
                            )
                        }
                        required
                    />

                </div>



                {
                    error &&
                    <p>
                        {error}
                    </p>
                }



                <button
                    type="submit"
                >
                    Login
                </button>


            </form>


        </main>

    );

}


export default Login;

// function Login() {
//     return <h1>LOGIN PAGE</h1>;
// }

// export default Login;