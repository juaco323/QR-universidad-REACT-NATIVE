import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';
import Constants from 'expo-constants';

Notifications.setNotificationHandler({
    handleNotification: async () => ({
        shouldShowAlert: true,
        shouldPlaySound: true,
        shouldSetBadge: false,
    }),
});

export const NotificationService = {
    registerForPushNotificationsAsync: async () => {
        try {
            // Check if we are in Expo Go
            const isExpoGo = Constants.appOwnership === 'expo';

            if (Platform.OS === 'android' && !isExpoGo) {
                try {
                    await Notifications.setNotificationChannelAsync('default', {
                        name: 'default',
                        importance: Notifications.AndroidImportance.MAX,
                        vibrationPattern: [0, 250, 250, 250],
                        lightColor: '#FF231F7C',
                    });
                } catch (e) {
                    console.warn("Error setting notification channel:", e);
                }
            } else if (isExpoGo) {
                console.log("Skipping notification channel setup in Expo Go to prevent crashes.");
            }

            // Only request permissions, do NOT try to get a push token
            const { status: existingStatus } = await Notifications.getPermissionsAsync();
            let finalStatus = existingStatus;
            if (existingStatus !== 'granted') {
                const { status } = await Notifications.requestPermissionsAsync();
                finalStatus = status;
            }

            return finalStatus === 'granted';
        } catch (e) {
            console.warn("Error in registerForPushNotificationsAsync:", e);
            return false;
        }
    },

    scheduleNotification: async (title, body, trigger) => {
        try {
            return await Notifications.scheduleNotificationAsync({
                content: {
                    title: title,
                    body: body,
                    sound: true,
                },
                trigger,
            });
        } catch (e) {
            console.warn("Error scheduling notification:", e);
        }
    },

    cancelNotification: async (notificationId) => {
        try {
            await Notifications.cancelScheduledNotificationAsync(notificationId);
        } catch (e) {
            console.warn("Error canceling notification:", e);
        }
    },

    cancelAllNotifications: async () => {
        try {
            await Notifications.cancelAllScheduledNotificationsAsync();
        } catch (e) {
            console.warn("Error canceling all notifications:", e);
        }
    },

    getAllScheduledNotifications: async () => {
        try {
            return await Notifications.getAllScheduledNotificationsAsync();
        } catch (e) {
            console.warn("Error getting notifications:", e);
            return [];
        }
    }
};
