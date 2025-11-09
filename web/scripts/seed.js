const { MongoClient } = require('mongodb');
const fs = require('fs');
const path = require('path');

const uri = process.env.MONGODB_URI;
if (!uri) {
  console.error('MONGODB_URI environment variable is not set');
  process.exit(1);
}

async function seedDatabase() {
  const client = new MongoClient(uri);

  try {
    await client.connect();
    console.log('Connected to MongoDB');

    const db = client.db('hairshop');
    const productsCollection = db.collection('products');

    // Read seed data
    const seedPath = path.join(__dirname, '../../seed_products.json');
    const seedData = JSON.parse(fs.readFileSync(seedPath, 'utf8'));

    // Clear existing products (optional - comment out if you want to keep existing data)
    // await productsCollection.deleteMany({});

    // Insert products
    for (const product of seedData) {
      // Check if product already exists
      const existing = await productsCollection.findOne({ _id: product._id });
      if (!existing) {
        await productsCollection.insertOne(product);
        console.log(`Inserted product: ${product.title}`);
      } else {
        console.log(`Product already exists: ${product.title}`);
      }
    }

    console.log('Database seeding completed!');
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  } finally {
    await client.close();
  }
}

seedDatabase();

