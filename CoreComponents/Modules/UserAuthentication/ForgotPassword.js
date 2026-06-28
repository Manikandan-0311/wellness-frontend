import React, { useState, useEffect, useRef } from "react";
import { ScrollView, Dimensions, Image, Text, useColorScheme, StatusBar, Keyboard, ImageBackground } from "react-native";
import { View, Icon } from "@ant-design/react-native";
import { TextInput, Appbar } from "react-native-paper";
import { useTheme } from "../../ContextProviders/ThemeContext";
import { useNavigation } from "@react-navigation/native";
import { useTranslation } from "react-i18next";
import emailIcon from "../../Images/email.png";
import beamLogoHeartPiece from "../../Images/beamLogoHeartPiece.png";
import beamLogoHeartPieceWhite from "../../Images/beamLogoHeartPieceWhite.png";
import language from '../../Images/language.png'
import verificationCode from '../../Images/verificationCode.png'
import { showToast } from "../../Utils/ToastMessage";
import { log } from "../../Utils/Log";
import { lightTheme, darkTheme, sharedTheme } from "../../Theme/Themes";
import PhoneInput from "react-native-phone-number-input";
import { isValidPhoneNumber, formatIncompletePhoneNumber, isPossibleNumber, isValidNumber, isPossiblePhoneNumber } from 'libphonenumber-js';
import { Api, postAxiosWithHeader } from "../../Networks/API";
import forgotPasswordBg from '../../Images/forgotPassword4.png'
import AwesomeButton from 'react-native-really-awesome-button';
import ProgressBar from '../../Utils/ProgressBar'
import { Provider } from "react-native-paper";
import { handleApiError } from "../../Utils/HandleAPIErrors";
const ForgotPassword = ({ route }) => {
    const { theme } = useTheme();
    const navigation = useNavigation();
    const { t } = useTranslation();
    const windowDimensions = Dimensions.get("window");
    const [dimensions, setDimensions] = useState({ window: windowDimensions });
    const theme1 = useColorScheme();
    const isDarkTheme = theme1 === "dark";
    const [formData, setFormData] = useState({
        'email': route?.params?.emailId || '', 'code': '', 'isCodeEnabled': false, 'isValidEmail': true, 'isButtonDisabled': true, 'countryCode': '91', 'mobileNumberErrTxt': '',
        'countryCallingCode': '', 'rawMobileNumber': '', 'mobileNumber': '', 'isValidMobileNumber': false
    });
    const handleInputChange = (field, value) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
    };
    const [remainingTime, setRemainingTime] = useState(0);
    const [loading, setLoading] = useState(false)
    const emailRef = useRef(null);
    const codeRef = useRef(null);
    useEffect(() => {
        handleInputChange(
            'isButtonDisabled',
            formData.isCodeEnabled
                ? formData.email === ''
                : formData.email === ''
        );
    }, [formData.email]);
    useEffect(() => {
        if (route?.params?.emailId) {
            setFormData(preState => ({
                ...preState, email: route?.params?.emailId, isCodeEnabled: true
            }))
        }
    }, [formData.email])

    useEffect(() => {
        let timer;
        let interval;
        if (formData.isCodeEnabled) {
            setRemainingTime(60);
            interval = setInterval(() => {
                setRemainingTime((prevTime) => prevTime - 1);
            }, 1000);
            timer = setTimeout(() => {
                handleInputChange('isCodeEnabled', false);
                setRemainingTime(0);
            }, 60000);
        }

        return () => {
            clearTimeout(timer);
            clearInterval(interval);
        };
    }, [formData.isCodeEnabled]);


    const handlePasswordReset = async () => {
        const email = formData.email.trim();
        const gmailRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;
        if (!formData.isCodeEnabled) {
            if (email == '') {
                showToast(t, 'emailRequired', 'navToast');
                return;
            } else if (!gmailRegex.test(email)) {
                showToast(t, 'invalidGmail', 'navToast');
                return;
            } else if (email.length > 45) {
                showToast(t, 'emailIdIsTooLong', 'navToast')
                return;
            }
            setLoading(true)
            params = {
                emailId: formData.email
            }
            try {
                const response = await postAxiosWithHeader(Api.baseUrl, Api.forgotPassword, params);
                const data = response.data;
                if (data.success == true) {
                    setLoading(false)
                    showToast(t, data.message, 'navToast')
                    handleInputChange('isCodeEnabled', true);
                } else {
                    showToast(t, data.message, 'navToast')
                    console.error('forgotpassword error');
                }
                setLoading(false)
                codeRef.current.focus();
            } catch (error) {
                setLoading(false);
                handleApiError(error, t)
            }
        } else {
            if (formData.code == '') {
                showToast(t, 'pleaseFillThePasscode', 'navToast');
                return;
            }
            // else if (formData.code.length == 4) {
            //     showToast(t, 'invalidPasscode', 'navToast');
            //     return;
            // }
            setLoading(true)
            params = {
                emailId: formData.email,
                otp: formData.code
            }
            try {
                const response = await postAxiosWithHeader(Api.baseUrl, Api.otpVerification, params);
                const data = response.data;
                if (data.success == true) {
                    setLoading(false)
                    showToast(t, data.message, 'navToast')
                    navigation.navigate("ResetPassword", { routeData: data.responseData.userId });
                } else {
                    showToast(t, data.message, 'navToast')
                    console.error('forgotpassword error');
                }
                setLoading(false)
            } catch (error) {
                setLoading(false);
                handleApiError(error, t)
            }
        }
    };
    const checkMobileFormat = () => {

        // if(!formData.isValidMobileNumber && (formData.mobileNumber !== '')){
        //     console.log('yes')
        // }else{
        //     console.log('no')
        // }

        if (formData.mobileNumber != null && formData.mobileNumber != '') {
            // if (isPossiblePhoneNumber(formData.mobileNumber, formData.countryCode)) {
            //     console.log('2')
            //     if (isValidPhoneNumber(formData.mobileNumber, formData.countryCode)) {
            //         console.log('3')
            //         handleInputChange('isValidMobileNumber', true);
            //         handleInputChange('mobileNumberErrTxt', '');
            //     } else {
            //         console.log('4')
            //         handleInputChange('isValidMobileNumber', false)
            //         handleInputChange('mobileNumberErrTxt', 'Invalid mobile number for the selected country.')
            //     }
            // } else {
            //     console.log('5')
            //     handleInputChange('isValidMobileNumber', false)
            //     handleInputChange('mobileNumberErrTxt', 'Mobile number format is not valid or incomplete.')
            // }

            if ((isPossiblePhoneNumber(formData.mobileNumber, formData.countryCode)) && (isValidPhoneNumber(formData.mobileNumber, formData.countryCode))) {
                handleInputChange('isValidMobileNumber', true);
                handleInputChange('mobileNumberErrTxt', '');
            } else {
                handleInputChange('isValidMobileNumber', false)
                handleInputChange('mobileNumberErrTxt', 'Invalid Mobile Number / Invalid Number Format')
            }
        }
        else {
            handleInputChange('isValidMobileNumber', true);
            handleInputChange('mobileNumberErrTxt', '');
        }
    }
    const handleEmailChange = (text) => {
        const filteredText = text.replace(/[<>{}()\[\]&'\"*!;]/g, '');
        handleInputChange('email', filteredText);
        handleInputChange('isValidEmail', true);
        if (text !== filteredText) {
            showToast(t, 'forbiddenChars', 'navToast')
        }
    }

    const validateEmail = (email) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    return (
        <>
            <Provider>
                {/* <View
                    style={{
                        backgroundColor: isDarkTheme ? darkTheme.background : lightTheme.background,
                        height: dimensions.window.height,
                        width: dimensions.window.width,
                    }}
                > */}
                <ImageBackground
                    source={forgotPasswordBg}
                    resizeMode="stretch"
                    style={{
                        height: dimensions.window.height,
                        width: dimensions.window.width,
                    }}
                >

                    <View
                        style={{
                            flex: 1,
                            backgroundColor: 'rgba(0, 0, 0, 0.5)',
                        }}
                    >
                        <StatusBar backgroundColor={isDarkTheme ? darkTheme.statusBar : lightTheme.statusBar} />
                        <ScrollView>
                            <View style={{ width: "100%" }}>
                                <Appbar.Header
                                    style={{
                                        backgroundColor: "transparent",
                                        position: "absolute",
                                        width: "100%",
                                    }}
                                >
                                    <Appbar.Action
                                        icon={language}
                                        iconColor={isDarkTheme ? darkTheme.textInputIconColor : lightTheme.textInputIconColor}
                                        size={30}
                                        onPress={() => {
                                            navigation.navigate("ChangeLanguage");
                                        }}
                                    />
                                </Appbar.Header>
                            </View>

                            <View
                                style={{
                                    flexDirection: "column",
                                    alignItems: "center",
                                    width: "100%",
                                    justifyContent: "center",
                                    alignContent: "center",
                                }}
                            >
                                <Image
                                    accessible
                                    accessibilityLabel="Beam Logo"
                                    source={beamLogoHeartPieceWhite}
                                    style={{
                                        height: 120,
                                        width: 120,
                                        borderRadius: 10,
                                        marginTop: "20%",
                                    }}
                                />
                                <Text
                                    style={{
                                        fontSize: 26,
                                        textAlign: "center",
                                        color: sharedTheme.white,
                                        marginTop: 20,
                                        fontWeight: "bold",
                                    }}
                                    maxFontSizeMultiplier={1} allowFontScaling adjustsFontSizeToFit
                                >
                                    {t('recoverYourAccount')}
                                </Text>

                                <Text
                                    style={{
                                        fontSize: 21,
                                        textAlign: "center",
                                        color: sharedTheme.white,
                                        marginTop: 10,
                                        fontWeight: "bold",
                                    }}
                                    maxFontSizeMultiplier={1} allowFontScaling adjustsFontSizeToFit
                                >
                                    {
                                        formData.isCodeEnabled ? t('enterVerificationCode') : t('receiveVerificationCode')
                                    }
                                </Text>

                                <TextInput
                                    ref={emailRef}
                                    label={<Text style={{
                                        color: "rgba(255, 255, 255, 0.7)",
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
                                    disabled={formData.isCodeEnabled == true ? true : false}
                                    underlineColor="white"
                                    focusable
                                    style={{
                                        width: "90%",
                                        borderRadius: 5,
                                        marginTop: 20,
                                        alignSelf: "center",
                                        backgroundColor: "transparent",
                                    }}
                                    accessible
                                    mode="flat"
                                    left={<TextInput.Icon icon={emailIcon} iconColor={isDarkTheme ? darkTheme.textInputIconColor : lightTheme.textInputIconColor} />}
                                    activeUnderlineColor={lightTheme.orange}
                                    keyboardType="email-address"
                                    textColor={isDarkTheme ? darkTheme.textInputTextColor : lightTheme.textInputTextColor}
                                    returnKeyType="next"
                                    onSubmitEditing={() => {
                                        const email = formData.email.trim();
                                        const gmailRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;

                                        if (email == '') {
                                            showToast(t, 'emailRequired', 'navToast');
                                        } else if (!gmailRegex.test(email)) {
                                            showToast(t, 'invalidGmail', 'navToast');
                                        } else if (email.length > 45) {
                                            showToast(t, 'emailIdIsTooLong', 'navToast')
                                        }
                                        formData.isCodeEnabled ? codeRef.current.focus() : Keyboard.dismiss();
                                    }}
                                    onBlur={() => {
                                        if (formData.email !== '') {
                                            handleInputChange('isValidEmail', validateEmail(formData.email));
                                        }
                                    }}

                                    error={!formData.isValidEmail && formData.email !== ''}
                                />

                                {/* 
                            <PhoneInput

                                value={formData.mobileNumber}
                                ref={mobileNumberRef}
                                textContainerStyle={{ backgroundColor: isDarkTheme ? darkTheme.background : lightTheme.background }}
                                layout="first"
                                onChangeText={(value) => {
                                    const filteredText = value.replace(/[<>{}()\[\]&'\"*!;]/g, '');
                                    handleInputChange('rawMobileNumber', filteredText);
                                    if (value !== filteredText) {
                                        showToast(t, 'forbiddenChars', 'navToast')
                                    }
                                }}
                                onChangeFormattedText={(value) => {
                                    console.log(value)
                                    handleInputChange('mobileNumber', value);
                                    // console.log(value)
                                    const formatted = formatIncompletePhoneNumber(value);
                                    // console.log(formatted)
                                    handleInputChange('formattedMobileNumber', formatted)
                                    // checkMobileFormat();
                                    if (isPossiblePhoneNumber(formData.mobileNumber, formData.countryCode)) {
                                        if (isValidPhoneNumber(formData.mobileNumber, formData.countryCode)) {
                                            handleInputChange('isValidMobileNumber', true);
                                            handleInputChange('mobileNumberErrTxt', '');
                                        }
                                    }
                                }}

                                onChangeCountry={(country) => {
                                    console.log('country code', country)
                                    handleInputChange('countryCallingCode', country.cca2);
                                    handleInputChange('countryCode', country.callingCode[0]);
                                }}
                                textInputStyle={{
                                    // backgroundColor: 'transparent',
                                    backgroundColor: isDarkTheme ? darkTheme.background : lightTheme.background,
                                    color: isDarkTheme ? darkTheme.textInputTextColor : lightTheme.textInputTextColor,
                                    height: 40, width: '100%',
                                    alignSelf: 'center', paddingBottom: Platform.OS === 'ios' ? -1 : 8
                                }}
                                textInputProps={{
                                    placeholderTextColor: isDarkTheme ? darkTheme.textInputLabel : lightTheme.textInputLabel,
                                    returnKeyType: 'next',
                                    placeholder: t('mobileNumber'),
                                    onFocus: () => handleInputChange('isMobileInputFocused', true),
                                    onBlur: () => {
                                        handleInputChange('isMobileInputFocused', false);

                                        checkMobileFormat();
                                    },
                                    selectionColor: isDarkTheme ? darkTheme.mobileInputSelection : lightTheme.mobileInputSelection,
                                    onSubmitEditing: () => {
                                        passwordRef.current.focus();
                                        checkMobileFormat();
                                    }


                                }}
                                codeTextStyle={{
                                    color: isDarkTheme ? darkTheme.textInputTextColor : lightTheme.textInputTextColor, marginLeft: -10
                                }}
                                renderDropdownImage={
                                    <Icon
                                        name="caret-down"
                                        color={isDarkTheme ? darkTheme.textInputTextColor : lightTheme.textInputTextColor}
                                        size={18}
                                    />
                                }
                                // countryPickerProps={{
                                //     tintColor: isDarkTheme ? 'white' : 'black',
                                // }}

                                withDarkTheme={isDarkTheme ? true : false}
                                // autoFocus
                                containerStyle={{
                                    height: 50, width: '90%',
                                    marginTop: 15,
                                    marginBottom: 10,
                                    marginStart: 20,
                                    marginEnd: 20,
                                    alignSelf: 'center',

                                    backgroundColor: isDarkTheme ? darkTheme.background : lightTheme.background,
                                    borderBottomWidth: formData.mobileNumberErrTxt !== '' ? 2 : formData.isMobileInputFocused ? 2 : 1,
                                    borderBottomColor: formData.mobileNumberErrTxt !== ''
                                        ? sharedTheme.error
                                        : formData.isMobileInputFocused
                                            ? (isDarkTheme ? darkTheme.mobileInputBorderBottomFocused : lightTheme.mobileInputBorderBottomFocused)
                                            : (isDarkTheme ? darkTheme.mobileInputBorderBottomNotFocused : lightTheme.mobileInputBorderBottomNotFocused),


                                }}
                                flagButtonStyle={{ height: 40, alignSelf: 'center', }}
                                onSubmitEditing={() => handleInputChange('showCalendar', true)}

                            /> */}
                                <View style={{
                                    flexDirection: 'row',
                                    backgroundColor: 'transparent',
                                    alignItems: 'center',
                                    alignSelf: 'center',
                                    width: '90%',
                                    // marginBottom: -20,
                                    marginTop: 10,
                                    // display: 'flex'
                                    display: formData.isValidEmail ? 'none' : 'flex'

                                }}>
                                    <Icon name="alert" color={sharedTheme.error} size={25} style={{
                                        height: 30,
                                        width: 30,
                                        verticalAlign: 'middle',
                                        textAlign: 'center',
                                    }} />
                                    <Text style={{
                                        color: sharedTheme.error,
                                        fontSize: 15,
                                        fontWeight: 'bold'
                                    }}>
                                        Invalid Mail Id
                                    </Text>
                                </View>

                                <TextInput
                                    ref={codeRef}
                                    label={
                                        <Text maxFontSizeMultiplier={1} allowFontScaling adjustsFontSizeToFit style={{ color: "rgba(255, 255, 255, 0.7)", }}>
                                            {t('enterCode')}
                                        </Text>
                                    }
                                    value={formData.code}
                                    onChangeText={(text) => {
                                        const filteredText = text.replace(/[<>{}()\[\]&'\"*!;]/g, '');
                                        handleInputChange('code', filteredText);
                                        if (text !== filteredText) {
                                            showToast(t, 'forbiddenChars', 'navToast')
                                        }
                                    }}
                                    focusable
                                    style={{
                                        width: "90%",
                                        borderRadius: 5,
                                        marginTop: 20,
                                        alignSelf: "center",
                                        backgroundColor: "transparent",
                                        display: formData.isCodeEnabled ? 'flex' : 'none',
                                        // paddingHorizontal:10
                                    }}
                                    underlineColor="white"
                                    accessible
                                    mode="flat"
                                    textColor={isDarkTheme ? darkTheme.primaryText : lightTheme.primaryText}
                                    activeUnderlineColor={lightTheme.orange}
                                    keyboardType="numeric"
                                    iconColor={isDarkTheme ? darkTheme.textInputTextColor : lightTheme.textInputTextColor}
                                    returnKeyType="done"
                                    onSubmitEditing={() => {
                                        if (formData.code == '') {
                                            showToast(t, 'pleaseFillThePasscode', 'navToast');
                                            return;
                                        } else if (formData.code.length != 4) {
                                            showToast(t, 'invalidPasscode', 'navToast')
                                        }
                                        Keyboard.dismiss();
                                    }}
                                    left={<TextInput.Icon icon={verificationCode} iconColor={isDarkTheme ? darkTheme.textInputIconColor : lightTheme.textInputIconColor} />}

                                />
                                <Text style={{ alignSelf: 'center', textAlign: 'center', fontSize: 20, color: 'red', display: formData.isCodeEnabled ? 'flex' : 'none', position: 'absolute', top: 35 }}>
                                    {`Time remaining ${remainingTime} seconds`}
                                </Text>
                                {/* <Button
                                    style={{
                                        backgroundColor: isDarkTheme
                                            ? (formData.isButtonDisabled ? darkTheme.buttonDisabled : darkTheme.buttonEnabled)
                                            : (formData.isButtonDisabled ? lightTheme.buttonDisabled : lightTheme.buttonEnabled),
                                        width: 200,
                                        height: 60,
                                        borderRadius: 10,
                                        alignSelf: "center",
                                        justifyContent: "center",
                                        marginTop: 25,
                                        marginBottom: 20,
                                        borderColor: isDarkTheme
                                            ? (formData.isButtonDisabled ? darkTheme.buttonBorderDisabled : darkTheme.buttonBorderEnabled)
                                            : (formData.isButtonDisabled ? lightTheme.buttonBorderDisabled : lightTheme.buttonBorderEnabled),
                                        borderWidth: 2,

                                    }}
                                    disabled={formData.isButtonDisabled}
                                    onPress={() => handlePasswordReset()}
                                    activeStyle={{ backgroundColor: isDarkTheme ? darkTheme.buttonActiveStyle : lightTheme.buttonActiveStyle }}
                                >
                                    <Text maxFontSizeMultiplier={1} allowFontScaling adjustsFontSizeToFit style={{ fontSize: 22, color: formData.isButtonDisabled ? sharedTheme.buttonTextDisabled : sharedTheme.buttonTextEnabled, fontWeight: "800", textAlignVertical: 'center', textAlign: 'center' }}>{
                                        formData.isCodeEnabled ? t('validateCode') : t('getCode')
                                    }</Text>
                                </Button> */}
                                <AwesomeButton
                                    width={200}
                                    height={60}
                                    borderRadius={10}
                                    raiseLevel={6}
                                    style={{
                                        marginTop: 25,
                                        marginBottom: 20,
                                    }}
                                    backgroundColor={formData.isButtonDisabled ? sharedTheme.buttonDisabled : darkTheme.statusBar}
                                    backgroundDarker={formData.isButtonDisabled ? sharedTheme.buttonDisabledDarker : lightTheme.statusBar}
                                    onPress={() => handlePasswordReset()}
                                    disabled={formData.isButtonDisabled}
                                >
                                    <Text style={{ color: formData.isButtonDisabled ? sharedTheme.buttonDisabledText : lightTheme.statusBar, fontWeight: 'bold', fontSize: 20 }}>{formData.isCodeEnabled ? t('validateCode') : t('getCode')}</Text>
                                    <Image source={require('../../Images/chevron-right.png')} style={{ height: 35, width: 35, right: -15, tintColor: !formData.isButtonDisabled ? sharedTheme.black : lightTheme.statusBar }} />
                                </AwesomeButton>
                                <Text onPress={() => { navigation.navigate('LoginScreen') }} style={{ fontSize: 17, fontWeight: "bold", textDecorationLine: 'underline', color: sharedTheme.white }} maxFontSizeMultiplier={1} allowFontScaling adjustsFontSizeToFit >{
                                    t('backToLogin')
                                }</Text>
                            </View>
                        </ScrollView>
                    </View>
                </ImageBackground>
                {loading === true && ProgressBar(loading, t('loading'))}
                {/* </View> */}
            </Provider >
        </>
    );
};

export default ForgotPassword;
