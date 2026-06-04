import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { colors } from '../theme/colors';

export default function ThreadScreen({ route, navigation }) {
  const { message, category } = route.params;
  const thread = message.thread || [];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={colors.background} />

      {/* Header */}
      <View style={[styles.header, { borderBottomColor: category.color + '40' }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={[styles.backArrow, { color: category.color }]}>←</Text>
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <View style={[styles.headerAvatar, { backgroundColor: category.bgColor, borderColor: category.color }]}>
            <Text style={styles.headerEmoji}>{category.emoji}</Text>
          </View>
          <View>
            <Text style={[styles.headerTitle, { color: category.color }]}
              numberOfLines={1}>
              {message.sender}
            </Text>
            <Text style={styles.headerSub}>{category.label.replace('\n', ' ')}</Text>
          </View>
        </View>
        <View style={styles.backBtn} />
      </View>

      {/* Messages */}
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {thread.map((msg, index) => {
          const isMe = msg.from === 'me';

          return (
            <View
              key={index}
              style={[styles.bubbleWrapper, isMe ? styles.myWrapper : styles.theirWrapper]}
            >
              {/* Name tag for others */}
              {!isMe && msg.name && (
                <Text style={[styles.nameTag, { color: category.color }]}>{msg.name}</Text>
              )}

              <View
                style={[
                  styles.bubble,
                  isMe
                    ? [styles.myBubble, { backgroundColor: category.color + '25', borderColor: category.color + '60' }]
                    : [styles.theirBubble],
                ]}
              >
                <Text style={[styles.bubbleText, isMe && { color: colors.textPrimary }]}>
                  {msg.text}
                </Text>
              </View>

              <Text style={[styles.timeStamp, isMe ? styles.myTime : styles.theirTime]}>
                {msg.time}
              </Text>
            </View>
          );
        })}
      </ScrollView>

      {/* Compose area (decorative) */}
      <View style={styles.composeArea}>
        <View style={[styles.composeInput, { borderColor: category.color + '40' }]}>
          <Text style={styles.composePlaceholder}>Type a message...</Text>
        </View>
        <View style={[styles.sendBtn, { backgroundColor: category.color }]}>
          <Text style={styles.sendIcon}>↑</Text>
        </View>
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
    gap: 10,
  },
  headerAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 1.5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerEmoji: {
    fontSize: 18,
  },
  headerTitle: {
    fontSize: 15,
    fontWeight: '700',
    maxWidth: 180,
  },
  headerSub: {
    fontSize: 11,
    color: colors.textMuted,
    marginTop: 1,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 8,
  },
  bubbleWrapper: {
    marginBottom: 16,
    maxWidth: '80%',
  },
  myWrapper: {
    alignSelf: 'flex-end',
    alignItems: 'flex-end',
  },
  theirWrapper: {
    alignSelf: 'flex-start',
    alignItems: 'flex-start',
  },
  nameTag: {
    fontSize: 11,
    fontWeight: '700',
    marginBottom: 3,
    letterSpacing: 0.3,
  },
  bubble: {
    borderRadius: 18,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderWidth: 1,
  },
  myBubble: {
    borderBottomRightRadius: 4,
  },
  theirBubble: {
    backgroundColor: colors.surfaceElevated,
    borderColor: colors.border,
    borderBottomLeftRadius: 4,
  },
  bubbleText: {
    fontSize: 14,
    color: colors.textSecondary,
    lineHeight: 20,
  },
  timeStamp: {
    fontSize: 10,
    color: colors.textMuted,
    marginTop: 4,
  },
  myTime: {
    textAlign: 'right',
  },
  theirTime: {
    textAlign: 'left',
  },
  composeArea: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    gap: 10,
  },
  composeInput: {
    flex: 1,
    height: 42,
    borderRadius: 21,
    borderWidth: 1,
    paddingHorizontal: 16,
    justifyContent: 'center',
    backgroundColor: colors.surface,
  },
  composePlaceholder: {
    color: colors.textMuted,
    fontSize: 14,
  },
  sendBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sendIcon: {
    color: '#000',
    fontSize: 18,
    fontWeight: '700',
  },
});
