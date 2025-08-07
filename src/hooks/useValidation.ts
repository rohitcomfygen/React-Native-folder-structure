import { useState, useCallback } from 'react';

type RuleFunction = (value: any) => string | null;

type Rules = {
  [key: string]: RuleFunction[];
};

type Values = {
  [key: string]: any;
};

type Errors = {
  [key: string]: string | null;
};

type Touched = {
  [key: string]: boolean;
};

export const useValidation = (
  initialValues: Values = {},
  rules: Rules = {},
) => {
  const [values, setValues] = useState<Values>(initialValues);
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Touched>({});

  const validateField = useCallback(
    (name: string, value: any): string | null => {
      const fieldRules = rules[name];
      if (!fieldRules) return null;

      for (const rule of fieldRules) {
        const error = rule(value);
        if (error) return error;
      }
      return null;
    },
    [rules],
  );

  const validateAllFields = useCallback((): boolean => {
    const newErrors: Errors = {};
    let isValid = true;

    Object.keys(rules).forEach(name => {
      const error = validateField(name, values[name]);
      if (error) {
        newErrors[name] = error;
        isValid = false;
      }
    });

    setErrors(newErrors);
    return isValid;
  }, [values, rules, validateField]);

  const setValue = useCallback(
    (name: string, value: any): void => {
      setValues(prev => ({ ...prev, [name]: value }));

      if (touched[name]) {
        const error = validateField(name, value);
        setErrors(prev => ({ ...prev, [name]: error }));
      }
    },
    [touched, validateField],
  );

  const setFieldTouched = useCallback(
    (name: string): void => {
      setTouched(prev => ({ ...prev, [name]: true }));

      const error = validateField(name, values[name]);
      setErrors(prev => ({ ...prev, [name]: error }));
    },
    [values, validateField],
  );

  const reset = useCallback(() => {
    setValues(initialValues);
    setErrors({});
    setTouched({});
  }, [initialValues]);

  return {
    values,
    errors,
    touched,
    setValue,
    setTouched: setFieldTouched,
    validateAllFields,
    reset,
    isValid: Object.values(errors).every(error => !error),
  };
};
