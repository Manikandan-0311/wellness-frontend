import React, { useState, useEffect } from "react";
import { Provider, Radio, List, WingBlank, Flex, View, Card, Button } from "@ant-design/react-native";
import { useColorScheme, ScrollView, StatusBar, Dimensions, StyleSheet, Image, Text, BackHandler, FlatList, Pressable } from "react-native";
import { Appbar } from "react-native-paper";
import backArrow from '../Images/backArrow.png'
import langEN from '../Images/EnLang.png'
import langES from '../Images/EsLang.png'
import langFR from '../Images/FrLang.png'
import langJA from '../Images/JaLang.png'
import langDE from '../Images/DeLang.png'
import langIT from '../Images/ItLang.png'
import Submit2 from '../Images/Submit2.png'
import { useTranslation } from "react-i18next";
import { useNavigation } from "@react-navigation/native";
import { setData, getData } from "../Utils/Storage";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { convertStringArrayToDate } from "@ant-design/react-native/lib/date-picker/date-picker-date-utils";
import { lightTheme, darkTheme, sharedTheme } from "../Theme/Themes";
import { Api, postAxiosWithHeader, postAxiosWithoutHeader } from "../Networks/API";
import i18next from "i18next";

const ChangeLanguage = () => {
    const theme1 = useColorScheme();
    const isDarkTheme = theme1 === 'dark';
    const windowDimensions = Dimensions.get('window');
    const screenDimensions = Dimensions.get('screen');
    const { t, i18n } = useTranslation();
    const navigation = useNavigation();

    const [dimensions, setDimensions] = useState({
        window: windowDimensions,
        screen: screenDimensions,
    });

    const [formData, setFormData] = useState({
        'languageKey': ''
    });


    useEffect(() => {
        const fetchData = async () => {
            const languageKeyValue = await getData("languageKey");
            if (languageKeyValue) {
                handleInputChange('languageKey', languageKeyValue)
            } else {
                handleInputChange('languageKey', 'en')
            }
        };

        fetchData();
    }, []);

    useEffect(() => {
        const handleValidateClose = () => {
            navigation.goBack();
        };
        const handler = BackHandler.addEventListener(
            'hardwareBackPress',
            handleValidateClose,
        );
        return () => handler.remove();
    }, []);

    const changeLanguage = async (language) => {
        await i18n.changeLanguage(language);
        console.log('language da', language)
        await setData(t, "languageKey", language);
    };

    const handleInputChange = async (key, value) => {
        console.log(key, value)
        setFormData((prev) => ({ ...prev, 'languageKey': value }));
    };

    const changeLanguageAPI = async (value) => {
        const params = {
            languagePreference: value,
            userId: await getData('userId'),
        }
        const headers = {
            'authorizedToken': await getData('authorizedToken')
        }
        console.log('params', params);
        console.log('headers', headers)
        const response = await postAxiosWithHeader(Api.baseUrl, Api.saveOrUpdate, params, headers);
        const data = response.data;
        if (data.success == true) {
            changeLanguage(value);
        } else {
            console.log('update error')
        }
    }

    const languages = [
        { key: 'en', label: 'English', imagePath: langEN },
        { key: 'es', label: 'Spanish', imagePath: langES },
        { key: 'fr', label: 'French', imagePath: langFR },
        { key: 'ja', label: 'Japanese', imagePath: langJA },
        { key: 'de', label: 'German', imagePath: langDE },
        { key: 'it', label: 'Italian', imagePath: langIT },
    ];

    const handleLanguageChange = (key) => {
        const selectedLanguageObj = languages.find((lang) => lang.key === key);

        console.log(selectedLanguageObj.key)
        console.log(selectedLanguageObj.label)

        setSelectedLanguage(key);
    };

    const renderLanguageItems = (item, index) => {
        return (
            <>
                <Pressable
                    onPress={() => {
                        console.log('clickableitem', item.key)
                        handleInputChange('languageKey', item.key)
                    }
                    }
                    style={({ pressed }) => [
                        styles.button,
                        { backgroundColor: pressed ? sharedTheme.tertiary : isDarkTheme ? darkTheme.langCardBg : lightTheme.langCardBg },
                    ]}
                >
                    <View style={{ marginBottom: 5, width: '95%', alignSelf: 'center', marginTop: 5, height: 50, backgroundColor: 'transparent', borderRadius: 5, flexDirection: 'row', verticalAlign: 'middle' }}>
                        <Image style={{ height: 45, width: 45, alignSelf: 'center', tintColor: isDarkTheme ? darkTheme.headingText1 : lightTheme.headingText1 }} source={item.imagePath}></Image>
                        <Text maxFontSizeMultiplier={1} allowFontScaling adjustsFontSizeToFit style={{ color: isDarkTheme ? darkTheme.primaryText : lightTheme.primaryText, fontSize: 23, fontWeight: 'bold', backgroundColor: 'transparent', alignSelf: 'center', marginLeft: 15, flex: 1 }}>{item.label}</Text>

                        <View style={{ width: 30, height: 30, borderColor: isDarkTheme ? darkTheme.radio : lightTheme.radio, backgroundColor: sharedTheme.radioBg, borderWidth: 2, borderRadius: 15, marginRight: 5, alignItems: 'center', justifyContent: 'center', alignSelf: 'center' }}>
                            <View style={{ width: 13, height: 13, backgroundColor: isDarkTheme ? darkTheme.radio : lightTheme.radio, borderRadius: 6.5, display: item.key === formData.languageKey ? 'flex' : 'none' }}>
                            </View>
                        </View>
                    </View>
                </Pressable>

            </>
        )
    }

    return (
        <>
            <Provider>
                <View style={{
                    backgroundColor: isDarkTheme ? darkTheme.background : lightTheme.background,
                    height: dimensions.window.height,
                    width: dimensions.window.width
                }}>
                    <StatusBar backgroundColor={isDarkTheme ? darkTheme.statusBar : lightTheme.statusBar} />
                    <Appbar.Header style={{ backgroundColor: isDarkTheme ? darkTheme.statusBar : lightTheme.statusBar, width: '100%' }} >
                        <Appbar.Action icon={backArrow} iconColor={isDarkTheme ? darkTheme.appBarLeftIcon : lightTheme.appBarLeftIcon} size={22} onPress={() => {
                            // changeLanguageAPI();
                            navigation.goBack()
                        }} />
                        <Appbar.Content title={t('changeLanguage')} color={isDarkTheme ? darkTheme.appBarText : lightTheme.appBarText} titleStyle={{ fontSize: 22, fontWeight: 'bold' }} />
                        <Appbar.Action icon={Submit2} iconColor={isDarkTheme ? darkTheme.appBarRightIcon : lightTheme.appBarRightIcon} size={27} onPress={() => {
                            // changeLanguage(formData.languageKey)
                            changeLanguageAPI(formData.languageKey);
                            navigation.goBack();
                        }} />
                    </Appbar.Header>
                    <Text maxFontSizeMultiplier={1} allowFontScaling adjustsFontSizeToFit style={{ fontWeight: 'bold', color: isDarkTheme ? darkTheme.primaryText : lightTheme.primaryText, fontSize: 20, margin: 10, textAlign: 'center' }}>{t('preferredlang')}</Text>

                    <View style={{
                        height: '100%',
                        width: '100%',
                    }}>
                        <FlatList
                            scrollEnabled={true}
                            data={languages}
                            keyExtractor={(item, index) => index.toString()}
                            contentContainerStyle={{
                                paddingTop: 10,
                                flexGrow: 1,
                                paddingBottom: 200
                            }}
                            renderItem={({ item, index }) => renderLanguageItems(item, index)}
                        />
                    </View>
                </View>
            </Provider >
        </>
    );
};

const styles = StyleSheet.create({
    container: {
        marginTop: 20,
    },
    header: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 10,
    },
    button: {
        marginVertical: 5,
        width: '85%',
        alignSelf: 'center',
        height: 50,
        justifyContent: 'center',
        borderRadius: 8,
        elevation: 10,
    },
});

export default ChangeLanguage;