let posts = [
  { id: 1, title: "Post 1", content: "Content 1" },
  { id: 2, title: "Post 2", content: "Content 2" },
  { id: 3, title: "Post 3", content: "Content 3" },
];

//# Get all posts
//* @route   GET /api/posts
export const getAllPosts = (req, res) => {
  res.json(posts);
};

//# Get a single post
//* @route   GET /api/posts/:id
export const getPost = (req, res) => {
  res.json(req.post);
};

//# Create a new post
//* @route   POST /api/posts
export const createPost = (req, res) => {
  const { title, content } = req.body;
  if (!title || !content) {
    return res.status(400).json({ message: "Title and content are required" });
  }
  const newPost = {
    id: posts.length + 1,
    title,
    content,
  };
  posts.push(newPost);
  res.status(201).json(newPost);
};

//# Update a post
//* @route   PUT /api/posts/:id
export const updatePost = (req, res) => {
  const { title, content } = req.body;
  if (!title || !content) {
    return res.status(400).json({ message: "Title and content are required" });
  }
  req.post.title = title;
  req.post.content = content;
  res.json(req.post);
};

//# Delete a post
//* @route   DELETE /api/posts/:id
export const deletePost = (req, res) => {
  posts = posts.filter((post) => post.id !== req.post.id);
  res.json(req.post);
};

//# Middleware to find a post by ID
//? this runs before the route handler for any route that uses /:id
//? it validates the ID and attaches the found post to req.post
//* this is a route level middleware, not an application level middleware
export function findPost(req, res, next) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) {
    return res.status(400).json({ message: "Invalid post ID" });
  }
  const post = posts.find((post) => post.id === id);
  if (!post) {
    return res.status(404).json({ message: "Post not found" });
  }
  req.post = post;
  next();
}
