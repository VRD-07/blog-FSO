import { useState, useEffect } from "react";
import Blog from "./components/Blog";
import blogService from "./services/blogs";
import loginService from "./services/loginService";
import "./style.css";

/* ---------- Notification Component ---------- */
const Notification = ({ message, type }) => {
  if (!message) return null;
  return <div className={type}>{message}</div>;
};

const App = () => {
  const [blogs, setBlogs] = useState([]);

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [user, setUser] = useState(null);

  // create blog
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [url, setUrl] = useState("");

  // notification
  const [notification, setNotification] = useState(null);
  const [messageType, setMessageType] = useState(null);

  /* ---------- Helper: notify ---------- */
  const notify = (message, type = "success") => {
    setNotification(message);
    setMessageType(type);
  };

  /* ---------- Auto clear notification ---------- */
  useEffect(() => {
    if (notification) {
      const timer = setTimeout(() => {
        setNotification(null);
        setMessageType(null);
      }, 5000);

      return () => clearTimeout(timer);
    }
  }, [notification]);

  /* ---------- Fetch blogs ---------- */
  useEffect(() => {
    blogService.getAll().then((blogs) => setBlogs(blogs));
  }, []);

  /* ---------- Restore logged user ---------- */
  useEffect(() => {
    const loggedUser = window.localStorage.getItem("loggedBlogAppUser");
    if (loggedUser) {
      const user = JSON.parse(loggedUser);
      setUser(user);
      blogService.setToken(user.token);
    }
  }, []);

  /* ---------- Login ---------- */
  const handleLogin = async (event) => {
    event.preventDefault();

    try {
      const user = await loginService.login({ username, password });

      setUser(user);
      blogService.setToken(user.token);
      window.localStorage.setItem(
        "loggedBlogAppUser",
        JSON.stringify(user)
      );

      setUsername("");
      setPassword("");
      notify("Login successful", "success");
    } catch (error) {
      notify("Wrong username or password", "error");
    }
  };

  /* ---------- Logout ---------- */
  const handleLogout = () => {
    window.localStorage.clear();
    blogService.setToken(null);
    setUser(null);
    notify("Logged out successfully", "success");
  };

  /* ---------- Create blog ---------- */
  const handleCreate = async (event) => {
    event.preventDefault();

    try {
      const created = await blogService.create({ title, author, url });
      setBlogs(blogs.concat(created));

      setTitle("");
      setAuthor("");
      setUrl("");

      notify(`Blog "${created.title}" added`, "success");
    } catch (error) {
      notify("Creating blog failed", "error");
    }
  };

  /* ---------- Login view ---------- */
  if (!user) {
    return (
      <div>
        <h1>Log into Application</h1>
        <Notification message={notification} type={messageType} />

        <form onSubmit={handleLogin}>
          <div>
            username
            <input
              value={username}
              onChange={({ target }) => setUsername(target.value)}
            />
          </div>
          <div>
            password
            <input
              type="password"
              value={password}
              onChange={({ target }) => setPassword(target.value)}
            />
          </div>
          <button type="submit">login</button>
        </form>
      </div>
    );
  }

  /* ---------- Main view ---------- */
  return (
    <div>
      <Notification message={notification} type={messageType} />

      <h1>blogs</h1>
      <p>{user.username} logged in</p>
      <button onClick={handleLogout}>logout</button>

      {blogs.map((blog) => (
        <Blog key={blog.id} blog={blog} />
      ))}

      <h2>Create new</h2>
      <form onSubmit={handleCreate}>
        <div>
          title
          <input value={title} onChange={(e) => setTitle(e.target.value)} />
        </div>
        <div>
          author
          <input value={author} onChange={(e) => setAuthor(e.target.value)} />
        </div>
        <div>
          url
          <input value={url} onChange={(e) => setUrl(e.target.value)} />
        </div>
        <button type="submit">create</button>
      </form>
    </div>
  );
};

export default App;
