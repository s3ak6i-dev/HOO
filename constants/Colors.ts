// HOO Brand Colors - Orange Theme
export const brand = {
  primary: '#F97316',      // Orange 500
  primaryLight: '#FB923C', // Orange 400
  primaryDark: '#EA580C',  // Orange 600
  secondary: '#FDBA74',    // Orange 300
  accent: '#FED7AA',       // Orange 200
  coral: '#F56565',        // Warm Coral (notifications)
  gold: '#ECC94B',         // Soft Gold (achievements)
  cream: '#FFFAF0',        // Background cream
};

export const Colors = {
  light: {
    text: '#1A202C',
    textMuted: '#718096',
    background: '#FFFAF0',
    card: '#FFFFFF',
    border: '#E2E8F0',
    primary: brand.primary,
    primaryLight: brand.primaryLight,
    notification: brand.coral,
    tint: brand.primary,
    tabIconDefault: '#A0AEC0',
    tabIconSelected: brand.primary,
  },
  dark: {
    text: '#F7FAFC',
    textMuted: '#A0AEC0',
    background: '#1A202C',
    card: '#2D3748',
    border: '#4A5568',
    primary: brand.primaryLight,
    primaryLight: brand.secondary,
    notification: brand.coral,
    tint: brand.primaryLight,
    tabIconDefault: '#718096',
    tabIconSelected: brand.primaryLight,
  },
};

export default Colors;
