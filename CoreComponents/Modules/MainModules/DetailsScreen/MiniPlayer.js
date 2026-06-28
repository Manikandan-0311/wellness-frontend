import React, { useEffect } from "react";
import { useWindowDimensions, TouchableOpacity, Platform, AppState } from "react-native";
import { useMiniPlayer } from "./MiniPlayerProvider";
import Animated, {
    useAnimatedGestureHandler,
    useAnimatedStyle,
    useSharedValue,
} from "react-native-reanimated";
import VideoWrapper from "react-native-corner-video";
import { PanGestureHandler, Text } from "react-native-gesture-handler";
import { clamp } from "react-native-redash";
import { darkTheme } from "../../../Theme/Themes";
import { NativeModules } from "react-native";

// Import the Native Module
const { FloatingWidget } = NativeModules;

const MiniPlayer = () => {
    const { height, width } = useWindowDimensions();
    const { isMiniPlayerVisible, videoUri, setMiniPlayerVisible } = useMiniPlayer();

    const translateX = useSharedValue(0);
    const translateY = useSharedValue(0);
    const gestureHandler = useAnimatedGestureHandler({
        onStart: (_, context) => {
            context.startX = translateX.value;
            context.startY = translateY.value;
        },
        onActive: (event, context) => {
            translateX.value = clamp(context.startX + event.translationX, 0, width - 250);
            translateY.value = clamp(context.startY + event.translationY, 0, height - 200);
        },
    });

    const animatedStyle = useAnimatedStyle(() => ({
        transform: [
            { translateX: translateX.value },
            { translateY: translateY.value },
        ],
        position: "absolute",
        height: 200,
        width: 250,
        backgroundColor: "transparent",
    }));

    const enableFloatingWidget = () => {
        if (Platform.OS === "android") {
            console.log("Starting Floating Widget...");
            // FloatingWidget.startFloatingWidget();
        }
    };

    const disableFloatingWidget = () => {
        if (Platform.OS === "android") {
            console.log("Stopping Floating Widget...");
            // FloatingWidget.stopFloatingWidget();
        }
    };

    useEffect(() => {
        const handleAppStateChange = (nextAppState) => {
            if (nextAppState === "background") {
                console.log("App moved to background. Enabling Floating Widget...");
                enableFloatingWidget();
            } else if (nextAppState === "active") {
                console.log("App returned to foreground. Disabling Floating Widget...");
                disableFloatingWidget();
            }
        };

        const subscription = AppState.addEventListener("change", handleAppStateChange);
        return () => subscription.remove();
    }, []);

    if (!isMiniPlayerVisible || !videoUri) return null;

    return (
        <PanGestureHandler onGestureEvent={gestureHandler}>
            <Animated.View style={[animatedStyle, { backgroundColor: "transparent", borderRadius: 10, overflow: "hidden" }]}>
                <VideoWrapper
                    style={{ height: 200, width: 250 }}
                    cornerProps={{ height: 200, width: 250 }}
                    videoProps={{
                        source: { uri: videoUri },
                        controls: true,
                        resizeMode: "cover",
                    }}
                />
                <TouchableOpacity
                    onPress={() => {
                        disableFloatingWidget();
                        setMiniPlayerVisible(false);
                    }}
                    style={{
                        position: "absolute",
                        top: 5,
                        right: 10,
                        backgroundColor: darkTheme.black,
                        borderRadius: 30,
                        height: 25,
                        width: 25,
                        alignItems: "center",
                        justifyContent: "center",
                    }}
                >
                    <Text style={{ color: darkTheme.white, fontSize: 14, fontWeight: "bold", textAlign: "center" }}>X</Text>
                </TouchableOpacity>
            </Animated.View>
        </PanGestureHandler>
    );
};

export default MiniPlayer;
