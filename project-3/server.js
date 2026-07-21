const express = require("express");

const app = express();

const PORT = process.env.PORT || 3000;

// Middleware to read JSON request bodies
app.use(express.json());

const users = [
  {
    id: 1,
    name: "John Smith",
    email: "john.smith@example.com",
    role: "Software Engineer",
    location: "New York",
    active: true,
  },
  {
    id: 2,
    name: "Sarah Johnson",
    email: "sarah.johnson@example.com",
    role: "UI/UX Designer",
    location: "California",
    active: true,
  },
  {
    id: 3,
    name: "Michael Brown",
    email: "michael.brown@example.com",
    role: "DevOps Engineer",
    location: "Virginia",
    active: true,
  },
  {
    id: 4,
    name: "Emily Davis",
    email: "emily.davis@example.com",
    role: "Project Manager",
    location: "Texas",
    active: false,
  },
  {
    id: 5,
    name: "David Wilson",
    email: "david.wilson@example.com",
    role: "Backend Developer",
    location: "Florida",
    active: true,
  },
  {
    id: 6,
    name: "Sophia Martinez",
    email: "sophia.martinez@example.com",
    role: "Data Analyst",
    location: "Illinois",
    active: true,
  },
  {
    id: 7,
    name: "James Anderson",
    email: "james.anderson@example.com",
    role: "Cloud Engineer",
    location: "Washington",
    active: false,
  },
  {
    id: 8,
    name: "Olivia Taylor",
    email: "olivia.taylor@example.com",
    role: "Frontend Developer",
    location: "Massachusetts",
    active: true,
  },
];

app.get("/", (req, res) => {
  res.json({
    message: "Node.js backend is running inside Docker!",
    status: "success",
    availableEndpoints: [
      "GET /api/users",
      "GET /api/users/:id",
      "GET /api/users?active=true",
      "POST /api/users",
    ],
  });
});

// Get all users
// Example: GET /api/users
// Example: GET /api/users?active=true
app.get("/api/users", (req, res) => {
  const { active } = req.query;

  let result = users;

  if (active !== undefined) {
    const activeStatus = active === "true";
    result = users.filter((user) => user.active === activeStatus);
  }

  res.json({
    success: true,
    totalUsers: result.length,
    data: result,
  });
});

// Get one user by ID
app.get("/api/users/:id", (req, res) => {
  const userId = Number(req.params.id);

  const user = users.find((user) => user.id === userId);

  if (!user) {
    return res.status(404).json({
      success: false,
      message: `User with ID ${userId} was not found`,
    });
  }

  res.json({
    success: true,
    data: user,
  });
});

// Create a new user
app.post("/api/users", (req, res) => {
  const { name, email, role, location } = req.body;

  if (!name || !email || !role || !location) {
    return res.status(400).json({
      success: false,
      message: "Name, email, role, and location are required",
    });
  }

  const newUser = {
    id: users.length + 1,
    name,
    email,
    role,
    location,
    active: true,
  };

  users.push(newUser);

  res.status(201).json({
    success: true,
    message: "User created successfully",
    data: newUser,
  });
});

// Handle unknown routes
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server is running on port ${PORT}`);
});