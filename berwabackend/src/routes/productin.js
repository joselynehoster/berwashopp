const express = require('express');
require("dotenv").config();

const router = express.Router();
const db = require('../config/db');

router.post('/productin', async (req, res) => {
    const { ProductCode, Date, Quantity, Uniqueprice, TotalPrice} = req.body;

    if (!ProductCode || !Date|| !Quantity || !Uniqueprice ||!TotalPrice) {
        return res.status(400).json({ message: 'Fill required fields' });
    }

    try {
        await db.query(
            'INSERT INTO Productin (ProductCode,Date,Quantity,Uniqueprice,TotalPrice) VALUES (?, ?, ?, ?,?)',
            [ProductCode,Date,Quantity,Uniqueprice,TotalPrice]
        );

        return res.status(200).json({ message: 'successfully' });

    } catch (err) {
        console.error('Error:', err);
        return res.status(500).json({ message: 'Internal server error' });
    }
});


router.get('/productin',async(req,res)=>{
    try {
        const[rows]= await db.query('SELECT * FROM ProductIn');
        if(rows.length === 0){
            return res.status(404).json({message: 'user not found'})
        }
       return  res.status(200).json(rows);
        
    } catch (err) {
        console.error('error is',err);
        return res.status(500).json({message : "internal server error"})
        
    }
});

router.put('/productin/:ProductCode',async(req,res)=>{
       const { ProductCode } = req.params;
    const { Date, Quantity, Uniqueprice, TotalPrice } = req.body;

    if (!Date|| !Quantity || !Uniqueprice ||!TotalPrice) {
        return res.status(400).json({ message: 'Fill required fields' });
    }
     try {
        const [result] = await db.query(
            'UPDATE productin SET  Date=?, Quantity =?, Uniqueprice =?, TotalPrice =? WHERE ProductCode = ?',
            [Date, Quantity, Uniqueprice, TotalPrice,ProductCode]
        );
        if (result.length === 0) {
            return res.status(404).json({ message: ' not found' });
    }
      return res.status(200).json({
            message: ' updated successfully'
        });

    } catch (err) {
        console.error('Error:', err);
        return res.status(500).json({ message: 'Internal server error' });
    }
});

router.delete('/productin/:ProductCode',async(req,res)=>{
 
        const { ProductCode } = req.params;

    // check if id is provided
    if (!ProductCode) {
        return res.status(400).json({ message: 'Service ID is required' });
    }

    try {
        const [result] = await db.query(
            'DELETE FROM productin WHERE PoductCode = ?',
            [ProductCode]
        );

        // check if record exists
        if (result.length === 0) {
            return res.status(404).json({ message: ' not found' });
        }

        return res.status(200).json({
            message: ' deleted successfully'
        });

    } catch (err) {
        console.error('Error:', err);
        return res.status(500).json({ message: 'Internal server error' });
    }

});

module.exports = router;