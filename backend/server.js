const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

const leadRoutes = require('./routes/leadRoutes');

app.use('/api/leads', leadRoutes);

const authRoutes = require('./routes/authRoutes');

app.use('/api/auth', authRoutes);

app.get('/', (req, res) => {
    res.send("CRM Backend Running");
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});