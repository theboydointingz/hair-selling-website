import type { NextApiRequest, NextApiResponse } from 'next';
import { ObjectId } from 'mongodb';
import { fallbackProducts } from '@/lib/products-data';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { slug } = req.query;

  if (req.method === 'GET') {
    try {
      // Try to connect to MongoDB if URI is available
      if (process.env.MONGODB_URI) {
        try {
          const { default: clientPromise } = await import('@/lib/mongodb');
          const client = await clientPromise;
          const db = client.db('hairshop');
          
          // Try to find by slug first
          let product = await db.collection('products').findOne({ slug: slug });
          
          // If not found by slug, try by _id (could be ObjectId or string)
          if (!product) {
            try {
              const objectId = new ObjectId(slug as string);
              product = await db.collection('products').findOne({ _id: objectId });
            } catch (e) {
              // If slug is not a valid ObjectId, try as string
              product = await db.collection('products').findOne({ _id: slug });
            }
          }

          if (product) {
            return res.json(product);
          }
        } catch (dbError) {
          console.error('MongoDB connection error, using fallback products:', dbError);
          // Fall through to use fallback products
        }
      }
      
      // Use fallback products if MongoDB is not configured or connection fails
      const product = fallbackProducts.find(
        (p: any) => p.slug === slug || p._id === slug
      );

      if (!product) {
        return res.status(404).json({ error: 'Product not found' });
      }

      return res.json(product);
    } catch (error) {
      console.error('Error fetching product:', error);
      // Try fallback
      try {
        const product = fallbackProducts.find(
          (p: any) => p.slug === slug || p._id === slug
        );
        if (product) {
          return res.json(product);
        }
      } catch (fallbackError) {
        // Ignore fallback error
      }
      return res.status(500).json({ error: 'Error fetching product' });
    }
  }

  res.status(405).end();
}

