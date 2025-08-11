import { useEffect, useState } from "react";
import BlogModal from "../components/BlogModal";
import BlogCard from "../components/BlogCard";
import SidebarLayout from "../components/SidebarLayout";
import Header from "../components/Header"; 
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

const Home = () => {
  const [blogs, setBlogs] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);

  // Loading dummy blogs on first load
  useEffect(() => {
    const stored = localStorage.getItem("blogs");
    if (stored) {
      setBlogs(JSON.parse(stored));
    } else {
      const dummyBlogs = [
        {
          id: 1,
          title: "Understanding TailwindCSS",
          author: "Jane Smith",
          authorImage: "https://i.pravatar.cc/150?u=jane",
          image: "https://unsplash.com/photos/a-computer-screen-with-a-keyboard-and-a-box-with-a-logo-YOEHA0Ou8ZY",
          tags: ["Tailwind", "CSS", "Frontend"],
          content: "TailwindCSS is a utility-first CSS framework that makes styling faster...",
          createdAt: new Date().toISOString(),
        },
        {
          id: 2,
          title: "Why React is Powerful",
          author: "John Doe",
          authorImage: "https://i.pravatar.cc/150?u=john",
          image: "https://source.unsplash.com/800x400/?reactjs",
          tags: ["React", "JavaScript", "Frontend"],
          content: "React allows for reusable components and efficient DOM rendering...",
          createdAt: new Date().toISOString(),
        },
      ];
      localStorage.setItem("blogs", JSON.stringify(dummyBlogs));
      setBlogs(dummyBlogs);
    }
  }, []);
  const handleDeleteBlog = (id) => {
    const updatedBlogs = blogs.filter(blog => blog.id !== id);
    setBlogs(updatedBlogs);
    localStorage.setItem("blogs", JSON.stringify(updatedBlogs));
  };

  return (
    <SidebarLayout>
      <Header />
      

      <div className="p-6 max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-4xl font-extrabold text-gray-800 mb-4 tracking-tight">Blog Posts</h1>
          <Button
  onClick={() => setModalOpen(true)}
  className="group relative px-6 py-2 rounded-md bg-[#b4d8c3] text-gray-800 font-semibold overflow-hidden shadow-md 
             hover:bg-[#a1cbb5] transition-all duration-300 ease-in-out border-2 border-transparent hover:border-[#78bfa3]
             hover:shadow-[0_0_10px_#78bfa3]"
>
  {/* Glow animation overlay */}
  <span className="absolute inset-0 opacity-0 group-hover:opacity-10 bg-white transition duration-300 rounded-md" />
  
  {/* Animated Icon */}
  <Plus className="mr-2 h-4 w-4 transition-transform duration-300 group-hover:rotate-90" />
  
  New Blog
</Button>
        </div>

        <div className="grid gap-4">
          {blogs.length === 0 ? (
            <p className="text-gray-500">No blog posts yet.</p>
          ) : (
            blogs.map((blog) => <BlogCard key={blog.id} blog={blog} onDelete={handleDeleteBlog} />)
          )}
        </div>

        <BlogModal open={modalOpen} setOpen={setModalOpen} setBlogs={setBlogs} />
      </div>
    </SidebarLayout>
  );
};

export default Home;