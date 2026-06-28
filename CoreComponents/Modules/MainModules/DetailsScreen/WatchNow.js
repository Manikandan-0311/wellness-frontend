import Slider from "@react-native-community/slider";
import { useState } from "react";
import { Image, TouchableOpacity, useColorScheme, useWindowDimensions, View } from "react-native";
import { Text } from "react-native-paper";
import { darkTheme, lightTheme, sharedTheme } from "../../../Theme/Themes";
const WatchNow = () => {
    const [pause, setpause] = useState(false)
    const { height, width } = useWindowDimensions();
    const theme1 = useColorScheme();
    const isDarkTheme = theme1 === "dark";

    return (
        <>
            <View style={{ width, height: width * 0.4, position: 'absolute', bottom: 20, elevation: 50, justifyContent: 'space-evenly', marginEnd: 10, padding: 20, }}>
                <View style={{ flexDirection: 'row', width: '100%', justifyContent: 'space-evenly' }}>
                    <TouchableOpacity>
                        <Image source={require('../../../Images/loop.png')} style={{ height: 30, width: 30, tintColor: isDarkTheme ? darkTheme.primary : lightTheme.primary }} />
                    </TouchableOpacity>
                    <TouchableOpacity>
                        <Image source={require('../../../Images/backward.png')} style={{ height: 30, width: 30, tintColor: isDarkTheme ? darkTheme.headingText1 : lightTheme.headingText1 }} />
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => { setpause(!pause) }}>
                        <Image source={pause ? require('../../../Images/pause.png') : require('../../../Images/PlayIcon.png')} style={{ height: 30, width: 30, tintColor: isDarkTheme ? darkTheme.primaryText : lightTheme.primaryText, }} />
                    </TouchableOpacity>
                    <TouchableOpacity>
                        <Image source={require('../../../Images/forward.png')} style={{ height: 30, width: 30, tintColor: isDarkTheme ? darkTheme.headingText1 : lightTheme.headingText1 }} />
                    </TouchableOpacity>
                    <TouchableOpacity>
                        <Image source={require('../../../Images/stop.png')} style={{ height: 20, width: 20,  alignSelf: 'center', marginTop: 5 ,tintColor: sharedTheme.error}} />
                    </TouchableOpacity>
                </View>
                <View>
                    <Slider
                        minimumValue={0}
                        maximumValue={1}
                        minimumTrackTintColor={isDarkTheme ? darkTheme.primaryText : lightTheme.primaryText}
                        maximumTrackTintColor={isDarkTheme ? darkTheme.headingText1 : lightTheme.headingText1} />
                </View>
                <View style={{ flexDirection: 'row', marginStart: 20, marginEnd: 20, justifyContent: 'space-between', marginTop: -10 }}>
                    <Text style={{
                        color: 'white', color: isDarkTheme ? darkTheme.primaryText : lightTheme.primaryText,
                    }}>00.00</Text>
                    <Text style={{ color: 'white', color: isDarkTheme ? darkTheme.primaryText : lightTheme.primaryText, }}>03.00</Text>
                </View>
            </View>
        </>
    )
}

export default WatchNow;