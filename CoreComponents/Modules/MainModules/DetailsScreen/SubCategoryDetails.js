import React, { useState, useEffect, useRef } from "react";
import { ScrollView, Dimensions, Image, useColorScheme, StatusBar, Keyboard, FlatList, TouchableOpacity, BackHandler, ImageBackground } from "react-native";
import { Provider, Button, View } from "@ant-design/react-native";
import { useNavigation } from "@react-navigation/native";
import { useTranslation } from "react-i18next";
import { Text, Card } from "react-native-paper";
import DeviceInfo from "react-native-device-info";
import { useTheme } from "../../../ContextProviders/ThemeContext";
import { darkTheme, lightTheme, sharedTheme } from "../../../Theme/Themes";
import { Api, postAxiosWithoutHeader } from "../../../Networks/API";
import { log } from "../../../Utils/Log";
import LinearGradient from "react-native-linear-gradient";
import ShimmerPlaceholder from "react-native-shimmer-placeholder";
import { showToast } from "../../../Utils/ToastMessage";
import { handleApiError } from "../../../Utils/HandleAPIErrors";

const SubCategoryDetails = ({ route }) => {
    const { theme } = useTheme();
    const navigation = useNavigation();
    const { t } = useTranslation();
    const windowDimensions = Dimensions.get("window");
    const [dimensions, setDimensions] = useState({ window: windowDimensions });
    const theme1 = useColorScheme();
    const isDarkTheme = theme1 === "dark";
    const buildNumber = DeviceInfo.getVersion();
    const [formData, setFormData] = useState({
        'password': '', 'confirmPassword': '', 'isButtonDisabled': true, 'isPasswordVisible': false, 'isConfirmPasswordVisible': false,
        'categoryId': route?.params?.categoryId || 0, 'subCategoryList': {} || route?.params?.episodeDTO, 'categoryName': route?.params?.categoryName || '',
    });
    const specialCategories = ["Recently Used", "Today's Focus"];
    const [loading, setLoading] = useState(true)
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

    useEffect(() => {
        if (formData.categoryId && !route?.params?.episodeDTO) {
            fetchSubCategoryAPI();
        } else {
            handleInputChange('subCategoryList', route?.params?.episodeDTO)
        }
    }, [route?.params?.episodeDTO, route?.params?.categoryName, route])


    const fetchSubCategoryAPI = async () => {
        setLoading(true)
        params = {
            categoryId: formData.categoryId
        }
        try {
            const response = await postAxiosWithoutHeader(Api.baseUrl, Api.subCategory, params);
            const data = response.data;
            if (data.success == true) {
                const subCategoryName = await response.data.responseData[0]?.subCategoryName;
                if (subCategoryName == 'nill') {
                    const categoryId = await response.data.responseData[0].categoryTO?.categoryId;
                    const subCategoryId = await response.data.responseData[0].subCategoryId;
                    console.log('cate', categoryId)
                    navigation.navigate('DetailsScreen', {
                        categoryId: categoryId, subCategoryId: subCategoryId, screen: true
                    })
                    setTimeout(() => {
                        setLoading(false)
                    }, 2000);
                } else {
                    handleInputChange('subCategoryList', data.responseData);
                    showToast(t, data.message, 'navToast');
                    setTimeout(() => {
                        setLoading(false)
                    }, 2000);
                }
            } else {
                log(data.message);
            }
            setTimeout(() => {
                setLoading(false)
            }, 2000);
        } catch (error) {
            setLoading(false);
            handleApiError(error, t);
        }
    }

    const handleInputChange = (field, value) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
    };
    const renderItem = ({ item }) => {
        if (loading) {
            return (
                <Card
                    style={{
                        width: Dimensions.get("window").width * 0.45,
                        margin: 10,
                        backgroundColor: '#23105C',
                        alignItems: 'center',
                        justifyContent: 'flex-start',
                        shadowColor: 'transparent',
                    }}
                >
                    <ShimmerPlaceholder
                        LinearGradient={LinearGradient}
                        visible={!loading}
                        style={{
                            width: Dimensions.get("window").width * 0.45,
                            height: 180,
                            borderRadius: 10,
                            alignSelf: 'center',
                        }}
                    />

                </Card>
            );
        }

        return (
            <Card
                style={{
                    width: Dimensions.get("window").width * 0.45,
                    margin: 10,
                    backgroundColor: '#23105C',
                    alignItems: 'center',
                    justifyContent: 'flex-start',
                    shadowColor: 'transparent',
                }}
                onPress={() => {
                    console.log('categoryId', item?.categoryTO?.categoryId)
                    navigation.navigate('DetailsScreen', { categoryId: item?.categoryTO?.categoryId, subCategoryId: item.subCategoryId, screen: null });
                }}
            >
                <Image
                    source={
                        !specialCategories.includes(formData.categoryName)
                            ? { uri: Api.baseUrl + 'SubCategoryImages/' + item.imageUrl }
                            : { uri: Api.baseUrl + 'EpisodeImages/' + item.thumbImageUrl }
                    }
                    style={{
                        width: Dimensions.get("window").width * 0.45,
                        height: 180,
                        borderRadius: 10,
                        alignSelf: 'center',
                    }}
                    alt="image"
                    resizeMode="cover"
                />
                <Text
                    style={{
                        fontSize: 16,
                        color: sharedTheme.white,
                        textAlign: 'center',
                        padding: 5,
                        fontFamily: 'Poppins-Italic',
                    }}
                >
                    {!route?.params?.episodeDTO ? item.subCategoryName : item.title}
                </Text>
            </Card>
        );
    };

    return (
        <>
            <Provider>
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
                        <View
                            style={{
                                backgroundColor: 'rgba(0,0,0,0.4)',
                            }}
                        >
                            <StatusBar backgroundColor={isDarkTheme ? darkTheme.statusBar : lightTheme.statusBar} />
                            <TouchableOpacity onPress={() => {
                                navigation.goBack();
                            }} style={{ position: 'absolute', top: 20, left: 20, zIndex: 1000 }}>
                                <Image source={require('../../../Images/previous.png')} style={{ height: 40, width: 40, tintColor: 'white', backgroundColor: lightTheme.primary, borderRadius: 20, borderWidth: 2, borderColor: lightTheme.primary }} />
                            </TouchableOpacity>
                            <Text style={{ fontSize: 40, alignSelf: 'center', color: sharedTheme.white, fontFamily: 'Poppins-Bold', marginTop: '10%', }}>
                                {formData.categoryName}
                            </Text>
                            <View style={{ height: windowDimensions.height, width: windowDimensions.width, marginTop: 25 }}>
                                <FlatList
                                    data={formData.subCategoryList}
                                    scrollEnabled={true}
                                    keyExtractor={(item) => item.subCategoryId}
                                    numColumns={2}
                                    renderItem={renderItem}
                                    style={{ height: windowDimensions.height, width: windowDimensions.width, }}
                                    contentContainerStyle={{ alignItems: 'center', marginBottom: 100 }}
                                />
                            </View>
                        </View>
                    </LinearGradient>
                </ImageBackground>
            </Provider>
        </>
    );
};

export default SubCategoryDetails;
