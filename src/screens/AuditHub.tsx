import React, { useMemo } from 'react';
import { StyleSheet, View, Text, TextInput, ScrollView, TouchableOpacity } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { Theme } from '../theme';
import { CustomHeader } from '../components/CustomHeader';
import { GlassCard } from '../components/GlassCard';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const AUDITS = [
  {
    id: '1',
    sector: 'Sector B-12',
    title: 'Refinery Plant 4 - Pressure Unit',
    status: 'synced',
    progress: 0.65,
    startDate: 'OCT 12, 2023',
    endDate: 'OCT 15, 2023',
    assignees: ['JD', '+2'],
    color: Theme.colors.primary,
  },
  {
    id: '2',
    sector: 'Offshore Rig',
    title: 'Platform Delta - Safety Valve',
    status: 'pending',
    progress: 0.2,
    startDate: 'OCT 14, 2023',
    endDate: 'OCT 18, 2023',
    assignees: ['MR'],
    color: '#fb923c',
  },
  {
    id: '3',
    sector: 'Logistics Hub',
    title: 'Warehouse 7 - Fire Systems',
    status: 'synced',
    progress: 0.95,
    startDate: 'OCT 10, 2023',
    endDate: 'OCT 12, 2023',
    assignees: ['SM'],
    color: Theme.colors.primary,
  },
];

const FilterChip = ({ label, icon, active, color }: any) => (
  <TouchableOpacity style={[
    styles.chip,
    active ? { backgroundColor: Theme.colors.primary } : styles.glassChip
  ]}>
    <Text style={[styles.chipText, active ? { color: Theme.colors.backgroundDark } : { color: Theme.colors.textSecondary }]}>
      {label}
    </Text>
    {icon && <Icon name={icon} size={14} color={active ? Theme.colors.backgroundDark : color || Theme.colors.textSecondary} />}
  </TouchableOpacity>
);

const AuditCard = React.memo(({ item }: { item: typeof AUDITS[0] }) => (
  <GlassCard style={styles.auditCard}>
    <View style={[styles.accentBar, { backgroundColor: item.color }]} />
    <View style={styles.auditHeader}>
      <View>
        <Text style={[styles.sectorText, { color: item.color + 'CC' }]}>{item.sector.toUpperCase()}</Text>
        <Text style={styles.auditTitle}>{item.title}</Text>
      </View>
      <View style={styles.statusInfo}>
        <Icon name={item.status === 'synced' ? 'cloud-check' : 'sync'} size={24} color={item.color} />
        <Text style={[styles.statusText, { color: item.color + '99' }]}>{item.status.toUpperCase()}</Text>
      </View>
    </View>

    <View style={styles.timelineContainer}>
      <View style={styles.timelineDates}>
        <Text style={styles.dateText}>{item.startDate}</Text>
        <Text style={styles.dateText}>{item.endDate}</Text>
      </View>
      <View style={styles.progressBarBg}>
        <View style={[styles.progressBarFill, { width: `${item.progress * 100}%`, backgroundColor: item.color }]} />
      </View>
    </View>

    <View style={styles.auditFooter}>
      <View style={styles.assigneesRow}>
        {item.assignees.map((a, idx) => (
          <View key={idx} style={[
            styles.assigneeCircle,
            { marginLeft: idx > 0 ? -8 : 0, backgroundColor: a.startsWith('+') ? item.color : '#1e293b' }
          ]}>
            <Text style={[styles.assigneeText, a.startsWith('+') && { color: Theme.colors.backgroundDark }]}>{a}</Text>
          </View>
        ))}
      </View>
      <TouchableOpacity style={[
        styles.actionButton,
        item.status === 'pending' ? { backgroundColor: item.color } : { backgroundColor: Theme.colors.primary + '1A' }
      ]}>
        <Text style={[
          styles.actionButtonText,
          { color: item.status === 'pending' ? Theme.colors.backgroundDark : Theme.colors.primary }
        ]}>
          {item.status === 'pending' ? 'SYNC NOW' : 'VIEW DETAILS'}
        </Text>
      </TouchableOpacity>
    </View>
  </GlassCard>
));

