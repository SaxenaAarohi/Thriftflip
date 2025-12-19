import express from 'express';
import { cart } from "../controller/cart.js";

const router = express.Router();

router.post("/",cart);

export default router;
