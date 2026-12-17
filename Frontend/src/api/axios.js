import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000/api";

const api = axios.create({
    baseURL: API_URL,
    withCredentials: true,
});


let accessToken = null;

export const setAccessToken = (token) => {
    accessToken = token;
}

api.interceptors.request.use((config) => {
    if (accessToken) {
        config.headers.Authorization = `Bearer ${accessToken}`;
    }
    return config

});

let refreshPromise = null;

export const refreshSession = () => {
    if (!refreshPromise) {
        refreshPromise = axios.get(`${API_URL}/auth/refresh-token`, { withCredentials: true })
            .then(({ data }) => {
                setAccessToken(data.accessToken);
                return data.accessToken;

            }).finally(() => {
                refreshPromise=null;
            })
    }
    return refreshPromise;

}

api.interceptors.response.use(
    (response)=>response,
    async(error)=>{
        const original=error.config;
        const expired=error.response?.status===401&&error.response?.data?.code==="TOKEN_EXPIRED";
    
    if(expired&&original&&!original._retry){
        original._retry=true;
        try{
            const token=await  refreshSession();
            original.headers.Authorization=`Bearer ${token}`;
            return api(original);
        }catch(refreshError){
            setAccessToken(null);
            window.dispatchEvent(new Event("auth:logout"));
            return Promise.reject(refreshError);
        }
    }
    return Promise.reject(error);
}
)
export default api;