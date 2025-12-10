const dummy = () => {
  return 1;
};

const totalLikes = (blogs) => {
  return blogs.reduce((sum, blog) => (sum = sum + blog.likes), 0);
};

const favoriteBlog = (blogs) => {
  return blogs.reduce((max,post) => {
    return  max.likes > post.likes ? max : post
  })
}

module.exports = {
  dummy,
  totalLikes,
  favoriteBlog
};
