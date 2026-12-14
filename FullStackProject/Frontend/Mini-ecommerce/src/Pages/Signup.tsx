
import { useState } from "react";
import { TextField, Button, Typography } from "@mui/material";
import { Link, useNavigate } from "react-router-dom";

function Signup() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");

  async function handleSignup() {
    if (!email || !password || !confirmPassword) {
      setMessage("Please fill in all fields.");
      return;
    }

    if (password !== confirmPassword) {
      setMessage("Passwords do not match.");
      return;
    }

    try {
      const response = await fetch("http://localhost:3001/api/auth/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();

      if (response.ok) {
        alert("Successfully registered!");
        navigate("/login");
      } else {
        if (data.errors && data.errors.length > 0) {
          setMessage(
            data.errors.map((error: { message: string }) => error.message).join(", ")
          );
        } else {
          setMessage(data.message);
        }
      }
    } catch {
      setMessage("Unable to connect to the server.");
    }
  }

  return (
    <div className="login-container">
      <Typography variant="h4">Sign Up</Typography>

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

      <TextField
        label="Confirm Password"
        type="password"
        fullWidth
        value={confirmPassword}
        onChange={(e) => setConfirmPassword(e.target.value)}
      />

      <Button variant="contained" fullWidth onClick={handleSignup}>
        Sign Up
      </Button>

      <Typography color="error">{message}</Typography>

      <Typography>
        Already have an account? <Link to="/login">Login</Link>
      </Typography>
    </div>
  );
}

export default Signup;
