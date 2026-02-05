import React, { useMemo } from 'react';
import { StyleSheet, View, Text, TextInput, TouchableOpacity } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { Theme } from '../theme';
import { CustomHeader } from '../components/CustomHeader';
import { GlassCard } from '../components/GlassCard';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const LOGS = [
  { id: '01', location: 'North Turbine - Sector 7', auditId: 'AUD-9920-X', time: '2h ago', status: 'completed' },
  { id: '02', location: 'Offshore Rig Delta', auditId: 'AUD-9921-X', time: '4h ago', status: 'pending' },
  { id: '03', location: 'Pipeline Station 4', auditId: 'AUD-9922-X', time: 'Yesterday', status: 'completed' },
  { id: '04', location: 'Solar Array Alpha-2', auditId: 'AUD-9923-X', time: 'Oct 24, 2023', status: 'completed' },
  { id: '05', location: 'Main Grid Junction', auditId: 'AUD-9924-X', time: 'Oct 23, 2023', status: 'pending', opacity: 0.8 },
  { id: '06', location: 'Chemical Storage B-12', auditId: 'AUD-9925-X', time: 'Oct 22, 2023', status: 'completed', opacity: 0.8 },
];

const LedgerItem = React.memo(({ item }: { item: typeof LOGS[0] }) => (
  <GlassCard style={[styles.ledgerItem, item.opacity ? { opacity: item.opacity } : {}]}>
    <View style={styles.ledgerLeft}>
      <Text style={styles.ledgerNumber}>{item.id}</Text>
      <View>
        <Text style={styles.ledgerLocation}>{item.location}</Text>
        <Text style={styles.ledgerMeta}>ID: {item.auditId} • {item.time}</Text>
      </View>
    </View>
    <View style={[
      styles.statusBadge,
      { backgroundColor: item.status === 'completed' ? Theme.colors.primary + '33' : Theme.colors.warning + '33' }
    ]}>
      <Icon
        name={item.status === 'completed' ? 'check' : 'clock-outline'}
        size={18}
        color={item.status === 'completed' ? Theme.colors.primary : Theme.colors.warning}
      />
    </View>
  </GlassCard>
));

export const SubmissionLogs = ({ navigation }: any) => {
  const renderHeader = useMemo(() => (
    <View style={styles.headerContainer}>
      <View style={styles.statsBar}>
        <View>
          <Text style={styles.statsLabel}>ACTIVE LEDGER</Text>
          <Text style={styles.statsValue}>Field Audit Pro</Text>
        </View>
        <View style={styles.totalBadge}>
          <Text style={styles.totalText}>Total: 220</Text>
        </View>
      </View>

      <View style={styles.searchContainer}>
        <Icon name="magnify" size={24} color={Theme.colors.textMuted} style={styles.searchIcon} />
        <TextInput
          placeholder="Search by ID or location..."
          placeholderTextColor={Theme.colors.textMuted}
          style={styles.searchInput}
        />
      </View>
    </View>
  ), []);

  return (
    <View style={styles.container}>
      <CustomHeader
        title="Submission Logs"
        showAvatar={false}
        leftIcon="chart-timeline-variant"
        onNotificationPress={() => {}}
      />

      <FlashList
        data={LOGS}
        renderItem={({ item }) => <LedgerItem item={item} />}
        keyExtractor={item => item.id}
        estimatedItemSize={80}
        ListHeaderComponent={renderHeader}
        contentContainerStyle={styles.listContent}
      />

      <View style={styles.fabContainer}>
        <TouchableOpacity
          style={styles.fab}
          activeOpacity={0.9}
          onPress={() => navigation.navigate('SmartForm')}
        >
          <Icon name="plus-circle" size={24} color={Theme.colors.backgroundDark} />
          <Text style={styles.fabText}>NEW AUDIT LOG</Text>
        </TouchableOpacity>
      </View>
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
    paddingBottom: 120,
  },
  headerContainer: {
    marginBottom: Theme.spacing.md,
  },
  statsBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Theme.colors.primary + '1A',
    borderColor: Theme.colors.primary + '33',
    borderWidth: 1,
    borderRadius: Theme.borderRadius.md,
    padding: Theme.spacing.md,
    marginBottom: Theme.spacing.lg,
  },
  statsLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: Theme.colors.primary,
    letterSpacing: 1,
  },
  statsValue: {
    fontSize: 18,
    fontWeight: '700',
    color: Theme.colors.white,
  },
  totalBadge: {
    backgroundColor: Theme.colors.primary,
    paddingHorizontal: Theme.spacing.md,
    paddingVertical: Theme.spacing.xs,
    borderRadius: Theme.borderRadius.full,
  },
  totalText: {
    color: Theme.colors.backgroundDark,
    fontWeight: '700',
    fontSize: 14,
  },
  searchContainer: {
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
    paddingVertical: Theme.spacing.md,
    paddingLeft: 48,
    paddingRight: Theme.spacing.md,
    color: Theme.colors.white,
    fontSize: 14,
  },
  ledgerItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: Theme.spacing.md,
    marginBottom: Theme.spacing.sm,
  },
  ledgerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Theme.spacing.md,
  },
  ledgerNumber: {
    fontSize: 24,
    fontWeight: '700',
    color: Theme.colors.primary + '4D',
    width: 32,
  },
  ledgerLocation: {
    fontSize: 16,
    fontWeight: '600',
    color: Theme.colors.white,
  },
  ledgerMeta: {
    fontSize: 12,
    color: Theme.colors.textSecondary,
    marginTop: 2,
  },
  statusBadge: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fabContainer: {
    position: 'absolute',
    bottom: 32,
    left: Theme.spacing.md,
    right: Theme.spacing.md,
  },
  fab: {
    backgroundColor: Theme.colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Theme.spacing.sm,
    height: 56,
    borderRadius: Theme.borderRadius.md,
    shadowColor: Theme.colors.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  fabText: {
    color: Theme.colors.backgroundDark,
    fontWeight: '700',
    fontSize: 16,
    letterSpacing: 0.5,
  },
});
