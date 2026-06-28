import { Image, StyleSheet, TouchableOpacity, View, TextInput, Keyboard, useColorScheme, useWindowDimensions, FlatList, KeyboardAvoidingView } from 'react-native';
import React, { useState, useEffect } from 'react';
import { darkTheme, lightTheme, sharedTheme } from '../../../Theme/Themes';
import { Button, Card } from 'react-native-paper';
import { Text } from 'react-native-gesture-handler';
import { Api, getAxiosWithoutHeader } from '../../../Networks/API';
import { handleApiError } from '../../../Utils/HandleAPIErrors';
import { t } from 'i18next';
import axios from 'axios';
import ProgressBar from "../../../Utils/ProgressBar.js"
import ShimmerPlaceholder from 'react-native-shimmer-placeholder';
import CustomText from '../../../Utils/CustomText';
import LinearGradient from 'react-native-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { ScrollView } from 'react-native-virtualized-view';
const RemainderSearchButton = ({ onValueChange, isActive }) => {
    const theme1 = useColorScheme();
    const isDarkTheme = theme1 === "dark";
    const { height, width } = useWindowDimensions();
    const [formData, setFormData] = useState({
        'searchText': '', 'filterEnable': false, 'searchType': '', 'searchedData': {}, 'selectedProgramme': ''
    })
    const [loading, setLoading] = useState(false);
    useEffect(() => {
        searchEpisodesAPI();
    }, [formData.searchText, formData.searchType])
    const handleInputChange = (field, value) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
    };
    const navigation = useNavigation();
    useEffect(() => {
        if (formData.selectedProgramme) {
            onValueChange?.(formData.selectedProgramme);
        }
        isActive(formData.searchText.length >= 1 ? true : false)
    }, [formData.selectedProgramme, formData.searchText]);


    const searchEpisodesAPI = async () => {
        setLoading(true)
        try {
            if (formData.searchText.length >= 3) {
                const response = await axios.get(Api.baseUrl + Api.searchEpisodes, {
                    params: {
                        type: formData.searchType,
                        query: formData.searchText,
                    },
                });
                const data = response.data;
                if (data.success == true) {
                    handleInputChange('searchedData', data.responseData);
                } else {
                    console.log(data.message);
                }
            }
            setLoading(false)
        } catch (error) {
            setLoading(false)
            console.log('error', error)
            handleApiError(error, t)
        } finally {
            console.log('Search API running successfully')
        }
    }
    useEffect(() => {
        const keyboardDidShowListener = Keyboard.addListener('keyboardDidShow', () =>
            console.log('Keyboard shown')
        );
        const keyboardDidHideListener = Keyboard.addListener('keyboardDidHide', () =>
            console.log('Keyboard hidden')
        );

        return () => {
            keyboardDidShowListener.remove();
            keyboardDidHideListener.remove();
        };
    }, []);


    const renderItem = ({ item }) => {
        const isLoading = !item?.thumbImageUrl || !item?.title;
        return (
            <Card
                style={{
                    backgroundColor: '#020F20',
                    margin: 5,
                    marginHorizontal: 5,
                    borderRadius: 10,
                }}
                onPress={() => {
                    setFormData(preState => ({
                        ...preState, selectedProgramme: item, searchText: '', filterEnable: false
                    }))
                }}
            >
                <ShimmerPlaceholder
                    visible={!isLoading}
                    LinearGradient={LinearGradient}
                >
                    {!isLoading && (
                        <Image
                            source={formData.searchType == 'SubCategory'
                                ? { uri: Api.baseUrl + 'SubCategoryImages/' + item?.subCategoryTO?.imageUrl }
                                : { uri: Api.baseUrl + 'EpisodeImages/' + item?.thumbImageUrl }}
                            style={{
                                width: width * 0.32,
                                height: width * 0.3,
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
                    value={item?.title}
                    visible={!isLoading}
                    LinearGradient={LinearGradient}
                    style={{ width: "80%", borderRadius: 4, alignSelf: 'center', }}
                />
            </Card>
        );
    };
    return (
        <>
            <View style={{
                backgroundColor: sharedTheme.white,
                borderRadius: 12,
                elevation: 70,
                width: '100%',
                borderWidth: 1.5,
                alignSelf: 'center', position: 'absolute'
            }}>
                <View style={{
                    backgroundColor: sharedTheme.white,
                    flexDirection: 'row',
                    alignItems: 'center',
                    paddingHorizontal: 10,
                    borderRadius: 12,
                    elevation: 70,
                    width: '100%',
                    gap: 10,
                    shadowColor: 'red',
                    borderColor: 'white',
                    borderWidth: 1.5
                }} >
                    <Image source={require('../../../Images/search.png')} style={{
                        width: 20,
                        height: 20,
                        tintColor: isDarkTheme ? darkTheme.primary : lightTheme.primary,
                    }} />
                    <TextInput
                        style={{
                            color: sharedTheme.black,
                            fontSize: 16,
                            backgroundColor: 'transparent',
                            flex: 1,
                            marginVertical: 10,
                            paddingVertical: 0,

                        }}
                        placeholder="Search Programme"
                        placeholderTextColor={darkTheme.black}
                        value={formData.searchText}
                        onChangeText={(text) => handleInputChange('searchText', text)}
                    />
                    {/* <TouchableOpacity style={{
                        justifyContent: 'center',
                        alignItems: 'center',
                    }} onPress={() => {
                        handleInputChange('filterEnable', !formData.filterEnable)
                        handleInputChange('searchType', '')
                    }}>
                        <Image source={require('../../../Images/filter.png')} style={{
                            width: 20,
                            height: 20,
                            tintColor: isDarkTheme ? darkTheme.primary : lightTheme.primary,
                        }} />
                    </TouchableOpacity> */}

                </View>
                <View style={{ width: '100%', display: formData.filterEnable == true ? 'flex' : 'none', marginTop: '2%', borderRadius: 20, }}>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-evenly', margin: 20 }}>
                        <Button style={{ backgroundColor: formData.searchType == 'SubCategory' ? sharedTheme.orange : sharedTheme.black, width: '65%', borderRadius: 10 }} onPress={() => { formData.searchType == 'SubCategory' ? handleInputChange('searchType', '') : handleInputChange('searchType', 'SubCategory') }}>
                            <Text style={{ fontSize: 13, color: formData.searchType !== 'SubCategory' ? sharedTheme.white : sharedTheme.black, fontWeight: 'bold' }}>{t('subCategory')}</Text>
                        </Button>
                        <Button style={{ backgroundColor: formData.searchType == 'Title' ? sharedTheme.orange : sharedTheme.black, width: '25%', borderRadius: 10 }} onPress={() => { formData.searchType == 'Title' ? handleInputChange('searchType', '') : handleInputChange('searchType', 'Title') }}>
                            <Text style={{ fontSize: 15, color: formData.searchType !== 'Title' ? sharedTheme.white : sharedTheme.black, fontWeight: 'bold' }}>{t('title')}</Text>
                        </Button>
                    </View>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-evenly', marginBottom: 20 }}>
                        <Button style={{ backgroundColor: formData.searchType == 'Narrator' ? sharedTheme.orange : sharedTheme.black, width: '45%', borderRadius: 10 }} onPress={() => { formData.searchType == 'Narrator' ? handleInputChange('searchType', '') : handleInputChange('searchType', 'Narrator') }}>
                            <Text style={{ fontSize: 15, color: formData.searchType !== 'Narrator' ? sharedTheme.white : sharedTheme.black, fontWeight: 'bold' }}>{t('narrator')}</Text>
                        </Button>
                        <Button style={{ backgroundColor: formData.searchType == 'Author' ? sharedTheme.orange : sharedTheme.black, width: '45%', borderRadius: 10 }} onPress={() => { formData.searchType == 'Author' ? handleInputChange('searchType', '') : handleInputChange('searchType', 'Author') }}>
                            <Text style={{ fontSize: 15, color: formData.searchType !== 'Author' ? sharedTheme.white : sharedTheme.black, fontWeight: 'bold' }}>{t('author')}</Text>
                        </Button>
                    </View>
                </View>
                <KeyboardAvoidingView>
                    <View style={{
                        height: '100%', width: '100%', backgroundColor: sharedTheme.white, display: formData.searchText.length >= 1 ? 'flex' : 'none', borderRadius: 20, paddingBottom: 20
                    }}>
                        <ScrollView contentContainerStyle={{ paddingBottom: 20 }}>
                            {/* <FlatList
                                data={formData?.searchedData}
                                keyExtractor={(item) => item?.episodeId?.toString()}
                                numColumns={2}
                                renderItem={renderItem}
                                style={{
                                    width: '50%',
                                }}
                                contentContainerStyle={{
                                    alignItems: 'center',
                                    paddingBottom: 200,
                                    alignSelf:'center'
                                }}
                                columnWrapperStyle={{
                                    // justifyContent: 'space-evenly',
                                }}
                                scrollEnabled={true}
                            /> */}
                            <FlatList
                                data={formData?.searchedData}
                                keyExtractor={(item) => item?.episodeId?.toString()}
                                numColumns={2}
                                renderItem={renderItem}
                                style={{
                                    width: '100%',
                                    borderColor: darkTheme.black,
                                    borderWidth: 2,
                                    borderTopWidth: 0
                                }}
                                contentContainerStyle={{
                                    justifyContent: 'space-between', // Align items to fill the width
                                    paddingBottom: 20,

                                    // paddingHorizontal: 10, // Add some spacing from the edges
                                }}
                                columnWrapperStyle={{
                                    justifyContent: 'space-between', // Spread items evenly in a row
                                }}
                                scrollEnabled={true}
                            />
                        </ScrollView>
                    </View>
                </KeyboardAvoidingView>
                {loading === true && ProgressBar(loading, t('loading'))}
            </View>

        </>
    );
};

export default RemainderSearchButton;

