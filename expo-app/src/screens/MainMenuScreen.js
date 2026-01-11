import React from 'react';
import { View, StyleSheet, Image, Text } from 'react-native';
import { Button, IconButton, useTheme, Surface } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import { useApp } from '../context/AppContext';

export const MainMenuScreen = () => {
    const navigation = useNavigation();
    const { isDarkMode, toggleTheme } = useApp();
    const theme = useTheme();

    return (
        <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
            <View style={styles.header}>
                <IconButton
                    icon={isDarkMode ? "weather-sunny" : "weather-night"}
                    iconColor={theme.colors.onBackground}
                    size={28}
                    onPress={toggleTheme}
                    style={styles.themeButton}
                />
            </View>

            <View style={styles.content}>
                <View style={styles.logoContainer}>
                    <Image
                        source={require('../../assets/logo_qr_nobg.png')}
                        style={styles.logo}
                        resizeMode="contain"
                    />
                    <Text style={[styles.title, { color: theme.colors.onBackground }]}>
                        Registro QR <Text style={{ color: theme.colors.primary }}>UNAB</Text>
                    </Text>
                    <Text style={[styles.subtitle, { color: theme.colors.onSurfaceVariant }]}>
                        Asistencia rápida y sencilla
                    </Text>
                </View>

                <View style={styles.buttonContainer}>
                    <Button
                        mode="contained"
                        onPress={() => navigation.navigate('ScanQR')}
                        style={styles.button}
                        contentStyle={styles.buttonContent}
                        icon="camera-outline"
                        labelStyle={styles.buttonLabel}
                    >
                        Escanear QR
                    </Button>

                    <Button
                        mode="outlined"
                        onPress={() => navigation.navigate('SavedQRs')}
                        style={[styles.button, styles.outlinedButton]}
                        contentStyle={styles.buttonContent}
                        icon="format-list-bulleted"
                        labelStyle={styles.buttonLabel}
                        textColor={theme.colors.onBackground}
                    >
                        Mis QRs
                    </Button>

                    <Button
                        mode="outlined"
                        onPress={() => navigation.navigate('ManualEntry')}
                        style={[styles.button, styles.outlinedButton]}
                        contentStyle={styles.buttonContent}
                        icon="pencil-outline"
                        labelStyle={styles.buttonLabel}
                        textColor={theme.colors.onBackground}
                    >
                        Ingreso Manual
                    </Button>
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        padding: 16,
        paddingTop: 50,
    },
    content: {
        flex: 1,
        padding: 24,
        justifyContent: 'center',
        marginTop: -80,
    },
    logoContainer: {
        alignItems: 'center',
        marginBottom: 60,
    },
    logo: {
        width: 160,
        height: 160,
        marginBottom: 16,
    },
    title: {
        fontSize: 32,
        fontWeight: '300', // Minimalist font weight
        letterSpacing: 1,
    },
    subtitle: {
        fontSize: 16,
        marginTop: 8,
        fontWeight: '400',
    },
    buttonContainer: {
        gap: 16,
        width: '100%',
        maxWidth: 320,
        alignSelf: 'center',
    },
    button: {
        borderRadius: 8, // Minimalist radius
    },
    outlinedButton: {
        borderWidth: 1,
    },
    textButton: {
        marginTop: 8,
    },
    buttonContent: {
        height: 54,
    },
    buttonLabel: {
        fontSize: 16,
        fontWeight: '500',
        letterSpacing: 0.5,
    },
    themeButton: {
        margin: 0,
    },
});
