import GooglePay from 'react-native-google-pay';

export interface PaymentData {
  cardId: string;
  amount: string;
  currency: string;
}

export class GooglePayService {
  private static instance: GooglePayService;

  static getInstance(): GooglePayService {
    if (!GooglePayService.instance) {
      GooglePayService.instance = new GooglePayService();
    }
    return GooglePayService.instance;
  }

  async isReadyToPay(): Promise<boolean> {
    try {
      const allowedCardNetworks = ['VISA', 'MASTERCARD'];
      const allowedCardAuthMethods = ['PAN_ONLY', 'CRYPTOGRAM_3DS'];

      return await GooglePay.isReadyToPay(allowedCardNetworks, allowedCardAuthMethods);
    } catch (error) {
      console.error('Google Pay not available:', error);
      return false;
    }
  }

  async requestPayment(paymentData: PaymentData): Promise<any> {
    try {
      const requestData = {
        totalPrice: paymentData.amount,
        totalPriceStatus: 'FINAL',
        currencyCode: paymentData.currency,
        countryCode: 'US',
        allowedCardNetworks: ['VISA', 'MASTERCARD'],
        allowedCardAuthMethods: ['PAN_ONLY', 'CRYPTOGRAM_3DS'],
        merchantName: 'FIFA Cards Store',
        emailRequired: true,
      };

      const token = await GooglePay.requestPayment(requestData);
      return token;
    } catch (error) {
      console.error('Payment failed:', error);
      throw error;
    }
  }
}
