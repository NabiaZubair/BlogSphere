import { Link, Route, Routes } from "react-router-dom";
import { AdminRoute, GuestRoute, ProtectedRoute } from "./components/ProtectedRoute.jsx"
import Layout from "./components/Layout.jsx";
import Login from "./pages/Login.jsx"
import Register from "./pages/Register.jsx";
import VerifyEmail from "./pages/VerifyEmail.jsx";
import ForgotPassword from "./pages/ForgotPassword.jsx";
import Home from "./pages/Home.jsx";
import PostDetail from "./pages/PostDetail.jsx";
import CreatePost from "./pages/CreatePost.jsx";
import EditPost from "./pages/EditPost.jsx";
import MyPost from "./pages/MyPost.jsx";
import SavedPost from "./pages/SavedPost.jsx";
import Admin from "./pages/Admin.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Categories from "./components/Categories.jsx";
import NotFound from "./pages/NotFound.jsx";
import Explore from "./pages/Explore.jsx";





const App = () => {
    return (
        <Routes>
            <Route element={<GuestRoute />}>
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/verify-email" element={<VerifyEmail />} />
                <Route path="/forgot-password" element={<ForgotPassword />} />

            </Route>
            <Route element={<Layout />}>
                <Route path="/" element={<Home />} />
                <Route path="/explore" element={<Explore />} />
                <Route path="posts/:id" errorElement={<PostDetail />} />
                <Route element={<ProtectedRoute />}>
                    <Route path="/create-post" element={<CreatePost />} />
                    <Route path="/my-posts" element={<MyPost />} />
                    <Route path="/edit-post" element={<EditPost />} />
                    <Route path="/saved" element={<SavedPost />} />
                </Route>

                <Route element={<AdminRoute />}>
                    <Route path="/admin" element={<Admin />} >
                        <Route index element={<Dashboard />} />
                        <Route path="categories" element={<Categories />} />
                    </Route>
                </Route>
                <Route path="*" element={<NotFound />} />
            </Route>
        </Routes>



    )
}

export default App

