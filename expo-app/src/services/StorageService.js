import AsyncStorage from '@react-native-async-storage/async-storage';
import { NotificationService } from './NotificationService';

const STORAGE_KEY = 'qr_storage_list';
const MAX_QR_COUNT = 20;

export const SaveQRResult = {
    Success: 'Success',
    Duplicate: 'Duplicate',
    LimitReached: 'LimitReached',
    InvalidURL: 'InvalidURL',
};

const VALID_QR_PREFIX = "https://registroasistenciaqr.unab.cl";

const isValidUNABQR = (url) => {
    return url && url.startsWith(VALID_QR_PREFIX);
};

export const StorageService = {
    getAllQRs: async () => {
        try {
            const json = await AsyncStorage.getItem(STORAGE_KEY);
            return json ? JSON.parse(json) : [];
        } catch (e) {
            console.error('Error getting QRs', e);
            return [];
        }
    },

    saveQR: async (qr) => {
        try {
            if (!isValidUNABQR(qr.link)) {
                return SaveQRResult.InvalidURL;
            }

            const currentList = await StorageService.getAllQRs();

            if (currentList.length >= MAX_QR_COUNT) {
                return SaveQRResult.LimitReached;
            }

            if (currentList.some(item => item.link === qr.link)) {
                return SaveQRResult.Duplicate;
            }

            const newList = [...currentList, qr];
            await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newList));

            // Schedule notification if enabled
            if (qr.notifications && qr.notifications.length > 0 && qr.notifications[0].enabled) {
                const notification = qr.notifications[0];
                const classDate = new Date(notification.classTime);

                // Calculate next occurrence of the day
                const days = ['SUNDAY', 'MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY'];
                const targetDayIndex = days.indexOf(notification.dayOfWeek);
                const now = new Date();
                const currentDayIndex = now.getDay();

                let daysUntilTarget = targetDayIndex - currentDayIndex;
                if (daysUntilTarget <= 0) {
                    daysUntilTarget += 7;
                }

                const nextClassDate = new Date(now);
                nextClassDate.setDate(now.getDate() + daysUntilTarget);
                nextClassDate.setHours(classDate.getHours(), classDate.getMinutes(), 0, 0);

                // Subtract 5 minutes
                const notificationTime = new Date(nextClassDate.getTime() - 5 * 60 * 1000);

                // If the calculated time is in the past (e.g. class is later today but 5 mins before was passed), schedule for next week
                if (notificationTime < now) {
                    notificationTime.setDate(notificationTime.getDate() + 7);
                }

                await NotificationService.scheduleNotification(
                    'Recordatorio de Clase',
                    `Tu clase de ${qr.name} comienza en 5 minutos`,
                    { date: notificationTime } // Schedule once for the next occurrence
                );

                // Note: For recurring weekly notifications, we would need a different trigger strategy
                // or re-schedule after each notification. For simplicity and reliability in this scope,
                // we schedule the next upcoming one. To make it recurring weekly:
                // trigger: { hour: ..., minute: ..., weekday: ... }
                // But we need to adjust for the -5 minutes offset.

                const triggerDate = new Date(classDate.getTime() - 5 * 60 * 1000);
                const triggerHour = triggerDate.getHours();
                const triggerMinute = triggerDate.getMinutes();
                // Expo Notifications weekday is 1-7 (Sunday-Saturday)
                const expoWeekday = targetDayIndex + 1;

                await NotificationService.scheduleNotification(
                    'Recordatorio de Clase',
                    `Tu clase de ${qr.name} comienza en 5 minutos`,
                    {
                        hour: triggerHour,
                        minute: triggerMinute,
                        weekday: expoWeekday,
                        repeats: true
                    }
                );
            }

            return SaveQRResult.Success;
        } catch (e) {
            console.error('Error saving QR', e);
            return SaveQRResult.Error;
        }
    },

    deleteQR: async (id) => {
        try {
            const currentList = await StorageService.getAllQRs();
            const newList = currentList.filter(item => item.id !== id);
            // Re-index positions if needed, though simple filter is usually enough
            const reindexedList = newList.map((item, index) => ({ ...item, position: index }));
            await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(reindexedList));
        } catch (e) {
            console.error('Error deleting QR', e);
        }
    },

    updateQR: async (updatedQR) => {
        try {
            const currentList = await StorageService.getAllQRs();
            const index = currentList.findIndex(item => item.id === updatedQR.id);
            if (index !== -1) {
                currentList[index] = updatedQR;
                await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(currentList));
            }
        } catch (e) {
            console.error('Error updating QR', e);
        }
    },

    linkExists: async (link) => {
        const currentList = await StorageService.getAllQRs();
        return currentList.some(item => item.link === link);
    },

    clearAll: async () => {
        await AsyncStorage.removeItem(STORAGE_KEY);
    }
};
