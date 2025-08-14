import axios, { InternalAxiosRequestConfig } from 'axios';
import { API_URLS } from '../constants/ApiConstants';
import { errorHandler } from './errorHandler';

 
export const createAxiosInstance = axios.create({
    baseURL: API_URLS.BASE_URL,
    timeout: 20000,
    headers: {
        'Content-Type': 'application/json',
    },
});

createAxiosInstance.interceptors.request.use(
    async (config: InternalAxiosRequestConfig) => {
        return config;
    },
    (error) => {
        console.error('🚀 Axios Request Error:', error);
        return Promise.reject(error);
    }
);

createAxiosInstance.interceptors.response.use(
    (response) => {
        return response;
    },
    (error) => {
        console.error('❌ Axios Response Error:', {
            status: error.response?.status,
            statusText: error.response?.statusText,
            url: error.config?.url,
            method: error.config?.method?.toUpperCase(),
            data: error.response?.data,
            message: error.message
        });
        // throw error;
        return errorHandler.handleError(error)
    }
);