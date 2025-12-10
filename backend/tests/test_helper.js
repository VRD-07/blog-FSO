const Blog = require("../models/blog");
const User = require("../models/user");

const initialBlogs = [
  {
    title: "Understanding Node.js Event Loop",
    author: "Vaibhav Dawange",
    url: "https://example.com/node-event-loop",
    likes: 12,
  },
  {
    title: "Mastering JavaScript Promises",
    author: "John Doe",
    url: "https://example.com/js-promises",
    likes: 7,
  },
  {
    title: "Introduction to MongoDB Aggregations",
    author: "Jane Smith",
    url: "https://example.com/mongo-aggregations",
    likes: 5,
  },
];

const nonExistingId = async () => {
  const blog = new Blog({
    title: "willremovethisalso",
    author: "None",
    url: "https://example.com/none",
    likes: 11,
  });

  blog.save();
  blog.deleteOne();

  return blog.__id.toString();
};

const blogsInDb = async () => {
  const blogs = await Blog.find({});

  return blogs.map((blog) => blog.toJSON());
};

const usersInDb = async () => {
  const users = await User.find({});

  return users.map((user) => user.toJSON());
};

module.exports = {
  initialBlogs,
  nonExistingId,
  blogsInDb,
  usersInDb,
};
