import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { TextInput, Button, useTheme } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';

export const ManualEntryScreen = () => {
    const navigation = useNavigation();
    const [url, setUrl] = useState('');

    const handleContinue = () => {
        if (!url.trim()) {
            Alert.alert('Error', 'Por favor ingresa una URL');
            return;
        }

        // Basic validation
        if (!url.startsWith('http')) {
            Alert.alert('Error', 'La URL debe comenzar con http:// o https://');
            return;
        }

        // Navigate to SaveQR with the URL
        navigation.navigate('SaveQR', { qrUrl: url });
    };

    const theme = useTheme();

    return (
        <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
            <TextInput
                label="URL del QR"
                value={url}
                onChangeText={setUrl}
                mode="outlined"
                style={[styles.input, { backgroundColor: theme.colors.surface }]}
                textColor={theme.colors.text}
                autoCapitalize="none"
                placeholder="https://registroasistenciaqr.unab.cl/..."
                placeholderTextColor={theme.colors.onSurfaceDisabled}
            />

            <Button
                mode="contained"
                onPress={handleContinue}
                style={styles.button}
            >
                Continuar
            </Button>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
    },
    input: {
        marginBottom: 20,
    },
    button: {
        paddingVertical: 5,
    },
});
