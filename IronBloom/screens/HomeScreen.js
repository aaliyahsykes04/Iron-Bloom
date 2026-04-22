import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { WORKOUT_CATEGORIES } from '../data/mockData';

const colors = {
  primary: '#2D4A3E',
  background: '#FAF8F4',
  card: '#FFFFFF',
  text: '#1A1A1A',
  subtext: '#7A8C86',
  border: '#EDE8E0',
};

export default function HomeScreen({ navigation }) {
  const featuredCategory = WORKOUT_CATEGORIES[0];

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 30 }}>

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.appName}>IRON BLOOM</Text>
        <Text style={styles.greeting}>Welcome Ladies 🌸</Text>
        <Text style={styles.subtitle}>Are you ready to blossom?</Text>
      </View>

      {/* Featured Category */}
      <View style={styles.section}>
        <Text style={styles.sectionLabel}>FEATURED</Text>
        <TouchableOpacity
          style={styles.featuredCard}
          onPress={() => navigation.navigate('Workouts')}
        >
          <Text style={styles.featuredTitle}>{featuredCategory.title}</Text>
          <Text style={styles.featuredMeta}>
            {featuredCategory.groups.length} muscle groups
          </Text>
          <View style={styles.featuredFooter}>
            <Text style={styles.startBtn}>Explore</Text>
            <Text style={styles.arrow}>→</Text>
          </View>
        </TouchableOpacity>
      </View>

      {/* All Categories */}
      <View style={styles.section}>
        <Text style={styles.sectionLabel}>CATEGORIES</Text>
        {WORKOUT_CATEGORIES.map((cat) => (
          <TouchableOpacity
            key={cat.id}
            style={styles.listCard}
            onPress={() => navigation.navigate('Workouts')}
          >
            <View>
              <Text style={styles.listTitle}>{cat.title}</Text>
              <Text style={styles.listMeta}>{cat.groups.length} groups</Text>
            </View>
            <Text style={styles.listArrow}>›</Text>
          </TouchableOpacity>
        ))}
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: {
    backgroundColor: colors.primary,
    padding: 32,
    paddingTop: 64,
    paddingBottom: 36,
    alignItems: 'center',
  },
  appName: {
    fontSize: 11,
    fontWeight: '700',
    color: '#7FB89A',
    letterSpacing: 4,
    marginBottom: 20,
    alignSelf: 'flex-start',
  },
  greeting: {
    fontSize: 28,
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: 0.3,
  },
  subtitle: {
    fontSize: 14,
    color: '#A8C4B4',
    marginTop: 6,
  },
  section: { paddingHorizontal: 20, paddingTop: 28 },
  sectionLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.subtext,
    letterSpacing: 2,
    marginBottom: 14,
  },
  featuredCard: {
    backgroundColor: colors.card,
    borderRadius: 20,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 4,
  },
  featuredTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.text,
  },
  featuredMeta: {
    fontSize: 13,
    color: colors.subtext,
    marginTop: 6,
  },
  featuredFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 20,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  startBtn: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.primary,
  },
  arrow: {
    fontSize: 16,
    color: colors.primary,
    marginLeft: 8,
  },
  listCard: {
    backgroundColor: colors.card,
    borderRadius: 14,
    padding: 18,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  listTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.text,
  },
  listMeta: {
    fontSize: 12,
    color: colors.subtext,
    marginTop: 3,
  },
  listArrow: {
    fontSize: 20,
    color: colors.subtext,
  },
});