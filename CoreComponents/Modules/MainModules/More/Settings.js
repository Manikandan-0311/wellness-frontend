import React, { useCallback, useEffect, useState } from "react";
import { Dimensions, Image, useColorScheme, StatusBar, FlatList, View, ImageBackground, useWindowDimensions, Settings, BackHandler, Text, TouchableOpacity } from "react-native";
import { Provider } from "@ant-design/react-native";
import { Card, Modal, Button } from "react-native-paper";
import { darkTheme, lightTheme, sharedTheme } from "../../../Theme/Themes";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import { useTranslation } from "react-i18next";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { ScrollView } from "react-native-virtualized-view";
import { getData, removeData, setData } from "../../../Utils/Storage";
import ProgressBar from "../../../Utils/ProgressBar.js"
import { Api, postAxiosWithHeader, postAxiosWithoutHeader } from "../../../Networks/API.js";
import { handleApiError } from "../../../Utils/HandleAPIErrors.js";
import { showToast } from "../../../Utils/ToastMessage.js";
import i18next from "i18next";
const SettingScreen = () => {
    const navigation = useNavigation();
    const { t, i18n } = useTranslation();
    const [loading, setLoading] = useState(true);
    const theme1 = useColorScheme();
    const [highContrast, setHighContrast] = useState(false);
    const isDarkTheme = theme1 === "dark";
    const { height, width } = useWindowDimensions();
    // const [formData, setFormData] = useState({
    //     data1: [
    //         { id: 2, name: t('language'), image: require("../../../Images/worlwide.png"), screen: 'ChangeLanguage', onpress: '', content: '' },
    //         { id: 3, name: t('remainders'), image: require("../../../Images/notification.png"), screen: null, onpress: t('termsAndCondition'), content: t('termsAndConditionContent') },
    //         { id: 7, name: t('changePassword'), image: require("../../../Images/key.png"), screen: 'ResetPassword', onpress: '', content: '', },
    //         { id: 8, name: t('timer'), image: require("../../../Images/stop-watch.png"), screen: 'Timer', onpress: '', content: '', },
    //     ], modelVisible: false, modelonpress: '', modelCaontent: '', 'key': 0
    // });
    const [formData, setFormData] = useState({
        data1: [],
        modelVisible: false,
        modelonpress: '',
        modelContent: '',
        'autoPlayMode': false,
        'audioOnlyMode': false,
        'darkMode': false
    });

    useEffect(() => {
        initaiData();
    }, [])
    const initaiData = async () => {
        const userDetails = await getData('LoginResponse');
        console.log('loginResponse', userDetails);
        setFormData(preState => ({
            ...preState, autoPlayMode: userDetails.autoPlayNext, audioOnlyMode: userDetails.audioOnlyMode,
            darkMode: userDetails.darkMode
        }))
    }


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
    useFocusEffect(
        useCallback(() => {
            setLoading(true);
            const updatedData = [
                { id: 2, name: t('language'), image: require("../../../Images/worlwide.png"), screen: 'ChangeLanguage', onpress: '', content: '' },
                { id: 3, name: t('remainders'), image: require("../../../Images/notification.png"), screen: 'Remainder', onpress: '', content: '' },
                { id: 7, name: t('changePassword'), image: require("../../../Images/key.png"), screen: 'ResetPassword', onpress: '', content: '' },
                { id: 8, name: t('timer'), image: require("../../../Images/stop-watch.png"), screen: 'Timer', onpress: '', content: '' },
                { id: 9, name: t('autoPlayMode'), image: require("../../../Images/playNext.png"), screen: null, onpress: 'autoPlayMode', content: formData.autoPlayMode },
                { id: 10, name: t('audioOnlyMode'), image: require("../../../Images/audioOnly.png"), screen: null, onpress: 'audioOnlyMode', content: formData.audioOnlyMode },
                { id: 11, name: t('darkMode'), image: require("../../../Images/night-mode.png"), screen: null, onpress: 'darkMode', content: formData.darkMode },
            ];
            setTimeout(() => {
                setLoading(false);
                setFormData(prevState => ({
                    ...prevState,
                    data1: updatedData,
                }));
            }, 500);
        }, [formData.autoPlayMode, formData.audioOnlyMode, formData.darkMode])
    );

    const handleModeEnable = async (mode) => {
        const params = {
            darkModeEnable: mode === 'darkMode' ? !formData.darkMode : formData.darkMode,
            autoPlayNext: mode === 'autoPlayMode' ? !formData.autoPlayMode : formData.autoPlayMode,
            audioOnlyMode: mode === 'audioOnlyMode' ? !formData.audioOnlyMode : formData.audioOnlyMode,
            userId: await getData('userId')
        }
        const headers = {
            'authorizedToken': await getData('authorizedToken')
        }
        try {
            const response = await postAxiosWithHeader(Api.baseUrl, Api.saveOrUpdate, params, headers);
            const data1 = response.data;
            if (data1.success == true) {
                try {
                    const response = await postAxiosWithoutHeader(Api.baseUrl, Api.userDetails, headers);
                    const data = response.data;
                    if (data.success == true) {
                    }
                    setFormData(preState => ({
                        ...preState, audioOnlyMode: data?.responseData?.audioOnlyMode, autoPlayMode: data?.responseData?.autoPlayNext,
                        darkMode: data?.responseData?.darkMode
                    }))
                    console.log('userDetails', data.responseData)
                    await setData(t, 'userDetails', data.responseData);
                    await setData(t, 'languageKey', data?.responseData?.languagePreference)
                    await i18next.changeLanguage(data?.responseData?.languagePreference)
                    setLoading(false)

                } catch (error) {
                    setLoading(false)
                    handleApiError(error, t)
                } finally {
                    setLoading(false);
                }
            } else {
                setLoading(false)
                console.log('hii')
            }
        } catch (error) {
            setLoading(false);
            handleApiError(error, t);
        }
    }


    const renderItem = ({ item }) => {
        return (
            <View
                style={{
                    width: Dimensions.get("window").width * 0.45,
                    alignItems: "center",
                    justifyContent: "center",
                    padding: 10,
                }}
            >
                <Card
                    style={{
                        width: 90,
                        height: 90,
                        borderRadius: 15,
                        elevation: 10,
                        shadowColor: "red",
                        shadowOffset: { width: 5, height: 5 },
                        shadowOpacity: 0.3,
                        shadowRadius: 4,
                        backgroundColor: (item.name === t('autoPlayMode') || item.name === t('audioOnlyMode') || item.name === t('darkMode')) ? (item.content == true ? 'lightgreen' : 'gray') : 'gray',
                        justifyContent: "center",
                        padding: 10,
                        borderWidth: 2,
                        borderColor: sharedTheme.aqua
                    }}
                    onPress={async () => {
                        (item.name === t('profile') || item.name === t('timer') || item.name === t('remainders') || item.name === t('language'))
                            ? navigation.navigate(item.screen, { type: true })
                            : item.name === t('logout') ? logout() : (item.name === t('changePassword')) ? navigation.navigate(item.screen, { routeData: await getData('userId'), type: true }) :
                                (item.name === t('autoPlayMode') || item.name === t('audioOnlyMode') || item.name === t('darkMode')) ? handleModeEnable(item.onpress) : null

                    }}
                >
                    <Image
                        source={item.image}
                        style={{
                            width: (item.name == t('language') || item.name == t('remainders')) ? '80%' : "90%",
                            height: item.name == t('language') ? '90%' : "100%",
                            resizeMode: 'contain',
                            zIndex: 1000, alignSelf: 'center', justifyContent: 'center', marginTop: 4,
                            // tintColor: 'green'
                        }}
                    />
                </Card>
                <Text
                    style={{
                        fontSize: 16,
                        color: sharedTheme.white,
                        marginTop: 10,
                        textAlign: "center",
                        fontFamily: 'Poppins-Bold',
                        fontWeight: "700",
                    }}
                >
                    {(item.name === t('autoPlayMode') || item.name === t('audioOnlyMode') || item.name === t('darkMode')) ? (item.content == true ? `${item.name}${t('on')}` : `${item.name}${t('off')}`) : item.name}
                </Text>
            </View>
        );
    };

    const logout = async () => {
        await AsyncStorage.clear();
        await removeData('fcmTOken');
        await removeData('LoginResponse');
        await removeData('userId');
        await removeData('authorizedToken');
        navigation.navigate('LoginScreen');
    }
    return (
        <>
            <Provider>
                <ImageBackground source={require('../../../Images/favoriteBackground.jpg')} style={{
                    height: height,
                    width: width,

                }} >
                    <View
                        style={{
                            flex: 1,
                        }}
                    >
                        <StatusBar backgroundColor={isDarkTheme ? darkTheme.statusBar : lightTheme.statusBar} />
                        <View style={{ alignItems: "center", marginVertical: 50 }}>
                            <TouchableOpacity onPress={() => {
                                navigation.goBack();
                            }} style={{ position: 'absolute', top: 2, left: 20, }}>
                                <Image source={require('../../../Images/previous.png')} style={{ height: 45, width: 45, tintColor: 'white', backgroundColor: 'black', borderRadius: 20 }} />
                            </TouchableOpacity>
                            <View style={{ flexDirection: "row", gap: 10 }}>
                                <Image
                                    source={require("../../../Images/maintenance.png")}
                                    style={{
                                        height: 50,
                                        width: 50,
                                        borderRadius: 100,
                                    }}
                                />
                                <Text
                                    style={{
                                        fontSize: 40,
                                        alignSelf: 'center',
                                        fontWeight: "900",
                                        // color: highContrast ? 'red' : 'green',
                                        color: darkTheme.white
                                    }}
                                >
                                    {t('settings')}
                                </Text>
                            </View>
                        </View>
                        <ScrollView contentContainerStyle={{
                            paddingBottom: 100
                        }}>
                            <FlatList
                                // key={formData.key}
                                data={formData.data1}
                                keyExtractor={(item) => item.id.toString()}
                                numColumns={2}
                                renderItem={renderItem}
                                contentContainerStyle={{
                                    paddingVertical: 20,
                                    paddingBottom: 100
                                }}
                                columnWrapperStyle={{
                                    justifyContent: "space-evenly",
                                }}
                            />
                        </ScrollView>
                    </View>
                    {/* <Modal
                        onDismiss={() => {
                            setFormData(preState => ({
                                ...preState, modelVisible: false
                            }))
                        }}
                        visible={formData.modelVisible} style={{ height: '80%', width: '80%', backgroundColor: isDarkTheme ? darkTheme.primary : lightTheme.primary, marginLeft: '10%', padding: 10, bottom: 10, position: 'absolute', justifyContent: 'center', top: '10%' }}>
                        <ScrollView
                            contentContainerStyle={{
                                padding: 10,
                            }}
                        >
                            <Text
                                style={{
                                    fontWeight: 'bold',
                                    fontSize: 16,
                                    color: isDarkTheme ? darkTheme.primaryText : lightTheme.primaryText,
                                    textAlign: 'center',
                                }}
                            >
                                {formData.modelonpress}
                            </Text>
                            <Text
                                style={{
                                    fontWeight: 'bold',
                                    fontSize: 14,
                                    color: isDarkTheme ? darkTheme.primaryText : lightTheme.primaryText,
                                    // textAlign: 'center',
                                }}
                            >
                                {formData.modelCaontent}
                            </Text>
                            <Button
                                style={{
                                    backgroundColor: isDarkTheme ? darkTheme.buttonActiveStyle : lightTheme.buttonActiveStyle,
                                    alignItems: 'center',
                                    borderRadius: 12,
                                    elevation: 70,
                                    width: '95%',
                                    shadowColor: 'red',
                                    borderColor: 'white',
                                    borderWidth: 1.5, marginBottom: 30
                                }}
                                onPress={() => {
                                    setFormData(preState => ({
                                        ...preState, modelVisible: false
                                    }))
                                }}>  <Text style={{
                                    color: isDarkTheme ? sharedTheme.buttonTextDisabled : sharedTheme.buttonTextEnabled,
                                    fontWeight: '400',
                                    fontSize: 16,
                                    backgroundColor: 'transparent',
                                    textAlign: 'center'
                                }}>
                                    {t('submit')}
                                </Text>
                            </Button>
                        </ScrollView>
                    </Modal> */}
                </ImageBackground>
                {loading === true && ProgressBar(loading, t('loading'))}
            </Provider>

        </>
    );
};
export default SettingScreen;
