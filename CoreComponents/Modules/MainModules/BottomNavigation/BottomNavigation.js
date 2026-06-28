import { Provider } from "@ant-design/react-native";
import { useNavigation } from "@react-navigation/native";
import React, { useContext, useRef, useState, useEffect } from "react";
import {
    Dimensions,
    View,
    Pressable,
    Image,
    StyleSheet,
    Keyboard,
    KeyboardAvoidingView,
    Platform,
    useColorScheme,
    StatusBar, AppState
} from "react-native";
import PagerView from "react-native-pager-view";
import { FAB, PaperProvider, Text } from "react-native-paper";
import { lightTheme, darkTheme, sharedTheme } from "../../../Theme/Themes";
import HomeScreen from "../HomeScreen/HomeScreen";
import FavoriteScreen from "../Favorites/FavoriteScreen";
import DiscoverScreen from "../Discover/DiscoverScreen";
import SubscriptionScreen from "../Subscription/SubscriptionScreen";
import MoreScreen from "../More/MoreScreen";
import BackgroundTimer from 'react-native-background-timer';
import { Api, getAxiosWithoutHeader, postAxiosWithHeader, postAxiosWithoutHeader } from "../../../Networks/API";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Translator } from "../../../Utils/Translator";
import { getData, setData } from "../../../Utils/Storage";
import ProgressBar from '../../../Utils/ProgressBar'
import { showToast } from "../../../Utils/ToastMessage";
import { log } from "../../../Utils/Log";
import { handleApiError } from "../../../Utils/HandleAPIErrors";
import i18next, { t } from "i18next";
// import { handleNextAction } from "@stripe/stripe-react-native";
import CustomAlert from "../../../Utils/CustomAlert";

