import React, { useState, useEffect, useRef } from "react";
import { ScrollView, StatusBar, Dimensions, Image, useColorScheme, Keyboard, BackHandler, ImageBackground, View } from "react-native";
import { Button, Carousel } from "@ant-design/react-native";
import { TextInput, Text, Appbar, BottomNavigation, Card } from "react-native-paper";
import { useTheme } from "../../ContextProviders/ThemeContext";
import DeviceInfo from "react-native-device-info";
import { useNavigation } from "@react-navigation/native";
import { lightTheme, darkTheme, sharedTheme } from "../../Theme/Themes";
import { Api, } from "../../Networks/API";
import axios from "axios";
import AdvancedButton from "../TestingScreens/AnimatedShadowButton";
import { useTranslation } from "react-i18next";
import ProgressBar from '../../Utils/ProgressBar'
import { Provider } from "react-native-paper";
import { showToast } from "../../Utils/ToastMessage";
import { handleApiError } from "../../Utils/HandleAPIErrors";
const FeaturesScreen = () => {
    const windowDimensions = Dimensions.get("window");
    const [dimensions, setDimensions] = useState({ window: windowDimensions });
    const navigation = useNavigation();
    const buildNumber = DeviceInfo.getVersion();
    const [formData, setFormData] = useState({
        'email': '', 'firstName': '', 'lastName': '', 'password': '', 'isPasswordVisible': false, 'isButtonDisabled': true,
        'isValidPassword': false, 'selectedIndex': 0, 'welcomeDetail': []
    });
    const theme1 = useColorScheme();
    const isDarkTheme = theme1 === "dark";
    const { t } = useTranslation();
    const [loading, setLoading] = useState(false)
    useEffect(() => {
        const handleValidateClose = () => {
            navigation.goBack;
        };
        const handler = BackHandler.addEventListener(
            'hardwareBackPress',
            handleValidateClose,
        );
        return () => handler.remove();
    }, []);

    useEffect(() => {
        welcomeDetailsApi();
    }, [])

    useEffect(() => {
        handleInputChange('isButtonDisabled', (formData.email === '' || formData.firstName === '' || formData.password === '') ? true : false)
    }, [formData.email, formData.firstName, formData.password]);

    const handleInputChange = (field, value) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
    };

    const handleAfterChange = (index) => {
        handleInputChange('selectedIndex', index)
    };

    const welcomeDetailsApi = async () => {
        setLoading(true)
        try {
            const response = await axios.get(Api.baseUrl + Api.welcomeDetails);
            const data = response.data;
            if (data.success == true) {
                handleInputChange('welcomeDetail', data.responseData);
                setLoading(false)
                console.log(data.responseData)
                showToast(t, data.message, 'navToast');
            } else {
                setLoading(false)
                showToast(t, data.message, 'navToast');
                showToast(t, 'pleaseContactAdmin', 'navToast');
            }
        } catch (error) {
            setLoading(false);
            handleApiError(error, t)
        } finally {
            setLoading(false)
        }
    }
    return (
        <>
            <Provider>
                <View
                    style={{
                        height: dimensions.window.height,
                        width: dimensions.window.width,
                        justifyContent: 'center'
                    }}
                >
                    <StatusBar backgroundColor={isDarkTheme ? darkTheme.statusBar : lightTheme.statusBar} />
                    <Carousel
                        style={{
                            backgroundColor: isDarkTheme ? darkTheme.background : lightTheme.background,
                            width: dimensions.window.width,
                            height: dimensions.window.height,
                            alignSelf: 'center',
                            borderWidth: 2,
                            borderColor: isDarkTheme ? darkTheme.primaryText : lightTheme.primaryText,
                            borderRadius: 20,
                            alignContent: 'center',
                            display: formData.welcomeDetail ? 'flex' : 'none'
                        }}
                        selectedIndex={formData.selectedIndex}
                        indicatorStyle="white"
                        afterChange={handleAfterChange}
                        infinite
                        autoplay
                        autoplayInterval={3000}
                        dotStyle={{ backgroundColor: 'red' }}
                        dotActiveStyle={{ backgroundColor: 'green' }}
                    >

                        {formData.welcomeDetail.map((item, index) => (

                            <ImageBackground
                                key={`${item.welcomeId}-${index}`}
                                resizeMode='stretch' style={{
                                    width: dimensions.window.width,
                                    height: dimensions.window.height,
                                }}
                                source={{
                                    uri: Api.baseUrl + 'welcomeImages/' + item.imageUrl
                                }}
                            >
                                <Card
                                    style={{
                                        position: 'absolute',
                                        display: item.quotes === 'Let`s start' ? 'flex' : 'none',
                                        alignSelf: 'center',
                                        elevation: 50,
                                        shadowColor: 'green',
                                        shadowOffset: { width: 0, height: 5 },
                                        shadowOpacity: 0.5,
                                        shadowRadius: 10,
                                        backgroundColor: 'white',
                                        borderRadius: 10,
                                        padding: 5,
                                        borderWidth: 1,
                                        borderColor: 'black',
                                        bottom: '10%'
                                    }}
                                >
                                    <AdvancedButton
                                        accessable
                                        customColors={{
                                            colors: ["#FB6C1E", "#37146A"],
                                            titleColor: 'white',
                                        }}
                                        title={t('letsStart')}
                                        onPress={() => {
                                            if (item.quotes === 'Let`s start') {
                                                navigation.navigate('UserPreference');
                                            }
                                        }}
                                        isDisabled={item.quotes !== 'Let`s start'}
                                        style={{
                                            elevation: 100,
                                            width: '100%',
                                            display: item.quotes == 'Let`s start' ? 'flex' : 'none',
                                            height: '100%',
                                            alignSelf: 'center',
                                            justifyContent: 'center',
                                        }} />
                                </Card>
                            </ImageBackground>

                        ))
                        }
                    </Carousel>
                </View>
                {loading === true && ProgressBar(loading, t('loading'))}
            </Provider >
        </>
    );
}

export default FeaturesScreen;