import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

const Register = () => {
    // Q4: Implement Register form
    const [data, setData] = useState({
      email: "",
      password: "",
    });

    const handleSubmit = async (e) => {
      e.preventDefault();
      await API.post("/auth/Register", data);
      alert("Registered!");
    };

    return <div>Register Page - Student to implement</div>;
};
export default Register;