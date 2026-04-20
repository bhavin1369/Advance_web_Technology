const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const Job = require('../models/Job');

// Combined search endpoint
router.get('/all', async (req, res) => {
  try {
    const { q, limit = 10, type = 'all' } = req.query;

    if (!q || q.trim() === '') {
      return res.status(400).json({ error: 'Search query is required' });
    }

    const searchLimit = parseInt(limit);
    const results = {};

    if (type === 'products' || type === 'all') {
      results.products = await Product.find(
        { $text: { $search: q } },
        { score: { $meta: 'textScore' } }
      )
        .sort({ score: { $meta: 'textScore' } })
        .limit(searchLimit)
        .exec();
    }

    if (type === 'jobs' || type === 'all') {
      results.jobs = await Job.find(
        { $text: { $search: q } },
        { score: { $meta: 'textScore' } }
      )
        .sort({ score: { $meta: 'textScore' } })
        .limit(searchLimit)
        .exec();
    }

    res.json({
      success: true,
      query: q,
      results
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Search products
router.get('/products', async (req, res) => {
  try {
    const { q, page = 1, limit = 20, category, minPrice, maxPrice } = req.query;

    if (!q || q.trim() === '') {
      return res.status(400).json({ error: 'Search query is required' });
    }

    const filter = { $text: { $search: q } };
    if (category) filter.category = category;

    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = parseFloat(minPrice);
      if (maxPrice) filter.price.$lte = parseFloat(maxPrice);
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const products = await Product.find(
      filter,
      { score: { $meta: 'textScore' } }
    )
      .sort({ score: { $meta: 'textScore' } })
      .skip(skip)
      .limit(parseInt(limit))
      .exec();

    const total = await Product.countDocuments(filter);

    res.json({
      success: true,
      query: q,
      data: products,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / parseInt(limit))
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Search jobs
router.get('/jobs', async (req, res) => {
  try {
    const {
      q,
      page = 1,
      limit = 20,
      location,
      jobType,
      experience,
      minSalary,
      maxSalary
    } = req.query;

    if (!q || q.trim() === '') {
      return res.status(400).json({ error: 'Search query is required' });
    }

    const filter = { $text: { $search: q } };
    if (location) {
      filter.location = { $regex: location, $options: 'i' };
    }
    if (jobType) filter.jobType = jobType;
    if (experience) filter.experience = experience;

    if (minSalary || maxSalary) {
      filter['salary.min'] = {};
      if (minSalary) {
        filter['salary.min'].$gte = parseFloat(minSalary);
      }
      if (maxSalary) {
        filter['salary.max'].$lte = parseFloat(maxSalary);
      }
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const jobs = await Job.find(
      filter,
      { score: { $meta: 'textScore' } }
    )
      .sort({ score: { $meta: 'textScore' } })
      .skip(skip)
      .limit(parseInt(limit))
      .exec();

    const total = await Job.countDocuments(filter);

    res.json({
      success: true,
      query: q,
      data: jobs,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / parseInt(limit))
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get filter options for products
router.get('/products/filters/options', async (req, res) => {
  try {
    const categories = await Product.distinct('category');
    const brands = await Product.distinct('brand');
    const tags = await Product.distinct('tags');

    const priceRange = await Product.aggregate([
      {
        $group: {
          _id: null,
          minPrice: { $min: '$price' },
          maxPrice: { $max: '$price' }
        }
      }
    ]);

    res.json({
      success: true,
      filters: {
        categories,
        brands,
        tags,
        priceRange: priceRange[0] || { minPrice: 0, maxPrice: 0 }
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get filter options for jobs
router.get('/jobs/filters/options', async (req, res) => {
  try {
    const categories = await Job.distinct('category');
    const locations = await Job.distinct('location');
    const companies = await Job.distinct('company');
    const skills = await Job.distinct('skills');

    const salaryRange = await Job.aggregate([
      {
        $group: {
          _id: null,
          minSalary: { $min: '$salary.min' },
          maxSalary: { $max: '$salary.max' }
        }
      }
    ]);

    res.json({
      success: true,
      filters: {
        categories,
        locations,
        companies,
        skills,
        jobTypes: ['Full-time', 'Part-time', 'Contract', 'Temporary', 'Freelance'],
        experiences: ['Entry', 'Mid', 'Senior', 'Executive'],
        salaryRange: salaryRange[0] || { minSalary: 0, maxSalary: 0 }
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
