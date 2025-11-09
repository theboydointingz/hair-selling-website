import { v2 as cloudinary } from 'cloudinary';

// Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export interface UploadResult {
  public_id: string;
  secure_url: string;
  url: string;
  width: number;
  height: number;
  format: string;
  resource_type: string;
}

/**
 * Upload image to Cloudinary
 * @param file - File buffer or base64 string
 * @param folder - Folder path in Cloudinary (optional)
 * @param publicId - Public ID for the image (optional)
 * @returns Upload result with URLs and metadata
 */
export async function uploadImage(
  file: Buffer | string,
  folder?: string,
  publicId?: string
): Promise<UploadResult> {
  try {
    const uploadOptions: any = {
      resource_type: 'image',
      folder: folder || 'hair-shop',
    };

    if (publicId) {
      uploadOptions.public_id = publicId;
    }

    // If file is a buffer, convert to base64
    if (Buffer.isBuffer(file)) {
      const base64 = file.toString('base64');
      const dataUri = `data:image/jpeg;base64,${base64}`;
      
      const result = await cloudinary.uploader.upload(dataUri, uploadOptions);
      
      return {
        public_id: result.public_id,
        secure_url: result.secure_url,
        url: result.url,
        width: result.width,
        height: result.height,
        format: result.format,
        resource_type: result.resource_type,
      };
    } else {
      // If it's already a string (base64 or URL)
      const result = await cloudinary.uploader.upload(file, uploadOptions);
      
      return {
        public_id: result.public_id,
        secure_url: result.secure_url,
        url: result.url,
        width: result.width,
        height: result.height,
        format: result.format,
        resource_type: result.resource_type,
      };
    }
  } catch (error) {
    console.error('Cloudinary upload error:', error);
    throw new Error('Failed to upload image to Cloudinary');
  }
}

/**
 * Delete image from Cloudinary
 * @param publicId - Public ID of the image to delete
 * @returns Deletion result
 */
export async function deleteImage(publicId: string): Promise<any> {
  try {
    const result = await cloudinary.uploader.destroy(publicId);
    return result;
  } catch (error) {
    console.error('Cloudinary delete error:', error);
    throw new Error('Failed to delete image from Cloudinary');
  }
}

/**
 * Generate optimized image URL
 * @param publicId - Public ID of the image
 * @param options - Transformation options
 * @returns Optimized image URL
 */
export function getOptimizedImageUrl(
  publicId: string,
  options: {
    width?: number;
    height?: number;
    quality?: number;
    format?: string;
    crop?: string;
  } = {}
): string {
  const {
    width,
    height,
    quality = 'auto',
    format = 'auto',
    crop = 'fill',
  } = options;

  const transformations: string[] = [];

  if (width) transformations.push(`w_${width}`);
  if (height) transformations.push(`h_${height}`);
  transformations.push(`q_${quality}`);
  transformations.push(`f_${format}`);
  transformations.push(`c_${crop}`);

  return cloudinary.url(publicId, {
    secure: true,
    transformation: [
      {
        width,
        height,
        quality,
        format,
        crop,
      },
    ],
  });
}

export default cloudinary;

