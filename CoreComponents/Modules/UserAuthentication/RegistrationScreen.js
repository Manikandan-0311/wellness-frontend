import React, { useState, useEffect, useRef } from "react";
import { ScrollView, StatusBar, Dimensions, Image, useColorScheme, Keyboard, BackHandler, ImageBackground, SafeAreaView, View, TouchableOpacity, Text, Pressable } from "react-native";
import { Checkbox, Icon } from "@ant-design/react-native";
import { TextInput, Appbar, Modal, Button } from "react-native-paper";

import { useNavigation } from "@react-navigation/native";
import beamLogoHeartPieceWhite from "../../Images/beamLogoHeartPieceWhite.png";
import password from '../../Images/password.png'
import email from '../../Images/email.png'
import user from "../../Images/user.png";
import language from '../../Images/language.png'
import dob from '../../Images/dob.png'
import passOff from '../../Images/passOff.png'
import passOn from '../../Images/passOn.png'
import checkBoxIcon from '../../Images/check.png';
import { useTranslation } from "react-i18next";
import { showToast } from "../../Utils/ToastMessage";
import { lightTheme, darkTheme, sharedTheme } from "../../Theme/Themes";
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import calendar from '../../Images/calendar.png'
import { Api, postAxiosWithHeader, postAxiosWithoutHeader } from "../../Networks/API";
import PhoneInput from "react-native-phone-number-input";
import { isValidPhoneNumber, formatIncompletePhoneNumber, isPossiblePhoneNumber } from 'libphonenumber-js';
import { GetContrastRatio } from "../../Utils/ContrastRatio";
import AwesomeButton from 'react-native-really-awesome-button';
import ProgressBar from '../../Utils/ProgressBar'
import { Provider } from "react-native-paper";
import LottieView from 'lottie-react-native';
import { handleApiError } from "../../Utils/HandleAPIErrors";
const RegistrationScreen = ({ route }) => {
  const windowDimensions = Dimensions.get("window");
  const [dimensions, setDimensions] = useState({ window: windowDimensions });
  const navigation = useNavigation();
  const textcolor1 = GetContrastRatio('#121951');
  const [formData, setFormData] = useState({
    'email': '', 'firstName': '', 'lastName': '', 'password': '', 'isPasswordVisible': false,
    'isButtonDisabled': true, 'isValidPassword': false, 'mobileNumber': '', 'dobDisp': '', 'showCalendar': false, 'userId': '', 'userName': '',
    'countryCode': '+91', 'mobileNumberErrTxt': '', 'countryCallingCode': 'IN', 'fromProfileScreen': false, 'rawMobileNumber': '', 'termsAndCondition': false,
    'modelVisible': false, 'modelTitle': '', 'modelContent': ''
  });
  const theme1 = useColorScheme();
  const isDarkTheme = theme1 === "dark";
  const { t } = useTranslation();
  const userData = route?.params?.userData || '';
  const [loading, setLoading] = useState(false);
  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  useEffect(() => {
    const handleValidateClose = () => {
      navigation.canGoBack();
    };
    const handler = BackHandler.addEventListener(
      'hardwareBackPress',
      handleValidateClose,
    );
    return () => handler.remove();
  }, []);

  useEffect(() => {
    if (formData.userId) {
      handleInputChange('isButtonDisabled', false)
    } else {
      handleInputChange('isButtonDisabled', (formData.email === '' || formData.rawMobileNumber === '' || formData.password === '' || formData.userName === '' || formData.termsAndCondition == false) ? true : false)
    }
  }, [formData.email, formData.firstName, formData.rawMobileNumber, formData.password, formData.isValidPassword, formData.lastName, formData.userName, formData.termsAndCondition]);

  const emailRef = useRef(null);
  const userNameRef = useRef(null);
  const firstNameRef = useRef(null);
  const lastNameRef = useRef(null);
  const passwordRef = useRef(null);
  const mobileNumberRef = useRef(null);

  useEffect(() => {
    fetch();
  }, [formData.userId, userData])

  const fetch = async () => {
    if (route.params.userData) {
      // const { countryCode, mobileNumber } = splitPhoneNumber(route.params.userData.mobileNumber);
      console.log("Route mobile ", route.params.userData.mobileNumber)
      setFormData(preState => ({
        ...preState, email: route.params.userData.emailId, userName: route.params.userData.userName, firstName: route.params.userData.firstName,
        lastName: route.params.userData.lastName, rawMobileNumber: route.params.userData.mobileNumber, fromProfileScreen: true,
        countryCode: route.params.userData.countryCode, userId: route.params.userData.userId
        // , countryCallingCode: route.params.userData.countryCallingCode,
        // dobDisp:'2026-10-04'
      }))
    }
  }

  const handleRegisterButtonClick = async () => {
    setLoading(true)
    const requiredFields = [
      formData.email,
      formData.rawMobileNumber,
      formData.userName,
      formData.password
    ];

    const isEmpty = (value) => value === null || value === undefined || value === '';
    if (requiredFields.some(isEmpty)) {
      showToast(t, 'PleaseFillInAllMandatoryFields', 'navToast');
      return;
    }

    const params = {
      emailId: formData.email,
      mobileNumber: formData.rawMobileNumber,
      dob: formData.dobDisp,
      firstName: formData.firstName,
      lastName: formData.lastName,
      ...(formData.userId <= 0 && { password: formData.password }),
      userId: formData.userId,
      userName: formData.userName,
      countryCode: formData.countryCode,
      loginStatus: false
    }
    const headers = {
      'authorizedToken': ''
    }
    try {
      const response = await postAxiosWithHeader(Api.baseUrl, Api.saveOrUpdate, params, headers);
      const responseData = response.data;
      if (responseData.success == true) {
        if (formData.userId != null || formData.userId == 0) {
          showToast(t, 'registerationSuccessfully', 'navToast');
          navigation.navigate('LoginScreen');
          console.log(responseData.message)
        } else {
          console.log(responseData.message)
          navigation.canGoBack();
        }
      } else {
        if (responseData.message == 'userNameAlreadyExist') {
          showToast(t, 'userNameAlreadyExist', 'navToast')
        } else if (responseData.message == 'mobileNumberAlreadyExist') {
          showToast(t, 'mobileNumberAlreadyExist', 'navToast')
        } else if (responseData.message == 'emailIdAlreadyExist') {
          showToast(t, 'emailIdAlreadyExist', 'navToast')
        }
        setLoading(false)
      }
    } catch (error) {
      setLoading(false);
      handleApiError(error, t)
    } finally {
      setLoading(false)
    }
  }

  const handlePasswordChange = (password) => {
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@!%*?&.,:;{}()|<>#~`^+-_="'[\]\\]{8,}$/;
    if (passwordRegex.test(password)) {
      handleInputChange('isValidPassword', true)
    } else {
      handleInputChange('isValidPassword', false)
    }
  };

  const handleDatePickerConfirm = (date) => {
    const formattedDate = date.toISOString().split('T')[0];
    // console.log(formattedDate)
    setFormData((preState) => ({
      ...preState, dobDisp: formattedDate, showCalendar: !formData.showCalendar
    }))
    userNameRef.current.focus()

  };

  const checkMobileFormat = () => {

    // if(!formData.isValidMobileNumber && (formData.mobileNumber !== '')){
    //     console.log('yes')
    // }else{
    //     console.log('no')
    // }

    if (formData.mobileNumber != null && formData.mobileNumber != '') {
      setLoading(true)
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
      console.log(isPossiblePhoneNumber('6398384755', 'PH'))
      console.log(isValidPhoneNumber('639838475', 'PH'))

      if ((isPossiblePhoneNumber(formData.mobileNumber, formData.countryCallingCode)) && (isValidPhoneNumber(formData.mobileNumber, formData.countryCallingCode))) {
        handleInputChange('isValidMobileNumber', true);
        handleInputChange('mobileNumberErrTxt', '');
        setLoading(false)
      } else {
        handleInputChange('isValidMobileNumber', false)
        handleInputChange('mobileNumberErrTxt', 'Invalid Mobile Number / Invalid Number Format')
        setLoading(false)
      }
      setLoading(false)
    }
    // else{
    //     handleInputChange('isValidMobileNumber', true);
    //     handleInputChange('mobileNumberErrTxt', '');
    // }
  }


  const splitPhoneNumber = (phone) => {
    console.log(phone)
    if (phone.startsWith('+')) {
      const match = phone.match(/^\+(\d{1,2})(\d+)/);
      if (match) {
        const countryCode = match[1];
        const mobileNumber = match[2];
        console.log(match)
        return { countryCode, mobileNumber };
      }
    }
    return { countryCode: '', mobileNumber: phone };
  };

  // return (
  //   <>
  //     <Provider>

  //       <ImageBackground source={require('../../Images/registrationBackground.png')} resizeMode='stretch' style={{ height: dimensions.window.height, width: dimensions.window.width }}>

  //         <View
  //           style={{
  //             backgroundColor: 'rgba(0,0,0,0.4)',
  //             height: dimensions.window.height,
  //             width: dimensions.window.width,

  //           }}
  //         >
  //           <SafeAreaView style={{ backgroundColor: Platform.OS === 'ios' ? 'red' : 'transparent' }}>

  //             <StatusBar backgroundColor={isDarkTheme ? darkTheme.statusBar : lightTheme.statusBar} />

  //             {/* <ScrollView style={{ paddingBottom: 50 }}> */}

  //             <View style={{ width: "100%" }}>
  //               <Appbar.Header
  //                 style={{
  //                   backgroundColor: "transparent",
  //                   width: "100%",
  //                 }}
  //               >
  //                 <Appbar.Action
  //                   icon={formData.fromProfileScreen ? require('../../Images/previous.png') : language}
  //                   iconColor={sharedTheme.white}
  //                   size={30}
  //                   onPress={() => {
  //                     if (formData.fromProfileScreen) {
  //                       console.log('hello')
  //                       navigation.goBack();
  //                     } else {
  //                       navigation.navigate("ChangeLanguage");
  //                     }
  //                     console.log('hello')
  //                   }}
  //                 />
  //               </Appbar.Header>
  //             </View>
  //             {/* <KeyboardAvoidingView> */}
  //             <View style={{ height: '100%' }}>
  //               <ScrollView style={{ PaddingBottom: 350 }}>
  //                 <View
  //                   style={{
  //                     flexDirection: "column",
  //                     alignItems: "center",
  //                     width: "100%",
  //                     justifyContent: "center",
  //                     alignContent: "center",
  //                   }}
  //                 >
  //                   <Image
  //                     accessible
  //                     accessibilityLabel="Beam Logo"
  //                     source={beamLogoHeartPieceWhite}
  //                     style={{
  //                       height: 120,
  //                       width: 120,
  //                       borderRadius: 10,
  //                       marginTop: "20%",
  //                     }}
  //                   />
  //                   <Text
  //                     style={{
  //                       fontSize: 26,
  //                       textAlign: "center",
  //                       color: textcolor1,
  //                       marginTop: 20,
  //                       fontWeight: "bold",
  //                       fontFamily: 'Poppins-Italic'
  //                     }}
  //                     maxFontSizeMultiplier={1} allowFontScaling adjustsFontSizeToFit
  //                   >
  //                     {t('yourBeamAdventureBeginsHere')}
  //                   </Text>
  //                   <Text
  //                     style={{
  //                       fontSize: 21,
  //                       textAlign: "center",
  //                       color: textcolor1,
  //                       marginTop: 10,
  //                       fontWeight: "bold",
  //                       display: formData.fromProfileScreen ? 'none' : 'flex',
  //                       fontFamily: 'Poppins-Bold'
  //                     }}
  //                     maxFontSizeMultiplier={1} allowFontScaling adjustsFontSizeToFit
  //                   >
  //                     {t('createYourBeamAccount')}
  //                   </Text>

  //                   <TextInput
  //                     ref={emailRef}
  //                     label={<Text style={{ color: "rgba(255, 255, 255, 0.7)", fontFamily: 'Poppins-Italic' }}>{t('emailId')}</Text>}
  //                     value={formData.email}
  //                     onChangeText={(text) => {
  //                       const filteredText = text.replace(/[<>{}()\[\]&'\"*!;]/g, '');
  //                       // console.log(filteredText);
  //                       handleInputChange('email', filteredText);
  //                       if (text !== filteredText) {
  //                         showToast(t, 'forbiddenChars', 'navToast')
  //                       }
  //                     }}
  //                     style={{
  //                       width: "90%",
  //                       borderRadius: 5,
  //                       marginTop: 20,
  //                       alignSelf: "center",
  //                       backgroundColor: "transparent",
  //                     }}
  //                     focusable
  //                     accessible
  //                     mode="flat"
  //                     textColor={textcolor1}
  //                     left={<TextInput.Icon icon={email} iconColor={sharedTheme.white} />}
  //                     activeUnderlineColor={isDarkTheme ? darkTheme.orange : lightTheme.aqua}
  //                     keyboardType="email-address"
  //                     iconColor={isDarkTheme ? darkTheme.textInputTextColor : lightTheme.textInputTextColor}
  //                     returnKeyType="next"
  //                     onSubmitEditing={() =>
  //                       mobileNumberRef.current.focus}
  //                   />

  //                   <PhoneInput
  //                     // key={`${formData.rawMobileNumber}`}
  //                     value={formData.rawMobileNumber}
  //                     ref={mobileNumberRef}
  //                     textContainerStyle={{ backgroundColor: 'transparent' }}
  //                     layout="first"
  //                     onChangeText={(value) => {
  //                       const filteredText = value.replace(/[<>{}()\[\]&'\"*!;]/g, '');
  //                       handleInputChange('rawMobileNumber', filteredText);
  //                       // handleInputChange('mobileNumber', filteredText);
  //                       if (value !== filteredText) {
  //                         showToast(t, 'forbiddenChars', 'navToast')
  //                       }
  //                     }}
  //                     onChangeFormattedText={(value) => {
  //                       if (value.startsWith('+')) {
  //                         const match = value.match(/^\+(\d{1,3})(.*)/);
  //                         if (match && formData.fromProfileScreen) {
  //                           const countryCode = match[1];
  //                           const mobileNumber = match[2];
  //                           handleInputChange('countryCode', countryCode);
  //                           handleInputChange('mobileNumber', mobileNumber);
  //                           console.log('Country Code:', countryCode);
  //                           console.log('Mobile Number:', mobileNumber);
  //                         }
  //                         // handleInputChange('mobileNumber', value);
  //                         // console.log(value)
  //                         const formatted = formatIncompletePhoneNumber(value);
  //                         // console.log(formatted)
  //                         handleInputChange('formattedMobileNumber', formatted)
  //                         // checkMobileFormat();
  //                         if (isPossiblePhoneNumber(value, formData.countryCode)) {
  //                           if (isValidPhoneNumber(value, formData.countryCode)) {
  //                             handleInputChange('isValidMobileNumber', true);
  //                             handleInputChange('mobileNumberErrTxt', '');
  //                           }
  //                         }
  //                       }
  //                     }
  //                     }
  //                     onChangeCountry={(country) => {
  //                       console.log('country code', country)
  //                       handleInputChange('countryCallingCode', country.cca2);
  //                       handleInputChange('countryCode', country.callingCode[0]);
  //                     }}
  //                     textInputStyle={{
  //                       backgroundColor: 'transparent',
  //                       // backgroundColor: isDarkTheme ? darkTheme.background : lightTheme.background,
  //                       color: textcolor1, fontFamily: 'Poppins-Italic',
  //                       height: 40, width: '100%',
  //                       alignSelf: 'center', paddingBottom: Platform.OS === 'ios' ? -1 : 8
  //                     }}
  //                     textInputProps={{
  //                       placeholderTextColor: "rgba(255, 255, 255, 0.7)",
  //                       returnKeyType: 'next',
  //                       placeholder: t('mobileNumber'),
  //                       onFocus: () => handleInputChange('isMobileInputFocused', true),
  //                       onBlur: () => {
  //                         handleInputChange('isMobileInputFocused', false);

  //                         checkMobileFormat();
  //                       },
  //                       selectionColor: isDarkTheme ? darkTheme.mobileInputSelection : lightTheme.mobileInputSelection,
  //                       onSubmitEditing: () => {
  //                         passwordRef.current.focus();
  //                         checkMobileFormat();
  //                       }


  //                     }}
  //                     codeTextStyle={{
  //                       color: isDarkTheme ? darkTheme.textInputTextColor : lightTheme.textInputTextColor, marginLeft: -10
  //                     }}
  //                     renderDropdownImage={
  //                       <Icon
  //                         name="caret-down"
  //                         color={isDarkTheme ? darkTheme.deepOrange : lightTheme.aqua}
  //                         size={18}
  //                       />
  //                     }
  //                     // countryPickerProps={{
  //                     //     tintColor: isDarkTheme ? 'white' : 'black',
  //                     // }}

  //                     withDarkTheme={isDarkTheme ? true : false}
  //                     // autoFocus
  //                     containerStyle={{
  //                       height: 50, width: '90%',
  //                       marginTop: 15,
  //                       marginBottom: 10,
  //                       marginStart: 20,
  //                       marginEnd: 20,
  //                       alignSelf: 'center',
  //                       backgroundColor: 'transparent',
  //                       // backgroundColor: isDarkTheme ? darkTheme.background : lightTheme.background,
  //                       borderBottomWidth: formData.mobileNumberErrTxt !== '' ? 2 : formData.isMobileInputFocused ? 2 : 1,
  //                       borderBottomColor: formData.mobileNumberErrTxt !== ''
  //                         ? sharedTheme.error
  //                         : formData.isMobileInputFocused
  //                           ? (isDarkTheme ? darkTheme.mobileInputBorderBottomFocused : lightTheme.mobileInputBorderBottomFocused)
  //                           : (isDarkTheme ? darkTheme.mobileInputBorderBottomNotFocused : lightTheme.mobileInputBorderBottomNotFocused),
  //                     }}
  //                     flagButtonStyle={{ height: 40, alignSelf: 'center', }}
  //                     onSubmitEditing={() => handleInputChange('showCalendar', true)}
  //                   />
  //                   {/* <PhoneInput
  //               value={`${formData.mobileNumber}`}
  //               ref={mobileNumberRef}
  //               textContainerStyle={{
  //                 backgroundColor: isDarkTheme ? darkTheme.background : lightTheme.background,
  //               }}
  //               layout="first"
  //               onChangeText={(value) => {
  //                 const filteredText = value.replace(/[<>{}()\[\]&'\"*!;]/g, '');
  //                 handleInputChange('mobileNumber', filteredText);
  //                 if (value !== filteredText) {
  //                   showToast(t, 'forbiddenChars', 'navToast');
  //                 }
  //               }}
  //               onChangeFormattedText={(value) => {
  //                 console.log('Formatted Value:', value);
  //                 if (value.startsWith('+')) {
  //                   const match = value.match(/^\+(\d{1,3})(.*)/); // Extract country code and number
  //                   if (match) {
  //                     const countryCode = match[1];
  //                     const mobileNumber = match[2];

  //                     handleInputChange('countryCode', countryCode);
  //                     handleInputChange('mobileNumber', mobileNumber);

  //                     console.log('Country Code:', countryCode);
  //                     console.log('Mobile Number:', mobileNumber);
  //                   }
  //                 }

  //                 // Validate and update formatted number
  //                 const formatted = formatIncompletePhoneNumber(value);
  //                 handleInputChange('formattedMobileNumber', formatted);
  //                 if (isPossiblePhoneNumber(formData.mobileNumber, `+${formData.countryCode}`)) {
  //                   if (isValidPhoneNumber(formData.mobileNumber, `+${formData.countryCode}`)) {
  //                     handleInputChange('isValidMobileNumber', true);
  //                     handleInputChange('mobileNumberErrTxt', '');
  //                   }
  //                 }
  //               }}
  //               onChangeCountry={(country) => {
  //                 console.log('Country Code:', country);
  //                 handleInputChange('countryCallingCode', country.cca2);
  //                 handleInputChange('countryCode', country.callingCode[0]);
  //               }}
  //               textInputStyle={{
  //                 backgroundColor: isDarkTheme ? darkTheme.background : lightTheme.background,
  //                 color: isDarkTheme ? darkTheme.textInputTextColor : lightTheme.textInputTextColor,
  //                 height: 40,
  //                 width: '100%',
  //                 alignSelf: 'center',
  //                 paddingBottom: Platform.OS === 'ios' ? -1 : 8,
  //               }}
  //               textInputProps={{
  //                 placeholderTextColor: isDarkTheme ? darkTheme.textInputLabel : lightTheme.textInputLabel,
  //                 returnKeyType: 'next',
  //                 placeholder: t('mobileNumber'),
  //                 onFocus: () => handleInputChange('isMobileInputFocused', true),
  //                 onBlur: () => {
  //                   handleInputChange('isMobileInputFocused', false);
  //                   checkMobileFormat();
  //                 },
  //                 selectionColor: isDarkTheme ? darkTheme.mobileInputSelection : lightTheme.mobileInputSelection,
  //                 onSubmitEditing: () => {
  //                   passwordRef.current.focus();
  //                   checkMobileFormat();
  //                 },
  //               }}
  //               codeTextStyle={{
  //                 color: isDarkTheme ? darkTheme.textInputTextColor : lightTheme.textInputTextColor,
  //                 marginLeft: -10,
  //               }}
  //               renderDropdownImage={
  //                 <Icon
  //                   name="caret-down"
  //                   color={isDarkTheme ? darkTheme.textInputTextColor : lightTheme.textInputTextColor}
  //                   size={18}
  //                 />
  //               }
  //               withDarkTheme={isDarkTheme}
  //               containerStyle={{
  //                 height: 50,
  //                 width: '90%',
  //                 marginTop: 15,
  //                 marginBottom: 10,
  //                 marginStart: 20,
  //                 marginEnd: 20,
  //                 alignSelf: 'center',
  //                 backgroundColor: isDarkTheme ? darkTheme.background : lightTheme.background,
  //                 borderBottomWidth:
  //                   formData.mobileNumberErrTxt !== '' ? 2 : formData.isMobileInputFocused ? 2 : 1,
  //                 borderBottomColor:
  //                   formData.mobileNumberErrTxt !== ''
  //                     ? sharedTheme.error
  //                     : formData.isMobileInputFocused
  //                       ? isDarkTheme
  //                         ? darkTheme.mobileInputBorderBottomFocused
  //                         : lightTheme.mobileInputBorderBottomFocused
  //                       : isDarkTheme
  //                         ? darkTheme.mobileInputBorderBottomNotFocused
  //                         : lightTheme.mobileInputBorderBottomNotFocused,
  //               }}
  //               flagButtonStyle={{
  //                 height: 40,
  //                 alignSelf: 'center',
  //               }}
  //               onSubmitEditing={() => handleInputChange('showCalendar', true)}
  //             /> */}


  //                   <View style={{
  //                     flexDirection: 'row',
  //                     backgroundColor: 'transparent',
  //                     alignItems: 'center',
  //                     alignSelf: 'center',
  //                     width: '90%',
  //                     marginBottom: -5,
  //                     marginTop: -5,
  //                     // display: (!formData.isValidMobileNumber && (formData.mobileNumber !== '')) ? 'flex' : 'none'
  //                     // display: (formData.mobileNumber !== '' && !formData.isValidMobileNumber) ? 'flex' : 'none'
  //                     display: (formData.mobileNumberErrTxt !== '') ? 'flex' : 'none'

  //                   }}>
  //                     <Icon name="alert" color={sharedTheme.error} size={25} style={{
  //                       height: 30,
  //                       width: 30,
  //                       verticalAlign: 'middle',
  //                       textAlign: 'center',
  //                     }} />
  //                     <Text maxFontSizeMultiplier={1} allowFontScaling adjustsFontSizeToFit style={{
  //                       color: sharedTheme.error,
  //                       fontSize: 15,
  //                       fontWeight: 'bold'
  //                     }}>
  //                       {formData.mobileNumberErrTxt}
  //                     </Text>
  //                   </View>

  //                   {/* <TextInput
  //               ref={mobileNumberRef}
  //               label={<Text maxFontSizeMultiplier={1} allowFontScaling adjustsFontSizeToFit style={{ color: isDarkTheme ? darkTheme.textInputLabel : lightTheme.textInputLabel }}>{t('mobileNumber')}</Text>}
  //               value={formData.mobileNumber}
  //               onChangeText={(text) => {

  //                 const filteredText = text.replace(/[<>{}()\[\]&'\"*!;]/g, '');

  //                 handleInputChange("mobileNumber", filteredText)
  //                 if (text !== filteredText) {
  //                   showToast(t, 'forbiddenChars', 'navToast')
  //                 }
  //               }}
  //               style={{
  //                 width: "90%",
  //                 borderRadius: 5,
  //                 marginTop: 20,
  //                 alignSelf: "center",
  //                 backgroundColor: "transparent",
  //               }}
  //               accessible
  //               focusable
  //               mode="flat"
  //               textColor={isDarkTheme ? darkTheme.primaryText : lightTheme.primaryText}
  //               left={<TextInput.Icon icon={mobileNumber} iconColor={isDarkTheme ? darkTheme.textInputIconColor : lightTheme.textInputIconColor} />}
  //               activeUnderlineColor={isDarkTheme ? darkTheme.textInputActiveUnderline : lightTheme.textInputActiveUnderline}
  //               iconColor={isDarkTheme ? darkTheme.textInputTextColor : lightTheme.textInputTextColor}
  //               returnKeyType="next"
  //               keyboardType="numeric"
  //               onSubmitEditing={() => firstNameRef.current.focus()}
  //             /> */}

  //                   <TextInput
  //                     label={<Text maxFontSizeMultiplier={1} allowFontScaling adjustsFontSizeToFit style={{ color: "rgba(255, 255, 255, 0.7)", fontFamily: 'Poppins-Italic' }}>{t('dob')}</Text>}
  //                     value={formData.dobDisp}
  //                     style={{
  //                       width: "90%",
  //                       borderRadius: 5,
  //                       marginTop: 20,
  //                       alignSelf: "center",
  //                       backgroundColor: "transparent",
  //                     }}
  //                     editable={false}
  //                     accessible
  //                     focusable
  //                     mode="flat"
  //                     textColor={textcolor1}
  //                     activeUnderlineColor={isDarkTheme ? darkTheme.orange : lightTheme.aqua}
  //                     left={<TextInput.Icon icon={dob} iconColor={sharedTheme.white} />}
  //                     right={<TextInput.Icon icon={calendar} size={25} iconColor={sharedTheme.white} onPress={(e) => {
  //                       Keyboard.dismiss();
  //                       handleInputChange('showCalendar', !formData.showCalendar)
  //                     }} />}
  //                     iconColor={isDarkTheme ? darkTheme.orange : lightTheme.deepOrange}
  //                     returnKeyType="done"
  //                     onSubmitEditing={() => Keyboard.dismiss()}
  //                   />

  //                   <TextInput
  //                     ref={userNameRef}
  //                     label={<Text maxFontSizeMultiplier={1} allowFontScaling adjustsFontSizeToFit style={{ color: "rgba(255, 255, 255, 0.7)", fontFamily: 'Poppins-Italic', }}>{t('userName')}</Text>}
  //                     value={formData.userName}
  //                     onChangeText={(text) => {
  //                       const filteredText = text.replace(/[<>{}()\[\]&'\"*!;]/g, '');
  //                       handleInputChange("userName", filteredText)
  //                       if (text !== filteredText) {
  //                         showToast(t, 'forbiddenChars', 'navToast')
  //                       }
  //                     }}
  //                     style={{
  //                       width: "90%",
  //                       borderRadius: 5,
  //                       marginTop: 20,
  //                       alignSelf: "center",
  //                       backgroundColor: "transparent",
  //                     }}
  //                     focusable
  //                     accessible
  //                     mode="flat"
  //                     textColor={textcolor1}
  //                     left={<TextInput.Icon icon={user} iconColor={sharedTheme.white} />}
  //                     activeUnderlineColor={isDarkTheme ? darkTheme.orange : lightTheme.aqua}
  //                     iconColor={isDarkTheme ? darkTheme.textInputTextColor : lightTheme.textInputTextColor}
  //                     returnKeyType="next"
  //                     onSubmitEditing={() => firstNameRef.current.focus()}
  //                   />

  //                   <TextInput
  //                     ref={firstNameRef}
  //                     label={<Text maxFontSizeMultiplier={1} allowFontScaling adjustsFontSizeToFit style={{ color: "rgba(255, 255, 255, 0.7)", fontFamily: 'Poppins-Italic' }}>{t('firstName')}</Text>}
  //                     value={formData.firstName}
  //                     onChangeText={(text) => {
  //                       const filteredText = text.replace(/[<>{}()\[\]&'\"*!;]/g, '');
  //                       handleInputChange("firstName", filteredText)
  //                       if (text !== filteredText) {
  //                         showToast(t, 'forbiddenChars', 'navToast')
  //                       }
  //                     }}
  //                     style={{
  //                       width: "90%",
  //                       borderRadius: 5,
  //                       marginTop: 20,
  //                       alignSelf: "center",
  //                       backgroundColor: "transparent",
  //                       fontFamily: 'Poppins-Italic'
  //                     }}
  //                     focusable
  //                     accessible
  //                     mode="flat"
  //                     textColor={textcolor1}
  //                     left={<TextInput.Icon icon={user} iconColor={sharedTheme.white} />}
  //                     activeUnderlineColor={isDarkTheme ? darkTheme.orange : lightTheme.aqua}
  //                     iconColor={isDarkTheme ? darkTheme.textInputTextColor : lightTheme.textInputTextColor}
  //                     returnKeyType="next"
  //                     onSubmitEditing={() => lastNameRef.current.focus()}
  //                   />

  //                   <TextInput
  //                     ref={lastNameRef}
  //                     label={<Text maxFontSizeMultiplier={1} allowFontScaling adjustsFontSizeToFit style={{ color: "rgba(255, 255, 255, 0.7)", fontFamily: 'Poppins-Italic' }}>{t('lastName')}</Text>}
  //                     value={formData.lastName}
  //                     onChangeText={(text) => {

  //                       const filteredText = text.replace(/[<>{}()\[\]&'\"*!;]/g, '');

  //                       handleInputChange("lastName", filteredText)
  //                       if (text !== filteredText) {
  //                         showToast(t, 'forbiddenChars', 'navToast')
  //                       }
  //                     }}
  //                     style={{
  //                       width: "90%",
  //                       borderRadius: 5,
  //                       marginTop: 20,
  //                       alignSelf: "center",
  //                       backgroundColor: "transparent",
  //                       fontFamily: 'Poppins-Italic'
  //                     }}
  //                     accessible
  //                     focusable
  //                     mode="flat"
  //                     textColor={textcolor1}
  //                     left={<TextInput.Icon icon={user} iconColor={sharedTheme.white} />}
  //                     activeUnderlineColor={isDarkTheme ? darkTheme.orange : lightTheme.aqua}
  //                     iconColor={isDarkTheme ? darkTheme.textInputTextColor : lightTheme.textInputTextColor}
  //                     returnKeyType="next"
  //                     onSubmitEditing={() => passwordRef.current.focus()}
  //                   />

  //                   <TextInput
  //                     ref={passwordRef}
  //                     label={<Text maxFontSizeMultiplier={1} allowFontScaling adjustsFontSizeToFit style={{
  //                       color: "rgba(255, 255, 255, 0.7)",
  //                       fontFamily: 'Poppins-Italic'
  //                     }}>{t('password')}</Text>}
  //                     value={formData.password}
  //                     secureTextEntry={!formData.isPasswordVisible}
  //                     onChangeText={(text) => {
  //                       handleInputChange('password', text);
  //                       handlePasswordChange(text);
  //                     }}
  //                     style={{
  //                       width: "90%",
  //                       borderRadius: 5,
  //                       marginTop: 20,
  //                       alignSelf: "center",
  //                       backgroundColor: "transparent",
  //                       display: formData.fromProfileScreen ? 'none' : 'flex',
  //                       fontFamily: 'Poppins-Italic'
  //                     }}
  //                     accessible
  //                     focusable
  //                     mode="flat"
  //                     textColor={textcolor1}
  //                     activeUnderlineColor={isDarkTheme ? darkTheme.orange : lightTheme.aqua}
  //                     left={<TextInput.Icon icon={password} iconColor={sharedTheme.white} />}
  //                     right={<TextInput.Icon icon={formData.isPasswordVisible ? passOn : passOff} size={25} iconColor={sharedTheme.white} onPress={(e) => {
  //                       Keyboard.dismiss();
  //                       handleInputChange('isPasswordVisible', !formData.isPasswordVisible)
  //                     }} />}
  //                     iconColor={isDarkTheme ? darkTheme.textInputTextColor : lightTheme.textInputTextColor}
  //                     returnKeyType="done"
  //                     onSubmitEditing={() => Keyboard.dismiss()}
  //                     error={formData.isValidPassword ? false : true}
  //                   />

  //                   <View style={{ backgroundColor: 'rgba(255,255,255,0.85)', marginTop: '2%', borderRadius: 5 }}>
  //                     <Text maxFontSizeMultiplier={1} allowFontScaling adjustsFontSizeToFit
  //                       style={{
  //                         textShadowColor: 'black',
  //                         fontSize: 13, color: formData.isValidPassword ? lightTheme.validPassword : sharedTheme.error, margin: 5, textAlign: 'center', fontWeight: 900, display: formData.fromProfileScreen ? 'none' : 'flex'
  //                       }}>{t('passwordRegex1') + '\n' + t('passwordRegex2')}</Text>
  //                   </View>
  //                   {/* <AdvancedButton
  //                 customColors={{
  //                   colors: ["#E8672E", "#131A53"],
  //                   titleColor: textcolor1,
  //                 }}
  //                 // size="medium"
  //                 title={formData.fromProfileScreen ? "Submit" : t('registerNow')}
  //                 onPress={() => {
  //                   handleRegisterButtonClick()
  //                 }}
  //                 isDisabled={formData.isButtonDisabled}

  //                 // isLoading={loading}
  //                 style={{
  //                   titleColor: textcolor1,
  //                   width: 200,
  //                   height: 60,
  //                   borderRadius: 15,
  //                   alignSelf: 'center',
  //                   justifyContent: 'center',
  //                   margintop: '15%',
  //                   fontFamily: 'OpenSans-Bold',
  //                 }} /> */}

  //                   <AwesomeButton
  //                     width={200}
  //                     height={60}
  //                     borderRadius={10}
  //                     raiseLevel={6}
  //                     style={{
  //                       marginTop: 20,
  //                       marginBottom: 20,
  //                     }}
  //                     backgroundColor={darkTheme.statusBar}
  //                     backgroundDarker={lightTheme.statusBar}
  //                     onPress={() => handleRegisterButtonClick()}
  //                     disabled={formData.isButtonDisabled}
  //                   >
  //                     <Text style={{ color: lightTheme.statusBar, fontWeight: 'bold', fontSize: 20, fontFamily: 'OpenSans-Bold' }}>{formData.fromProfileScreen ? "Submit" : t('registerNow')}</Text>
  //                   </AwesomeButton>

  //                   {/* <Button
  //                 style={{
  //                   backgroundColor: isDarkTheme
  //                     ? (formData.isButtonDisabled ? darkTheme.buttonDisabled : darkTheme.buttonEnabled)
  //                     : (formData.isButtonDisabled ? lightTheme.buttonDisabled : lightTheme.buttonEnabled),
  //                   width: 200,
  //                   height: 60,
  //                   borderRadius: 10,
  //                   alignSelf: "center",
  //                   justifyContent: "center",
  //                   marginTop: 20,
  //                   marginBottom: 20,
  //                   borderColor: isDarkTheme
  //                     ? (formData.isButtonDisabled ? darkTheme.buttonBorderDisabled : darkTheme.buttonBorderEnabled)
  //                     : (formData.isButtonDisabled ? lightTheme.buttonBorderDisabled : lightTheme.buttonBorderEnabled),
  //                   borderWidth: 2,
  //                 }}
  //                 disabled={formData.isButtonDisabled}
  //                 onPress={() => handleRegisterButtonClick()}
  //                 activeStyle={{ backgroundColor: isDarkTheme ? darkTheme.buttonActiveStyle : lightTheme.buttonActiveStyle }}
  //               >
  //                 <Text maxFontSizeMultiplier={1} allowFontScaling adjustsFontSizeToFit style={{ fontSize: 22, color: formData.isButtonDisabled ? sharedTheme.buttonTextDisabled : sharedTheme.buttonTextEnabled, fontWeight: "800", textAlignVertical: 'center', textAlign: 'center' }}>{!formData.fromProfileScreen ? "Submit" : t('registerNow')}</Text>
  //               </Button> */}

  //                   <View style={{
  //                     flexDirection: 'row', display: 'flex', width: '100%', justifyContent: 'center', display: formData.fromProfileScreen ? 'none' : 'flex'
  //                   }}>
  //                     <Text accessible accessibilityLabel="Already have an account" accessibilityRole="text" accessibilityHint="Click to go to login page" maxFontSizeMultiplier={1} allowFontScaling adjustsFontSizeToFit style={{ fontSize: 16, textAlign: 'center', color: textcolor1, width: '65%', paddingStart: 10, fontFamily: 'Poppins-Italic' }}>{t('alreadyHaveAnAccount')} <Text accessible accessibilityLabel="Login" accessibilityRole="link" maxFontSizeMultiplier={1} allowFontScaling adjustsFontSizeToFit onPress={() => { navigation.navigate('LoginScreen') }} style={{
  //                       textDecorationLine: 'underline', color: sharedTheme.aqua, fontSize: 17, textAlign: 'center', fontFamily: 'Poppins-Bold', fontWeight: 'bold'
  //                     }}>{t('login')}</Text></Text>
  //                   </View>

  //                   <DateTimePickerModal
  //                     isVisible={formData.showCalendar}
  //                     mode="date"
  //                     onConfirm={handleDatePickerConfirm}
  //                     maximumDate={new Date()}
  //                     onCancel={() => { handleInputChange("showCalendar", !formData.showCalendar) }
  //                     }
  //                   />

  //                   {/* <Text style={{ fontSize: 15, color: isDarkTheme ? "white" : "black", textAlign: "center", fontWeight: "bold", position:'absolute', bottom:5 }}>
  //               Version: {buildNumber}
  //             </Text> */}
  //                 </View>

  //                 {/* </ScrollView> */}
  //               </ScrollView>
  //             </View>
  //             {/* </KeyboardAvoidingView> */}
  //             {/* </ScrollView> */}
  //           </SafeAreaView>
  //         </View>

  //         <View style={{
  //           width: '95%', alignSelf: 'center', paddingTop: '25%', bottom: 5, position: 'absolute', display: formData.fromProfileScreen ? 'none' : 'flex'
  //         }}>
  //           <Text accessible accessibilityLabel="By continuing, you agree to our Beam's Terms & Conditions and Privacy Policy" maxFontSizeMultiplier={1} allowFontScaling adjustsFontSizeToFit style={{ fontSize: 16, textAlign: 'center', color: textcolor1, fontFamily: 'Poppins-Italic', marginBottom: 20, fontWeight: 'bold' }}>{t('byContinuing')} <Text accessible accessibilityLabel="Terms and Conditions" accessibilityHint="Click to open terms & conditions" accessibilityRole="link" maxFontSizeMultiplier={1} allowFontScaling adjustsFontSizeToFit style={{ textDecorationLine: 'underline', color: sharedTheme.aqua, fontFamily: 'Poppins-Bold' }}>{t('termsAndConditions')}</Text> {t('and')} <Text accessible accessibilityLabel="privacy policy" accessibilityHint="Click to open the privacy policy" accessibilityRole="link" maxFontSizeMultiplier={1} allowFontScaling adjustsFontSizeToFit style={{ textDecorationLine: 'underline', color: sharedTheme.aqua, fontFamily: 'Poppins-Bold' }}>{t('privacyPolicy')}</Text></Text>
  //           {/* <Text style={{ fontSize: 15, textAlign: 'center', color: 'white', fontWeight: 'bold', marginBottom: 20 }}>By continuing, you agree to our Beam's <Text style={{ textDecorationLine: 'underline', color: 'yellow' }}>Terms & Conditions</Text> and <Text style={{ textDecorationLine: 'underline', color: 'yellow' }}>Privacy Policy</Text></Text> */}
  //           {/* <Text accessible accessibilityLabel={"App Version - " + buildNumber} accessibilityRole="text" maxFontSizeMultiplier={1} allowFontScaling adjustsFontSizeToFit style={{ fontSize: 15, color: isDarkTheme ? "white" : "black", textAlign: 'center', fontWeight: 'bold' }}>Version: {buildNumber}</Text> */}
  //         </View>
  //       </ImageBackground>

  //       {/* <Text style={{ fontSize: 15, color: isDarkTheme ? "white" : "black", textAlign: "center", fontWeight: "bold", position: 'absolute', bottom: 15, width: '100%' }}>
  //           Version: {buildNumber}
  //         </Text> */}
  //     </Provider>
  //   </>
  // );

  return (
    <>
      <Provider>
        <ImageBackground source={require('../../Images/registrationBackground.png')}
          resizeMode='stretch'
          style={{
            flex: 1,
            height: dimensions.window.height,
            width: dimensions.window.width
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
                {/* <Appbar.Action
                  icon={formData.fromProfileScreen ? require('../../Images/previous.png') : language}
                  iconColor={sharedTheme.white}
                  size={30}
                  onPress={() => {
                    if (formData.fromProfileScreen) {
                      navigation.goBack();
                    } else {
                      navigation.navigate("ChangeLanguage");
                    }
                  }}
                /> */}
                {formData.fromProfileScreen ? (
                  <Pressable onPress={() => navigation.goBack()}>
                    <Image
                      source={require('../../Images/previous.png')}
                      style={{ width: 30, height: 30, tintColor: 'white' }}
                    />
                  </Pressable>
                ) : (
                  <Pressable onPress={() => navigation.navigate("ChangeLanguage")}>
                    <LottieView
                      source={require('../../Utils/LottieAnimations/changeLanguage.json')}
                      autoPlay
                      loop
                      style={{
                        width: 130,
                        height: 100,
                        marginLeft: -30,
                      }}
                    />
                  </Pressable>
                )}
              </Appbar.Header>
              <View style={{ flex: 1, paddingTop: 70, paddingBottom: 90 }}>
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
                    accessibilityLabel="Step into the world of Beam!"
                    maxFontSizeMultiplier={1}
                    allowFontScaling
                    adjustsFontSizeToFit
                    style={{
                      fontSize: 26,
                      textAlign: 'center',
                      color: textcolor1,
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
                      color: textcolor1,
                      marginTop: '6%',
                      fontFamily: 'Poppins-Bold',
                      fontWeight: 'bold',
                      display: formData.fromProfileScreen ? 'none' : 'flex'
                    }}>
                    {t('loginToYourAccount')}
                  </Text>

                  {/* <TextInput
                    ref={emailRef}
                    label={<Text style={{ color: "rgba(255, 255, 255, 0.7)", fontFamily: 'Poppins-Italic' }}>{t('emailId')}</Text>}
                    value={formData.email}
                    onChangeText={(text) => {
                      const filteredText = text.replace(/[<>{}()\[\]&'\"*!;]/g, '');
                      handleInputChange('email', filteredText);
                      if (text !== filteredText) {
                        console.log(filteredText);
                        showToast(t,'forbiddenChars', 'info')
                      }
                    }}
                    style={{
                      width: "90%",
                      borderRadius: 5,
                      marginTop: 20,
                      alignSelf: "center",
                      backgroundColor: "transparent",
                    }}
                    focusable
                    accessible
                    mode="flat"
                    textColor={textcolor1}
                    left={<TextInput.Icon icon={email} iconColor={sharedTheme.white} />}
                    activeUnderlineColor={isDarkTheme ? darkTheme.orange : lightTheme.aqua}
                    keyboardType="email-address"
                    iconColor={isDarkTheme ? darkTheme.textInputTextColor : lightTheme.textInputTextColor}
                    returnKeyType="next"
                    onSubmitEditing={() => mobileNumberRef.current.focus}
                  /> */}
                  <TextInput
                    ref={emailRef}
                    label={
                      <Text style={{ color: "rgba(255, 255, 255, 0.7)", fontFamily: 'Poppins-Italic' }}>
                        {t('emailId')} <Text style={{ color: darkTheme.red }}>*</Text>
                      </Text>
                    }
                    value={formData.email}
                    onChangeText={(text) => {
                      const filteredText = text.replace(/[<>{}()\[\]&'\"*!;]/g, '');
                      handleInputChange('email', filteredText);
                      if (text !== filteredText) {
                        showToast(t, 'forbiddenChars', 'navToast');
                      }
                    }}
                    onBlur={() => {
                      const email = formData.email.trim();
                      const gmailRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;

                      // if (email === '') {
                      //   showToast(t, 'emailRequired', 'info'); // Required field check
                      // } else if (!gmailRegex.test(email)) {
                      //   showToast(t, 'invalidGmail', 'info'); // Invalid Gmail format
                      // }
                    }}
                    style={{
                      width: "90%",
                      borderRadius: 5,
                      marginTop: 20,
                      alignSelf: "center",
                      backgroundColor: "transparent",
                    }}
                    focusable
                    accessible
                    mode="flat"
                    textColor={textcolor1}
                    left={<TextInput.Icon icon={email} iconColor={sharedTheme.white} />}
                    activeUnderlineColor={isDarkTheme ? darkTheme.orange : lightTheme.aqua}
                    keyboardType="email-address"
                    iconColor={isDarkTheme ? darkTheme.textInputTextColor : lightTheme.textInputTextColor}
                    returnKeyType="next"
                    onSubmitEditing={() => {
                      const email = formData.email.trim();
                      const gmailRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;

                      if (email === '') {
                        showToast(t, 'emailRequired', 'navToast');
                      } else if (!gmailRegex.test(email)) {
                        showToast(t, 'invalidGmail', 'navToast');
                      } else if (email.length > 45) {
                        showToast(t, 'emailIdIsTooLong', 'navToast')
                      } else {
                        mobileNumberRef.current.focus;
                      }
                    }}
                  />
                  <PhoneInput
                    // key={`${formData.rawMobileNumber}`}
                    value={formData.rawMobileNumber}
                    defaultCode="IN"
                    ref={mobileNumberRef}
                    textContainerStyle={{ backgroundColor: 'transparent' }}
                    layout="first"
                    onChangeText={(value) => {
                      const filteredText = value.replace(/[<>{}()\[\]&'\"*!;]/g, '');
                      handleInputChange('rawMobileNumber', filteredText);
                      handleInputChange('mobileNumber', filteredText);
                      if (value !== filteredText) {
                        showToast(t, 'forbiddenChars', 'navToast')
                      }
                    }}
                    onChangeFormattedText={(value) => {
                      if (value.startsWith('+')) {
                        const match = value.match(/^\+(\d{1,2})(.*)/);
                        if (match && formData.fromProfileScreen) {
                          const countryCode = match[1];
                          const mobileNumber = match[2];
                          handleInputChange('countryCode', countryCode);
                          handleInputChange('mobileNumber', mobileNumber);
                          // console.log('Country Code:', countryCode);
                          // console.log('Mobile Number:', mobileNumber);
                        }
                        // handleInputChange('mobileNumber', value);
                        const formatted = formatIncompletePhoneNumber(value);
                        // console.log(formatted)
                        handleInputChange('formattedMobileNumber', formatted)
                        // checkMobileFormat();
                        if (isPossiblePhoneNumber(value, formData.countryCallingCode)) {
                          if (isValidPhoneNumber(value, formData.countryCallingCode)) {
                            handleInputChange('isValidMobileNumber', true);
                            handleInputChange('mobileNumberErrTxt', '');
                          }
                        }
                      }
                    }
                    }
                    onChangeCountry={(country) => {
                      console.log('country code', country)
                      handleInputChange('countryCallingCode', country.cca2);
                      handleInputChange('countryCode', country.callingCode[0]);
                    }}

                    textInputStyle={{
                      backgroundColor: 'transparent',
                      color: textcolor1, fontFamily: 'Poppins-Italic',
                      height: 40, width: '100%',
                      alignSelf: 'center', paddingBottom: Platform.OS === 'ios' ? -1 : 8
                    }}
                    textInputProps={{
                      placeholderTextColor: "rgba(255, 255, 255, 0.7)",
                      returnKeyType: 'next',
                      placeholder: t('mobileNumber'),
                      onFocus: () => handleInputChange('isMobileInputFocused', true),
                      onBlur: () => {
                        handleInputChange('isMobileInputFocused', false);
                        // checkMobileFormat();
                      },
                      selectionColor: isDarkTheme ? darkTheme.mobileInputSelection : lightTheme.mobileInputSelection,
                      onSubmitEditing: () => {
                        checkMobileFormat();
                        Keyboard.dismiss();
                      }
                    }}
                    codeTextStyle={{
                      color: isDarkTheme ? darkTheme.textInputTextColor : lightTheme.textInputTextColor, marginLeft: -10
                    }}
                    renderDropdownImage={
                      <Icon
                        name="caret-down"
                        color={isDarkTheme ? darkTheme.deepOrange : lightTheme.aqua}
                        size={18}
                      />
                    }

                    withDarkTheme={isDarkTheme ? true : false}
                    containerStyle={{
                      height: 50, width: '90%',
                      marginTop: 15,
                      marginBottom: 10,
                      marginStart: 20,
                      marginEnd: 20,
                      alignSelf: 'center',
                      backgroundColor: 'transparent',
                      borderBottomWidth: formData.mobileNumberErrTxt !== '' ? 2 : formData.isMobileInputFocused ? 2 : 1,
                      borderBottomColor: formData.mobileNumberErrTxt !== ''
                        ? sharedTheme.error
                        : formData.isMobileInputFocused
                          ? (isDarkTheme ? darkTheme.mobileInputBorderBottomFocused : lightTheme.mobileInputBorderBottomFocused)
                          : (isDarkTheme ? darkTheme.mobileInputBorderBottomNotFocused : lightTheme.mobileInputBorderBottomNotFocused),
                    }}
                    flagButtonStyle={{ height: 40, alignSelf: 'center', }}
                  />

                  <View style={{
                    flexDirection: 'row',
                    backgroundColor: 'transparent',
                    alignItems: 'center',
                    alignSelf: 'center',
                    width: '90%',
                    marginBottom: -5,
                    marginTop: -5,
                    display: (formData.mobileNumberErrTxt !== '') ? 'flex' : 'none'

                  }}>

                    <Icon name="alert" color={sharedTheme.error} size={25} style={{
                      height: 30,
                      width: 30,
                      verticalAlign: 'middle',
                      textAlign: 'center',
                    }} />

                    <Text maxFontSizeMultiplier={1} allowFontScaling adjustsFontSizeToFit style={{
                      color: sharedTheme.error,
                      fontSize: 15,
                      fontWeight: 'bold'
                    }}>
                      {formData.mobileNumberErrTxt}
                    </Text>
                  </View>

                  <TextInput
                    label={<Text maxFontSizeMultiplier={1} allowFontScaling adjustsFontSizeToFit style={{ color: "rgba(255, 255, 255, 0.7)", fontFamily: 'Poppins-Italic' }}>{t('dob')}<Text style={{ color: 'red' }}> *</Text> </Text>}
                    value={formData.dobDisp}
                    style={{
                      width: "90%",
                      borderRadius: 5,
                      marginTop: 20,
                      alignSelf: "center",
                      backgroundColor: "transparent",
                      display: formData.fromProfileScreen ? 'none' : 'flex'
                    }}
                    editable={false}
                    accessible
                    focusable
                    mode="flat"
                    textColor={textcolor1}
                    activeUnderlineColor={isDarkTheme ? darkTheme.orange : lightTheme.aqua}
                    left={<TextInput.Icon icon={dob} iconColor={sharedTheme.white} />}
                    right={<TextInput.Icon icon={calendar} size={25} iconColor={sharedTheme.white} onPress={(e) => {
                      Keyboard.dismiss();
                      handleInputChange('showCalendar', !formData.showCalendar)
                    }} />}
                    iconColor={isDarkTheme ? darkTheme.orange : lightTheme.deepOrange}
                    returnKeyType="done"
                    onSubmitEditing={() => Keyboard.dismiss()}
                  />

                  <TextInput
                    ref={userNameRef}
                    label={<Text maxFontSizeMultiplier={1} allowFontScaling adjustsFontSizeToFit style={{ color: "rgba(255, 255, 255, 0.7)", fontFamily: 'Poppins-Italic', }}>{t('userName')} <Text style={{ color: darkTheme.red }}> *</Text></Text>}
                    value={formData.userName}
                    onChangeText={(text) => {
                      const filteredText = text.replace(/[<>{}()\[\]&'\"*!;]/g, '');
                      if (text.length > 18) {
                        showToast(t, 'usernameIsTooLong', 'navToast')
                      } else if (text == '') {
                        showToast(t, 'usernameIsEmpty', 'navToast')
                      }
                      handleInputChange("userName", filteredText)
                    }}
                    style={{
                      width: "90%",
                      borderRadius: 5,
                      marginTop: 20,
                      alignSelf: "center",
                      backgroundColor: "transparent",
                    }}
                    focusable
                    accessible
                    mode="flat"
                    textColor={textcolor1}
                    left={<TextInput.Icon icon={user} iconColor={sharedTheme.white} />}
                    activeUnderlineColor={isDarkTheme ? darkTheme.orange : lightTheme.aqua}
                    iconColor={isDarkTheme ? darkTheme.textInputTextColor : lightTheme.textInputTextColor}
                    returnKeyType="next"
                    onSubmitEditing={() => firstNameRef.current.focus()}
                    onBlur={() => {
                      if (formData.userName.length > 18) {
                        showToast(t, 'usernameIsTooLong', 'navToast')
                      } else if (formData.userName == '') {
                        showToast(t, 'usernameIsEmpty', 'navToast')
                      }
                    }}
                  />

                  <TextInput
                    ref={firstNameRef}
                    label={<Text maxFontSizeMultiplier={1} allowFontScaling adjustsFontSizeToFit style={{ color: "rgba(255, 255, 255, 0.7)", fontFamily: 'Poppins-Italic' }}>{t('firstName')}</Text>}
                    value={formData.firstName}
                    onChangeText={(text) => {
                      const filteredText = text.replace(/[<>{}()\[\]&'\"*!;]/g, '');
                      handleInputChange("firstName", filteredText)
                      if (text !== filteredText) {
                        showToast(t, 'forbiddenChars', 'navToast')
                      } else if (text.length > 18) {
                        showToast(t, 'firstnameIsTooLong', 'navToast')
                      }
                    }}
                    style={{
                      width: "90%",
                      borderRadius: 5,
                      marginTop: 20,
                      alignSelf: "center",
                      backgroundColor: "transparent",
                      fontFamily: 'Poppins-Italic'
                    }}
                    focusable
                    accessible
                    mode="flat"
                    textColor={textcolor1}
                    left={<TextInput.Icon icon={user} iconColor={sharedTheme.white} />}
                    activeUnderlineColor={isDarkTheme ? darkTheme.orange : lightTheme.aqua}
                    iconColor={isDarkTheme ? darkTheme.textInputTextColor : lightTheme.textInputTextColor}
                    returnKeyType="next"
                    onSubmitEditing={() => lastNameRef.current.focus()}
                  />

                  <TextInput
                    ref={lastNameRef}
                    label={<Text maxFontSizeMultiplier={1} allowFontScaling adjustsFontSizeToFit style={{ color: "rgba(255, 255, 255, 0.7)", fontFamily: 'Poppins-Italic' }}>{t('lastName')}</Text>}
                    value={formData.lastName}
                    onChangeText={(text) => {
                      const filteredText = text.replace(/[<>{}()\[\]&'\"*!;]/g, '');
                      handleInputChange("lastName", filteredText)
                      if (text !== filteredText) {
                        showToast(t, 'forbiddenChars', 'navToast')
                      } else if (text.length > 18) {
                        showToast(t, 'lastnameIsTooLong', 'navToast')
                      }
                    }}
                    style={{
                      width: "90%",
                      borderRadius: 5,
                      marginTop: 20,
                      alignSelf: "center",
                      backgroundColor: "transparent",
                      fontFamily: 'Poppins-Italic'
                    }}
                    accessible
                    focusable
                    mode="flat"
                    textColor={textcolor1}
                    left={<TextInput.Icon icon={user} iconColor={sharedTheme.white} />}
                    activeUnderlineColor={isDarkTheme ? darkTheme.orange : lightTheme.aqua}
                    iconColor={isDarkTheme ? darkTheme.textInputTextColor : lightTheme.textInputTextColor}
                    returnKeyType="next"
                    onSubmitEditing={() => passwordRef.current.focus()}
                  />

                  <TextInput
                    ref={passwordRef}
                    label={<Text maxFontSizeMultiplier={1} allowFontScaling adjustsFontSizeToFit style={{
                      color: "rgba(255, 255, 255, 0.7)",
                      fontFamily: 'Poppins-Italic'
                    }}>{t('password')} <Text style={{ color: darkTheme.red }}> *</Text></Text>}
                    value={formData.password}
                    secureTextEntry={!formData.isPasswordVisible}
                    onChangeText={(text) => {
                      handleInputChange('password', text);
                      if (text.length > 20) {
                        showToast(t, 'passwordIsTooLong', 'navToast')
                      } else if (text == '') {
                        showToast(t, 'passwordIdMandatory', 'navToast')
                      }
                      handlePasswordChange(text);
                    }}
                    style={{
                      width: "90%",
                      borderRadius: 5,
                      marginTop: 20,
                      alignSelf: "center",
                      backgroundColor: "transparent",
                      display: formData.fromProfileScreen ? 'none' : 'flex',
                      fontFamily: 'Poppins-Italic'
                    }}
                    accessible
                    focusable
                    mode="flat"
                    textColor={textcolor1}
                    activeUnderlineColor={isDarkTheme ? darkTheme.orange : lightTheme.aqua}
                    left={<TextInput.Icon icon={password} iconColor={sharedTheme.white} />}
                    right={<TextInput.Icon icon={formData.isPasswordVisible ? passOn : passOff} size={25} iconColor={sharedTheme.white} onPress={(e) => {
                      Keyboard.dismiss();
                      handleInputChange('isPasswordVisible', !formData.isPasswordVisible)
                    }} />}
                    iconColor={isDarkTheme ? darkTheme.textInputTextColor : lightTheme.textInputTextColor}
                    returnKeyType="done"
                    onSubmitEditing={() => Keyboard.dismiss()}
                    error={formData.isValidPassword ? false : true}
                  />

                  <View style={{ backgroundColor: 'rgba(255,255,255,0.85)', marginTop: '2%', borderRadius: 5 }}>
                    <Text maxFontSizeMultiplier={1} allowFontScaling adjustsFontSizeToFit
                      style={{
                        textShadowColor: 'black',
                        fontSize: 13, color: formData.isValidPassword ? lightTheme.validPassword : sharedTheme.error, margin: 5, textAlign: 'center', fontWeight: 900, display: formData.fromProfileScreen ? 'none' : 'flex'
                      }}>{t('passwordRegex1') + '\n' + t('passwordRegex2')}</Text>
                  </View>

                  <View style={{
                    marginTop: 20,
                    width: '90%',
                    flexDirection: 'row',
                    display: formData.fromProfileScreen ? 'none' : 'flex',
                  }}>
                    <TouchableOpacity
                      style={{
                        width: 22,
                        height: 22,
                        borderWidth: 2,
                        borderColor: formData.termsAndCondition ? '#00C8FF' : '#aaa',
                        borderRadius: 6,
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginLeft: 12,
                        backgroundColor: formData.termsAndCondition ? '#00C8FF' : 'transparent',
                        shadowColor: formData.termsAndCondition ? '#00C8FF' : 'transparent',
                        shadowOffset: { width: 0, height: 0 },
                        shadowOpacity: formData.termsAndCondition ? 0.8 : 0,
                        shadowRadius: 6,
                        elevation: formData.termsAndCondition ? 4 : 0,
                      }}
                      onPress={() => handleInputChange('termsAndCondition', !formData.termsAndCondition)}
                      activeOpacity={0.8}
                    >
                      {formData.termsAndCondition && <Image source={checkBoxIcon} style={{ height: 20, width: 20, tintColor: sharedTheme.aqua, backgroundColor: sharedTheme.white, borderRadius: 5 }} />}
                    </TouchableOpacity>

                    <Text
                      accessible
                      accessibilityLabel="I agree to the Terms & Conditions and Privacy Policy"
                      maxFontSizeMultiplier={1}
                      allowFontScaling
                      adjustsFontSizeToFit
                      style={{
                        fontSize: 13,
                        textAlign: 'center',
                        color: sharedTheme.white,
                        fontFamily: 'Poppins-Italic',
                        fontWeight: 'bold',
                        marginLeft: 8, verticalAlign: 'middle',
                      }}
                    >
                      {t('iAgreeToThe')}
                      {' '}

                      <Text
                        accessible
                        accessibilityLabel="Terms and Conditions"
                        accessibilityHint="Click to open terms & conditions"
                        accessibilityRole="link"
                        style={{
                          textDecorationLine: 'underline',
                          color: sharedTheme.aqua,
                          fontFamily: 'Poppins-Bold',
                          fontSize: 13
                        }}
                        onPress={() => {
                          setFormData(preState => ({
                            ...preState, modelTitle: t('termsAndCondition'), modelContent: t('termsAndConditionContent'), modelVisible: true
                          }))
                        }}
                      >
                        {t('termsAndConditions')}
                      </Text>
                      {' '}
                      {t('and')}
                      {' '}
                      <Text
                        accessible
                        accessibilityLabel="Privacy Policy"
                        accessibilityHint="Click to open the privacy policy"
                        accessibilityRole="link"
                        style={{
                          textDecorationLine: 'underline',
                          color: sharedTheme.aqua,
                          fontFamily: 'Poppins-Bold',
                          fontSize: 13,
                        }}
                        onPress={() => {
                          setFormData(preState => ({
                            ...preState, modelTitle: t('privacyPolicy'), modelContent: t('privacyPolicyContent'), modelVisible: true
                          }))
                        }}
                      >
                        {t('privacyPolicy')}
                      </Text>
                    </Text>
                  </View>

                  <AwesomeButton
                    width={200}
                    height={60}
                    borderRadius={10}
                    raiseLevel={6}
                    style={{
                      marginTop: 20,
                      marginBottom: 20,
                    }}
                    backgroundColor={formData.isButtonDisabled ? sharedTheme.buttonDisabled : darkTheme.statusBar}
                    backgroundDarker={formData.isButtonDisabled ? sharedTheme.buttonDisabledDarker : lightTheme.statusBar}
                    onPress={() => handleRegisterButtonClick()}
                    disabled={formData.isButtonDisabled}
                  >
                    <Text style={{ color: formData.isButtonDisabled ? sharedTheme.buttonDisabledText : lightTheme.statusBar, fontWeight: 'bold', fontSize: 20, fontFamily: 'OpenSans-Bold' }}>{formData.fromProfileScreen ? "Submit" : t('registerNow')}</Text>
                    <Image source={require('../../Images/chevron-right.png')} style={{ height: 35, width: 35, right: -15, tintColor: !formData.isButtonDisabled ? sharedTheme.black : lightTheme.statusBar }} />
                  </AwesomeButton>

                  <View style={{
                    flexDirection: 'row', display: 'flex', width: '100%', justifyContent: 'center', display: formData.fromProfileScreen ? 'none' : 'flex'
                  }}>
                    <Text accessible accessibilityLabel="Already have an account" accessibilityRole="text" accessibilityHint="Click to go to login page" maxFontSizeMultiplier={1} allowFontScaling adjustsFontSizeToFit style={{ fontSize: 16, textAlign: 'center', color: textcolor1, width: '65%', paddingStart: 10, fontFamily: 'Poppins-Italic' }}>{t('alreadyHaveAnAccount')} <Text accessible accessibilityLabel="Login" accessibilityRole="link" maxFontSizeMultiplier={1} allowFontScaling adjustsFontSizeToFit onPress={() => { navigation.navigate('LoginScreen') }} style={{
                      textDecorationLine: 'underline', color: sharedTheme.aqua, fontSize: 17, textAlign: 'center', fontFamily: 'Poppins-Bold', fontWeight: 'bold'
                    }}>{t('login')}</Text></Text>
                  </View>

                  <DateTimePickerModal
                    isVisible={formData.showCalendar}
                    mode="date"
                    onConfirm={handleDatePickerConfirm}
                    maximumDate={new Date()}
                    onCancel={() => { handleInputChange("showCalendar", !formData.showCalendar) }
                    }
                  />

                </ScrollView>
              </View>
            </SafeAreaView>
          </View>

          <Modal
            onDismiss={() => {
              setFormData(preState => ({
                ...preState, modelVisible: false
              }))
            }}
            visible={formData.modelVisible} style={{ height: '80%', width: '80%', backgroundColor: isDarkTheme ? darkTheme.primary : lightTheme.primary, marginLeft: '10%', padding: 10, bottom: 10, position: 'absolute', justifyContent: 'center', top: '10%' }}>


            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', top: 10 }}>

              <Text
                style={{
                  fontWeight: 'bold',
                  fontSize: 18,
                  color: darkTheme.black,
                  textAlign: 'right',
                  width: '70%',
                }}
              >
                {formData.modelTitle}
              </Text>
              <TouchableOpacity
                style={{ height: 60, width: 60, top: 10 }}
                onPress={() => {
                  setFormData(preState => ({
                    ...preState,
                    modelVisible: false,
                  }));
                }}
              >
                <Image style={{ height: 40, width: 40 }} source={require('../../Images/cancel.png')} />
              </TouchableOpacity>
            </View> 
             <ScrollView
              contentContainerStyle={{
                padding: 10,
              }}
            >
              <Text
                style={{
                  fontWeight: 'bold',
                  fontSize: 14,
                  color: isDarkTheme ? darkTheme.primaryText : lightTheme.primaryText,
                }}
              >
                {formData.modelContent}
              </Text>
              {/* <Button
                style={{
                  backgroundColor: isDarkTheme ? darkTheme.buttonActiveStyle : lightTheme.buttonActiveStyle,
                  alignItems: 'center',
                  borderRadius: 12,
                  elevation: 70,
                  width: '95%',
                  shadowColor: 'red',
                  borderColor: 'white',
                  borderWidth: 1.5
                }}
                onPress={() => {
                  setFormData(preState => ({
                    ...preState, modelVisible: false
                  }))
                }}>
                <Text style={{
                  color: isDarkTheme ? sharedTheme.buttonTextDisabled : sharedTheme.buttonTextEnabled,
                  fontWeight: '400',
                  fontSize: 16,
                  backgroundColor: 'transparent',
                  textAlign: 'center'
                }}>
                  {'Submit'}
                </Text>
              </Button> */}
            </ScrollView>
          </Modal>
        </ImageBackground >
        {loading === true && ProgressBar(loading, t('loading'))
        }
      </Provider >
    </>
  );

};

export default RegistrationScreen;