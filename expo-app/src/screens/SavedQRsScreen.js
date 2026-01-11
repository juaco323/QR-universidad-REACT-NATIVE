import React from 'react';
import { View, StyleSheet, FlatList, Alert, Linking } from 'react-native';
import { List, IconButton, Text, FAB, useTheme } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import * as Clipboard from 'expo-clipboard';
import { useApp } from '../context/AppContext';
import { QR_COLORS } from '../constants/colors';

export const SavedQRsScreen = () => {
    const navigation = useNavigation();
    const { qrs, deleteQR } = useApp();

    const handlePress = (link) => {
        Linking.openURL(link).catch(err => console.error("Couldn't load page", err));
    };

    const handleCopy = async (link) => {
        await Clipboard.setStringAsync(link);
        Alert.alert('Copiado', 'Enlace copiado al portapapeles');
    };

    const handleDelete = (id, name) => {
        Alert.alert(
            'Eliminar QR',
            `¿Estás seguro de que quieres eliminar el QR de "${name}"?`,
            [
                { text: 'Cancelar', style: 'cancel' },
                { text: 'Eliminar', onPress: () => deleteQR(id), style: 'destructive' },
            ]
        );
    };

    const theme = useTheme();

    const renderItem = ({ item }) => (
        <List.Item
            title={item.name}
            titleStyle={{ color: theme.colors.onSurface }}
            description={item.notifications && item.notifications.length > 0
                ? `Recordatorio: ${item.notifications[0].dayOfWeek} ${new Date(item.notifications[0].classTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`
                : 'Sin recordatorios'}
            descriptionStyle={{ color: theme.colors.onSurfaceVariant }}
            left={props => <List.Icon {...props} icon="qrcode" color={QR_COLORS[item.color] || theme.colors.primary} />}
            right={props => (
                <View style={{ flexDirection: 'row' }}>
                    <IconButton icon="content-copy" iconColor={theme.colors.text} onPress={() => handleCopy(item.link)} />
                    <IconButton icon="pencil" iconColor={theme.colors.text} onPress={() => navigation.navigate('EditQR', { qrId: item.id })} />
                    <IconButton icon="delete" iconColor={theme.colors.error} onPress={() => handleDelete(item.id, item.name)} />
                </View>
            )}
            onPress={() => handlePress(item.link)}
            style={[styles.item, { borderBottomColor: theme.colors.outlineVariant }]}
        />
    );

    return (
        <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
            {qrs.length === 0 ? (
                <View style={styles.emptyContainer}>
                    <Text style={{ color: theme.colors.text }}>No tienes QRs guardados</Text>
                </View>
            ) : (
                <FlatList
                    data={qrs}
                    renderItem={renderItem}
                    keyExtractor={item => item.id}
                />
            )}
            <FAB
                style={styles.fab}
                icon="plus"
                onPress={() => navigation.navigate('ScanQR')}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    item: {
        borderBottomWidth: 1,
    },
    fab: {
        position: 'absolute',
        margin: 16,
        right: 0,
        bottom: 0,
    },
});
