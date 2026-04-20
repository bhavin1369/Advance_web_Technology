const authservice = require('../services/authService')
class AuthController {
    async registerUser(req, res) {
       let ret = await authservice.registerUser(req.body);
       if(typeof(ret)==String){
        res.json({
            status: 'error',
            message: 'problem in registration process'
        })
        }
        else{
            res.json({
                status: 'success',
                message: 'User registered successfully'
            })
        }
    }
}
module.exports = new AuthController()