import express from 'express';
import cors from 'cors';
import pool from './db/index.js';
import cartRouter from './routes/cart.js';
import createuser from './routes/createuser.js';
import getproducts from './routes/products.js';

const app = express();

app.use(cors({
  origin: "http://localhost:3000"            
}));

app.use(express.json());

const PORT  = process.env.PORT

app.get('/product', async (req, res) => {
  const result = await pool.query('SELECT * FROM products');
  res.json(result.rows);
})

app.use("/api/products",getproducts);
 app.use("/api/user", createuser);
 app.use("/api/cart", cartRouter);

app.listen(PORT,() => {
  console.log('Server is running on port 5000');
});