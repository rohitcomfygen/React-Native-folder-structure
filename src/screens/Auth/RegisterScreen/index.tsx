import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { CustomInput, CustomButton, Loading } from '../../../components/common';
import { useValidation } from '../../../hooks/useValidation';
import { validationRules } from '../../../utils/validation/validationRules';
// import { registerUser } from '../../../redux/slices/authSlice';
import { showMessage } from '../../../utils/globalFunctions';
import { styles } from './styles';
import { Strings } from '../../../utils';
import { RootState, AppDispatch } from '../../../redux/store'; // Adjust if paths differ
import { registerUser } from '../../../redux/slices/authThunk';
// import { AuthStackParamList } from '../../../navigation/types'; // Define this if not already done

const RegisterScreen: React.FC<any> = ({ navigation }) => {
  const dispatch = useDispatch<AppDispatch>();
  const { loading } = useSelector((state: RootState) => state.auth);

  const validationSchema = {
    firstName: [validationRules.required, validationRules.minLength(2)],
    lastName: [validationRules.required, validationRules.minLength(2)],
    email: [validationRules.required, validationRules.email],
    password: [validationRules.required, validationRules.password],
    confirmPassword: [validationRules.required],
  };

  const { values, errors, setValue, setTouched, validateAllFields } =
    useValidation(
      {
        firstName: '',
        lastName: '',
        email: '',
        password: '',
        confirmPassword: '',
      },
      validationSchema,
    );

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleRegister = async () => {
    if (values.password !== values.confirmPassword) {
      showMessage('Passwords do not match', 'error');
      return;
    }

    if (!validateAllFields()) {
      showMessage('Please fix all errors before submitting', 'error');
      return;
    }

    try {
      const userData = {
        name: `${values.firstName} ${values.lastName}`,
        email: values.email,
        password: values.password,
      };

      await dispatch(registerUser(userData)).unwrap();
      // navigation.navigate('Login'); // Optional redirect after success
    } catch (error) {
      console.error('Register error:', error);
    }
  };

  const handleSignIn = () => {
    navigation.navigate('Login');
  };

  if (loading) {
    return <Loading style={{}} overlay text="Creating account..." />;
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.header}>
          <Text style={styles.title}>{Strings.createAccount}</Text>
          <Text style={styles.subtitle}>Sign up to get started</Text>
        </View>

        <View style={styles.form}>
          <View style={styles.nameRow}>
            <CustomInput
              label="First Name"
              value={values.firstName}
              onChangeText={text => setValue('firstName', text)}
              onBlur={() => setTouched('firstName')}
              error={errors.firstName || ''}
              placeholder="First name"
              style={styles.nameInput}
            />

            <CustomInput
              label="Last Name"
              value={values.lastName}
              onChangeText={text => setValue('lastName', text)}
              onBlur={() => setTouched('lastName')}
              error={errors.lastName || ''}
              placeholder="Last name"
              style={styles.nameInput}
            />
          </View>

          <CustomInput
            label={Strings.email}
            value={values.email}
            onChangeText={text => setValue('email', text)}
            onBlur={() => setTouched('email')}
            error={errors.email || ''}
            placeholder="Enter your email"
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
          />

          <CustomInput
            label={Strings.password}
            value={values.password}
            onChangeText={text => setValue('password', text)}
            onBlur={() => setTouched('password')}
            error={errors.password || ''}
            placeholder="Enter your password"
            secureTextEntry={!showPassword}
            rightIcon={
              <Text style={styles.showHideText}>
                {showPassword ? 'Hide' : 'Show'}
              </Text>
            }
            onRightIconPress={() => setShowPassword(!showPassword)}
          />

          <CustomInput
            label={Strings.confirmPassword}
            value={values.confirmPassword}
            onChangeText={text => setValue('confirmPassword', text)}
            onBlur={() => setTouched('confirmPassword')}
            error={errors.confirmPassword || ''}
            placeholder="Confirm your password"
            secureTextEntry={!showConfirmPassword}
            rightIcon={
              <Text style={styles.showHideText}>
                {showConfirmPassword ? 'Hide' : 'Show'}
              </Text>
            }
            onRightIconPress={() =>
              setShowConfirmPassword(!showConfirmPassword)
            }
          />

          <CustomButton
            title={Strings.signUp}
            onPress={handleRegister}
            loading={loading}
            style={styles.registerButton}
          />
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Already have an account? </Text>
          <TouchableOpacity onPress={handleSignIn}>
            <Text style={styles.signInText}>{Strings.signIn}</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default RegisterScreen;
