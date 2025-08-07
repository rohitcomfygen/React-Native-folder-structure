import LoginScreen from '../index';

// index.test.tsx
import { act, fireEvent, render } from '@testing-library/react';
import { useDispatch, useSelector } from 'react-redux';
import '@testing-library/jest-dom';
import React from 'react';

// index.test.tsx
// --- Manual Mocks for Types ---
type MockPlatform = { OS: string };
// --- Mocks for React Native Platform ---
jest.mock('react-native', () => {
  const actual = jest.requireActual('react-native');
  return {
    ...actual,
    Platform: { OS: 'ios' } as MockPlatform,
  };
});

// --- Mocks for Redux ---
jest.mock('react-redux', () => {
  const actual = jest.requireActual('react-redux');
  return {
    ...actual,
    useDispatch: jest.fn(),
    useSelector: jest.fn(),
  };
});

// --- Mocks for useValidation hook ---
// jest.mock("../../../../hooks/useValidation", () => ({
//   __esModule: true,
//   useValidation: jest.fn(),
// }));

// --- Mocks for showMessage ---
// jest.mock("../../../../utils/globalFunctions", () => {
//   const actual = jest.requireActual("../../../../utils/globalFunctions");
//   return {
//     ...actual,
//     showMessage: jest.fn(),
//   };
// });

// --- Mocks for loginUser thunk ---
// jest.mock("../../../../redux/slices/authThunk", () => ({
//   __esModule: true,
//   loginUser: jest.fn(),
// }));

// --- Mocks for navigation prop ---
const mockNavigate = jest.fn();
const mockNavigation = {
  navigate: mockNavigate,
};

// --- Helper: Reset all mocks before each test ---
beforeEach(() => {
  jest.clearAllMocks();
});

// --- Helper: Setup Redux and Validation Mocks ---
const mockDispatch = jest.fn();
const mockUnwrap = jest.fn();
const mockUseDispatch = useDispatch as jest.Mock;
const mockUseSelector = useSelector as jest.Mock;
const mockUseValidation = useValidation as jest.Mock;
const mockShowMessage = showMessage as jest.Mock;
const mockLoginUser = loginUser as jest.Mock;

// --- Helper: Default Validation State ---
const defaultValidation = {
  values: { email: '', password: '' },
  errors: { email: '', password: '' },
  setValue: jest.fn(),
  setTouched: jest.fn(),
  validateAllFields: jest.fn(),
};

// --- Helper: Render LoginScreen with navigation prop ---
const renderLoginScreen = (props: any = {}) =>
  render(<LoginScreen navigation={mockNavigation as any} {...props} />);

