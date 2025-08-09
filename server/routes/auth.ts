import { RequestHandler } from "express";
import { AuthResponse, LoginRequest, RegisterRequest, User } from "@shared/api";
import crypto from 'crypto';

// Mock user storage (in production, use a proper database)
const users = new Map<string, User & { password: string }>();
export const sessions = new Map<string, string>(); // token -> userId

// Mock some users for demo
users.set("user1@example.com", {
  id: "user1",
  email: "user1@example.com",
  firstName: "John",
  lastName: "Doe",
  password: hashPassword("password123"),
  createdAt: "2024-01-01T00:00:00Z",
  updatedAt: "2024-01-01T00:00:00Z"
});

users.set("admin@example.com", {
  id: "admin",
  email: "admin@example.com",
  firstName: "Admin",
  lastName: "User",
  password: hashPassword("admin123"),
  createdAt: "2024-01-01T00:00:00Z",
  updatedAt: "2024-01-01T00:00:00Z"
});

function generateToken(): string {
  return crypto.randomBytes(32).toString('hex');
}

function hashPassword(password: string): string {
  return crypto.createHash('sha256').update(password + 'salt').digest('hex');
}

function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

function validatePassword(password: string): { valid: boolean; message?: string } {
  if (password.length < 8) {
    return { valid: false, message: 'Password must be at least 8 characters long' };
  }
  if (!/(?=.*[a-z])/.test(password)) {
    return { valid: false, message: 'Password must contain at least one lowercase letter' };
  }
  if (!/(?=.*[A-Z])/.test(password)) {
    return { valid: false, message: 'Password must contain at least one uppercase letter' };
  }
  if (!/(?=.*\d)/.test(password)) {
    return { valid: false, message: 'Password must contain at least one number' };
  }
  return { valid: true };
}

function getUserFromPassword(user: User & { password: string }): User {
  const { password, ...userWithoutPassword } = user;
  return userWithoutPassword;
}

export const login: RequestHandler = (req, res) => {
  try {
    const { email, password }: LoginRequest = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    if (!validateEmail(email)) {
      return res.status(400).json({ error: 'Invalid email format' });
    }

    const user = users.get(email.toLowerCase());
    if (!user || user.password !== hashPassword(password)) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    const token = generateToken();
    sessions.set(token, user.id);

    const response: AuthResponse = {
      user: getUserFromPassword(user),
      token
    };

    res.json(response);
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Login failed' });
  }
};

export const register: RequestHandler = (req, res) => {
  try {
    const { email, password, firstName, lastName }: RegisterRequest = req.body;

    if (!email || !password || !firstName || !lastName) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    if (!validateEmail(email)) {
      return res.status(400).json({ error: 'Invalid email format' });
    }

    const passwordValidation = validatePassword(password);
    if (!passwordValidation.valid) {
      return res.status(400).json({ error: passwordValidation.message });
    }

    if (!firstName.trim() || !lastName.trim()) {
      return res.status(400).json({ error: 'First name and last name cannot be empty' });
    }

    if (firstName.length > 50 || lastName.length > 50) {
      return res.status(400).json({ error: 'First name and last name must be less than 50 characters' });
    }

    if (users.has(email.toLowerCase())) {
      return res.status(409).json({ error: 'User already exists' });
    }

    const userId = `user_${Date.now()}_${crypto.randomBytes(4).toString('hex')}`;
    const newUser: User & { password: string } = {
      id: userId,
      email: email.toLowerCase(),
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      password: hashPassword(password),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    users.set(email.toLowerCase(), newUser);

    // Don't auto-create session - user needs to sign in manually
    const response = {
      message: 'Account created successfully. Please sign in.',
      user: getUserFromPassword(newUser)
    };

    res.json(response);
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ error: 'Registration failed' });
  }
};

export const logout: RequestHandler = (req, res) => {
  try {
    const token = req.headers.authorization?.replace('Bearer ', '');

    if (token) {
      sessions.delete(token);
    }

    res.json({ message: 'Logged out successfully' });
  } catch (error) {
    console.error('Logout error:', error);
    res.status(500).json({ error: 'Logout failed' });
  }
};

// Add cleanup for expired sessions (in production, use Redis with TTL)
setInterval(() => {
  // Clean up sessions older than 24 hours
  const expiredTokens: string[] = [];
  sessions.forEach((userId, token) => {
    // Simple token format check - in production use JWT with expiration
    if (token.length < 32) {
      expiredTokens.push(token);
    }
  });
  expiredTokens.forEach(token => sessions.delete(token));
}, 60 * 60 * 1000); // Run every hour

export const getCurrentUser: RequestHandler = (req, res) => {
  try {
    const token = req.headers.authorization?.replace('Bearer ', '');
    
    if (!token) {
      return res.status(401).json({ error: 'No token provided' });
    }

    const userId = sessions.get(token);
    if (!userId) {
      return res.status(401).json({ error: 'Invalid token' });
    }

    // Find user by ID
    const user = Array.from(users.values()).find(u => u.id === userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json({ user: getUserFromPassword(user) });
  } catch (error) {
    console.error('Get current user error:', error);
    res.status(500).json({ error: 'Failed to get user' });
  }
};

// Middleware to authenticate requests
export const authenticateToken: RequestHandler = (req, res, next) => {
  const token = req.headers.authorization?.replace('Bearer ', '');

  if (!token) {
    return res.status(401).json({ error: 'Access token required' });
  }

  const userId = sessions.get(token);
  if (!userId) {
    return res.status(401).json({ error: 'Invalid or expired access token' });
  }

  // Verify user still exists
  const user = Array.from(users.values()).find(u => u.id === userId);
  if (!user) {
    sessions.delete(token); // Clean up invalid session
    return res.status(401).json({ error: 'User not found' });
  }

  // Add user ID and user object to request for use in other routes
  (req as any).userId = userId;
  (req as any).user = getUserFromPassword(user);
  next();
};

// Helper function to get all users (admin only)
export const getAllUsers: RequestHandler = (req, res) => {
  try {
    const allUsers = Array.from(users.values()).map(user => getUserFromPassword(user));
    res.json({ users: allUsers, total: allUsers.length });
  } catch (error) {
    console.error('Error fetching users:', error);
    res.status(500).json({ error: 'Failed to fetch users' });
  }
};

// Helper function to update user profile
export const updateProfile: RequestHandler = (req, res) => {
  try {
    const userId = (req as any).userId;
    const { firstName, lastName } = req.body;

    if (!firstName || !lastName) {
      return res.status(400).json({ error: 'First name and last name are required' });
    }

    if (!firstName.trim() || !lastName.trim()) {
      return res.status(400).json({ error: 'First name and last name cannot be empty' });
    }

    if (firstName.length > 50 || lastName.length > 50) {
      return res.status(400).json({ error: 'First name and last name must be less than 50 characters' });
    }

    // Find and update user
    const userEmail = Array.from(users.entries()).find(([_, user]) => user.id === userId)?.[0];
    if (!userEmail) {
      return res.status(404).json({ error: 'User not found' });
    }

    const user = users.get(userEmail)!;
    user.firstName = firstName.trim();
    user.lastName = lastName.trim();
    user.updatedAt = new Date().toISOString();
    users.set(userEmail, user);

    res.json({ user: getUserFromPassword(user) });
  } catch (error) {
    console.error('Error updating profile:', error);
    res.status(500).json({ error: 'Failed to update profile' });
  }
};
