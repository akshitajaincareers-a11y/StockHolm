const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { PrismaClient } = require('@prisma/client');

const router = express.Router();
const prisma = new PrismaClient();

/**
 * POST /signup
 * Create a new user and organization
 * Body: { email, password, organizationName }
 */
router.post('/signup', async (req, res) => {
  try {
    const { email, password, organizationName } = req.body;

    // Validate all fields are present
    if (!email || !password || !organizationName) {
      return res.status(400).json({ message: 'Email, password, and organization name are required' });
    }

    // Check if email already exists
    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      return res.status(400).json({ message: 'Email already in use' });
    }

    // Hash password with bcryptjs (salt 10)
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create Organization
    const organization = await prisma.organization.create({
      data: {
        name: organizationName,
      },
    });

    // Create User
    const user = await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
        orgId: organization.id,
      },
    });

    // Generate JWT token
    const token = jwt.sign(
      {
        userId: user.id,
        orgId: organization.id,
        email: user.email,
      },
      process.env.JWT_SECRET || 'your-secret-key',
      { expiresIn: '7d' }
    );

    // Return 201 with token, user, and org
    res.status(201).json({
      token,
      user: {
        id: user.id,
        email: user.email,
        orgId: organization.id,
      },
      org: {
        id: organization.id,
        name: organization.name,
      },
    });
  } catch (error) {
    console.error('Signup error:', error);
    res.status(500).json({ message: 'Signup failed' });
  }
});

/**
 * POST /login
 * Authenticate user with email and password
 * Body: { email, password }
 */
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validate fields are present
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    // Find user by email
    const user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    // Compare password
    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    // Generate JWT token
    const token = jwt.sign(
      {
        userId: user.id,
        orgId: user.orgId,
        email: user.email,
      },
      process.env.JWT_SECRET || 'your-secret-key',
      { expiresIn: '7d' }
    );

    // Return 200 with token and user
    res.status(200).json({
      token,
      user: {
        id: user.id,
        email: user.email,
        orgId: user.orgId,
      },
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Login failed' });
  }
});

module.exports = router;
