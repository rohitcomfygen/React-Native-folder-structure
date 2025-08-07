/* eslint-disable react-native/no-inline-styles */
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
import { AppDispatch, RootState } from '../../../redux/store'; // Adjust path to your store
import { CustomInput, CustomButton, Loading } from '../../../components/common';
import { useValidation } from '../../../hooks/useValidation';
import { validationRules } from '../../../utils/validation/validationRules';
import { showMessage } from '../../../utils/globalFunctions';
import { styles } from './styles';
import { Strings } from '../../../utils';
import { loginUser } from '../../../redux/slices/authThunk';
import LinearGradient from 'react-native-linear-gradient';

const LoginScreen: React.FC<any> = ({ navigation }) => {
  const dispatch = useDispatch<AppDispatch>();
  const { loading } = useSelector((state: RootState) => state.auth);

  const validationSchema = {
    email: [validationRules.required, validationRules.email],
    password: [validationRules.required, validationRules.minLength(6)],
  };

  const { values, errors, setValue, setTouched, validateAllFields } =
    useValidation({ email: '', password: '' }, validationSchema);

  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async () => {
    if (!validateAllFields()) {
      showMessage('Please fix all errors before submitting', 'error');
      return;
    }

    try {
      await dispatch(
        loginUser({ email: values.email, password: values.password }),
      ).unwrap();
    } catch (error) {
      console.error('Login error:', error);
    }
  };

  const handleForgotPassword = () => {
    navigation.navigate('ForgotPassword');
  };

  const handleSignUp = () => {
    navigation.navigate('Register');
  };

  if (loading) {
    return <Loading style={{}} overlay text="Signing in..." />;
  }

  console.log(values);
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
          <Text style={styles.title}>{Strings.loginUser}</Text>
        </View>

        <View style={styles.form}>
          <CustomInput
            label={Strings.email}
            value={values.email}
            onChangeText={(text: string) => setValue('email', text)}
            onBlur={() => setTouched('email')}
            error={errors.email || ''}
            placeholder="Enter your email"
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            onFocus={undefined}
            rightIcon={undefined}
            leftIcon={undefined}
            onRightIconPress={undefined}
            onLeftIconPress={undefined}
            maxLength={undefined}
            inputStyle={undefined}
            labelStyle={undefined}
            errorStyle={undefined}
          />

          <CustomInput
            label={Strings.password}
            value={values.password}
            onChangeText={(text: string) => setValue('password', text)}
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
            onFocus={undefined}
            leftIcon={undefined}
            onLeftIconPress={undefined}
            maxLength={undefined}
            style={undefined}
            inputStyle={undefined}
            labelStyle={undefined}
            errorStyle={undefined}
          />

          <TouchableOpacity
            style={styles.forgotPasswordContainer}
            onPress={handleForgotPassword}
          >
            <Text style={styles.forgotPasswordText}>
              {Strings.forgotPassword}
            </Text>
          </TouchableOpacity>

          <LinearGradient
            colors={['#F9F7FE', '#D2BBF9', '#F9F7FE']} // red to blue
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={{ padding: 5 }}
          >
            <View style={{ alignSelf: 'center' }}>
              <Text style={{ fontSize: 14, color: '#000' }}>
                {Strings.signgoogle}
              </Text>
            </View>
          </LinearGradient>

          <CustomButton
            title={Strings.signIn}
            onPress={handleLogin}
            loading={loading}
            style={styles.loginButton}
            textStyle={undefined}
          />
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Don't have an account? </Text>
          <TouchableOpacity onPress={handleSignUp}>
            <Text style={styles.signUpText}>{Strings.signUp}</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default LoginScreen;
// import React, { useState, useRef, useEffect } from 'react';
// import {
//   SafeAreaView,
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   FlatList,
//   KeyboardAvoidingView,
//   Platform,
//   Keyboard,
//   StyleSheet,
// } from 'react-native';

// // Sample user ids to differentiate sender and receiver
// const CURRENT_USER_ID = '1';

// const initialMessages = [
//   {
//     id: 'm1',
//     text: 'Hello! How can I help you today?',
//     userId: '2',
//     timestamp: Date.now() - 60000 * 5,
//   },
//   {
//     id: 'm2',
//     text: 'Hi! I wanted to know more about React Native.',
//     userId: '1',
//     timestamp: Date.now() - 60000 * 4,
//   },
//   {
//     id: 'm3',
//     text: 'Sure! React Native lets you build mobile apps using React.',
//     userId: '2',
//     timestamp: Date.now() - 60000 * 3,
//   },
// ];

// export default function LoginScreen() {
//   // State to hold all messages
//   const [messages, setMessages] = useState(initialMessages);

//   // State for the new message being typed
//   const [newMessage, setNewMessage] = useState('');

//   // Ref to FlatList for scroll control
//   const flatListRef = useRef(null);

//   // Function to handle sending message
//   const handleSend = () => {
//     if (newMessage.trim().length === 0) {
//       return;
//     }

//     const message = {
//       id: 'm' + (messages.length + 1),
//       text: newMessage.trim(),
//       userId: CURRENT_USER_ID,
//       timestamp: Date.now(),
//     };

//     setMessages(prevMessages => [...prevMessages, message]);
//     setNewMessage('');

//     // Scroll to bottom after sending message
//     setTimeout(() => {
//       flatListRef.current?.scrollToEnd({ animated: true });
//     }, 100);
//   };

//   // Auto scroll when keyboard opens (optional)
//   useEffect(() => {
//     const keyboardDidShowListener = Keyboard.addListener(
//       'keyboardDidShow',
//       () => {
//         flatListRef.current?.scrollToEnd({ animated: true });
//       },
//     );
//     return () => {
//       keyboardDidShowListener.remove();
//     };
//   }, []);

//   // Render individual message bubble
//   const renderMessageItem = ({ item }) => {
//     const isCurrentUser = item.userId === CURRENT_USER_ID;
//     return (
//       <View
//         style={[
//           styles.messageContainer,
//           isCurrentUser ? styles.messageRight : styles.messageLeft,
//         ]}
//       >
//         <View
//           style={[
//             styles.messageBubble,
//             isCurrentUser ? styles.bubbleRight : styles.bubbleLeft,
//           ]}
//         >
//           <Text style={isCurrentUser ? styles.textRight : styles.textLeft}>
//             {item.text}
//           </Text>
//           <Text style={styles.timestamp}>
//             {new Date(item.timestamp).toLocaleTimeString([], {
//               hour: '2-digit',
//               minute: '2-digit',
//             })}
//           </Text>
//         </View>
//       </View>
//     );
//   };

//   return (
//     <SafeAreaView style={styles.container}>
//       {/* Header */}
//       <View style={styles.header}>
//         <Text style={styles.headerTitle}>Chat with Support</Text>
//       </View>

//       {/* Messages List */}
//       <FlatList
//         ref={flatListRef}
//         data={messages}
//         renderItem={renderMessageItem}
//         keyExtractor={item => item.id}
//         contentContainerStyle={styles.messagesList}
//         onContentSizeChange={() =>
//           flatListRef.current?.scrollToEnd({ animated: true })
//         }
//         onLayout={() => flatListRef.current?.scrollToEnd({ animated: true })}
//       />

//       {/* Input area with keyboard avoiding */}
//       <KeyboardAvoidingView
//         behavior={Platform.OS === 'ios' ? 'padding' : undefined}
//         keyboardVerticalOffset={90} // Adjust based on header height
//       >
//         <View style={styles.inputContainer}>
//           <TextInput
//             value={newMessage}
//             onChangeText={setNewMessage}
//             placeholder="Type a message"
//             style={styles.textInput}
//             multiline
//           />
//           <TouchableOpacity onPress={handleSend} style={styles.sendButton}>
//             <Text style={styles.sendButtonText}>Send</Text>
//           </TouchableOpacity>
//         </View>
//       </KeyboardAvoidingView>
//     </SafeAreaView>
//   );
// }

// // Styles for the UI
// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#fff',
//   },
//   header: {
//     height: 60,
//     backgroundColor: '#007AFF',
//     justifyContent: 'center',
//     paddingHorizontal: 15,
//     borderBottomWidth: 1,
//     borderBottomColor: '#ddd',
//   },
//   headerTitle: {
//     color: '#fff',
//     fontSize: 20,
//     fontWeight: '600',
//   },
//   messagesList: {
//     paddingHorizontal: 10,
//     paddingVertical: 10,
//     flexGrow: 1,
//   },
//   messageContainer: {
//     marginVertical: 4,
//     flexDirection: 'row',
//     maxWidth: '80%',
//   },
//   messageLeft: {
//     justifyContent: 'flex-start',
//   },
//   messageRight: {
//     justifyContent: 'flex-end',
//     alignSelf: 'flex-end',
//   },
//   messageBubble: {
//     borderRadius: 15,
//     paddingVertical: 8,
//     paddingHorizontal: 12,
//   },
//   bubbleLeft: {
//     backgroundColor: '#f0f0f0',
//     borderTopLeftRadius: 0,
//   },
//   bubbleRight: {
//     backgroundColor: '#007AFF',
//     borderTopRightRadius: 0,
//   },
//   textLeft: {
//     color: '#000',
//     fontSize: 16,
//   },
//   textRight: {
//     color: '#fff',
//     fontSize: 16,
//   },
//   timestamp: {
//     fontSize: 10,
//     color: 'rgba(255,255,255,0.7)',
//     alignSelf: 'flex-end',
//     marginTop: 4,
//   },
//   inputContainer: {
//     flexDirection: 'row',
//     padding: 10,
//     borderTopColor: '#ddd',
//     borderTopWidth: 1,
//     backgroundColor: '#fff',
//   },
//   textInput: {
//     flex: 1,
//     minHeight: 40,
//     maxHeight: 100,
//     paddingHorizontal: 12,
//     borderRadius: 20,
//     borderWidth: 1,
//     borderColor: '#ccc',
//     fontSize: 16,
//   },
//   sendButton: {
//     marginLeft: 10,
//     backgroundColor: '#007AFF',
//     borderRadius: 20,
//     paddingHorizontal: 16,
//     justifyContent: 'center',
//     alignItems: 'center',
//     height: 40,
//   },
//   sendButtonText: {
//     color: '#fff',
//     fontWeight: '600',
//     fontSize: 16,
//   },
// });
