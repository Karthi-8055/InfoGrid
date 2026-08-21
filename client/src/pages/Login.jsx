import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const BACKEND_URL = "https://infogrid-backend.onrender.com";

  const handleLogin = async () => {

    console.log("Login button clicked");

    try {
      const res = await axios.post(
        `${BACKEND_URL}/auth/login`,
        {
          email,
          password
        }
      );

      console.log(res.data);

      localStorage.setItem("token", res.data.token);

      navigate("/departments");

    } catch (error) {
      console.log(error);
      alert("Login Failed");
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">

      <div className="bg-white p-10 rounded-2xl shadow-xl w-96">

        <h2 className="text-2xl font-bold mb-6 text-center">
          Login
        </h2>

        <input
          type="email"
          placeholder="College Email"
          className="w-full border p-2 rounded mb-4"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full border p-2 rounded mb-6"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={handleLogin}
          className="w-full bg-blue-500 text-black font-bold p-2 rounded hover:bg-blue-600"
        >
          Login
        </button>

      </div>

    </div>
  );
}

export default Login;