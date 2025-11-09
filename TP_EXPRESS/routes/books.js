const express = require('express');
const router = express.Router();

// Middleware pour vérifier si utilisateur connecté
function isAuthenticated(req, res, next) {
    if (req.isAuthenticated()) return next();
    req.flash('error', 'Vous devez être connecté pour accéder à cette page');
    res.redirect('/login');
}

// Livres stockés localement
const books = [
    { title: 'Livre 1', author: 'Auteur 1' },
    { title: 'Livre 2', author: 'Auteur 2' },
    { title: 'Livre 3', author: 'Auteur 3' }
];

// Page livres
router.get('/', isAuthenticated, (req, res) => {
    res.render('books', { user: req.user, books });
});

module.exports = router;
