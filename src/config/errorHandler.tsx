import axios, { AxiosError } from 'axios';
import { showMessage } from 'react-native-flash-message';
import { ApiError, ErrorType, HttpStatus } from './types';
import { ERROR_MESSAGES, NETWORK_ERROR, UNKNOWN_ERROR } from './errorMessages';


class ErrorHandler {
    private getErrorType(status: number): ErrorType {
        if (status === HttpStatus.UNAUTHORIZED) return ErrorType.AUTH;
        if (status === HttpStatus.VALIDATION_ERROR) return ErrorType.VALIDATION;
        if (status >= 500) return ErrorType.SERVER;
        return ErrorType.UNKNOWN;
    }



    private showErrorMessage(title: string, message: string, type: 'danger' | 'warning' = 'danger') {
        showMessage({
            message: title,
            description: message,
            type,
            duration: 4000,
            icon: type,
        });
    }

    public async handleError(error: unknown) {
        if (!(error instanceof AxiosError)) {
            this.showErrorMessage(
                UNKNOWN_ERROR.title,
                error instanceof Error ? error.message : UNKNOWN_ERROR.message
            );
            return;
        }

        if (!error.response) {
            this.showErrorMessage(NETWORK_ERROR.title, NETWORK_ERROR.message);
            return;
        }

        const { status } = error.response;
        const errorData = error.response.data as ApiError;
        const errorType = this.getErrorType(status);

        const errorConfig = ERROR_MESSAGES[status as keyof typeof ERROR_MESSAGES] || UNKNOWN_ERROR;
        const errorMessage = errorData.message || errorConfig.message;

        this.showErrorMessage(errorConfig.title, errorMessage);

        return Promise.reject(error);
    }
}

export const errorHandler = new ErrorHandler();