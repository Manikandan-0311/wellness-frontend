import React, { useCallback, useEffect, useRef, useState } from "react";
import { Text, useWindowDimensions, View, Image, TouchableOpacity, StatusBar, useColorScheme, BackHandler, ScrollView } from "react-native";
import Animated, { runOnJS, useAnimatedGestureHandler, useAnimatedScrollHandler, useAnimatedStyle, useSharedValue, withSpring } from "react-native-reanimated";
import { useNavigation } from "@react-navigation/native";
import { Modal, Provider, Button } from "react-native-paper";
import { darkTheme, lightTheme, sharedTheme } from "../../../Theme/Themes";
import Video, { ResizeMode, TextTrackType } from 'react-native-video';
import { CustomImage } from "../HomeScreen/PopularChoices";
import { Card } from "react-native-paper";
import { Api, postAxiosWithHeader, postAxiosWithoutHeader } from "../../../Networks/API";
import { log } from "../../../Utils/Log";
import { getData } from "../../../Utils/Storage";
import { showToast } from "../../../Utils/ToastMessage";
import LinearGradient from "react-native-linear-gradient";
import { ImageBackground } from "react-native";
import { Gesture, GestureDetector, GestureHandlerRootView, PanGestureHandler } from "react-native-gesture-handler";
import { handleApiError } from "../../../Utils/HandleAPIErrors";
import ProgressBar from '../../../Utils/ProgressBar.js';
import * as Animatable from 'react-native-animatable';
import LottieView from "lottie-react-native";
import { useTranslation } from "react-i18next";
import VideoPlayer from 'react-native-video-player';
import VideoWrapper from 'react-native-corner-video';
import { useMiniPlayer } from "./MiniPlayerProvider.js";


