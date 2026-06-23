import React, { useState, useCallback, useEffect } from 'react';
import { View, Text, TouchableOpacity, Modal, StyleSheet, Pressable, Platform, Image } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withRepeat, withSequence, withTiming } from 'react-native-reanimated';
import { CampaignId, CampaignConfig } from '../../types';
import { ALL_CAMPAIGNS } from '../../data/campaigns';
import { useTheme } from '../../context/ThemeContext';

interface Props {
  activeCampaignId: CampaignId;
  onSelectCampaign: (campaignId: CampaignId) => void;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

const CampaignSwitcher: React.FC<Props> = ({ activeCampaignId, onSelectCampaign }) => {
  const theme = useTheme();
  const [modalVisible, setModalVisible] = useState(false);

  // Smooth floating and pulsing animation for the FAB
  const pulseScale = useSharedValue(1);
  const floatY = useSharedValue(0);

  useEffect(() => {
    pulseScale.value = withRepeat(
      withSequence(
        withTiming(1.05, { duration: 1500 }),
        withTiming(1, { duration: 1500 })
      ),
      -1, // infinite repeat
      true // reverse
    );
    
    floatY.value = withRepeat(
      withSequence(
        withTiming(-5, { duration: 1200 }),
        withTiming(3, { duration: 1200 })
      ),
      -1,
      true
    );
  }, [pulseScale, floatY]);

  const fabAnimatedStyle = useAnimatedStyle(() => ({
    transform: [
      { scale: pulseScale.value },
      { translateY: floatY.value }
    ]
  }));

  const handleSelect = useCallback((id: CampaignId) => {
    onSelectCampaign(id);
    setModalVisible(false);
  }, [onSelectCampaign]);

  return (
    <>
      <AnimatedPressable
        style={[styles.fab, fabAnimatedStyle, { backgroundColor: theme.primary }]}
        onPress={() => setModalVisible(true)}
      >
        <Image 
          source={{ uri: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Sparkles/3D/sparkles_3d.png' }} 
          style={styles.fabIcon} 
        />
      </AnimatedPressable>

      <Modal
        visible={modalVisible}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}
      >
        <Pressable style={styles.backdrop} onPress={() => setModalVisible(false)}>
          <Pressable style={styles.sheet} onPress={(e) => e.stopPropagation()}>
            <View style={styles.handle} />
            <Text style={styles.sheetTitle}>Switch Campaign</Text>
            <Text style={styles.sheetSubtitle}>Simulates OTA SDUI theme injection</Text>

            <TouchableOpacity
              activeOpacity={0.7}
              style={[styles.option, activeCampaignId === null && styles.optionActive]}
              onPress={() => handleSelect(null)}
            >
              <Text style={styles.optionLabel}>🏠 Default Theme</Text>
              <Text style={styles.optionDesc}>No campaign active</Text>
            </TouchableOpacity>

            {(Object.values(ALL_CAMPAIGNS) as CampaignConfig[]).map((campaign) => (
              <TouchableOpacity
                activeOpacity={0.7}
                key={campaign.id}
                style={[
                  styles.option,
                  activeCampaignId === campaign.id && styles.optionActive,
                  { borderLeftColor: campaign.theme.primary, borderLeftWidth: 5 },
                ]}
                onPress={() => handleSelect(campaign.id)}
              >
                <Text style={styles.optionLabel}>{campaign.label}</Text>
                <View style={styles.colorChips}>
                  <View style={[styles.chip, { backgroundColor: campaign.theme.primary }]} />
                  <View style={[styles.chip, { backgroundColor: campaign.theme.background }]} />
                  <View style={[styles.chip, { backgroundColor: campaign.theme.accent ?? '#CCC' }]} />
                </View>
              </TouchableOpacity>
            ))}
          </Pressable>
        </Pressable>
      </Modal>
    </>
  );
};

const styles = StyleSheet.create({
  fab: {
    position: 'absolute',
    bottom: 95, // lowered to sit comfortably next to the floating cart pill
    right: 16,
    width: 54,
    height: 54,
    borderRadius: 27,
    alignItems: 'center',
    justifyContent: 'center',
    ...Platform.select({
      web: { boxShadow: '0 6px 16px rgba(0,0,0,0.25)' as any },
      default: { shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8, elevation: 8 }
    }),
    zIndex: 100,
  },
  fabText: { fontSize: 24, paddingLeft: 2, paddingBottom: 2 },
  fabIcon: { width: 32, height: 32 },
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: '#FFF',
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    padding: 24,
    paddingBottom: Platform.OS === 'ios' ? 40 : 24,
    ...Platform.select({
      web: { boxShadow: '0 -10px 40px rgba(0,0,0,0.2)' as any },
      default: { shadowColor: '#000', shadowOffset: { width: 0, height: -5 }, shadowOpacity: 0.1, shadowRadius: 10, elevation: 20 }
    })
  },
  handle: {
    width: 40,
    height: 5,
    backgroundColor: '#DDD',
    borderRadius: 3,
    alignSelf: 'center',
    marginBottom: 20,
  },
  sheetTitle: { fontSize: 22, fontWeight: '800', marginBottom: 4, color: '#111' },
  sheetSubtitle: { fontSize: 13, color: '#888', marginBottom: 24 },
  option: {
    padding: 16,
    borderRadius: 16,
    backgroundColor: '#F8F9FA',
    marginBottom: 12,
    borderLeftWidth: 0,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.03)',
  },
  optionActive: {
    backgroundColor: '#E8F4FF',
    borderColor: '#1565C0',
    borderWidth: 1.5,
  },
  optionLabel: { fontSize: 16, fontWeight: '700', marginBottom: 6, color: '#222' },
  optionDesc: { fontSize: 13, color: '#666' },
  colorChips: { flexDirection: 'row', gap: 6, marginTop: 4 },
  chip: { width: 18, height: 18, borderRadius: 9, borderWidth: 1, borderColor: 'rgba(0,0,0,0.1)' },
});

export default React.memo(CampaignSwitcher);
