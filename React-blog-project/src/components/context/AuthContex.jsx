import { createContext, useState, useContext } from "react";

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [auth, setAuth] = useState(() => {
    const stringifyBlogData = window.localStorage.getItem("blogData");
    if (stringifyBlogData) {
      const blogData = JSON.parse(stringifyBlogData);
      return blogData.user || blogData; // Flexible - handles both structures
    }
    return null;
  });

  return <AuthContext.Provider value={auth}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const auth = useContext(AuthContext);
  return auth;
};
