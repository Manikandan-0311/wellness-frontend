// IMAGE BACKGROUND
{/* <ImageBackground style={{ height: '100%', width: '100%', }} source={loginBackground}></ImageBackground> */ }


// GRADIENT BACKGROUND
{/* <LinearGradient colors={['#EFBF36', '#ffe561',]}
    start={{ x: 1, y: 0 }}
    end={{ x: 0, y: 1 }}
    style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        height: dimensions.window.height,
        width: dimensions.window.width,
    }}></LinearGradient> */}


// FIND DEVICE LOCALE
// Intl.DateTimeFormat().resolvedOptions().locale


// FIND IF LOCATION IS ENABLED OR NOT
// import DeviceInfo, { isLocationEnabled } from 'react-native-device-info';
// await isLocationEnabled()


//LOGIN SCREEN - MOBILE NUMBER TEXT INPUT
{/* <TextInput
    label={<Text style={{ color: isDarkTheme ? darkTheme.textInputLabel : lightTheme.textInputLabel }}>{t('mobileNumber')}</Text>}
    value={formData.mobileNumber}
    keyboardType='numeric'
    onChangeText={(value) => {
        handleInputChange('rawMobileNumber', value);
    }}
    // onBlur={handleEmailBlur}
    style={{
        width: '90%',
        borderRadius: 5,
        marginTop: 10,
        marginBottom: 20,
        marginStart: 20,
        marginEnd: 20,
        alignSelf: 'center',
        backgroundColor: 'transparent',

    }}
    accessible accessibilityLabel="Input your Mobile Number" accessibilityRole="text"
    returnKeyType="next"
    onSubmitEditing={() => console.log('hg')}
    mode="flat"
    textColor={isDarkTheme?darkTheme.primaryText:lightTheme.primaryText}
    activeUnderlineColor={isDarkTheme ? darkTheme.textInputActiveUnderline : lightTheme.textInputActiveUnderline}
    left={<TextInput.Icon icon={mobileNumber} iconColor={isDarkTheme ? darkTheme.textInputIconColor : lightTheme.textInputIconColor} />}
    iconColor={isDarkTheme ? darkTheme.textInputTextColor: lightTheme.textInputTextColor}
// error={!isValidEmail && emailId !== ''}
></TextInput> */}


//PASSWORD REGEX
// const handlePasswordChange = (password) => {
//     const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

//     setFormData((prev) => ({
//         ...prev,
//         password,
//         passwordErrTxt: passwordRegex.test(password)
//             ? '' // Valid password
//             : 'Password must be at least 8 characters, include 1 uppercase, 1 lowercase, 1 number, and 1 special character.',
//     }));
// };


// Alert
// Alert.alert(
//     "Error",
//     "Passwords do not match!",
//     [
//         { text: "OK", onPress: () => console.log("OK Pressed") }
//     ],
//     { cancelable: true }
// );


//PROJECT BUID NUMBER
// const buildNumber = DeviceInfo.getVersion();


//OLD TOAST METHOD(iOS issue in overlaping)
// import { Toast as AntToast, Icon } from '@ant-design/react-native';  // Ant Design Toast
// import Toast from 'react-native-simple-toast';

// export const showToast = (t, content, type) => {
//     if (type) {
//         if (type === 'success') {
//             AntToast.success({ content: t(content), duration: 2, position: 'bottom', mask: false });
//         } else if (type === 'fail') {
//             AntToast.fail({ content: t(content), duration: 2, position: 'bottom', mask: false });
//         } else if (type === 'loading') {
//             AntToast.loading({ content: t(content), duration: 2, position: 'bottom', mask: false });
//         } else if (type === 'offline') {
//             AntToast.offline({ content: t(content), duration: 2, position: 'bottom', mask: false });
//         } else if (type === 'info') {
//             AntToast.info({ content: t(content), duration: 2, position: 'bottom', mask: false, icon: <Icon name="info-circle" size={35} style={{ color: 'white', textAlign: 'center', textAlignVertical: 'center' }} /> });
//         } else if (type === 'navToast') {
//             Toast.show(t(content), Toast.SHORT);
//         } else {
//             AntToast.show({ content: t(content), duration: 2, position: 'bottom', mask: false });
//         }
//     } else {
//         AntToast.show({ content: t(content), duration: 2, position: 'bottom', mask: false });
//     }

// };

// TO VERIFY THE MOBILE NUMBER FORMAT
// if ((isPossiblePhoneNumber(formData.mobileNumber, formData.countryCode)) && (isValidPhoneNumber(formData.mobileNumber, formData.countryCode))) {
//     handleInputChange('isValidMobileNumber', true);
//     handleInputChange('mobileNumberErrTxt', '');
// } else {
//     handleInputChange('isValidMobileNumber', false)
//     handleInputChange('mobileNumberErrTxt', 'Invalid Mobile Number / Invalid Number Format')
// }
 
// CHANGE LANGUAGE ICON - APPBAR
 
{/* <Appbar.Action
    icon={language}
    accessible
    // iconColor={sharedTheme.white}
    size={30}
    onPress={() => navigation.navigate('ChangeLanguage')}
    style={{ display: formData.isUserIdAvailable ? 'flex' : 'none' }}
/>  */}