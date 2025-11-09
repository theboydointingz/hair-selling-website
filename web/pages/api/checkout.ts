import type { NextApiRequest, NextApiResponse } from 'next';
import clientPromise from '@/lib/mongodb';
import { generatePayFastPaymentUrl } from '@/lib/payfast';
import { Order, CartItem } from '@/types';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { items, customer, total } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ error: 'Cart is empty' });
    }

    if (!customer || !customer.email || !customer.firstName || !customer.lastName) {
      return res.status(400).json({ error: 'Customer information is required' });
    }

    // Save order to database
    const client = await clientPromise;
    const db = client.db('hairshop');

    const order: Omit<Order, '_id'> = {
      items: items as CartItem[],
      total: total as number,
      customer: customer,
      status: 'pending',
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const orderResult = await db.collection('orders').insertOne(order);
    const orderId = orderResult.insertedId.toString();

    // Generate PayFast payment URL
    const merchantId = process.env.PAYFAST_MERCHANT_ID;
    const merchantKey = process.env.PAYFAST_MERCHANT_KEY;
    const returnUrl = process.env.PAYFAST_RETURN_URL || `${process.env.NEXT_PUBLIC_APP_URL}/checkout/success`;
    const cancelUrl = process.env.PAYFAST_CANCEL_URL || `${process.env.NEXT_PUBLIC_APP_URL}/checkout/cancel`;
    const notifyUrl = process.env.PAYFAST_NOTIFY_URL || `${process.env.NEXT_PUBLIC_APP_URL}/api/payment/notify`;

    if (!merchantId || !merchantKey) {
      return res.status(500).json({ error: 'PayFast configuration is missing' });
    }

    // Create item name from cart items
    const itemNames = (items as CartItem[])
      .map((item) => `${item.quantity}x ${item.product.title}`)
      .join(', ');

    const paymentData = {
      merchant_id: merchantId,
      merchant_key: merchantKey,
      return_url: returnUrl,
      cancel_url: cancelUrl,
      notify_url: notifyUrl,
      name_first: customer.firstName,
      name_last: customer.lastName,
      email_address: customer.email,
      cell_number: customer.phone || '',
      m_payment_id: orderId,
      amount: total.toFixed(2),
      item_name: itemNames.substring(0, 100), // PayFast has a 100 char limit
      custom_str1: orderId,
      passphrase: process.env.PAYFAST_PASSPHRASE || '',
    };

    const paymentUrl = generatePayFastPaymentUrl(paymentData);

    // Update order with payment URL (optional)
    await db.collection('orders').updateOne(
      { _id: orderResult.insertedId },
      { $set: { paymentUrl, updatedAt: new Date() } }
    );

    return res.json({ paymentUrl, orderId });
  } catch (error) {
    console.error('Checkout error:', error);
    return res.status(500).json({ error: 'Error processing checkout' });
  }
}

