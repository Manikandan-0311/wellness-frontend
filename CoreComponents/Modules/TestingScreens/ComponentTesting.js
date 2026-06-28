import React, { useState, useRef, useEffect } from "react";
import { StatusBar, View, Image, TouchableOpacity, Animated, StyleSheet, useColorScheme } from 'react-native';
import { Button, WhiteSpace, Provider, Switch, Icon, Text } from '@ant-design/react-native';
import { getData, setData } from '../../Utils/Storage';
import { log } from '../../Utils/Log';
import { useTheme } from '../../ContextProviders/ThemeContext';
import d1 from '../../Images/darkTheme1.png'
import l1 from '../../Images/lightTheme1.png'
import { useTranslation } from "react-i18next";
import Video from 'react-native-video';
import { isPossiblePhoneNumber, isValidNumber, isValidPhoneNumber } from 'libphonenumber-js';
import PhoneInput from "react-native-phone-number-input";
import { TextInput } from "react-native-paper";
import { darkTheme, lightTheme } from "../../Theme/Themes";
// import { getCurrencies, getLocales } from "react-native-localize";

const ComponentTesting = () => {
    const { theme, toggleTheme } = useTheme();
    const [isEnabled, setIsEnabled] = useState(false);
    const [imageSource, setImageSource] = useState(d1);
    const toggleSwitch = () => setIsEnabled(previousState => !previousState);
    const opacity = useState(new Animated.Value(1))[0];
    const scale = useState(new Animated.Value(1))[0];
    const rotate = useState(new Animated.Value(0))[0]; // Rotation effect
    const translateY = useState(new Animated.Value(0))[0];
    const { t, i18n } = useTranslation();
    const [isFocused, setIsFocused] = useState(false);

    const [value, setValue] = useState("");
    const [formattedValue, setFormattedValue] = useState("");

    const theme1 = useColorScheme();
    const isDarkTheme = theme1 === 'dark';
    const phoneInput = useRef < PhoneInput > (null);

    const handlerPhoneNumber = (value) => {
        setPhoneNumber(value);
    };
    const changeLanguage = (language) => {
        i18n.changeLanguage(language);  // Change language dynamically 
    };
    useEffect(() => {
        // Get the user's current country code
        // const locales = RNLocalize.getLocales();
        // const country = locales[0]?.countryCode;  // This will give you the country code (e.g., 'US', 'IN')
        // if (country) {
        //     setCountryCode(country);
        //     console.log(country)
        // }
        // console.log(RNLocalize.getCountry());
    }, []);

    const handleImageToggle = () => {
        // Step 1: Start the transition animation
        Animated.sequence([
            // Scale down
            Animated.timing(scale, {
                toValue: 0.5,
                duration: 300,
                useNativeDriver: true,
            }),
            // Rotate 360 degrees
            // Animated.timing(rotate, {
            //     toValue: -360, 
            //     duration: 600, 
            //     useNativeDriver: true,
            // }),
            // Fade out
            Animated.timing(opacity, {
                toValue: 0,
                duration: 300,
                useNativeDriver: true,
            }),
        ]).start(() => {
            // Step 2: Change the image source after the initial transition
            setImageSource(prevSource => (prevSource === l1 ? d1 : l1));

            // Step 3: Animate the reverse transformation
            Animated.sequence([
                // Fade in the new image
                Animated.timing(opacity, {
                    toValue: 1,
                    duration: 300,
                    useNativeDriver: true,
                }),
                // Scale up the image to original size
                Animated.timing(scale, {
                    toValue: 1,
                    duration: 300,
                    useNativeDriver: true,
                }),
                // Reset rotation to 0 degrees
                // Animated.timing(rotate, {
                //     toValue: -360, 
                //     duration: 300,
                //     useNativeDriver: true,
                // }),
            ]).start();
        });

        toggleTheme();
        toggleSwitch();
        setIsEnabled(!isEnabled);
    };

    return (
        <Provider>
            <StatusBar backgroundColor={theme.statusBar} />

            <View style={{ backgroundColor: theme.background, height: '100%', justifyContent: 'center', alignItems: 'center', padding: 20 }}>

                <PhoneInput
                    // defaultCode="GB"
                    // ref={phoneInput}
                    layout="first"
                    onChangeText={(text) => {
                        setValue(text);
                    }}
                    onChangeFormattedText={(text) => {
                        setFormattedValue(text);
                    }}
                    textInputStyle={{
                        height: 50,
                        backgroundColor: 'transparent',
                        color: 'blue'
                    }}
                    textInputProps={{
                        height: 50,
                        placeholderTextColor: 'green',
                        returnKeyType: 'next',
                        placeholder: 'Mobile Number'
                    }}
                    withDarkTheme
                    withShadow
                    autoFocus
                    containerStyle={{ height: 50 }}
                />

                {/* <PhoneInput
                    textInputStyle={{
                        height: 50,
                        backgroundColor: 'transparent',
                        color: 'blue',
                    }}
                    textInputProps={{
                        height: 50,
                        placeholderTextColor: 'green',
                        returnKeyType: 'next',
                        placeholder: 'Mobile Number',
                        onFocus: () => setIsFocused(true), // Handle focus
                        onBlur: () => setIsFocused(false), // Handle blur
                    }}
                    withDarkTheme
                    withShadow
                    autoFocus
                    containerStyle={{
                        height: 50,
                        borderBottomWidth: 1,
                        borderBottomColor: isFocused ? 'blue' : 'gray', // Change color dynamically
                    }}
                    textContainerStyle={{
                        backgroundColor: 'transparent',
                    }}
                /> */}

                <TextInput
                    label={<Text style={{ color: isDarkTheme ? darkTheme.textInputLabel : lightTheme.textInputLabel }}>{t('mobileNumber')}</Text>}
                    // placeholderTextColor={'white'}
                    // value={emailId}
                    keyboardType='numeric'
                    // onChangeText={handleEmailChange}
                    // onBlur={handleEmailBlur}
                    style={{
                        width: '90%',
                        borderRadius: 5,
                        marginTop: 10,
                        marginBottom: 20,
                        marginStart: 20,
                        marginEnd: 20,
                        // paddingHorizontal: 10,
                        alignSelf: 'center',
                        backgroundColor: 'transparent',

                    }}
                    accessible accessibilityLabel="Input your Mobile Number" accessibilityRole="text"
                    returnKeyType="next"
                    onSubmitEditing={() => console.log('hg')}
                    mode="flat"
                    activeUnderlineColor={isDarkTheme ? darkTheme.textInputActiveUnderline : lightTheme.textInputActiveUnderline}
                    // left={<TextInput.Icon icon={mobileNumber} iconColor={isDarkTheme ? darkTheme.textInputIconColor : lightTheme.textInputIconColor} />}
                    iconColor={isDarkTheme ? darkTheme.textInputTextColor : lightTheme.textInputTextColor}
                // error={!isValidEmail && emailId !== ''}
                ></TextInput>



                {/* <Switch
                    checkedChildren={<Image style={{ height: 25, width: 25 }} source={l1}></Image>}
                    unCheckedChildren={<Image style={{ height: 25, width: 25 }} source={d1}></Image>}
                    defaultChecked={false}
                    onChange={(val) => {

                        toggleSwitch();
                        // handleImageToggle();
                        toggleTheme();
                    }}
                    //  loading
                    style={{ width: 65, height: 29, padding: 5 }}
                    trackColor={{ false: '#767577', true: '#81b0ff' }}
                    thumbColor={isEnabled ? '#f5dd4b' : '#f4f3f4'}
                    checked={isEnabled}
                />

                <WhiteSpace /> */}


                {/* <TouchableOpacity onPress={() => { handleImageToggle() }} style={{ position: 'absolute', top: 10, right: 10, backgroundColor: imageSource === l1 ? 'white' : 'black', padding: 5, borderRadius: 10, height: 40, width: 40, alignItems: 'center', justifyContent: 'center' }}>
                    <View >
                        <Animated.Image
                            style={{
                                height: 20,
                                width: 20,
                                opacity: opacity,
                                transform: [
                                    { scale: scale },
                                    { rotate: rotate.interpolate({ inputRange: [0, 180], outputRange: ['0deg', '180deg'] }) },
                                    { translateY: translateY },
                                ],
                            }}
                            source={imageSource}
                        />
                    </View>
                </TouchableOpacity> */}
                <Button style={{ backgroundColor: theme.primary }} onPress={() => {
                    console.log(formattedValue)
                    console.log(isValidPhoneNumber(formattedValue))

                    // console.log(Intl.DateTimeFormat().resolvedOptions().locale)
                }}>
                    English
                </Button>

                {/* <Text style={{ color: theme.text, fontSize: 30, marginTop: 20 }}>{t('welcome')}</Text>
                <WhiteSpace />
                <WhiteSpace />
                <WhiteSpace />
                
                <WhiteSpace />
                <Button style={{ backgroundColor: theme.primary }} onPress={() => changeLanguage('fr')}>
                    French
                </Button>
                <WhiteSpace />
                <Button style={{ backgroundColor: theme.primary }} onPress={() => changeLanguage('es')}>
                    Spanish
                </Button> */}




            </View>

        </Provider >
    );
};

export default ComponentTesting;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',

    },
    backgroundVideo: {
        position: 'absolute',
        top: 0,
        left: 0,
        bottom: 0,
        right: 0,
    },
});

{/* <View style={styles.container}>
                    <Video
                        source={require('../../Images/SplashVideo1.mp4')}  // path to your video
                        style={styles.backgroundVideo}
                        resizeMode="cover"
                        repeat={true}
                        onEnd={() => { console.log('hello') }}
                    />
                </View> */}