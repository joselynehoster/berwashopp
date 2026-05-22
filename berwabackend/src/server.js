const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());
app.use(bodyParser.json());

// Fix: Added the missing "require" keyword
const product = require('./routes/product');
const productin = require('./routes/productin');
const productout = require('./routes/productout');
const shopkeeper= require('./routes/outh');
const reports=require('./routes/reports')

app.use('/api', product);
app.use('/api', productin);
app.use('/api', productout);
app.use('/api', shopkeeper);
app.use('/api', reports);


const port = process.env.port || 5000;
app.listen(port, () => {
    console.log(`server running on http://localhost:${port}`);
});
