import React, { useState } from 'react';
import { View, Text, Modal, StyleSheet, TouchableOpacity, Dimensions, TextInput } from 'react-native';
import LottieView from 'lottie-react-native';

const { width } = Dimensions.get('window');

const PromoCode = ({ visible, heading, content, onYesPress, onNoPress, promoCode, setPromoCode }) => {
    const [error, setError] = useState(false);

    return (
        <Modal
            visible={visible}
            transparent
            animationType="fade"
            onRequestClose={() => { onNoPress }}
        >
            <View style={styles.container}>
                <View style={styles.alertCard}>

                    <Text style={styles.heading}>{heading}</Text>
                    <Text style={styles.content}>{content}</Text>
                    {error && (
                        <Text style={styles.content1}>Promo code cannot be empty!!</Text>
                    )}
                    <TextInput
                        value={promoCode}
                        onChangeText={(text) => {
                            setPromoCode(text)
                            setError(false)
                        }}
                        placeholder="BEAM20"
                        placeholderTextColor={'lightgray'}
                        style={{
                            borderWidth: 1,
                            borderColor: '#ccc',
                            padding: 10,
                            marginBottom: 15,
                            borderRadius: 8,
                            marginTop: -15,
                            width: '80%',
                            color: 'black'
                        }}
                    />

                    <View style={styles.buttonContainer}>
                        <TouchableOpacity onPress={onNoPress} style={[styles.button, styles.noButton]}>
                            <Text style={styles.buttonText}>Continue with Payment</Text>
                        </TouchableOpacity>

                        <TouchableOpacity onPress={() => {
                            if (promoCode.trim() === '') {
                                setError(true);
                                return;
                            }
                            onYesPress();
                        }} style={[styles.button, styles.yesButton]}>
                            <Text style={styles.buttonText}>Apply</Text>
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
        backgroundColor: 'rgba(255,255,255,0.99)',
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
    content1: {
        fontSize: 14,
        color: 'red',
        fontStyle: 'italic',
        textAlign: 'center',
        marginBottom: 25,
        marginTop: -15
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
        fontWeight: 'bold',
        textAlign: 'center'
    },
});

export default PromoCode;