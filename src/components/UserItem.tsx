import React, { memo } from 'react';

import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { User } from '../types/user';

interface UserItemProps {
  user: User;
  onPress: (user: User) => void;
}

const UserItem = ({ user, onPress }: UserItemProps) => {
  return (
    <TouchableOpacity
      style={styles.container}
      onPress={() => onPress(user)}
      activeOpacity={0.7}
    >
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>
          {user.name.charAt(0).toUpperCase()}
        </Text>
      </View>

      <View style={styles.userInfo}>
        <Text style={styles.name}>{user.name}</Text>

        <Text style={styles.username}>@{user.username}</Text>

        <Text style={styles.email}>{user.email}</Text>
      </View>

      <Text style={styles.arrow}>›</Text>
    </TouchableOpacity>
  );
};

export default memo(UserItem);

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#EEEEEE',
  },
  avatar: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: '#E8EFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#3157B7',
  },
  userInfo: {
    flex: 1,
    marginLeft: 12,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    color: '#222222',
  },
  username: {
    fontSize: 13,
    color: '#555555',
    marginTop: 3,
  },
  email: {
    fontSize: 13,
    color: '#888888',
    marginTop: 3,
  },
  arrow: {
    fontSize: 26,
    color: '#999999',
  },
});
