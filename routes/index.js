var express = require('express');
var router = express.Router();
const userController = require('../models/user/userController.js')

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Site T1!', page: 'inicio'});
});

router.get('/login', function(req, res, next){
  res.render('login', { title: 'Site T1!', title2: 'Login', page: 'login'});
});

router.get('/register', function(req, res, next) {
  res.render('register', { title: 'Site T1!', title2: 'Cadastro', page: 'register'})
});

router.post('/register', userController.register);

module.exports = router;