export const AuditHub = () => {
  const renderHeader = useMemo(() => (
    <View style={styles.headerContainer}>
      <View style={styles.searchRow}>
        <View style={styles.searchContainer}>
          <Icon name="magnify" size={24} color={Theme.colors.textMuted} style={styles.searchIcon} />
          <TextInput
            placeholder="Search inspections..."
            placeholderTextColor={Theme.colors.textMuted}
            style={styles.searchInput}
          />
        </View>
        <TouchableOpacity style={styles.filterButton}>
          <Icon name="tune" size={24} color={Theme.colors.primary} />
        </TouchableOpacity>
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chipsRow}>
        <FilterChip label="All Audits" icon="chevron-down" active />
        <FilterChip label="Pending Sync" icon="sync-alert" color="#fb923c" />
        <FilterChip label="High Priority" icon="alert-circle" color="#f87171" />
      </ScrollView>

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Active Inspections</Text>
        <View style={styles.activeBadge}>
          <Text style={styles.activeBadgeText}>3 ACTIVE</Text>
        </View>
      </View>
    </View>
  ), []);

  return (
    <View style={styles.container}>
      <CustomHeader title="Audit Hub" leftIcon="chart-bar" />

      <FlashList
        data={AUDITS}
        renderItem={({ item }) => <AuditCard item={item} />}
        keyExtractor={item => item.id}
        estimatedItemSize={200}
        ListHeaderComponent={renderHeader}
        contentContainerStyle={styles.listContent}
      />

      <TouchableOpacity style={styles.floatingFab} activeOpacity={0.8}>
        <Icon name="plus" size={32} color={Theme.colors.backgroundDark} />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Theme.colors.backgroundDark,
  },
  listContent: {
    paddingHorizontal: Theme.spacing.md,
    paddingBottom: 100,
  },
  headerContainer: {
    paddingTop: Theme.spacing.md,
  },
  searchRow: {
    flexDirection: 'row',
    gap: Theme.spacing.sm,
    marginBottom: Theme.spacing.lg,
  },
  searchContainer: {
    flex: 1,
    position: 'relative',
    justifyContent: 'center',
  },
  searchIcon: {
    position: 'absolute',
    left: Theme.spacing.md,
    zIndex: 1,
  },
  searchInput: {
    backgroundColor: Theme.colors.glass,
    borderRadius: Theme.borderRadius.md,
    paddingVertical: 14,
    paddingLeft: 48,
    paddingRight: Theme.spacing.md,
    color: Theme.colors.white,
    fontSize: 16,
    borderWidth: 1,
    borderColor: Theme.colors.glassBorder,
  },
  filterButton: {
    width: 56,
    height: 56,
    borderRadius: Theme.borderRadius.md,
    backgroundColor: Theme.colors.glass,
    borderWidth: 1,
    borderColor: Theme.colors.glassBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chipsRow: {
    gap: Theme.spacing.sm,
    paddingBottom: Theme.spacing.lg,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Theme.spacing.xs,
    paddingHorizontal: Theme.spacing.md,
    height: 40,
    borderRadius: 20,
  },
  glassChip: {
    backgroundColor: Theme.colors.glass,
    borderWidth: 1,
    borderColor: Theme.colors.glassBorder,
  },
  chipText: {
    fontSize: 14,
    fontWeight: '600',
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Theme.spacing.md,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#e2e8f0',
  },
  activeBadge: {
    backgroundColor: Theme.colors.primary + '1A',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  activeBadgeText: {
    fontSize: 10,
    fontWeight: '700',
    color: Theme.colors.primary,
    letterSpacing: 1,
  },
  auditCard: {
    padding: Theme.spacing.lg,
    marginBottom: Theme.spacing.md,
    position: 'relative',
  },
  accentBar: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 4,
  },
  auditHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Theme.spacing.md,
  },
  sectorText: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 2,
  },
  auditTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Theme.colors.white,
    marginTop: 4,
  },
  statusInfo: {
    alignItems: 'flex-end',
  },
  statusText: {
    fontSize: 10,
    fontWeight: '700',
    marginTop: 4,
  },
  timelineContainer: {
    marginVertical: Theme.spacing.md,
  },
  timelineDates: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  dateText: {
    fontSize: 11,
    color: Theme.colors.textSecondary,
    fontWeight: '500',
  },
  progressBarBg: {
    height: 2,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 1,
  },
  progressBarFill: {
    height: '100%',
    borderRadius: 1,
  },
  auditFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: Theme.spacing.sm,
  },
  assigneesRow: {
    flexDirection: 'row',
  },
  assigneeCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: Theme.colors.backgroundDark,
    alignItems: 'center',
    justifyContent: 'center',
  },
  assigneeText: {
    fontSize: 10,
    fontWeight: '700',
    color: Theme.colors.white,
  },
  actionButton: {
    paddingHorizontal: Theme.spacing.md,
    paddingVertical: 10,
    borderRadius: 20,
  },
  actionButtonText: {
    fontSize: 12,
    fontWeight: '700',
  },
  floatingFab: {
    position: 'absolute',
    bottom: 32,
    right: Theme.spacing.lg,
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: Theme.colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: Theme.colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 8,
    zIndex: 50,
  },
});
