import React, { useState, useEffect, useRef, useCallback } from "react";
import { Dimensions, Image, useColorScheme, StatusBar, Keyboard, FlatList, ImageBackground } from "react-native";
import { Provider, Button, View } from "@ant-design/react-native";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import { useTranslation } from "react-i18next";
import { Text, Card } from "react-native-paper";
import { darkTheme, lightTheme, sharedTheme } from "../../../Theme/Themes";
import { getData } from "../../../Utils/Storage";
import { Api, postAxiosWithoutHeader } from "../../../Networks/API";
import { showToast } from "../../../Utils/ToastMessage";
import ProgressBar from "../../../Utils/ProgressBar";
import ShimmerPlaceholder from "react-native-shimmer-placeholder";
import LinearGradient from "react-native-linear-gradient";
import CustomText from "../../../Utils/CustomText";
import { handleApiError } from "../../../Utils/HandleAPIErrors";
const FavoriteScreen = () => {
    const navigation = useNavigation();
    const { t } = useTranslation();
    const windowDimensions = Dimensions.get("window");
    const [dimensions, setDimensions] = useState({ window: windowDimensions });
    const [formData, setFormData] = useState({
        'userId': 0, 'favoriteEpisodeList': {}
    });
    const [loading, setLoading] = useState(false);
    useFocusEffect(
        useCallback(() => {
            fetchFavoriteEpisodeAPI();
        }, [])
    );

    const fetchFavoriteEpisodeAPI = async () => {
        try {
            setLoading(true);
            handleInputChange('userId', await getData('userId'));
            const userData = await getData('LoginResponse');
            const params = {
                'authorizedToken': await getData('authorizedToken')
            }
            const response = await postAxiosWithoutHeader(Api.baseUrl, Api.favoriteEpisode, params);
            const data = response.data;
            if (data.success == true) {
                // showToast(t, data.message, 'success');
                handleInputChange('favoriteEpisodeList', data.responseData)
                setLoading(false)
            } else {
                showToast(t, data.message, 'navToast');
                setLoading(false)
            }
            setLoading(false)
        } catch (error) {
            setLoading(false);
            handleApiError(error, t)
        } finally {
            setLoading(false)
        }
    }

    const handleInputChange = (key, value) => {
        setFormData((prev) => ({ ...prev, [key]: value }));
    };
    const renderItem = ({ item }) => {
        if (loading || item == '') {
            return (
                <Card style={{
                    width: Dimensions.get("window").width * 0.45,
                    height: Dimensions.get("window").width * 0.6,
                    borderRadius: 10, margin: 5
                }}>
                    <ShimmerPlaceholder
                        LinearGradient={LinearGradient}
                        duration={2000}
                        visible={false}
                        style={{
                            width: Dimensions.get("window").width * 0.45,
                            height: Dimensions.get("window").width * 0.6,
                            borderRadius: 10
                        }}
                    />
                </Card>
            );
        }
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
                <ShimmerPlaceholder
                    visible={!isLoading}
                    LinearGradient={LinearGradient}
                >
                    {!isLoading && (
                        <Image
                            source={{ uri: Api.baseUrl + 'EpisodeImages/' + item?.episodeTO?.thumbImageUrl }}
                            style={{
                                width: Dimensions.get("window").width * 0.45,
                                height: Dimensions.get("window").width * 0.6,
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
                        padding: 2, alignSelf: 'center',
                    }}
                    value={item?.episodeTO?.title}
                    visible={!isLoading}
                    LinearGradient={LinearGradient}
                    style={{ width: "80%", borderRadius: 4, alignSelf: 'center', }}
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
                            backgroundColor: 'rgba(0,0,0,0.4)',
                            height: dimensions.window.height,
                            width: dimensions.window.width,
                        }}
                    >
                        {/* <StatusBar backgroundColor=} /> */}
                        <Card style={{ elevation: 50, height: 150, width: 150, alignSelf: 'center', marginTop: '12%', borderRadius: 40, }}>
                            <Image source={require('../../../Images/favo.png')} style={{ height: 150, width: 150, alignSelf: 'center', borderRadius: 40, }} />
                        </Card>
                        <Text style={{ fontSize: 40, alignSelf: 'center', color: sharedTheme.white, fontFamily: 'Poppins-Bold', marginTop: '2%', fontWeight: 'bold' }}>
                            {t('favorite')}
                        </Text>
                        {/* <ScrollView style={{ display: formData?.favoriteEpisodeList ? 'flex' : 'none', marginTop: 25 }}>
                            <FlatList
                                data={formData.favoriteEpisodeList}
                                scrollEnabled={true}
                                keyExtractor={(item) => item.episodeId}
                                numColumns={2}
                                renderItem={renderItem}
                                style={{ width: windowDimensions.width, rowGap: 10, columnGap: 10 }}
                                contentContainerStyle={{ alignItems: 'center', paddingBottom: 100, backgroundColor: sharedTheme.deepOrange }}
                                columnWrapperStyle={{ justifyContent: 'space-evenly' }}
                            />
                        </ScrollView> */}
                        <FlatList
                            data={loading ? Array(6).fill({}) : formData?.favoriteEpisodeList}
                            keyExtractor={(item) => item?.episodeId?.toString()}
                            numColumns={2}
                            renderItem={renderItem}
                            style={{
                                width: windowDimensions.width,
                                marginTop: 25,
                                // rowGap:20,gap:20
                            }}
                            contentContainerStyle={{
                                alignItems: 'center',
                                paddingBottom: 200,
                            }}
                            columnWrapperStyle={{
                                justifyContent: 'space-evenly',
                            }}
                            scrollEnabled={true}
                        />
                    </View>
                </ImageBackground>
            </Provider>
        </>
    );
};
export default FavoriteScreen;
