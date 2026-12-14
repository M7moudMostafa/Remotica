import axios, { AxiosError } from 'axios';
import { API_CONFIG } from '@/utils';

export function normalizeApiError(error) {
  if (axios.isCancel(error)) {
    return {
      message: 'Request was canceled',
      code: 'ERR_CANCELED',
      isCanceled: true,
    };
  }

  if (error instanceof AxiosError) {
    const responseData = error.response?.data;
    const message =
      responseData?.message ||
      responseData?.error ||
      error.message ||
      'An unexpected network error occurred';

    return {
      message,
      statusCode: error.response?.status,
      code: error.code,
      isCanceled: false,
    };
  }

  if (error instanceof Error) {
    return {
      message: error.message,
      isCanceled: false,
    };
  }

  return {
    message: 'An unknown error occurred',
    isCanceled: false,
  };
}

export const httpClient = axios.create({
  baseURL: API_CONFIG.BASE_URL,
  timeout: API_CONFIG.TIMEOUT_MS,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

httpClient.interceptors.response.use(
  (response) => response,
  (error) => Promise.reject(normalizeApiError(error)),
);
