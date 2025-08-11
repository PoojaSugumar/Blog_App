import { useState } from "react";
import Header from "./Header";

const SidebarLayout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-[#f9f7f1]"> {/* pastel beige background */}
      {/* Reusable Header Component */}
      <Header onToggleSidebar={() => setSidebarOpen(!sidebarOpen)} />

      <div className="flex flex-1">
        {/* Sidebar */}
        <aside
          className={`bg-[#d6e8dc] shadow-lg w-64 p-4 space-y-4 h-screen fixed top-16 left-0 z-40 transition-all duration-300 ease-in-out
          ${sidebarOpen ? "block" : "hidden"} lg:block`}
        >
          <nav className="space-y-2">
            <a
              href="/"
              className="block px-4 py-2 rounded-md hover:bg-[#e6f3eb] text-gray-800 font-medium transition"
            >
              All Blogs
            </a>
            <a
              href="/create"
              className="block px-4 py-2 rounded-md hover:bg-[#e6f3eb] text-gray-800 font-medium transition"
            >
              Create Blog
            </a>
            <a
              href="/tags"
              className="block px-4 py-2 rounded-md hover:bg-[#e6f3eb] text-gray-800 font-medium transition"
            >
              Tags
            </a>
            <a
              href="/authors"
              className="block px-4 py-2 rounded-md hover:bg-[#e6f3eb] text-gray-800 font-medium transition"
            >
              Authors
            </a>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6 mt-16 lg:ml-64">{children}</main>
      </div>

      {/* Footer */}
      <footer className="bg-[#fdfcf8] border-t text-sm text-center py-4 text-muted-foreground">
        &copy; {new Date().getFullYear()} BlogApp. All rights reserved.
      </footer>
    </div>
  );
};

export default SidebarLayout;
