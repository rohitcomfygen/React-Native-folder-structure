type ValidatorFn = (value: any) => string | null;

type ValidationSchema<T> = {
  [K in keyof T]: ValidatorFn[];
};

type ValidationErrors<T> = {
  [K in keyof T]?: string;
};

export class Validator {
  static validate(value: any, rules: ValidatorFn[]): string | null {
    for (const rule of rules) {
      const error = rule(value);
      if (error) return error;
    }
    return null;
  }

  static validateForm<T extends Record<string, any>>(
    values: T,
    schema: ValidationSchema<T>,
  ): { errors: ValidationErrors<T>; isValid: boolean } {
    const errors: Partial<ValidationErrors<T>> = {};
    let isValid = true;

    for (const field in schema) {
      const error = this.validate(values[field], schema[field]);
      if (error) {
        errors[field] = error;
        isValid = false;
      }
    }

    return { errors, isValid };
  }
}
