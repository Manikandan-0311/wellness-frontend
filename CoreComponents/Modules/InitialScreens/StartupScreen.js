import React, { useState, useEffect, useRef } from "react";
import { StatusBar, View, Image, TouchableOpacity, Animated, Easing, Dimensions, StyleSheet, useColorScheme, useWindowDimensions } from 'react-native';
import { Provider } from "@ant-design/react-native";
import beamLogo from '../../Images/beamLogo.png'
import { useNavigation } from "@react-navigation/native";
import { useTheme } from "../../ContextProviders/ThemeContext";
import { Text } from "react-native-paper";
import beamLogoDeepAqua from '../../Images/beamLogoDeepAqua.png'
import beamLogoHeartPiece from '../../Images/beamLogoHeartPiece.png'
import beamLogoHeartPieceWhite from '../../Images/beamLogoHeartPieceWhite.png'
import beamLogoAshGray from '../../Images/beamLogoAshGray.png'
import beamLogoDullLavendar from '../../Images/beamLogoDullLavendar.png'
import beamLogoBlondeYellow from '../../Images/beamLogoBlondeYellow.png'
import { lightTheme, darkTheme, sharedTheme } from "../../Theme/Themes";
import SplashScreen1 from '../../Images/SplashScreen1.gif'
import FastImage from "react-native-fast-image";

const LOGO_SCALE = 0.60;
const logoWidth = Dimensions.get('window').width * LOGO_SCALE;
const logoHeight = logoWidth;


// const StartupScreen = () => {
//     const navigation = useNavigation();
//     const { width, height } = Dimensions.get('window');
//     const { theme, toggleTheme } = useTheme();
//     const IMAGE_SCALE = 2;
//     const topImageWidth = (width * IMAGE_SCALE) + 20;
//     const topImageHeight = topImageWidth * (556 / 540);
//     const bottomImageHeight = topImageWidth * (556 / 540);
//     const textOpacity = useRef(new Animated.Value(0)).current;
//     const logoOpacity = useRef(new Animated.Value(0)).current;
//     const textPosition = useRef(new Animated.Value(0)).current;
//     const topLeft = useRef(new Animated.ValueXY({ x: -topImageWidth, y: -topImageHeight })).current;
//     const topRight = useRef(new Animated.ValueXY({ x: width, y: -topImageHeight })).current;
//     const bottomLeft = useRef(new Animated.ValueXY({ x: -topImageWidth, y: height })).current;
//     const bottomRight = useRef(new Animated.ValueXY({ x: width, y: height })).current;
//     // const timer = setTimeout(() => {
//     //     // navigation.navigate('LoginScreen');
//     //     console.log('done')
//     // }, 3500);

//     const theme1 = useColorScheme();
//     const isDarkTheme = theme1 === 'dark';

//     useEffect(() => {
//         // Trigger the animation on component mount
//         // handleSplashAnimation();
//         handleBounceAnimation();
//         // timer;
//     }, []);

//     const handleSplashAnimation = () => {
//         Animated.sequence([
//             Animated.timing(scale, {
//                 toValue: 0.5,
//                 duration: 3000,
//                 useNativeDriver: true,
//             }),
//             Animated.timing(opacity, {
//                 toValue: 0,
//                 duration: 300,
//                 useNativeDriver: true,
//             }),
//         ]).start(() => {

//             // Step 3: Animate the reverse transformation
//             Animated.sequence([
//                 // Fade in the new image
//                 Animated.timing(opacity, {
//                     toValue: 1,
//                     duration: 300,
//                     useNativeDriver: true,
//                 }),
//                 // Scale up the image to original size
//                 Animated.timing(scale, {
//                     toValue: 1,
//                     duration: 300,
//                     useNativeDriver: true,
//                 }),
//                 // Reset rotation to 0 degrees
//                 // Animated.timing(rotate, {
//                 //     toValue: -360, 
//                 //     duration: 300,
//                 //     useNativeDriver: true,
//                 // }),
//             ]).start();
//         });
//     }

