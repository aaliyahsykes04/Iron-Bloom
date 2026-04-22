import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';

const colors = {
  primary: '#2D4A3E',
  background: '#FAF8F4',
  card: '#FFFFFF',
  text: '#1A1A1A',
  subtext: '#7A8C86',
  border: '#EDE8E0',
};

export default function WorkoutDetailScreen({ route, navigation }) {
  const { workout } = route.params;

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 50 }}>

      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{workout.title}</Text>
        <Text style={styles.headerMeta}>{workout.duration} · {workout.level}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionLabel}>ABOUT</Text>
        <View style={styles.card}>
          <Text style={styles.bodyText}>{workout.description}</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionLabel}>MOVEMENT TIPS</Text>
        <View style={styles.tipCard}>
          <Text style={styles.tipIcon}>💡</Text>
          <Text style={styles.bodyText}>{workout.tips}</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionLabel}>EXERCISES</Text>
        {workout.exercises.map((ex, index) => (
          <View key={index} style={styles.exerciseRow}>
            <View style={styles.exerciseNum}>
              <Text style={styles.exerciseNumText}>{index + 1}</Text>
            </View>
            <Text style={styles.exerciseName}>{ex}</Text>
          </View>
        ))}
      </View>

      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.startBtn}>
          <Text style={styles.startBtnText}>Begin Workout ▶</Text>
        </TouchableOpacity>
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: {
    backgroundColor: colors.primary,
    padding: 28,
    paddingTop: 64,
    paddingBottom: 36,
  },
  backBtn: { marginBottom: 20 },
  backText: { color: '#A8C4B4', fontSize: 14, fontWeight: '500' },
  headerTitle: { fontSize: 26, fontWeight: '700', color: '#FFFFFF' },
  headerMeta: { fontSize: 13, color: '#A8C4B4', marginTop: 8 },
  section: { paddingHorizontal: 20, paddingTop: 24 },
  sectionLabel: {
    fontSize: 11, fontWeight: '700',
    color: colors.subtext, letterSpacing: 2, marginBottom: 12,
  },
  card: {
    backgroundColor: colors.card, borderRadius: 16, padding: 20,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05, shadowRadius: 10, elevation: 2,
  },
  tipCard: {
    backgroundColor: '#EAF2EE', borderRadius: 16, padding: 20,
    flexDirection: 'row', alignItems: 'flex-start',
  },
  tipIcon: { fontSize: 18, marginRight: 12, marginTop: 2 },
  bodyText: { fontSize: 14, color: colors.text, lineHeight: 22, opacity: 0.8, flex: 1 },
  exerciseRow: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: colors.card, borderRadius: 12,
    padding: 16, marginBottom: 8,
  },
  exerciseNum: {
    width: 30, height: 30, borderRadius: 15,
    backgroundColor: colors.primary,
    justifyContent: 'center', alignItems: 'center', marginRight: 14,
  },
  exerciseNumText: { color: '#FFFFFF', fontSize: 13, fontWeight: '700' },
  exerciseName: { fontSize: 15, color: colors.text, fontWeight: '500' },
  buttonContainer: { paddingHorizontal: 20, paddingTop: 28 },
  startBtn: {
    backgroundColor: colors.primary, borderRadius: 16,
    paddingVertical: 18, alignItems: 'center',
  },
  startBtnText: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
});