import crypto from 'crypto';
import { PayFastPaymentRequest } from '@/types';

export function generatePayFastPaymentUrl(data: PayFastPaymentRequest): string {
  const isSandbox = process.env.PAYFAST_SANDBOX === 'true';
  const baseUrl = isSandbox
    ? 'https://sandbox.payfast.co.za/eng/process'
    : 'https://www.payfast.co.za/eng/process';

  // Create parameter string
  const pfParamString = Object.keys(data)
    .filter((key) => data[key as keyof PayFastPaymentRequest] !== '' && key !== 'passphrase')
    .sort()
    .map((key) => `${key}=${encodeURIComponent(data[key as keyof PayFastPaymentRequest] as string)}`)
    .join('&');

  // Add passphrase if provided
  const passphrase = data.passphrase || process.env.PAYFAST_PASSPHRASE || '';
  const pfParamStringWithPassphrase = passphrase
    ? `${pfParamString}&passphrase=${encodeURIComponent(passphrase)}`
    : pfParamString;

  // Generate signature
  const signature = crypto.createHash('md5').update(pfParamStringWithPassphrase).digest('hex');

  // Build payment URL
  const paymentUrl = `${baseUrl}?${pfParamString}&signature=${signature}`;

  return paymentUrl;
}

export function validatePayFastSignature(data: Record<string, string>, signature: string): boolean {
  const passphrase = process.env.PAYFAST_PASSPHRASE || '';
  
  // Create parameter string excluding signature
  const pfParamString = Object.keys(data)
    .filter((key) => key !== 'signature' && data[key] !== '')
    .sort()
    .map((key) => `${key}=${encodeURIComponent(data[key])}`)
    .join('&');

  const pfParamStringWithPassphrase = passphrase
    ? `${pfParamString}&passphrase=${encodeURIComponent(passphrase)}`
    : pfParamString;

  const calculatedSignature = crypto.createHash('md5').update(pfParamStringWithPassphrase).digest('hex');

  return calculatedSignature === signature;
}

