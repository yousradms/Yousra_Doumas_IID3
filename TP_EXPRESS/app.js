const express = require('express');
const mongoose = require('mongoose');
const session = require('express-session');
const passport = require('passport');
const flash = require('connect-flash');
const path = require('path');

// Routes
const authRoutes = require('./routes/auth');
    // ← Ajoute './'
const booksRoutes = require('./routes/books');   // ← Ajoute './'

// Passport config
require('./config/passport')(passport);          // ← Ajoute './'

const app = express();

// --- CONFIGURATION DES VUES (AVANT LES ROUTES !) ---
app.set('view engine', 'pug');
app.set('views', path.join(__dirname, 'views'));

// --- MIDDLEWARES ---
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
app.use(session({
  secret: 'secret',
  resave: false,
  saveUninitialized: false
}));
app.use(flash());
app.use(passport.initialize());
app.use(passport.session());

// --- ROUTES (APRÈS LA CONFIGURATION) ---
app.use('/', authRoutes);
app.use('/books', booksRoutes);

// --- MongoDB Atlas ---
mongoose.connect(
  'mongodb+srv://yousradoumas9_db_user:yousra1234@cluster0.mgjowvy.mongodb.net/tp2authapp?retryWrites=true&w=majority',
  { useNewUrlParser: true, useUnifiedTopology: true }
)
.then(() => console.log('MongoDB Atlas connecté'))
.catch(err => console.log(err));

// --- Démarrage du serveur ---
const PORT = 3000;
app.listen(PORT, () => console.log(`Serveur démarré sur http://localhost:${PORT}`));