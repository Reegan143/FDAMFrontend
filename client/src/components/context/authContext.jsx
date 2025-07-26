import { createContext, useState, useMemo } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [token, setToken] = useState(
        sessionStorage.getItem("token"));

    const login = (newToken) => {
        setToken(newToken);
    };

    const logout = () => {
        setToken(null);
    };
    const getToken = () => token ? token : sessionStorage.getItem("token");

    // Memoize the context value to prevent unnecessary re-renders
    const contextValue = useMemo(() => ({
        token,
        login,
        logout,
        getToken
    }), [token]);

    return (
        <AuthContext.Provider value={contextValue}>
            {children}
        </AuthContext.Provider>
    );
};


export default AuthContext;