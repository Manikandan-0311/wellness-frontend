import { PERMISSIONS, request, check, RESULTS } from 'react-native-permissions';
import { log } from './Log';
import { Linking, Alert, Platform, PermissionsAndroid, StatusBar } from 'react-native';

export const CameraPermission = async () => {
    const permissionStatus = await check(
        Platform.OS === 'android' ? PERMISSIONS.ANDROID.CAMERA : PERMISSIONS.IOS.CAMERA
    );

    console.log(`Current Camera Permission Status: ${permissionStatus}`);

    if (permissionStatus === RESULTS.GRANTED) {
        // ConsoleLog('Camera permission granted');
        return true;
    } else if (permissionStatus === RESULTS.UNAVAILABLE) {
        // ConsoleLog('Camera permission is unavailable on this device');
        return false;
    } else {
        // ConsoleLog('Camera permission not granted, requesting...');
        const result = await requestCameraPermission();
        if (result === RESULTS.GRANTED) {
            log('Camera Permission granted');
            return true;
        } else {
            log('Camera Permission Denied');
            return false;
        }
    }
};

const requestCameraPermission = async () => {
    console.log('request camera permission');
    try {
        const result = await request(
            Platform.OS === 'android' ? PERMISSIONS.ANDROID.CAMERA : PERMISSIONS.IOS.CAMERA
        );
        // ConsoleLog(`Request Camera Permission Result: ${result}`);
        return result;
    } catch (error) {
        console.log('Error requesting camera permission:', error);
        return RESULTS.DENIED;
    }
};


// export const StoragePermission = async () => {
//     const permissionStatus = await check(
//         Platform.OS === 'android' ? PERMISSIONS.ANDROID.READ_EXTERNAL_STORAGE : PERMISSIONS.IOS.PHOTO_LIBRARY
//     );
//     if (permissionStatus === RESULTS.GRANTED) {
//         return true;
//     } else if (permissionStatus === RESULTS.UNAVAILABLE) {
//         return false;
//     } else {
//         const result = await requestStoragePermission();
//         if (result === RESULTS.GRANTED) {
//             return true;
//         } else {
//             return false;
//         }
//     }
// };

export const StoragePermission = async () => {
    let permission;
  
    if (Platform.OS === 'android') {
      permission = PERMISSIONS.ANDROID.READ_EXTERNAL_STORAGE;
    } else {
      permission = PERMISSIONS.IOS.PHOTO_LIBRARY;
    }
    console.log('PERMISSIONS.IOS.PHOTO_LIBRARY:', PERMISSIONS.IOS.PHOTO_LIBRARY);
console.log('PERMISSIONS.IOS.PHOTO_LIBRARY_ADD_ONLY:', PERMISSIONS.IOS.PHOTO_LIBRARY_ADD_ONLY);

  
    let status = await check(permission);
    console.log('Initial check status:', status);
  
    // If permission unavailable, fallback to ADD_ONLY
    if (Platform.OS === 'ios' && status === RESULTS.UNAVAILABLE) {
      console.log('Fallback to PHOTO_LIBRARY_ADD_ONLY');
      permission = PERMISSIONS.IOS.PHOTO_LIBRARY_ADD_ONLY;
      status = await check(permission);
    }
  
    if (status === RESULTS.GRANTED || status === RESULTS.LIMITED) {
      return true;
    } else if (status === RESULTS.DENIED || status === RESULTS.BLOCKED) {
      const newStatus = await request(permission);
      console.log('Requested permission, got:', newStatus);
      return newStatus === RESULTS.GRANTED || newStatus === RESULTS.LIMITED;
    } else {
      return false;
    }
}

// const requestStoragePermission = async () => {
//     try {
//         const result = await request(
//             Platform.OS === 'android' ? PERMISSIONS.ANDROID.READ_EXTERNAL_STORAGE : PERMISSIONS.IOS.PHOTO_LIBRARY
//         );
//         log(result)
//         return result;
//     } catch (error) {
//         return RESULTS.DENIED;
//     }
// };


const requestStoragePermission = async () => {
    try {
        const permissionType =
            Platform.OS === 'android' && Platform.Version >= 33
                ? PERMISSIONS.ANDROID.READ_MEDIA_IMAGES
                : PERMISSIONS.ANDROID.READ_EXTERNAL_STORAGE;

        const currentStatus = await check(permissionType);
        console.log('currnt status', currentStatus)
        if (currentStatus === RESULTS.GRANTED) {
            return permissionType;
        } else if (currentStatus === RESULTS.DENIED || currentStatus === RESULTS.LIMITED) {
            const result = PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE, PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE)

            if (result === RESULTS.GRANTED) {
                return permissionType;
            } else {
                Alert.alert(
                    'Permission Blocked',
                    'You have blocked this permission. Please enable it in your app settings.',
                    [
                        { text: 'Cancel', style: 'cancel' },
                        {
                            text: 'Open Settings',
                            onPress: () => {
                                Linking.openSettings();
                            },
                        },
                    ]
                );
            }
        } else if (currentStatus === RESULTS.BLOCKED) {
            // Permission is blocked, direct user to app settings
            Alert.alert(
                'Permission Blocked',
                'You have blocked this permission. Please enable it in your app settings.',
                [
                    { text: 'Cancel', style: 'cancel' },
                    {
                        text: 'Open Settings',
                        onPress: () => {
                            Linking.openSettings(); // Opens the app settings
                        },
                    },
                ]
            );
        }
    } catch (error) {
        console.error('Permission Error:', error);
    }
};
