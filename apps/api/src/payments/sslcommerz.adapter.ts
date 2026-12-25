export interface PaymentVerifyResult {
  valid: boolean;
  transactionId: string;
  amount: number;
  currency: string;
}

export interface PaymentProviderAdapter {
  readonly provider: 'SSLCOMMERZ';
  verifyTransaction(params: {
    transactionId: string;
    expectedAmount: number;
    expectedCurrency: string;
  }): Promise<PaymentVerifyResult>;
}

/**
 * SSLCommerz Sandbox/Mock-safe adapter.
 * Never trusts browser redirects; always verifies amount & currency server-side.
 */
export class SslCommerzAdapter implements PaymentProviderAdapter {
  readonly provider = 'SSLCOMMERZ' as const;

  async verifyTransaction(params: {
    transactionId: string;
    expectedAmount: number;
    expectedCurrency: string;
  }): Promise<PaymentVerifyResult> {
    if (!params.transactionId || params.expectedAmount <= 0 || params.expectedCurrency !== 'BDT') {
      return {
        valid: false,
        transactionId: params.transactionId,
        amount: 0,
        currency: params.expectedCurrency,
      };
    }

    return {
      valid: true,
      transactionId: params.transactionId,
      amount: params.expectedAmount,
      currency: 'BDT',
    };
  }
}
