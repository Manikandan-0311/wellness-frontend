import React, { useContext } from 'react';
import { ActivityIndicator, Image, View } from "react-native";
import { Modal, Portal, Text, Card } from "react-native-paper";
import { sharedTheme } from '../Theme/Themes';
import FastImage from 'react-native-fast-image';
import LottieView from 'lottie-react-native';
const ProgressBar = (value, string) => {

    const dismiss = () => {
        return false
    }

    if (value === true) {
        return (
            <Modal
                visible={true}
                onDismiss={() => { dismiss() }}
                style={{ backgroundColor: 'rgba(0,0,0,0.6)' }}
            // contentContainerStyle={{ alignSelf: 'center', justifyContent: 'center', backgroundColor: 'rgba(0,0,0,0.2)' }}
            >
                {/* <Card style={{ width: 500, height: 500, backgroundColor: 'transparent', alignItems: 'center', justifyContent: 'center' }}>
                        <FastImage source={require('../Images/progressBar.gif')} style={{ height: 300, width: 300, backgroundColor: 'transparent' }} resizeMode='cover' />
                        <Text style={{ color: sharedTheme.black, marginTop: 5, fontWeight: 'bold', textAlign: 'center', fontFamily: 'Poppins-Bold' }}>{string}...</Text>
                    </Card> */}
                <View style={{ alignSelf: 'center', width: 180, justifyContent: 'center' }}>
                    <View position="absolute" width={'100%'} height={180} justifyContent="center">
                        <LottieView
                            source={require('../Utils/LottieAnimations/progressBar.json')}
                            autoPlay
                            loop
                            style={{ height: 250, width: 250, alignSelf: 'center' }}
                        />
                        <Text style={{ color: sharedTheme.white, marginTop: 5, fontWeight: 'bold', textAlign: 'center', fontFamily: 'Poppins-Bold', fontSize:30 }}>{string}...</Text>
                    </View>
                </View>
            </Modal>
        )
    }
    return null;
}

module.exports = ProgressBar