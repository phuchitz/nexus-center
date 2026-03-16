import type { RequestHandler, NextFunction } from 'express';
import User from '../models/User.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

// Registration
export const register: RequestHandler = async (req, res, next) => {
    const { username, password, email } = req.body;

    // Check if user exists first, before doing any expensive work
    const existingUser = await User.findOne({ email });
    if (existingUser) {
        res.status(400).json({ message: 'User already exists' });
        return;
    }

    const hashedPassword = await bcrypt.hash(password, 10);


    const user = new User({ username, password: hashedPassword, email });

    await user.save();
    res.status(201).json({ message: 'User registered successfully' });
};

// Login
export const login: RequestHandler = async (req, res, next) => {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
        res.status(400).json({ message: 'Invalid credentials' });
        return;
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
        res.status(400).json({ message: 'Invalid credentials' });
        return;
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET as string, { expiresIn: '1h' });
    res.json({ token });
};

// logout 
export const logout: RequestHandler = async (req, res, next) => {
    req.logout((err) => {
        if (err) {
            next(err);
            return;
        }
        res.redirect('/');
    });
};
