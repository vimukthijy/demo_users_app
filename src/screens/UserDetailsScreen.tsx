import React from 'react';

import { SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';

import { NativeStackScreenProps } from '@react-navigation/native-stack';

import { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'UserDetails'>;

const UserDetailsScreen = ({ route }: Props) => {
  const { user } = route.params;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.profile}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {user.name.charAt(0).toUpperCase()}
            </Text>
          </View>

          <Text style={styles.name}>{user.name}</Text>

          <Text style={styles.username}>@{user.username}</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Personal Information</Text>

          <DetailItem label="Email" value={user.email} />

          <DetailItem label="Phone" value={user.phone} />

          <DetailItem label="Website" value={user.website} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

interface DetailItemProps {
  label: string;
  value: string | null | undefined;
}

const DetailItem = ({ label, value }: DetailItemProps) => {
  return (
    <View style={styles.detailItem}>
      <Text style={styles.label}>{label}</Text>

      <Text style={styles.value}>{value || 'Not available'}</Text>
    </View>
  );
};

export default UserDetailsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F6FA',
  },
  content: {
    padding: 16,
  },
  profile: {
    alignItems: 'center',
    paddingVertical: 30,
  },
  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: '#E8EFFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  avatarText: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#3157B7',
  },
  name: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#222222',
  },
  username: {
    fontSize: 15,
    color: '#777777',
    marginTop: 5,
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#222222',
  },
  detailItem: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#EEEEEE',
  },
  label: {
    fontSize: 13,
    color: '#888888',
    marginBottom: 5,
  },
  value: {
    fontSize: 15,
    color: '#222222',
  },
});
