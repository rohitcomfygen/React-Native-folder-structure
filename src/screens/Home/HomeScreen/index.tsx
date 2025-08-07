import React, { useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { CustomButton } from '../../../components/common';
import { fetchUserProfile } from '../../../redux/slices/userSlice';
// import { logoutUser } from '../../../redux/slices/authSlice';
import { showMessage } from '../../../utils/globalFunctions';
import { styles } from './styles';
import { RootState, AppDispatch } from '../../../redux/store'; // 👈 Your typed Redux store
import { logoutUser } from '../../../redux/slices/authThunk';
import { Strings } from '../../../utils';

// type Props = <RootStackParamList, 'Home'>;

const HomeScreen: React.FC<any> = ({ navigation }) => {
  const dispatch = useDispatch<AppDispatch>();

  const { user } = useSelector((state: any) => state.auth);
  const { loading } = useSelector((state: RootState) => state.user);

  useEffect(() => {
    dispatch(fetchUserProfile());
  }, [dispatch]);

  const handleRefresh = () => {
    dispatch(fetchUserProfile());
  };

  const handleLogout = async () => {
    try {
      await dispatch(logoutUser()).unwrap();
      showMessage(Strings.Loggedout, 'success');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const navigateToProfile = () => {
    navigation.navigate('Profile');
  };

  const navigateToSettings = () => {
    navigation.navigate('Settings');
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      refreshControl={
        <RefreshControl refreshing={loading} onRefresh={handleRefresh} />
      }
    >
      <View style={styles.header}>
        <Text style={styles.welcomeText}>
          Welcome back, {user?.firstName || 'User'}!
        </Text>
        <Text style={styles.subtitle}>Have a great day ahead</Text>
      </View>

      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>12</Text>
          <Text style={styles.statLabel}>Tasks</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>5</Text>
          <Text style={styles.statLabel}>Completed</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>7</Text>
          <Text style={styles.statLabel}>Pending</Text>
        </View>
      </View>

      <View style={styles.quickActions}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>

        <TouchableOpacity style={styles.actionItem} onPress={navigateToProfile}>
          <Text style={styles.actionText}>View Profile</Text>
          <Text style={styles.actionArrow}>→</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionItem}
          onPress={navigateToSettings}
        >
          <Text style={styles.actionText}>Settings</Text>
          <Text style={styles.actionArrow}>→</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionItem}>
          <Text style={styles.actionText}>Help & Support</Text>
          <Text style={styles.actionArrow}>→</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.bottomSection}>
        <CustomButton
          title="Sign Out"
          onPress={handleLogout}
          variant="outline"
          style={styles.logoutButton}
        />
      </View>
    </ScrollView>
  );
};

export default HomeScreen;
