import React, { useState, useRef, useEffect } from 'react';
import { View, Text, TouchableOpacity, Alert, ImageBackground, useWindowDimensions, Image } from 'react-native';
import { Picker } from 'react-native-wheel-pick'; 
import { Provider } from 'react-native-paper';
import { CountdownCircleTimer } from 'react-native-countdown-circle-timer'
import { darkTheme } from '../../../Theme/Themes';
import CustomAlert from '../../../Utils/CustomAlert';
import { useTranslation } from 'react-i18next';
import Sound from 'react-native-sound';
import { useNavigation } from '@react-navigation/native';
const Timer = () => {
    const [pause, setPause] = useState(false);
    const navigation = useNavigation();
    const [hours, setHours] = useState(0);
    const [minutes, setMinutes] = useState(0);
    const [seconds, setSeconds] = useState(0);
    const [isRunning, setIsRunning] = useState(false);
    const [totalTime, setTotalTime] = useState(0); 
    const intervalRef = useRef(null);
    const { height, width } = useWindowDimensions();
    const [remainingTime, setRemainingTime] = useState(0);
    const [alertIsVisible, setAlertIsVisible] = useState(false);
    const { t } = useTranslation();
    const startTimer = () => {
        if (totalTime === 0) {
            console.log('Invalidtime')
            setAlertIsVisible(true);
            return;
        } else {
            setIsRunning(true);
        }

        intervalRef.current = setInterval(() => {
            setTotalTime((prevTime) => {
                if (prevTime <= 1) {
                    clearInterval(intervalRef.current);
                    setIsRunning(false);
                    playSound();
                    resetTimer();
                    return 0;
                }
                return prevTime - 1;
            });
        }, 1000);
    };
    const resetTimer = () => {
        // stopTimer();
        setTotalTime(0);
        setHours(0);
        setMinutes(0);
        setSeconds(0);
    };

    useEffect(() => {
        setTotalTime(hours * 3600 + minutes * 60 + seconds);
    }, [hours, minutes, seconds]);

    const formatTime = (timeInSeconds) => {
        const hrs = Math.floor(timeInSeconds / 3600);
        const mins = Math.floor((timeInSeconds % 3600) / 60);
        const secs = timeInSeconds % 60;
        return `${hrs.toString().padStart(2, '0')}:${mins
            .toString()
            .padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    const playSound = () => {
        const sound = new Sound('pushnotification.wav', Sound.MAIN_BUNDLE, (error) => {
            if (error) {
                console.error('Failed to load the sound', error);
                return;
            }
            sound.play((success) => {
                if (!success) {
                    console.error('Sound playback failed');
                }
                sound.release(); // Release the sound after playback
            });
        });
    };

    return (
        <>
            <Provider>
                <ImageBackground source={require('../../../Images/favoriteBackground.jpg')} style={{
                    height: height,
                    width: width,
                }} >
                    <View
                        style={{
                            flex: 1,
                        }}
                    >

                        <View style={{ alignItems: "center", marginVertical: 50 }}>
                            <TouchableOpacity onPress={() => {
                                navigation.goBack();
                            }} style={{ position: 'absolute', top: 10, left: 20, }}>
                                <Image source={require('../../../Images/previous.png')} style={{ height: 40, width: 40, tintColor: 'white', backgroundColor: 'black', borderRadius: 20 }} />
                            </TouchableOpacity>
                            <View style={{ flexDirection: "row", gap: 10 }}>
                                <Image
                                    source={require("../../../Images/stop-watch.png")}
                                    style={{
                                        height: 50,
                                        width: 50,
                                        borderRadius: 100,
                                    }}
                                />
                                <Text
                                    style={{
                                        fontSize: 40,
                                        alignSelf: 'center',
                                        fontWeight: "900",
                                        color:darkTheme.white
                                    }}
                                >
                                    {t('timer')}
                                </Text>
                            </View>
                        </View>
                        <View style={{ justifyContent: 'center', height: '70%' }}>
                            <View style={{
                                flexDirection: 'row',
                                justifyContent: 'center',
                                alignSelf: 'center'
                            }}>
                                {!isRunning ? (<>
                                    <Picker
                                        style={{
                                            width: 100,
                                            height: 250,
                                            marginHorizontal: 10,
                                            backgroundColor: darkTheme.aqua,
                                        }}

                                        selectedValue={hours.toString()}
                                        pickerData={Array.from({ length: 24 }, (_, i) => i.toString())}
                                        onValueChange={(value) => setHours(Number(value))}
                                    />
                                    <Picker
                                        style={{
                                            width: 100,
                                            height: 250,
                                            marginHorizontal: 10,
                                            backgroundColor: darkTheme.aqua
                                        }}
                                        selectedValue={minutes.toString()}
                                        pickerData={Array.from({ length: 60 }, (_, i) => i.toString())}
                                        onValueChange={(value) => setMinutes(Number(value))}
                                    />
                                    <Picker
                                        style={{
                                            width: 100,
                                            height: 250,
                                            marginHorizontal: 10,
                                            backgroundColor: darkTheme.aqua
                                        }}
                                        selectedValue={seconds.toString()}
                                        pickerData={Array.from({ length: 60 }, (_, i) => i.toString())}
                                        onValueChange={(value) => setSeconds(Number(value))}
                                    />
                                </>) : (<>
                                    <CountdownCircleTimer
                                        key={pause ? "paused" : "playing"}
                                        // isPlaying={}
                                        duration={totalTime}
                                        colors={['#004777', '#F7B801', '#A30000', '#A30000']}
                                    // colorsTime={[7, 5, 2, 0]}
                                    // onComplete={() => {
                                    //     console.log('Timer completed');
                                    //     playSound();
                                    //     resetTimer();
                                    //     return { shouldRepeat: false };
                                    // }}
                                    >
                                        {({ remainingTime }) => (
                                            <Text style={{ textAlign: 'center', fontSize: 18, width: '80%' }}>
                                                {remainingTime}
                                            </Text>
                                        )}
                                    </CountdownCircleTimer>
                                </>)}
                            </View>
                            <Text style={{
                                fontSize: 48,
                                color: '#FFFFFF',
                                marginVertical: 30,
                                width: '100%',
                                textAlign: 'center',
                                padding: '8%',
                                display: !isRunning ? 'flex' : 'none'
                            }}>{formatTime(totalTime)}</Text>

                            <View style={{
                                flexDirection: 'row',
                                justifyContent: 'center',
                                marginVertical: 30
                            }}>
                                <TouchableOpacity
                                    style={{
                                        padding: 15,
                                        borderRadius: 10,
                                        marginHorizontal: 10,
                                        backgroundColor: '#4CAF50',
                                        width: '20%',
                                        opacity: isRunning ? 0.5 : null
                                    }}
                                    onPress={startTimer}
                                    disabled={isRunning}
                                >
                                    <Text style={{
                                        fontSize: 18,
                                        color: '#FFFFFF',
                                        textAlign: 'center'
                                    }}>{t('start')}</Text>
                                </TouchableOpacity>
                                {/* <TouchableOpacity
                                    style={{
                                        padding: 15,
                                        borderRadius: 10,
                                        marginHorizontal: 10, backgroundColor: '#F44336',
                                        width: '20%',
                                        opacity: !isRunning ? 0.5 : null
                                    }}
                                    onPress={stopTimer}
                                    disabled={!isRunning}
                                >
                                    <Text style={{
                                        fontSize: 18,
                                        color: '#FFFFFF',
                                        textAlign: 'center'
                                    }}>{pause ? 'Pause' : 'Play'}</Text>
                                </TouchableOpacity> */}
                                <TouchableOpacity style={{
                                    width: '20%',
                                    padding: 15,
                                    borderRadius: 10,
                                    marginHorizontal: 10,
                                    backgroundColor: '#2196F3',
                                }} onPress={resetTimer}>
                                    <Text style={{
                                        fontSize: 18,
                                        color: '#FFFFFF',
                                        textAlign: 'center'
                                    }}>{t('stop')}</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    </View>
                    <CustomAlert
                        videoData={require('../../../Utils/LottieAnimations/timer.json')}
                        visible={alertIsVisible}
                        content={t('evenTheClockNeedsGoalPicktimeBuddy')}
                        onYesPress={() => { setAlertIsVisible(false) }}
                        register={'Ok'}
                    />
                </ImageBackground>
            </Provider>
        </>
    );
};


export default Timer;
