const User = require('./userModel');
const bcrypt = require('bcryptjs');

exports.register = async function(req, res) {

    const { nickname, name, email, password, confirmPassword } = req.body;
    
    try {
        if(password !== confirmPassword) {
            req.flash('error', 'Senhas Não Coicidem');
            return res.redirect('/register');
        }

        const nicknameExists = await User.findOne({where: { nickname }});
        if(nicknameExists){
            req.flash('error', 'nickname já existe!');
            return res.redirect('/register');
        } 

        const emailExists = await User.findOne({where: {email}});
        if(emailExists) {
            req.flash('error', 'email já usado!');
            return res.redirect('/register');
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        await User.create({
            nickname,
            name,
            email,
            password: hashedPassword
        });

        req.flash('success', 'Conta criada com sucesso!');
        res.redirect('/login');
        
    } catch(error) {
        console.error(error)
        req.flash('error', 'Erro ao criar a Conta! Verificar os dados informados');
        res.redirect('/register');
    }

};

exports.login = async function(req, res) {

    const { login, password } = req.body;
    const { Op } =require('sequelize');

    try {
        // buscar usuario pelo email ou nickname
        const user = await User.findOne({
            where: {
                [Op.or]: [{email: login}, {nickname: login}]
            }
        });

        // verificar se usuario existe e senha bate com a salva
        if(!user || !(await bcrypt.compare(password, user.password))) {
            req.flash('error', 'Email/Nickname ou senha incorretos');
            return res.redirect('/login');
        }

        // criar sessao do usuario
        req.session.user = {
            id: user.id,
            nickname: user.nickname,
            email: user.email
        };

        res.redirect('/');

    } catch(error) {
        console.error(error);
        req.flash('error', 'Erro!');
        res.redirect('/login');
    }
};

exports.logout = function(req, res) {
    req.session.destroy(() => {
        res.redirect('/');
    });
}

