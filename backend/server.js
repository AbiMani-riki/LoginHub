
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// Mock user credentials
const user = {
  email: "admin@gmail.com",
  password: "LoginHub@2026"
};
// Login API
app.post("/login", (req, res) => {

    const { email, password } = req.body;

    if (
        email === user.email &&
        password === user.password
    ) {
        res.status(200).json({
            success: true,
            message: "Login Successful!"
        });
    }
    else {
        res.status(401).json({
            success: false,
            message: "Invalid Email or Password"
        });
    }

});

// Start server
app.listen(5000, () => {
    console.log("Backend server running on port 5000");
});
