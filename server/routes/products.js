const express = require('express');
const { PrismaClient } = require('@prisma/client');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();
const prisma = new PrismaClient();

// Protect all product routes with authentication
router.use(authMiddleware);

/**
 * GET /
 * Get all products for authenticated user's organization
 * Returns: array of products ordered by createdAt descending
 */
router.get('/', async (req, res) => {
  try {
    const { orgId } = req.user;

    const products = await prisma.product.findMany({
      where: { orgId },
      orderBy: { createdAt: 'desc' },
    });

    res.status(200).json(products);
  } catch (error) {
    console.error('Error fetching products:', error);
    res.status(500).json({ message: 'Failed to fetch products' });
  }
});

/**
 * POST /
 * Create a new product
 * Body: { name, sku, description?, quantity?, costPrice?, sellingPrice?, lowStockThreshold? }
 */
router.post('/', async (req, res) => {
  try {
    const { orgId } = req.user;
    const { name, sku, description, quantity, costPrice, sellingPrice, lowStockThreshold } = req.body;

    // Validate required fields
    if (!name || !sku) {
      return res.status(400).json({ message: 'Name and SKU are required' });
    }

    // Check if SKU already exists for this organization
    const existingSku = await prisma.product.findFirst({
      where: {
        sku,
        orgId,
      },
    });

    if (existingSku) {
      return res.status(400).json({ message: 'SKU already exists for your organization' });
    }

    // Create product
    const product = await prisma.product.create({
      data: {
        orgId,
        name,
        sku,
        description: description || null,
        quantity: quantity || 0,
        costPrice: costPrice || null,
        sellingPrice: sellingPrice || null,
        lowStockThreshold: lowStockThreshold || 5,
      },
    });

    res.status(201).json(product);
  } catch (error) {
    console.error('Error creating product:', error);
    res.status(500).json({ message: 'Failed to create product' });
  }
});

/**
 * PUT /:id
 * Update a product
 * Body: { name?, sku?, description?, quantity?, costPrice?, sellingPrice?, lowStockThreshold? }
 */
router.put('/:id', async (req, res) => {
  try {
    const { orgId } = req.user;
    const { id } = req.params;
    const { name, sku, description, quantity, costPrice, sellingPrice, lowStockThreshold } = req.body;

    // Verify product exists and belongs to user's organization
    const product = await prisma.product.findFirst({
      where: {
        id,
        orgId,
      },
    });

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    // If SKU is being changed, check for duplicates
    if (sku && sku !== product.sku) {
      const existingSku = await prisma.product.findFirst({
        where: {
          sku,
          orgId,
        },
      });

      if (existingSku) {
        return res.status(400).json({ message: 'SKU already exists for your organization' });
      }
    }

    // Update product
    const updatedProduct = await prisma.product.update({
      where: { id },
      data: {
        name: name !== undefined ? name : product.name,
        sku: sku !== undefined ? sku : product.sku,
        description: description !== undefined ? description : product.description,
        quantity: quantity !== undefined ? quantity : product.quantity,
        costPrice: costPrice !== undefined ? costPrice : product.costPrice,
        sellingPrice: sellingPrice !== undefined ? sellingPrice : product.sellingPrice,
        lowStockThreshold: lowStockThreshold !== undefined ? lowStockThreshold : product.lowStockThreshold,
        updatedAt: new Date(),
      },
    });

    res.status(200).json(updatedProduct);
  } catch (error) {
    console.error('Error updating product:', error);
    res.status(500).json({ message: 'Failed to update product' });
  }
});

/**
 * DELETE /:id
 * Delete a product (hard delete)
 */
router.delete('/:id', async (req, res) => {
  try {
    const { orgId } = req.user;
    const { id } = req.params;

    // Verify product exists and belongs to user's organization
    const product = await prisma.product.findFirst({
      where: {
        id,
        orgId,
      },
    });

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    // Delete product
    await prisma.product.delete({
      where: { id },
    });

    res.status(200).json({ message: 'Product deleted' });
  } catch (error) {
    console.error('Error deleting product:', error);
    res.status(500).json({ message: 'Failed to delete product' });
  }
});

/**
 * GET /dashboard
 * Get dashboard statistics for organization
 * Returns: { totalProducts, totalQuantity, lowStockItems }
 */
router.get('/dashboard', async (req, res) => {
  try {
    const { orgId } = req.user;

    // Get all products for the organization
    const products = await prisma.product.findMany({
      where: { orgId },
    });

    // Count total products
    const totalProducts = products.length;

    // Sum all quantities
    const totalQuantity = products.reduce((sum, product) => sum + product.quantity, 0);

    // Find low stock items
    const lowStockItems = products.filter(
      (product) => product.quantity <= product.lowStockThreshold
    );

    res.status(200).json({
      totalProducts,
      totalQuantity,
      lowStockItems,
    });
  } catch (error) {
    console.error('Error fetching dashboard stats:', error);
    res.status(500).json({ message: 'Failed to fetch dashboard stats' });
  }
});

module.exports = router;
