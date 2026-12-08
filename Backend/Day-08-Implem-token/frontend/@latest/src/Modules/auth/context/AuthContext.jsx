import { createContext, useState, useContext } from "react";
export const AuthContext = createContext(null);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [accessToken, setAccessToken] = useState(null);
  const [loading, setLoading] = useState(true);
  return (
    <AuthContext.Provider
      value={{
        user,
        setUser,
        accessToken
        setAccessToken,
        loading,
        setLoading,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  //iss se fayda ye hai ki
  // Authcontext ke andar jitna data hai components uss shareed data
  //ko use kar skta hai shared data like user Acesstoken etc.
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an Authprovider");
  }
  return context;
};
export default AuthContext;
