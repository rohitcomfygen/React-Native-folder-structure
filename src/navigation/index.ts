import {
  HomeScreen,
  LoginScreen,
  ProfileScreen,
  RegisterScreen,
} from '../screens';

export const authScreens = [
  {
    name: 'Login',
    component: LoginScreen,
  },
  {
    name: 'Register',
    component: RegisterScreen,
  },
];

export const TabScreen = [
  {
    name: 'Home',
    component: HomeScreen,
    headerTitle: 'Dashboard',
  },
  {
    name: 'Profile',
    component: ProfileScreen,
    headerTitle: 'My Profile',
  },
];
