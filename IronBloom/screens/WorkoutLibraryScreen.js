import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { WORKOUT_CATEGORIES } from '../data/mockData';

const COLORS = {
  primary: '#2D4A3E',
  background: '#FAF8F4',
  card: '#FFFFFF',
  text: '#1A1A1A',
  subtext: '#7A8C86',
  border: '#EDE8E0',
};

export default function WorkoutLibraryScreen({ navigation, myPlan, setMyPlan }) {
  // Tracks which level we are on and what data to show
  const [view, setView] = useState({ level: 'categories', data: null });

  // Helper to find the parent category of a group
  const findParentCategory = (groupId) =>
    WORKOUT_CATEGORIES.find((c) => c.groups.some((g) => g.id === groupId));

  return (
    <View style={styles.container}>

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.appName}>IRON BLOOM</Text>
        <Text style={styles.headerTitle}>
          {view.level === 'categories' && 'Movement Library'}
          {view.level === 'groups' && view.data?.title}
          {view.level === 'exercises' && view.data?.name}
        </Text>
        <Text style={styles.headerSub}>
          {view.level === 'categories' && 'Select a muscle group'}
          {view.level === 'groups' && 'Select a group'}
          {view.level === 'exercises' && 'Select an exercise'}
        </Text>
      </View>

      {/* Back button — shows on groups and exercises levels */}
      {view.level !== 'categories' && (
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => {
            if (view.level === 'groups') {
              setView({ level: 'categories', data: null });
            } else if (view.level === 'exercises') {
              setView({ level: 'groups', data: findParentCategory(view.data.id) });
            }
          }}
        >
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>
      )}

      <ScrollView contentContainerStyle={{ paddingBottom: 30 }}>

        {/* LEVEL 1 — Category cards (Arms, Legs, Core, Back, Chest) */}
        {view.level === 'categories' && (
          <View style={styles.grid}>
            {WORKOUT_CATEGORIES.map((cat) => (
              <TouchableOpacity
                key={cat.id}
                style={styles.categoryCard}
                onPress={() => setView({ level: 'groups', data: cat })}
              >
                <Text style={styles.categoryTitle}>{cat.title}</Text>
                <Text style={styles.categoryCount}>
                  {cat.groups.length} {cat.groups.length === 1 ? 'group' : 'groups'}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {/* LEVEL 2 — Group cards (Biceps, Triceps, Shoulders etc.) */}
        {view.level === 'groups' && (
          <View style={styles.grid}>
            {view.data.groups.map((group) => (
              <TouchableOpacity
                key={group.id}
                style={styles.categoryCard}
                onPress={() => setView({ level: 'exercises', data: group })}
              >
                <Text style={styles.categoryTitle}>{group.name}</Text>
                <Text style={styles.categoryCount}>
                  {group.exercises.length} exercises
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {/* LEVEL 3 — Exercise rows with + button */}
        {view.level === 'exercises' && (
          <View style={styles.list}>
            {view.data.exercises.map((ex) => (
              <View key={ex.id} style={styles.exerciseRow}>
                <View>
                  <Text style={styles.exerciseName}>{ex.name}</Text>
                  <Text style={styles.exerciseMeta}>{ex.sets} sets × {ex.reps} reps</Text>
                </View>
                {/* + button to add to plan */}
                  <TouchableOpacity
                    style={[styles.addBtn, myPlan.some((e) => e.id === ex.id) && styles.addBtnAdded]}
                    onPress={() => {
                      // Only add if not already in the plan
                      if (!myPlan.some((e) => e.id === ex.id)) {
                        setMyPlan([...myPlan, ex]);
                      }
                    }}
                  >
                    <Text style={styles.addBtnText}>
                      {myPlan.some((e) => e.id === ex.id) ? '✓' : '+'}
                    </Text>
                  </TouchableOpacity>
              </View>
            ))}
          </View>
        )}

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  // Header
  header: {
    backgroundColor: COLORS.primary,
    padding: 32,
    paddingTop: 64,
    paddingBottom: 36,
  },
  appName: {
    fontSize: 11,
    fontWeight: '700',
    color: '#7FB89A',
    letterSpacing: 4,
    marginBottom: 18,
  },
  headerTitle: {
    fontSize: 26,
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: 0.3,
  },
  headerSub: {
    fontSize: 13,
    color: '#A8C4B4',
    marginTop: 6,
  },

  // Back button
  backBtn: {
    paddingHorizontal: 20,
    paddingVertical: 14,
  },
  backText: {
    fontSize: 14,
    color: COLORS.primary,
    fontWeight: '600',
  },

  // Category and group grid
  grid: {
    flexDirection: 'row',       // Lays cards out in a row
    flexWrap: 'wrap',           // Wraps to next line when full
    paddingHorizontal: 16,
    paddingTop: 8,
    gap: 12,
  },
  categoryCard: {
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: 24,
    width: '47%',               // Two cards per row
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 3,
  },
  categoryTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 6,
  },
  categoryCount: {
    fontSize: 12,
    color: COLORS.subtext,
  },

  // Exercise list
  list: {
    paddingHorizontal: 20,
    paddingTop: 8,
  },
  exerciseRow: {
    backgroundColor: COLORS.card,
    borderRadius: 14,
    padding: 18,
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
  exerciseName: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.text,
  },
  exerciseMeta: {
    fontSize: 12,
    color: COLORS.subtext,
    marginTop: 3,
  },

  // Add to plan button
  addBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,           // Circle
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addBtnText: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '700',
    lineHeight: 22,
  },
  addBtnAdded: {
  backgroundColor: '#7FB89A', // Lighter green when already added
  },
});

