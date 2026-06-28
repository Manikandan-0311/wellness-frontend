import React, { useEffect } from "react";
import { getData, setData } from "./Storage";
import { useTranslation } from "react-i18next";
import { useNavigation } from "@react-navigation/native";
import messaging from '@react-native-firebase/messaging';
import notifee, { AndroidImportance, AndroidStyle, EventType } from '@notifee/react-native';
import { InteractionManager } from "react-native";
import { Api } from "../Networks/API";
import SpInAppUpdates from "sp-react-native-in-app-updates";
import { checkForUpdates } from "./checkForUpdates";
const SetInitialData = () => {
    const { t, i18n } = useTranslation();
    const navigation = useNavigation();

    useEffect(() => {
        const initialize = async () => {
            const languageKey = await getData("languageKey");
            if (languageKey) {
                i18n.changeLanguage(languageKey);
            } else {
                i18n.changeLanguage("en");
            }
        };
        initialize();
        // checkUpdateAndLogin();
    }, []);

    useEffect(() => {

        fetchData();
    }, []);
    async function fetchData() {
        if (__DEV__) {
            console.log('Skipping in-app update check in development mode');
            const login = await getData("LoginResponse");
            if (login?.isNewLogin === true || login == null) {
                navigation.navigate("StartupScreen");
            } else {
                navigation.navigate("BottomNavigation");
            }
            return;
        }
        const inAppUpdates = new SpInAppUpdates(false);
        try {
            await inAppUpdates.checkNeedsUpdate().then(async (result) => {
                if (result.shouldUpdate) {
                    checkForUpdates();
                } else {
                    const login = await getData("LoginResponse");
                    if (login?.isNewLogin === true || login == null) {
                        navigation.navigate("StartupScreen");
                    } else {
                        navigation.navigate("BottomNavigation");
                    }
                }
            });
        } catch (error) {
            if (error?.message?.includes('ERROR_APP_NOT_OWNED')) {
                console.error('App not owned - install from Play Store to enable updates');
                console.error('Install app from Play Store to receive updates');
            } else {
                console.error('Error checking update. Try again later.');
            }
        }
    }

    useEffect(() => {
        initializeFCM();
    }, []);

    const initializeFCM = async () => {
        await notifee.requestPermission();
        const token = await messaging().getToken();
        console.log("FCM Token:", token);
        await messaging().subscribeToTopic("slogans");
        setData(t, "fcmToken", token);
    };
    useEffect(() => {
        messaging().setBackgroundMessageHandler(async remoteMessage => {
            console.log("Background message:", remoteMessage);
            const { notification, data } = remoteMessage;
            const imageUrl = notification?.android?.imageUrl || notification?.image;
            if (notification) {
                await onDisplayNotification(notification.title, notification.body, imageUrl, data);
            }
        });

        messaging().getInitialNotification().then(remoteMessage => {
            if (remoteMessage) {
                console.log("Opened from quit state:", remoteMessage.notification);
                InteractionManager.runAfterInteractions(() => {
                    handleNotificationData(remoteMessage);
                });
            }
        });

        messaging().onNotificationOpenedApp(remoteMessage => {
            if (remoteMessage) {
                console.log("Opened from background state:", remoteMessage.notification);
                InteractionManager.runAfterInteractions(() => {
                    handleNotificationData(remoteMessage);
                });
            }
        });
        notifee.onForegroundEvent((Event) => {
        });

        notifee.onBackgroundEvent(async (event) => {
        });

        messaging().onMessage(async remoteMessage => {
            console.log("Foreground message received:", remoteMessage);
            const { notification, data } = remoteMessage;
            const imageUrl = notification?.android?.imageUrl || notification?.image;
            if (notification) {
                await onDisplayNotification(notification.title, notification.body, imageUrl, data);
            }
        });

        return () => {
            // unsubscribeMessage();
            // unsubscribeNotifee();
        };
    }, []);

    async function onDisplayNotification(title, message, imageUri, data) {
        const channelId = await notifee.createChannel({
            id: "Beam",
            name: "Beam Notification Channel",
            importance: AndroidImportance.HIGH,
            sound: "pushnotification",
            vibration: true,
            vibrationPattern: [500, 1500, 500, 1500],
        });

        await notifee.displayNotification({
            title: title,
            body: message,
            data: data,
            android: {
                channelId,
                importance: AndroidImportance.HIGH,
                // smallIcon: 'beamLogo',
                pressAction: { id: "default" },
                sound: "pushnotification.wav",
                vibration: true,
                vibrationPattern: [500, 1500, 500, 1500],
                style: imageUri
                    ? {
                        type: AndroidStyle.BIGPICTURE,
                        picture: Api.baseUrl + 'EpisodeImages/' + imageUri,
                    }
                    : undefined,
            },
            ios: {
                sound: 'default',
                attachments: imageUri
                    ? [
                        {
                            url: `${Api.baseUrl}EpisodeImages/${encodeURIComponent(imageUri)}`
                        }
                    ]
                    : undefined,
            }

        });
    }

    const handleNotificationData = (remoteMessage) => {
        const data = remoteMessage.data;
        if (data?.screen) {
            console.log("Navigating to:", data.screen);
            navigation.navigate(data.screen, {
                categoryId: data.categoryId,
                subCategoryId: data.subcategoryId,
                episodeId: data.episodeId,
                screen: null
            });
        }
    };

    return null;
};

export default SetInitialData;
