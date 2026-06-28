import React, { useState, useEffect, useRef } from "react";
import { Image, ScrollView, StatusBar, Dimensions, ImageBackground, useColorScheme, Keyboard, BackHandler, Platform, SafeAreaView, Text, View, TouchableOpacity, Button } from "react-native";
import { TextInput, Appbar, MD2LightTheme } from "react-native-paper";
import { useTheme } from "../../ContextProviders/ThemeContext";
import DeviceInfo from 'react-native-device-info';
import { useNavigation } from "@react-navigation/native";
import password from '../../Images/password.png'
import beamLogoHeartPieceWhite from '../../Images/beamLogoHeartPieceWhite.png'
import passwordOff from '../../Images/eye.png'
import passwordOn from '../../Images/view.png'
import { useTranslation } from "react-i18next";
import { showToast } from "../../Utils/ToastMessage";
import { lightTheme, darkTheme, sharedTheme } from "../../Theme/Themes";
import { Api, postAxiosWithHeader, postAxiosWithoutHeader } from "../../Networks/API";
import emailIcon from "../../Images/email.png";
import { getData, setData } from "../../Utils/Storage";
import { GetContrastRatio } from "../../Utils/ContrastRatio";
import AwesomeButton from 'react-native-really-awesome-button';
import ProgressBar from '../../Utils/ProgressBar'
import { Provider } from "react-native-paper";
import GoogleAuth from '../TestingScreens/GoogleAuth.js'
import { Pressable } from "react-native-gesture-handler";
import LottieView from "lottie-react-native";
import { handleApiError } from "../../Utils/HandleAPIErrors.js";
import CustomAlert from "../../Utils/CustomAlert.js";
import appleAuth from "@invertase/react-native-apple-authentication";

