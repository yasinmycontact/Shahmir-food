import { describe, expect, it } from 'vitest';
import { SslCommerzAdapter } from './sslcommerz.adapter';
import { ManualCourierAdapter } from '../delivery/courier.adapter';

describe('Payment & Delivery Adapters', () => {
  it('verifies valid BDT transaction server-side', async () => {
    const adapter = new SslCommerzAdapter();
    const res = await adapter.verifyTransaction({
      transactionId: 'TXN-1001',
      expectedAmount: 1500,
      expectedCurrency: 'BDT',
    });
    expect(res.valid).toBe(true);
  });

  it('rejects non-BDT or invalid amount transactions', async () => {
    const adapter = new SslCommerzAdapter();
    const res = await adapter.verifyTransaction({
      transactionId: 'TXN-1002',
      expectedAmount: 1500,
      expectedCurrency: 'USD',
    });
    expect(res.valid).toBe(false);
  });

  it('creates manual courier consignment fallback', async () => {
    const courier = new ManualCourierAdapter();
    const res = await courier.createConsignment({
      orderId: '12345678-abcd-ef00-1234-567890abcdef',
      recipientName: 'রহিম',
      recipientPhone: '+8801712345678',
      address: 'মিরপুর ১০, ঢাকা',
      codAmount: 1200,
    });
    expect(res.courier).toBe('MANUAL');
    expect(res.trackingNumber).toBe('MAN-12345678');
  });
});
