import { Navigate,Outlet,useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx"

export function ProtectedRoute(){
    const {user,loading}=useAuth();
    const location=useLocation();
    if(loading) return <p>Loading...</p>
    if(!user){
        return <Navigate to="/login" replace state={{from:location}} />;
    }
       return <Outlet />;
}

export function AdminRoute(){
    const {user,loading}=useAuth();
    if(loading) return <p>loading ...</p>;
    if(!user) return <Navigate to="/login" replace />;
    if(user.role !=="admin") return <Navigate to="/" replace />
    return <Outlet />;
}

export function GuestRoute(){
    const{user,loading}=useAuth();
    const location=useLocation();
    if(loading) return <p>Loading.....</p>;
    if(user){
        return <Navigate to={location.state?.from?.pathname||"/"} replace />;
    }
    return <Outlet />;
}