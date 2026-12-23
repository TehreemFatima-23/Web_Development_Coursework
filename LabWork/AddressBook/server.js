
const express = require("express");
const fs = require("fs");
const path = require("path");
const session = require("express-session");

const app = express();
const PORT = 3000;

// EJS configuration
app.set("view engine", "ejs");

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.use(session({
    secret: "address-book-secret-key",
    resave: false,
    saveUninitialized: false
}));

// Make login status and messages available in EJS
app.use((req, res, next) => {
    res.locals.isLoggedIn = !!req.session.loggedIn;
    res.locals.message = req.session.message;
    delete req.session.message;
    next();
});

// Read users from JSON file
function getUsers() {
    const data = fs.readFileSync(
        path.join(__dirname, "users.json"),
        "utf8"
    );

    return JSON.parse(data);
}

// Save users to JSON file
function saveUsers(users) {
    fs.writeFileSync(
        path.join(__dirname, "users.json"),
        JSON.stringify(users, null, 4)
    );
}

// Find user by ID
function findUser(id) {
    return getUsers().find(user => user.id === Number(id));
}

// Check login authorization
function checkLogin(req, res, next) {
    if (req.session.loggedIn) {
        return next();
    }

    const message =
        "You are not authorized to perform this operation, please login.";

    if (req.method === "DELETE") {
        return res.status(401).json({
            message: message,
            redirect: "/login"
        });
    }

    req.session.message = message;
    res.redirect("/login");
}

// Home page
app.get("/", (req, res) => {
    res.redirect("/home");
});

// List all contacts
app.get("/home", (req, res) => {
    const users = getUsers();
    res.render("home", { users });
});

// Show single contact
app.get("/show", (req, res) => {
    const user = findUser(req.query.id);

    if (!user) {
        return res.status(404).send("Contact not found");
    }

    res.render("show", { user });
});

// Display Add form
app.get("/add", checkLogin, (req, res) => {
    res.render("add");
});

// Add new contact
app.post("/add", checkLogin, (req, res) => {
    const users = getUsers();

    const newId = users.length
        ? Math.max(...users.map(user => user.id)) + 1
        : 1;

    const newUser = {
        id: newId,
        name: req.body.name,
        gender: req.body.gender,
        email: req.body.email,
        city: req.body.city,
        phone: req.body.phone
    };

    users.push(newUser);
    saveUsers(users);

    req.session.message = "New Contact Added Successfully!";
    res.redirect("/home");
});

// Display Update form
app.get("/update", checkLogin, (req, res) => {
    const user = findUser(req.query.id);

    if (!user) {
        return res.status(404).send("Contact not found");
    }

    res.render("update", { user });
});

// Update contact
app.post("/update", checkLogin, (req, res) => {
    const users = getUsers();

    const user = users.find(
        u => u.id === Number(req.body.id)
    );

    if (!user) {
        return res.status(404).send("Contact not found");
    }

    user.name = req.body.name;
    user.gender = req.body.gender;
    user.email = req.body.email;
    user.city = req.body.city;
    user.phone = req.body.phone;

    saveUsers(users);

    req.session.message = "Contact Updated Successfully!";
    res.redirect("/home");
});

// Delete contact using AJAX and HTTP DELETE

app.delete("/delete", checkLogin, (req, res) => {

    const id = Number(req.query.id);

    let users = getUsers();

    const oldLength = users.length;

    users = users.filter(user => user.id !== id);

    if (users.length === oldLength) {
        return res.status(404).json({
            message: "Contact not found"
        });
    }

    saveUsers(users);

    res.json({
        success: true,
        message: "Contact Deleted Successfully!"
    });

});


// Login form
app.get("/login", (req, res) => {
    res.render("login");
});

// Check login credentials
app.post("/login", (req, res) => {
    const { username, password } = req.body;

    if (username === "admin" && password === "abc123") {
        req.session.loggedIn = true;
        return res.redirect("/home");
    }

    req.session.message = "Invalid user name or password.";
    res.redirect("/login");
});

// Logout
app.get("/logout", (req, res) => {
    req.session.destroy(() => {
        res.redirect("/home");
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
