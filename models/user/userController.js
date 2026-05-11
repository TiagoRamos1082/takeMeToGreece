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

}

