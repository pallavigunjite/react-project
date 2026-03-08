import { useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";

export default function Register() {

  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("USER");

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();

    try {

      await api.post("/api/auth/register", {
        name,
        email,
        password,
        role
      });

      alert("Registration Successful");

      navigate("/");

    } catch (error) {

      alert("Registration Failed");

    }
  };

  return (

    <div style={{ padding: "40px" }}>

      <h2>Register</h2>

      <form onSubmit={handleRegister}>

        <div>
          <input
            type="text"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <br />

        <div>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <br />

        <div>
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <br />

        <div>
          <select value={role} onChange={(e) => setRole(e.target.value)}>
            <option value="USER">USER</option>
            <option value="ADMIN">ADMIN</option>
          </select>
        </div>

        <br />

        <button type="submit">Register</button>

      </form>

      <br />

      <p>
        Already have an account? 
        <button onClick={() => navigate("/")}>Login</button>
      </p>

    </div>

  );
}