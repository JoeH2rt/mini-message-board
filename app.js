import express from 'express';
const app = express();
import { fileURLToPath } from 'url'; // ES module support
import path from 'path';

const __dirname = path.resolve();
const PORT = process.env.PORT || 3000;

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: false })); // to parse form data

const messages = [
    {
        text: "Hello, world!",
        user: "Alice",
        added: new Date()
    },
    {
        text: "Hi there!",
        user: "Bob",
        added: new Date()
    }
];

app.get("/", (req, res) => {
    res.render("index", 
        { 
        title: "Mini Messageboard",
        messages: messages
    });
});

app.get("/new", (req, res) => {
    res.render("form"); // express expects the filename without the extension
})

app.post("/new", (req, res) => {
    // Handle new message submission
    messages.push({
        text: req.body.message,
        user: req.body.user,
        added: new Date()
    });
    res.redirect("/");
})

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});