import express from 'express';
import { user } from '../controller/user.js';


const router = express.Router();

router.post("/",user);

export default router;
