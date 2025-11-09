import type { NextApiRequest, NextApiResponse } from 'next';
import { uploadImage } from '@/lib/cloudinary';

export const config = {
  api: {
    bodyParser: {
      sizeLimit: '10mb', // Set size limit for image uploads
    },
  },
};

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    // Check if Cloudinary is configured
    if (
      !process.env.CLOUDINARY_CLOUD_NAME ||
      !process.env.CLOUDINARY_API_KEY ||
      !process.env.CLOUDINARY_API_SECRET
    ) {
      return res.status(500).json({
        error: 'Cloudinary is not configured. Please add Cloudinary credentials to .env.local',
      });
    }

    const { image, folder, publicId } = req.body;

    if (!image) {
      return res.status(400).json({ error: 'Image is required' });
    }

    // Handle base64 image
    let imageData: Buffer | string;
    if (typeof image === 'string') {
      // Remove data URL prefix if present
      const base64Data = image.replace(/^data:image\/\w+;base64,/, '');
      imageData = Buffer.from(base64Data, 'base64');
    } else {
      return res.status(400).json({ error: 'Invalid image format' });
    }

    // Upload to Cloudinary
    const result = await uploadImage(imageData, folder, publicId);

    return res.status(200).json({
      success: true,
      image: {
        public_id: result.public_id,
        url: result.secure_url,
        width: result.width,
        height: result.height,
        format: result.format,
      },
    });
  } catch (error: any) {
    console.error('Image upload error:', error);
    return res.status(500).json({
      error: error.message || 'Failed to upload image',
    });
  }
}

