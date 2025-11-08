const express = require('express');
const app = express();
const dbConnection = require('./database/db');
const PORT  = 8000;
const authRoutes = require('./routes/route');
const bodyParser = require('body-parser');
const cookieParser = require('cookie-parser');
dbConnection();

app.use(bodyParser.json({ extended: true }));
app.use(bodyParser.urlencoded({ extended: true }));
app.use(cookieParser());
app.use((req, res, next) => {
    res.header("Access-Control-Allow-Origin", process.env.FRONTEND_URL);
    res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE");
    res.header("Access-Control-Allow-Headers", "Content-Type, Authorization");
    res.header("Access-Control-Allow-Credentials", "true");
    next();
});

app.use('/auth', authRoutes);
app.listen(PORT, () => {
    console.log('Server is running on http://localhost:' + PORT);
});