import { Card, CardContent } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";
import { Eye, Trash2 } from "lucide-react";

const BlogCard = ({ blog, onDelete }) => {
  const navigate = useNavigate();

  const handleDelete = () => {
    const confirmDelete = window.confirm("Are you sure you want to delete this blog?");
    if (confirmDelete) onDelete(blog.id);
  };

  return (
    <div className="transition-transform hover:scale-[1.02]">
      <Card className="cursor-pointer rounded-2xl bg-white overflow-hidden border border-gray-200 shadow-md hover:shadow-[0_0_15px_#d0ead2] hover:ring-2 hover:ring-[#90b494] transition-all duration-300">

        <div className="flex flex-col sm:flex-row">
          {/* Blog Thumbnail */}
          {blog.imageUrl && (
            <div className="sm:w-48 w-full h-40 sm:h-auto overflow-hidden">
              <img
                src={blog.imageUrl}
                alt={blog.title}
                className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
              />
            </div>
          )}

          {/* Text Content */}
          <CardContent className="p-4 flex-1">
            <div className="flex justify-between items-start">
              <h2 className="text-xl font-bold text-gray-900 line-clamp-1">
                {blog.title}
              </h2>
              {/* Tags */}
              {blog.tags?.[0] && (
                <span className="bg-[#f6f0e8] text-[#6f705e] text-xs px-3 py-1 rounded-full ml-2 border border-[#e6dccc] shadow-sm">
                  {blog.tags[0]}
                </span>
              )}
            </div>

            <p className="text-gray-700 text-sm line-clamp-3 mt-2">
              {blog.content}
            </p>

            <div className="flex justify-between items-center text-xs text-gray-400 mt-4">
              <span>
                {blog.createdAt} by{" "}
                <span className="font-semibold text-gray-600">
                  {blog.author || "Anonymous"}
                </span>
              </span>

              <div className="flex space-x-2">
                <button
                  onClick={() => navigate(`/post/${blog.id}`)}
                  className="rounded-2xl shadow-lg hover:shadow-[0_0_0_4px_rgba(99,102,241,0.2),0_4px_20px_rgba(99,102,241,0.4)] transition duration-300 bg-white hover:scale-[1.015] cursor-pointer p-4"
                  title="Read more"
                >
                  <Eye className="w-4 h-4 text-[#90b494] hover:text-[#6a994e] transition-colors duration-200" />
                </button>
                {onDelete && (
                  <button
                    onClick={handleDelete}
                    className="text-[#dc6363] hover:text-[#a94444] transition duration-200 hover:animate-wiggle"
                    title="Delete"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          </CardContent>
        </div>
      </Card>
    </div>
  );
};

export default BlogCard;
