import express from 'express';
import { AuthController } from './auth.controller';

const router = express.Router();

router.post(
    "/login",
    AuthController.loginWithEmailAndPassword
)

router.get(
    "/me",
    AuthController.getMe
)


router.post(
    '/change-password',
    // auth(
    //     UserRole.ADMIN
    // ),
    AuthController.changePassword
);


export const authRouter = router;

