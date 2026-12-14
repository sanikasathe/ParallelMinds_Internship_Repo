
import { useState } from "react";
import { TextField, Button, Typography } from "@mui/material";
import { Link, useNavigate } from "react-router-dom";

function Login({ onLogin }: { onLogin: () => void }) {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  async function handleLogin() {
    if (!email || !password) {
      setMessage("Please enter email and password.");
      return;
    }

    try {
      const response = await fetch("http://localhost:3001/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();

      if (response.ok) {
        localStorage.setItem("token", data.token);
        localStorage.setItem("role", data.user.role);
        localStorage.setItem("loggedIn", "true");

        onLogin();
         if (data.user.role === "admin") {
           navigate("/admin/products");
       } else {
         navigate("/");
        }
      } else {
  if (data.errors && data.errors.length > 0) {
    setMessage(
      data.errors.map((error: { message: string }) => error.message).join(", ")
    );
  } else {
    setMessage(data.message);
  }}
}catch {
      setMessage("Unable to connect to the server.");
    }
    }

  return (
    <div className="login-container">
      <Typography variant="h4">Login</Typography>

      <TextField
        label="Email"
        type="email"
        fullWidth
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <TextField
        label="Password"
        type="password"
        fullWidth
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <Button variant="contained" fullWidth onClick={handleLogin}>
        Login
      </Button>

      <Typography color="error">{message}</Typography>

      <Typography>
        Don't have an account? <Link to="/signup">Sign Up</Link>
      </Typography>
    </div>
  );
}

export default Login;
