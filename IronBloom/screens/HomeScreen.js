import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, TextInput } from 'react-native';
import { WORKOUT_CATEGORIES } from '../data/mockData';

const colors = {
  primary: '#2D4A3E',
  background: '#FAF8F4',
  card: '#FFFFFF',
  text: '#1A1A1A',
  subtext: '#7A8C86',
  border: '#EDE8E0',
};

export default function HomeScreen({ navigation, myPlan, setMyPlan, planName, setPlanName }) {

  // Tracks if the plan name is being edited
  const [editingName, setEditingName] = useState(false);

  // Removes an exercise from the plan
  const removeFromPlan = (id) => {
    setMyPlan(myPlan.filter((ex) => ex.id !== id));
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 40 }}>

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.appName}>IRON BLOOM</Text>
        <Text style={styles.greeting}>Welcome Ladies 🌸</Text>
        <Text style={styles.subtitle}>Are you ready to blossom?</Text>
      </View>

      {/* My Plan section */}
      <View style={styles.section}>

        {/* Plan name — tap to edit */}
        <View style={styles.planNameRow}>
          {editingName ? (
            // Text input shows when editing
            <TextInput
              style={styles.planNameInput}
              value={planName}
              onChangeText={setPlanName}
              onBlur={() => setEditingName(false)} // Saves when user taps away
              autoFocus
            />
          ) : (
            // Tapping the name lets you edit it
            <TouchableOpacity onPress={() => setEditingName(true)}>
              <Text style={styles.planName}>{planName} ✏️</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Empty state — shown when no exercises added yet */}
        {myPlan.length === 0 ? (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyIcon}>💪</Text>
            <Text style={styles.emptyTitle}>Your plan is empty</Text>
            <Text style={styles.emptyText}>
              Go to the Workouts tab and tap + to add exercises to your plan
            </Text>
            <TouchableOpacity
              style={styles.emptyBtn}
              onPress={() => navigation.navigate('Workouts')}
            >
              <Text style={styles.emptyBtnText}>Browse Workouts</Text>
            </TouchableOpacity>
          </View>
        ) : (
          // Plan exercises list
          <View>
            <Text style={styles.planCount}>{myPlan.length} exercises added</Text>
            {myPlan.map((ex) => (
              <View key={ex.id} style={styles.planCard}>
                <View style={styles.planCardLeft}>
                  <View style={styles.dot} />
                  <View>
                    <Text style={styles.planExName}>{ex.name}</Text>
                    <Text style={styles.planExMeta}>{ex.sets} sets × {ex.reps} reps</Text>
                  </View>
                </View>
                {/* Remove button */}
                <TouchableOpacity
                  style={styles.removeBtn}
                  onPress={() => removeFromPlan(ex.id)}
                >
                  <Text style={styles.removeBtnText}>−</Text>
                </TouchableOpacity>
              </View>
            ))}

            {/* Add more button */}
            <TouchableOpacity
              style={styles.addMoreBtn}
              onPress={() => navigation.navigate('Workouts')}
            >
              <Text style={styles.addMoreBtnText}>+ Add More Exercises</Text>
            </TouchableOpacity>
          </View>
        )}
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

  section: {
    paddingHorizontal: 20,
    paddingTop: 28,
  },

  // Plan name row
  planNameRow: {
    marginBottom: 16,
  },
  planName: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.text,
    letterSpacing: 0.2,
  },
  planNameInput: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.text,
    borderBottomWidth: 2,
    borderBottomColor: colors.primary,
    paddingBottom: 4,
  },
  planCount: {
    fontSize: 12,
    color: colors.subtext,
    marginBottom: 12,
    letterSpacing: 0.3,
  },

  // Empty state
  emptyCard: {
    backgroundColor: colors.card,
    borderRadius: 20,
    padding: 32,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  emptyIcon: { fontSize: 40, marginBottom: 14 },
  emptyTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 13,
    color: colors.subtext,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 20,
  },
  emptyBtn: {
    backgroundColor: colors.primary,
    borderRadius: 12,
    paddingHorizontal: 24,
    paddingVertical: 12,
  },
  emptyBtnText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 14,
  },

  // Plan exercise cards
  planCard: {
    backgroundColor: colors.card,
    borderRadius: 14,
    padding: 16,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  planCardLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.primary,
    marginRight: 12,
    opacity: 0.7,
  },
  planExName: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
  },
  planExMeta: {
    fontSize: 12,
    color: colors.subtext,
    marginTop: 2,
  },
  removeBtn: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#FDECEA',
    justifyContent: 'center',
    alignItems: 'center',
  },
  removeBtnText: {
    color: '#C0392B',
    fontSize: 20,
    fontWeight: '700',
    lineHeight: 22,
  },

  // Add more button
  addMoreBtn: {
    borderWidth: 1.5,
    borderColor: colors.primary,
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 6,
  },
  addMoreBtnText: {
    color: colors.primary,
    fontWeight: '700',
    fontSize: 14,
  },
});