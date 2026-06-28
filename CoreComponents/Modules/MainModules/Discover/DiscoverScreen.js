import React, { useState, useCallback } from "react";
import {
    Dimensions,
    Image,
    useColorScheme,
    FlatList,
    ImageBackground,
    TouchableOpacity,
    View,
    useWindowDimensions,
} from "react-native";
import { Provider } from "@ant-design/react-native";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import { useTranslation } from "react-i18next";
import { Text, Card, Modal } from "react-native-paper";
import { ScrollView } from "react-native-virtualized-view";
import { useTheme } from "../../../ContextProviders/ThemeContext";
import { darkTheme, lightTheme, sharedTheme } from "../../../Theme/Themes";
import SearchButton from "./SearchButton";
import tierd from "../../../Images/tierd.png";
import fear from "../../../Images/fear.png";
import sleep from "../../../Images/sleep.png";
import breathe from "../../../Images/yoga1.png";
import { getData } from "../../../Utils/Storage";
import { Api } from "../../../Networks/API";
import LinearGradient from "react-native-linear-gradient";
import CustomText from "../../../Utils/CustomText";
import ShimmerPlaceholder from "react-native-shimmer-placeholder";
import { t } from 'i18next';

const DiscoverScreen = ({ param }) => {
    const navigation = useNavigation();
    const { t } = useTranslation();
    const { height, width } = useWindowDimensions();
    const windowDimensions = Dimensions.get("window");
    const theme1 = useColorScheme();
    const isDarkTheme = theme1 === "dark";
    const [loading, setLoading] = useState(true);
    const [formData, setFormData] = useState({
        modelVisible: false,
        categoryList: [],
        fromLanguage: "en-GB",
        toLanguage: "en-GB",
    });
    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

    useFocusEffect(
        useCallback(() => {
            if (param && param.length > 0) {
                fetchLanguage(param);
            } else {
                setLoading(true);
            }
        }, [param])
    );

    const fetchLanguage = async (categoryList) => {
        try {
            const login = await getData("LoginResponse");
            setFormData((prev) => ({
                ...prev,
                categoryList: categoryList,
                toLanguage: login?.languagePreference || "en-GB",
            }));
        } catch (err) {
            console.error("Error loading language:", err);
        } finally {
            setLoading(false);
        }
    };

    const renderItem = ({ item }) => {
        if (loading || !item.categoryId) {
            return (
                <Card style={{ width: "45%", margin: 10, height: height * 0.12, borderRadius: 10,display: days.includes(item.categoryName) ? 'none' : 'flex' }}>
                    <ShimmerPlaceholder
                        LinearGradient={LinearGradient}
                        visible={false}
                        style={{ height: height * 0.12, width: "100%", borderRadius: 10 }}
                    />
                </Card>
            );
        }
        return (
            <>
              {!days.includes(item.categoryName) && (
                <Card
                  style={{
                    width: "45%",
                    margin: 8,
                    height: height * 0.12,
                    borderRadius: 10,
                  }}
                  onPress={() => {
                    navigation.navigate("SubCategoryDetails", {
                      categoryId: item.categoryId,
                      categoryName: item.categoryName,
                    });
                  }}
                >
                  <LinearGradient
                    colors={[item.colorCode1, item.colorCode2]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={{ borderRadius: 10 }}
                  >
                    <View style={{ flexDirection: "row", height: "100%" }}>
                      <Text
                        style={{
                          fontSize: 16,
                          color: sharedTheme.white,
                          textAlign: "center",
                          width: "50%",
                          alignSelf: "center",
                          fontFamily: "Poppins-Italic",
                        }}
                      >
                        {item.categoryName}
                      </Text>
                      <Image
                        source={{ uri: Api.baseUrl + "CategoryImages/" + item.imageUrl }}
                        style={{ height: "100%", width: "50%", borderRadius: 10 }}
                        resizeMode="cover"
                      />
                    </View>
                  </LinearGradient>
                </Card>
              )}
            </>
          );
          
        // return (
            
        //     <Card
        //         style={{ width: "45%", margin: 8, height: height * 0.12, borderRadius: 10,display: days.includes(item.categoryName) ? 'none' : 'flex' }}
        //         onPress={() => {
        //             navigation.navigate("SubCategoryDetails", {
        //                 categoryId: item.categoryId,
        //                 categoryName: item.categoryName,
        //             });
        //         }}
        //     >
        //         <LinearGradient
        //             colors={[item.colorCode1, item.colorCode2]}
        //             start={{ x: 0, y: 0 }}
        //             end={{ x: 1, y: 1 }}
        //             style={{ borderRadius: 10 }}
        //         >
        //             <View style={{ flexDirection: "row", height: "100%" }}>
        //                 <Text
        //                     style={{
        //                         fontSize: 16,
        //                         color: sharedTheme.white,
        //                         textAlign: "center",
        //                         width: "50%",
        //                         alignSelf: "center",
        //                         fontFamily: "Poppins-Italic",
        //                     }}
        //                 >
        //                     {item.categoryName}
        //                 </Text>
        //                 <Image
        //                     source={{ uri: Api.baseUrl + "CategoryImages/" + item.imageUrl }}
        //                     style={{ height: "100%", width: "50%", borderRadius: 10 }}
        //                     resizeMode="cover"
        //                 />
        //             </View>
        //         </LinearGradient>
        //     </Card>
        // );
    };

    const renderItem1 = ({ item }) => {
        if (loading || !item.categoryId) {
            return (
                <ShimmerPlaceholder
                    duration={2000}
                    visible={false}
                    style={{
                        height: height * 0.35,
                        width: width * 0.72,
                        borderRadius: 20,
                        marginHorizontal: 8,
                    }}
                    LinearGradient={LinearGradient}
                />
            );
        }

        return (
            <View style={{ width: width * 0.75, display: days.includes(item.categoryName) ? 'none' : 'flex' }}>
                <Card
                    style={{
                        backgroundColor: isDarkTheme ? darkTheme.statusBar : lightTheme.statusBar,
                        height: height * 0.35, margin: 5
                    }}
                    onPress={() =>
                        navigation.navigate("SubCategoryDetails", {
                            categoryId: item.categoryId,
                            categoryName: item.categoryName,
                        })
                    }
                >
                    <Image
                        source={{ uri: Api.baseUrl + "CategoryImages/" + item.imageUrl }}
                        style={{ height: "100%", width: "100%", borderRadius: 10 }}
                        resizeMode="stretch"
                    />
                </Card>
                <CustomText
                    style={{ height: 30, marginLeft: 15, borderRadius: 10, marginBottom: 2 }}
                    textStyle={{
                        fontSize: 17,
                        color: sharedTheme.white,
                        fontFamily: "Poppins-Bold",
                    }}
                    value={item.categoryName}
                    visible={!loading}
                />
                <CustomText
                    style={{
                        marginLeft: 15,
                        height: 60,
                        width: "95%",
                        borderRadius: 10,
                    }}
                    textStyle={{
                        fontSize: 13,
                        color: sharedTheme.white,
                        fontFamily: "Poppins-Italic",
                    }}
                    value={item.description}
                    visible={!loading}
                />
            </View>
        );
    };

    const UserMood = ({ value, image }) => (
        <TouchableOpacity
            onPress={() => {
                setFormData((pre) => ({ ...pre, modelVisible: false }));
                navigation.navigate("SubCategoryDetails", { categoryId: 1, categoryName: value });
            }}
        >
            <Image source={image} style={{ height: 40, width: 40 }} />
            <Text style={{ fontFamily: "Poppins-Bold" }}>{value}</Text>
        </TouchableOpacity>
    );

    return (
        <Provider>
            <ImageBackground
                source={require("../../../Images/homeBG.png")}
                style={{ height: windowDimensions.height, width: windowDimensions.width }}
                resizeMode="cover"
            >
                <View style={{ height: windowDimensions.height, width: windowDimensions.width }}>
                    <View style={{ flex: 1, alignItems: "center", marginTop: "4%" }}>
                        <SearchButton />
                        <ScrollView contentContainerStyle={{ paddingBottom: 200 }}
                        >
                            <View style={{ alignSelf: 'center' }}>
                                <FlatList
                                    data={loading ? Array(6).fill({}) : formData.categoryList}
                                    keyExtractor={(item, index) => item.categoryId || index.toString()}
                                    numColumns={2}
                                    renderItem={renderItem}
                                />
                            </View>

                            <TouchableOpacity
                                style={{
                                    backgroundColor: sharedTheme.white,
                                    flexDirection: "row",
                                    borderRadius: 12,
                                    borderWidth: 1.5,
                                    borderColor: "gray",
                                    padding: 15,
                                    marginTop: 20,
                                    alignSelf: "center",
                                }}
                                onPress={() => setFormData((pre) => ({ ...pre, modelVisible: true }))}
                            >
                                <Text
                                    style={{
                                        color: sharedTheme.black,
                                        fontFamily: "Poppins-Bold",
                                        fontSize: 17,
                                    }}
                                >{t('howAreYouFeeling')}
                                </Text>
                                <Image
                                    source={require("../../../Images/next.png")}
                                    style={{
                                        width: 25,
                                        height: 25,
                                        tintColor: isDarkTheme ? darkTheme.primary : lightTheme.primary,
                                        marginLeft: 10,
                                    }}
                                />
                            </TouchableOpacity>

                            <View style={{ marginTop: 15 }}>
                                <FlatList
                                    data={loading ? Array(4).fill({}) : formData.categoryList}
                                    horizontal
                                    showsHorizontalScrollIndicator={false}
                                    keyExtractor={(item, index) => item.categoryId || index.toString()}
                                    renderItem={renderItem1}
                                />
                            </View>
                        </ScrollView>
                    </View>

                    <Modal
                        onDismiss={() => setFormData((prev) => ({ ...prev, modelVisible: false }))}
                        visible={formData.modelVisible}
                        style={{
                            height: 300,
                            width: "80%",
                            backgroundColor: "white",
                            marginLeft: "10%",
                            padding: 10,
                            top: "10%",
                            borderRadius: 200,
                            alignSelf: "center",
                        }}
                    >
                        <ImageBackground
                            source={require("../../../Images/beamLogo.png")}
                            style={{
                                height: "100%",
                                width: "100%",
                                opacity: 0.1,
                            }}
                        />
                        <View
                            style={{
                                padding: 20,
                                position: "absolute",
                                justifyContent: "center",
                                gap: 15,
                                alignSelf: "center",
                            }}
                        >
                            <View style={{ flexDirection: "row", columnGap: 75 }}>
                                <UserMood value={t('tired')} image={tierd} />
                                <UserMood value={t('stress')} image={fear} />
                            </View>
                            <View style={{ flexDirection: "row", columnGap: 70 }}>
                                <UserMood value={t('breathe')} image={breathe} />
                                <UserMood value={t('sleep')} image={sleep} />
                            </View>
                            <View style={{ flexDirection: "row", columnGap: 75 }}>
                                <UserMood value={t('tired')} image={tierd} />
                                <UserMood value={t('stress')} image={fear} />
                            </View>
                        </View>
                    </Modal>
                </View>
            </ImageBackground>
        </Provider>
    );
};

export default DiscoverScreen;
