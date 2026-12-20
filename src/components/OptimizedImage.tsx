import { Image, ImageContentFit, ImageStyle } from 'expo-image';
import { ImageOff } from 'lucide-react-native';
import React, { useState } from 'react';
import { StyleProp, StyleSheet, View, ViewStyle } from 'react-native';
import { Colors } from '../theme';

interface OptimizedImageProps {
  uri: string | number;
  style?: StyleProp<ImageStyle>;
  containerStyle?: StyleProp<ViewStyle>;
  contentFit?: ImageContentFit;
  transition?: number;
}

export const OptimizedImage: React.FC<OptimizedImageProps> = ({
  uri,
  style,
  containerStyle,
  contentFit = 'cover',
  transition = 250,
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError || !uri) {
    return (
      <View style={[styles.fallbackContainer, containerStyle, style]}>
        <ImageOff size={24} color={Colors.secondaryText} strokeWidth={1.6} />
      </View>
    );
  }

  return (
    <Image
      source={typeof uri === 'string' ? { uri } : uri}
      style={[styles.image, style]}
      contentFit={contentFit}
      transition={transition}
      cachePolicy="memory-disk"
      onError={() => setHasError(true)}
    />
  );
};

const styles = StyleSheet.create({
  image: {
    backgroundColor: Colors.secondarySurface,
  },
  fallbackContainer: {
    backgroundColor: Colors.secondarySurface,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
