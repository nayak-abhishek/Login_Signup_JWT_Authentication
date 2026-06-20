import { useState } from "react";

const useAuth = () => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);

  return { isAuthenticated, setIsAuthenticated };
};

export default useAuth;