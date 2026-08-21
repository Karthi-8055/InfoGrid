import { Link } from "react-router-dom";
import bgImage from "../assets/college.jpg";

function Home() {
  return (
    <div className="relative h-screen w-full">

      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center pointer-events-none"
        style={{ backgroundImage: `url(${bgImage})` }}
      ></div>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/20 pointer-events-none"></div>

      {/* Top Right Buttons */}
      <div className="absolute top-6 right-10 flex gap-4 z-20">
        
        <Link to="/login">
          <button className="px-6 py-2 bg-white text-black rounded-full font-medium hover:bg-gray-200 transition">
            Login
          </button>
        </Link>

        <Link to="/register">
          <button className="px-6 py-2 bg-blue-600 text-white rounded-full font-medium hover:bg-blue-700 transition">
            Register
          </button>
        </Link>

      </div>

      {/* Center Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white">
        <h1
          className="text-6xl font-bold tracking-wide"
          style={{ textShadow: "2.5px 2.5px 0px black" }}
        >
          InfoGrid
        </h1>

        <p className="mt-6 text-xl text-amber-300">
          Smart Announcement System for OUR Campus
        </p>
      </div>

    </div>
  );
}

export default Home;