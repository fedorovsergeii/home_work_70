import express from "express";
import User from "../models/User.js";
import bcrypt from "bcrypt";

const userRoutes = express.Router();

function isValidEmail(email) {
  const regular = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regular.test(email);
}

userRoutes.post("/register", async (req, res) => {

  const { username, email, password } = req.body;
  if (!username || !email || !password) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  if(!isValidEmail(email)) {
    return res.status(400).send('Email is not valid');
  }


  try {
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: "User already exists" });
    }

    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    const newUser = await User.create({
      username,
      email,
      password: hashedPassword,
    });

    res.status(200).json({ message: "User registered", userId: newUser._id });
  } catch (err) {
    console.error(err);
    return res.status(400).json({ error: "Invalid Credentials" });
  }

})

userRoutes.post("/login", async(req, res) => {

  const { email, password } = req.body;


    if (!password || !email) {
      return res.status(400).send('Email or password is required');
    }

    if(!isValidEmail(email)) {
      return res.status(400).send('Email is not valid');
    }
  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).send('Invalid email or password');
    }


    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).send('Invalid email or password');
    }

    res.status(200).json({
      userId: user._id,
      username: user.username,
        email: user.email,
    });

  } catch (err) {
    console.error(err);
    return res.status(400).json({ error: "Invalid Credentials" });
  }
})

userRoutes.get("/user/:id", async(req, res) => {
  const {id} = req.params;
  try {
    const user = await User.findById({_id: id});
    if (!user) {
      return res.status(404).json({error: "User not found"});
    }
    res.status(200).json(user);
  } catch (err) {
    console.error("Error fetching product:", error);
    res.status(500).json({error: "Internal Server Error"});
  }
});

export default userRoutes;