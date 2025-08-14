# API Services Integration

This directory contains all the API service files for integrating with your backend server.

## Setup

1. **Update API Base URL**: 
   - Open `src/config/api.ts`
   - Replace `'https://your-server-url.com/api'` with your actual server URL

2. **Install Dependencies**:
   ```bash
   npm install axios @react-native-async-storage/async-storage
   ```

## Available Services

### 1. Authentication Service (`authService`)
- `register(data)`: Register new user
- `login(data)`: Login user
- `getProfile()`: Get user profile
- `logout()`: Logout user
- `isAuthenticated()`: Check authentication status
- `getStoredUser()`: Get stored user data

### 2. Customer Service (`customerService`)
- `getAllCustomers()`: Get all customers
- `getCustomerById(id)`: Get customer by ID
- `createCustomer(data)`: Create new customer
- `updateCustomer(id, data)`: Update customer
- `deleteCustomer(id)`: Delete customer

### 3. Notification Service (`notificationService`)
- `getAllNotifications()`: Get all notifications
- `getNotificationById(id)`: Get notification by ID
- `createNotification(data)`: Create new notification
- `updateNotification(id, data)`: Update notification
- `markAsRead(id)`: Mark notification as read
- `deleteNotification(id)`: Delete notification

### 4. Payment Service (`paymentService`)
- `getAllPayments()`: Get all payments
- `getPaymentById(id)`: Get payment by ID
- `createPayment(data)`: Create new payment
- `updatePayment(id, data)`: Update payment
- `updatePaymentStatus(id, status)`: Update payment status
- `deletePayment(id)`: Delete payment
- `getPaymentsByCustomer(customerId)`: Get payments by customer

### 5. Recharge Service (`rechargeService`)
- `getAllRecharges()`: Get all recharges
- `getRechargeById(id)`: Get recharge by ID
- `createRecharge(data)`: Create new recharge
- `updateRecharge(id, data)`: Update recharge
- `deleteRecharge(id)`: Delete recharge
- `getRechargesByCustomer(customerId)`: Get recharges by customer

## Usage Examples

### Authentication
```typescript
import { authService } from '../services';

// Login
try {
  const response = await authService.login({ email, password });
  console.log('Login successful:', response.user);
} catch (error) {
  console.error('Login failed:', error.message);
}

// Register
try {
  await authService.register({ name, email, password });
  console.log('Registration successful');
} catch (error) {
  console.error('Registration failed:', error.message);
}
```

### Customers
```typescript
import { customerService } from '../services';

// Get all customers
try {
  const customers = await customerService.getAllCustomers();
  console.log('Customers:', customers);
} catch (error) {
  console.error('Failed to fetch customers:', error.message);
}

// Create customer
try {
  await customerService.createCustomer({
    name: 'John Doe',
    email: 'john@example.com',
    phone: '+1234567890',
    balance: 100
  });
  console.log('Customer created successfully');
} catch (error) {
  console.error('Failed to create customer:', error.message);
}
```

## Error Handling

All services include proper error handling and will throw errors with descriptive messages. The errors are automatically handled by the API interceptors for authentication issues (401 responses).

## Authentication Flow

1. User logs in/registers
2. JWT token is stored in AsyncStorage
3. Token is automatically added to all subsequent API requests
4. If token expires (401 response), user is automatically logged out

## Data Types

All services export TypeScript interfaces for request and response data. Import them from the services index file:

```typescript
import { 
  User, 
  Customer, 
  Payment, 
  Notification, 
  Recharge 
} from '../services';
```

## Configuration

The API configuration is centralized in `src/config/api.ts`. You can modify:
- Base URL
- Timeout settings
- Headers
- Environment-specific settings

## Testing

To test the API integration:
1. Ensure your backend server is running
2. Update the API base URL in the config
3. Test login/registration functionality
4. Test CRUD operations for each service

## Troubleshooting

- **Network errors**: Check your server URL and network connectivity
- **Authentication errors**: Verify JWT token handling on the backend
- **CORS issues**: Ensure your backend allows requests from your app
- **Timeout errors**: Adjust timeout settings in the config if needed


