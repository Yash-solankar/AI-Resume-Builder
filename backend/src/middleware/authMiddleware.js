import jwt from 'jsonwebtoken';

export const protect = (req, res, next) => {
    // 1. Get token from the request header
    const authHeader = req.header('Authorization');
    const token = authHeader && authHeader.split(' ')[1]; // Format: "Bearer TOKEN"

    // 2. Check if no token is present
    if (!token) {
        return res.status(401).json({ msg: 'No token, authorization denied' });
    }

    try {
        // 3. Verify the token using the secret from your authController
        // Your authController.js uses JWT_SECRET
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        
        // 4. If valid, attach the user's token PAYLOAD to the request object
        // The payload you create in authController.js is { user: { id: user.id } }
        // This line makes req.user = { id: user.id }
        req.user = decoded.user; 
        
        // This will now work with resumeController.js, which expects req.user.id
        next(); 
    } catch (err) {
        // This will catch an invalid/expired token
        res.status(401).json({ msg: 'Token is not valid' });
    }
};