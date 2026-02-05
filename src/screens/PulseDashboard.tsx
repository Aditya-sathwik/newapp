import React, { useMemo } from 'react';
import { StyleSheet, View, Text, ScrollView, ImageBackground, TouchableOpacity } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { Theme } from '../theme';
import { CustomHeader } from '../components/CustomHeader';
import { GlassCard } from '../components/GlassCard';
import { Button } from '../components/Button';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const METRICS = [
  { id: '1', label: 'Pending', value: '93', color: Theme.colors.primary, icon: 'clock-outline' },
  { id: '2', label: 'Completed', value: '12', color: '#60a5fa', icon: 'check-circle' },
  { id: '3', label: 'Flagged', value: '5', color: '#fbbf24', icon: 'flag' },
];

const ASSIGNMENTS = [
  {
    id: '1',
    title: 'Petrochemical Plant A',
    subtitle: 'Quarterly Safety Audit',
    priority: 'High Priority',
    priorityColor: Theme.colors.primary,
    deadline: 'Oct 24, 2023',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCFRA3oyIJuEoW_MCkUFFEqlS5rs1E6VjkM1tPT0FH2Yljp87suGuaeEIUmdQoP5STQk5hIQSWaTUA8Qn4JlPgGLDK4WjktfNLWZ9wVJmLGzap9S47EC-QQ2lHRTQCaITVUT90lIJY3fmkf9vo2RFIAFmgg_NZE2s6H7C32gpLn4dwWHqrenTrOE3Y-8lZXj4n8oYQayn9S6qEfoPHApQSOlNiEAa70sKZpuRCkpDVJBmPsS9wm7aA8-TdNTh22H6TnvjMmSufRZFVo',
    assignees: ['JD', 'MS'],
  },
  {
    id: '2',
    title: 'Solar Array Grid Delta',
    subtitle: 'Panel Integrity Check',
    priority: 'Routine',
    priorityColor: '#60a5fa',
    deadline: 'Oct 26, 2023',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDuyrvIqmlcNaTXJYWqWIgXx_2ft9G6nm-4dPjH7J0cVOe9uW3_j7r0n2WsTz6EW0ZxuWbL3ou-Jx4i4KscdBmuWoZ1V_dGmAYyfahC7zkXUlIrWjyl7d6wjZ8rGZ4ulRh4b7BXd6-d7mzKgqEji1117m2Gw-lS5dcOXcY8Pk2u_W40UEqE3VqcKKYYoIk_ps2hs93N0u8vG0f0lStUy6nUaEla9JKMoul_kUZxnXcxtZFHEAiggN7RJMqNMwFSS3c7Bc_xh9bFqsT6',
    assignees: ['AL'],
  },
];

const AssignmentCard = React.memo(({ item }: { item: typeof ASSIGNMENTS[0] }) => (
  <GlassCard style={styles.assignmentCard}>
    <ImageBackground source={{ uri: item.image }} style={styles.cardImage}>
      <View style={styles.imageOverlay}>
        <View style={[styles.priorityBadge, { backgroundColor: item.priorityColor + '33' }]}>
          <Text style={[styles.priorityText, { color: item.priorityColor }]}>{item.priority.toUpperCase()}</Text>
        </View>
      </View>
    </ImageBackground>
    <View style={styles.cardContent}>
      <View style={styles.cardHeader}>
        <View>
          <Text style={styles.cardTitle}>{item.title}</Text>
          <Text style={styles.cardSubtitle}>{item.subtitle}</Text>
        </View>
        <View style={styles.deadlineContent}>
          <Text style={styles.deadlineLabel}>DEADLINE</Text>
          <Text style={styles.deadlineValue}>{item.deadline}</Text>
        </View>
      </View>

      <View style={styles.cardFooter}>
        <View style={styles.assignees}>
          {item.assignees.map((initials, idx) => (
            <View key={idx} style={[styles.assigneeCircle, { marginLeft: idx > 0 ? -10 : 0 }]}>
              <Text style={styles.assigneeText}>{initials}</Text>
            </View>
          ))}
        </View>
        <Button
          title="View Map"
          icon="map"
          onPress={() => {}}
          size="sm"
        />
      </View>
    </View>
  </GlassCard>
));

