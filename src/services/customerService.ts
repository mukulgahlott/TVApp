import api from './api';

export interface Customer {
  id: number;
  name: string;
  email: string;
  phone: string;
  balance: number;
  created_at?: string;
  updated_at?: string;
}

export interface CreateCustomerRequest {
  name: string;
  email: string;
  phone: string;
  balance?: number;
}

export interface UpdateCustomerRequest extends CreateCustomerRequest {}

export interface ApiResponse {
  message: string;
}

class CustomerService {
  // Get all customers
  async getAllCustomers(): Promise<Customer[]> {
    try {
      const response = await api.get('/customers');
      return response.data;
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Failed to fetch customers');
    }
  }

  // Get customer by ID
  async getCustomerById(id: number): Promise<Customer> {
    try {
      const response = await api.get(`/customers/${id}`);
      return response.data;
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Customer not found');
    }
  }

  // Create new customer
  async createCustomer(data: CreateCustomerRequest): Promise<ApiResponse> {
    try {
      const response = await api.post('/customers', data);
      return response.data;
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Failed to create customer');
    }
  }

  // Update customer
  async updateCustomer(id: number, data: UpdateCustomerRequest): Promise<ApiResponse> {
    try {
      const response = await api.put(`/customers/${id}`, data);
      return response.data;
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Failed to update customer');
    }
  }

  // Delete customer
  async deleteCustomer(id: number): Promise<ApiResponse> {
    try {
      const response = await api.delete(`/customers/${id}`);
      return response.data;
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Failed to delete customer');
    }
  }
}

export default new CustomerService();

