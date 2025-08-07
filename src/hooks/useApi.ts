import { useState, useCallback } from 'react';
import { showMessage } from '../utils/globalFunctions';

type ApiCall<T> = () => Promise<T>;

export const useApi = () => {
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const execute = useCallback(
    async <T>(
      apiCall: ApiCall<T>,
      showSuccessMessage = false,
      successMessage = 'Success!',
    ): Promise<T> => {
      try {
        setLoading(true);
        setError(null);

        const response = await apiCall();

        if (showSuccessMessage) {
          showMessage(successMessage, 'success');
        }

        return response;
      } catch (err: any) {
        const errorMessage = err?.message || 'Something went wrong';
        setError(errorMessage);
        showMessage(errorMessage, 'error');
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [],
  );

  return { loading, error, execute };
};
