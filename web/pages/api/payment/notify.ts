import type { NextApiRequest, NextApiResponse } from 'next';
import clientPromise from '@/lib/mongodb';
import { validatePayFastSignature } from '@/lib/payfast';
import { ObjectId } from 'mongodb';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const data = req.body;
    const signature = data.signature;

    if (!signature) {
      return res.status(400).json({ error: 'Signature is required' });
    }

    // Validate signature
    const isValid = validatePayFastSignature(data, signature);

    if (!isValid) {
      console.error('Invalid PayFast signature');
      return res.status(400).json({ error: 'Invalid signature' });
    }

    // Get order ID from custom_str1 or m_payment_id
    const orderId = data.custom_str1 || data.m_payment_id;
    const paymentStatus = data.payment_status;

    if (!orderId) {
      return res.status(400).json({ error: 'Order ID is required' });
    }

    // Update order status in database
    const client = await clientPromise;
    const db = client.db('hairshop');

    let orderStatus = 'pending';
    if (paymentStatus === 'COMPLETE') {
      orderStatus = 'paid';
    } else if (paymentStatus === 'FAILED' || paymentStatus === 'CANCELLED') {
      orderStatus = 'failed';
    }

    // Convert orderId to ObjectId if it's a valid MongoDB ObjectId string
    let orderObjectId;
    try {
      orderObjectId = new ObjectId(orderId);
    } catch (e) {
      // If not a valid ObjectId, try to find by m_payment_id field
      await db.collection('orders').updateOne(
        { m_payment_id: orderId },
        {
          $set: {
            status: orderStatus,
            paymentId: data.pf_payment_id,
            paymentStatus: paymentStatus,
            updatedAt: new Date(),
          },
        }
      );
      return res.status(200).send('OK');
    }

    await db.collection('orders').updateOne(
      { _id: orderObjectId },
      {
        $set: {
          status: orderStatus,
          paymentId: data.pf_payment_id,
          paymentStatus: paymentStatus,
          updatedAt: new Date(),
        },
      }
    );

    // Return success to PayFast
    return res.status(200).send('OK');
  } catch (error) {
    console.error('Payment notification error:', error);
    return res.status(500).json({ error: 'Error processing payment notification' });
  }
}

