import { createContext, useState, useContext } from "react";

export const AuthContext = createContext(null)
export function AuthProvider({children}){

const [user, setuser] = useState(null);
const [accessToken, setaccessToken] = useState(null);
return(
    <AuthContext.Provider 
    value={{
        user,
        setuser,
        accessToken,
        setaccessToken

    }}
    >
        {children}
    </AuthContext.Provider>
)
}
export const useAuth = () =>{
    const context = useContext(AuthContext)
    if(!context){
        throw new Error("useAuth must be used in AuthProvider");
        
    }
    return context
}

export default AuthContext