export const PulseDashboard = () => {
  const renderHeader = useMemo(() => (
    <View>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>OPERATIONAL METRICS</Text>
      </View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.metricsContainer}
      >
        {METRICS.map(metric => (
          <GlassCard key={metric.id} style={[styles.metricCard, { borderLeftWidth: 4, borderLeftColor: metric.color }]}>
            <Text style={styles.metricValue}>{metric.value}</Text>
            <Text style={[styles.metricLabel, { color: metric.color }]}>{metric.label}</Text>
            <Icon name={metric.icon} size={24} color={metric.color + '4D'} style={styles.metricIcon} />
          </GlassCard>
        ))}
      </ScrollView>

      <View style={styles.feedHeader}>
        <Text style={styles.feedTitle}>Recent Assignments</Text>
        <TouchableOpacity>
          <Text style={styles.viewAllText}>View All</Text>
        </TouchableOpacity>
      </View>
    </View>
  ), []);

  return (
    <View style={styles.container}>
      <CustomHeader
        title="Welcome back, User"
        subtitle="System Online • 08:42 AM"
      />
      <FlashList
        data={ASSIGNMENTS}
        renderItem={({ item }) => <AssignmentCard item={item} />}
        keyExtractor={item => item.id}
        estimatedItemSize={350}
        ListHeaderComponent={renderHeader}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Theme.colors.backgroundDark,
  },
  listContent: {
    paddingBottom: 100, // For navbar
  },
  sectionHeader: {
    paddingHorizontal: Theme.spacing.md,
    marginTop: Theme.spacing.md,
    marginBottom: Theme.spacing.sm,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: Theme.colors.textMuted,
    letterSpacing: 2,
  },
  metricsContainer: {
    paddingHorizontal: Theme.spacing.md,
    gap: Theme.spacing.md,
    paddingBottom: Theme.spacing.md,
  },
  metricCard: {
    width: 140,
    padding: Theme.spacing.md,
    position: 'relative',
  },
  metricValue: {
    fontSize: 32,
    fontWeight: '700',
    color: Theme.colors.white,
  },
  metricLabel: {
    fontSize: 12,
    fontWeight: '600',
  },
  metricIcon: {
    position: 'absolute',
    bottom: Theme.spacing.sm,
    right: Theme.spacing.sm,
  },
  feedHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Theme.spacing.md,
    paddingTop: Theme.spacing.lg,
    paddingBottom: Theme.spacing.sm,
  },
  feedTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: Theme.colors.white,
  },
  viewAllText: {
    color: Theme.colors.primary,
    fontSize: 14,
    fontWeight: '600',
  },
  assignmentCard: {
    marginHorizontal: Theme.spacing.md,
    marginBottom: Theme.spacing.md,
  },
  cardImage: {
    height: 180,
    width: '100%',
  },
  imageOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'flex-end',
    padding: Theme.spacing.md,
  },
  priorityBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: Theme.spacing.sm,
    paddingVertical: 4,
    borderRadius: Theme.borderRadius.full,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  priorityText: {
    fontSize: 10,
    fontWeight: '700',
  },
  cardContent: {
    padding: Theme.spacing.md,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Theme.spacing.md,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Theme.colors.white,
  },
  cardSubtitle: {
    fontSize: 14,
    color: Theme.colors.textSecondary,
  },
  deadlineContent: {
    alignItems: 'flex-end',
  },
  deadlineLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: Theme.colors.textMuted,
  },
  deadlineValue: {
    fontSize: 14,
    color: Theme.colors.white,
    fontWeight: '500',
  },
  cardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.05)',
    paddingTop: Theme.spacing.md,
  },
  assignees: {
    flexDirection: 'row',
  },
  assigneeCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#1e293b',
    borderWidth: 2,
    borderColor: Theme.colors.backgroundDark,
    alignItems: 'center',
    justifyContent: 'center',
  },
  assigneeText: {
    fontSize: 10,
    color: Theme.colors.white,
    fontWeight: '700',
  },
});
