import React, { useState } from 'react';
import { StyleSheet, View, Text, TextInput, TouchableOpacity, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { Theme } from '../theme';

const STATUS_OPTIONS = [
  { id: 'optimal', label: 'Optimal', sub: 'Performing within spec', icon: 'check-circle', color: Theme.colors.primary },
  { id: 'warning', label: 'Warning', sub: 'Maintenance recommended', icon: 'alert', color: Theme.colors.warning },
  { id: 'critical', label: 'Critical', sub: 'Immediate action required', icon: 'alert-octagon', color: Theme.colors.error },
];

export const SmartForm = ({ navigation }: any) => {
  const insets = useSafeAreaInsets();
  const [status, setStatus] = useState('optimal');

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={[styles.header, { paddingTop: Math.max(insets.top, 16) }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.iconBtn}>
          <Icon name="close" size={28} color={Theme.colors.white} />
        </TouchableOpacity>
        <View style={styles.headerText}>
          <Text style={styles.headerTitle}>Audit: Generator Unit 4B</Text>
          <Text style={styles.headerTag}>FIELD AUDIT PRO</Text>
        </View>
        <View style={styles.iconBtn} />
      </View>

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          {/* Progress */}
          <View style={styles.progressSection}>
            <View style={styles.progressInfo}>
              <Text style={styles.progressLabel}>INITIALIZATION</Text>
              <Text style={styles.progressStep}>Step 1 <Text style={styles.progressTotal}>of 4</Text></Text>
            </View>
            <View style={styles.progressBg}>
              <View style={styles.progressFill} />
            </View>
          </View>

          {/* Form Title */}
          <View style={styles.titleSection}>
            <Text style={styles.title}>Equipment Details</Text>
            <Text style={styles.subtitle}>Scan or enter the primary identification markers for the asset.</Text>
          </View>

          {/* Serial Number */}
          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>EQUIPMENT SERIAL NUMBER</Text>
            <View style={styles.inputWrapper}>
              <TextInput
                placeholder="Ex: GX-992-DELTA"
                placeholderTextColor={Theme.colors.textMuted}
                style={styles.input}
              />
              <Icon name="qrcode-scan" size={24} color={Theme.colors.primary + '80'} />
            </View>
          </View>

          {/* Status Selection */}
          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>CURRENT OPERATIONAL STATUS</Text>
            <View style={styles.tilesContainer}>
              {STATUS_OPTIONS.map((opt) => (
                <TouchableOpacity
                  key={opt.id}
                  style={[
                    styles.tile,
                    status === opt.id && { borderColor: Theme.colors.primary, backgroundColor: Theme.colors.primary + '0D' }
                  ]}
                  onPress={() => setStatus(opt.id)}
                  activeOpacity={0.7}
                >
                  <View style={styles.tileLeft}>
                    <View style={[styles.tileIconBg, { backgroundColor: opt.color + '33' }]}>
                      <Icon name={opt.icon} size={24} color={opt.color} />
                    </View>
                    <View>
                      <Text style={styles.tileLabel}>{opt.label}</Text>
                      <Text style={styles.tileSub}>{opt.sub}</Text>
                    </View>
                  </View>
                  <View style={[
                    styles.radio,
                    status === opt.id && { backgroundColor: Theme.colors.primary, borderColor: Theme.colors.primary }
                  ]}>
                    {status === opt.id && <View style={styles.radioInner} />}
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Location Zone */}
          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>LOCATION ZONE</Text>
            <View style={styles.inputWrapper}>
              <TextInput
                placeholder="Enter sector"
                placeholderTextColor={Theme.colors.textMuted}
                style={styles.input}
              />
              <Icon name="map-marker" size={24} color={Theme.colors.primary + '80'} />
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      {/* Footer */}
      <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, 24) }]}>
        <View style={styles.footerContent}>
          <TouchableOpacity
            style={styles.backBtn}
            onPress={() => navigation.goBack()}
          >
            <Icon name="arrow-left" size={28} color={Theme.colors.white} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.submitBtn} activeOpacity={0.8}>
            <Text style={styles.submitBtnText}>Push to Cloud</Text>
            <Icon name="cloud-upload" size={24} color={Theme.colors.backgroundDark} />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Theme.colors.backgroundDark,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Theme.spacing.md,
    paddingBottom: Theme.spacing.md,
    backgroundColor: Theme.colors.backgroundDark,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.05)',
  },
  iconBtn: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerText: {
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: Theme.colors.white,
  },
  headerTag: {
    fontSize: 10,
    fontWeight: '700',
    color: Theme.colors.primary,
    letterSpacing: 1,
    marginTop: 2,
  },
  scrollContent: {
    paddingHorizontal: Theme.spacing.lg,
    paddingTop: Theme.spacing.lg,
    paddingBottom: 150,
  },
  progressSection: {
    marginBottom: Theme.spacing.xl,
  },
  progressInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginBottom: Theme.spacing.sm,
  },
  progressLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: Theme.colors.textMuted,
    letterSpacing: 2,
  },
  progressStep: {
    fontSize: 16,
    fontWeight: '700',
    color: Theme.colors.white,
  },
  progressTotal: {
    color: Theme.colors.textMuted,
    fontWeight: '500',
  },
  progressBg: {
    height: 6,
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    width: '25%',
    backgroundColor: Theme.colors.primary,
    borderRadius: 3,
    shadowColor: Theme.colors.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 10,
  },
  titleSection: {
    marginBottom: Theme.spacing.xl,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: Theme.colors.white,
    letterSpacing: -1,
  },
  subtitle: {
    fontSize: 14,
    color: Theme.colors.textSecondary,
    marginTop: 8,
    lineHeight: 20,
  },
  fieldGroup: {
    marginBottom: Theme.spacing.xl,
  },
  fieldLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: Theme.colors.textMuted,
    letterSpacing: 1,
    paddingHorizontal: 4,
    marginBottom: Theme.spacing.sm,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: 'rgba(255,255,255,0.1)',
    paddingVertical: 8,
  },
  input: {
    flex: 1,
    color: Theme.colors.white,
    fontSize: 20,
    fontWeight: '600',
    padding: 0,
  },
  tilesContainer: {
    gap: Theme.spacing.md,
  },
  tile: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Theme.colors.card,
    borderRadius: Theme.borderRadius.md,
    padding: Theme.spacing.lg,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  tileLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Theme.spacing.md,
  },
  tileIconBg: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tileLabel: {
    fontSize: 16,
    fontWeight: '700',
    color: Theme.colors.white,
  },
  tileSub: {
    fontSize: 12,
    color: Theme.colors.textSecondary,
  },
  radio: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioInner: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Theme.colors.white,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: Theme.spacing.lg,
    backgroundColor: Theme.colors.backgroundDark,
  },
  footerContent: {
    flexDirection: 'row',
    gap: Theme.spacing.md,
    alignItems: 'center',
  },
  backBtn: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: 'rgba(255,255,255,0.05)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  submitBtn: {
    flex: 1,
    height: 64,
    borderRadius: 32,
    backgroundColor: Theme.colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    shadowColor: Theme.colors.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  submitBtnText: {
    color: Theme.colors.backgroundDark,
    fontSize: 18,
    fontWeight: '700',
  },
});
