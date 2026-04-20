require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');
const Job = require('./models/Job');

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('Connected to MongoDB');

    // Clear existing data
    await Product.deleteMany({});
    await Job.deleteMany({});
    console.log('Cleared existing data');

    // Sample products
    const products = [
      {
        name: 'Gaming Laptop',
        description: 'High-performance gaming laptop with RTX 3090',
        price: 2499.99,
        category: 'Electronics',
        brand: 'ASUS',
        rating: 4.8,
        stock: 15,
        tags: ['computers', 'gaming', 'laptops'],
        inStock: true,
        specifications: {
          processor: 'Intel i9',
          ram: '32GB',
          storage: '1TB SSD',
          gpu: 'RTX 3090'
        }
      },
      {
        name: 'Wireless Mouse',
        description: 'Ergonomic wireless mouse with precision tracking',
        price: 49.99,
        category: 'Accessories',
        brand: 'Logitech',
        rating: 4.5,
        stock: 100,
        tags: ['accessories', 'mouse', 'wireless'],
        inStock: true,
        specifications: {
          connectivity: 'Wireless 2.4GHz',
          battery: '12 months',
          dpi: '4000'
        }
      },
      {
        name: 'Mechanical Keyboard',
        description: 'RGB mechanical gaming keyboard with cherry switches',
        price: 159.99,
        category: 'Accessories',
        brand: 'Corsair',
        rating: 4.7,
        stock: 45,
        tags: ['accessories', 'keyboard', 'gaming'],
        inStock: true,
        specifications: {
          type: 'Mechanical',
          switches: 'Cherry MX',
          lighting: 'RGB',
          connections: 'USB'
        }
      },
      {
        name: 'UltraWide Monitor',
        description: '38-inch curved UltraWide display for productivity and gaming',
        price: 799.99,
        category: 'Electronics',
        brand: 'LG',
        rating: 4.6,
        stock: 20,
        tags: ['monitors', 'displays', 'gaming'],
        inStock: true,
        specifications: {
          size: '38"',
          resolution: '3840x1600',
          refresh: '144Hz',
          panel: 'IPS'
        }
      },
      {
        name: 'Portable SSD',
        description: '1TB portable solid state drive with fast speeds',
        price: 129.99,
        category: 'Storage',
        brand: 'Samsung',
        rating: 4.9,
        stock: 60,
        tags: ['storage', 'portable', 'ssd'],
        inStock: true,
        specifications: {
          capacity: '1TB',
          speed: '1050MB/s',
          interface: 'USB-C',
          protection: 'Shock resistant'
        }
      }
    ];

    // Sample jobs
    const jobs = [
      {
        title: 'Senior Node.js Developer',
        description: 'We are looking for an experienced Node.js developer to join our growing team. Must have 5+ years of experience.',
        company: 'Tech Startup Inc',
        location: 'San Francisco, CA',
        jobType: 'Full-time',
        salary: { min: 120000, max: 180000, currency: 'USD' },
        experience: 'Senior',
        skills: ['Node.js', 'Express', 'MongoDB', 'Docker', 'AWS'],
        category: 'IT',
        deadline: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000), // 60 days from now
        remote: true,
        applications: 15,
        active: true
      },
      {
        title: 'Full-Stack Developer',
        description: 'Join our team as a full-stack developer. Work on modern web applications using React and Node.js.',
        company: 'Digital Solutions LLC',
        location: 'New York, NY',
        jobType: 'Full-time',
        salary: { min: 100000, max: 150000, currency: 'USD' },
        experience: 'Mid',
        skills: ['React', 'Node.js', 'JavaScript', 'SQL', 'Git'],
        category: 'IT',
        deadline: new Date(Date.now() + 45 * 24 * 60 * 60 * 1000),
        remote: false,
        applications: 28,
        active: true
      },
      {
        title: 'Junior Python Developer',
        description: 'Entry-level position for Python developers. Great opportunity to start your career.',
        company: 'Code Academy',
        location: 'Remote',
        jobType: 'Full-time',
        salary: { min: 60000, max: 80000, currency: 'USD' },
        experience: 'Entry',
        skills: ['Python', 'Django', 'REST API', 'Git'],
        category: 'IT',
        deadline: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
        remote: true,
        applications: 42,
        active: true
      },
      {
        title: 'DevOps Engineer',
        description: 'Seeking DevOps engineer with Kubernetes and Docker experience. Work on cloud infrastructure.',
        company: 'Cloud Systems Corp',
        location: 'Austin, TX',
        jobType: 'Full-time',
        salary: { min: 110000, max: 160000, currency: 'USD' },
        experience: 'Mid',
        skills: ['Docker', 'Kubernetes', 'AWS', 'CI/CD', 'Linux'],
        category: 'IT',
        deadline: new Date(Date.now() + 50 * 24 * 60 * 60 * 1000),
        remote: true,
        applications: 20,
        active: true
      },
      {
        title: 'Product Manager',
        description: 'Lead product development for our flagship application. Shape the future of our products.',
        company: 'Innovation Labs',
        location: 'Seattle, WA',
        jobType: 'Full-time',
        salary: { min: 130000, max: 180000, currency: 'USD' },
        experience: 'Senior',
        skills: ['Product Strategy', 'Data Analysis', 'Leadership', 'Communication'],
        category: 'Management',
        deadline: new Date(Date.now() + 40 * 24 * 60 * 60 * 1000),
        remote: false,
        applications: 35,
        active: true
      }
    ];

    // Insert sample data
    await Product.insertMany(products);
    console.log('✓ Inserted ' + products.length + ' sample products');

    await Job.insertMany(jobs);
    console.log('✓ Inserted ' + jobs.length + ' sample jobs');

    console.log('\nSeed data successfully inserted!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
};

seedData();
