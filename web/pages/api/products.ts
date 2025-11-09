import type { NextApiRequest, NextApiResponse } from 'next';
import { fallbackProducts } from '@/lib/products-data';

// Update fallback products to include new category structure
const updatedFallbackProducts = fallbackProducts.map((product: any) => ({
  ...product,
  hairType: product.hairType || (product.categories?.includes('real-hair') ? 'real' : 
                                 product.categories?.includes('synthetic-hair') ? 'synthetic' : 
                                 product.categories?.includes('hair-care') ? 'care' : undefined),
}));

// Products are now directly imported and used

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'GET') {
    try {
      // Try to connect to MongoDB if URI is available
      if (process.env.MONGODB_URI) {
        try {
          const { default: clientPromise } = await import('@/lib/mongodb');
          const client = await clientPromise;
          const db = client.db('hairshop');
          const products = await db.collection('products').find({}).limit(50).toArray();
          
          // If database has products, return them
          if (products && products.length > 0) {
            return res.json(products);
          }
          // If database is empty, fall back to seed data
          console.log('Database is empty, using fallback products');
        } catch (dbError) {
          console.error('MongoDB connection error, using fallback products:', dbError);
          // Fall through to use fallback products
        }
      }
      
      // Use fallback products if MongoDB is not configured or connection fails
      return res.json(updatedFallbackProducts);
    } catch (error) {
      console.error('Error fetching products:', error);
      // Even on error, try to return fallback products
      try {
        return res.json(updatedFallbackProducts);
      } catch (fallbackError) {
        return res.status(500).json({ error: 'Error fetching products' });
      }
    }
  }

  if (req.method === 'POST') {
    try {
      if (!process.env.MONGODB_URI) {
        return res.status(500).json({ error: 'MongoDB not configured. Please set MONGODB_URI in .env.local' });
      }
      
      const { default: clientPromise } = await import('@/lib/mongodb');
      const client = await clientPromise;
      const db = client.db('hairshop');
      const product = req.body;
      const result = await db.collection('products').insertOne(product);
      return res.json({ insertedId: result.insertedId });
    } catch (error) {
      console.error('Error creating product:', error);
      return res.status(500).json({ error: 'Error creating product' });
    }
  }

  res.status(405).end();
}

