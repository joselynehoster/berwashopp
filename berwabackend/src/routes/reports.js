const express = require('express');
const router = express.Router();
const db = require('../config/db');

// GET INVENTORY SUMMARY REPORT
router.get('/reports', async (req, res) => {
    try {
        // 1. Kubara igiteranyo cy'amafaranga yose y'ibyinjiye (Total Stock In Value)
        const [stockInSum] = await db.query('SELECT SUM(TotalPrice) as totalIn FROM ProductIn');
        
        // 2. Kubara igiteranyo cy'amafaranga yose y'ibyasohotse/Sales (Total Stock Out Value)
        const [stockOutSum] = await db.query('SELECT SUM(TotalPrice) as totalOut FROM ProductOut');

        // 3. Kureba ibintu byose biherutse kwinjira (Recent Transactions)
        const [recentIn] = await db.query('SELECT * FROM ProductIn ORDER BY Date DESC LIMIT 5');

        return res.status(200).json({
            totalStockIn: stockInSum[0].totalIn || 0,
            totalStockOut: stockOutSum[0].totalOut || 0,
            recentTransactions: recentIn
        });

    } catch (err) {
        console.error('Error generating report:', err);
        return res.status(500).json({ message: 'Internal server error' });
    }
});

module.exports = router;
