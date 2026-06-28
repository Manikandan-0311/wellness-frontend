import { Carousel, Flex, Provider } from '@ant-design/react-native';
import React, { useState, useRef, useEffect, useCallback } from 'react';
import { View, StyleSheet, Text, Image, Dimensions, useColorScheme, TouchableOpacity, ImageBackground, FlatList, useWindowDimensions, Platform, Alert, Linking } from 'react-native';
import { lightTheme, darkTheme, sharedTheme } from '../../../Theme/Themes';
import PopularChoices from './PopularChoices';
import { ScrollView } from 'react-native';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import Animated from 'react-native-reanimated';
import { ActivityIndicator, Card, FAB } from 'react-native-paper';
import playicon from "../../../Images/PlayIcon.png";
import { getData, setData } from '../../../Utils/Storage';
import LinearGradient from "react-native-linear-gradient";
import { Api, getAxiosWithHeader, getAxiosWithoutHeader, postAxiosWithHeader } from '../../../Networks/API';
import ShimmerPlaceholder from "react-native-shimmer-placeholder";
import CustomText from '../../../Utils/CustomText';
import { log } from '../../../Utils/Log';
import { showToast } from '../../../Utils/ToastMessage';
import Geolocation from '@react-native-community/geolocation';
import Geocoder from 'react-native-geocoder-reborn';
import { check, request, RESULTS, PERMISSIONS } from 'react-native-permissions';
import { t } from 'i18next';
import { handleApiError } from '../../../Utils/HandleAPIErrors';

