export interface CourierConsignmentRequest {
  orderId: string;
  recipientName: string;
  recipientPhone: string;
  address: string;
  codAmount: number;
}

export interface CourierConsignmentResult {
  courier: string;
  trackingNumber: string;
  status: string;
}

export class ManualCourierAdapter {
  async createConsignment(req: CourierConsignmentRequest): Promise<CourierConsignmentResult> {
    return {
      courier: 'MANUAL',
      trackingNumber: `MAN-${req.orderId.slice(0, 8).toUpperCase()}`,
      status: 'READY_TO_SHIP',
    };
  }
}

export class SteadfastCourierAdapter {
  private readonly apiKey = process.env.STEADFAST_API_KEY;
  private readonly secretKey = process.env.STEADFAST_SECRET_KEY;

  async createConsignment(req: CourierConsignmentRequest): Promise<CourierConsignmentResult> {
    if (!this.apiKey || !this.secretKey) {
      return new ManualCourierAdapter().createConsignment(req);
    }

    const response = await fetch('https://portal.packzy.com/api/v1/create_order', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Api-Key': this.apiKey,
        'Secret-Key': this.secretKey,
      },
      body: JSON.stringify({
        invoice: req.orderId,
        recipient_name: req.recipientName,
        recipient_phone: req.recipientPhone,
        recipient_address: req.address,
        cod_amount: req.codAmount,
      }),
    });

    if (!response.ok) {
      throw new Error(`Steadfast API error: ${response.status}`);
    }

    const data = (await response.json()) as {
      consignment?: { tracking_code?: string; status?: string };
    };

    return {
      courier: 'STEADFAST',
      trackingNumber: data.consignment?.tracking_code ?? `SF-${req.orderId.slice(0, 8)}`,
      status: data.consignment?.status ?? 'IN_REVIEW',
    };
  }
}
