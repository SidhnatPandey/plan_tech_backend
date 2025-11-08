const User = require('../schema/Schema');
const bcrypt = require('bcrypt');

const env = require('dotenv');
const { createSecretToken } = require('../authutils/generateToken');
env.config();

const login = async (req, res) => {
    const { email, password } = req.body;

    if (!(email && password)) {
        return res.status(400).json({ message: 'Email and password are required' });
    }
    const user = await User.findOne({ email: email });
    if (!(user && await bcrypt.compare(password, user.password))) {
        return res.status(404).json({ message: 'Invalid credentials' });
    }
    const token = createSecretToken(user._id);
    res.cookie("token", token, {
        domain: process.env.frontend_domain,
        path: "/",
        expires: new Date(Date.now() + 86400000),
        secure: true,
        httpOnly: true,
        sameSite: "None",
    });
    console.log("Cookie set successfully");
    return res.status(200).json({ message: 'Login successful', token });
};

module.exports = login;