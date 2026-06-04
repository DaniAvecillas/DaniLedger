import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  Dimensions,
} from 'react-native';
import { colors, categories } from '../theme/colors';
import { messages } from '../data/messages';

const { width } = Dimensions.get('window');
const CARD_SIZE = (width - 48) / 2; // 2 columns with padding

export default function HomeScreen({ navigation }) {
  // Count unread per category
  const getUnreadCount = (categoryId) => {
    const msgs = messages[categoryId] || [];
    return msgs.filter((m) => m.unread).length;
  };

  const renderCategory = ({ item }) => {
    const unread = getUnreadCount(item.id);

    return (
      <TouchableOpacity
        style={[styles.card, { backgroundColor: item.bgColor, borderColor: item.color + '40' }]}
        onPress={() => navigation.navigate('Messages', { category: item })}
        activeOpacity={0.85}
      >
        {/* Aurora accent line */}
        <View style={[styles.accentLine, { backgroundColor: item.color }]} />

        {/* Icon */}
        <Text style={styles.emoji}>{item.emoji}</Text>

        {/* Label */}
        <Text style={[styles.cardLabel, { color: item.color }]}>{item.label}</Text>

        {/* Description */}
        <Text style={styles.cardDesc} numberOfLines={1}>{item.description}</Text>

        {/* Unread badge */}
        {unread > 0 && (
          <View style={[styles.badge, { backgroundColor: item.color }]}>
            <Text style={styles.badgeText}>{unread}</Text>
          </View>
        )}
      </TouchableOpacity>
    );
  };

  const totalUnread = categories.reduce((acc, c) => acc + getUnreadCount(c.id), 0);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={colors.background} />

      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.appName}>DaniLedger</Text>
          <Text style={styles.appSub}>Thunder Bay · Lakehead University</Text>
        </View>
        {totalUnread > 0 && (
          <View style={styles.totalBadge}>
            <Text style={styles.totalBadgeText}>{totalUnread} new</Text>
          </View>
        )}
      </View>

      {/* Aurora divider */}
      <View style={styles.auroraDivider}>
        <View style={[styles.auroraSegment, { backgroundColor: colors.aurora1, flex: 2 }]} />
        <View style={[styles.auroraSegment, { backgroundColor: colors.aurora2, flex: 1.5 }]} />
        <View style={[styles.auroraSegment, { backgroundColor: colors.aurora3, flex: 1 }]} />
        <View style={[styles.auroraSegment, { backgroundColor: colors.aurora4, flex: 1.5 }]} />
        <View style={[styles.auroraSegment, { backgroundColor: colors.aurora5, flex: 2 }]} />
        <View style={[styles.auroraSegment, { backgroundColor: colors.aurora6, flex: 1 }]} />
      </View>

      {/* Subtitle */}
      <Text style={styles.sectionLabel}>MY DIRECTORIES</Text>

      {/* Grid */}
      <FlatList
        data={categories}
        renderItem={renderCategory}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.grid}
        showsVerticalScrollIndicator={false}
      />

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>🌎 Ecuador → 🍁 Thunder Bay</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 12,
  },
  appName: {
    fontSize: 28,
    fontWeight: '800',
    color: colors.textPrimary,
    letterSpacing: 0.5,
  },
  appSub: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 2,
    letterSpacing: 0.3,
  },
  totalBadge: {
    backgroundColor: colors.aurora1 + '20',
    borderWidth: 1,
    borderColor: colors.aurora1,
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  totalBadgeText: {
    color: colors.aurora1,
    fontSize: 12,
    fontWeight: '600',
  },
  auroraDivider: {
    flexDirection: 'row',
    height: 3,
    marginHorizontal: 20,
    borderRadius: 2,
    overflow: 'hidden',
    marginBottom: 16,
  },
  auroraSegment: {
    height: '100%',
  },
  sectionLabel: {
    fontSize: 11,
    color: colors.textMuted,
    letterSpacing: 2,
    fontWeight: '600',
    paddingHorizontal: 20,
    marginBottom: 12,
  },
  grid: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  row: {
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  card: {
    width: CARD_SIZE,
    minHeight: CARD_SIZE * 0.9,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    overflow: 'hidden',
  },
  accentLine: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 3,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
  },
  emoji: {
    fontSize: 36,
    marginBottom: 8,
    marginTop: 8,
  },
  cardLabel: {
    fontSize: 15,
    fontWeight: '700',
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 4,
  },
  cardDesc: {
    fontSize: 11,
    color: colors.textMuted,
    textAlign: 'center',
    letterSpacing: 0.2,
  },
  badge: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 22,
    height: 22,
    borderRadius: 11,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeText: {
    color: '#000',
    fontSize: 11,
    fontWeight: '800',
  },
  footer: {
    padding: 16,
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  footerText: {
    color: colors.textMuted,
    fontSize: 12,
    letterSpacing: 0.5,
  },
});
