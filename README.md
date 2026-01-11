# QRUNAB

Aplicación móvil multiplataforma para escanear y gestionar códigos QR de asistencia de clases de la Universidad Andrés Bello.

## 🎯 Características

- **Escaneo de QR**: Escanea códigos QR de asistencia utilizando la cámara del dispositivo
- **Ingreso Manual**: Permite ingresar códigos QR manualmente
- **Validación**: Solo acepta QRs que comiencen con `https://registroasistenciaqr.unab.cl/`
- **Almacenamiento local**: Guarda QRs escaneados con nombres personalizados
- **Notificaciones**: Recordatorios programados para asistencia a clases
- **Edición**: Modifica nombre, hora y días de notificación de QRs guardados
- **Gestión**: Elimina QRs guardados cuando ya no los necesites
- **Tema oscuro**: Interfaz adaptada automáticamente al modo oscuro del sistema

## 🛠️ Tecnologías utilizadas

### Frontend (Expo/React Native)
- **Framework**: Expo SDK 54.0.25
- **Lenguaje**: JavaScript (React Native 0.81.5)
- **Navegación**: React Navigation 7.x
- **UI Components**: React Native Paper 5.x
- **Cámara**: expo-camera
- **Notificaciones**: expo-notifications
- **Almacenamiento**: @react-native-async-storage/async-storage
- **Selector de fecha/hora**: @react-native-community/datetimepicker

### Backend (Kotlin/Android)
- **Lenguaje**: Kotlin
- **UI Framework**: Jetpack Compose
- **Arquitectura**: MVVM (Model-View-ViewModel)
- **Build System**: Gradle 8.14.3
- **Min SDK**: 24 (Android 7.0)
- **Target SDK**: 36

## 📋 Requisitos

### Para desarrollo con Expo/React Native:
- Node.js 18.x o superior
- npm o yarn
- Expo CLI
- Android Studio (para emulador Android)
- Dispositivo físico con Expo Go (opcional)

### Para compilación nativa:
- Android Studio Hedgehog o superior
- Android SDK 24-36
- Java JDK 21 (incluido en Android Studio)
- Gradle 8.14.3

## 🚀 Instalación y desarrollo

### Modo desarrollo con Expo:

1. Clona el repositorio:
```bash
git clone https://github.com/juaco323/QR-universidad-REACT-NATIVE.git
cd QR-universidad-REACT-NATIVE/expo-app
```

2. Instala las dependencias:
```bash
npm install
```

3. Inicia el servidor de desarrollo:
```bash
npx expo start
```

4. Escanea el código QR con Expo Go o presiona `a` para Android emulator

### Compilación APK standalone:

1. Genera el código nativo de Android:
```bash
npx expo prebuild --platform android --clean
```

2. Compila la APK de release:
```bash
cd android
./gradlew assembleRelease
```

3. La APK se generará en: `android/app/build/outputs/apk/release/app-release.apk`

## 📱 Uso

1. **Pantalla principal**: 
   - "Escanear QR": Abre la cámara para escanear códigos QR
   - "Mis QRs": Ver y gestionar QRs guardados con notificaciones
   - "Ingreso Manual": Ingresar código QR manualmente

2. **Escanear QR**:
   - Otorga permisos de cámara si es la primera vez
   - Apunta la cámara al código QR
   - La app detectará y validará el código automáticamente
   - Si es válido, serás redirigido a la pantalla de guardado

3. **Ingreso Manual**:
   - Ingresa la URL completa del QR manualmente
   - La URL debe comenzar con `https://registroasistenciaqr.unab.cl/`
   - Toca "Continuar" para proceder al guardado

4. **Guardar QR**:
   - Ingresa un nombre descriptivo para el QR
   - Configura la hora de notificación (opcional)
   - Selecciona los días de la semana para recordatorio
   - Toca "Guardar" para confirmar

