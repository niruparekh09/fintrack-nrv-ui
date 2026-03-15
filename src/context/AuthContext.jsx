import { TOKEN_KEY } from "@/constants/storageKeys";
import React, { useEffect, useState } from "react";

function AuthContext() {
  const [token, setToken] = useState(null);
  const [user, setUset] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem(TOKEN_KEY);
    if (token) {
      setToken(token);
    }
  }, []); // Runs only once, when component mounts

  function login(data) {
    localStorage.setItem(data.token);
  }

  function logout() {
    localStorage.clear();
  }

  return <div>AuthContext</div>;
}

export default AuthContext;
