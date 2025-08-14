import { HttpStatus } from "./types";

export const ERROR_MESSAGES = {
  [HttpStatus.UNAUTHORIZED]: {
    title: 'Authentication Error',
    message: 'Please login again to continue',
  },
  [HttpStatus.FORBIDDEN]: {
    title: 'Access Denied',
    message: 'You don\'t have permission to perform this action',
  },
  [HttpStatus.NOT_FOUND]: {
    title: 'Not Found',
    message: 'The requested resource was not found',
  },
  [HttpStatus.VALIDATION_ERROR]: {
    title: 'Validation Error',
    message: 'Please check your input',
  },
  [HttpStatus.TOO_MANY_REQUESTS]: {
    title: 'Too Many Requests',
    message: 'Please try again later',
  },
  [HttpStatus.SERVER_ERROR]: {
    title: 'Server Error',
    message: 'Please try again later',
  },
} as const;

export const NETWORK_ERROR = {
  title: 'Network Error',
  message: 'Please check your internet connection',
};

export const UNKNOWN_ERROR = {
  title: 'Server Error',
  message: 'Please try again later',
};