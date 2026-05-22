require("dotenv").config();
const mysql=require("mysql2/promise");
const db=mysql.createPool({
    host:process.env.DB_HOST ,
    password:process.env.DB_PASSWORD,
    user:process.env.DB_USER,
    database:process.env.DB_NAME
});
module.exports=db;