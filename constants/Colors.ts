// Rent Flow HQ Color Palette - Modern Indigo Theme
export const Colors = {
  primary: '#4F46E5',
  secondary: '#EC4899',
  background: '#F8FAFC',
  surface: '#FFFFFF',
  text: '#0F172A',
  textLight: '#64748B',
  success: '#22C55E',
  error: '#F43F5E',
  border: '#E2E8F0',
};

// Tab colors for navigation
const tintColorLight = '#4F46E5';
const tintColorDark = '#fff';

export default {
  light: {
    text: Colors.text,
    background: Colors.background,
    tint: tintColorLight,
    tabIconDefault: '#ccc',
    tabIconSelected: tintColorLight,
  },
  dark: {
    text: '#fff',
    background: '#000',
    tint: tintColorDark,
    tabIconDefault: '#ccc',
    tabIconSelected: tintColorDark,
  },
};
