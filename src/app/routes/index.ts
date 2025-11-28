import express from 'express';
import { Userrouter } from '../modules/user/user.route';
import { authRouter } from '../modules/auth/auth.routes';


const router = express.Router();

const moduleRoutes = [
    {
        path: '/user',
        route: Userrouter
    },
    {
        path: '/auth',
        route: authRouter
    }
];

moduleRoutes.forEach(route => router.use(route.path, route.route))

export default router;