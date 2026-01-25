const { test, after, beforeEach, describe } = require("node:test");
const mongoose = require("mongoose");
const supertest = require("supertest");
const app = require("../app");
const assert = require("node:assert");
const Blog = require("../models/blog");
const {
  initialBlogs,
  nonExistingId,
  blogsInDb,
  usersInDb,
} = require("./test_helper");
const bcrypt = require("bcrypt");
const User = require("../models/user");

const api = supertest(app);

beforeEach(async () => {
  // reset blogs and users for predictable auth & data
  await Blog.deleteMany({});
  await User.deleteMany({});

  // create a test user for authenticated requests
  const passwordHash = await bcrypt.hash("sekret", 10);
  const user = new User({ username: "root", name: "Root User", passwordHash });
  await user.save();

  // insert initial blogs
  await Blog.insertMany(initialBlogs);
});

test("blogs are returned as json", async () => {
  const response = await api
    .get("/api/blogs")
    .expect(200)
    .expect("Content-Type", /application\/json/);

  assert.strictEqual(response.body.length, initialBlogs.length);
});

test("blogs contains id and not __id", async () => {
  const response = await api
    .get("/api/blogs")
    .expect(200)
    .expect("Content-Type", /application\/json/);

  const blogs = response.body;
  assert(blogs[0].id !== undefined);
  assert(blogs[0]._id === undefined);
});

test("a valid blog is added (auth required)", async () => {
  const newBlog = {
    title: "What si Web dev ?",
    author: "Aregato osaymas",
    url: "https://example.com/web-sev-intro",
    likes: 7,
  };

  // login to get token
  const loginRes = await api
    .post("/api/login")
    .send({ username: "root", password: "sekret" })
    .expect(200);

  const token = loginRes.body.token;

  await api
    .post("/api/blogs")
    .set("Authorization", `Bearer ${token}`)
    .send(newBlog)
    .expect(201)
    .expect("Content-Type", /application\/json/);

  const response = await blogsInDb();

  assert.strictEqual(response.length, initialBlogs.length + 1);
  const savedBlog = response.find((blog) => blog.title === newBlog.title);

  assert(savedBlog);
  assert.strictEqual(savedBlog.author, newBlog.author);
  assert.strictEqual(savedBlog.url, newBlog.url);
  assert.strictEqual(savedBlog.likes, newBlog.likes);
});

test("Blog without likes have likes 0 (auth required)", async () => {
  const newBlog = {
    title: "What si Web dev ?",
    author: "Aregato osaymas",
    url: "https://example.com/web-sev-intro",
  };

  const loginRes = await api
    .post("/api/login")
    .send({ username: "root", password: "sekret" })
    .expect(200);

  const token = loginRes.body.token;

  await api
    .post("/api/blogs")
    .set("Authorization", `Bearer ${token}`)
    .send(newBlog)
    .expect(201)
    .expect("Content-Type", /application\/json/);

  const response = await blogsInDb();

  const savedBlog = response.find((blog) => blog.title === newBlog.title);
  assert.strictEqual(savedBlog.likes, 0);
});

test("fails with status 400 if title is missing (auth required)", async () => {
  const newBlog = {
    author: "Vaibhav",
    url: "http://example.com",
    likes: 5,
  };

  const loginRes = await api
    .post("/api/login")
    .send({ username: "root", password: "sekret" })
    .expect(200);

  const token = loginRes.body.token;

  const result = await api
    .post("/api/blogs")
    .set("Authorization", `Bearer ${token}`)
    .send(newBlog)
    .expect(400);

  assert(result.body.error.includes("title"));
});

test("fails with status 400 if url is missing (auth required)", async () => {
  const newBlog = {
    title: "New Blog",
    author: "Vaibhav",
    likes: 5,
  };

  const loginRes = await api
    .post("/api/login")
    .send({ username: "root", password: "sekret" })
    .expect(200);

  const token = loginRes.body.token;

  const result = await api
    .post("/api/blogs")
    .set("Authorization", `Bearer ${token}`)
    .send(newBlog)
    .expect(400);

  assert(result.body.error.includes("url"));
});

test("fails with status 401 if token not provided when creating a blog", async () => {
  const newBlog = {
    title: "Unauthorized blog",
    author: "No Token",
    url: "https://no-token.example",
    likes: 1,
  };

  const result = await api.post("/api/blogs").send(newBlog).expect(401);

  assert(result.body.error.includes("token"));
});

describe("when there is initially one user in db", () => {
  beforeEach(async () => {
    await User.deleteMany({});

    const passwordHash = await bcrypt.hash("sekret", 10);
    const user = new User({ username: "root", name: "Root User", passwordHash });

    await user.save();
  });

  test("creation succeeds with a fresh username", async () => {
    const usersAtStart = await usersInDb();

    const newUser = {
      username: "mluukkai",
      name: "Matti Luukkainen",
      password: "salainen",
    };

    await api
      .post("/api/users")
      .send(newUser)
      .expect(201)
      .expect("Content-Type", /application\/json/);

    const usersAtEnd = await usersInDb();
    assert.strictEqual(usersAtEnd.length, usersAtStart.length + 1);

    const usernames = usersAtEnd.map((u) => u.username);
    assert(usernames.includes(newUser.username));
  });
});

test("creation fails with proper statuscode and message if username already taken", async () => {
  const usersAtStart = await usersInDb();

  const newUser = {
    username: "root",
    name: "Superuser",
    password: "salainen",
  };

  const result = await api
    .post("/api/users")
    .send(newUser)
    .expect(400)
    .expect("Content-Type", /application\/json/);

  const usersAtEnd = await usersInDb();
  assert(result.body.error.includes("expected `username` to be unique"));

  assert.strictEqual(usersAtEnd.length, usersAtStart.length);
});

after(async () => {
  await mongoose.connection.close();
});