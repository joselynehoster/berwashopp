const express = require('express');
require("dotenv").config();

const router = express.Router();
const db = require('../config/db');

router.post('/productout', async (req, res) => {
    const { ProductCode, Date, Quantity, Uniqueprice, TotalPrice} = req.body;

    if (!ProductCode || !Date|| !Quantity || !Uniqueprice ||!TotalPrice) {
        return res.status(400).json({ message: 'Fill required fields' });
    }

    try {
        await db.query(
            'INSERT INTO Productout (ProductCode,Date,Quantity,Uniqueprice,TotalPrice) VALUES (?, ?, ?, ?,?)',
            [ProductCode,Date,Quantity,Uniqueprice,TotalPrice]
        );

        return res.status(200).json({ message: 'successfully' });

    } catch (err) {
        console.error('Error:', err);
        return res.status(500).json({ message: 'Internal server error' });
    }
});


router.get('/productout',async(req,res)=>{
    try {
        const[rows]= await db.query('SELECT * FROM ProductOut');
        if(rows.length === 0){
            return res.status(404).json({message: 'user not found'})
        }
       return  res.status(200).json(rows);
        
    } catch (err) {
        console.error('error is',err);
        return res.status(500).json({message : "internal server error"})
        
    }
});

router.put('/productout/:ProductCode',async(req,res)=>{
       const { ProductCode } = req.params;
    const {Date,Quantity,UniquePrice,TotalPrice} = req.body;

    if (!Date || !Quantity ||!UniquePrice|| !TotalPrice) {
        return res.status(400).json({ message: 'Fill required fields' });
    }
     try {
        const [result] = await db.query(
            'UPDATE productout SET Date= ?, Quantity = ? , UniquePrice=?, TotalPrice=? WHERE ProductCode = ?',
            [Date, Quantity,UniquePrice,TotalPrice, ProductCode]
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

router.delete('/productout/:ProductCode',async(req,res)=>{
 
        const { ProductCode } = req.params;

    
    if (!ProductCode) {
        return res.status(400).json({ message: 'code is required' });
    }

    try {
        const [result] = await db.query(
            'DELETE FROM productout WHERE ProductCode = ?',
            [ProductCode]
        );

        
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