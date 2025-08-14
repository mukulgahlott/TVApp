import api from './api';

export interface Recharge {
  id: number;
  customer_id: number;
  amount: number;
  created_at?: string;
  updated_at?: string;
}

export interface CreateRechargeRequest {
  customer_id: number;
  amount: number;
}

export interface UpdateRechargeRequest extends CreateRechargeRequest {}

export interface ApiResponse {
  message: string;
}

class RechargeService {
  // Get all recharges
  async getAllRecharges(): Promise<Recharge[]> {
    try {
      const response = await api.get('/recharges');
      return response.data;
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Failed to fetch recharges');
    }
  }

  // Get recharge by ID
  async getRechargeById(id: number): Promise<Recharge> {
    try {
      const response = await api.get(`/recharges/${id}`);
      return response.data;
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Recharge not found');
    }
  }

  // Create new recharge
  async createRecharge(data: CreateRechargeRequest): Promise<ApiResponse> {
    try {
      const response = await api.post('/recharges', data);
      return response.data;
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Failed to create recharge');
    }
  }

  // Update recharge
  async updateRecharge(id: number, data: UpdateRechargeRequest): Promise<ApiResponse> {
    try {
      const response = await api.put(`/recharges/${id}`, data);
      return response.data;
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Failed to update recharge');
    }
  }

  // Delete recharge
  async deleteRecharge(id: number): Promise<ApiResponse> {
    try {
      const response = await api.delete(`/recharges/${id}`);
      return response.data;
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Failed to delete recharge');
    }
  }

  // Get recharges by customer ID
  async getRechargesByCustomer(customerId: number): Promise<Recharge[]> {
    try {
      const response = await api.get(`/recharges?customer_id=${customerId}`);
      return response.data;
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Failed to fetch customer recharges');
    }
  }
}

export default new RechargeService();

