import React, { useState, useEffect } from 'react';
import { Text, View, StyleSheet, Alert, TouchableOpacity, Dimensions } from 'react-native';
import { CameraView, Camera } from "expo-camera";
import { useNavigation } from '@react-navigation/native';
import { IconButton, ActivityIndicator } from 'react-native-paper';
import { useIsFocused } from '@react-navigation/native';

const { width } = Dimensions.get('window');
const SCAN_AREA_SIZE = width * 0.7;

export const ScanQRScreen = () => {
    const [hasPermission, setHasPermission] = useState(null);
    const [scanned, setScanned] = useState(false);
    const [zoom, setZoom] = useState(0);
    const [flash, setFlash] = useState('off');
    const navigation = useNavigation();
    const isFocused = useIsFocused();

    useEffect(() => {
        const getPermissions = async () => {
            const { status } = await Camera.requestCameraPermissionsAsync();
            setHasPermission(status === 'granted');
        };

        getPermissions();
    }, []);

    const handleBarCodeScanned = ({ type, data }) => {
        if (scanned) return;
        setScanned(true);

        // Validate URL
        if (data.startsWith("https://registroasistenciaqr.unab.cl")) {
            navigation.navigate('SaveQR', { qrUrl: data });
            // Reset scanned state when navigating back
            setTimeout(() => setScanned(false), 1000);
        } else {
            Alert.alert(
                "QR Inválido",
                "El código escaneado no es un código de asistencia UNAB válido.",
                [{ text: "OK", onPress: () => setScanned(false) }]
            );
        }
    };

    const handleZoom = (increment) => {
        setZoom(prev => Math.max(0, Math.min(1, prev + increment)));
    };

    const toggleFlash = () => {
        setFlash(prev => prev === 'off' ? 'on' : 'off');
    };

    if (hasPermission === null) {
        return (
            <View style={styles.centerContainer}>
                <ActivityIndicator size="large" />
                <Text style={styles.text}>Solicitando permiso de cámara...</Text>
            </View>
        );
    }
    if (hasPermission === false) {
        return (
            <View style={styles.centerContainer}>
                <Text style={styles.text}>No hay acceso a la cámara</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            {isFocused && (
                <CameraView
                    onBarcodeScanned={scanned ? undefined : handleBarCodeScanned}
                    barcodeScannerSettings={{
                        barcodeTypes: ["qr"],
                    }}
                    zoom={zoom}
                    enableTorch={flash === 'on'}
                    style={StyleSheet.absoluteFillObject}
                />
            )}

            {/* Overlay */}
            <View style={styles.overlay}>
                <View style={styles.overlayTop} />
                <View style={styles.overlayCenter}>
                    <View style={styles.overlaySide} />
                    <View style={styles.scanArea}>
                        <View style={[styles.corner, styles.topLeft]} />
                        <View style={[styles.corner, styles.topRight]} />
                        <View style={[styles.corner, styles.bottomLeft]} />
                        <View style={[styles.corner, styles.bottomRight]} />
                    </View>
                    <View style={styles.overlaySide} />
                </View>
                <View style={styles.overlayBottom} />
            </View>

            {/* Controls */}
            <View style={styles.controls}>
                <View style={styles.zoomControls}>
                    <IconButton icon="minus" iconColor="white" onPress={() => handleZoom(-0.1)} />
                    <Text style={styles.zoomText}>{(zoom * 10 + 1).toFixed(1)}x</Text>
                    <IconButton icon="plus" iconColor="white" onPress={() => handleZoom(0.1)} />
                </View>

                <IconButton
                    icon={flash === 'on' ? "flash" : "flash-off"}
                    iconColor="white"
                    size={30}
                    onPress={toggleFlash}
                    style={styles.flashButton}
                />
            </View>

            <Text style={styles.instructionText}>
                Apunta la cámara al código QR
            </Text>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'black',
    },
    centerContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#fff',
    },
    text: {
        marginTop: 10,
        fontSize: 16,
    },
    overlay: {
        ...StyleSheet.absoluteFillObject,
        justifyContent: 'center',
        alignItems: 'center',
    },
    overlayTop: {
        flex: 1,
        width: '100%',
        backgroundColor: 'rgba(0,0,0,0.6)',
    },
    overlayCenter: {
        flexDirection: 'row',
    },
    overlaySide: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.6)',
    },
    overlayBottom: {
        flex: 1,
        width: '100%',
        backgroundColor: 'rgba(0,0,0,0.6)',
    },
    scanArea: {
        width: SCAN_AREA_SIZE,
        height: SCAN_AREA_SIZE,
        backgroundColor: 'transparent',
        position: 'relative',
    },
    corner: {
        position: 'absolute',
        width: 20,
        height: 20,
        borderColor: '#fff',
        borderWidth: 3,
    },
    topLeft: { top: 0, left: 0, borderRightWidth: 0, borderBottomWidth: 0 },
    topRight: { top: 0, right: 0, borderLeftWidth: 0, borderBottomWidth: 0 },
    bottomLeft: { bottom: 0, left: 0, borderRightWidth: 0, borderTopWidth: 0 },
    bottomRight: { bottom: 0, right: 0, borderLeftWidth: 0, borderTopWidth: 0 },

    controls: {
        position: 'absolute',
        bottom: 50,
        left: 0,
        right: 0,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 40,
    },
    zoomControls: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(0,0,0,0.5)',
        borderRadius: 20,
    },
    zoomText: {
        color: 'white',
        marginHorizontal: 5,
    },
    flashButton: {
        backgroundColor: 'rgba(0,0,0,0.5)',
    },
    instructionText: {
        position: 'absolute',
        top: 100,
        width: '100%',
        textAlign: 'center',
        color: 'white',
        fontSize: 16,
        fontWeight: 'bold',
    },
});
