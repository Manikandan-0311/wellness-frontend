import React, { useState, useCallback, useEffect } from "react";
import {
    Dimensions,
    Image,
    useColorScheme,
    FlatList,
    ImageBackground,
    TouchableOpacity,
    View,
    useWindowDimensions,
    Keyboard,
    Alert,
} from "react-native";
import { Provider } from "@ant-design/react-native";
import { useNavigation } from "@react-navigation/native";
import { useTranslation } from "react-i18next";
import { Text, Card, Modal, FAB, TextInput, Switch } from "react-native-paper";
import { ScrollView } from "react-native-virtualized-view";
import { darkTheme, lightTheme, sharedTheme } from "../../../Theme/Themes";
import { getData } from "../../../Utils/Storage";
import { Api, getAxiosWithoutHeader, postAxiosWithHeader } from "../../../Networks/API";
import { handleApiError } from "../../../Utils/HandleAPIErrors";
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import calendar from '../../../Images/calendar.png';
import RemainderSearchButton from "./RemainderSearchButton";
import ShimmerPlaceholder from "react-native-shimmer-placeholder";
import LinearGradient from "react-native-linear-gradient";

const Remainder = () => {
    const { t } = useTranslation();
    const windowDimensions = Dimensions.get("window");
    const { height, width } = useWindowDimensions();
    const [loading, setLoading] = useState(true);
    const [formData, setFormData] = useState({
        modelVisible: false,
        remindersType: [],
        selectedRemainderType: '',
        utcTime: '',
        currentTime: '',
        showCalendar: false,
        selectedItem: '',
        selectedRemainderTypeId: '',
        'showsearchedModal': false,
        'userRemainderDetails': {},
        'selectedEpisodeId': 0,
        'selectedEpisodeTitle': '',
        'selectedEpisdodeActive': true,
        'remainderId': 0

    });
    const navigation = useNavigation();
    const [dropdownVisible, setDropdownVisible] = useState(false);

    useEffect(() => {
        fetchReminderTypeAPI();
        fetchUserRemainderDetails();
    }, []);

    const handleInputChange = (field, value) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
    };

    const fetchReminderTypeAPI = async () => {
        setLoading(true);
        try {
            const response = await getAxiosWithoutHeader(Api.baseUrl, Api.remainderType);
            const data = response.data;
            if (data.success) {
                handleInputChange('remindersType', data.responseData);
            } else {
                console.log(data);
            }
        } catch (error) {
            setLoading(false);
            handleApiError(error, t);
        }
    };

    const saveOrUpdateReminderAPI = async () => {
        const now = new Date();
        if (formData.selectedRemainderTypeId === 1) {
            // Convert formData.utcTime (time string) into a Date object
            const selectedTimeParts = formData.currentTime.split(':');
            const selectedTime = new Date(
                now.getFullYear(),
                now.getMonth(),
                now.getDate(),
                parseInt(selectedTimeParts[0], 10), // Hours
                parseInt(selectedTimeParts[1], 10), // Minutes
                selectedTimeParts[2] ? parseInt(selectedTimeParts[2], 10) : 0 // Seconds (optional)
            );

            // Check if the selected time is in the past
            if (selectedTime < now) {
                alert("You cannot select a past time for today's reminder type.");
                return;
            }
        }
        if (formData.selectedRemainderType && formData.selectedRemainderTypeId) {
            setLoading(true);
            try {
                const param = {
                    remainderId: formData.remainderId,
                    remainderTypeTO: {
                        remainderTypeId: formData.selectedRemainderTypeId,
                        remainderType: formData.selectedRemainderType
                    },
                    userTO: {
                        userId: await getData('userId')
                    },
                    episodeTO: {
                        episodeId: formData.selectedEpisodeId
                    },
                    timing: formData.utcTime,
                    active: formData.selectedEpisdodeActive
                };
                const headers = {
                    authorizedToken: await getData('authorizedToken')
                };
                console.log('headers', headers);
                console.log('params', param)
                const response = await postAxiosWithHeader(Api.baseUrl, Api.saveOrUpdateRemainder, param, headers);
                const data = response.data;
                if (data.success) {
                    console.log('saveorupdate', data.responseData);
                    setFormData(preState => ({
                        ...preState, modelVisible: false, selectedEpisdodeActive: true,
                        selectedEpisodeTitle: '', selectedItem: '', selectedEpisodeId: '', selectedRemainderType: '', selectedRemainderTypeId: '', showCalendar: false, showsearchedModal: false
                    }))
                    fetchUserRemainderDetails();
                } else {
                    console.log(data);
                }
            } catch (error) {
                setLoading(false);
                handleApiError(error, t);
            }
        } else {
            console.log('Reminder and Reminder tyoe id is mandatory');
        }

    };

    const fetchUserRemainderDetails = async () => {
        setLoading(false);
        try {
            const headers = {
                authorizedToken: await getData('authorizedToken')
            }
            const response = await postAxiosWithHeader(Api.baseUrl, Api.userRemainderDetails, '', headers);
            const data = response.data;
            if (data.success) {
                handleInputChange('userRemainderDetails', data.responseData);
            } else {
                console.log(data);
            }
        } catch (error) {
            setLoading(false);
            handleApiError(error, t);
        }
    }
    // const handleDatePickerConfirm = (time) => {

    //     const localTime = new Date(time);
    //     const utcHours = localTime.getUTCHours();
    //     const utcMinutes = localTime.getUTCMinutes();
    //     const utcSeconds = localTime.getUTCSeconds();

    //     const utcTime = `${utcHours.toString().padStart(2, '0')}:${utcMinutes.toString().padStart(2, '0')}:${utcSeconds.toString().padStart(2, '0')}`;

    //     setFormData((prev) => ({
    //         ...prev,
    //         utcTime: utcTime,
    //         showCalendar: !formData.showCalendar, currentTime: time
    //     }));
    //     console.log('current time', time)
    //     console.log('UTC Time:', utcTime);
    // };


    const handleDatePickerConfirm = (time) => {
        const localTime = new Date(time);

        const utcHours = localTime.getUTCHours();
        const utcMinutes = localTime.getUTCMinutes();
        const utcSeconds = localTime.getUTCSeconds();

        const utcTime = `${utcHours.toString().padStart(2, '0')}:${utcMinutes.toString().padStart(2, '0')}:${utcSeconds.toString().padStart(2, '0')}`;

        // Format chosen time as HH:mm:ss
        const chosenTime = `${localTime.getHours().toString().padStart(2, '0')}:${localTime.getMinutes().toString().padStart(2, '0')}:${localTime.getSeconds().toString().padStart(2, '0')}`;

        setFormData((prev) => ({
            ...prev,
            currentTime: chosenTime, // User chosen time in HH:mm:ss
            utcTime: utcTime,        // Converted to UTC time in HH:mm:ss
            showCalendar: !formData.showCalendar,
        }));

        console.log('Chosen Time:', chosenTime);
        console.log('UTC Time:', utcTime);
    };

    const handleSearchResult = (result) => {
        handleInputChange('selectedItem', result);
        setFormData(preState => ({
            ...preState, selectedEpisdodeActive: result?.active, selectedEpisodeId: result?.episodeId, selectedEpisodeTitle: result?.title
        }))
    };

    const convertUtcToLocalTime = (utcTime) => {
        // Split the UTC time string into hours, minutes, and seconds
        const [utcHours, utcMinutes, utcSeconds] = utcTime.split(':').map(Number);

        // Create a new Date object for the current date at UTC time
        const utcDate = new Date();
        utcDate.setUTCHours(utcHours, utcMinutes, utcSeconds || 0);

        // Convert to local time
        const localHours = utcDate.getHours();
        const localMinutes = utcDate.getMinutes();
        const localSeconds = utcDate.getSeconds();

        // Format the local time as HH:mm:ss
        const localTime = `${localHours.toString().padStart(2, '0')}:${localMinutes.toString().padStart(2, '0')}:${localSeconds.toString().padStart(2, '0')}`;

        return localTime;
    };
    const renderDropdownItem = (item) => (
        <TouchableOpacity
            onPress={() => {
                handleInputChange('selectedRemainderType', item.remainderType);
                handleInputChange('selectedRemainderTypeId', item.remainderTypeId);
                setDropdownVisible(false);
            }}
            style={{ padding: 10, borderBottomWidth: 1, borderBottomColor: '#ccc' }}
        >
            <Text style={{ fontSize: 16 }}>{item.remainderType}</Text>
        </TouchableOpacity>
    );

    const handleActiveOrNot = (value) => {
        handleInputChange('showsearchedModal', value);
    }


    const ProfileData = ({ type, value }) => {
        return (
            <>
                <View style={{ margin: 10, flexDirection: 'row', width: '90%' }} >
                    <Text style={{ fontFamily: 'Poppins-Bold', color: sharedTheme.white, fontSize: 15, fontWeight: 'bold' }}>
                        {type}: </Text>
                    <Text style={{ fontWeight: '200', color: darkTheme.white, fontSize: 13, fontFamily: 'Poppins-Italic', marginTop: 3 }}>{value}</Text>
                </View>
            </>
        );
    }

    const renderItem1 = ({ item }) => {
        if (loading) {
            return (
                <ShimmerPlaceholder
                    duration={2000}
                    visible={false}
                    style={{
                        // height: height * 0.35,
                        width: width * 0.95,
                        borderRadius: 20,
                        marginHorizontal: 8,
                    }}
                    LinearGradient={LinearGradient}
                />
            );
        }
        return (
            <TouchableOpacity style={{ width: width * 0.95, flexDirection: 'row' }}
                onPress={() => {
                    setFormData((preState) => ({
                        ...preState, modelVisible: true, currentTime: convertUtcToLocalTime(item?.timing), selectedRemainderType: item?.remainderTypeTO?.remainderType,
                        selectedRemainderTypeId: item?.remainderTypeTO?.remainderTypeId, selectedItem: item, selectedEpisdodeActive: item?.active,
                        selectedEpisodeId: item?.episodeTO?.episodeId, selectedEpisodeTitle: item?.episodeTO?.title, remainderId: item?.remainderId

                    }))
                }}>
                <View style={{ width: '50%' }}>
                    <ProfileData type={t('Time')} value={convertUtcToLocalTime(item?.timing)} />
                    <ProfileData type={t('active')} value={item?.active == true ? t('true') : t('false')} />
                    <ProfileData type={t('reminderType')} value={item?.remainderTypeTO?.remainderType} />
                    <ProfileData type={t('title')} value={item?.episodeTO?.title} />
                </View>
                <Card
                    style={{
                        backgroundColor: darkTheme.white,
                    }}
                >
                    <Image
                        source={{ uri: Api.baseUrl + "EpisodeImages/" + item?.episodeTO?.thumbImageUrl }}
                        style={{ height: 200, width: 200, borderRadius: 10 }}
                        resizeMode="stretch"
                    />
                </Card>
            </TouchableOpacity>
        );
    };

    return (
        <Provider>
            <ImageBackground
                source={require("../../../Images/favoriteBackground.jpg")}
                style={{ height: windowDimensions.height, width: windowDimensions.width }}
                resizeMode="cover"
            >
                <View style={{ height: windowDimensions.height, width: windowDimensions.width }}>
                    <View style={{ flex: 1, marginTop: "4%", }}>
                        <View style={{ marginVertical: 50, justifyContent: 'center', flexDirection: 'row' }}>
                            <TouchableOpacity onPress={() => {
                                navigation.goBack();
                            }} style={{ position: 'absolute', top: 2, left: 20, }}>
                                <Image source={require('../../../Images/previous.png')} style={{ height: 45, width: 45, tintColor: 'white', backgroundColor: 'black', borderRadius: 20 }} />
                            </TouchableOpacity>
                            <View style={{ flexDirection: "row", gap: 10, alignItems: 'space-evenly' }}>
                                <Image
                                    source={require("../../../Images/notification.png")}
                                    style={{
                                        height: 50,
                                        width: 50,
                                        borderRadius: 100,
                                        tintColor: darkTheme.aqua
                                    }}
                                />
                                <Text
                                    style={{
                                        fontSize: 40,
                                        alignSelf: 'center',
                                        fontWeight: "900",
                                        color: darkTheme.white
                                    }}
                                >
                                    {t('reminders')}
                                </Text>
                            </View>
                        </View>
                        <FlatList
                            data={loading ? Array(4).fill({}) : formData?.userRemainderDetails}
                            scrollEnabled
                            contentContainerStyle={{ paddingBottom: 100, rowGap: 10, alignSelf: 'center' }}
                            keyExtractor={(item, index) => item.categoryId || index.toString()}
                            renderItem={renderItem1}
                        // style={{ alignSelf: 'center', backgroundColor:'red' }}
                        />
                        <FAB
                            accessibilityLabel="Explore"
                            rippleColor={sharedTheme.gold}
                            animated={true}
                            style={{
                                position: 'absolute',
                                backgroundColor: darkTheme.white,
                                bottom: 150,
                                right: 70,
                                padding: 10,
                            }}
                            mode="flat"
                            onPress={() => {
                                setFormData(preState => ({
                                    ...preState, modelVisible: !formData.modelVisible, selectedEpisodeId: '', selectedEpisodeTitle: '',
                                    selectedItem: '', selectedRemainderType: '', selectedRemainderTypeId: '', selectedEpisdodeActive: true,
                                }))
                            }}
                            icon={() => (
                                <Image
                                    source={require('../../../Images/add-alarm.png')}
                                    style={{
                                        width: 34,
                                        height: 34,
                                        tintColor: '#2196F3',
                                        alignSelf: 'center'
                                    }}
                                />
                            )}
                        />
                    </View>
                    <Modal
                        onDismiss={() => setFormData((prev) => ({ ...prev, modelVisible: false }))}
                        visible={formData.modelVisible}
                        style={{
                            position: 'absolute',
                            height: dropdownVisible ? 700 : 500,
                            width: "80%",
                            backgroundColor: darkTheme.white,
                            marginLeft: "10%",
                            padding: 10,
                            top: "10%",
                            borderRadius: 20,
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
                                position: "absolute",
                                justifyContent: "center",
                                gap: 15,
                                alignSelf: "center",
                                padding: 10,
                            }}
                        >
                            <TouchableOpacity
                                onPress={() => setDropdownVisible(!dropdownVisible)}
                                style={{
                                    height: 50,
                                    backgroundColor: darkTheme.white,
                                    borderRadius: 12,
                                    padding: 12,
                                    shadowColor: "#000",
                                    shadowOffset: {
                                        width: 0,
                                        height: 1,
                                    },
                                    shadowOpacity: 0.2,
                                    shadowRadius: 1.41,
                                    elevation: 2,
                                    width: '100%',
                                    alignSelf: 'center', position: 'static',
                                    flexDirection: 'row',
                                    justifyContent: 'space-between'
                                }}
                            >
                                <Text style={{ fontSize: 16, color: formData.selectedRemainderType ? "black" : "gray" }}>
                                    {formData.selectedRemainderType || "Select Reminder Type"}
                                </Text>
                                <Image source={require('../../../Images/dropdown.png')} style={{ height: 20, width: 20 }} />
                            </TouchableOpacity>
                            {dropdownVisible && (
                                <View style={{
                                    backgroundColor: darkTheme.white,
                                    borderRadius: 12,
                                    padding: 5,
                                    marginTop: 5,
                                    width: '100%',
                                    maxHeight: 200,
                                    elevation: 2,
                                    position: 'static',
                                }}>
                                    <ScrollView>
                                        {formData.remindersType.map(renderDropdownItem)}
                                    </ScrollView>
                                </View>
                            )}
                            <TextInput
                                label={<Text>{t('time')}<Text style={{ color: darkTheme.red }}> *</Text> </Text>}
                                value={formData.currentTime}
                                style={{
                                    width: "100%",
                                    borderRadius: 5,
                                    marginTop: 20,
                                    alignSelf: "center",
                                    backgroundColor: "transparent",
                                }}
                                // editable={false}
                                mode="flat"
                                onPress={() => {
                                    handleInputChange('showCalendar', !formData.showCalendar);
                                }}
                                textColor={darkTheme.red}
                                activeUnderlineColor={lightTheme.orange}
                                right={<TextInput.Icon icon={calendar} size={25} iconColor={sharedTheme.deepOrange} onPress={() => {
                                    Keyboard.dismiss();
                                    handleInputChange('showCalendar', !formData.showCalendar);
                                }} />}
                                returnKeyType="done"
                                onSubmitEditing={() => Keyboard.dismiss()}
                            />
                            <Text style={{ fontWeight: 'bold', fontSize: 14, color: darkTheme.black }}>{t('programme')} :</Text>

                            <View style={{ position: 'static', width: '100%', alignSelf: 'center' }}>
                                <RemainderSearchButton onValueChange={handleSearchResult} isActive={handleActiveOrNot} />
                            </View>

                            <View
                                style={{
                                    display: formData.selectedItem ? 'flex' : 'none',
                                    marginTop: '15%',
                                    marginLeft: '5%',
                                    flexDirection: 'row',
                                    backgroundColor: 'green',
                                    borderColor: darkTheme.black,
                                    borderWidth: 2,
                                    borderRadius: 10,
                                    paddingVertical: 4,
                                    paddingHorizontal: 8,
                                    alignSelf: 'flex-start',
                                    zIndex: formData.showsearchedModal ? -10 : 10,
                                }}
                            >
                                <Text
                                    style={{
                                        fontWeight: 'bold',
                                        color: darkTheme.white,
                                        fontSize: 14,
                                    }}
                                >
                                    {formData?.selectedEpisodeTitle}
                                </Text>
                                <TouchableOpacity
                                    onPress={() => {
                                        setFormData((prev) => ({
                                            ...prev,
                                            selectedItem: '',
                                        }));
                                    }}
                                >
                                    <Image
                                        source={require('../../../Images/cancel.png')}
                                        style={{
                                            height: 25,
                                            width: 25,
                                            marginLeft: 10,
                                        }}
                                    />
                                </TouchableOpacity>
                            </View>
                            <View style={{
                                flexDirection: 'row', alignSelf: 'center', marginTop: formData.selectedItem ? '5%' : '15%', zIndex: formData.showsearchedModal ? -10 : 10
                            }}>
                                <Text style={{ fontWeight: 'bold' }
                                } > {t('active')}: </Text>
                                <Switch
                                    value={formData.selectedEpisdodeActive}
                                    onChange={() => { handleInputChange('selectedEpisdodeActive', !formData.selectedEpisdodeActive) }} />
                            </View>
                            <View style={{
                                flexDirection: 'row',
                                justifyContent: 'space-between',
                                width: '100%',
                                marginTop: '5%',
                                zIndex: formData.showsearchedModal ? -10 : 10,
                                position: 'relative'
                            }}>
                                <TouchableOpacity onPress={() => {
                                    setFormData((prev) => ({
                                        ...prev, modelVisible: false, selectedRemainderType: '', selectedItem: '', selectedRemainderTypeId: '', selectedEpisdodeActive: true,
                                        selectedEpisodeId: '', selectedEpisodeTitle: '',
                                    }));
                                }} style={{
                                    flexDirection: 'row',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    paddingVertical: 10,
                                    paddingHorizontal: 12,
                                    borderRadius: 8,
                                    width: '48%',
                                    backgroundColor: '#d9534f',
                                }}>
                                    <Text style={{
                                        color: 'white',
                                        fontWeight: '600',
                                        marginLeft: 6,
                                    }}>{t('cancel')}</Text>
                                </TouchableOpacity>

                                <TouchableOpacity onPress={saveOrUpdateReminderAPI} style={{
                                    flexDirection: 'row',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    paddingVertical: 10,
                                    paddingHorizontal: 12,
                                    borderRadius: 8,
                                    width: '48%',
                                    backgroundColor: '#068ade',
                                }}
                                    disabled={!(formData.selectedRemainderType && formData.selectedRemainderTypeId)}>
                                    <Text style={{
                                        color: 'white',
                                        fontWeight: '600',
                                        marginLeft: 6,
                                    }}> {formData.selectedEpisodeId ? 'update' : t('Add')}</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    </Modal>
                </View >
                <DateTimePickerModal
                    isVisible={formData.showCalendar}
                    mode="time"
                    onConfirm={(date) => {
                        const now = new Date();
                        if (formData.selectedRemainderTypeId == 1 && date < now) {
                            alert("You cannot select a past time for today's reminder type.");
                            return;
                        }
                        handleDatePickerConfirm(date);
                    }}
                    // onConfirm={handleDatePickerConfirm}
                    onCancel={() => { handleInputChange("showCalendar", !formData.showCalendar); }}
                />
            </ImageBackground >
        </Provider >
    );
};

export default Remainder;
