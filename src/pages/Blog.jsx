import { Link } from "react-router-dom";
import "./Blog.css";

function Blog() {
  const blogs = [
    {
      id: "heart-health",
      title: "Tips for a Healthy Heart",
      description: "Learn simple habits to keep your heart healthy."
    },
    {
      id: "healthy-skin",
      title: "Daily Skin Care Tips",
      description: "Understand basic habits for healthy skin."
    },
    {
      id: "bone-health",
      title: "How to Keep Your Bones Strong",
      description: "Learn about bone health and daily care."
    }
  ];

  return (
    <div className="blog-page">
      <h1>Health & Wellness Blog</h1>

      <div className="blog-grid">
        {blogs.map((blog) => (
          <div className="blog-card" key={blog.id}>
            <h2>{blog.title}</h2>
            <p>{blog.description}</p>
            <Link to={`/blog/${blog.id}`}>Read More</Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Blog;