5. **Mis QRs (Gestión)**:
   - Visualiza todos los QRs guardados con sus notificaciones
   - Toca un QR para abrirlo en el navegador
   - Usa el ícono de edición para modificar nombre, hora o días
   - Desliza o usa el ícono de basura para eliminar

## 🔔 Sistema de Notificaciones

- Programa recordatorios para cada QR guardado
- Configura días específicos de la semana (Lunes a Domingo)
- Establece hora personalizada para cada notificación
- Las notificaciones se activan automáticamente en los días seleccionados
- Recibe alertas incluso cuando la app está cerrada

## 🔒 Permisos

- **Cámara**: Necesario para escanear códigos QR
- **Notificaciones**: Para recibir recordatorios de asistencia
- **Alarmas exactas**: Para programar notificaciones precisas

## 📦 Estructura del proyecto

```
expo-app/
├── src/
│   ├── screens/
│   │   ├── MainMenuScreen.js       # Menú principal
│   │   ├── ScanQRScreen.js         # Escaneo de QR con cámara
│   │   ├── ManualEntryScreen.js    # Ingreso manual de QR
│   │   ├── SaveQRScreen.js         # Guardar QR con notificaciones
│   │   ├── SavedQRsScreen.js       # Lista de QRs guardados
│   │   └── EditQRScreen.js         # Editar QR existente
│   ├── services/
│   │   ├── StorageService.js       # Gestión de almacenamiento
│   │   └── NotificationService.js  # Gestión de notificaciones
│   ├── context/
│   │   └── AppContext.js           # Estado global de la app
│   ├── navigation/
│   │   └── AppNavigator.js         # Configuración de navegación
│   └── constants/
│       └── colors.js               # Paleta de colores
├── assets/                         # Recursos (iconos, imágenes)
├── app.json                        # Configuración de Expo
├── package.json                    # Dependencias del proyecto
└── App.js                          # Punto de entrada

android/                            # Código nativo Android (generado)
app/                               # Versión Kotlin legacy
```

## 🔄 Flujo de la aplicación

```
Menú Principal
    │
    ├─→ Escanear QR
    │       │
    │       ├─→ QR válido → Guardar QR (con notificaciones) → Mis QRs
    │       └─→ QR inválido → Mensaje de error
    │
    ├─→ Ingreso Manual
    │       │
    │       ├─→ URL válida → Guardar QR (con notificaciones) → Mis QRs
    │       └─→ URL inválida → Mensaje de error
    │
    └─→ Mis QRs
            │
            ├─→ Tocar QR → Abrir en navegador
            ├─→ Editar → Modificar nombre/hora/días → Guardar
            └─→ Eliminar → Confirmar eliminación
```

## 🎯 Validación de QR

La aplicación solo acepta códigos QR que cumplan con:
- URL que comience con: `https://registroasistenciaqr.unab.cl/`
- Formato válido de URL
- No se permiten duplicados (mismo código ya guardado)

## 📱 Versiones

### v1.1 (Actual) - React Native/Expo
- Aplicación multiplataforma con Expo
- Sistema de notificaciones programadas
- Ingreso manual de códigos
- Tema oscuro adaptativo
- Edición de QRs guardados

### v1.0 (Legacy) - Kotlin Native
- Versión original en Kotlin con Jetpack Compose
- Funcionalidad básica de escaneo y almacenamiento

## 👨‍💻 Créditos

- **Idea**: Trickster
- **Desarrollo**: Asistido principalmente por IA (Claude Sonnet 4.5)
- **Repositorio**: https://github.com/juaco323/QR-universidad-REACT-NATIVE

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.

## 🐛 Reporte de errores

Si encuentras algún error o tienes sugerencias, por favor crea un issue en el repositorio de GitHub.

## 🔮 Futuras mejoras

- Sincronización en la nube
- Exportar/importar QRs guardados
- Estadísticas de asistencia
- Widget de acceso rápido
- Soporte para iOS
- Modo offline completo
- Historial de asistencias


