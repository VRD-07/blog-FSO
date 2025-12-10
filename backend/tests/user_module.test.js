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

test("Invalid username can't be added", async () => {
  const newUser = {
    username: "ab",
    name: "vaibhav",
    password: "saiv",
  };

  const response = await api.post("/api/users").send(newUser).expect(400);

  assert(response.body.error.includes("minimum"));
});

test("Invalid password can't be added", async () => {
  const newUser = {
    username: "abcd",
    name: "vaibhav",
    password: "sa",
  };

  const response = await api.post("/api/users").send(newUser).expect(400);

  assert(response.body.error.includes("password must be at least 3 characters long"));
});

after(async () => {
  await mongoose.connection.close();
});