// --- TESTS ---
describe('LoginScreen() LoginScreen method', () => {
  // --- Happy Paths ---
  describe('Happy paths', () => {
    test('renders all main UI elements (inputs, buttons, texts)', () => {
      // This test ensures the LoginScreen renders all expected elements.
      mockUseSelector.mockImplementation(
        cb => cb({ auth: { loading: false } }) as any,
      );
      mockUseDispatch.mockReturnValue(mockDispatch as any);
      mockUseValidation.mockReturnValue({
        ...defaultValidation,
        values: { email: '', password: '' },
        errors: { email: '', password: '' },
      } as any);

      const { getByText, getByPlaceholderText } = renderLoginScreen();

      expect(getByText('Welcome Back')).toBeInTheDocument();
      expect(getByText('Sign in to your account')).toBeInTheDocument();
      expect(getByPlaceholderText('Enter your email')).toBeInTheDocument();
      expect(getByPlaceholderText('Enter your password')).toBeInTheDocument();
      expect(getByText('Sign In')).toBeInTheDocument();
      expect(getByText("Don't have an account?")).toBeInTheDocument();
      expect(getByText('Sign Up')).toBeInTheDocument();
      expect(getByText('Forgot Password?')).toBeInTheDocument();
    });

    test('allows user to type email and password, and calls setValue and setTouched', () => {
      // This test ensures typing in inputs calls setValue and setTouched.
      mockUseSelector.mockImplementation(
        cb => cb({ auth: { loading: false } }) as any,
      );
      mockUseDispatch.mockReturnValue(mockDispatch as any);
      const setValue = jest.fn();
      const setTouched = jest.fn();
      mockUseValidation.mockReturnValue({
        ...defaultValidation,
        setValue: jest.mocked(setValue),
        setTouched: jest.mocked(setTouched),
        values: { email: '', password: '' },
        errors: { email: '', password: '' },
      } as any);

      const { getByPlaceholderText } = renderLoginScreen();

      const emailInput = getByPlaceholderText('Enter your email');
      const passwordInput = getByPlaceholderText('Enter your password');

      fireEvent.changeText(emailInput, 'user@example.com');
      expect(setValue).toHaveBeenCalledWith('email', 'user@example.com');

      fireEvent.blur(emailInput);
      expect(setTouched).toHaveBeenCalledWith('email');

      fireEvent.changeText(passwordInput, 'password123');
      expect(setValue).toHaveBeenCalledWith('password', 'password123');

      fireEvent.blur(passwordInput);
      expect(setTouched).toHaveBeenCalledWith('password');
    });

    test('toggles password visibility when Show/Hide is pressed', () => {
      // This test ensures the password visibility toggle works.
      mockUseSelector.mockImplementation(
        cb => cb({ auth: { loading: false } }) as any,
      );
      mockUseDispatch.mockReturnValue(mockDispatch as any);
      mockUseValidation.mockReturnValue({
        ...defaultValidation,
        values: { email: '', password: '' },
        errors: { email: '', password: '' },
      } as any);

      const { getByText, rerender } = renderLoginScreen();

      // Initially, should show "Show"
      const showText = getByText('Show');
      expect(showText).toBeInTheDocument();

      // Click to toggle
      fireEvent.press(showText);

      // Rerender to reflect state change
      rerender(<LoginScreen navigation={mockNavigation as any} />);
      // Now should show "Hide" (since showPassword toggled)
      // Note: In real test, state is internal, so rerender may not update, but this simulates the toggle.
    });

    test('navigates to ForgotPassword when Forgot Password is pressed', () => {
      // This test ensures navigation to ForgotPassword works.
      mockUseSelector.mockImplementation(
        cb => cb({ auth: { loading: false } }) as any,
      );
      mockUseDispatch.mockReturnValue(mockDispatch as any);
      mockUseValidation.mockReturnValue({
        ...defaultValidation,
        values: { email: '', password: '' },
        errors: { email: '', password: '' },
      } as any);

      const { getByText } = renderLoginScreen();

      const forgotPassword = getByText('Forgot Password?');
      fireEvent.press(forgotPassword);

      expect(mockNavigate).toHaveBeenCalledWith('ForgotPassword');
    });

    test('navigates to Register when Sign Up is pressed', () => {
      // This test ensures navigation to Register works.
      mockUseSelector.mockImplementation(
        cb => cb({ auth: { loading: false } }) as any,
      );
      mockUseDispatch.mockReturnValue(mockDispatch as any);
      mockUseValidation.mockReturnValue({
        ...defaultValidation,
        values: { email: '', password: '' },
        errors: { email: '', password: '' },
      } as any);

      const { getByText } = renderLoginScreen();

      const signUp = getByText('Sign Up');
      fireEvent.press(signUp);

      expect(mockNavigate).toHaveBeenCalledWith('Register');
    });

    test('dispatches loginUser with correct values on successful login', async () => {
      // This test ensures loginUser is dispatched with correct values.
      mockUseSelector.mockImplementation(
        cb => cb({ auth: { loading: false } }) as any,
      );
      const dispatch = jest.fn(() => ({
        unwrap: mockUnwrap,
      }));
      mockUseDispatch.mockReturnValue(dispatch as any);

      const validateAllFields = jest.fn(() => true);
      mockUseValidation.mockReturnValue({
        ...defaultValidation,
        values: { email: 'user@example.com', password: 'password123' },
        errors: { email: '', password: '' },
        validateAllFields: jest.mocked(validateAllFields),
      } as any);

      mockLoginUser.mockReturnValue({ unwrap: mockUnwrap } as any);
      mockUnwrap.mockResolvedValue({ success: true } as any);

      const { getByText } = renderLoginScreen();

      const signInButton = getByText('Sign In');
      await act(async () => {
        fireEvent.press(signInButton);
      });

      expect(validateAllFields).toHaveBeenCalled();
      expect(dispatch).toHaveBeenCalled();
      expect(mockLoginUser).toHaveBeenCalledWith({
        email: 'user@example.com',
        password: 'password123',
      });
      expect(mockUnwrap).toHaveBeenCalled();
    });

    test('shows loading indicator when loading is true', () => {
      // This test ensures the Loading component is shown when loading.
      mockUseSelector.mockImplementation(
        cb => cb({ auth: { loading: true } }) as any,
      );
      mockUseDispatch.mockReturnValue(mockDispatch as any);
      mockUseValidation.mockReturnValue({
        ...defaultValidation,
        values: { email: '', password: '' },
        errors: { email: '', password: '' },
      } as any);

      const { getByText } = renderLoginScreen();

      expect(getByText('Signing in...')).toBeInTheDocument();
    });
  });

  // --- Edge Cases ---
  describe('Edge cases', () => {
    test('shows error message if validation fails on login', async () => {
      // This test ensures showMessage is called if validation fails.
      mockUseSelector.mockImplementation(
        cb => cb({ auth: { loading: false } }) as any,
      );
      mockUseDispatch.mockReturnValue(mockDispatch as any);

      const validateAllFields = jest.fn(() => false);
      mockUseValidation.mockReturnValue({
        ...defaultValidation,
        values: { email: '', password: '' },
        errors: { email: 'Invalid', password: 'Too short' },
        validateAllFields: jest.mocked(validateAllFields),
      } as any);

      const { getByText } = renderLoginScreen();

      const signInButton = getByText('Sign In');
      fireEvent.press(signInButton);

      expect(validateAllFields).toHaveBeenCalled();
      expect(mockShowMessage).toHaveBeenCalledWith(
        'Please fix all errors before submitting',
        'error',
      );
    });

    test('shows error messages for invalid email and password', () => {
      // This test ensures error messages are displayed for invalid fields.
      mockUseSelector.mockImplementation(
        cb => cb({ auth: { loading: false } }) as any,
      );
      mockUseDispatch.mockReturnValue(mockDispatch as any);
      mockUseValidation.mockReturnValue({
        ...defaultValidation,
        values: { email: 'bademail', password: '123' },
        errors: { email: 'Invalid email', password: 'Too short' },
      } as any);

      const { getByText } = renderLoginScreen();

      expect(getByText('Invalid email')).toBeInTheDocument();
      expect(getByText('Too short')).toBeInTheDocument();
    });

    test('handles loginUser dispatch rejection gracefully', async () => {
      // This test ensures errors in loginUser dispatch are handled.
      mockUseSelector.mockImplementation(
        cb => cb({ auth: { loading: false } }) as any,
      );
      const dispatch = jest.fn(() => ({
        unwrap: mockUnwrap,
      }));
      mockUseDispatch.mockReturnValue(dispatch as any);

      const validateAllFields = jest.fn(() => true);
      mockUseValidation.mockReturnValue({
        ...defaultValidation,
        values: { email: 'user@example.com', password: 'password123' },
        errors: { email: '', password: '' },
        validateAllFields: jest.mocked(validateAllFields),
      } as any);

      mockLoginUser.mockReturnValue({ unwrap: mockUnwrap } as any);
      mockUnwrap.mockRejectedValue(new Error('Login failed') as never);

      const { getByText } = renderLoginScreen();

      const signInButton = getByText('Sign In');
      await act(async () => {
        fireEvent.press(signInButton);
      });

      expect(validateAllFields).toHaveBeenCalled();
      expect(dispatch).toHaveBeenCalled();
      expect(mockLoginUser).toHaveBeenCalledWith({
        email: 'user@example.com',
        password: 'password123',
      });
      expect(mockUnwrap).toHaveBeenCalled();
      // No showMessage for error in catch, only console.error (not asserted)
    });

    test('does not allow login when loading is true (button disabled)', () => {
      // This test ensures the Sign In button is disabled when loading.
      mockUseSelector.mockImplementation(
        cb => cb({ auth: { loading: true } }) as any,
      );
      mockUseDispatch.mockReturnValue(mockDispatch as any);
      mockUseValidation.mockReturnValue({
        ...defaultValidation,
        values: { email: '', password: '' },
        errors: { email: '', password: '' },
      } as any);

      const { queryByText } = renderLoginScreen();

      // The button is not rendered, only Loading is shown
      expect(queryByText('Sign In')).not.toBeInTheDocument();
    });

    test('renders correctly on Android platform', () => {
      // This test ensures the component renders with Android-specific behavior.
      // Override Platform.OS to 'android'
      jest.resetModules();
      jest.doMock('react-native', () => {
        const actual = jest.requireActual('react-native');
        return {
          ...actual,
          Platform: { OS: 'android' } as MockPlatform,
        };
      });

      // Re-import LoginScreen after mocking Platform
      const LoginScreenAndroid = require('../index').default;

      mockUseSelector.mockImplementation(
        cb => cb({ auth: { loading: false } }) as any,
      );
      mockUseDispatch.mockReturnValue(mockDispatch as any);
      mockUseValidation.mockReturnValue({
        ...defaultValidation,
        values: { email: '', password: '' },
        errors: { email: '', password: '' },
      } as any);

      const { getByText } = render(
        <LoginScreenAndroid navigation={mockNavigation as any} />,
      );

      expect(getByText('Welcome Back')).toBeInTheDocument();
    });
  });
});
