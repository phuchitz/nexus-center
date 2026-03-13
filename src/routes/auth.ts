import express, { Router, type Request, type Response } from 'express';
import { register, login } from '../controllers/authController';
import passport from 'passport';

const router: Router = express.Router();

router.post('/register', (req: Request, res: Response)=>{});
router.post('/login', (req: Request, res: Response)=>{});

// Google Auth
router.get('/google', passport.authenticate('google', {
    scope: ['profile', 'email']
}));

router.get('/google/callback', passport.authenticate('google', { failureRedirect: '/' }), (req, res) => {
    res.redirect('/'); // Redirect to your desired URL
});

// Facebook Auth
router.get('/facebook', passport.authenticate('facebook'));

router.get('/facebook/callback', passport.authenticate('facebook', { failureRedirect: '/' }), (req, res) => {
    res.redirect('/'); // Redirect to your desired URL
});

export default router;
