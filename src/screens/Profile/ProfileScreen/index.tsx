import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  Alert,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { CustomInput, Loading } from '../../../components/common';
import { useValidation } from '../../../hooks/useValidation';
import { validationRules } from '../../../utils/validation/validationRules';
import { updateUserProfile } from '../../../redux/slices/userSlice';
import { showMessage } from '../../../utils/globalFunctions';
import { styles } from './styles';
import { AppDispatch } from '../../../redux/store';

// type Props = NativeStackScreenProps<RootStackParamList, 'Profile'>;

const ProfileScreen: React.FC<any> = ({}) => {
  const dispatch = useDispatch<AppDispatch>();
  const { user } = useSelector((state: any) => state.auth);
  const { profile, loading } = useSelector((state: any) => state.user);

  const [editing, setEditing] = useState(false);

  const validationSchema = {
    firstName: [validationRules.required, validationRules.minLength(2)],
    lastName: [validationRules.required, validationRules.minLength(2)],
    email: [validationRules.required, validationRules.email],
    phone: [validationRules.phone],
  };

  const { values, errors, setValue, setTouched, validateAllFields, reset } =
    useValidation(
      {
        firstName: user?.firstName || '',
        lastName: user?.lastName || '',
        email: user?.email || '',
        phone: profile?.phone || '',
        bio: profile?.bio || '',
      },
      validationSchema,
    );

  const handleSave = async () => {
    if (!validateAllFields()) {
      showMessage('Please fix all errors before saving', 'error');
      return;
    }

    try {
      await dispatch(updateUserProfile(values)).unwrap();
      setEditing(false);
    } catch (error) {
      console.error('Update profile error:', error);
    }
  };

  const handleCancel = () => {
    reset();
    setEditing(false);
  };

  const handleImagePicker = () => {
    Alert.alert('Select Image', 'Choose an option', [
      { text: 'Camera', onPress: () => console.log('Camera') },
      { text: 'Gallery', onPress: () => console.log('Gallery') },
      { text: 'Cancel', style: 'cancel' },
    ]);
  };

  if (loading) {
    return <Loading style={{}} overlay text="Updating profile..." />;
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.avatarContainer}
          onPress={handleImagePicker}
        >
          <Image
            source={{
              uri:
                profile?.avatar ||
                'https://via.placeholder.com/100x100?text=Avatar',
            }}
            style={styles.avatar}
          />
          <View style={styles.avatarOverlay}>
            <Text style={styles.avatarOverlayText}>Edit</Text>
          </View>
        </TouchableOpacity>

        <Text style={styles.userName}>
          {user?.firstName} {user?.lastName}
        </Text>
        <Text style={styles.userEmail}>{user?.email}</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Personal Information</Text>
          {!editing ? (
            <TouchableOpacity onPress={() => setEditing(true)}>
              <Text style={styles.editButton}>Edit</Text>
            </TouchableOpacity>
          ) : (
            <View style={styles.editActions}>
              <TouchableOpacity onPress={handleCancel}>
                <Text style={styles.cancelButton}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={handleSave}
                style={styles.saveButtonContainer}
              >
                <Text style={styles.saveButton}>Save</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>

        <View style={styles.form}>
          <View style={styles.nameRow}>
            <CustomInput
              label="First Name"
              value={values.firstName}
              onChangeText={text => setValue('firstName', text)}
              onBlur={() => setTouched('firstName')}
              error={errors.firstName || ''}
              editable={editing}
              style={styles.nameInput}
            />

            <CustomInput
              label="Last Name"
              value={values.lastName}
              onChangeText={text => setValue('lastName', text)}
              onBlur={() => setTouched('lastName')}
              error={errors.lastName || ''}
              editable={editing}
              style={styles.nameInput}
            />
          </View>

          <CustomInput
            label="Email"
            value={values.email}
            onChangeText={text => setValue('email', text)}
            onBlur={() => setTouched('email')}
            error={errors.email || ''}
            keyboardType="email-address"
            editable={editing}
          />

          <CustomInput
            label="Phone"
            value={values.phone}
            onChangeText={text => setValue('phone', text)}
            onBlur={() => setTouched('phone')}
            error={errors.phone || ''}
            keyboardType="phone-pad"
            editable={editing}
          />

          <CustomInput
            label="Bio"
            value={values.bio}
            onChangeText={text => setValue('bio', text)}
            placeholder="Tell us about yourself..."
            multiline
            numberOfLines={4}
            editable={editing}
          />
        </View>

        <View style={styles.settingsSection}>
          <Text style={styles.sectionTitle}>Account Settings</Text>

          <TouchableOpacity style={styles.settingItem}>
            <Text style={styles.settingText}>Change Password</Text>
            <Text style={styles.settingArrow}>→</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.settingItem}>
            <Text style={styles.settingText}>Privacy Settings</Text>
            <Text style={styles.settingArrow}>→</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.settingItem}>
            <Text style={styles.settingText}>Notification Preferences</Text>
            <Text style={styles.settingArrow}>→</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
};

export default ProfileScreen;
