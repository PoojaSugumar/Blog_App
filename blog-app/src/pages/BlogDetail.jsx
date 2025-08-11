import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const BlogDetail = () => {
  const { id } = useParams();
  const [blog, setBlog] = useState(null);

  useEffect(() => {
    const stored = localStorage.getItem("blogs");
    if (stored) {
      const allBlogs = JSON.parse(stored);
      const selected = allBlogs.find((b) => b.id.toString() === id);
      setBlog(selected);
    }
  }, [id]);

  if (!blog) return <p className="text-center py-10 text-gray-600">Blog not found.</p>;

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      {/* Title */}
      <h1 className="text-4xl font-bold text-[#386641] mb-4">{blog.title}</h1>

      {/* Author Info */}
      <div className="flex items-center mb-6 space-x-4">
        <Avatar>
          <AvatarImage src={blog.authorImage || "https://i.pravatar.cc/150?u=author"} />
          <AvatarFallback>{blog.author?.charAt(0)}</AvatarFallback>
        </Avatar>
        <div>
          <p className="text-sm font-medium text-gray-800">{blog.author}</p>
          <p className="text-xs text-gray-500">
            {new Date(blog.date || blog.createdAt).toLocaleDateString()} · 5 min read
          </p>
        </div>
      </div>

      {/* Cover Image */}
      {blog.image && (
        <img
          src={blog.image}
          alt="Blog"
          className="w-full h-64 object-cover rounded-lg mb-6 shadow-md"
        />
      )}

      {/* Tags */}
      <div className="flex gap-2 mb-6">
        {blog.tags?.map((tag, index) => (
          <Badge
            key={index}
            variant="outline"
            className="text-[#6a994e] border-[#6a994e] bg-[#f1f7f2]"
          >
            #{tag}
          </Badge>
        ))}
      </div>

      {/* Content with glow + frosted glass */}
      <Card
        className="relative border rounded-2xl backdrop-blur-lg bg-white/40 border-white/30 shadow-sm hover:shadow-[0_0_12px_#a9dbb8] transition-all duration-300"
      >
        <CardContent className="text-gray-800 leading-relaxed p-6">
          <p>{blog.content}</p>
        </CardContent>
      </Card>
    </div>
  );
};

export default BlogDetail;