const DetailScreen = ({ route }) => {
    const { width, height } = useWindowDimensions();
    const theme1 = useColorScheme();
    const isDarkTheme = theme1 === "dark";
    const navigation = useNavigation();
    const scrollViewRef = useRef(null);
    const SIZE = width * 0.7;
    const SPACER = (width - SIZE) / 2;
    const x = useSharedValue(0);
    const [isUserSeeking, setIsUserSeeking] = useState(false);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [playedVideoSize, setPlayedVideoSize] = useState([]);
    const [videoDuration, setVideoDuration] = useState('');
    const [formData, setFormData] = useState({
        'categoryId': route?.params?.categoryId || 0, 'subCategoryId': route?.params?.subCategoryId, 'episodeId': route?.params?.episodeId,
        'episodeList': [], 'length': 0, 'like': false, 'episodeTO': {}, 'userId': 0, 'historyId': 0, 'subscrbeModalVisible': false, 'isPaused': false,
        'screenNavigation': route?.params?.screen || false, 'userSubscriptionPlanName': 'Free', 'autoPlayNext': false, 'audioOnlyMode': false, 'controlsHide': true
    })
    const [dimensions, setDimensions] = useState({ window: useWindowDimensions });
    const [currentTime, setCurrentTime] = useState(0);
    const [loading, setLoading] = useState(false)
    const scrollViewRef1 = useRef();
    const videoRef = useRef(null);
    const {
        isMiniPlayerVisible = () => { },
        setMiniPlayerVisible = () => { },
        isPaused,
        setPaused,
        videoUri = () => { },
        setVideoUri = () => { },
    } = useMiniPlayer();
    const { t } = useTranslation();
    const translateX = useSharedValue(0);
    const translateY = useSharedValue(0);

    const gestureHandler = useAnimatedGestureHandler({
        onStart: (_, context) => {
            context.startX = translateX.value;
            context.startY = translateY.value;
        },
        onActive: (event, context) => {
            translateX.value = context.startX + event.translationX;
            translateY.value = context.startY + event.translationY;
        },
        onEnd: () => {
        },
    });

    const draggableHandler = useAnimatedGestureHandler({
        onActive: (event) => {
            translateY.value = event.translationY;
        },
        onEnd: async () => {
            try {
                'worklet';
                if (translateY.value > height / 2) {
                    translateY.value = withSpring(height - 100);
                    try {
                        if (typeof setMiniPlayerVisible === 'function' && typeof setVideoUri === 'function') {
                            const uri = formData?.episodeList[currentIndex]?.streamType === 'Video'
                                ? `${Api.baseUrl}VideoFiles/${encodeURIComponent(formData?.episodeList[currentIndex]?.videoUrl)}`
                                : `${Api.baseUrl}AudioFiles/${encodeURIComponent(formData?.episodeList[currentIndex]?.videoUrl)}`;
                            runOnJS(setMiniPlayerVisible)(true);
                            runOnJS(setVideoUri)(uri);
                            runOnJS(navigation.goBack)();

                        } else {
                            console.error('setMiniPlayerVisible is not a function or is undefined.');
                        }
                    } catch (error) {
                        console.error('Error setting mini player visibility:', {
                            message: error.message,
                            stack: error.stack,
                        });
                    }

                } else {
                    translateY.value = withSpring(0);
                }
            } catch (error) {
                console.error("Error during draggable gesture:", error);
            }
        },
    });


    const animatedStyle = useAnimatedStyle(() => ({
        transform: [{ translateX: translateX.value }, { translateY: translateY.value }],
    }));


    useEffect(() => {
        initialCheck()
    }, [formData.categoryId, formData.subCategoryId,])
    useEffect(() => {
        const handleValidateClose = () => {
            if (formData.screenNavigation == true) {
                navigation.goBack();
            } else {
                navigation.canGoBack();
            }
        };
        const handler = BackHandler.addEventListener(
            'hardwareBackPress',
            handleValidateClose,
        );
        return () => handler.remove();
    }, []);
    useEffect(() => {
        if (formData?.episodeList) {
            handleInputChange('episodeList', [{ key: 'spacer-left' }, ...formData.episodeList, { key: 'spacer-right' }]);
        }
    }, []);
    useEffect(() => {
        if (scrollViewRef.current) {
            scrollViewRef.current.scrollTo({
                x: (currentIndex) * SIZE,
                animated: true,
            });
        }
        if (!playedVideoSize.includes(currentIndex)) {
            setPlayedVideoSize((prev) => [...prev, currentIndex]);
        }
    }, [currentIndex]);
    useEffect(() => {
        // setVideoUri(formData.episodeList[currentIndex].uri);
        setMiniPlayerVisible(false);
    }, []);

    useEffect(() => {
        if (formData.episodeList && formData.episodeList[currentIndex]?.episodeId) {
            saveOrUpdateEpisodeHistoryAPI(formData.episodeList[currentIndex]?.episodeId);
            checkEpisodeFavoriteAPI(formData.episodeList[currentIndex]?.episodeId);
        }
    }, [currentIndex, formData.episodeList])

    const initialCheck = useCallback(async () => {
        const useDetails = await getData('LoginResponse');
        setFormData(preState => ({
            ...preState, userId: useDetails.userId, userSubscriptionPlanName: useDetails.subscriptionPlan, autoPlayNext: useDetails.autoPlayNext, audioOnlyMode: useDetails.audioOnlyMode,
        }))

        if (route?.params?.categoryId && route?.params?.subCategoryId) {
            handleInputChange('screenNavigation', route?.params?.screen)
            fetchEpisodeAPI();
        } else if (route?.params?.episodeDTO) {
            handleInputChange('episodeList', [route?.params?.episodeDTO]);
            handleInputChange('like', route?.params?.episodeDTO?.favorite);
        }
    }, []);
    const fetchEpisodeAPI = useCallback(async () => {
        setLoading(true)
        try {
            const params = {
                categoryTO: {
                    categoryId: formData.categoryId || route?.params?.categoryId,
                },
                subCategoryTO: {
                    subCategoryId: formData.subCategoryId || route?.params?.subCategoryId
                },
                episodeId: route?.params.episodeId || formData.episodeId
            }
            const headers = {
                'authorizedToken': await getData('authorizedToken')
            }
            const response = await postAxiosWithHeader(Api.baseUrl, Api.episode, params, headers);
            const data = response.data;
            if (data.success == true) {
                const sortedData = data?.responseData.sort((a, b) => a.episodeId - b.episodeId);
                handleInputChange('episodeList', sortedData);
                setLoading(false)
            } else {
                // log(data.message);
                showToast(t, data.message, 'navToast');
            }
            setLoading(false)
        } catch (error) {
            setLoading(false);
            handleApiError(error, t)
        }
    }, [formData.categoryId, formData.subCategoryId, formData.episodeList]);

    const saveOrUpdateEpisodeHistoryAPI = useCallback(async (episodeId) => {
        if (!episodeId) {
            console.error('Episode ID is undefined, skipping API call.');
            return;
        }
        const params = {
            location: await getData('location'),
            userTO: {
                userId: await getData('userId')
            },
            episodeTO: {
                episodeId: episodeId ? episodeId : await formData?.episodeList[currentIndex]?.episodeId
            }
        }
        const headers = {
            'authorizedToken': await getData('authorizedToken')
        }
        try {
            const response = await postAxiosWithHeader(Api.baseUrl, Api.saveOrUpdateEpisodeHistory, params, headers);
            const data = response.data;
            if (data.success == true) {
                console.log(data.message);

            } else {
                console.log(data.message);
            }
        } catch (error) {
            setLoading(false);
            handleApiError(error, t)
        }
    }, [formData, currentIndex, formData.userId])

    const favoriteAPI = useCallback(async (episodeId, like) => {
        const loginResponse = await getData('LoginResponse');
        const params = {
            episodeTO: {
                episodeId: episodeId
            },
            userId: formData.userId,
            favorite: like,
            createdBy: loginResponse.userName
        }
        const headers = {
            'authorizedToken': await getData('authorizedToken')
        }

        try {
            const response = await postAxiosWithHeader(Api.baseUrl, Api.saveOrUpdateFavorite, params, headers);
            const data = response.data;
            if (data.success == true) {
                handleInputChange('like', like)
                log(data.message);
                setLoading(false)
            } else {
                log(data.message);
                setLoading(false);
            }
        } catch (error) {
            setLoading(false);
            handleApiError(error, t)
        }
    });

    const checkEpisodeFavoriteAPI = useCallback(async (episodeId) => {
        const params = {
            userId: formData.userId,
            episodeTO: {
                episodeId: episodeId ? episodeId : await formData?.episodeList[currentIndex]?.episodeId
            }
        }
        const headers = {
            'authorizedToken': await getData('authorizedToken')
        }
        try {
            const response = await postAxiosWithHeader(Api.baseUrl, Api.checkEpisodeFavorite, params, headers);
            const data = response.data;
            if (data.success == true) {
                await log('resposnedata value', data.responseData);
                handleInputChange('like', data.responseData);
            } else {
                log(data.message);
            }
        } catch (error) {
            setLoading(false);
            handleApiError(error, t)
        }
    });
    const onScroll = useAnimatedScrollHandler({
        onScroll: (event) => {
            x.value = event.contentOffset.x;
        },
    });

    const handleInputChange = (field, value) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
    };

    const formatDuration = (duration) => {
        const minutes = Math.floor(duration / 60);
        const seconds = Math.floor(duration % 60).toString().padStart(2, '0');
        return `${minutes}:${seconds}`;
    };

    const handleMiniPlayerTap = () => {
        setMiniPlayerVisible(false);
        scrollViewRef1.current?.scrollTo({ x: 0, y: 300, animated: true });
    };

    const updateUserVideoReportAPI = async (episodeId, Status, userPause) => {
        const params = {
            userTO: {
                userId: formData.userId,
            },
            episodeTO: {
                episodeId: episodeId
            },
            videoTime: videoDuration,
            watchedTime: userPause == false ? '00.00' : currentTime,
            videoCompletionStatus: Status
        }
        try {
            const response = await postAxiosWithoutHeader(Api.baseUrl, Api.userVideoReport, params);
            const data = response.data;
            if (data.success == true) {
                if (userPause == false) {
                    if (formData.userSubscriptionPlanName == "Free") {
                        setFormData(preState => ({
                            ...preState, subscrbeModalVisible: true, isPaused: true
                        }))
                    } else {
                        if ((formData?.episodeList?.length - 1) == currentIndex || formData?.episodeList?.length == 0) {
                            if (formData.screenNavigation) {
                                navigation.navigate('BottomNavigation')
                            } else {
                                navigation.goBack()
                            }
                        } else {
                            if (formData.autoPlayNext == true) {
                                setCurrentIndex(currentIndex + 1);
                            }
                        }
                    }
                }
            } else {
                console.error(data.message);
            }
        } catch (error) {
            setLoading(false);
            handleApiError(error, t)
        }
    }

    const checkSubscription = (userSubscriptionPlan, data, episodePlanName) => {

        switch (userSubscriptionPlan) {
            case 'Free':
                if (episodePlanName === userSubscriptionPlan) {
                    const lastWatchedTime = parseFloat(formData?.episodeList[currentIndex]?.watchedTime || "00.00");

                    if (videoRef.current && lastWatchedTime > 0) {
                        videoRef.current.seek(lastWatchedTime);
                    }
                    const durationInSeconds = data.duration;
                    const formattedDuration = formatDuration(durationInSeconds);
                    setVideoDuration(formattedDuration);
                    handleInputChange('isPaused', true);
                } else {
                    setFormData(preState => ({
                        ...preState, subscrbeModalVisible: true, isPaused: true
                    }))
                }

            case 'Premium':
                if (episodePlanName != 'Exclusive') {
                    const lastWatchedTime = parseFloat(formData?.episodeList[currentIndex]?.watchedTime || "00.00");

                    if (videoRef.current && lastWatchedTime > 0) {
                        videoRef.current.seek(lastWatchedTime);
                    }
                    const durationInSeconds = data.duration;
                    const formattedDuration = formatDuration(durationInSeconds);
                    setVideoDuration(formattedDuration);
                    handleInputChange('isPaused', true);
                } else {
                    setFormData(preState => ({
                        ...preState, subscrbeModalVisible: true, isPaused: true
                    }))
                }
            case 'Exclusive':
                if (userSubscriptionPlan == 'Exclusive') {
                    const lastWatchedTime = parseFloat(formData?.episodeList[currentIndex]?.watchedTime || "00.00");

                    if (videoRef.current && lastWatchedTime > 0) {
                        videoRef.current.seek(lastWatchedTime);
                    }
                    const durationInSeconds = data.duration;
                    const formattedDuration = formatDuration(durationInSeconds);
                    setVideoDuration(formattedDuration);
                } else {
                    setFormData(preState => ({
                        ...preState, subscrbeModalVisible: true, isPaused: true
                    }))
                }
        }
    }
    return (
        <>
            <Provider>
                <View style={{ width, opacity: formData.subscrbeModalVisible == true ? 0.5 : 1 }}>
                    <GestureHandlerRootView style={{ justifyContent: 'center', alignItems: 'center' }}>
                        <PanGestureHandler onGestureEvent={draggableHandler}>
                            <Animated.View style={[animatedStyle, {
                                height: width,
                                width,
                            }]}>
                                <Video
                                    ref={videoRef}
                                    source={{
                                        uri: formData?.episodeList[currentIndex]?.streamType === 'Video'
                                            ? `${Api.baseUrl}VideoFiles/${encodeURIComponent(formData?.episodeList[currentIndex]?.videoUrl)}`
                                            : `${Api.baseUrl}AudioFiles/${encodeURIComponent(formData?.episodeList[currentIndex]?.videoUrl)}`,

                                        metadata: {
                                            title: formData?.episodeList[currentIndex]?.title || "Unknown Title",
                                            subtitle: ` Episode No :${formData?.episodeList[currentIndex]?.episodeNo || "N/A"}`,
                                            artist: formData?.episodeList[currentIndex]?.author || "Unknown Artist",
                                            description: formData?.episodeList[currentIndex]?.description || "No Description",
                                            imageUri: Api.baseUrl + 'EpisodeImages/' + formData?.episodeList[currentIndex]?.thumbImageUrl || "",
                                        },

                                    }}
                                    selectedVideoTrack={{
                                        disabled: false
                                    }}
                                    controls={formData.controlsHide}
                                    fullscreenOrientation="all"
                                    style={{
                                        height: width,
                                        width,
                                        display: (formData?.episodeList[currentIndex]?.videoUrl && isMiniPlayerVisible == false) ? 'flex' : 'none',
                                        paddingBottom: 15,
                                        backgroundColor: darkTheme.black,
                                    }}
                                    playInBackground={true}
                                    playWhenInactive={true}
                                    resizeMode="contain"
                                    preventsDisplaySleepDuringVideoPlayback={true}
                                    paused={formData.isPaused}
                                    showNotificationControls={true}
                                    onSeek={(seekTime) => {
                                        setIsUserSeeking(true);
                                        videoRef.current.seek(seekTime);
                                    }}
                                    allowsExternalPlayback={true}
                                    onSeekStart={() => {

                                        setIsUserSeeking(true);
                                    }}
                                    onSeekComplete={(seekTime) => {
                                        setIsUserSeeking(false);
                                    }}
                                    onEnd={() => {
                                        updateUserVideoReportAPI(formData?.episodeList[currentIndex]?.episodeId, true, false);
                                    }}
                                    onPlaybackStateChanged={(status) => {
                                        if (!status.isPlaying) {
                                            updateUserVideoReportAPI(formData?.episodeList[currentIndex]?.episodeId, true, true);
                                        }
                                    }}
                                    onLoad={(data) => {
                                        checkSubscription(formData.userSubscriptionPlanName, data, formData?.episodeList[currentIndex]?.planTO?.planName)

                                    }}

                                    onProgress={(data) => setCurrentTime(data.currentTime)}
                                    endThumbnail={{
                                        uri: Api.baseUrl + 'EpisodeImages/' + formData?.episodeList[currentIndex]?.thumbImageUrl || "",
                                    }} />
                                <TouchableOpacity
                                    style={{
                                        position: 'absolute',
                                        top: 20,
                                        right: 20,
                                        zIndex: 10,
                                    }}
                                    onPress={() => {
                                        const uri = formData?.episodeList[currentIndex]?.streamType === 'Video'
                                            ? `${Api.baseUrl}VideoFiles/${encodeURIComponent(formData?.episodeList[currentIndex]?.videoUrl)}`
                                            : `${Api.baseUrl}AudioFiles/${encodeURIComponent(formData?.episodeList[currentIndex]?.videoUrl)}`;
                                        runOnJS(setMiniPlayerVisible)(true);
                                        runOnJS(setVideoUri)(uri);
                                        runOnJS(navigation.goBack)();
                                    }}
                                >
                                    <Image source={require('../../../Images/miniPlayer.png')} style={{ height: 30, width: 30, tintColor: darkTheme.white }} />
                                </TouchableOpacity>
                            </Animated.View>
                        </PanGestureHandler>
                    </GestureHandlerRootView>

                    <TouchableOpacity onPress={() => {

                        if (formData.screenNavigation) {
                            navigation.navigate('BottomNavigation')
                        } else {
                            navigation.goBack()
                        }
                    }} style={{ position: 'absolute', top: 20, left: 20, zIndex: 10000 }}>
                        <Image source={require('../../../Images/previous.png')} style={{ height: 30, width: 30, tintColor: sharedTheme.white, backgroundColor: '#281268', borderRadius: 20 }} />
                    </TouchableOpacity>

                    <ImageBackground style={{
                        height: dimensions.window.height,
                        width: dimensions.window.width,
                    }}
                        resizeMode='stretch'
                        source={require('../../../Images/meditation.png')}  >
                        <LinearGradient
                            style={{
                                height: dimensions.window.height,
                                width: dimensions.window.width,
                            }}
                            colors={['#281268', '#953798']}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 1 }}
                        >
                            <ScrollView contentContainerStyle={{ paddingBottom: 400 }} >
                                <View style={{ marginStart: 10, marginEnd: 10, padding: 20, }}>
                                    <View style={{ flexDirection: 'row', width: '50%' }}>
                                        <View style={{ width: width * 0.6, }}>
                                            <Text style={{ fontSize: 20, color: sharedTheme.white, fontFamily: 'Poppins-Bold' }}>{formData?.episodeList[currentIndex]?.title}</Text>
                                            <Text style={{ color: isDarkTheme ? darkTheme.primaryText : lightTheme.buttonEnabled, fontSize: 18, fontWeight: 'bold' }}>{t('episodeNO')}{formData?.episodeList[currentIndex]?.episodeNo}</Text>
                                            <Text style={{
                                                color: '#ffe561', fontSize: 12, color: isDarkTheme ? darkTheme.headingText1 : lightTheme.headingText1,
                                            }}> {t('stressReleifActivity')} {videoDuration} </Text>
                                        </View>
                                        <View style={{ flexDirection: 'row', alignSelf: 'center', width: width * 0.3, justifyContent: 'space-evenly' }}>
                                            <TouchableOpacity onPress={() => {
                                                favoriteAPI(formData?.episodeList[currentIndex]?.episodeId, !formData.like);
                                            }}>
                                                <Image source={formData.like ? require('../../../Images/heart.png') : require('../../../Images/heartunfill.png')} style={{ height: 43, width: 43, tintColor: formData.like ? 'red' : sharedTheme.white }} />
                                            </TouchableOpacity>
                                            <TouchableOpacity onPress={() => { navigation.navigate('Feedback', { episodeId: formData?.episodeList[currentIndex]?.episodeId }) }}>

                                                <Image source={require('../../../Images/feedback1.png')} style={{ height: 50, width: 50, tintColor: sharedTheme.white }} />
                                            </TouchableOpacity>
                                        </View>
                                    </View>
                                    <Text style={{ color: '#35ead7', fontSize: 15, paddingTop: 20, textAlign: 'center' }}>{formData?.episodeList[currentIndex]?.description}</Text>
                                    <View style={{ flexDirection: 'row', width: '50%', paddingTop: 20 }}>
                                        <View style={{ width: width * 0.4, }}>
                                            <Text style={{
                                                fontSize: 18, textAlign: 'center', color: sharedTheme.white, fontFamily: 'DMSans_36pt-Medium'
                                            }}>{t('narrator')}</Text>
                                            <Text style={{
                                                fontSize: 12, textAlign: 'center', color: sharedTheme.white, fontFamily: 'Poppins-Bold'
                                            }}>{formData?.episodeList[currentIndex]?.narrator}</Text>
                                        </View>
                                        <View style={{ alignSelf: 'center', width: width * 0.4, justifyContent: 'center', }}>
                                            <Text style={{
                                                fontSize: 18, textAlign: 'center', color: sharedTheme.white, fontFamily: 'DMSans_36pt-Medium'
                                            }}>{t('author')}</Text>
                                            <Text style={{
                                                fontSize: 12, textAlign: 'center', color: sharedTheme.white, fontFamily: 'Poppins-Bold'
                                            }}>{formData?.episodeList[currentIndex]?.author}</Text>
                                        </View>
                                    </View>
                                </View>
                                <View style={{ display: formData?.episodeList?.length > 1 ? 'flex' : 'none', }}>
                                    <Animated.ScrollView
                                        ref={scrollViewRef}
                                        horizontal
                                        decelerationRate="fast"
                                        snapToInterval={SIZE}
                                        contentContainerStyle={{ paddingHorizontal: SPACER }}
                                        bounces={false}
                                        showsHorizontalScrollIndicator={false}
                                        onScroll={onScroll}
                                        scrollEventThrottle={16}
                                        scrollEnabled={true}
                                    >
                                        {formData?.episodeList?.map((item, index) => (
                                            <TouchableOpacity
                                                key={`index${index}`}
                                                onPress={() => setCurrentIndex(index)}
                                                disabled={item.videoCompletionStatus !== true}
                                                style={{ opacity: item.videoCompletionStatus !== true }}
                                            >
                                                <CustomImage
                                                    key={item.key || index}
                                                    index={index}
                                                    item={item}
                                                    x={x}
                                                    size={SIZE}
                                                    spacer={SPACER}
                                                    loading={!loading}
                                                />
                                            </TouchableOpacity>
                                        ))}
                                    </Animated.ScrollView>
                                </View>
                            </ScrollView>
                        </LinearGradient>
                    </ImageBackground>
                </View>
                {/* <Card>
                    {isMiniPlayerVisible && (
                        <TouchableOpacity
                            style={{
                                position: "absolute",
                                bottom: 20,
                                right: 20,
                                width: 200,
                                height: 200,
                                backgroundColor: "#000",
                                borderRadius: 10,
                                overflow: "hidden",
                            }}
                            onPress={handleMiniPlayerTap}
                        >
                            <Video
                                source={{ uri: videoUri }}
                                style={{ height: "100%", width: "100%" }}
                                resizeMode="contain"
                                paused={isPaused}
                            />
                            <TouchableOpacity
                                style={{ position: "absolute", top: 5, right: 5 }}
                                onPress={() => setMiniPlayerVisible(false)}
                            >
                                <Image source={require("../../../Images/no.png")} style={{ height: 20, width: 20 }} />
                            </TouchableOpacity>
                            <TouchableOpacity
                                style={{
                                    position: "absolute",
                                    alignSelf: "center",
                                    justifyContent: "center",
                                    bottom: 20,
                                }}
                                onPress={() => setPaused(!isPaused)}
                            >
                                <Image
                                    source={isPaused ? require("../../../Images/PlayIcon.png") : require("../../../Images/pause.png")}
                                    style={{ height: 20, width: 20, tintColor: "red" }}
                                />
                            </TouchableOpacity>
                        </TouchableOpacity>
                    )}
                </Card> */}
                <Modal visible={formData.subscrbeModalVisible} contentContainerStyle={{ padding: 0, backgroundColor: 'transparent' }}>
                    <LinearGradient
                        colors={['#6A11CB', '#2575FC']}
                        style={{
                            width: '90%',
                            paddingVertical: 20,
                            borderRadius: 20,
                            justifyContent: 'center',
                            alignSelf: 'center',
                        }}
                    >
                        <Animatable.View
                            animation="rotate"
                            delay={300}
                            duration={1200}
                        >
                            <View style={{ height: 400, alignSelf: 'center', justifyContent: 'center' }}>
                                <Text
                                    style={{
                                        fontSize: 18,
                                        fontWeight: 'bold',
                                        color: 'red',
                                        textAlign: 'center',
                                        backgroundColor: 'white',
                                        borderRadius: 16,
                                        padding: 20,
                                        alignItems: 'center',
                                        elevation: 5,
                                    }}
                                >{t('freeSubscriptionIsComplete')}
                                </Text>
                                <TouchableOpacity onPress={() => navigation.navigate('BottomNavigation', { index: 4 })}>
                                    <LottieView
                                        source={require('../../../Images/subscribe.json')}
                                        autoPlay
                                        loop
                                        style={{
                                            width: 300,
                                            height: 300,
                                            alignSelf: 'center'
                                        }}
                                    />
                                </TouchableOpacity>
                            </View>

                        </Animatable.View>
                    </LinearGradient>
                </Modal>
                {loading === true && ProgressBar(loading, t('loading'))}
            </Provider>
        </>
    )
}

export default DetailScreen;