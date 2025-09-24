const express = require('express');
const connectDB = require('./db/connect');
const adminRoutes = require('./Routes/admin');
const cors = require('cors');

const app = express();
const PORT = 5500 || process.env.PORT;
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
require('dotenv').config();

app.use(cors());

connectDB(process.env.MONGO_URL);

app.use('/admin', adminRoutes);


app.get('/', (req, res) => {
    res.send('Hello from Express server!');
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});