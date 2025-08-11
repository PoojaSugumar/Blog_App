import { Dialog } from "@headlessui/react";
import { useState } from "react";
import axios from "axios";

const BlogModal = ({ open, setOpen, setBlogs }) => {
  const [title, setTitle] = useState("");
  const [summary, setSummary] = useState("");
  const [content, setContent] = useState("");
  const [author, setAuthor] = useState(""); 
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [tags, setTags] = useState("");

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async () => {
    if (!title || !summary || !content) {
      alert("Please fill all required fields.");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("title", title);
      formData.append("summary", summary);
      formData.append("content", content);
      formData.append("tags", tags);
      if (imageFile) {
        formData.append("image", imageFile);
      }

      const token = localStorage.getItem("token");
      if (!token) {
        alert("You must be logged in to publish a blog.");
        return;
      }

      const res = await axios.post("http://localhost:8000/api/blogs", formData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setBlogs((prev) => [res.data, ...prev]);

      setTitle("");
      setSummary("");
      setContent("");
      setAuthor("");
      setImageFile(null);
      setImagePreview(null);
      setTags("");
      setOpen(false);
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.detail || "Error creating blog");
    }
  };

  return (
    <Dialog open={open} onClose={() => setOpen(false)} className="relative z-50">
      {/* Background overlay */}
      <div className="fixed inset-0 bg-black/30 backdrop-blur-sm transition-opacity" />

      {/* Modal content */}
      <div className="fixed inset-0 flex items-center justify-center p-4">
        <Dialog.Panel className="bg-[#fdf8f3] text-gray-800 p-6 rounded-2xl w-full max-w-xl shadow-2xl border border-[#e8e3da] transition-all duration-300">
          <Dialog.Title className="text-3xl font-semibold text-center text-[#7ba681] mb-5">
            Create New Blog
          </Dialog.Title>

          {/* Form Fields */}
          <div className="space-y-3">
            <input
              type="text"
              placeholder="Blog Title *"
              className="w-full p-3 rounded-lg border border-[#dedad3] focus:ring-2 focus:ring-[#a8c9b0] bg-white/70 backdrop-blur-md outline-none"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            <input
              type="text"
              placeholder="Summary *"
              className="w-full p-3 rounded-lg border border-[#dedad3] focus:ring-2 focus:ring-[#a8c9b0] bg-white/70 backdrop-blur-md outline-none"
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
            />
            <textarea
              placeholder="Content *"
              className="w-full p-3 rounded-lg border border-[#dedad3] focus:ring-2 focus:ring-[#a8c9b0] bg-white/70 backdrop-blur-md h-32 resize-none outline-none"
              value={content}
              onChange={(e) => setContent(e.target.value)}
            />

            {/* Optional Author */}
            <input
              type="text"
              placeholder="Author (optional)"
              className="w-full p-3 rounded-lg border border-[#dedad3] focus:ring-2 focus:ring-[#a8c9b0] bg-white/70 backdrop-blur-md outline-none"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
            />

            {/* Image Upload */}
            <div className="space-y-1">
              <label className="text-sm text-gray-600">Upload Cover Image</label>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="block w-full text-sm file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:bg-[#e8f6e3] file:text-[#4b7355] hover:file:bg-[#daf0d4]"
              />
              {imagePreview && (
                <img
                  src={imagePreview}
                  alt="Preview"
                  className="mt-2 h-40 object-cover rounded-lg border border-[#dedad3]"
                />
              )}
            </div>

            {/* Tags Input */}
            <input
              type="text"
              placeholder="Tags (comma-separated)"
              className="w-full p-3 rounded-lg border border-[#dedad3] focus:ring-2 focus:ring-[#a8c9b0] bg-white/70 backdrop-blur-md outline-none"
              value={tags}
              onChange={(e) => setTags(e.target.value)}
            />
          </div>

          {/* Buttons */}
          <div className="flex justify-end gap-3 mt-6">
            <button
              onClick={() => setOpen(false)}
              className="px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 transition"
            >
              Cancel
            </button>
            <button
              onClick={handleSubmit}
              className="px-4 py-2 bg-[#b5d8b0] text-white rounded shadow-md hover:bg-[#a2c59e] hover:shadow-lg transition-all duration-300 transform hover:scale-105 hover:ring-2 hover:ring-[#cde4c9]"
            >
              Publish
            </button>
          </div>
        </Dialog.Panel>
      </div>
    </Dialog>
  );
};

export default BlogModal;
