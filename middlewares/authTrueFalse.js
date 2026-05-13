module.exports = (req, res) => {
    if(req.session.user) {
        return true;
    }
    return false;
}