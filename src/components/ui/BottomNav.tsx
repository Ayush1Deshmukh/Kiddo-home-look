import React from 'react';
import { View, Text, StyleSheet, Platform, Image } from 'react-native';
import { useTheme } from '../../context/ThemeContext';

const ICONS = {
  home: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/House/3D/house_3d.png',
  curated: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Sparkles/3D/sparkles_3d.png',
  account: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Bust%20in%20silhouette/3D/bust_in_silhouette_3d.png',
};

const BottomNav: React.FC = () => {
  const theme = useTheme();

  return (
    <View style={styles.container}>
      <View style={styles.tab}>
        <Image source={{ uri: ICONS.home }} style={styles.iconActive} />
        <Text style={[styles.label, { color: theme.text_primary, fontWeight: '700' }]}>Home</Text>
      </View>
      <View style={styles.tab}>
        <Image source={{ uri: ICONS.curated }} style={styles.icon} />
        <Text style={styles.label}>Curated</Text>
      </View>
      <View style={styles.tab}>
        <Image source={{ uri: ICONS.account }} style={styles.icon} />
        <Text style={styles.label}>Account</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    height: 65,
    backgroundColor: '#FFF',
    borderTopWidth: 1,
    borderTopColor: 'rgba(0,0,0,0.05)',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingBottom: Platform.OS === 'ios' ? 15 : 5, // Safe area padding simulation
    ...Platform.select({
      web: { boxShadow: '0 -4px 10px rgba(0,0,0,0.03)' as any },
      default: { shadowColor: '#000', shadowOffset: { width: 0, height: -2 }, shadowOpacity: 0.05, shadowRadius: 5, elevation: 10 }
    })
  },
  tab: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  icon: { width: 28, height: 28, marginBottom: 4, opacity: 0.5 },
  iconActive: { width: 28, height: 28, marginBottom: 4, opacity: 1 },
  label: { fontSize: 10, color: '#888', fontWeight: '500' },
});

export default React.memo(BottomNav);
