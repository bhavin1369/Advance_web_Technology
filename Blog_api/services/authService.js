const User=require('../models/User')
const bcrypt=require('bcryptjs')
const jwt=require('jsonwebtoken')

class AuthService{
    async registerUser(name,email,password){
        const user= User.findOne({email})
        if(user){
            return {error: 'User already exists'}
        }
        user= new User({name,email,password})
        const salt= await bcrypt.genSalt(10)
        user.password= await bcrypt.hash(password,salt)
        await user.save()
        return {message: 'User registered successfully'}
    }
}
module.exports= new AuthService();