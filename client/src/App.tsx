import {
    BrowserRouter,
    Routes,
    Route
} from "react-router-dom";

import MainLayout from "./layouts/MainLayout";

import Home from "./pages/Home";
import About from "./pages/About";
import BlogList from "./pages/BlogList";
import BlogPost from "./pages/BlogPost";
import Login from "./pages/Login";
import Admin from "./pages/admin/Admin";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {

    return (
        <BrowserRouter>

    <MainLayout>

        <Routes>

            <Route 
                path="/"
                element={<Home />}
            />

            <Route
                path="/about"
                element={<About />}
            />

            <Route
                path="/blog"
                element={<BlogList />}
            />

            <Route
                path="/blog/:id"
                element={<BlogPost />}
            />

            <Route
                path="/login"
                element={<Login />}
            />

            <Route
                path="/admin"
                element={
                    <ProtectedRoute>
                        <Admin />
                    </ProtectedRoute>
                }
            />

        </Routes>

    </MainLayout>

</BrowserRouter>
    );

}

export default App;