//     const textTranslateY = textPosition.interpolate({
//         inputRange: [0, 1],
//         outputRange: [(height / 2), (height / 2)], // Start above the logo, move below lavender/gray squares
//     });

//     const handleBounceAnimation = () => {
//         // Final positions for forming the square in the center
//         const centerX = (width - topImageWidth) / 2; // Horizontal center of the screen
//         const topFinalY = (height - (topImageHeight + bottomImageHeight)) / 2; // Top of the center square
//         const bottomFinalY = topFinalY + topImageHeight; // Bottom of the center square

//         // Adjust horizontal offsets for the final positions
//         const leftFinalX = centerX - topImageWidth / 2; // Offset to the left for left images
//         const rightFinalX = centerX + topImageWidth / 2; // Offset to the right for right images
//         const finalTextY = bottomFinalY + 15; // 15 is the margin below the images

//         // Animate images to form a square
//         // Animated.parallel([
//         //     Animated.timing(topLeft, {
//         //         toValue: { x: leftFinalX, y: topFinalY },
//         //         duration: 1500,
//         //         useNativeDriver: false,
//         //     }),
//         //     Animated.timing(topRight, {
//         //         toValue: { x: rightFinalX, y: topFinalY },
//         //         duration: 1500,
//         //         useNativeDriver: false,
//         //     }),
//         //     Animated.timing(bottomLeft, {
//         //         toValue: { x: leftFinalX, y: bottomFinalY },
//         //         duration: 1500,
//         //         useNativeDriver: false,
//         //     }),
//         //     Animated.timing(bottomRight, {
//         //         toValue: { x: rightFinalX, y: bottomFinalY },
//         //         duration: 1500,
//         //         useNativeDriver: false,
//         //     }),
//         // ]).start(() => {
//         //     // Fade in the logo
//         //     Animated.timing(logoOpacity, {
//         //         toValue: 1,
//         //         duration: 500,
//         //         useNativeDriver: true,
//         //     }).start(() => { });
//         //     // navigation.reset({
//         //     //     index: 0,
//         //     //     routes: [{ name: 'LoginScreen' }],
//         //     // }); 
//         // });
//         Animated.timing(logoOpacity, {
//             toValue: 1,
//             duration: 2000,
//             useNativeDriver: true,
//         }).start(() => {
//             navigation.reset({
//                 index: 0,
//                 // routes: [{ name: 'LoginScreen' }],
//             });
//         });
//     };

//     return (
//         <Provider>
//             <StatusBar backgroundColor={isDarkTheme ? darkTheme.statusBar : lightTheme.statusBar} />

//             <View style={{ height: '100%', width: '100%', backgroundColor: isDarkTheme ? darkTheme.background : lightTheme.background }}>
//                 <View style={styles.container}>
//                     {/* Top Left Image */}
//                     <Animated.Image
//                         source={SplashScreen1} // Replace with your actual image path
//                     // style={[
//                     //     styles.imageYellow,
//                     //     {
//                     //         transform: topLeft.getTranslateTransform(),
//                     //         width: topImageWidth,
//                     //         height: topImageHeight,
//                     //     },
//                     // ]}
//                     />
//                     {/* Top Right Image */}
//                     {/* <Animated.Image
//                         source={beamLogoDeepAqua} 
//                         style={[
//                             styles.imageAqua,
//                             {
//                                 transform: topRight.getTranslateTransform(),
//                                 width: topImageWidth,
//                                 height: topImageHeight,
//                             },
//                         ]}
//                     /> */}
//                     {/* Bottom Left Image */}
//                     {/* <Animated.Image
//                         source={beamLogoDullLavendar} // Replace with your actual image path
//                         style={[
//                             styles.imageLavendar,
//                             {
//                                 transform: bottomLeft.getTranslateTransform(),
//                                 width: topImageWidth,
//                                 height: bottomImageHeight,
//                             },
//                         ]}
//                     /> */}
//                     {/* Bottom Right Image */}
//                     {/* <Animated.Image
//                         source={beamLogoAshGray} // Replace with your actual image path
//                         style={[
//                             styles.imageGray,
//                             {
//                                 transform: bottomRight.getTranslateTransform(),
//                                 width: topImageWidth,
//                                 height: bottomImageHeight,
//                             },
//                         ]}
//                     /> */}
//                     {/* Center Logo */}

