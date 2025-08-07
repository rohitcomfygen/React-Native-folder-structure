import { Strings } from '../strings';

type ValidatorFn = (value: any) => string | null;

export const validationRules = {
  required: (value: any): string | null => {
    if (!value || (typeof value === 'string' && !value.trim())) {
      return Strings.required;
    }
    return null;
  },

  email: (value: any): string | null => {
    if (!value) return null;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(value)) {
      return Strings.emailv;
    }
    return null;
  },

  phoneValidations: (value: any): string | null => {
    if (!value) return null;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(value)) {
      return Strings.phone;
    }
    return null;
  },

  minLength: (min: number): ValidatorFn => {
    return (value: any): string | null => {
      if (!value) return null;
      if (value.length < min) {
        return `Must be at least ${min} characters long`;
      }
      return null;
    };
  },

  maxLength: (max: number): ValidatorFn => {
    return (value: any): string | null => {
      if (!value) return null;
      if (value.length > max) {
        return `Must be no more than ${max} characters long`;
      }
      return null;
    };
  },

  password: (value: any): string | null => {
    if (!value) return null;
    if (value.length < 8) {
      return Strings.passwordvalid;
    }
    return null;
  },

  confirmPassword: (originalPassword: string): ValidatorFn => {
    return (value: any): string | null => {
      if (!value) return null;
      if (value !== originalPassword) {
        return 'Passwords do not match';
      }
      return null;
    };
  },

  phone: (value: any): string | null => {
    if (!value) return null;
    const phoneRegex = /^[+]?[1-9][\d]{0,15}$/;
    if (!phoneRegex.test(value)) {
      return Strings.phone;
    }
    return null;
  },
};
