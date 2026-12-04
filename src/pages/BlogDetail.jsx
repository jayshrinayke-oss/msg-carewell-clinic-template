import { useParams, Link } from "react-router-dom";
import "./BlogDetail.css";

const blogs = {
  "heart-health": {
    title: "Tips for a Healthy Heart",
    content: "A healthy lifestyle supports heart health. Eat balanced meals, stay physically active, get enough sleep and follow regular health checkups."
  },
  "healthy-skin": {
    title: "Daily Skin Care Tips",
    content: "A simple skincare routine includes gentle cleansing, moisturizing and sun protection. Choose products suitable for your skin."
  },
  "bone-health": {
    title: "How to Keep Your Bones Strong",
    content: "Balanced nutrition, calcium-rich foods, vitamin D and regular physical activity help support healthy bones."
  }
};

function BlogDetail() {
  const { id } = useParams();
  const blog = blogs[id];

  if (!blog) {
    return <h2>Blog not found</h2>;
  }

  return (
    <div className="blog-detail">
      <h1>{blog.title}</h1>
      <p>{blog.content}</p>
      <Link to="/blog">Back to Blogs</Link>
    </div>
  );
}

export default BlogDetail;