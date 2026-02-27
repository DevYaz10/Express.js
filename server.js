//$ Note: these notes assumes basic knowledge of Node.js and JavaScript
//* I have another repo for Node.js if yall would like to check it out
//* also there should be a continuation but i'm too lazy to type all that stuff just watch this vid
//? https://youtu.be/CnH3kAXSrmU

import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import postsRoutes from "./routes/posts.js";
import logger from "./middleware/logger.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express(); //? this creates an instance of the express application (basicly here you're actually creating the server)
const port = process.env.PORT || 3000;

//# Setup static folder
//? it's kinda silly to use the join method every time when you serve static files, instead you can assign a static folder once and use it everywhere
//* if you removed all the app.get methods (they are called routes), it will serve you the index.html file by default and you could access the other pages in the folder by adding their names to the url i.e. localhost:3000/about.html
app.use(express.static("public"));

//# Body parser middleware
//? this is a middleware that will parse the body of the request
//? it's used to parse json data from the request body
app.use(express.json()); //* now you can submit raw json data
app.use(express.urlencoded({ extended: false })); //* this is used to parse url-encoded data

//# Logger middleware
app.use(logger);

//# Routes
//? this is a middleware that will handle all the requests that start with /api/posts
//? so we don't have to write /api/posts in every route in the posts.js file
app.use("/api/posts", postsRoutes);

//# Sending a simple response
app.get("/", (req, res) => {
  // res.send({message: "Hello world!"});
  res.sendFile("index.html");
});

//# Sending a file
app.get("/about", (req, res) => {
  const aboutPagePath = path.join(__dirname, "public", "about.html");
  res.sendFile(aboutPagePath);
  console.log(aboutPagePath); //? this just to show you how the join method works
}); //? this tells the browser to set up the server and start listening for requests on port 3000



//? this tells the browser to set up the server and start listening for requests on port 3000
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
