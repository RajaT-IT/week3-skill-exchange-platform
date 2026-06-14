const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const skillRoutes = require('./routes/skillRoutes');
app.use('/api/skills', skillRoutes);

const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Server Running on Port ${PORT}`);
});