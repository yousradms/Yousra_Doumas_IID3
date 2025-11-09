const express = require('express');
const passport = require('passport');
const User = require('../models/User');
const router = express.Router();

// Page inscription
router.get('/register', (req, res) => res.render('register'));

// Inscription POST
router.post('/register', async (req, res) => {
    const { username, password, password2 } = req.body;
    if (password !== password2) {
        req.flash('error', 'Les mots de passe ne correspondent pas');
        return res.redirect('/register');
    }
    try {
        let user = await User.findOne({ username });
        if (user) {
            req.flash('error', 'Nom d’utilisateur déjà utilisé');
            return res.redirect('/register');
        }
        user = new User({ username, password });
        await user.save();
        req.flash('success', 'Inscription réussie, connectez-vous');
        res.redirect('/login');
    } catch (err) {
        console.log(err);
        res.redirect('/register');
    }
});

// Page login
router.get('/login', (req, res) => res.render('login'));

// Login POST
router.post('/login', passport.authenticate('local', {
    successRedirect: '/books',
    failureRedirect: '/login',
    failureFlash: true
}));

// Logout
router.get('/logout', (req, res) => {
    req.logout(() => {
        req.flash('success', 'Déconnexion réussie');
        res.redirect('/login');
    });
});

module.exports = router;
