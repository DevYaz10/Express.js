import express from "express";
import {
  getAllPosts,
  getPost,
  createPost,
  updatePost,
  deletePost,
  findPost,
} from "../controllers/postController.js";

const router = express.Router();

//# Get all posts
router.get("/", getAllPosts);

//# Get a single post
router.get("/:id", findPost, getPost);

//# Create a new post
router.post("/", createPost);

//# Update a post
router.put("/:id", findPost, updatePost);

//# Delete a post
router.delete("/:id", findPost, deletePost);

export default router;
