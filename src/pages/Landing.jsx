import { Link } from "react-router-dom";

const Landing = () => {
  return (
    <div className="container center">
      <h1>Welcome to Adaptado</h1>
      <p>Simple & secure authentication UI</p>

      <div className="btn-group">
        <Link to="/login">
          <button>Login</button>
        </Link>
        <Link to="/signup">
          <button>Signup</button>
        </Link>
      </div>
    </div>
  );
};

export default Landing;
