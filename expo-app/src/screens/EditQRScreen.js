import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, Alert, TouchableOpacity } from 'react-native';
import { TextInput, Button, Text, Switch, useTheme } from 'react-native-paper';
import { useNavigation, useRoute } from '@react-navigation/native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { useApp } from '../context/AppContext';
import { QR_COLORS, APP_THEME } from '../constants/colors';

export const EditQRScreen = () => {
    const navigation = useNavigation();
    const route = useRoute();
    const { qrId } = route.params || {};
    const { qrs, updateQR } = useApp();
    const theme = useTheme();

    const [qr, setQr] = useState(null);
    const [name, setName] = useState('');
    const [selectedColor, setSelectedColor] = useState('RED');
    const [notificationsEnabled, setNotificationsEnabled] = useState(true);
    const [selectedDay, setSelectedDay] = useState('MONDAY');
    const [selectedTime, setSelectedTime] = useState(new Date());
    const [showTimePicker, setShowTimePicker] = useState(false);
    const [loading, setLoading] = useState(false);

    const days = [
        { label: 'Lunes', value: 'MONDAY' },
        { label: 'Martes', value: 'TUESDAY' },
        { label: 'Miércoles', value: 'WEDNESDAY' },
        { label: 'Jueves', value: 'THURSDAY' },
        { label: 'Viernes', value: 'FRIDAY' },
        { label: 'Sábado', value: 'SATURDAY' },
        { label: 'Domingo', value: 'SUNDAY' },
    ];

    useEffect(() => {
        if (qrId && qrs.length > 0) {
            const foundQr = qrs.find(q => q.id === qrId);
            if (foundQr) {
                setQr(foundQr);
                setName(foundQr.name);
                setSelectedColor(foundQr.color);

                if (foundQr.notifications && foundQr.notifications.length > 0) {
                    setNotificationsEnabled(foundQr.notifications[0].enabled);
                    setSelectedDay(foundQr.notifications[0].dayOfWeek);
                    setSelectedTime(new Date(foundQr.notifications[0].classTime));
                } else {
                    setNotificationsEnabled(false);
                }
            }
        }
    }, [qrId, qrs]);

    const handleSave = async () => {
        if (!name.trim()) {
            Alert.alert('Error', 'Por favor ingresa un nombre para el ramo');
            return;
        }

        setLoading(true);

        const updatedQR = {
            ...qr,
            name: name,
            color: selectedColor,
            notifications: notificationsEnabled ? [{
                id: qr.notifications && qr.notifications.length > 0 ? qr.notifications[0].id : Date.now().toString(),
                courseName: name,
                dayOfWeek: selectedDay,
                classTime: selectedTime.toISOString(),
                enabled: true
            }] : [],
            courseName: name,
            dayOfWeek: selectedDay,
            classTime: selectedTime.toISOString(),
            notificationEnabled: notificationsEnabled
        };

        await updateQR(updatedQR);
        setLoading(false);

        Alert.alert('Éxito', 'QR actualizado correctamente', [
            { text: 'OK', onPress: () => navigation.goBack() }
        ]);
    };

    if (!qr) return <View style={[styles.container, { backgroundColor: theme.colors.background }]}><Text style={{ color: theme.colors.text }}>Cargando...</Text></View>;

    return (
        <ScrollView style={[styles.container, { backgroundColor: theme.colors.background }]}>
            <Text style={[styles.label, { color: theme.colors.text }]}>URL del QR:</Text>
            <Text style={[styles.url, { color: theme.colors.onSurfaceVariant }]}>{qr.link}</Text>

            <TextInput
                label="Nombre del Ramo"
                value={name}
                onChangeText={setName}
                mode="outlined"
                style={[styles.input, { backgroundColor: theme.colors.surface }]}
                textColor={theme.colors.text}
            />

            <Text style={[styles.label, { color: theme.colors.text }]}>Color:</Text>
            <View style={styles.colorGrid}>
                {Object.keys(QR_COLORS).map((colorKey) => (
                    <TouchableOpacity
                        key={colorKey}
                        style={[
                            styles.colorCircle,
                            { backgroundColor: QR_COLORS[colorKey] },
                            selectedColor === colorKey && [styles.selectedColor, { borderColor: theme.colors.text }]
                        ]}
                        onPress={() => setSelectedColor(colorKey)}
                    />
                ))}
            </View>

            <View style={styles.switchContainer}>
                <Text style={[styles.label, { color: theme.colors.text }]}>Recordatorios</Text>
                <Switch value={notificationsEnabled} onValueChange={setNotificationsEnabled} />
            </View>

            {notificationsEnabled && (
                <View style={[styles.notificationSection, { backgroundColor: theme.colors.surfaceVariant }]}>
                    <Text style={[styles.subLabel, { color: theme.colors.onSurfaceVariant }]}>Día de la clase:</Text>
                    <View style={styles.daysContainer}>
                        {days.map((day) => (
                            <TouchableOpacity
                                key={day.value}
                                style={[
                                    styles.dayButton,
                                    { backgroundColor: theme.colors.surface },
                                    selectedDay === day.value && { backgroundColor: theme.colors.primary }
                                ]}
                                onPress={() => setSelectedDay(day.value)}
                            >
                                <Text style={[
                                    styles.dayText,
                                    { color: theme.colors.onSurface },
                                    selectedDay === day.value && { color: theme.colors.onPrimary }
                                ]}>{day.label.substring(0, 3)}</Text>
                            </TouchableOpacity>
                        ))}
                    </View>

                    <Text style={[styles.subLabel, { color: theme.colors.onSurfaceVariant }]}>Hora de inicio:</Text>
                    <Button
                        mode="outlined"
                        onPress={() => setShowTimePicker(true)}
                        style={styles.timeButton}
                        textColor={theme.colors.primary}
                    >
                        {selectedTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </Button>

                    {showTimePicker && (
                        <DateTimePicker
                            value={selectedTime}
                            mode="time"
                            is24Hour={true}
                            display="default"
                            onChange={(event, selectedDate) => {
                                setShowTimePicker(false);
                                if (selectedDate) {
                                    setSelectedTime(selectedDate);
                                }
                            }}
                        />
                    )}
                </View>
            )}

            <Button
                mode="contained"
                onPress={handleSave}
                loading={loading}
                style={styles.saveButton}
            >
                Guardar Cambios
            </Button>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
    },
    label: {
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 5,
        marginTop: 15,
    },
    url: {
        fontSize: 12,
        marginBottom: 15,
    },
    input: {
        marginBottom: 15,
    },
    colorGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 10,
        marginBottom: 20,
    },
    colorCircle: {
        width: 40,
        height: 40,
        borderRadius: 20,
    },
    selectedColor: {
        borderWidth: 3,
    },
    switchContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 15,
    },
    notificationSection: {
        padding: 15,
        borderRadius: 8,
        marginBottom: 20,
    },
    subLabel: {
        fontSize: 14,
        marginBottom: 10,
    },
    daysContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
        marginBottom: 15,
    },
    dayButton: {
        paddingVertical: 6,
        paddingHorizontal: 10,
        borderRadius: 15,
    },
    dayText: {
        fontSize: 12,
    },
    timeButton: {
        marginBottom: 10,
    },
    saveButton: {
        marginTop: 20,
        marginBottom: 40,
        paddingVertical: 5,
    },
});
