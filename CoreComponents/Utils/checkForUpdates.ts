import SpInAppUpdates, {
    IAUUpdateKind,
    StartUpdateOptions,
    IAUInstallStatus,
  } from "sp-react-native-in-app-updates";
  import { Platform, Alert, Linking, BackHandler } from "react-native";
  import Toast from 'react-native-simple-toast';
  
  const toastMessage = (message: any) => {
    Toast.show(message, Toast.SHORT);
  }
  
  export const checkForUpdates = async () => {
    const inAppUpdates = new SpInAppUpdates(
      false// isDebug
    );
    // curVersion is optional if you don't provide it will automatically take from the app using react-native-device-info
    try {
      const updateCheckOptions = Platform.OS === "ios" ? { country: 'in' } : {};
  
      await inAppUpdates.checkNeedsUpdate(updateCheckOptions).then((result) => {
        try {
  
          if (result.shouldUpdate) {
  
            let updateOptions: StartUpdateOptions = {};
            if (Platform.OS === "android") {
              updateOptions = {
                updateType: IAUUpdateKind.IMMEDIATE,
              };
            }
            if (Platform.OS === "ios") {
              Alert.alert(
                "Update available\n",
                "Good news! A new version of the app is ready for you. Please update to get the best experience and latest features.",
                [
                  // { text: "Cancel", onPress: () => {
                  //   RNExitApp.exitApp();
                  // } },
                  {
                    text: "Update", onPress: () => {
                      const appStoreUrl = "https://apps.apple.com/in/app/nh-assetoptima/id6503581260"; // Replace with your App Store URL
                      Linking.openURL(appStoreUrl).catch((err) =>
                        console.error("Failed to open App Store", err)
                      );
                    }
                  }
                ]
              );
            }
  
            inAppUpdates.addStatusUpdateListener((downloadStatus) => {
              if (downloadStatus.status === IAUInstallStatus.DOWNLOADED) {
                toastMessage("New version downloaded successfully!");
                inAppUpdates.installUpdate();
                inAppUpdates.removeStatusUpdateListener((finalStatus) => {
                });
              }
            });
            inAppUpdates.startUpdate(updateOptions);
          }
        } catch (error) {
          toastMessage('Error in downloading update. Try manually')
        }
      });
    } catch (error) {
      toastMessage('Error in downloading update. Try again later')
    }
  };