  
  export interface ApiError {
    message: string;
    code?: string;
    errors?: Record<string, string[]>;
    status: number;
  }
  
  export enum HttpStatus {
    OK = 200,
    CREATED = 201,
    BAD_REQUEST = 400,
    UNAUTHORIZED = 401,
    FORBIDDEN = 403,
    NOT_FOUND = 404,
    VALIDATION_ERROR = 422,
    TOO_MANY_REQUESTS = 429,
    SERVER_ERROR = 500,
  }
  
  export enum ErrorType {
    AUTH = 'auth',
    VALIDATION = 'validation',
    NETWORK = 'network',
    SERVER = 'server',
    UNKNOWN = 'unknown',
  }