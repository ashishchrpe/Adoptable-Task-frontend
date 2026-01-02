import { useState } from "react";
import { registerUser } from "../services/authService";

const Signup = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");
  const [showPwd, setShowPwd] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.email || !form.password) {
      setMsg("All fields are required");
      return;
    }

    setLoading(true);
    setMsg("");

    try {
      const res = await registerUser(form);
      setMsg("Registration successful ");
    } catch (err) {
      setMsg(
        err.response?.data?.message || "Registration failed "
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <h2>Signup</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="email"
          name="email"
          placeholder="Email"
          onChange={handleChange}
        />

        <div className="password-box">
          <input
            type={showPwd ? "text" : "password"}
            name="password"
            placeholder="Password"
            onChange={handleChange}
          />
          <span onClick={() => setShowPwd(!showPwd)}>
            {showPwd ? "Hide" : "Show"}
          </span>
        </div>

        <button disabled={loading}>
          {loading ? "Signing up..." : "Signup"}
        </button>
      </form>

      {msg && <p className="message">{msg}</p>}
    </div>
  );
};

export default Signup;
