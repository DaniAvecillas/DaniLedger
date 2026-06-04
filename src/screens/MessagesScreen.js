import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { colors } from '../theme/colors';
import { messages } from '../data/messages';

export default function MessagesScreen({ route, navigation }) {
  const { category } = route.params;
  const categoryMessages = messages[category.id] || [];

  const renderMessage = ({ item }) => {
    return (
      <TouchableOpacity
        style={[
          styles.messageRow,
          item.unread && { backgroundColor: category.bgColor },
        ]}
        onPress={() => navigation.navigate('Thread', { message: item, category })}
        activeOpacity={0.8}
      >
        {/* Left: avatar circle */}
        <View style={[styles.avatar, { backgroundColor: category.color + '25', borderColor: category.color + '60' }]}>
          <Text style={styles.avatarEmoji}>{category.emoji}</Text>
        </View>

        {/* Center: sender + preview */}
        <View style={styles.messageContent}>
          <View style={styles.messageHeader}>
            <Text style={[styles.senderName, item.unread && { color: colors.textPrimary }]}>
              {item.sender}
            </Text>
            <Text style={[styles.messageTime, item.unread && { color: category.color }]}>
              {item.time}
            </Text>
          </View>
          <Text
            style={[styles.preview, item.unread && styles.previewUnread]}
            numberOfLines={1}
          >
            {item.preview}
          </Text>
        </View>

        {/* Right: unread dot */}
        {item.unread && (
          <View style={[styles.unreadDot, { backgroundColor: category.color }]} />
        )}
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={colors.background} />

      {/* Header */}
      <View style={[styles.header, { borderBottomColor: category.color + '40' }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={[styles.backArrow, { color: category.color }]}>←</Text>
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Text style={styles.headerEmoji}>{category.emoji}</Text>
          <Text style={[styles.headerTitle, { color: category.color }]}>
            {category.label.replace('\n', ' ')}
          </Text>
        </View>
        <View style={styles.backBtn} />
      </View>

      {/* Message count */}
      <Text style={styles.countLabel}>
        {categoryMessages.length} CONVERSATION{categoryMessages.length !== 1 ? 'S' : ''}
      </Text>

      {/* List */}
      <FlatList
        data={categoryMessages}
        renderItem={renderMessage}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        showsVerticalScrollIndicator={false}
      />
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
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
  },
  backBtn: {
    width: 40,
    alignItems: 'center',
  },
  backArrow: {
    fontSize: 22,
    fontWeight: '300',
  },
  headerCenter: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  headerEmoji: {
    fontSize: 20,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  countLabel: {
    fontSize: 10,
    color: colors.textMuted,
    letterSpacing: 2,
    fontWeight: '600',
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  list: {
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
  messageRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 12,
    borderRadius: 12,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 1.5,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  avatarEmoji: {
    fontSize: 22,
  },
  messageContent: {
    flex: 1,
  },
  messageHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  senderName: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textSecondary,
    flex: 1,
    marginRight: 8,
  },
  messageTime: {
    fontSize: 11,
    color: colors.textMuted,
    fontWeight: '500',
  },
  preview: {
    fontSize: 13,
    color: colors.textMuted,
  },
  previewUnread: {
    color: colors.textSecondary,
    fontWeight: '500',
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginLeft: 10,
  },
  separator: {
    height: 4,
  },
});
