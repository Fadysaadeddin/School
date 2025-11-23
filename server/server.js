require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');


const app = express();
app.use(cors());
app.use(express.json());


// connect DB
connectDB();


// routes
app.use('/api/courses', require('./routes/courses'));
app.use('/api/registrations', require('./routes/registrations'));


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));