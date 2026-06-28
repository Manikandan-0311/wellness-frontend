import React, { useState, useEffect, useRef } from "react";
import { ScrollView, Dimensions, Image, Text, useColorScheme, StatusBar, Keyboard, ImageBackground } from "react-native";
import { View } from "@ant-design/react-native";
import { TextInput, Appbar } from "react-native-paper";
import { useTheme } from "../../ContextProviders/ThemeContext";
import { useNavigation } from "@react-navigation/native";
import { useTranslation } from "react-i18next";
import beamLogoHeartPieceWhite from "../../Images/beamLogoHeartPieceWhite.png";
import language from '../../Images/language.png'
import DeviceInfo from "react-native-device-info";
import password from '../../Images/password.png'
import passOff from '../../Images/eye.png'
import passOn from '../../Images/view.png'
import { showToast } from "../../Utils/ToastMessage";
import { lightTheme, darkTheme, sharedTheme } from "../../Theme/Themes";
import { Api, postAxiosWithHeader } from "../../Networks/API";
import AwesomeButton from 'react-native-really-awesome-button';
import ProgressBar from '../../Utils/ProgressBar';
import { Provider } from "react-native-paper";
import { handleApiError } from "../../Utils/HandleAPIErrors";
import previous from "../../Images/previous.png";
const ResetPassword = ({ route }) => {
    const { theme } = useTheme();
    const navigation = useNavigation();
    const { t } = useTranslation();
    const windowDimensions = Dimensions.get("window");
    const [dimensions, setDimensions] = useState({ window: windowDimensions });
    const theme1 = useColorScheme();
    const isDarkTheme = theme1 === "dark";
    const buildNumber = DeviceInfo.getVersion();
    const [loading, setLoading] = useState(false)
    const userId = route?.params?.routeData || '';
    const type = route?.params?.type || '';
    const [formData, setFormData] = useState({
        'password': '', 'confirmPassword': '', 'isButtonDisabled': true, 'isPasswordVisible': false, 'isConfirmPasswordVisible': false,
        'isValidPassword': false,
    });
    useEffect(() => {
        handleInputChange('isButtonDisabled', (formData.password === '' || formData.confirmPassword === '') ? true : false)
    }, [formData.password, formData.confirmPassword]);
    const handleInputChange = (field, value) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
    };
    const handlePasswordReset = async () => {
        if (formData.password === formData.confirmPassword && formData.isValidPassword == true) {
            setLoading(true)
            params = {
                userId: userId,
                password: formData.password
            }
            try {
                const response = await postAxiosWithHeader(Api.baseUrl, Api.resetPassword, params);
                const data = response.data;
                if (data.success == true) {
                    showToast(t, data.message, 'navToast')
                    if (type) {
                        navigation.goBack();
                    } navigation.navigate('LoginScreen');
                    setLoading(false)
                } else {
                    console.error('forgotpassword error');
                    setLoading(false);
                    showToast(t, data.message, 'navToast')
                }
                navigation.navigate('LoginScreen')
                setLoading(false);
            } catch (error) {
                setLoading(false);
                handleApiError(error, t)
            }
        } else {
            showToast(t, 'passwordNotMatch', 'navToast')
        }
        setLoading(false);
    };

    const passwordRef = useRef(null);
    const confirmPasswordRef = useRef(null);

    const handlePasswordChange = (password) => {
        const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@!%*?&.,:;{}()|<>#~`^+-_="'[\]\\]{8,}$/;
        if (passwordRegex.test(password)) {
            handleInputChange('isValidPassword', true)
        } else {
            handleInputChange('isValidPassword', false)
        }
    };

    return (
        <>
            <Provider>
                <ImageBackground
                    source={require('../../Images/resetPassword.png')}
                    resizeMode="stretch"
                    style={{
                        height: dimensions.window.height,
                        width: dimensions.window.width,
                    }}>
                    <View style={{ height: dimensions.window.height, width: dimensions.window.width, backgroundColor: 'rgba(0,0,0,0.4)' }}>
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
                                        icon={type == true ? previous : language}
                                        iconColor={isDarkTheme ? darkTheme.textInputIconColor : lightTheme.textInputIconColor}
                                        size={30}
                                        onPress={() => {
                                            if (type == true) {
                                                navigation.goBack();
                                            } else {
                                                navigation.navigate("ChangeLanguage");
                                            }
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
                                    {t('setNewPassword')}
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
                                        t('createNewPassword')
                                    }
                                </Text>

                                <TextInput
                                    ref={passwordRef}
                                    label={<Text maxFontSizeMultiplier={1} allowFontScaling adjustsFontSizeToFit style={{ color: "rgba(255, 255, 255, 0.7)" }}>{t('newPassword')}</Text>}
                                    value={formData.password}
                                    onChangeText={(text) => {
                                        handleInputChange('password', text);
                                        if (text.length > 20) {
                                            showToast(t, 'passwordIsTooLong', 'navToast')
                                        } else if (text == '') {
                                            showToast(t, 'passwordIdMandatory', 'navToast')
                                        }
                                        handlePasswordChange(text);
                                    }}
                                    secureTextEntry={!formData.isPasswordVisible}
                                    style={{
                                        width: "90%",
                                        borderRadius: 5,
                                        marginTop: 20,
                                        alignSelf: "center",
                                        backgroundColor: "transparent",
                                    }}
                                    accessible
                                    underlineColor="white"
                                    focusable
                                    mode="flat"
                                    textColor={isDarkTheme ? darkTheme.primaryText : lightTheme.primaryText}
                                    left={<TextInput.Icon icon={password} iconColor={isDarkTheme ? darkTheme.textInputIconColor : lightTheme.textInputIconColor} />}
                                    right={<TextInput.Icon icon={formData.isPasswordVisible ? passOn : passOff} size={25} iconColor={isDarkTheme ? darkTheme.textInputIconColor : lightTheme.textInputIconColor} onPress={(e) => {
                                        Keyboard.dismiss();
                                        handleInputChange('isPasswordVisible', !formData.isPasswordVisible)
                                    }} />}
                                    activeUnderlineColor={lightTheme.orange}
                                    iconColor={isDarkTheme ? darkTheme.textInputTextColor : lightTheme.textInputTextColor}
                                    returnKeyType="next"
                                    onSubmitEditing={() => {

                                        if (formData.password.length > 20) {
                                            showToast(t, 'passwordIsTooLong', 'navToast')
                                        } else if (formData.password == '') {
                                            showToast(t, 'passwordIdMandatory', 'navToast')
                                        }
                                        confirmPasswordRef.current.focus()
                                    }}
                                />
                                <View style={{ backgroundColor: 'rgba(255,255,255,0.85)', marginTop: '2%', borderRadius: 5 }}>
                                    <Text maxFontSizeMultiplier={1} allowFontScaling adjustsFontSizeToFit
                                        style={{
                                            textShadowColor: 'black',
                                            fontSize: 13, color: formData.isValidPassword ? lightTheme.validPassword : sharedTheme.error, margin: 5, textAlign: 'center', fontWeight: 900, display: formData.fromProfileScreen ? 'none' : 'flex'
                                        }}>{t('passwordRegex1') + '\n' + t('passwordRegex2')}</Text>
                                </View>

                                <TextInput
                                    ref={confirmPasswordRef}
                                    label={
                                        <Text maxFontSizeMultiplier={1} allowFontScaling adjustsFontSizeToFit style={{ color: "rgba(255, 255, 255, 0.7)" }}>
                                            {t('confirmNewPassword')}
                                        </Text>
                                    }
                                    value={formData.confirmPassword}
                                    onChangeText={(value) => {
                                        handleInputChange('confirmPassword', value);
                                    }}
                                    style={{
                                        width: "90%",
                                        borderRadius: 5,
                                        marginTop: 20,
                                        alignSelf: "center",
                                        backgroundColor: "transparent",
                                    }}
                                    secureTextEntry={!formData.isConfirmPasswordVisible}
                                    accessible
                                    underlineColor="white"
                                    focusable
                                    mode="flat"
                                    textColor={isDarkTheme ? darkTheme.primaryText : lightTheme.primaryText}
                                    activeUnderlineColor={lightTheme.orange}
                                    iconColor={isDarkTheme ? darkTheme.textInputTextColor : lightTheme.textInputTextColor}
                                    returnKeyType="done"
                                    onSubmitEditing={() => {
                                        if (formData.confirmPassword.length > 20) {
                                            showToast(t, 'confirmpasswordIsTooLong', 'navToast')
                                        } else if (formData.confirmPassword == '') {
                                            showToast(t, 'confirmpasswordIdMandatory', 'navToast')
                                        }
                                        Keyboard.dismiss()
                                    }}
                                    left={<TextInput.Icon icon={password} iconColor={isDarkTheme ? darkTheme.textInputIconColor : lightTheme.textInputIconColor} />}
                                    right={<TextInput.Icon icon={formData.isConfirmPasswordVisible ? passOn : passOff} size={25} iconColor={isDarkTheme ? darkTheme.textInputIconColor : lightTheme.textInputIconColor} onPress={(e) => {
                                        Keyboard.dismiss();
                                        handleInputChange('isConfirmPasswordVisible', !formData.isConfirmPasswordVisible)
                                    }} />}

                                />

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
                                        borderWidth: 2

                                    }}
                                    onPress={() => handlePasswordReset()}
                                    activeStyle={{ backgroundColor: isDarkTheme ? darkTheme.buttonActiveStyle : lightTheme.buttonActiveStyle }}
                                    disabled={formData.isButtonDisabled}
                                >
                                    <Text maxFontSizeMultiplier={1} allowFontScaling adjustsFontSizeToFit style={{ fontSize: 22, color: formData.isButtonDisabled ? sharedTheme.buttonTextDisabled : sharedTheme.buttonTextEnabled, fontWeight: "800", textAlignVertical: 'center', textAlign: 'center' }}>{
                                        t('resetPassword')
                                    }</Text>
                                </Button> */}
                                <AwesomeButton
                                    width={220}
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
                                    <Text style={{ color: formData.isButtonDisabled ? sharedTheme.buttonDisabledText : lightTheme.statusBar, fontWeight: 'bold', fontSize: 20 }}>{t('resetPassword')}</Text>
                                    <Image source={require('../../Images/chevron-right.png')} style={{ height: 35, width: 35, right: -15, tintColor: !formData.isButtonDisabled ? sharedTheme.black : lightTheme.statusBar }} />
                                </AwesomeButton>

                                <Text onPress={() => { navigation.navigate('LoginScreen') }} style={{
                                    fontSize: 17, color: "white", fontWeight: "bold", textDecorationLine: 'underline',
                                    color: sharedTheme.white, display: type ? 'none' : 'flex'
                                }} maxFontSizeMultiplier={1} allowFontScaling adjustsFontSizeToFit >{
                                        t('backToLogin')
                                    }</Text>
                            </View>
                        </ScrollView>
                    </View>
                    {/* <Text style={{ fontSize: 15, color: isDarkTheme ? "white" : "black", textAlign: "center", fontWeight: "bold", position: 'absolute', bottom: 15, width: '100%' }}>
                        Version: {buildNumber}
                    </Text> */}
                </ImageBackground>
                {loading === true && ProgressBar(loading, t('loading'))}
            </Provider>
        </>
    );
};

export default ResetPassword;
