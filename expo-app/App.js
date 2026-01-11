import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Provider as PaperProvider, MD3LightTheme, MD3DarkTheme, configureFonts } from 'react-native-paper';
import { AppNavigator } from './src/navigation/AppNavigator';
import { AppProvider, useApp } from './src/context/AppContext';
import { APP_THEME } from './src/constants/colors';

// Define minimalist font config
const fontConfig = {
  fontFamily: 'System',
};

const Main = () => {
  const { isDarkMode } = useApp();

  const lightTheme = {
    ...MD3LightTheme,
    colors: {
      ...MD3LightTheme.colors,
      primary: APP_THEME.colors.primary,
      secondary: APP_THEME.colors.secondary,
      background: APP_THEME.colors.background,
      surface: APP_THEME.colors.surface,
      error: APP_THEME.colors.error,
      onPrimary: APP_THEME.colors.onPrimary,
      onSecondary: APP_THEME.colors.onSecondary,
      onBackground: APP_THEME.colors.onBackground,
      onSurface: APP_THEME.colors.onSurface,
    },
    roundness: 2, // Minimalist corners
  };

  const darkTheme = {
    ...MD3DarkTheme,
    colors: {
      ...MD3DarkTheme.colors,
      primary: APP_THEME.darkColors.primary,
      secondary: APP_THEME.darkColors.secondary,
      background: APP_THEME.darkColors.background,
      surface: APP_THEME.darkColors.surface,
      error: APP_THEME.darkColors.error,
      onPrimary: APP_THEME.darkColors.onPrimary,
      onSecondary: APP_THEME.darkColors.onSecondary,
      onBackground: APP_THEME.darkColors.onBackground,
      onSurface: APP_THEME.darkColors.onSurface,
      surfaceVariant: APP_THEME.darkColors.surfaceVariant,
      onSurfaceVariant: APP_THEME.darkColors.onSurfaceVariant,
      outline: APP_THEME.darkColors.outline,
    },
    roundness: 2,
  };

  const theme = isDarkMode ? darkTheme : lightTheme;

  return (
    <PaperProvider theme={theme}>
      <AppNavigator />
      <StatusBar style={isDarkMode ? "light" : "dark"} backgroundColor={theme.colors.background} />
    </PaperProvider>
  );
};

export default function App() {
  return (
    <SafeAreaProvider>
      <AppProvider>
        <Main />
      </AppProvider>
    </SafeAreaProvider>
  );
}
