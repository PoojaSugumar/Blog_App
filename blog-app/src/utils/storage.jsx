export const getBlogs = () => {
  const blogs = localStorage.getItem("blogs");
  return blogs ? JSON.parse(blogs) : [];
};

export const saveBlog = (blog) => {
  const blogs = getBlogs();
  blogs.unshift(blog); //newly added blogs at first 
  localStorage.setItem("blogs", JSON.stringify(blogs));
};