const LoginScreen = () => {
    const windowDimensions = Dimensions.get('window');
    const screenDimensions = Dimensions.get('screen');

    const [dimensions, setDimensions] = useState({
        window: windowDimensions,
        screen: screenDimensions,
    });
    const navigation = useNavigation();
    const { theme, toggleTheme } = useTheme();
    const buildNumber = DeviceInfo.getVersion();
    const [loading, setLoading] = useState(false);
    const textColor = GetContrastRatio('#6E3C99');
    const [formData, setFormData] = useState({
        'mobileNumber': '', 'formattedMobileNumber': '', 'rawMobileNumber': '', 'password': '', 'isPasswordVisible': false, 'isValidMobileNumber': false,
        'isMobileInputFocused': false, 'countryCallingCode': '', 'countryCode': '+91', 'mobileNumberErrTxt': '', 'isButtonDisabled': true,
        'fcmToken': '', 'isValidEmail': true, 'email': '', 'modelVisible': false, 'modelTitle': '', 'modelCaontent': '', 'isUserIdAvailable': false,
        'isValidPassword': false, 'ispasswordLeftContent': '', 'ispasswordattempt': false
    })
    const { t } = useTranslation();
    const passwordRef = useRef(null);
    const { signIn, showModal, setShowModal } = GoogleAuth();


    const handleInputChange = (key, value) => {
        setFormData((prev) => ({ ...prev, [key]: value }));
    };

    const theme1 = useColorScheme();
    const isDarkTheme = theme1 === 'dark';
    const emailRef = useRef(null);

    useEffect(() => {
        const handleValidateClose = () => {
            navigation.goBack;
            return true;
        };

        const handler = BackHandler.addEventListener(
            'hardwareBackPress',
            handleValidateClose,
        );

        const checkForUserIdAvailability = async () => {
            handleInputChange('isUserIdAvailable', await getData('userId') <= 0 ? false : true);
        }

        checkForUserIdAvailability();

        return () => handler.remove();
    }, []);

    useEffect(() => {
        handleInputChange('isButtonDisabled', (formData.email === '' || formData.password === '') ? true : false)
        if (formData.mobileNumber === '') {
            handleInputChange('isValidMobileNumber', true)
            handleInputChange('mobileNumberErrTxt', '');
        }
    }, [formData.email, formData.password]);

    const handleLoginProcess = async () => {
        const email = formData.email.trim();
        const gmailRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;
        if (formData.email && formData.password) {
            setLoading(true)
            const params = {
                emailId: formData.email,
                password: formData.password,
                active: true,
            }

            try {
                const response = await postAxiosWithoutHeader(Api.baseUrl, Api.userAuthentication, params);
                const data = response.data;
                if (data.success == true) {
                    showToast(t, data.message, 'navToast');
                    await setData(t, 'userId', data.responseData.userId);
                    await setData(t, 'LoginResponse', data.responseData);
                    await setData(t, 'authorizedToken', data.responseData.mobileToken)

                    // if (data.responseData.mobileToken && await getData('fcmToken')) {
                    const param = {
                        fcmToken: await getData('fcmToken'),
                        userId: data.responseData.userId,
                        active: true,
                        pwdFailCount:5
                    }

                    const headers = {
                        'authorizedToken': data.responseData.mobileToken
                    }

                    try {
                        const response = await postAxiosWithHeader(Api.baseUrl, Api.saveOrUpdate, param, headers);
                        const data1 = response.data;
                        if (data1.success == true) {
                            if (data.responseData.isNewLogin) {
                                setLoading(false)
                                navigation.navigate('FeaturesScreen');
                            } else {
                                setLoading(false)
                                navigation.navigate('BottomNavigation');
                            }
                        } else {
                            showToast(t, 'UserDetailsMismatchPleaseContactAdmin', 'navToast')
                        }
                    } catch (error) {
                        setLoading(false);
                        handleApiError(error, t);
                    }
                    // }
                } else {
                    console.log('logindata', data);
                    setLoading(false)
                    showToast(t, data.message, 'navToast');

                    if (data.message == 'AccountLockedDueTOTooManyFailedLoginAttempts') {
                        showToast(t, 'otpSendTOEmail', 'navToast')
                        navigation.navigate('ForgotPassword', { emailId: formData.email });
                    } else {
                        setFormData(preState => ({
                            ...preState, ispasswordLeftContent: data.responseData, ispasswordattempt: true
                        }))
                    }
                }
            } catch (error) {
                setLoading(false);
                handleApiError(error, t);
            } finally {
                setLoading(false)
            }
        } else if (email == '') {
            showToast(t, 'emailRequired', 'navToast');
            return;
        } else if (!gmailRegex.test(email)) {
            showToast(t, 'invalidGmail', 'navToast');
            return;
        } else if (email.length > 45) {
            showToast(t, 'emailIdIsTooLong', 'navToast')
            return;
        } else if (formData.password.length > 20) {
            showToast(t, 'passwordIsTooLong', 'navToast')
            return;
        } else if (formData.password == '') {
            showToast(t, 'passwordIdMandatory', 'navToast')
            return;
        } else {
            setLoading(false)
            showToast(t, 'pleaseFillEmailIdAndPassword', 'navToast')
        }
    }

    const validateEmail = (email) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    const handlePasswordChange = (password) => {
        const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@!%*?&.,:;{}()|<>#~`^+-_="'[\]\\]{8,}$/;
        if (passwordRegex.test(password)) {
            handleInputChange('isValidPassword', true)
        } else {
            handleInputChange('isValidPassword', false)
        }
    };

    async function onAppleButtonPress() {
        console.log('AppleAuth.isSupported:', appleAuth.isSupported);
        try {
            const appleAuthRequestResponse = await appleAuth.performRequest({
                requestedOperation: appleAuth.Operation.LOGIN,
                // Note: it appears putting FULL_NAME first is important, see issue #293
                requestedScopes: [appleAuth.Scope.FULL_NAME, appleAuth.Scope.EMAIL],
            });
            console.log('apple request', appleAuthRequestResponse)
            // get current authentication state for user
            // /!\ This method must be tested on a real device. On the iOS simulator it always throws an error.
            const credentialState = await appleAuth.getCredentialStateForUser(appleAuthRequestResponse.user);

            // use credentialState response to ensure the user is authenticated
            if (credentialState === appleAuth.State.AUTHORIZED) {
                // user is authenticated
            }
        } catch (error) {
            console.log(error)
        }
    }

    return (
        <>
            <Provider>
                <ImageBackground
                    source={require('../../Images/loginBackground.png')}
                    resizeMode="stretch"
                    style={{
                        flex: 1,
                        width: dimensions.window.width,
                        height: dimensions.window.height,
                    }}>
                    <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.4)' }}>
                        <SafeAreaView style={{ flex: 1 }}>
                            <StatusBar
                                backgroundColor={
                                    Platform.OS === 'android'
                                        ? isDarkTheme
                                            ? darkTheme.primary
                                            : lightTheme.primary
                                        : 'transparent'
                                }
                                barStyle={'light-content'}
                            />
                            <Appbar.Header style={{
                                backgroundColor: 'transparent',
                                position: 'absolute',
                                top: 0,
                                left: 0,
                                right: 0,
                                zIndex: 10,
                            }}>
                                <Pressable onPress={() => navigation.navigate("ChangeLanguage")}>
                                    <LottieView
                                        source={require('../../Utils/LottieAnimations/changeLanguage.json')}
                                        autoPlay
                                        loop
                                        style={{
                                            width: 130,
                                            height: 100,
                                            marginLeft: -30,
                                            display: formData.isUserIdAvailable ? 'flex' : 'none'
                                        }}
                                    />
                                </Pressable>
                            </Appbar.Header>

                            <View style={{ flex: 1, paddingTop: 40, paddingBottom: 60 }}>
                                <ScrollView contentContainerStyle={{ alignItems: 'center' }} showsVerticalScrollIndicator={false}>
                                    <Image
                                        accessible
                                        accessibilityLabel="Beam Logo"
                                        source={beamLogoHeartPieceWhite}
                                        style={{
                                            height: 120,
                                            width: 120,
                                            borderRadius: 10,
                                            marginTop: 40,
                                        }}
                                    />

                                    <Text
                                        accessible
                                        accessibilityLabel="Step into the world of Beam !"
                                        maxFontSizeMultiplier={1}
                                        allowFontScaling
                                        adjustsFontSizeToFit
                                        style={{
                                            fontSize: 26,
                                            textAlign: 'center',
                                            color: textColor,
                                            marginTop: '5%',
                                            fontFamily: 'Poppins-Italic',
                                            fontWeight: 'bold',
                                        }}>
                                        {t('stepIntoTheWorldOfBeam')}
                                    </Text>

                                    <Text
                                        accessible
                                        accessibilityLabel="Login to your Account"
                                        maxFontSizeMultiplier={1}
                                        allowFontScaling
                                        adjustsFontSizeToFit
                                        style={{
                                            fontSize: 21,
                                            textAlign: 'center',
                                            color: textColor,
                                            marginTop: '6%',
                                            fontFamily: 'Poppins-Bold',
                                            fontWeight: 'bold',
                                        }}>
                                        {t('loginToYourAccount')}
                                    </Text>

                                    <TextInput
                                        ref={emailRef}
                                        focusable
                                        accessible
                                        accessibilityLabel="Email Id"
                                        label={<Text style={{
                                            color: formData.isValidEmail ? "rgba(255, 255, 255, 0.7)" : 'red',
                                            fontFamily: 'Poppins-Italic'
                                        }}>{t('emailId')}</Text>}
                                        value={formData.email}
                                        onChangeText={(text) => {
                                            const filteredText = text.replace(/[<>{}()\[\]&'\"*!;]/g, '');
                                            handleInputChange('email', filteredText);
                                            handleInputChange('isValidEmail', true);
                                            if (text !== filteredText) {
                                                showToast(t, 'forbiddenChars', 'navToast')
                                            }
                                        }}
                                        style={{
                                            width: "90%",
                                            borderRadius: 5,
                                            marginTop: '10%',
                                            alignSelf: "center",
                                            backgroundColor: "transparent",
                                            color: textColor,
                                            fontFamily: 'Poppins-Italic'
                                        }}
                                        underlineColor={formData.isValidEmail ? 'white' : 'red'}
                                        underlineStyle={{ borderWidth: formData.isValidEmail ? 0.1 : 0.6, borderColor: formData.isValidEmail ? lightTheme.orange : 'red' }}
                                        mode="flat"
                                        left={<TextInput.Icon icon={emailIcon} iconColor={formData.isValidEmail ? sharedTheme.white : 'red'} />}
                                        activeUnderlineColor={lightTheme.orange}
                                        keyboardType="email-address"
                                        textColor={textColor}
                                        returnKeyType="next"
                                        onBlur={() => {
                                            if (formData.email !== '') {
                                                handleInputChange('isValidEmail', validateEmail(formData.email));
                                            }
                                            // else if (formData.email == '') {
                                            //     showToast(t, 'emailRequired', 'navToast');
                                            // } else if (formData.email.length > 45) {
                                            //     showToast(t, 'emailIdIsTooLong', 'navToast')
                                            // }
                                        }}
                                        onSubmitEditing={() => {
                                            const email = formData.email.trim();
                                            const gmailRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;

                                            if (email == '') {
                                                showToast(t, 'emailRequired', 'navToast');
                                            } else if (!gmailRegex.test(email)) {
                                                showToast(t, 'invalidGmail', 'navToast');
                                            } else if (email.length > 45) {
                                                showToast(t, 'emailIdIsTooLong', 'navToast')
                                            } else {
                                                passwordRef.current.focus()
                                            }
                                        }}
                                    />

                                    <Text maxFontSizeMultiplier={1} allowFontScaling adjustsFontSizeToFit
                                        style={{
                                            textShadowColor: 'black',
                                            fontSize: 13, color: sharedTheme.error, margin: 5, textAlign: 'left', fontWeight: 900, display: formData.isValidEmail == false ? 'flex' : 'none'
                                        }}>{'Invalid Email Format'}</Text>

                                    <TextInput
                                        ref={passwordRef}
                                        label={<Text maxFontSizeMultiplier={1} allowFontScaling adjustsFontSizeToFit style={{
                                            color: "rgba(255, 255, 255, 0.7)", fontFamily: 'Poppins-Italic'
                                        }}>{t('password')}</Text>}
                                        value={formData.password}
                                        secureTextEntry={!formData.isPasswordVisible}
                                        onChangeText={(value) => {
                                            handleInputChange('password', value);
                                            handlePasswordChange(value);

                                        }}
                                        underlineColor="white"
                                        style={{
                                            width: '90%',
                                            borderRadius: 5,
                                            marginTop: '5%',
                                            color: 'green',
                                            marginStart: 20,
                                            marginEnd: 20,
                                            alignSelf: 'center',
                                            backgroundColor: 'transparent',
                                            marginBottom: '8%'
                                        }}
                                        textColor={textColor}
                                        accessibilityLabel="Password"
                                        focusable
                                        accessible
                                        // accessible accessibilityLabel="Input your password" accessibilityRole="text"
                                        // returnKeyType="next"
                                        onSubmitEditing={() => {
                                            if (formData.password.length > 20) {
                                                showToast(t, 'passwordIsTooLong', 'navToast')
                                            } else if (formData.password == '') {
                                                showToast(t, 'passwordIdMandatory', 'navToast')
                                            }
                                            Keyboard.dismiss();
                                        }}
                                        mode="flat"
                                        activeUnderlineColor={lightTheme.orange}
                                        left={<TextInput.Icon icon={password} iconColor={sharedTheme.white} />}
                                        right={<TextInput.Icon icon={formData.isPasswordVisible ? passwordOn : passwordOff} size={25} iconColor={sharedTheme.white} onPress={() => {
                                            Keyboard.dismiss();
                                            handleInputChange('isPasswordVisible', !formData.isPasswordVisible)
                                        }} />}
                                        iconColor={isDarkTheme ? darkTheme.textInputTextColor : lightTheme.textInputTextColor}
                                    ></TextInput>
                                    <View style={{
                                        backgroundColor: 'rgba(255,255,255,0.85)', borderRadius: 5, marginBottom: '5%', marginTop: '2%'
                                    }}>
                                        <Text maxFontSizeMultiplier={1} allowFontScaling adjustsFontSizeToFit
                                            style={{
                                                textShadowColor: 'black',
                                                fontSize: 13, color: sharedTheme.error, margin: 5, textAlign: 'center', fontWeight: 900, display: formData.ispasswordattempt == true ? 'flex' : 'none'
                                            }}>{formData.ispasswordLeftContent}</Text>
                                    </View>

                                    <AwesomeButton
                                        width={200}
                                        height={60}
                                        borderRadius={10}
                                        raiseLevel={6}
                                        backgroundColor={formData.isButtonDisabled ? sharedTheme.buttonDisabled : darkTheme.statusBar}
                                        backgroundDarker={formData.isButtonDisabled ? sharedTheme.buttonDisabledDarker : lightTheme.statusBar}
                                        onPress={() => handleLoginProcess()}
                                        disabled={formData.isButtonDisabled}
                                    >
                                        <Text style={{ color: formData.isButtonDisabled ? sharedTheme.buttonDisabledText : lightTheme.statusBar, fontWeight: 'bold', fontSize: 20 }}>{t('login')}</Text>
                                        <Image source={require('../../Images/chevron-right.png')} style={{ height: 35, width: 35, right: -15, tintColor: !formData.isButtonDisabled ? sharedTheme.black : lightTheme.statusBar }} />
                                    </AwesomeButton>

                                    {/* <Text style={{ marginTop: 8, marginBottom: -8 }}>—————————— Or Continue Using ——————————</Text> */}

                                    <TouchableOpacity style={{ margin: 15, flexDirection: 'row', width: '70%', alignSelf: 'center', justifyContent: 'space-evenly', backgroundColor: sharedTheme.black, borderRadius: 30, padding: 10, alignContent: 'space-between', }} onPress={() => { signIn() }} >
                                        <Image source={require('../../Images/google.png')} style={{ height: 35, width: 35, }} />
                                        <Text style={{ fontFamily: 'Poppins-Bold', fontWeight: '500', color: sharedTheme.white, fontSize: 18, textAlign: 'center', alignSelf: 'center' }}>{t('signInWithGoodle')}</Text>
                                    </TouchableOpacity>

                                    <View style={{ display: Platform.OS === 'ios' ? 'flex' : 'none' }}>
                                        {/* <AppleButton
                                            buttonStyle={AppleButton.Style.WHITE}
                                            buttonType={AppleButton.Type.SIGN_IN}
                                            style={{
                                                width: 160, // You must specify a width
                                                height: 45, // You must specify a height
                                            }}
                                            onPress={() => onAppleButtonPress()}
                                        /> */}
                                        <Button
                                            title="Sign in with Apple"
                                            onPress={onAppleButtonPress}
                                        />
                                    </View>
                                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', display: 'flex', width: '100%', marginStart: 15, marginEnd: 15, alignItems: 'center', alignContent: 'center', textAlign: 'center', alignSelf: 'center', marginTop: '7%' }}>
                                        <Text accessible accessibilityLabel="Forgot Password" accessibilityRole="text" accessibilityHint="Click to change your password" maxFontSizeMultiplier={1} allowFontScaling adjustsFontSizeToFit style={{ fontSize: 15, textAlign: 'center', color: textColor, width: '55%', paddingStart: 10, fontFamily: 'Poppins-Bold' }}>{t('forgotPassword')} <Text accessible accessibilityLabel="Click here" accessibilityRole="link" maxFontSizeMultiplier={1} allowFontScaling adjustsFontSizeToFit onPress={() => { navigation.navigate('ForgotPassword') }} style={{ textDecorationLine: 'underline', color: sharedTheme.aqua, fontWeight: 'bold', fontSize: 17 }}  >{t('clickHere')}</Text></Text>
                                        <Text accessible accessibilityLabel="New user" accessibilityRole="text" accessibilityHint="Click to register new account" maxFontSizeMultiplier={1} allowFontScaling adjustsFontSizeToFit style={{ fontSize: 15, textAlign: 'center', color: textColor, width: '35%', paddingEnd: 10, fontFamily: 'Poppins-Bold' }}>{t('newUser')} <Text accessible accessibilityLabel="Signup" accessibilityRole="link" maxFontSizeMultiplier={1} allowFontScaling adjustsFontSizeToFit style={{ textDecorationLine: 'underline', color: sharedTheme.aqua, fontWeight: 'bold', fontSize: 17 }} onPress={() => { navigation.navigate('RegistrationScreen') }} >{t('signUp')}</Text></Text>
                                    </View>

                                </ScrollView>
                            </View>

                            <View style={{
                                position: 'absolute',
                                bottom: 10,
                                left: 10,
                                right: 10,
                                alignItems: 'center',
                                justifyContent: 'center',
                            }}>

                                <Text
                                    accessible
                                    accessibilityLabel={`App Version - ${buildNumber}`}
                                    accessibilityRole="text"
                                    maxFontSizeMultiplier={1}
                                    allowFontScaling
                                    adjustsFontSizeToFit
                                    style={{
                                        fontSize: 15,
                                        color: textColor,
                                        textAlign: 'center',
                                        fontFamily: 'Poppins-Bold',
                                    }}>
                                    Version: {buildNumber}
                                </Text>
                            </View>

                            {loading === true && ProgressBar(loading, t('loading'))}

                            <CustomAlert
                                videoData={require('../../Utils/LottieAnimations/NoAccountFound.json')}
                                visible={showModal}
                                heading={t('noAccountFound')}
                                content={t('looksLikeyourenewhereWanttocreateanaccount')}
                                onYesPress={() => {
                                    navigation.navigate('RegistrationScreen');
                                    setShowModal(false)
                                }}
                                onNoPress={() => {
                                    setShowModal(false);
                                }}
                                cancel={t('cancel')}
                                register={t('registerNow')}
                            />
                        </SafeAreaView>
                    </View>
                </ImageBackground >
            </Provider >
        </>
    );
}

export default LoginScreen;
