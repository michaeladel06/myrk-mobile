import {
  Bell,
  ChevronRight,
  HelpCircle,
  Info,
  LogOut,
  MapPin,
  Package,
  Settings,
  User,
  X,
} from 'lucide-react-native';
import React, { useState } from 'react';
import {
  Alert,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { OptimizedImage } from '../../src/components/OptimizedImage';
import { Colors, Radius, Shadows, Spacing, Typography } from '../../src/theme';

type ProfileModalType =
  | 'orders'
  | 'addresses'
  | 'personal'
  | 'settings'
  | 'help'
  | 'about'
  | null;

interface MenuItem {
  id: Exclude<ProfileModalType, null>;
  title: string;
  subtitle: string;
  icon: React.ReactNode;
}

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const [activeModal, setActiveModal] = useState<ProfileModalType>(null);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [editorialUpdates, setEditorialUpdates] = useState(true);

  const menuItems: MenuItem[] = [
    {
      id: 'orders',
      title: 'My Orders',
      subtitle: 'Track packages & order history',
      icon: <Package size={20} color={Colors.primaryGreen} strokeWidth={1.8} />,
    },
    {
      id: 'addresses',
      title: 'My Addresses',
      subtitle: 'Manage shipping destinations',
      icon: <MapPin size={20} color={Colors.primaryGreen} strokeWidth={1.8} />,
    },
    {
      id: 'personal',
      title: 'Personal Information',
      subtitle: 'Name, email & style preferences',
      icon: <User size={20} color={Colors.primaryGreen} strokeWidth={1.8} />,
    },
    {
      id: 'settings',
      title: 'Settings',
      subtitle: 'Notifications & app preferences',
      icon: <Settings size={20} color={Colors.primaryGreen} strokeWidth={1.8} />,
    },
    {
      id: 'help',
      title: 'Help & Support',
      subtitle: 'Returns, sizing & client care',
      icon: (
        <HelpCircle size={20} color={Colors.primaryGreen} strokeWidth={1.8} />
      ),
    },
    {
      id: 'about',
      title: 'About the App',
      subtitle: 'MYRK Atelier v1.0.0',
      icon: <Info size={20} color={Colors.primaryGreen} strokeWidth={1.8} />,
    },
  ];

  const handleSignOut = () => {
    Alert.alert(
      'Sign Out',
      'You are browsing in prototype mode. Would you like to reset your session?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Sign Out',
          style: 'destructive',
          onPress: () =>
            Alert.alert('Signed Out', 'You have been signed out of MYRK.'),
        },
      ]
    );
  };

  const renderModalContent = () => {
    switch (activeModal) {
      case 'orders':
        return (
          <View style={styles.modalBody}>
            <View style={styles.infoCard}>
              <View style={styles.orderHeaderRow}>
                <Text style={styles.infoTitle}>Order #MYRK-84920</Text>
                <View style={styles.statusBadge}>
                  <Text style={styles.statusText}>Delivered</Text>
                </View>
              </View>
              <Text style={styles.infoText}>
                Linen Wrap Midi Dress (Size S) • $148
              </Text>
              <Text style={styles.infoMeta}>Delivered Nov 18, 2026</Text>
            </View>
            <View style={styles.infoCard}>
              <View style={styles.orderHeaderRow}>
                <Text style={styles.infoTitle}>Order #MYRK-79104</Text>
                <View style={styles.statusBadge}>
                  <Text style={styles.statusText}>Delivered</Text>
                </View>
              </View>
              <Text style={styles.infoText}>
                Minimalist Leather Loafers (Size M) • $220
              </Text>
              <Text style={styles.infoMeta}>Delivered Oct 29, 2026</Text>
            </View>
          </View>
        );
      case 'addresses':
        return (
          <View style={styles.modalBody}>
            <View style={styles.infoCard}>
              <Text style={styles.infoTitle}>Primary Residence</Text>
              <Text style={styles.infoText}>
                Elena Vance{'\n'}42 Mercer Street, Apt 4B{'\n'}New York, NY
                10013{'\n'}+1 (212) 555-0194
              </Text>
            </View>
          </View>
        );
      case 'personal':
        return (
          <View style={styles.modalBody}>
            <View style={styles.infoCard}>
              <Text style={styles.infoMeta}>Full Name</Text>
              <Text style={styles.infoTitle}>Elena Vance</Text>
            </View>
            <View style={styles.infoCard}>
              <Text style={styles.infoMeta}>Email Address</Text>
              <Text style={styles.infoTitle}>elena.vance@myrk.studio</Text>
            </View>
            <View style={styles.infoCard}>
              <Text style={styles.infoMeta}>Preferred Atelier</Text>
              <Text style={styles.infoTitle}>Women • Tailored Essentials</Text>
            </View>
          </View>
        );
      case 'settings':
        return (
          <View style={styles.modalBody}>
            <View style={styles.settingRow}>
              <View style={styles.settingTextCol}>
                <View style={styles.settingTitleRow}>
                  <Bell size={16} color={Colors.primaryText} strokeWidth={1.8} />
                  <Text style={styles.infoTitle}>Order Notifications</Text>
                </View>
                <Text style={styles.infoMeta}>
                  Shipping updates and delivery alerts
                </Text>
              </View>
              <Switch
                value={notificationsEnabled}
                onValueChange={setNotificationsEnabled}
                trackColor={{
                  false: Colors.border,
                  true: Colors.primaryGreen,
                }}
              />
            </View>
            <View style={styles.settingRow}>
              <View style={styles.settingTextCol}>
                <Text style={styles.infoTitle}>Editorial Drops</Text>
                <Text style={styles.infoMeta}>
                  Early access to seasonal capsules
                </Text>
              </View>
              <Switch
                value={editorialUpdates}
                onValueChange={setEditorialUpdates}
                trackColor={{
                  false: Colors.border,
                  true: Colors.primaryGreen,
                }}
              />
            </View>
          </View>
        );
      case 'help':
        return (
          <View style={styles.modalBody}>
            <View style={styles.infoCard}>
              <Text style={styles.infoTitle}>Complimentary Returns</Text>
              <Text style={styles.infoText}>
                Enjoy 30-day complimentary returns and exchanges on all unworn
                pieces with original tags attached.
              </Text>
            </View>
            <View style={styles.infoCard}>
              <Text style={styles.infoTitle}>Client Concierge</Text>
              <Text style={styles.infoText}>
                concierge@myrk.studio • Mon–Fri 9am–6pm EST
              </Text>
            </View>
          </View>
        );
      case 'about':
        return (
          <View style={styles.modalBody}>
            <View style={styles.infoCard}>
              <Text style={styles.infoTitle}>MYRK Atelier</Text>
              <Text style={styles.infoText}>
                Modern minimalist fashion crafted from natural, traceable
                fibers. Designed for effortless longevity.
              </Text>
              <Text style={styles.infoMeta}>Version 1.0.0</Text>
            </View>
          </View>
        );
      default:
        return null;
    }
  };

  const modalTitle =
    menuItems.find((item) => item.id === activeModal)?.title ?? '';

  return (
    <View style={styles.screen}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingTop: insets.top + Spacing.md },
        ]}
      >
        <Text style={styles.pageTitle}>Profile</Text>

        {/* User Profile Card */}
        <View style={styles.profileCard}>
          <View style={styles.avatarWrapper}>
            <OptimizedImage
              uri="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80"
              style={styles.avatar}
            />
          </View>
          <View style={styles.profileInfo}>
            <Text style={styles.userName}>Elena Vance</Text>
            <Text style={styles.userEmail}>elena.vance@myrk.studio</Text>
            <View style={styles.tierBadge}>
              <Text style={styles.tierText}>Atelier Member</Text>
            </View>
          </View>
        </View>

        {/* Menu List */}
        <View style={styles.menuCard}>
          {menuItems.map((item, index) => (
            <React.Fragment key={item.id}>
              <Pressable
                onPress={() => setActiveModal(item.id)}
                style={styles.menuRow}
                accessibilityRole="button"
                accessibilityLabel={item.title}
              >
                <View style={styles.menuIconBox}>{item.icon}</View>
                <View style={styles.menuTextCol}>
                  <Text style={styles.menuTitle}>{item.title}</Text>
                  <Text style={styles.menuSubtitle}>{item.subtitle}</Text>
                </View>
                <ChevronRight
                  size={18}
                  color={Colors.secondaryText}
                  strokeWidth={1.8}
                />
              </Pressable>
              {index < menuItems.length - 1 ? (
                <View style={styles.divider} />
              ) : null}
            </React.Fragment>
          ))}
        </View>

        {/* Sign Out */}
        <Pressable
          onPress={handleSignOut}
          style={styles.signOutButton}
          accessibilityRole="button"
          accessibilityLabel="Sign Out"
        >
          <LogOut size={18} color={Colors.discount} strokeWidth={1.9} />
          <Text style={styles.signOutText}>Sign Out</Text>
        </Pressable>
      </ScrollView>

      <Modal
        visible={activeModal !== null}
        animationType="slide"
        transparent
        onRequestClose={() => setActiveModal(null)}
      >
        <View style={styles.modalBackdrop}>
          <Pressable
            style={styles.modalDismiss}
            onPress={() => setActiveModal(null)}
          />
          <View
            style={[
              styles.modalSheet,
              { paddingBottom: Math.max(insets.bottom, Spacing.xl) },
            ]}
          >
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>{modalTitle}</Text>
              <Pressable
                onPress={() => setActiveModal(null)}
                style={styles.closeBtn}
              >
                <X size={20} color={Colors.primaryText} strokeWidth={2} />
              </Pressable>
            </View>
            {renderModalContent()}
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollContent: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: 120,
    gap: Spacing.lg,
  },
  pageTitle: {
    ...Typography.h1,
    color: Colors.primaryText,
  },
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: Radius.xl,
    padding: Spacing.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: Spacing.md,
    ...Shadows.soft,
  },
  avatarWrapper: {
    width: 68,
    height: 68,
    borderRadius: 34,
    overflow: 'hidden',
    backgroundColor: Colors.secondarySurface,
    borderWidth: 2,
    borderColor: Colors.primaryGreen,
  },
  avatar: {
    width: '100%',
    height: '100%',
  },
  profileInfo: {
    flex: 1,
    gap: 3,
  },
  userName: {
    ...Typography.h2,
    color: Colors.primaryText,
  },
  userEmail: {
    ...Typography.caption,
    color: Colors.secondaryText,
  },
  tierBadge: {
    alignSelf: 'flex-start',
    marginTop: 4,
    backgroundColor: Colors.background,
    paddingHorizontal: Spacing.sm + 2,
    paddingVertical: 3,
    borderRadius: Radius.pill,
  },
  tierText: {
    ...Typography.label,
    fontSize: 10,
    color: Colors.primaryGreen,
  },
  menuCard: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.xl,
    borderWidth: 1,
    borderColor: Colors.border,
    overflow: 'hidden',
    ...Shadows.soft,
  },
  menuRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.lg,
    gap: Spacing.md,
  },
  menuIconBox: {
    width: 40,
    height: 40,
    borderRadius: Radius.md,
    backgroundColor: Colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuTextCol: {
    flex: 1,
    gap: 2,
  },
  menuTitle: {
    ...Typography.subtitle,
    color: Colors.primaryText,
    fontWeight: '600',
  },
  menuSubtitle: {
    ...Typography.caption,
    color: Colors.secondaryText,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.border,
    marginHorizontal: Spacing.lg,
  },
  signOutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
    backgroundColor: Colors.surface,
    borderRadius: Radius.lg,
    paddingVertical: Spacing.md + 2,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  signOutText: {
    ...Typography.subtitle,
    color: Colors.discount,
    fontWeight: '600',
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: Colors.overlay,
    justifyContent: 'flex-end',
  },
  modalDismiss: {
    flex: 1,
  },
  modalSheet: {
    backgroundColor: Colors.surface,
    borderTopLeftRadius: Radius.xl,
    borderTopRightRadius: Radius.xl,
    paddingTop: Spacing.lg,
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  modalTitle: {
    ...Typography.h2,
    color: Colors.primaryText,
  },
  closeBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.secondarySurface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalBody: {
    padding: Spacing.lg,
    gap: Spacing.md,
  },
  infoCard: {
    backgroundColor: Colors.secondarySurface,
    borderRadius: Radius.md,
    padding: Spacing.md,
    gap: 4,
  },
  orderHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  statusBadge: {
    backgroundColor: Colors.background,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 3,
    borderRadius: Radius.pill,
  },
  statusText: {
    ...Typography.label,
    fontSize: 10,
    color: Colors.success,
  },
  infoTitle: {
    ...Typography.subtitle,
    color: Colors.primaryText,
    fontWeight: '600',
  },
  infoText: {
    ...Typography.body,
    color: Colors.primaryText,
  },
  infoMeta: {
    ...Typography.caption,
    color: Colors.secondaryText,
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.secondarySurface,
    borderRadius: Radius.md,
    padding: Spacing.md,
    gap: Spacing.md,
  },
  settingTextCol: {
    flex: 1,
    gap: 2,
  },
  settingTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
});
