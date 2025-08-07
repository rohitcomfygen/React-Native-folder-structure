export const stringHelper = {
  capitalize: (str: string): string => {
    if (!str) return '';
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
  },

  capitalizeWords: (str: string): string => {
    if (!str) return '';
    return str
      .split(' ')
      .map(word => stringHelper.capitalize(word))
      .join(' ');
  },

  truncate: (str: string, length: number = 50): string => {
    if (!str) return '';
    return str.length > length ? str.substring(0, length) + '...' : str;
  },

  removeSpaces: (str: string): string => {
    if (!str) return '';
    return str.replace(/\s+/g, '');
  },

  formatPhoneNumber: (phone: string): string => {
    if (!phone) return '';
    const cleaned = phone.replace(/\D/g, '');
    const match = cleaned.match(/^(\d{3})(\d{3})(\d{4})$/);
    if (match) {
      return `(${match[1]}) ${match[2]}-${match[3]}`;
    }
    return phone;
  },

  generateRandomString: (length: number = 10): string => {
    const chars =
      'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < length; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  },
};
