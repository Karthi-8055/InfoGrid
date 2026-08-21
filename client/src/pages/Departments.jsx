import { Link, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import axios from "axios";

function Departments() {

  const navigate = useNavigate();

  const BACKEND_URL = "https://infogrid-backend.onrender.com";

  const departments = [
    { name: "Universal", path: "/universal", color: "bg-green-100 border-green-300" },
    { name: "CSE", path: "/cse", color: "bg-pink-100 border-pink-300" },
    { name: "AI-ML", path: "/aiml", color: "bg-gray-200 border-gray-400" },
    { name: "Mechanical", path: "/mech", color: "bg-blue-100 border-blue-300" },
  ];

  useEffect(() => {

    const token = localStorage.getItem("token");

    // If no token → redirect to login
    if (!token) {
      navigate("/login");
      return;
    }

    // Verify token with backend
    axios.get(`${BACKEND_URL}/auth/profile`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
    .then(res => {
      console.log("User Verified:", res.data);
    })
    .catch(err => {
      console.log("Invalid Token", err);
      localStorage.removeItem("token");
      navigate("/login");
    });

  }, [navigate]);


  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gray-100 relative flex flex-col items-center py-20">

      {/* Back Button */}
      <div className="absolute top-5 left-5">
        <button
          onClick={() => navigate("/home")}
          className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg text-sm"
        >
          Back
        </button>
      </div>

      {/* Logout Button */}
      <div className="absolute top-5 right-5">
        <button
          onClick={handleLogout}
          className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
        >
          Logout
        </button>
      </div>

      <h1 className="text-4xl font-bold text-gray-800 mb-12">
        Make Your Announcement
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 w-3/4">
        {departments.map((dept, index) => (
          <Link key={index} to={dept.path}>
            <div
              className={`p-10 rounded-2xl text-center text-2xl font-semibold shadow-md hover:shadow-xl hover:-translate-y-2 transition duration-300 cursor-pointer border ${dept.color}`}
            >
              {dept.name}
            </div>
          </Link>
        ))}
      </div>

    </div>
  );
}

export default Departments;