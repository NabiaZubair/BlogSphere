export const getErrorsMessage=(err,fallback="something went wrong. please try again.")=>{
    if(!err.response) return "Cannot reach the server. Check your Connection";

    const data=err.response.data;

    if(Array.isArray(data?.errors)&&data.errors.length){
        return data.errors
        .map((e)=>(typeof e==="string"? e:e.message))
        .filter(Boolean)
        .join(". ");
    }
    return data?.message ||fallback;
}