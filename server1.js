import express from 'express';
import bodyParser from 'body-parser'; // Correct import with capital 'P'
const app = express();
const port = 3001;
app.use(bodyParser.urlencoded({ extended: true }));
app.set("view engine", "ejs");
// GET request for the root route
app.get("/", (req, res) => {
res.render("index"); // Render the index.ejs file
});
// POST request for form submission
app.post("/form", (req, res) => {
const { name, email } = req.body;
console.log(name, email);
if (name === "Rohan" && email === "rak@gmail.com") {
res.send("Login Successful!");
} else {
res.send("Invalid name or email.");
}
});
// Start the server
app.listen(port, () => {
 console.log(Server is running on port ${port});
});