//                     {/* <Animated.Image
//                         source={isDarkTheme ? beamLogoHeartPieceWhite : beamLogoHeartPiece} // Replace with your actual logo path
//                         style={[
//                             styles.logo,
//                             {
//                                 opacity: logoOpacity,
//                                 width: logoWidth,
//                                 height: logoHeight,
//                             },
//                         ]}
//                     /> */}
//                 </View>
//                 {/* <Animated.Text
//                     accessible
//                     accessibilityLabel="Beam your thoughts into Calm and let Meditation Moments light up your Headspace with clarity and peace."
//                     accessibilityRole="text"
//                     style={[
//                         styles.text,
//                         {
//                             opacity: textOpacity,
//                             transform: [{ translateY: textTranslateY }],
//                         },
//                     ]}
//                 >
//                     Beam your thoughts into Calm and let Meditation Moments light up your Headspace with clarity and peace.
//                 </Animated.Text> */}
//                 {/* <Text accessible accessibilityLabel="Beam your thoughts into Calm and let Meditation Moments light up your Headspace with clarity and peace." accessibilityRole="text" style={{ fontWeight: 'bold', color: 'black', textAlign: 'center', fontSize: 15, alignItems: 'center',position:'absolute' }}>Beam your thoughts into Calm and let Meditation Moments light up your Headspace with clarity and peace.</Text> */}

//             </View>
//             {/* <View style={{ backgroundColor: 'red', width: '100%', position: 'absolute',padding:15, top:Dimensions.get('screen').height/1.3}}>
//                 <Text accessible accessibilityLabel="Beam your thoughts into Calm and let Meditation Moments light up your Headspace with clarity and peace." accessibilityRole="text" style={{ fontWeight: 'bold', color: 'black', textAlign: 'center', fontSize: 15, alignItems: 'center' }}>Beam your thoughts into Calm and let Meditation Moments light up your Headspace with clarity and peace.</Text>
//             </View> */}
//         </Provider >

//     );
// };

// const styles = StyleSheet.create({
//     container: {
//         // flex: 1,
//         // backgroundColor: '#FFF',
//         height: '100%',
//         width: '100%'
//     },
//     imageGray: {
//         position: 'absolute',
//         resizeMode: 'stretch',
//         borderBottomRightRadius: 5
//     },
//     imageYellow: {
//         position: 'absolute',
//         resizeMode: 'stretch',
//         borderTopLeftRadius: 5
//     },
//     imageLavendar: {
//         position: 'absolute',
//         resizeMode: 'stretch',
//         borderBottomLeftRadius: 5
//     },
//     imageAqua: {
//         position: 'absolute',
//         resizeMode: 'stretch',
//         borderTopRightRadius: 5
//     },
//     text: {
//         fontWeight: 'bold',
//         color: 'black',
//         textAlign: 'center',
//         fontSize: 15,
//         marginHorizontal: 10,
//     },
//     logo: {
//         position: 'absolute',
//         alignSelf: 'center', // Centers horizontally
//         top: Dimensions.get('window').height / 2, // Moves to vertical center
//         transform: [{ translateY: -(logoHeight / 2) }],
//         justifyContent: 'center'
//     },
// });

// export default StartupScreen;



const StartupScreen = ({ navigation }) => {
    const { height, width } = useWindowDimensions();
    useEffect(() => {
        const timer = setTimeout(() => {
            navigation.reset({
                index: 0,
                routes: [{ name: 'LoginScreen' }],
            });
        }, 5000);

        return () => clearTimeout(timer);
    }, [navigation]);

    return (
        <View style={{ height, width, alignSelf: 'center', justifyContent: 'center' }}>
            <FastImage
                source={require("../../Images/SplashScreen1.gif")}
                style={{ height: '100%', width: '100%' }}
                resizeMode='cover'/>
        </View>
    );
};


export default StartupScreen;