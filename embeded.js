let express = require("express");
let bodyParser = require("body-parser");
const app = express();
let port = 3000;

// middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.json());

// set ejs
app.set("view engine", "ejs");

app.get("/", (req, res) => {
  res.send("Express server is running!");
});

// required for Render
app.listen(port, () => {
  console.log("Server running on port", port);
});
