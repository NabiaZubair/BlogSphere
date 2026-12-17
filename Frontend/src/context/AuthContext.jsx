import { createContext, useContext, useState, useCallback, useEffect } from "react";
import api,{ refreshSession, setAccessToken } from "../api/axios";

export const authContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    //to check that browser has a valid sesion 
    const [loading, setLoading] = useState(true);


    useEffect(() => {
        let active = true;
        (async () => {
            try {
                await refreshSession();
                const { data } = await api.get("/auth/get-me");
                if (active) setUser(data.user)
            } catch {
                if (active) setUser(null)
            } finally {
                if (active) setLoading(false)
            }
        })();
        return () => {
            active = false;
        }
    }, []);

    useEffect(() => {
        const onLogout = () => setUser(null);
        window.addEventListener("auth:logout", onLogout);
        return () => window.removeEventListener("auth:logout", onLogout);
    }, []);

    const handleAuthSuccess = useCallback((data) => {
        setAccessToken(data.accessToken);
        setUser(data.user);
    }, []);

    const login = useCallback(
        async (email, password) => {
            const { data } = await api.post("/auth/login", { email, password });
            handleAuthSuccess(data);
            return data.user;
        },
        [handleAuthSuccess]
    )

    const logout = useCallback(async () => {
        try {
            await api.post("/auth/logout");
        }
        finally {
                setAccessToken(null);
                setUser(null);
            }
    },[]);
    const value={
        user,loading,
        isAuthenticated:Boolean(user),
        isAdmin:user?.role==="admin",
        login,logout,handleAuthSuccess
    }
    return <authContext.Provider value={value}>{children}</authContext.Provider>;
}
export function useAuth(){
    const context=useContext(authContext);
    if(!context) throw new Error("useAuth must be used inside <AuthProvider>");
    return context;
}