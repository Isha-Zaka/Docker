import { useState } from "react";
import "./App.css";

function App() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [message, setMessage] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!formData.email || !formData.password) {
      setMessage("Please enter your email and password.");
      return;
    }

    if (
      formData.email === "admin@example.com" &&
      formData.password === "admin123"
    ) {
      setMessage("Login successful!");
    } else {
      setMessage("Invalid email or password.");
    }
  };

  return (
    <main className="page-container">
      <section className="login-card">
        <div className="logo">R</div>

        <h1>Welcome Back</h1>
        <p className="subtitle">Sign in to continue to your account</p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email">Email address</label>

            <input
              id="email"
              name="email"
              type="email"
              placeholder="admin@example.com"
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>

            <input
              id="password"
              name="password"
              type="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
            />
          </div>

          <div className="form-options">
            <label className="remember-me">
              <input type="checkbox" />
              Remember me
            </label>

            <a href="#forgot-password">Forgot password?</a>
          </div>

          <button type="submit">Sign In</button>
        </form>

        {message && <p className="message">{message}</p>}

        <p className="register-text">
          Don&apos;t have an account?{" "}
          <a href="#register">Create an account</a>
        </p>

        <div className="demo-credentials">
          <strong>Demo credentials</strong>
          <span>Email: admin@example.com</span>
          <span>Password: admin123</span>
        </div>
      </section>
    </main>
  );
}

export default App;
