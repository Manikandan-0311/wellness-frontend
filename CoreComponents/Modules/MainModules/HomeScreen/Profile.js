import React, { useState, useEffect, useRef } from "react";
import { Dimensions, Image, useColorScheme, TouchableOpacity, BackHandler, View, ImageBackground, Modal } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { useTranslation } from "react-i18next";
import { Card, Text, Button } from "react-native-paper";
import { useTheme } from "../../../ContextProviders/ThemeContext";
import { darkTheme, sharedTheme } from "../../../Theme/Themes";
import { CameraPermission, StoragePermission } from "../../../Utils/Permission";
import { openCamera, openGallery } from "../../../Utils/ImagePicker";
import { Api, postAxiosWithHeader, postAxiosWithoutHeader } from "../../../Networks/API";
import axios from "axios";
import { getData } from "../../../Utils/Storage";
import ProgressBar from '../../../Utils/ProgressBar'
import { Provider } from "react-native-paper";
import { showToast } from "../../../Utils/ToastMessage";
import { FlatList } from "react-native-gesture-handler";
import CustomText from "../../../Utils/CustomText";
import LinearGradient from "react-native-linear-gradient";
import ShimmerPlaceholder from "react-native-shimmer-placeholder";
import { ScrollView } from "react-native-virtualized-view";
const Profile = () => {
    const { theme } = useTheme();
    const navigation = useNavigation();
    const { t } = useTranslation();
    const windowDimensions = Dimensions.get("window");
    const currentDate = new Date();
    const [dimensions, setDimensions] = useState({ window: windowDimensions });
    const [formData, setFormData] = useState({
        'setAlertVisible': false, 'imageUri': '', 'userName': '', 'firstName': '', 'userData': {},
        'lastName': '', 'email': '', 'mobileNumber': '', 'profileImage': '', 'userId': null, 'age': null, 'createdDt': '', 'subscriptionPlan': '',
        'profileImageModalVisible': false, 'profileEnable': true, 'categoryVideo': true, 'range': 'Week', 'categoryAudio': false, 'categoryFavorite': false,
        'watchedEpisodeHistory': {}
    });
    const [loading, setLoading] = useState(false);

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

    const handleInputChange = (key, value) => {
        setFormData((prev) => ({ ...prev, [key]: value }));
    };

    useEffect(() => {
        fetchUserDetailsAPI();
        fetchUserWatchedEpisodeAPI();
    }, [formData.profileImage])

    async function fetchUserDetailsAPI() {
        setLoading(true)
        const userId = await getData('userId');
        handleInputChange('userId', userId);
        const params = {
            'authorizedToken': await getData('authorizedToken')
        }
        const response = await postAxiosWithoutHeader(Api.baseUrl, Api.userDetails, params);
        const data = response.data;
        if (data.success == true) {
            const data1 = data.responseData;
            handleInputChange('userData', data1)
            const datetime = data1.createdDtDisp;
            const dateOnly = datetime.split(' ')[0]
            setFormData(preState => ({
                ...preState, userName: data1.userName, lastName: data1.lastName, profileImage: data1.userProfileImage, email: data1.emailId,
                mobileNumber: data1.mobileNumber, age: data1.age, firstName: data1.firstName, createdDt: dateOnly, subscriptionPlan: data1.subscriptionPlan
            }))
            setLoading(false)
        } else {
            console.error(data.message);
            setLoading(false)
        }
    }

    const CustomAlert = ({ onClose, onCameraPress, onGalleryPress }) => {
        return (
            <Card style={{ height: 300, width: 300, alignItems: 'center', borderRadius: 150, padding: 50, justifyContent: 'space-evenly' }}>
                <Text
                    style={{
                        fontSize: 18,
                        fontWeight: 'bold',
                        color: darkTheme.red,
                        textAlign: 'center',
                        // marginTop:"5%"
                    }}
                >{t('chooseOption')}</Text>
                <View style={{ flexDirection: 'row', justifyContent: 'space-around', width: 180 }}>
                    <TouchableOpacity
                        style={{
                            padding: 10,
                            alignItems: 'center',
                        }}
                        onPress={onCameraPress}
                    >
                        <Image source={require('../../../Images/camera.png')} style={{ height: 50, width: 50 }} />
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={{
                            padding: 5,
                            alignItems: 'center',
                            marginVertical: 5,
                        }}
                        onPress={onGalleryPress}
                    >
                        <Image source={require('../../../Images/gallery.png')} style={{ height: 50, width: 50 }} />
                    </TouchableOpacity>
                </View> 
                <TouchableOpacity
                    style={{
                        padding: 5,
                        alignItems: 'center',
                    }}
                    onPress={onClose}
                >
                    <Image source={require('../../../Images/no.png')} style={{ height: 50, width: 50 }} />
                </TouchableOpacity>
            </Card>
        );
    };


    const handleCameraPress = async () => {
        const valid = await CameraPermission();
        if (valid == true) {
            const response = await openCamera();
            handleInputChange('setAlertVisible', false);
            if (response && response.assets) {
                handleInputChange('imageUri', response.assets[0]);
                uploadImageAPI(response.assets[0]);
            }
        }
    };

    const handleGalleryPress = async () => {
        // const valid = await StoragePermission();
        // console.log('gallery')
        // if (valid == true) {
        //     console.log('valid true')
            const response = await openGallery();
            console.log('response',response)
            handleInputChange('setAlertVisible', false)
            if (response && response.assets) {
                handleInputChange('imageUri', response.assets[0]);
                uploadImageAPI(response.assets[0]);
            }     
        // }
    }

    const uploadImageAPI = async (image) => {
        const userId = await getData('userId');
        if (formData.imageUri) {
            const data = new FormData();
            data.append('image', {
                uri: image.uri,
                type: 'image/jpeg',
                name: 'profile_image.png',
            });
            data.append('userId', userId);
            await axios.post(Api.baseUrl + Api.profileUpload, data, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                    'authorizedToken': await getData('authorizedToken')
                },
            }).then((r) => {
                fetchUserDetailsAPI();
            }).catch((error) => {
                setLoading(false);
                handleApiError(error, t)
            })
        }
        setLoading(false)
    }

    const ProfileData = ({ type, value }) => {
        return (
            <>
                <View style={{ margin: 10, flexDirection: 'row', width: '90%' }} >
                    <Text style={{ fontFamily: 'Poppins-Bold', color: sharedTheme.white, fontSize: 15 }}>
                        {type} :
                    </Text>
                    <Text style={{ fontWeight: '200', color: sharedTheme.white, fontSize: 13, fontFamily: 'Poppins-Italic' }}>   {value}</Text>
                </View>
            </>
        );
    }

    const fetchUserWatchedEpisodeAPI = (async () => {

        const headers = {
            'authorizedToken': await getData('authorizedToken')
        }
        try {
            const response = await postAxiosWithHeader(Api.baseUrl, Api.watchedEpisodeHistory, '', headers);
            const data = response.data;
            if (data.success == true) {
                handleInputChange('watchedEpisodeHistory', data.responseData)
            } else {
                log(data.message);
            }
        } catch (error) {
            setLoading(false);
            handleApiError(error, t)
        }
    });

    const renderItem = ({ item }) => {
        const currentDate = new Date();
        const itemDate = new Date(item.viewDtDisp);

        const isWithinRange = () => {
            if (formData.range == 'Week') {
                const weekAgo = new Date();
                weekAgo.setDate(currentDate.getDate() - 7);
                return itemDate >= weekAgo && itemDate <= currentDate;
            }

            if (formData.range == 'Month') {
                const monthAgo = new Date();
                monthAgo.setMonth(currentDate.getMonth() - 1);
                return itemDate >= monthAgo && itemDate <= currentDate;
            }

            return true;
        };

        const shouldDisplay =
            isWithinRange() &&
            ((formData.categoryVideo && item?.episodeTO?.streamType === 'Video') ||
                (formData.categoryAudio && item?.episodeTO?.streamType === 'Audio'));
        if (!shouldDisplay) return null;
        const isLoading = !item?.episodeTO?.thumbImageUrl || !item?.episodeTO?.title;

        return (
            <Card
                style={{
                    backgroundColor: '#020F20',
                    margin: 10,
                    marginHorizontal: 5,
                    borderRadius: 10,
                }}
                onPress={() => {
                    if (!isLoading) {
                        navigation.navigate('DetailsScreen', { episodeDTO: item?.episodeTO });
                    }
                }}
            >
                <ShimmerPlaceholder visible={!isLoading} LinearGradient={LinearGradient}>
                    {!isLoading && (
                        <Image
                            source={{
                                uri: Api.baseUrl + 'EpisodeImages/' + item?.episodeTO?.thumbImageUrl,
                            }}
                            style={{
                                width: Dimensions.get('window').width * 0.45,
                                height: Dimensions.get('window').width * 0.6,
                                borderRadius: 10,
                                alignSelf: 'center',
                            }}
                            resizeMode="cover"
                        />
                    )}
                </ShimmerPlaceholder>

                <CustomText
                    textStyle={{
                        color: sharedTheme.white,
                        textAlign: 'center',
                        fontFamily: 'Poppins-Italic',
                        alignItems: 'center',
                        padding: 2,
                        alignSelf: 'center',
                    }}
                    value={item?.episodeTO?.title}
                    visible={!isLoading}
                    LinearGradient={LinearGradient}
                    style={{ width: '80%', borderRadius: 4, alignSelf: 'center' }}
                />
            </Card>
        );
    };


    return (
        <>
            <Provider>
                <ImageBackground source={require('../../../Images/favoriteBackground.jpg')} style={{
                    height: dimensions.window.height,
                    width: dimensions.window.width,
                }} resizeMode='cover'>
                    <View
                        style={{
                            height: dimensions.window.height,
                            width: dimensions.window.width,
                        }}
                    >
                        <View >
                            <View style={{ height: dimensions.window.height / 3.5, width: dimensions.window.width, overflow: 'visible', position: 'relative' }}>
                                <TouchableOpacity onPress={() => {
                                    navigation.goBack();
                                }} style={{ position: 'absolute', top: 20, left: 20, }}>
                                    <Image source={require('../../../Images/previous.png')} style={{ height: 40, width: 40, tintColor: 'white', backgroundColor: 'black', borderRadius: 20 }} />
                                </TouchableOpacity>
                                <View style={{ height: '15%', width: '80%', alignSelf: 'center', backgroundColor: sharedTheme.black, top: '30%', flexDirection: 'row', alignItems: 'center', borderRadius: 50 }}>
                                    <TouchableOpacity onPress={() => { handleInputChange('profileEnable', true) }} style={{ backgroundColor: formData.profileEnable ? sharedTheme.white : 'transparent', width: '50%', height: '90%', borderRadius: 50 }}>
                                        <Text style={{ fontFamily: 'Poppins-Bold', fontSize: 20, alignSelf: 'center', verticalAlign: 'middle', height: '100%', color: !formData.profileEnable ? sharedTheme.white : sharedTheme.black }}>{t('profile')}</Text>
                                    </TouchableOpacity>
                                    <TouchableOpacity onPress={() => { handleInputChange('profileEnable', false) }} style={{ backgroundColor: !formData.profileEnable ? sharedTheme.white : 'transparent', width: '50%', borderRadius: 50, height: '90%' }}>
                                        <Text style={{ fontFamily: 'Poppins-Bold', fontSize: 20, textAlign: 'center', justifyContent: 'center', height: '100%', verticalAlign: 'middle', color: formData.profileEnable ? sharedTheme.white : sharedTheme.black }}>{t('activity')}</Text>
                                    </TouchableOpacity>
                                </View>
                                {formData.profileEnable ? (<>
                                    <Card
                                        style={{
                                            width: 160,
                                            height: 160,
                                            borderRadius: 100,
                                            shadowColor: "#000",
                                            shadowOffset: { width: 0, height: 2 },
                                            shadowOpacity: 0.3,
                                            shadowRadius: 4,
                                            backgroundColor: "#fff",
                                            overflow: "hidden",
                                            padding: 5,
                                            alignSelf: 'center',
                                            marginTop: dimensions.window.height / 5.5,
                                            zIndex: 1000,
                                            display: formData.profileEnable ? 'flex' : 'none',
                                        }}
                                        onPress={() => { handleInputChange('profileImageModalVisible', !formData.profileImageModalVisible) }}
                                    >
                                        <Image source={formData.profileImage ? { uri: Api.baseUrl + 'USER_DETAILS/' + formData.userId + '/' + formData.profileImage } : require('../../../Images/profileImage.png')} style={{ height: 150, width: 150, alignSelf: 'center', zIndex: 100 }} />
                                    </Card>
                                </>) : (<>
                                    <View style={{ width: '80%', flexDirection: 'row', backgroundColor: 'transparent', alignSelf: 'center', marginTop: '25%', justifyContent: 'space-evenly' }}>
                                        <Button style={{ backgroundColor: formData.categoryVideo ? sharedTheme.white : sharedTheme.black, borderRadius: 10, minWidth: '25%' }} onPress={() => { handleInputChange('categoryVideo', !formData.categoryVideo) }}>
                                            <Text style={{ fontSize: 15, color: !formData.categoryVideo ? sharedTheme.white : sharedTheme.black, textAlign: 'center', verticalAlign: 'middle', padding: 3 }}>{t('video')}</Text>
                                        </Button>
                                        <Button style={{ backgroundColor: formData.categoryAudio ? sharedTheme.white : sharedTheme.black, borderRadius: 10, minWidth: '25%' }} onPress={() => { handleInputChange('categoryAudio', !formData.categoryAudio) }}>
                                            <Text style={{ fontSize: 15, color: !formData.categoryAudio ? sharedTheme.white : sharedTheme.black, padding: 3 }}>{t('audio')}</Text>
                                        </Button>
                                    </View>
                                    <View style={{ width: '80%', flexDirection: 'row', backgroundColor: 'transparent', alignSelf: 'center', justifyContent: 'space-evenly', marginTop: '3%' }}>
                                        <Button style={{ backgroundColor: formData.range == 'Week' ? sharedTheme.white : sharedTheme.black, borderRadius: 10, minWidth: '25%' }} onPress={() => { handleInputChange('range', 'Week') }}>
                                            <Text style={{ fontSize: 15, color: formData.range !== 'Week' ? sharedTheme.white : sharedTheme.black, textAlign: 'center', verticalAlign: 'middle', padding: 3 }}>{t('week')}</Text>
                                        </Button>
                                        <Button style={{ backgroundColor: formData.range == 'Month' ? sharedTheme.white : sharedTheme.black, borderRadius: 10, minWidth: '25%' }} onPress={() => { handleInputChange('range', 'Month') }}>
                                            <Text style={{ fontSize: 15, color: formData.range !== 'Month' ? sharedTheme.white : sharedTheme.black, padding: 3 }}>{t('month')}</Text>
                                        </Button>
                                        <Button style={{ backgroundColor: formData.range == 'Total' ? sharedTheme.white : sharedTheme.black, borderRadius: 10, minWidth: '25%' }} onPress={() => { handleInputChange('range', 'Total') }}>
                                            <Text style={{ fontSize: 15, color: formData.range !== 'Total' ? sharedTheme.white : sharedTheme.black, padding: 3 }}>{t('total')}</Text>
                                        </Button>
                                    </View></>)
                                }
                            </View>
                            {formData.profileEnable ? (<>
                                <Card
                                    style={{
                                        width: '80%',
                                        borderRadius: 10,
                                        shadowOffset: { width: 0, height: 0 },
                                        backgroundColor: 'rgba(0,0,0,0.4)',
                                        padding: 25,
                                        alignSelf: 'center',
                                        zIndex: 5,
                                        display: formData.profileEnable ? 'flex' : 'none',
                                        marginTop: '5%'
                                    }}
                                >
                                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingTop: 18, paddingBottom: 18 }}>
                                        <TouchableOpacity onPress={() => { handleInputChange('setAlertVisible', true) }}>
                                            <Image source={require('../../../Images/imageEdit.png')} style={{ height: 40, width: 40 }} />
                                        </TouchableOpacity>
                                        <TouchableOpacity onPress={() => { navigation.navigate('RegistrationScreen', { userData: formData.userData }) }}>
                                            <Image source={require('../../../Images/edit.png')} style={{ height: 35, width: 35 }} />
                                        </TouchableOpacity>
                                    </View>
                                    <ProfileData type={t('userName')} value={formData.userName ? formData.userName : ''} />
                                    <ProfileData type={t('firstName')} value={formData.firstName ? formData.firstName : ''} />
                                    <ProfileData type={t('lastName')} value={formData.lastName ? formData.lastName : ''} />
                                    <ProfileData type={t('emailId')} value={formData.email ? formData.email : ''} />
                                    <ProfileData type={t('age')} value={formData.age ? formData.age : 0} />
                                    <ProfileData type={t('mobileNumber')} value={formData.mobileNumber ? formData.mobileNumber : ''} />
                                    <ProfileData type={t('joinDate')} value={formData.createdDt ? formData.createdDt : ''} />
                                    <ProfileData type={t('planStatus')} value={formData.subscriptionPlan ? formData.subscriptionPlan : ''} />
                                </Card>
                            </>) : (<>

                                {/* <ScrollView style={{ backgroundColor: 'red', alignSelf: 'center' }} contentContainerStyle={{ paddingBottom: 200 }}> */}
                                <FlatList
                                    data={formData?.watchedEpisodeHistory}
                                    keyExtractor={(item) => item?.episodeTO?.episodeId.toString()}
                                    numColumns={2}
                                    renderItem={renderItem}
                                    style={{
                                        width: windowDimensions.width,
                                        marginTop: 25,
                                    }}
                                    contentContainerStyle={{
                                        alignItems: 'center',
                                        paddingBottom: 450,
                                    }}
                                    columnWrapperStyle={{
                                        justifyContent: 'space-evenly',
                                    }}
                                    scrollEnabled={true}
                                />
                                {/* </ScrollView> */}
                            </>)}
                            <Modal
                                style={{
                                    flex: 1, justifyContent: 'center',
                                    alignItems: 'center',
                                    position: 'absolute',
                                    alignSelf: 'center',
                                    marginTop: 50
                                }}
                                transparent
                                animationType="fade"
                                visible={formData.setAlertVisible}
                                onRequestClose={() => handleInputChange('setAlertVisible', false)}
                            >
                                <View
                                    style={{
                                        backgroundColor: 'white',
                                        justifyContent: 'center',
                                        alignItems: 'center',
                                        position: 'absolute',
                                        alignSelf: 'center',
                                        borderRadius: 150,
                                        zIndex: 1000, marginTop: 320
                                    }}
                                >

                                    <CustomAlert
                                        onClose={() => handleInputChange('setAlertVisible', false)}
                                        onCameraPress={handleCameraPress}
                                        onGalleryPress={handleGalleryPress}
                                    />
                                </View>
                            </Modal>
                            <Modal
                                style={{
                                    height: '100%', width: '100%',
                                    justifyContent: 'center', marginTop: '50%',
                                    position: 'absolute', top: 50,
                                }}
                                visible={formData.profileImageModalVisible}
                                onDismiss={() => { handleInputChange('profileImageModalVisible', false) }}
                                onMagicTap={true}
                                onPress={() => { handleInputChange('profileImageModalVisible', false) }}
                                transparent
                            >
                                <TouchableOpacity
                                    style={{
                                        padding: 5,
                                        alignItems: 'center',
                                    }}
                                    onPress={() => { handleInputChange('profileImageModalVisible', false) }}
                                >
                                    <Image source={require('../../../Images/cancel.png')} style={{ height: 50, width: 50, marginTop: 320, left: '35%' }} />
                                </TouchableOpacity>
                                <Image source={formData.profileImage ? { uri: Api.baseUrl + 'USER_DETAILS/' + formData.userId + '/' + formData.profileImage } : require('../../../Images/profileImage.png')} style={{
                                    height: '40%', width: '80%', alignSelf: 'center', borderRadius: 500, justifyContent: 'center', zIndex: 1000,
                                }} />
                            </Modal>
                        </View>
                    </View>
                </ImageBackground>
                {loading === true && ProgressBar(loading, t('loading'))}

            </Provider >
        </>
    );
};

export default Profile;
