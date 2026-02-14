import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";


const Signup = () => {
  const [form, setForm] = useState({
    name: "",
    age: "",
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    // try {
    //   await API.post("/signup", form);
    //   alert("Signup successful ✅");
    //   navigate("/login");
    // } catch (err) {
    //   alert(err.response?.data?.message || "Signup failed");
    // }
  };

  return (
    <div className="signup-page">
      <div className="signup-card">
        <h2 className="signup-title">Create Account ✨</h2>
        <p className="signup-subtitle">Join and start managing your tasks</p>

        <form className="signup-form" onSubmit={handleSubmit}>
          <input
            className="signup-input"
            name="name"
            placeholder="Full Name"
            onChange={handleChange}
          />

          <input
            className="signup-input"
            name="age"
            type="number"
            placeholder="Age"
            onChange={handleChange}
          />

          <input
            className="signup-input"
            name="email"
            placeholder="Email Address"
            onChange={handleChange}
          />

          <input
            className="signup-input"
            name="password"
            type="password"
            placeholder="Password"
            onChange={handleChange}
          />

          <button className="signup-btn" type="submit">
            Signup
          </button>
        </form>

        <p className="signup-footer">
          Already have an account?{" "}
          <Link className="signup-link" to="/login">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;
