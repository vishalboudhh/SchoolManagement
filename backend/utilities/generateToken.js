import jwt from 'jsonwebtoken';

export default (user) =>
    jwt.sign(
        {
            id:user._id,
            role:user.role
        },
        process.env.JWT_SECRET,
        {
            expiresIn:'1d'
        }
    );