import axios, { AxiosInstance } from 'axios';
import { Employee, ApiResponse } from '@/types';

const API_BASE_URL = 'https://api.fairatmos.dev/api/v1/trial-test/frontend';
const API_SIGNATURE = 'fairatmos-afix-vega';

/**
 * Get configured axios instance with required headers
 */
function getApiClient(): AxiosInstance {
  return axios.create({
    baseURL: API_BASE_URL,
    headers: {
      'Signature': API_SIGNATURE,
      'Content-Type': 'application/json',
    },
  });
}

/**
 * Fetch all employees from the API
 * @returns Promise<Employee[]>
 * @throws Error if the request fails
 */
export async function fetchEmployees(): Promise<Employee[]> {
  try {
    const client = getApiClient();
    const response = await client.get<ApiResponse<Employee[]>>('');
    
    // Handle 204 No Content
    if (response.status === 204 || !response.data.data) {
      return [];
    }
    
    return response.data.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(
        error.response?.data?.message || 
        'Failed to fetch employees. Please try again.'
      );
    }
    throw new Error('An unexpected error occurred while fetching employees.');
  }
}

/**
 * Add a new employee to the system
 * @param employeeData - Employee data without id and photo
 * @returns Promise<void>
 * @throws Error if the request fails
 */
export async function addEmployee(
  employeeData: Omit<Employee, 'id' | 'photo'>
): Promise<void> {
  try {
    const client = getApiClient();
    await client.post('', employeeData);
  } catch (error) {
    if (axios.isAxiosError(error)) {
      // Handle specific error codes
      const status = error.response?.status;
      let errorMessage = 'Failed to add employee. Please try again.';
      
      switch (status) {
        case 400:
          errorMessage = 'Invalid employee data. Please check your inputs.';
          break;
        case 401:
          errorMessage = 'Authentication failed. Please check your credentials.';
          break;
        case 409:
          errorMessage = 'This employee already exists in the system.';
          break;
        case 500:
          errorMessage = 'Server error. Please try again later.';
          break;
        default:
          errorMessage = error.response?.data?.message || errorMessage;
      }
      
      throw new Error(errorMessage);
    }
    throw new Error('An unexpected error occurred while adding the employee.');
  }
}
