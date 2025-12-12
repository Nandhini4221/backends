import express from "express";
import bodyParser from "body-parser";

const app = express();

// middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.json());

// set ejs
app.set("view engine", "ejs");

app.get("/", (req, res) => {
  res.send("Express server is running!");
});

// required for Render
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("Server running on port", PORT);
});
