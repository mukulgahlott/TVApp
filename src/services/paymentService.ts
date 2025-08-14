import api from './api';

export interface Payment {
  id: number;
  customer_id: number;
  amount: number;
  due_date: string;
  status: 'pending' | 'paid' | 'overdue' | 'cancelled';
  created_at?: string;
  updated_at?: string;
}

export interface CreatePaymentRequest {
  customer_id: number;
  amount: number;
  due_date: string;
  status?: 'pending' | 'paid' | 'overdue' | 'cancelled';
}

export interface UpdatePaymentRequest extends CreatePaymentRequest {}

export interface ApiResponse {
  message: string;
}

class PaymentService {
  // Get all payments
  async getAllPayments(): Promise<Payment[]> {
    try {
      const response = await api.get('/payments');
      return response.data;
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Failed to fetch payments');
    }
  }

  // Get payment by ID
  async getPaymentById(id: number): Promise<Payment> {
    try {
      const response = await api.get(`/payments/${id}`);
      return response.data;
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Payment not found');
    }
  }

  // Create new payment
  async createPayment(data: CreatePaymentRequest): Promise<ApiResponse> {
    try {
      const response = await api.post('/payments', data);
      return response.data;
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Failed to create payment');
    }
  }

  // Update payment
  async updatePayment(id: number, data: UpdatePaymentRequest): Promise<ApiResponse> {
    try {
      const response = await api.put(`/payments/${id}`, data);
      return response.data;
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Failed to update payment');
    }
  }

  // Update payment status
  async updatePaymentStatus(id: number, status: Payment['status']): Promise<ApiResponse> {
    try {
      const response = await api.put(`/payments/${id}`, { status });
      return response.data;
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Failed to update payment status');
    }
  }

  // Delete payment
  async deletePayment(id: number): Promise<ApiResponse> {
    try {
      const response = await api.delete(`/payments/${id}`);
      return response.data;
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Failed to delete payment');
    }
  }

  // Get payments by customer ID
  async getPaymentsByCustomer(customerId: number): Promise<Payment[]> {
    try {
      const response = await api.get(`/payments?customer_id=${customerId}`);
      return response.data;
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Failed to fetch customer payments');
    }
  }
}

export default new PaymentService();

