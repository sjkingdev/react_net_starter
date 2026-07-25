import { Link } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

import "../styles/Navbar.css";


function Navbar() {

    const { token, logout } = useAuth();


    return (

        <nav>

            <h2>
                <Link to="/">
                    My Blog
                </Link>
            </h2>


            <ul>

                <li>
                    <Link to="/about">
                        About
                    </Link>
                </li>


                <li>
                    <Link to="/blog">
                        Blog
                    </Link>
                </li>


                {
                    token &&

                    <>

                        <li>
                            <Link to="/admin">
                                Admin
                            </Link>
                        </li>


                        <li>
                            <button
                                onClick={logout}
                            >
                                Logout
                            </button>
                        </li>

                    </>

                }


            </ul>

        </nav>

    );
}


export default Navbar;