const HomeScreen = ({ param }) => {
    const { height, width } = useWindowDimensions();
    const windowDimensions = Dimensions.get("window");
    const [dimensions, setDimensions] = useState({ window: windowDimensions });
    const theme1 = useColorScheme();
    const isDarkTheme = theme1 === "dark";
    const cardWidth = dimensions.window.width * 0.4;
    const navigation = useNavigation();
    const [formData, setFormData] = useState({
        categoryList: param || {}, 'fromLanguage': 'en-GB', 'toLanguage': 'en-GB', 'recommendedEpisodeList': [], 'userName': '' || 'Somaskandhan',
        'recentlyUsed': {}, 'location': '' || 'coimbatore', 'popularChoicesList': [], 'displayPopularchoice': false
    })
    const [loading, setLoading] = useState(true);
    const dayMap = {
        0: "Sunday",
        1: "Monday",
        2: "Tuesday",
        3: "Wednesday",
        4: "Thursday",
        5: "Friday",
        6: "Saturday"
    };
    // const dayMap = {
    //     0: t('sunday'),
    //     1: t('monday'),
    //     2: t('tuesday'),
    //     3: t('wednesday'),
    //     4: t('thursday'),
    //     5: t('friday'),
    //     6: t('saturday')
    // };
    const [isOpen, setIsOpen] = useState(false);
    const today = new Date();
    const dayNumber = today.getDay();
    const dayName = dayMap[dayNumber];
    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
    // const days = [t('monday'), t('tuesday'), t('wednesday'), t('thursday'), t('friday'), t('saturday'), t('sunday')];


    useEffect(() => {
        fetchLanguage();
    }, [param]);
    useFocusEffect(
        useCallback(() => {
            // requestLocationPermission();
            fetchRecommendedEpisodeListAPI();
            fetchRecentlyUsedAPI();
            fetchPopularChoiceAPI();
        }, [formData.location])
    );
    const checkIfLocationEnabled = () => {
        return new Promise((resolve) => {
            Geolocation.getCurrentPosition(
                (position) => {
                    console.log("Location is ON", position);
                    resolve(true);
                },
                (error) => {
                    if (error.code === 1) {
                        console.log("Permission denied");

                    } else if (error.code === 2) {
                        console.log("Location is OFF");

                    } else {
                        console.log("Error getting location", error);
                    }
                    resolve(false);
                },
                { enableHighAccuracy: false, timeout: 5000, maximumAge: 1000 }
            );
        });
    };
    const requestLocationPermission = async () => {
        const permissionStatus = await checkLocationPermission();
        if (permissionStatus === RESULTS.GRANTED) {
            const isLocationEnabled = await checkIfLocationEnabled();
            if (!isLocationEnabled) {
                console.log("Location services are OFF, prompt user to enable it!");
                Alert.alert(
                    'Location Not Enabled!',
                    'Please enable the location',
                    [
                        {
                            text: 'PROCEED', onPress: async () => {
                                if (Platform.OS === 'android') {
                                    console.log('android')
                                    Linking.sendIntent('android.settings.LOCATION_SOURCE_SETTINGS');

                                    // AndroidOpenSettings.locationSourceSettings();
                                } else if (Platform.OS === 'ios') {
                                    Linking.openURL('app-settings:');
                                }
                            }
                        },
                    ],
                    { cancelable: false, style: { marginTop: -150 } }
                );
            }
        } else {
            const result = await requestLocationAccessPermission();
            if (result === RESULTS.GRANTED) {
            } else if (result === RESULTS.BLOCKED) {
                console.log('Location Permission denied. Please enable it from settings.');
                Alert.alert(
                    'Location Not Enabled!',
                    'Please enable the location',
                    [
                        // { text: 'No', style: 'cancel', backgroundColor: 'red' },
                        {
                            text: 'PROCEED', onPress: async () => {
                                if (Platform.OS === 'android') {
                                    AndroidOpenSettings.locationSourceSettings();
                                } else if (Platform.OS === 'ios') {
                                    Linking.openURL('app-settings:');
                                }
                            }
                        },
                    ],
                    { cancelable: false, style: { marginTop: -150 } }
                );
                return RESULTS.BLOCKED;
            } else {
            }
        }
    };

    const checkLocationPermission = async () => {
        return check(
            Platform.select({
                ios: PERMISSIONS.IOS.LOCATION_WHEN_IN_USE,
                android: PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION,
            })
        );
    };

    const requestLocationAccessPermission = async () => {
        return request(
            Platform.select({
                ios: PERMISSIONS.IOS.LOCATION_WHEN_IN_USE,
                android: PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION,
            })
        );
    };

    const fetchGeoLocationAPI = () => {
        Geolocation.getCurrentPosition(
            async position => {
                try {

                    const { latitude, longitude } = position.coords;
                    const results = await Geocoder.geocodePosition({
                        lat: latitude,
                        lng: longitude,
                    });
                    if (results && results.length > 0) {
                        const address = results[0].locality.toLowerCase();

                        console.log(address, 'city');
                        handleInputChange('location', address);
                        await setData(t, 'location', address)
                    } else {
                        console.log('No address found.');
                    }
                } catch (error) {
                    console.error('Geocoding error:', error);
                    if (error.code === 2) {
                        console.log('Location is disabled');

                    } else {
                        console.log('Error:', error);
                    }
                }
            },
            error => {
                console.error('Geolocation error:', error);
            },
            { enableHighAccuracy: false, timeout: 15000, maximumAge: 10000 }
        );
    };
    const fetchRecentlyUsedAPI = async () => {
        setLoading(true)
        {
            console.log('fcm token',await getData('fcmToken'))

            const headers = {
                'authorizedToken': await getData('authorizedToken')
            }
            try {
                const response = await postAxiosWithHeader(Api.baseUrl, Api.recentlyUsedEpisodes, '', headers);
                const data = response.data;
                if (data.success == true) {
                    handleInputChange('recentlyUsed', data.responseData)
                } else {
                    console.log(data.message, 'navToast')
                }
            } catch (error) {
                setLoading(false);
                handleApiError(error, t)
            }
        }

    }
    const fetchPopularChoiceAPI = async () => {
        setLoading(true)
        {
            const params = {
                location: formData.location
            }
            const headers = {
                'authorizedToken': await getData('authorizedToken')
            }
            try {
                const response = await postAxiosWithHeader(Api.baseUrl, Api.mostPlayedEpisode, params, headers);
                const data = response.data;
                if (data.success == true) {
                    handleInputChange('popularChoicesList', data.responseData);
                    // handleInputChange('displayPopularchoice', true)
                } else {
                    showToast(t, data.message, 'navToast');
                    console.log(data.message, 'popular choice api')
                }
            } catch (error) {
                setLoading(false);
                handleApiError(error, t)
            }
        }
    }
    const fetchLanguage = async () => {
        if (param) {
            setLoading(true);
            handleInputChange('categoryList', param)
            const login = await getData('LoginResponse');
            handleInputChange('userName', login.userName);
        }
    }
    const fetchRecommendedEpisodeListAPI = async () => {
        setLoading(true)
        try {
            const response = await getAxiosWithoutHeader(Api.baseUrl, Api.recommendedEpisodes);
            const data = response.data;
            if (data.success == true) {
                log(data.message, 'recommended episodelist');
                handleInputChange('recommendedEpisodeList', data.responseData);
                setTimeout(() => {
                    setLoading(false)
                }, 2000);
            } else {
                showToast(t, data.message, 'navToast')
                setTimeout(() => {
                    setLoading(false)
                }, 2000);
            }
            setTimeout(() => {
                setLoading(false)
            }, 2000);
        } catch (error) {
            setLoading(false);
            handleApiError(error, t)
        }
    }
    const handleInputChange = (field, value) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
    };

    const renderItem = ({ item, index }) => (
        <View style={{
            padding: 2
        }}>
            <ShimmerPlaceholder
                style={{
                    width: cardWidth,
                    borderRadius: 10,
                    height: height * 0.2
                }}
                visible={!loading}
                LinearGradient={LinearGradient}
                key={`shimmer_${index}`}
            >
                {!loading && (
                    <Card
                        style={{
                            width: cardWidth,
                            borderRadius: 10,
                            overflow: "hidden",
                            backgroundColor: "#fff",
                        }}
                        onPress={() => {
                            navigation.navigate('DetailsScreen', { episodeDTO: item.episodeTO });
                        }}
                    >
                        <Image
                            source={{ uri: Api.baseUrl + 'EpisodeImages/' + item?.episodeTO?.thumbImageUrl }}
                            style={{
                                width: cardWidth,
                                height: height * 0.2,
                                resizeMode: height > 900 ? 'cover' : 'stretch',
                            }}
                        />
                        <Image
                            source={playicon}
                            style={{
                                height: 10,
                                width: 10,
                                backgroundColor: "black",
                                tintColor: "white",
                                position: "absolute",
                                margin: 8,
                                padding: 10,
                                bottom: 0,
                                borderRadius: 50,
                            }}
                        />
                    </Card>
                )}
            </ShimmerPlaceholder>
        </View>
    );

    const renderItem1 = ({ item }) => {
        return (
            <View style={{ width: width * 0.75, display: days.includes(item.categoryName) ? 'none' : 'flex' }}>
                <ShimmerPlaceholder
                    duration={2000}
                    visible={!loading}
                    style={{
                        height: height * 0.35,
                        width: width * 0.72,
                        borderRadius: 20,
                        margin: 5
                    }}
                    LinearGradient={LinearGradient}
                >
                    {!loading && (
                        <Card
                            style={{
                                backgroundColor: isDarkTheme ? darkTheme.statusBar : lightTheme.statusBar,
                                height: height * 0.35
                            }}
                            onPress={() => navigation.navigate('SubCategoryDetails', {
                                categoryId: item.categoryId,
                                categoryName: item.categoryName
                            })}
                        >
                            <Image
                                source={{ uri: Api.baseUrl + 'CategoryImages/' + item.imageUrl }}
                                style={{
                                    height: '100%',
                                    width: '100%',
                                    borderRadius: 10
                                }}
                                resizeMode='stretch'
                            />
                        </Card>
                    )}
                </ShimmerPlaceholder>
                <CustomText
                    style={{
                        height: 30,
                        marginLeft: 15,
                        borderRadius: 10,
                        marginBottom: 2
                    }}
                    textStyle={{
                        fontSize: 17,
                        color: sharedTheme.white,
                        fontFamily: 'Poppins-Bold',
                    }}
                    value={item.categoryName}
                    visible={!loading}
                />

                <CustomText
                    style={{
                        marginLeft: 15,
                        height: 60,
                        width: '95%',
                        borderRadius: 10,
                    }}
                    textStyle={{
                        fontSize: 13,
                        color: sharedTheme.white,
                        fontFamily: 'Poppins-Italic',
                    }}
                    value={item.description}
                    visible={!loading}
                />
            </View>
        );
    };

    const actions = Array.isArray(formData?.categoryList)
        ? formData.categoryList
            .filter((item) => item.categoryName === dayName)
            .map((item, index) => ({
                icon: () => (
                    <Image
                        source={{ uri: `${Api.baseUrl}CategoryImages/${item.imageUrl}` }}
                        style={{
                            width: 50,
                            height: 50,
                        }}
                    />
                ),
                label: item.categoryName,
                color: isDarkTheme ? darkTheme.primary : lightTheme.primary,
                labelTextColor: isDarkTheme ? darkTheme.text : lightTheme.text,
                style: {
                    backgroundColor: sharedTheme.white,
                    height: 80, width: 80

                },
                containerStyle: {
                    backgroundColor: sharedTheme.white,
                    borderRadius: 12,
                    // padding: 8,
                },
                labelStyle: {
                    fontSize: 16, // Customize label font size
                    fontFamily: 'Poppins-Bold',
                    color: 'green'
                },
                wrapperStyle: {
                    margin: 5,
                    height: 50, width: 50
                },
                onPress: () =>
                    navigation.navigate('SubCategoryDetails', {
                        categoryId: item.categoryId,
                        categoryName: item.categoryName,
                    }),
                rippleColor: isDarkTheme ? darkTheme.ripple : lightTheme.ripple, // Customize ripple color
            }))
        : [];
    return (
        <>
            <Provider>
                <ImageBackground style={{
                    height: dimensions.window.height,
                    width: dimensions.window.width,
                }}
                    resizeMode='cover'
                    source={require('../../../Images/homeBG.png')}
                >
                    <View
                        style={{
                            height: dimensions.window.height,
                            width: dimensions.window.width,
                            backgroundColor: 'rgba(0,0,0,0.25)'
                        }}
                    >
                        <View style={{
                            flexDirection: 'row',
                            margin: 10,
                            gap: 5,
                            justifyContent: 'space-between',
                            backgroundColor: 'transparent'
                        }}>
                            <View style={{ width: '80%' }}>
                                <CustomText LinearGradient={LinearGradient} style={{ borderRadius: 10, height: 25, margin: 2 }} visible={!loading}
                                    textStyle={{
                                        fontSize: 16,
                                        color: sharedTheme.white,
                                        fontFamily: 'Poppins-Bold',
                                        fontWeight: '900',
                                    }}
                                    value={t('hello')}
                                />
                                <CustomText LinearGradient={LinearGradient} style={{ borderRadius: 10, width: '100%', height: 50 }} visible={!loading}
                                    textStyle={{
                                        color: sharedTheme.white,
                                        fontFamily: 'Poppins-Italic',
                                        fontWeight: '500'

                                    }}
                                    // value={ t('welcomeTOBeam') formData.userName t('howCanWeBrightenYourDay')}
                                    value={`${t('welcomeTOBeam')} ${formData.userName} ${t('howCanWeBrightenYourDay')}`}

                                />
                                {/* <ShimmerPlaceHolder LinearGradient={LinearGradient} style={{ borderRadius: 10, margin: 5, width: '70%', height: 20 }} visible={!loading}>
                                    <Text style={{
                                        color: sharedTheme.white,
                                        fontFamily: 'Poppins-Italic'
                                    }}>
                                        Welcome to Beam, {formData.userName}! How can we brighten your day?
                                    </Text>
                                </ShimmerPlaceHolder> */}
                            </View>

                            <TouchableOpacity style={{
                                backgroundColor: 'transparent',
                                flexDirection: 'row',
                                alignItems: 'center',
                                gap: 8,
                                padding: 10,
                                borderRadius: 12,
                            }}
                                onPress={() => {
                                    navigation.navigate('Profile')
                                }}>
                                <ShimmerPlaceholder LinearGradient={LinearGradient} visible={!loading}
                                    style={{

                                        width: 50,
                                        height: 50,
                                        borderRadius: 10
                                    }}  >
                                    <Image source={require('../../../Images/userProfile.png')} style={{
                                        width: 50,
                                        height: 50,
                                        tintColor: 'orange'
                                    }} />
                                </ShimmerPlaceholder>
                            </TouchableOpacity>
                        </View>

                        <ScrollView contentContainerStyle={{ paddingBottom: 200 }}>
                            <View style={{ borderRadius: 50 }}>
                                <ShimmerPlaceholder LinearGradient={LinearGradient} visible={formData.recommendedEpisodeList == '' ? false : true}
                                    shimmerColors={['#E0E0E0', '#F5F5F5', '#E0E0E0']}
                                    style={{
                                        width: '100%',
                                        height: height * 0.35,
                                        borderRadius: 30,
                                        backgroundColor: 'gray'
                                    }}
                                >
                                    <Carousel
                                        style={{
                                            width: '100%',
                                            height: height * 0.35,
                                            borderRadius: 30
                                        }}
                                        autoplay
                                        infinite
                                        scrollAnimationDuration={1000}
                                        autoplayInterval={2000}

                                    >
                                        {formData.recommendedEpisodeList.map((item, index) => (
                                            <TouchableOpacity
                                                key={index}
                                                onPress={() => {
                                                    navigation.navigate('DetailsScreen', { episodeDTO: item });
                                                }}
                                                style={{ width: '100%', height: '100%', position: 'relative', borderRadius: 10 }}
                                            >

                                                {/* {item.streamType === 'Video' ? (
                                                <Video
                                                    source={{ uri: item.image }}
                                                    style={{
                                                        width: '100%',
                                                        height: 250,
                                                        backgroundColor: '#000',
                                                    }}
                                                    controls={false}
                                                    resizeMode="contain"
                                                    paused={true}
                                                />
                                            ) : ( */}
                                                <ImageBackground
                                                    style={{
                                                        width: '100%',
                                                        height: '100%',
                                                    }}
                                                    source={{ uri: Api.baseUrl + 'EpisodeImages/' + item.thumbImageUrl }}
                                                    resizeMode={'stretch'}
                                                />
                                                {/* )} */}

                                            </TouchableOpacity>
                                        ))}
                                    </Carousel>
                                </ShimmerPlaceholder>
                            </View>
                            <View style={{ marginTop: 15, display: formData.categoryList ? 'flex' : 'none' }}>
                                {/* <ShimmerPlaceHolder duration={2000} visible={!loading} style={{ height: 'auto', width: 'auto' }}> */}
                                <FlatList
                                    data={loading ? Array(6).fill({}) : formData.categoryList}
                                    horizontal
                                    showsHorizontalScrollIndicator={false}
                                    keyExtractor={(item, index) => item.categoryId?.toString() || index.toString()}
                                    renderItem={renderItem1}
                                />
                                {/* </ShimmerPlaceHolder> */}
                            </View>

                            <View style={{ padding: 5, display: formData.recentlyUsed == '' ? 'none' : 'flex' }}>
                                <View >
                                    <CustomText textStyle={{
                                        fontSize: 20,
                                        color: sharedTheme.white,
                                        fontWeight: "700",
                                        fontFamily: 'Poppins-Bold'
                                    }}
                                        visible={!loading}
                                        style={{ height: 40, borderRadius: 10, marginLeft: 15 }}
                                        value={t('recentlyUsed')}
                                    />

                                </View>
                                <Animated.FlatList
                                    data={loading ? Array(6).fill({}) : formData.recentlyUsed}
                                    renderItem={renderItem}
                                    keyExtractor={(item, index) => item.id?.toString() || index.toString()}
                                    horizontal
                                    scrollEnabled={true}
                                    pagingEnabled={false}
                                    contentContainerStyle={{
                                        paddingHorizontal: 0,
                                        gap: 15,
                                        paddingStart: 10,
                                        paddingEnd: 10
                                    }}
                                    showsHorizontalScrollIndicator={false}
                                // ListFooterComponent={
                                //     <>
                                //         <View style={{
                                //             width: cardWidth, marginHorizontal: 1,
                                //             padding: 5,

                                //         }}>
                                //             <Card style={{
                                //                 width: cardWidth, borderRadius: 10,
                                //                 overflow: "hidden",
                                //                 backgroundColor: "rgba(0,0,0,0.6)",
                                //                 alignSelf: 'center',
                                //                 justifyContent: 'space-evenly',
                                //                 alignItems: 'center',
                                //                 height: height * 0.2
                                //             }}
                                //                 onPress={() => {
                                //                     navigation.navigate('Details', { episodeDTO: formData.recommendedEpisodeList, categoryName: 'Recently Used' })
                                //                 }}
                                //             >
                                //                 <Image
                                //                     source={require('../../../Images/next.png')}
                                //                     style={{
                                //                         width: 70,
                                //                         height: 70,
                                //                         tintColor: isDarkTheme ? darkTheme.primary : lightTheme.primary,
                                //                         alignSelf: 'center'
                                //                     }}
                                //                 />
                                //                 <Text style={{ fontSize: 20, color: sharedTheme.white, fontFamily: 'Poppins-Bold', fontWeight: 900, marginTop: 10, textAlign: 'center', alignSelf: 'center' }}>See More..</Text>
                                //             </Card>
                                //         </View>
                                //     </>
                                // }
                                />
                            </View>
                            {/* <View style={{ padding: 5, }}>

                                <CustomText textStyle={{
                                    fontSize: 20,
                                    color: sharedTheme.white,
                                    fontWeight: "700",
                                    fontFamily: 'Poppins-Bold',
                                    paddingBottom: 10
                                }} style={{ height: 40, borderRadius: 10, margin: 5 }} value={`Today's Focus:`} visible={!loading} />
                                <View
                                    style={{
                                        flexDirection: 'row',
                                        justifyContent: 'space-evenly',
                                        paddingBottom: 15,
                                        alignItems: 'center',
                                    }}
                                >
                                    {Array.isArray(formData?.categoryList) && formData?.categoryList?.map((item, index) => (
                                        <TouchableOpacity
                                            key={`${item.episodeId} and ${index}`}
                                            onPress={() => navigation.navigate('Details', {
                                                categoryId: item.categoryId,
                                                categoryName: item.categoryName
                                            })}
                                            style={{ display: dayName == item.categoryName ? 'flex' : 'none' }}>
                                            <ShimmerPlaceholder visible={!loading} style={{ height: 80, width: 80, borderRadius: 20 }}>
                                                <Image
                                                    source={{ uri: Api.baseUrl + 'CategoryImages/' + item.imageUrl }}
                                                    style={{
                                                        width: 80,
                                                        height: 80,
                                                        borderRadius: 37.5,
                                                        borderColor: isDarkTheme ? darkTheme.primary : lightTheme.primary,
                                                        borderWidth: 3,
                                                        padding: 5,
                                                    }}
                                                />
                                            </ShimmerPlaceholder>
                                        </TouchableOpacity>
                                    ))}
                                    <TouchableOpacity
                                        onPress={() => {
                                            navigation.navigate('Details', { episodeDTO: formData.recommendedEpisodeList, categoryName: `Today's Focus` })
                                        }} >
                                        <ShimmerPlaceholder visible={!loading} style={{ height: 80, width: 80, borderRadius: 20 }}>
                                            <Image
                                                source={require('../../../Images/next.png')}
                                                style={{
                                                    width: 80,
                                                    height: 80,
                                                    borderRadius: 50,
                                                    borderWidth: 3,
                                                    justifyContent: 'center',
                                                    tintColor: isDarkTheme ? darkTheme.primary : lightTheme.primary,
                                                }}
                                            />
                                        </ShimmerPlaceholder>
                                    </TouchableOpacity>
                                </View>
                            </View> */}
                            <View style={{ display: formData.displayPopularchoice ? 'flex' : 'flex' }}>
                                <View style={{ padding: 10, }}>
                                    <CustomText textStyle={{
                                        fontSize: 20,
                                        color: sharedTheme.white,
                                        fontWeight: "700",
                                        fontFamily: 'Poppins-Bold'
                                    }} value={t('popularChoice')}
                                        style={{ height: 40, borderRadius: 10, marginLeft: 15 }} visible={!loading} />
                                </View>
                                <PopularChoices data={formData.popularChoicesList} loading={!loading} />
                            </View>
                        </ScrollView>
                    </View>
                </ImageBackground>
            </Provider >

            <View
                style={{
                    height: '10%', width: '100%'
                }}
            >
                <FAB.Group
                    visible={true}
                    open={isOpen}
                    onStateChange={({ open }) => setIsOpen(open)}
                    label={t('todaysFocus')}

                    actions={actions}
                    fabStyle={{
                        backgroundColor: sharedTheme.purple,
                        backfaceVisibility: 'visible'
                    }}
                    style={{
                        backgroundColor: 'transparent',
                    }}
                    onPress={() => console.log('Main FAB Pressed')}
                    backdropColor='transparent'
                />
            </View>
        </>
    );
};

export default HomeScreen;
