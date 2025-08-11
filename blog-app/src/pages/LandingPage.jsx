
import { useNavigate } from "react-router-dom";

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navbar */}
      <nav className="flex justify-between items-center p-4 shadow-md">
        <h1 className="text-2xl font-bold">BlogVerse</h1>
        <button
          onClick={() => navigate("/login")}
          className="px-4 py-2 border rounded-lg hover:bg-gray-200"
        >
          Login
        </button>
      </nav>

      {/* Hero Section */}
      <div className="flex flex-col items-center justify-center flex-1 text-center px-4">
        <h2 className="text-4xl font-bold mb-4">Your Daily Dose of Inspiration</h2>
        <p className="text-lg mb-6">
          Discover insightful blogs on tech, AI, lifestyle, and more.  
          Join our community of curious minds and storytellers.
        </p>
        <button
          onClick={() => navigate("/signup")}
          className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          Get Started
        </button>
      </div>
    </div>
  );
}
