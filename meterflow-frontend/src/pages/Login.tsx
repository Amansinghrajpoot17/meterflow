import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import { setApiKey } from "../utlis/auth";

export default function Login() {
  const [key, setKey] = useState<string>("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    if (!key) return alert("Enter API key");

    try {
      await API.post('/auth/login', { apiKey: key });
      setApiKey(key);
      navigate("/dashboard");
    } catch (err) {
      alert("Invalid API key");
    }
  };

  return (
    <div>
      <h2>Login</h2>
      <input
        placeholder="Enter API key"
        onChange={(e) => setKey(e.target.value)}
      />
      <button onClick={handleLogin}>Login</button>
    </div>
  );
}
