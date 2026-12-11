import User from '../models/User.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

// Helper function to generate both tokens
const generateTokens = (user) => {
  // Create the access token (short-lived)
  const accessToken = jwt.sign(
    { user: { id: user.id } }, // Payload matches resumeController
    process.env.JWT_SECRET,
    { expiresIn: '15m' } // Expires in 15 minutes
  );

  // Create the refresh token (long-lived)
  const refreshToken = jwt.sign(
    { user: { id: user.id } },
    process.env.JWT_REFRESH_SECRET, // Use a DIFFERENT secret
    { expiresIn: '7d' } // Expires in 7 days
  );

  return { accessToken, refreshToken };
};

// @desc    Register a new user
export const signup = async (req, res) => {
    const { name, email, password } = req.body;

    try {
        let user = await User.findOne({ email });
        if (user) {
            return res.status(400).json({ msg: 'User with this email already exists' });
        }

        user = new User({ name, email, password });

        const salt = await bcrypt.genSalt(10);
        user.password = await bcrypt.hash(password, salt);
        
        await user.save();

        const { accessToken, refreshToken } = generateTokens(user);

        res.cookie('refreshToken', refreshToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict',
            maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
        });

        res.status(201).json({ accessToken, user: { id: user.id, name: user.name, email: user.email } });

    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
};

// @desc    Auth user & get token
export const login = async (req, res) => {
    const { email, password } = req.body;

    try {
        let user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ msg: 'Invalid credentials' });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ msg: 'Invalid credentials' });
        }

        const { accessToken, refreshToken } = generateTokens(user);

        res.cookie('refreshToken', refreshToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: process.env.NODE_ENV === 'production' ? 'strict' : 'lax',
            maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
        });

        res.json({ accessToken, user: { id: user.id, name: user.name, email: user.email } });

    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
};

// @desc    Get a new access token using a refresh token
export const refreshAccessToken = async (req, res) => {
  const token = req.cookies.refreshToken;
  if (!token) {
    return res.status(401).json({ msg: 'No refresh token, authorization denied' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_REFRESH_SECRET);
    
    // This User.findById was the part that was failing
    const user = await User.findById(decoded.user.id);
    if (!user) {
        return res.status(401).json({ msg: 'User not found' });
    }

    // Issue a new access token
    const accessToken = jwt.sign(
      { user: { id: user.id } },
      process.env.JWT_SECRET,
      { expiresIn: '15m' }
    );

    res.json({ accessToken, user: { id: user.id, name: user.name, email: user.email } });
  } catch (err) {
    console.error(err.message);
    return res.status(401).json({ msg: 'Refresh token is not valid' });
  }
};

// @desc    Logout user (clear cookie)
export const logout = (req, res) => {
  res.cookie('refreshToken', '', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: process.env.NODE_ENV === 'production' ? 'strict' : 'lax',
    expires: new Date(0), // Expire the cookie immediately
  });
  res.status(200).json({ msg: 'Logged out successfully' });
};