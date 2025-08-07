import React from 'react';
import { View, ActivityIndicator, Text } from 'react-native';
import { styles } from './styles';

export const Loading = ({
  size = 'large',
  color = '#007AFF',
  text,
  overlay = false,
  style,
}) => {
  if (overlay) {
    return (
      <View style={[styles.overlay, style]}>
        <View style={styles.container}>
          <ActivityIndicator size={size} color={color} />
          {text && <Text style={styles.text}>{text}</Text>}
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.container, style]}>
      <ActivityIndicator size={size} color={color} />
      {text && <Text style={styles.text}>{text}</Text>}
    </View>
  );
};
