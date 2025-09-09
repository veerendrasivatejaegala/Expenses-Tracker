import React, { useState } from "react";
import { auth } from "../firebase";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";
import { Card, CardContent, TextField, Button, Typography, Stack } from "@mui/material";

function Auth() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSignup, setIsSignup] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isSignup) {
        await createUserWithEmailAndPassword(auth, email, password);
      } else {
        await signInWithEmailAndPassword(auth, email, password);
      }
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <Card sx={{ maxWidth: 400, mx: "auto", p: 2 }}>
      <CardContent>
        <Typography variant="h5" gutterBottom>
          {isSignup ? "Sign Up" : "Login"}
        </Typography>
        <form onSubmit={handleSubmit}>
          <Stack spacing={2}>
            <TextField
              label="Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              fullWidth
            />
            <TextField
              label="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              fullWidth
            />
            <Button type="submit" variant="contained">
              {isSignup ? "Sign Up" : "Login"}
            </Button>
            <Button onClick={() => setIsSignup(!isSignup)} color="secondary">
              {isSignup ? "Already have an account? Login" : "New user? Sign Up"}
            </Button>
          </Stack>
        </form>
      </CardContent>
    </Card>
  );
}

export default Auth;
