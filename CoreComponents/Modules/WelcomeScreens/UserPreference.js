import React, { useEffect, useState } from "react";
import {
    Dimensions,
    StatusBar,
    useColorScheme,
    TouchableOpacity,
    Image, View,
    ImageBackground
} from "react-native";
// import { Provider, Button, Slider } from "@ant-design/react-native";
import { darkTheme, lightTheme, sharedTheme } from "../../Theme/Themes";
import { useTheme } from "../../ContextProviders/ThemeContext";
import { Card, Icon, Text } from "react-native-paper";
import { useNavigation } from "@react-navigation/native";
import beamLogoHeartPiece from '../../Images/beamLogoHeartPiece.png';
import beamLogoHeartPieceWhite from '../../Images/beamLogoHeartPieceWhite.png';
import axios from "axios";
import { Api, postAxiosWithHeader, postAxiosWithoutHeader } from "../../Networks/API";
import AsyncStorage from "@react-native-async-storage/async-storage";
import LinearGradient from "react-native-linear-gradient";
import { ScrollView } from "react-native-gesture-handler";
import { showToast } from "../../Utils/ToastMessage";
import { useTranslation } from "react-i18next";
import AdvancedButton from "../TestingScreens/AnimatedShadowButton";
import { padding, setLightness } from "polished";
import { getData, removeData, setData } from "../../Utils/Storage";
import ProgressBar from '../../Utils/ProgressBar';
import { Provider } from "react-native-paper";
import { handleApiError } from "../../Utils/HandleAPIErrors";
const UserPreference = () => {
    const windowDimensions = Dimensions.get("window");
    const screenDimensions = Dimensions.get("screen");
    const navigation = useNavigation();
    const { t, i18n } = useTranslation();
    const [dimensions, setDimensions] = useState({
        window: windowDimensions,
        screen: screenDimensions,
    });
    const [loading, setLoading] = useState(true)

    const getCarouselHeight = () => {
        if (dimensions.window.height <= 820 && dimensions.window.height >= 600) return dimensions.window.height * 0.28;
        if (dimensions.window.height >= 821) return dimensions.window.height * 0.75;
        return dimensions.window.height * 0.20;
    };
    const getCarouselWidth = () => {
        const { width } = dimensions.window;
        if (width <= 360) return width * 0.9;
        if (width > 360 && width <= 768) return width * 0.8;
        return width * 0.7;
    };

    const height = getCarouselHeight();
    const width = getCarouselWidth();
    const theme1 = useColorScheme();
    const isDarkTheme = theme1 === "dark";

    const [formData, setFormData] = useState({
        selectedOptions: {},
        currentQuestionIndex: 0,
        sliderValue: 0,
        recommendedQuestionAndOption: []
    }
    );
    useEffect(() => {
        recommendedQuestionsAndOptionsAPI();
    }, [])

    useEffect(() => {

    }, [formData.selectedOptions[currentQuestion]])


    const handleInputChange = (key, value) => {
        setFormData((prev) => ({ ...prev, [key]: value }));
    };

    const recommendedQuestionsAndOptionsAPI = async () => {
        setLoading(true)
        try {
            const response = await axios.get(Api.baseUrl + Api.recommendedQuestionsAndOptions);
            const data = response.data;
            if (data.success == true) {
                handleInputChange('recommendedQuestionAndOption', data.responseData);
                setLoading(false)
                // showToast(t, data.message, 'navToast')
            } else {
                setLoading(false);
                showToast(t, data.message, 'navToast')
                showToast(t, 'pleaseContactAdmin', 'navToast');
            }
            setLoading(false)
        } catch (error) {
            setLoading(false);
            handleApiError(error, t)
        } finally {
            setLoading(false)
        }
    }
    const handleNext = async () => {
        setTimeout(() => {
            setLoading(true)
        }, 200);
        if (formData.currentQuestionIndex < formData.recommendedQuestionAndOption.length - 1) {
            setFormData((prevState) => ({
                ...prevState,
                currentQuestionIndex: prevState.currentQuestionIndex + 1,
                sliderValue: (formData.currentQuestionIndex + 1)
            }));
            setTimeout(() => {
                setLoading(false)
            }, 200);
        }
        setLoading(false)
        if (formData.recommendedQuestionAndOption.length - 1 == formData.currentQuestionIndex) {
            if (formData.selectedOptions) {
                const userid = await getData('userId');
                console.log(userid)
                const authorizedToken = await getData('authorizedToken');
                const parsedData = await getData('LoginResponse')
                console.log(authorizedToken);
                const prepareRecommendedAnswers = (answers, userid) => {
                    return Object.entries(answers).map(([questionId, optionIds]) => ({
                        userId: userid || 0,
                        questionId: questionId,
                        optionIds: optionIds.map(optionId => parseInt(optionId)),
                    }));
                };
                const recommendedAnswers = prepareRecommendedAnswers(formData.selectedOptions, userid);
                console.log(recommendedAnswers)
                const payload = {
                    userId: userid,
                    userName: parsedData.userName,
                    recommendedAnswers: recommendedAnswers
                };
                const headers = {
                    'authorizedToken': authorizedToken
                }
                try {
                    const response = await postAxiosWithHeader(Api.baseUrl, Api.recommendedAnswer, payload, headers);
                    const data = response.data;
                    if (data.success == true) {
                        await removeData('LoginResponse');
                        await setData(t, 'LoginResponse', data.responseData);
                        setLoading(false)
                        console.log(data.responseData);
                        // showToast(t, data.message, 'navToast')
                        navigation.navigate('BottomNavigation');
                    } else {
                        console.log(data.message);
                        showToast(t, data.message, 'navToast')
                        showToast(t, 'pleaseContactAdmin', 'navToast');
                    }
                    setLoading(false)
                } catch (error) {
                    console.log('catch error', Api.baseUrl, Api.recommendedAnswer, params);
                    setLoading(false);
                    handleApiError(error, t)
                } finally {
                    setLoading(false)
                }
            }
        }
        setLoading(false)
    };
    const handleOptionSelect = (questionId, optionId, inputType, option) => {
        setFormData((prevState) => {
            const currentSelections = prevState.selectedOptions[questionId] || [];
            let updatedSelections;
            if (inputType === 'CheckBox' && option !== 'Skip') {
                updatedSelections = currentSelections.includes(optionId)
                    ? currentSelections.filter((id) => id !== optionId)
                    : [...currentSelections, optionId];
            } else if (inputType === 'Radio' || option === 'Skip') {
                updatedSelections = [optionId];
            }
            return {
                ...prevState,
                selectedOptions: {
                    ...prevState.selectedOptions,
                    [questionId]: updatedSelections,
                },
            };
        });
    };

    const Question = ({ questionId, options, handleOptionSelect, selectedOptionIds }) => {
        return (
            <View>
                {options.map((option, Index) => {
                    const isSelected = selectedOptionIds.includes(option.optionId);
                    return (
                        <>
                            <TouchableOpacity
                                key={`${option.option}`}
                                style={{
                                    flexDirection: 'row',
                                    backgroundColor: option.options == 'Skip' ? 'transparent' :
                                        isSelected
                                            ? ('green')
                                            : (isDarkTheme ? darkTheme.background : lightTheme.background),
                                    shadowColor: isSelected ? sharedTheme.green : sharedTheme.error,
                                    alignItems: "center",
                                    paddingHorizontal: 10,
                                    borderRadius: 12,
                                    elevation: 70,
                                    width: "75%",
                                    borderWidth: 1.5,
                                    margin: 10,
                                    alignSelf: "center",
                                    padding: 15,
                                    justifyContent: option.options == 'Skip' ? 'space-evenly' : ''

                                }}
                                onPress={() => {
                                    if (formData.recommendedQuestionAndOption.length - 1 == formData.currentQuestionIndex) {
                                        handleOptionSelect(questionId, option.optionId, option.inputType, option.options)
                                    } else if (option.options == 'Skip') {
                                        handleOptionSelect(questionId, option.optionId, option.inputType, option.options)
                                        handleNext()
                                    } else {
                                        handleOptionSelect(questionId, option.optionId, option.inputType, option.options)
                                    }
                                }}
                            >
                                <View style={{
                                    width: 30, height: 30, borderColor: isSelected ? currentQuestion.colorCode2 : (isDarkTheme ? darkTheme.radio : lightTheme.radio), backgroundColor: sharedTheme.radioBg,
                                    borderWidth: 2, borderRadius: 15, marginRight: 5, alignItems: 'center', justifyContent: 'center',
                                    alignSelf: 'center', display: option.inputType == 'Radio' ? (option.options == 'Skip' ? 'none' : 'flex') : 'none', left: 10,
                                }}>
                                    <View style={{ width: 13, height: 13, backgroundColor: isDarkTheme ? darkTheme.radio : lightTheme.radio, borderRadius: 6.5, display: isSelected ? 'flex' : 'none' }}>
                                    </View>
                                </View>
                                <Text
                                    style={{
                                        color: isDarkTheme ? darkTheme.primaryText : lightTheme.primaryText,
                                        fontSize: 16,
                                        backgroundColor: "transparent",
                                        marginHorizontal: 5,
                                        paddingVertical: 0,
                                        padding: 20,
                                        fontFamily: 'Poppins-Italic'
                                    }}
                                >
                                    {option.options}
                                </Text>
                                <Image source={require('../../Images/skip.png')} style={{ height: 30, width: 30, display: option.options == 'Skip' ? 'flex' : 'none' }} />
                            </TouchableOpacity>
                        </>
                    );
                })}
            </View>
        );
    };
    const currentQuestion = formData.recommendedQuestionAndOption[formData.currentQuestionIndex];
    return (
        <Provider>
            {currentQuestion &&
                <ImageBackground style={{
                    height: dimensions.window.height,
                    width: dimensions.window.width,
                }} resizeMode='stretch'
                    source={{
                        uri: Api.baseUrl + 'QuestionImages/' + currentQuestion.backgroundImageUrl
                    }}>

                    <View key={currentQuestion.questionId}
                        style={{ height: dimensions.window.height, width: dimensions.window.width, backgroundColor: 'rgba(0,0,0,0.4)', display: currentQuestion ? 'flex' : 'none' }}>

                        <StatusBar
                            backgroundColor={isDarkTheme ? darkTheme.statusBar : lightTheme.statusBar}
                        />
                        <View style={{ width: "100%" }}>
                            <View
                                style={{
                                    backgroundColor: isDarkTheme ? darkTheme.background : lightTheme.background,
                                    alignItems: "center",
                                    paddingHorizontal: 10,
                                    borderRadius: 12,
                                    elevation: 70,
                                    width: "95%",
                                    shadowColor: currentQuestion.colorCode1,
                                    borderColor: currentQuestion.colorCode2,
                                    borderWidth: 1.5,
                                    alignSelf: "center",
                                    marginTop: "5%",
                                    padding: 5,
                                }}
                            >
                                <Text
                                    style={{
                                        color: isDarkTheme ? darkTheme.primaryText : lightTheme.primaryText,
                                        fontSize: 16,
                                        backgroundColor: "transparent",
                                        marginVertical: 10,
                                        paddingVertical: 0,
                                        textAlign: "center",
                                        display: currentQuestion ? 'flex' : 'none',
                                        fontFamily: 'Poppins-Bold',

                                    }}
                                >
                                    {currentQuestion ? currentQuestion.question : ''}
                                </Text>
                            </View>
                            <ScrollView scrollEnabled contentContainerStyle={{ paddingBottom: height }} >
                                <View style={{ marginTop: "4%", display: currentQuestion ? 'flex' : 'none' }}>
                                    <Question
                                        questionId={currentQuestion.questionId}
                                        options={currentQuestion.recommendedOptionTO}
                                        handleOptionSelect={handleOptionSelect}
                                        selectedOptionIds={formData.selectedOptions[currentQuestion.questionId] || []}
                                    />
                                </View>
                            </ScrollView>
                        </View>
                        <Card
                            style={{
                                position: 'absolute',
                                display: formData.selectedOptions[currentQuestion.questionId]?.length > 0 ? 'flex' : 'none',
                                alignSelf: 'center',
                                elevation: 50,
                                shadowColor: 'green',
                                shadowOffset: { width: 0, height: 5 },
                                shadowOpacity: 0.5,
                                shadowRadius: 10,
                                backgroundColor: 'white',
                                borderRadius: 10,
                                padding: 2,
                                borderWidth: 1,
                                borderColor: 'black',
                                bottom: '10%'
                            }}
                        >
                            <AdvancedButton
                                customColors={{
                                    colors: [currentQuestion.colorCode1, currentQuestion.colorCode2],
                                    titleColor: 'white',
                                }}
                                title={formData?.recommendedQuestionAndOption?.length - 1 == formData?.currentQuestionIndex ? `Let's go` : 'Next'}
                                onPress={() => {
                                    handleNext()
                                }}
                                isDisabled={
                                    formData.selectedOptions[currentQuestion.questionId]?.length > 0
                                        ? false
                                        : true
                                }
                                style={{
                                    display: formData.selectedOptions[currentQuestion.questionId]?.length > 0 ? 'flex' : 'none',
                                }}
                            />
                        </Card>
                    </View>
                </ImageBackground>
            }
            {loading === true && ProgressBar(loading, t('loading'))}
        </Provider>
    );
};

export default UserPreference;
