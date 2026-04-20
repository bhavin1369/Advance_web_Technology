import { useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const { login, currentUser } = useAuth();
  const navigate = useNavigate();
  const [data, setData] = useState({
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState({});
  const validateForm = () => {
    const newErrors = {};
    if (!data.email || data.email.trim() === "") {
      newErrors.email = "email is required";
    }
    if (!data.password || data.password.trim() === "") {
      newErrors.password = "Password is required";
    }
    return newErrors;
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setErrors(errors);
      return;
    }
      const res = await API.post("/auth/login", data);
      login(res.data.token);
      navigate("/profile");
  };
  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
    setErrors({});
  };

  return (
    <div className="login-form">
      <h2>Login Page</h2>
      <form onSubmit={handleSubmit}>
        <label>email:</label>
        <input
          type="text"
          name="email"
          placeholder="email"
          value={data.email}
          onChange={handleChange} />
        <br />

        <label>Password:</label>
        <input
          type="password"
          name="password"
          placeholder="password"
          value={data.password}
          onChange={handleChange} />
        <br />

        <button type="submit">Login</button>
      </form>
    </div>
  );
};

export default Login;
