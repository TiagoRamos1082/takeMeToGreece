var express = require('express');
var router = express.Router();
const userController = require('../models/user/userController.js')
const authMiddle = require('../middlewares/auth.js');

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Site T1!', page: 'inicio'});
});

router.get('/sobre', authMiddle, function(req, res) {
  res.render('sobre', { title: 'Site T1!', page: 'sobre'});
});

router.get('/login', function(req, res, next){
  res.render('login', { title: 'Site T1!', title2: 'Login', page: 'login'});
});

router.get('/register', function(req, res, next) {
  res.render('register', { title: 'Site T1!', title2: 'Cadastro', page: 'register'})
});

router.post('/register', userController.register);

router.post('/login', userController.login);

router.get('/logout', userController.logout);

module.exports = router;
