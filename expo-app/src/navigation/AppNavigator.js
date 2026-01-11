import React from 'react';
import { NavigationContainer, DefaultTheme as NavDefaultTheme, DarkTheme as NavDarkTheme } from '@react-navigation/native';
import { createStackNavigator, CardStyleInterpolators } from '@react-navigation/stack';
import { MainMenuScreen } from '../screens/MainMenuScreen';
import { ScanQRScreen } from '../screens/ScanQRScreen';
import { ManualEntryScreen } from '../screens/ManualEntryScreen';
import { SavedQRsScreen } from '../screens/SavedQRsScreen';
import { SaveQRScreen } from '../screens/SaveQRScreen';
import { EditQRScreen } from '../screens/EditQRScreen';
import { APP_THEME } from '../constants/colors';
import { useApp } from '../context/AppContext';

const Stack = createStackNavigator();

export const AppNavigator = () => {
    const { isDarkMode } = useApp();

    const NavigationTheme = {
        ...(isDarkMode ? NavDarkTheme : NavDefaultTheme),
        colors: {
            ...(isDarkMode ? NavDarkTheme.colors : NavDefaultTheme.colors),
            primary: APP_THEME.colors.primary,
            background: isDarkMode ? '#121212' : APP_THEME.colors.background,
            card: isDarkMode ? '#1E1E1E' : APP_THEME.colors.surface,
            text: isDarkMode ? '#FFFFFF' : APP_THEME.colors.text,
            border: isDarkMode ? '#333333' : '#cccccc',
            notification: APP_THEME.colors.secondary,
        },
    };

    return (
        <NavigationContainer theme={NavigationTheme}>
            <Stack.Navigator
                initialRouteName="MainMenu"
                screenOptions={{
                    headerStyle: {
                        backgroundColor: APP_THEME.colors.primary,
                    },
                    headerTintColor: '#fff',
                    headerTitleStyle: {
                        fontWeight: 'bold',
                    },
                    cardStyleInterpolator: CardStyleInterpolators.forHorizontalIOS, // Transition effect
                }}
            >
                <Stack.Screen
                    name="MainMenu"
                    component={MainMenuScreen}
                    options={{ title: 'Registro QR UNAB', headerShown: false }}
                />
                <Stack.Screen
                    name="ScanQR"
                    component={ScanQRScreen}
                    options={{ title: 'Escanear QR' }}
                />
                <Stack.Screen
                    name="ManualEntry"
                    component={ManualEntryScreen}
                    options={{ title: 'Ingreso Manual' }}
                />
                <Stack.Screen
                    name="SavedQRs"
                    component={SavedQRsScreen}
                    options={{ title: 'QRs Guardados' }}
                />
                <Stack.Screen
                    name="SaveQR"
                    component={SaveQRScreen}
                    options={{ title: 'Guardar QR' }}
                />
                <Stack.Screen
                    name="EditQR"
                    component={EditQRScreen}
                    options={{ title: 'Editar QR' }}
                />
            </Stack.Navigator>
        </NavigationContainer>
    );
};
