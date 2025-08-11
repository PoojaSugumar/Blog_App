import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const Header = ({ onToggleSidebar }) => {
  const navigate = useNavigate();

  return (
    <header className="w-full flex items-center justify-between px-6 py-3 bg-[#b0c4c1] py-4 px-6 shadow-md border-b shadow fixed top-0 left-0 z-50 h-16">
      {/* Left: Logo + Toggle Icon */}
      <div className="flex items-center space-x-4">
        {/* Sidebar Toggle for Mobile */}
        <button
          onClick={onToggleSidebar}
          className="lg:hidden p-2 rounded-md hover:bg-gray-100"
        >
          <Menu className="h-6 w-6 text-gray-700" />
        </button>
        <h1 className="text-xl font-semibold text-[#3b3b3b]">Blog App</h1>
      </div>

      {/* Right: Navigation + Button */}
      <div className="flex items-center space-x-4">
        <nav className="hidden md:flex space-x-6 text-gray-600 text-sm">
          <a href="/" className="hover:text-blue-600">Home</a>
          <a href="/about" className="hover:text-blue-600">About</a>
          <a href="/contact" className="hover:text-blue-600">Contact</a>
        </nav>

        <Button onClick={() => navigate("/signup")} className="bg-[#eacfc4] text-[#3b3b3b] hover:bg-[#f4e1d2] transition-all shadow-md">
          Get Started
        </Button>
      </div>
    </header>
  );
};

export default Header;
