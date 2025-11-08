const User = require('../schema/Schema');

const { createSecretToken } = require('../authutils/generateToken');
const bcrypt = require('bcrypt');

const createUser = async (req, res) => {
    try {
        if (!(req.body.name && req.body.username && req.body.email && req.body.password)) {
            return res.status(400).json({ message: 'All fields are required' });
        }
        const oldUser = await User.findOne({email: req.body.email });
        if (oldUser) {
            return res.status(409).json({ message: 'User already exists. Please login.'});
        }
        const salt = 10;
        const hashedPassword = await bcrypt.hash(req.body.password, salt);
        const newUser = new User({
            name: req.body.name,
            email: req.body.email,
            username: req.body.username,
            password: hashedPassword,
        });
        const user = await newUser.save();
        const token = createSecretToken(user._id);
        res.cookie("token", token, {
            path: '/',
            expires: new Date(Date.now() + 86400000),
            secure: true,
            httpOnly: true,
            sameSite: "None",
        });
        console.log("Cookie set successfully");
        return res.status(201).json({ message: 'User created successfully', user });
    } catch (error) {
        console.error('Error creating user:', error);
        return res.status(500).json({ message: 'Internal Server Error', error: error.message || error });
    }
};
module.exports = createUser;