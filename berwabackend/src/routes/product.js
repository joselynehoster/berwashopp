const express = require('express');
require("dotenv").config();

const router = express.Router();
const db = require('../config/db');

router.post('/product', async (req, res) => {
    const { ProductCode, ProductName } = req.body;

    if (!ProductCode || !ProductName) {
        return res.status(400).json({ message: 'Fill required fields' });
    }

    try {
        await db.query(
            'INSERT INTO Product (ProductCode, ProductName) VALUES (?, ?)',
            [ProductCode, ProductName]
        );

        return res.status(200).json({ message: 'successfully' });

    } catch (err) {
        console.error('Error:', err);
        return res.status(500).json({ message: 'Internal server error' });
    }
});


router.get('/product',async(req,res)=>{
    try {
        const[rows]= await db.query('SELECT * FROM product');
        if(rows.length === 0){
            return res.status(404).json({message: 'user not found'})
        }
       return  res.status(200).json(rows);
        
    } catch (err) {
        console.error('error is',err);
        return res.status(500).json({message : "internal server error"})
        
    }
});

router.put('/product/:ProductCode',async(req,res)=>{
       const { ProductCode } = req.params;
    const { ProductName } = req.body;

    if (!ProductName) {
        return res.status(400).json({ message: 'Fill required fields' });
    }
     try {
        const [result] = await db.query(
            'UPDATE Product SET ProductName = ? WHERE ProductCode = ?',
            [ProductName, ProductCode]
        );
        // KOSORA HANO: UPDATE isubiza object, twahinduye result.length biba result.affectedRows
        if (result.affectedRows === 0) {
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

// SIMBUZA ROUTER.DELETE YAWE IYI CODE MURI BACKEND (routes/product.js):
router.delete('/product/:ProductCode', async (req, res) => {
    const { ProductCode } = req.params;

    if (!ProductCode) {
        return res.status(400).json({ message: "Code is required" });
    }

    try {
        // 1. Banza usibe aho iki gicuruzwa cyakoreshejwe mu madosiye y'iduka
        await db.query('DELETE FROM ProductIn WHERE ProductCode = ?', [ProductCode]);
        await db.query('DELETE FROM ProductOut WHERE ProductCode = ?', [ProductCode]);

        // 2. Noneho ubu ngubu ushobora safely kusiba igicuruzwa nyirizina
        const [result] = await db.query(
            'DELETE FROM product WHERE ProductCode = ?',
            [ProductCode]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "Product not found" });
        }

        return res.status(200).json({ message: 'deleted successfully' });

    } catch (err) {
        console.error('Error:', err);
        return res.status(500).json({ message: "Internal server error" });
    }
});

module.exports = router;
