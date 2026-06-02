import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import { setApiKey } from "../utlis/auth";
import type { User } from "../types/user";
export default function Register() {
  const [email, setEmail] = useState<string>("");
  const navigate = useNavigate();

 const handleRegister = async () => {
  try {
    const response = await API.post('/auth/register', { email });
    const { apiKey } = response.data;
    setApiKey(apiKey);
    navigate("/dashboard");
  } catch (err) {
    alert("Registration failed");
  }
};

  

  return (
    <div>
      <h2>Register</h2>
      <input
        placeholder="Enter email"
        onChange={(e) => setEmail(e.target.value)}
      />
      <button onClick={handleRegister}>Register</button>
    </div>
  );
}