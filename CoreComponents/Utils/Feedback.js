import React, { useEffect, useRef, useState } from 'react';
import {
    SafeAreaView,
    Dimensions,
    Image,
    TouchableOpacity,
    View,
    // Text,
    TextInput,
    ScrollView,
    ImageBackground,
    KeyboardAvoidingView,
    TouchableWithoutFeedback,
    Keyboard,
    BackHandler
} from 'react-native';
// import { ScrollView } from 'react-native-virtualized-view';
import { Card, Provider, Text } from 'react-native-paper';
import { darkTheme, sharedTheme } from '../Theme/Themes';
import { useTranslation } from 'react-i18next';
import LottieView from 'lottie-react-native';
import excellent from '../Utils/LottieAnimations/excellent.json';
import good from '../Utils/LottieAnimations/good.json';
import medium from '../Utils/LottieAnimations/medium.json';
import bad from '../Utils/LottieAnimations/bad.json';
import verybad from '../Utils/LottieAnimations/veryBad.json';
import { Item } from 'react-native-paper/lib/typescript/components/Drawer/Drawer';
import { getData } from './Storage';
import { Api, postAxiosWithHeaderAndBody } from '../Networks/API';
import { handleApiError } from './HandleAPIErrors';
import { showToast } from './ToastMessage';
import DeviceInfo from 'react-native-device-info';
import ProgressBar from '../Utils/ProgressBar.js'
import axios from 'axios';
import { useNavigation } from '@react-navigation/native';
const Feedback = ({ route }) => {
    const navigation = useNavigation();
    const window = Dimensions.get('window');
    const [activeImage, setActiveImage] = useState(null);
    const [remarks, setRemarks] = useState('');
    const [rate, setRate] = useState(0);
    const [episodeId, setEpisodeId] = useState(route?.params?.episodeId || 0);
    const { t } = useTranslation();
    const [loading, setLoading] = useState(false);
    const handlePress = (imageKey) => {
        setActiveImage(imageKey === activeImage ? null : imageKey);
        console.log('rate', imageKey);
        setRate(imageKey);
    };

    const images = [
        { id: 1, src: verybad, value: 'Worst' },
        { id: 2, src: bad, value: 'bad' },
        { id: 3, src: medium, value: 'Medium' },
        { id: 4, src: good, value: 'Good' },
        { id: 5, src: excellent, value: 'Excellent' }
    ];

    useEffect(() => {
        const handleValidateClose = () => {
            if (navigation.canGoBack()) {
                navigation.goBack();
            }
            return true;
        };
        const handler = BackHandler.addEventListener(
            'hardwareBackPress',
            handleValidateClose,
        );
        return () => handler.remove();
    }, []);


    const updateFeedbackAPI = async () => {
        console.log('checcking')
        if (rate !== 0 || !remarks == '') {
            setLoading(true)
            {
                const headers = {
                    'Content-Type': 'application/json',
                    'authorizedToken': await getData('authorizedToken')
                }
                const params =
                {
                    "episodeTO": {
                        "episodeId": route?.params?.episodeId || episodeId
                    },
                    "userTO": {
                        "userId": await getData('userId')
                    },
                    "feedbackText": remarks,
                    "rating": rate,
                    "appVersion": 1.0,
                    "deviceInfo": await DeviceInfo.getDeviceName()
                }

                try {
                    const response = await postAxiosWithHeaderAndBody(Api.baseUrl, Api.usersaveOrUpdateFeedback, params, headers);
                    const data = response.data;
                    if (data.success == true) {
                        setLoading(false);
                        navigation.goBack();
                        console.log(data);
                    } else {
                        setLoading(false)
                        showToast(data.message, 'navToast')
                    }
                } catch (error) {
                    setLoading(false);
                    handleApiError(error, t)
                } finally {
                    console.log('working feedback update form');
                }
            }
        } else {
            showToast(t, 'yourFeedbackIncompletePleaseRateExperienceLeaveCommentRemarkField', 'navToast')
        }

    }
    const handleRemarksChange = (text) => {
        setRemarks(text);
    };

    return (
        <Provider>
            <ImageBackground source={require('../Images/favoriteBackground.jpg')} style={{
                height: window.height,
                width: window.width,
            }} resizeMode='cover'>
                <View
                    style={{
                        height: window.height,
                        width: window.width,
                    }}
                >
                    <TouchableOpacity onPress={() => {
                        navigation.goBack();
                    }} style={{ position: 'absolute', top: 20, left: 20, }}>
                        <Image source={require('../Images/previous.png')} style={{ height: 40, width: 40, tintColor: 'white', backgroundColor: 'black', borderRadius: 20 }} />
                    </TouchableOpacity>
                    <Card style={{ elevation: 50, height: 200, width: 200, alignSelf: 'center', marginTop: '12%', borderRadius: 40, overflow: 'hidden' }}>
                        <LottieView
                            source={require('../Utils/LottieAnimations/feedback.json')}
                            autoPlay
                            loop={true}
                            style={{
                                width: 300,
                                height: 200,
                                alignSelf: 'center',
                            }}
                        />
                    </Card>
                    <Text style={{ fontSize: 40, alignSelf: 'center', color: sharedTheme.white, fontFamily: 'Poppins-Bold', marginTop: '2%', fontWeight: 'bold' }}>
                        {t('feedback')}
                    </Text>

                    <SafeAreaView style={{ flex: 1 }}>
                        <View style={{ height: '100%' }}>
                            <ScrollView
                                contentContainerStyle={{ paddingBottom: 500 }}
                            // keyboardShouldPersistTaps="handled"
                            >
                                <View
                                    style={{
                                        marginHorizontal: 40,
                                        borderRadius: 15,
                                        backgroundColor: '#ffffff',
                                        elevation: 3,
                                        padding: 15,
                                        marginTop: '3%',
                                    }}
                                >
                                    <Text
                                        style={{
                                            fontSize: 20,
                                            fontWeight: 'bold',
                                            color: '#333333',
                                            marginBottom: 20,
                                        }}
                                    >
                                        {t('rate')} :
                                    </Text>

                                    {/* Emoji/Lottie Rating */}
                                    <View
                                        style={{
                                            borderRadius: 15,
                                            backgroundColor: '#f0f0f0',
                                            padding: 10,
                                            marginBottom: 20,
                                        }}
                                    >
                                        <View
                                            style={{
                                                flexDirection: 'row',
                                                justifyContent: 'center',
                                                alignItems: 'center',
                                            }}
                                        >
                                            {images.map((image, index) => (
                                                <View
                                                    key={image.id}
                                                    style={{
                                                        alignItems: 'center',
                                                        marginHorizontal: 15,
                                                    }}
                                                >
                                                    <TouchableOpacity
                                                        onPress={() => handlePress(image.id)}
                                                    >
                                                        <LottieView
                                                            source={image.src}
                                                            autoPlay
                                                            loop={true}
                                                            style={{
                                                                width: activeImage === image.id ? 70 : 40,
                                                                height: activeImage === image.id ? 70 : 40,
                                                                alignSelf: 'center',
                                                            }}
                                                        />
                                                    </TouchableOpacity>
                                                    <Text
                                                        style={{
                                                            fontSize: activeImage === index ? 14 : 12,
                                                            color: darkTheme.orange,
                                                            textAlign: 'center',
                                                            fontWeight: 'bold',
                                                            paddingTop: 5
                                                        }}
                                                    >
                                                        {image.value}
                                                    </Text>
                                                </View>
                                            ))}
                                        </View>
                                    </View>
                                    <View style={{ marginTop: 20 }}>
                                        <Text
                                            style={{
                                                fontSize: 15,
                                                fontWeight: 'bold',
                                                color: darkTheme.black,
                                                marginBottom: 10,
                                            }}
                                        >
                                            {t('remarks')} :
                                        </Text>
                                        <TextInput
                                            style={{
                                                borderWidth: 1,
                                                borderColor: '#cccccc',
                                                borderRadius: 10,
                                                padding: 10,
                                                minHeight: 100,
                                                textAlignVertical: 'top',
                                                backgroundColor: '#ffffff',
                                                color: darkTheme.black,
                                            }}
                                            placeholder="Enter Text here..."
                                            value={remarks}
                                            onChangeText={handleRemarksChange}
                                            multiline
                                        />
                                    </View>

                                    <View
                                        style={{
                                            flexDirection: 'row',
                                            justifyContent: 'space-between',
                                            width: '100%',
                                            marginTop: '10%',
                                            marginBottom: '8%',
                                        }}
                                    >
                                        <TouchableOpacity
                                            onPress={() => { navigation.goBack() }}
                                            style={{
                                                flexDirection: 'row',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                paddingVertical: 10,
                                                paddingHorizontal: 12,
                                                borderRadius: 8,
                                                width: '48%',
                                                backgroundColor: '#d9534f',
                                            }}
                                        >
                                            <Text
                                                style={{
                                                    color: 'white',
                                                    fontWeight: '600',
                                                    marginLeft: 6,
                                                }}
                                            >
                                                {t('cancel')}
                                            </Text>
                                        </TouchableOpacity>

                                        <TouchableOpacity
                                            onPress={updateFeedbackAPI}
                                            style={{
                                                flexDirection: 'row',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                paddingVertical: 10,
                                                paddingHorizontal: 12,
                                                borderRadius: 8,
                                                width: '48%',
                                                backgroundColor: '#068ade',
                                            }}
                                        >
                                            <Text
                                                style={{
                                                    color: 'white',
                                                    fontWeight: '600',
                                                    marginLeft: 6,
                                                }}
                                            >
                                                {t('submit')}
                                            </Text>
                                        </TouchableOpacity>
                                    </View>
                                </View>
                            </ScrollView>
                        </View>
                    </SafeAreaView>

                </View>
                {loading === true && ProgressBar(loading, t('loading'))}

            </ImageBackground>
        </Provider>
    );
};

export default Feedback;
