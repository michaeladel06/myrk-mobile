import { Search, SlidersHorizontal, X } from 'lucide-react-native';
import React from 'react';
import {
  Pressable,
  StyleProp,
  StyleSheet,
  Text,
  TextInput,
  View,
  ViewStyle,
} from 'react-native';
import { Colors, Radius, Spacing, Typography } from '../theme';

interface SearchBarProps {
  value?: string;
  onChangeText?: (text: string) => void;
  onPress?: () => void;
  onFilterPress?: () => void;
  onSubmitEditing?: () => void;
  editable?: boolean;
  autoFocus?: boolean;
  placeholder?: string;
  activeFilterCount?: number;
  style?: StyleProp<ViewStyle>;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  value = '',
  onChangeText,
  onPress,
  onFilterPress,
  onSubmitEditing,
  editable = false,
  autoFocus = false,
  placeholder = 'Search for brands, styles...',
  activeFilterCount = 0,
  style,
}) => {
  return (
    <View style={[styles.wrapper, style]}>
      {editable ? (
        <View style={styles.inputContainer}>
          <Search
            size={18}
            color={Colors.secondaryText}
            strokeWidth={1.8}
            style={styles.searchIcon}
          />
          <TextInput
            value={value}
            onChangeText={onChangeText}
            onSubmitEditing={onSubmitEditing}
            placeholder={placeholder}
            placeholderTextColor={Colors.secondaryText}
            autoFocus={autoFocus}
            returnKeyType="search"
            style={styles.input}
            clearButtonMode="never"
          />
          {value.length > 0 ? (
            <Pressable
              onPress={() => onChangeText?.('')}
              hitSlop={8}
              style={styles.clearButton}
              accessibilityRole="button"
              accessibilityLabel="Clear search"
            >
              <X size={16} color={Colors.secondaryText} strokeWidth={2} />
            </Pressable>
          ) : null}
        </View>
      ) : (
        <Pressable
          onPress={onPress}
          style={styles.inputContainer}
          accessibilityRole="search"
          accessibilityLabel={placeholder}
        >
          <Search
            size={18}
            color={Colors.secondaryText}
            strokeWidth={1.8}
            style={styles.searchIcon}
          />
          <Text style={styles.placeholderText} numberOfLines={1}>
            {value ? value : placeholder}
          </Text>
        </Pressable>
      )}

      {onFilterPress ? (
        <Pressable
          onPress={onFilterPress}
          style={styles.filterButton}
          accessibilityRole="button"
          accessibilityLabel="Open filters"
        >
          <SlidersHorizontal
            size={18}
            color={Colors.primaryText}
            strokeWidth={1.8}
          />
          {activeFilterCount > 0 ? (
            <View style={styles.filterBadge}>
              <Text style={styles.filterBadgeText}>{activeFilterCount}</Text>
            </View>
          ) : null}
        </Pressable>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    gap: Spacing.sm,
  },
  inputContainer: {
    flex: 1,
    height: 48,
    borderRadius: Radius.md,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
  },
  searchIcon: {
    marginRight: Spacing.sm,
  },
  input: {
    flex: 1,
    ...Typography.body,
    color: Colors.primaryText,
    paddingVertical: 0,
  },
  placeholderText: {
    flex: 1,
    ...Typography.body,
    color: Colors.secondaryText,
  },
  clearButton: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: Colors.secondarySurface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  filterButton: {
    width: 48,
    height: 48,
    borderRadius: Radius.md,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  filterBadge: {
    position: 'absolute',
    top: 6,
    right: 6,
    minWidth: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: Colors.primaryGreen,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 3,
  },
  filterBadgeText: {
    fontSize: 9,
    fontWeight: '700',
    color: Colors.white,
  },
});
