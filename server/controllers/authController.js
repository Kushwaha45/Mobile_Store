import bcrypt from "bcryptjs";
import Owner from "../models/Owner.js";

function toSafeUser(owner) {
  const obj = owner.toObject ? owner.toObject() : owner;
  const { password, ...rest } = obj;
  return rest;
}

export const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ message: "Name, email and password are required" });
    }
    const existing = await Owner.findOne({ email });
    if (existing) {
      return res.status(400).json({ message: "Email already registered" });
    }
    const hashed = await bcrypt.hash(password, 10);
    const owner = await Owner.create({ name, email, password: hashed });
    res.status(201).json(toSafeUser(owner));
  } catch (err) {
    res.status(500).json({ message: err.message || "Registration failed" });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }
    const owner = await Owner.findOne({ email });
    if (!owner) {
      return res.status(401).json({ message: "Invalid credentials" });
    }
    const match = await bcrypt.compare(password, owner.password);
    if (!match) {
      return res.status(401).json({ message: "Invalid credentials" });
    }
    res.json(toSafeUser(owner));
  } catch (err) {
    res.status(500).json({ message: err.message || "Login failed" });
  }
};