const BottomNavigation = ({ route }) => {
    const windowDimensions = Dimensions.get("window");
    const [dimensions, setDimensions] = useState({ window: windowDimensions });
    const pageRef = useRef(0);
    const [value, setPage] = useState(route?.params?.index || 0);
    const [isKeyboardVisible, setKeyboardVisible] = useState(false);
    const [formData, setFormData] = useState({
        categoryList: {}, 'fromLanguage': 'en-GB', 'toLanguage': 'en-GB', 'modalEnableorNotForSubscription': false, 'ishowsAlert': true
    });
    const [loading, setLoading] = useState(false);
    // useEffect(() => {
    //     const appStateListener = AppState.addEventListener('change', (nextAppState) => {
    //         if (nextAppState === 'active' || nextAppState === "inactive") {
    //             console.log('active');
    //             // logDetailsAPI('LogIn')
    //             // if (intervalRef.current) {
    //             BackgroundTimer.clearInterval(intervalRef.current);
    //             intervalRef.current = null;
    //             // }
    //             BackgroundTimer.stop();
    //         } else if (nextAppState === 'background') {
    //             BackgroundTimer.runBackgroundTimer(() => {
    //                 console.log('Background timer task executed.');
    //                 // logDetailsAPI('LogOut');
    //             }, 250000);
    //         } else {
    //             console.log('app is killed')
    //         }
    //     });
    //     return () => {
    //         appStateListener?.remove();
    //         if (intervalRef.current) {
    //             BackgroundTimer.clearInterval(intervalRef.current);
    //             // logDetailsAPI('LogOut');
    //         }
    //         BackgroundTimer.stop();
    //     };
    // }, []);

    const [appState, setAppState] = useState(AppState.currentState);
    const appStateRef = useRef(AppState.currentState);

    // useEffect(() => {
    //     const handleAppStateChange = async nextAppState => {
    //         if (
    //             appStateRef.current.match(/active|foreground/) &&
    //             nextAppState === "background"
    //         ) {
    //             await removeData('isShownAlert');
    //             logDetailsAPI('LogIn')
    //             console.log("App has moved to the background.");
    //             // Handle background state (e.g., save data or log events)
    //         }

    //         else if (nextAppState === "active") {
    //             console.log("App has returned to the foreground.");
    //             // Handle active state (e.g., refresh data or check updates)
    //         }
    //         else {
    //             logDetailsAPI('LogOut');
    //             console.log('App is killing')
    //         }
    //         appStateRef.current = nextAppState;
    //         setAppState(nextAppState);
    //     };

    //     // Subscribe to AppState changes
    //     const subscription = AppState.addEventListener("change", handleAppStateChange);

    //     return () => {
    //         subscription.remove(); // Cleanup on unmount
    //     };
    // }, []);
    useEffect(() => {
        const showSubscription = Keyboard.addListener(
            Platform.OS === "ios" ? "keyboardWillShow" : "keyboardDidShow",
            () => setKeyboardVisible(true)
        );
        const hideSubscription = Keyboard.addListener(
            Platform.OS === "ios" ? "keyboardWillHide" : "keyboardDidHide",
            () => setKeyboardVisible(false)
        );

        return () => {
            showSubscription.remove();
            hideSubscription.remove();
        };
    }, []);
    useEffect(() => {
        fetchCategoryAPI();
        fetchUserDetails();
        if (route?.params?.index) {
            handlePageChange(route?.params?.index)
        }
    }, [])

    const handleInputChange = (field, value) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
    };

    const checkDateWithinRange = async (backendDateString) => {
        const backendDate = new Date(backendDateString);

        const currentDate = new Date();
        currentDate.setHours(0, 0, 0, 0);

        const futureDate = new Date();
        futureDate.setDate(currentDate.getDate() + 5);
        futureDate.setHours(23, 59, 59, 999);
        const isSubscriptionShownOrNOT = await getData('isShownAlert');
        // console.log('async storage ', isSubscriptionShownOrNOT)
        if (isSubscriptionShownOrNOT !== true) {
            if (backendDate >= currentDate && backendDate <= futureDate) {
                //for single time showing the subscription end soon alert
                await setData(t, 'isShownAlert', true)
                handleInputChange('modalEnableorNotForSubscription', true);
                return;
            }
        }
        handleInputChange('modalEnableorNotForSubscription', false);
        return;
    };

    const fetchCategoryAPI = async () => {
        setLoading(true)
        try {
            const response = await getAxiosWithoutHeader(Api.baseUrl, Api.category)
            const data = response.data;
            if (data.success == true) {
                setFormData(preState => ({
                    ...preState, categoryList: data.responseData
                }))
                setLoading(false)
            } else {
                console.log('category api', data.message);
                setLoading(false)
            }
        } catch (error) {
            setLoading(false)
            handleApiError(error, t)
        } finally {
            setLoading(false)
        }
    }
    const fetchUserDetails = async () => {
        setLoading(true)
        const headers = {
            'authorizedToken': await getData('authorizedToken')
        }
        try {
            const response = await postAxiosWithoutHeader(Api.baseUrl, Api.userDetails, headers);
            const data = response.data;
            if (data.success == true) {
                console.log(data.responseData);
                console.log('userDetails', await JSON.stringify(data.responseData));
                await setData(t, 'LoginResponse', data.responseData);
                await setData(t, 'languageKey', data?.responseData?.languagePreference)
                await i18next.changeLanguage(data?.responseData?.languagePreference)
                await checkDateWithinRange(data?.responseData?.subscriptionEndDt);
                setLoading(false)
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


    const logDetailsAPI = async (type) => {
        try {
            const param = {
                userId: {
                    userId: await getData('userId'),
                },
                status: type
            }
            const response = await postAxiosWithoutHeader(Api.baseUrl, Api.logDetails, param);
            const data = response.responseData;
            if (data.success == true) {
                console.log(data.message);
            } else {
                console.log(data.message);
                showToast(t, data.message, 'navToast');
            }
        } catch (error) {
            console.log('catch error', Api.baseUrl, Api.userAuthentication, params)
            setLoading(false)
            if (String(error).includes('500') || String(error).includes('405')) {
                showToast(t, 'serverNotReachable', 'navToast');
                showToast(t, 'pleaseContactAdmin', 'navToast');
            }
            else if (String(error).includes('Network Error')) {
                showToast(t, 'pleaseCheckYourInternetConnection', 'navToast');
            }
            else if (String(error).includes('404')) {
                showToast(t, 'pleaseContactAdmin', 'navToast');
            }
        } finally {
            setLoading(false)
        }
    }

    const handlePageChange = (value) => {
        console.log('index value', value)
        setPage(value);
        pageRef.current.setPageWithoutAnimation(value);
    };

    return (
        <>
            <Provider>
                {/* <StatusBar backgroundColor={'#281268'} /> */}
                <PaperProvider>
                    <View
                        style={{
                            backgroundColor: 'transparent',
                            height: dimensions.window.height,
                            width: dimensions.window.width,
                            display: formData.categoryList ? 'flex' : 'none'
                        }}
                    >
                        <KeyboardAvoidingView
                            style={{ flex: 1 }}
                            behavior={Platform.OS === "ios" ? "padding" : undefined}
                            keyboardVerticalOffset={0}
                        >
                            <View style={{
                                flex: 1, backgroundColor: 'transparent',
                                marginBottom: dimensions.window.height > 850 ? '13%' : '0%'
                            }}>
                                <PagerView
                                    style={{
                                        flex: 1, backgroundColor: 'transparent'
                                    }}
                                    ref={pageRef}
                                    initialPage={value}
                                    scrollEnabled={false}
                                    onPageSelected={(e) => setPage(e.nativeEvent.position)}
                                >
                                    <HomeScreen key={0} param={formData.categoryList} />
                                    <FavoriteScreen key={1} />
                                    <MoreScreen key={2} />
                                    <DiscoverScreen key={3} key1={formData.categoryList} param={formData.categoryList} />
                                    <SubscriptionScreen key={4} />
                                </PagerView>

                                <View style={{
                                    display: !isKeyboardVisible ? 'flex' : 'none',
                                    flexDirection: "row",
                                    justifyContent: "space-around",
                                    alignItems: "center",
                                    paddingVertical: 10,
                                    // opacity: 1,
                                    backgroundColor: 'rgba(0,0,0,0)'
                                }}>
                                    <FAB
                                        accessibilityLabel="Home"
                                        style={{
                                            backgroundColor: value === 0 ? 'gray' : sharedTheme.white,
                                        }}
                                        animated={true}
                                        mode="flat"
                                        rippleColor={sharedTheme.gold}
                                        onPress={() => handlePageChange(0)}
                                        icon={() => (
                                            <Image
                                                source={require('../../../Images/homepage.png')}
                                                style={{
                                                    width: 24,
                                                    height: 24, tintColor: '#4CAF50',
                                                }} />
                                        )}
                                    >

                                    </FAB>
                                    <FAB
                                        accessibilityLabel="Explore"
                                        // visible={open}
                                        rippleColor={sharedTheme.gold}

                                        animated={true}
                                        style={{
                                            backgroundColor: 'white',
                                        }}
                                        mode="flat"
                                        onPress={() => handlePageChange(3)}
                                        icon={() => (
                                            <Image
                                                source={require('../../../Images/compass.png')}
                                                style={{
                                                    width: 24,
                                                    height: 24, tintColor: '#2196F3',
                                                }}
                                            />
                                        )}
                                        onLongPress={() => { console.log('compass') }}

                                    />
                                    <FAB
                                        accessibilityLabel="Favorite"
                                        // visible={open}
                                        animated={true}
                                        rippleColor={sharedTheme.gold}

                                        mode="flat"
                                        style={{
                                            backgroundColor: 'white',
                                        }} onPress={() => handlePageChange(1)}
                                        icon={() => (
                                            <Image
                                                source={require('../../../Images/heart.png')}
                                                style={{
                                                    width: 24,
                                                    height: 24, tintColor: '#F44336',
                                                }} />
                                        )}
                                    />
                                    <FAB
                                        accessibilityLabel="Subscription"
                                        // visible={open}
                                        animated={true}
                                        rippleColor={sharedTheme.gold}

                                        mode="flat"
                                        style={{
                                            backgroundColor: 'white',
                                        }} onPress={() => handlePageChange(4)}
                                        icon={() => (
                                            <Image
                                                source={require('../../../Images/subscription.png')}
                                                style={{
                                                    width: 24,
                                                    height: 24, tintColor: '#9C27B0',
                                                }} />
                                        )}
                                    />
                                    <FAB
                                        accessibilityLabel="More"
                                        // visible={open}
                                        animated={true}
                                        rippleColor={sharedTheme.gold}

                                        mode="flat"
                                        style={{
                                            backgroundColor: 'white',
                                        }} onPress={() => handlePageChange(2)}
                                        icon={() => (
                                            <Image
                                                source={require('../../../Images/more.png')}
                                                style={{
                                                    width: 24,
                                                    height: 24, tintColor: '#FF9800',
                                                }} />
                                        )}
                                    />
                                </View>

                            </View>
                        </KeyboardAvoidingView>
                        <CustomAlert
                            videoData={require('../../../Utils/LottieAnimations/subscriptionEnd.json')}
                            visible={formData.modalEnableorNotForSubscription}
                            heading={null}
                            content={t('yourSubscriptionWillEndSoon')}
                            onYesPress={() => {
                                // navigation.navigate('RegistrationScreen');
                                handlePageChange(4)
                                handleInputChange('modalEnableorNotForSubscription', false)
                            }}
                            onNoPress={() => {
                                handleInputChange('modalEnableorNotForSubscription', false)
                            }}
                            cancel={t('skipForNow')}
                            register={t('subscribe')}
                        />
                    </View>
                    {loading === true && ProgressBar(loading, 'Loading')}
                </PaperProvider>
            </Provider>
        </>
    );
};

export default BottomNavigation;
