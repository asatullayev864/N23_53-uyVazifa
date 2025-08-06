import { Router } from "express";
import universityRouter from './university.route.js';
import groupRouter from './group.route.js';
import studentRouter from './university.route.js';

const router = Router();

router
    .use('/university', universityRouter)
    .use('/group', groupRouter)
    .use('/student', studentRouter)

export default router;