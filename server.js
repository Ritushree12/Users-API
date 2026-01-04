// Import Express
const express = require("express");
const app = express();

// Middleware to parse JSON body
app.use(express.json());

// In-memory users array (data source)
let users = [
  { id: "1", firstName: "Ritushree", lastName: "L", hobby: "Car Driving" },
];

// ----------------------
// Logging Middleware
// Logs method, url, timestamp & status code
// ----------------------
app.use((req, res, next) => {
  const start = Date.now();
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);

  res.on("finish", () => {
    const duration = Date.now() - start;
    console.log(
      `[${new Date().toISOString()}] ${req.method} ${req.url} ${
        res.statusCode
      } - ${duration}ms`
    );
  });

  next();
});

// ----------------------
// Validation Middleware
// Checks required fields on POST & PUT
// ----------------------
function validateUser(req, res, next) {
  const { id, firstName, lastName, hobby } = req.body;

  if (!id || !firstName || !lastName || !hobby) {
    return res.status(400).json({
      message: "All fields (id, firstName, lastName, hobby) are required",
    });
  }

  next();
}

// ----------------------
// ROUTES
// ----------------------

// GET all users
app.get("/users", (req, res) => {
  res.status(200).json(users);
});

// GET user by ID
app.get("/users/:id", (req, res) => {
  const user = users.find((u) => u.id === req.params.id);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  res.status(200).json(user);
});

// POST new user
app.post("/user", validateUser, (req, res) => {
  const newUser = req.body;
  users.push(newUser);

  res.status(201).json({
    message: "User created successfully",
    user: newUser,
  });
});

// PUT update user
app.put("/user/:id", validateUser, (req, res) => {
  const index = users.findIndex((u) => u.id === req.params.id);

  if (index === -1) {
    return res.status(404).json({ message: "User not found" });
  }

  users[index] = req.body;

  res.status(200).json({
    message: "User updated successfully",
    user: users[index],
  });
});

// DELETE user
app.delete("/user/:id", (req, res) => {
  const index = users.findIndex((u) => u.id === req.params.id);

  if (index === -1) {
    return res.status(404).json({ message: "User not found" });
  }

  users.splice(index, 1);

  res.status(200).json({ message: "User deleted successfully" });
});

// ----------------------
// GLOBAL ERROR HANDLER (Optional but good to include)
// ----------------------
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: "Something went wrong!" });
});

// Start server
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
