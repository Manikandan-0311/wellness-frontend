import React from 'react';
import { View, Text, Modal, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import LottieView from 'lottie-react-native';
import { useTranslation } from 'react-i18next';

const { width } = Dimensions.get('window');

const CustomAlert = ({ visible, heading, content, onYesPress, onNoPress, videoData, cancel, register }) => {
    const { t } = useTranslation();
    return (
        <Modal
            visible={visible}
            transparent
            animationType="fade"
            onRequestClose={() => { }}
        >
            <View style={styles.container}>
                <View style={styles.alertCard}>
                    <LottieView
                        source={videoData}
                        autoPlay
                        loop={true}
                        style={styles.animation}
                    />
                    <Text style={[styles.heading, { display: heading == null ? 'none' : 'flex' }]}>🚫 {heading}</Text>
                    <Text style={styles.content}>{content}</Text>

                    <View style={[styles.buttonContainer, { justifyContent: cancel == null ? 'center' : 'space-between' }]}>
                        <TouchableOpacity onPress={onNoPress} style={[styles.button, styles.noButton, { display: cancel == null ? 'none' : 'flex' }]}>
                            <Text style={styles.buttonText}>{cancel}</Text>
                        </TouchableOpacity>

                        <TouchableOpacity onPress={onYesPress} style={[styles.button, styles.yesButton]}>
                            <Text style={styles.buttonText}>{register}</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </Modal>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.4)',
    },
    alertCard: {
        backgroundColor: 'rgba(255,255,255,0.95)',
        padding: 25,
        borderRadius: 20,
        width: width * 0.8,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
        elevation: 10,
        justifyContent: 'center',
        alignSelf: 'center',
    },
    animation: {
        width: 90,
        height: 90,
        marginBottom: 10,
    },
    heading: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#222',
        marginBottom: 10,
        textAlign: 'center',
    },
    content: {
        fontSize: 15,
        color: '#444',
        fontStyle: 'italic',
        textAlign: 'center',
        marginBottom: 25,
    },
    buttonContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '100%',
    },
    button: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 10,
        paddingHorizontal: 12,
        borderRadius: 8,
        width: '48%',
    },
    yesButton: {
        backgroundColor: '#068ade',
    },
    noButton: {
        backgroundColor: '#d9534f',
    },
    buttonText: {
        color: 'white',
        fontWeight: '600',
        marginLeft: 6,
    },
});

export default CustomAlert;