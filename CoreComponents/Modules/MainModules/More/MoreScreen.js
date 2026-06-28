import React, { useCallback, useState } from "react";
import { Dimensions, Image, useColorScheme, StatusBar, FlatList, View, ImageBackground, useWindowDimensions, TouchableOpacity } from "react-native";
import { Provider } from "@ant-design/react-native";
import { Card, Text, Modal, Button } from "react-native-paper";
import DeviceInfo from "react-native-device-info";
import { useTheme } from "../../../ContextProviders/ThemeContext";
import { darkTheme, lightTheme, sharedTheme } from "../../../Theme/Themes";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import { useTranslation } from "react-i18next";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { ScrollView } from "react-native-virtualized-view";
import { getData, removeData } from "../../../Utils/Storage";
import ProgressBar from "../../../Utils/ProgressBar.js"
import { useMiniPlayer } from "../DetailsScreen/MiniPlayerProvider.js";
import { handleApiError } from "../../../Utils/HandleAPIErrors.js";
import { Api, postAxiosWithHeader, postAxiosWithoutHeader } from "../../../Networks/API.js";
const MoreScreen = () => {
    const navigation = useNavigation();
    const { t } = useTranslation();
    const theme1 = useColorScheme();
    const isDarkTheme = theme1 === "dark";
    const [loading, setLoading] = useState(true);
    const { height, width } = useWindowDimensions();
    const [formData, setFormData] = useState({
        data1: [
            { id: 1, name: t('profile'), image: require("../../../Images/profileImage.png"), screen: 'Profile', title: '', content: '' },
            // { id: 2, name: "Language", image: require("../../../Images/worlwide.png"), screen: 'ChangeLanguage', title: t('termsAndCondition'), content: t('termsAndConditionContent') },
            { id: 2, name: t('settings'), image: require("../../../Images/maintenance.png"), screen: 'SettingScreen', title: '', content: '' },
            // { id: 3, name: t('notification'), image: require("../../../Images/notification.png"), screen: null, title: '', content: '' },
            { id: 4, name: t('termsAndConditions'), image: require("../../../Images/condition.png"), screen: 'dummy', title: t('termsAndCondition'), content: t('termsAndConditionContent') },
            { id: 5, name: t('privacyPolicy'), image: require("../../../Images/locked.png"), screen: '', title: t('privacyPolicy'), content: t('privacyPolicyContent') },
            { id: 6, name: t('support'), image: require("../../../Images/helpdesk.png"), screen: '', title: t('support'), content: t('supportContent') },
            // { id: 7, name: "Subscription", image: require("../../../Images/subscription.png"), screen: '', title: t('termsAndCondition'), content: t('termsAndConditionContent') },
            // { id: 7, name: "Change Password", image: require("../../../Images/key.png"), screen: 'ResetPassword', title: '', content: '', },
            { id: 9, name: t('logout'), image: require("../../../Images/logout1.png"), screen: '', title: '', content: '' },
        ], modelVisible: false, modelTitle: '', modelCaontent: ''
    });

    const {
        isMiniPlayerVisible = () => { },
        setMiniPlayerVisible = () => { },
        isPaused,
        setPaused,
        videoUri = () => { },
        setVideoUri = () => { },
    } = useMiniPlayer();
    useFocusEffect(
        useCallback(() => {
            // Refresh translations when screen is focused
            const updatedData = [
                { id: 1, name: t('profile'), image: require("../../../Images/profileImage.png"), screen: 'Profile', title: '', content: '' },
                { id: 2, name: t('settings'), image: require("../../../Images/maintenance.png"), screen: 'SettingScreen', title: '', content: '' },
                // { id: 3, name: t('notification'), image: require("../../../Images/notification.png"), screen: null, title: '', content: '' },
                { id: 4, name: t('termsAndConditions'), image: require("../../../Images/condition.png"), screen: 'dummy', title: t('termsAndCondition'), content: t('termsAndConditionContent') },
                { id: 5, name: t('privacyPolicy'), image: require("../../../Images/locked.png"), screen: '', title: t('privacyPolicy'), content: t('privacyPolicyContent') },
                { id: 6, name: t('support'), image: require("../../../Images/helpdesk.png"), screen: '', title: t('support'), content: t('supportContent') },
                { id: 9, name: t('logout'), image: require("../../../Images/logout1.png"), screen: '', title: '', content: '' },
            ];

            setFormData(prevState => ({
                ...prevState,
                data1: updatedData,
            }));

            setLoading(false);
        }, [t]) // Depend on `t` for translation updates
    );
    const renderItem = ({ item, index }) => {
        return (
            <View
                style={{
                    width: Dimensions.get("window").width * 0.45,
                    alignItems: "center",
                    justifyContent: "center",
                    padding: 10,
                    key: { index }
                }}
            >

                <Card
                    style={{
                        width: 90,
                        height: 90,
                        borderRadius: 15,
                        elevation: 10, // For Android
                        shadowColor: "red", // For iOS
                        shadowOffset: { width: 5, height: 5 }, // For iOS
                        shadowOpacity: 0.3, // For iOS
                        shadowRadius: 4, // For iOS
                        backgroundColor: 'gray',
                        justifyContent: "center",
                        padding: 10,
                        borderWidth: 2,
                        borderColor: sharedTheme.aqua
                    }}
                    onPress={async () => {
                        (item.name === t('profile') || item.name === t('language') || item.name === t('settings'))
                            ? navigation.navigate(item.screen)
                            : item.name === t('logout') ? logout() : (item.name === t('changePassword')) ? navigation.navigate(item.screen, { routeData: await getData('userId'), type: true }) : (item.name == 'Notification') || (item.name == 'Notification') ? null : setFormData(preState => ({
                                ...preState,
                                modelVisible: true, modelTitle: item.title, modelCaontent: item.content
                            }));
                    }}
                >
                    <Image
                        source={item.image}
                        style={{
                            width: (item.name == t('language') || item.name == t('notification')) ? '80%' : "90%",
                            height: item.name == t('language') ? '90%' : "100%",
                            resizeMode: 'contain',
                            zIndex: 1000, alignSelf: 'center', justifyContent: 'center', marginTop: 4,
                            tintColor: item.name == t('subscription') ? 'purple' : item.name == t('logout') ? null : null
                        }}
                    />
                </Card>
                <Text
                    style={{
                        fontSize: 16,
                        color: sharedTheme.white,
                        // fontWeight: "bold",
                        marginTop: 10,
                        textAlign: "center",
                        fontFamily: 'Poppins-Bold',
                        fontWeight: "700",
                    }}
                >
                    {item.name}
                </Text>
            </View>
        );
    };

    const logout = async () => {
        setMiniPlayerVisible(false);

        const headers = {
            'authorizedToken': await getData('authorizedToken')
        }
        const params = {
            userId: await getData('userId'),
            active: false,
            fcmToken: ''
        }
        try {
            const response = await postAxiosWithHeader(Api.baseUrl, Api.saveOrUpdate, params, headers);
            const data = response.data;
            if (data.success == true) {
                console.log(data.responseData);
                setLoading(false)
                await AsyncStorage.clear();
                await removeData('fcmTOken');
                await removeData('LoginResponse');
                await removeData('userId');
                await removeData('authorizedToken');
                navigation.navigate('LoginScreen');
            } else {
                setLoading(false)
            }
        } catch (error) {
            setLoading(false)
            handleApiError(error, t)
        } finally {
            setLoading(false)
        }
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
                                        color: sharedTheme.white,
                                        alignSelf: 'center',
                                        fontWeight: "900",
                                        fontFamily: 'Poppins-Bold'
                                    }}
                                >
                                    {t('more')}
                                </Text>
                            </View>
                        </View>
                        <ScrollView contentContainerStyle={{
                            paddingBottom: 100
                        }}>
                            <FlatList
                                data={formData.data1}
                                keyExtractor={(item, index) => 'key' + index}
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
                                <Image style={{ height: 40, width: 40 }} source={require('../../../Images/cancel.png')} />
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
                                    // textAlign: 'center',
                                }}
                            >
                                {formData.modelCaontent}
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
                                    Submit
                                </Text>
                            </Button> */}
                        </ScrollView>
                    </Modal>
                </ImageBackground>
                {loading === true && ProgressBar(loading, t('loading'))}
            </Provider>

        </>
    );
};
export default MoreScreen;
