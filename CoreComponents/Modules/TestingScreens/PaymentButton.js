// import React, { useState } from 'react';
// import { View, Button, Alert } from 'react-native';
// import { CardField, useStripe } from '@stripe/stripe-react-native';

// const PaymentScreen = ({ route }) => {
//   const [cardDetails, setCardDetails] = useState({});
//   const { confirmPayment } = useStripe();

//   const handlePayPress = async () => {
//     if (!cardDetails.complete) {
//       Alert.alert("Card Error", "Please enter complete card details.");
//       return;
//     }

//     const { error, paymentIntent } = await confirmPayment(route.params.clientSecret, {
//       paymentMethodType: 'Card',
//       paymentMethodData: {
//         billingDetails: {
//           email: 'stunner@gmail.com',
//         },
//       },
//     });

//     if (error) {
//       console.error('Payment Confirmation Error', error);
//       Alert.alert("Payment Failed", error.message);
//     } else if (paymentIntent) {
//       console.log('Payment successful', paymentIntent);
//       Alert.alert("Success", "Payment completed successfully!");
//     }
//   };

//   return (
//     <View style={{ padding: 20 }}>
//       <CardField
//         postalCodeEnabled={false}
//         placeholder={{
//           number: '4242 4242 4242 4242',
//         }}
//         cardStyle={{
//           backgroundColor: '#FFFFFF',
//           textColor: '#000000',
//         }}
//         style={{
//           height: 50,
//           marginVertical: 30,
//         }}
//         onCardChange={(cardDetails) => setCardDetails(cardDetails)}
//       />
//       <Button onPress={handlePayPress} title="Pay Now" />
//     </View>
//   );
// };

// export default PaymentScreen;


// import React, { useState } from 'react';
// import { View, Button, Alert, Text, ActivityIndicator } from 'react-native';
// import { CardField, useStripe } from '@stripe/stripe-react-native';
// import { initPaymentSheet, presentPaymentSheet } from '@stripe/stripe-react-native';


// const PaymentScreen = ({ route }) => {
//   const [cardDetails, setCardDetails] = useState({});
//   const [loading, setLoading] = useState(false);
//   const { confirmPayment } = useStripe();

//   const { clientSecret, planName, planPrice, userEmail } = route.params;

//   const handlePayPress = async () => {
//     if (!cardDetails.complete) {
//       Alert.alert("Card Error", "Please enter complete card details.");
//       return;
//     }

//     setLoading(true);
//     try {
//       const { error, paymentIntent } = await confirmPayment(clientSecret, {
//         paymentMethodType: 'Card',
//         paymentMethodData: {
//           billingDetails: {
//             email: userEmail,
//           },
//         },
//       });

//       if (error) {
//         console.error('Payment Confirmation Error', error);
//         Alert.alert("Payment Failed", error.message);
//       } else if (paymentIntent) {
//         console.log('Payment successful', paymentIntent);
//         Alert.alert("Success", `Payment for ${planName} completed successfully!`);
//         // You can navigate to a success screen or update backend here
//       }
//     } catch (err) {
//       console.error('Unexpected error', err);
//       Alert.alert("Error", "Something went wrong.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <View style={{ padding: 20 }}>
//       <Text style={{ fontSize: 20, fontWeight: 'bold', marginBottom: 10, color:'black' }}>
//         Subscribe to: {planName}
//       </Text>
//       <Text style={{ fontSize: 16, marginBottom: 20, color:'black' }}>
//         Amount: {planPrice}
//       </Text>

//       <CardField
//         postalCodeEnabled={false}
//         placeholder={{
//           number: '4242 4242 4242 4242',
//         }}
//         cardStyle={{
//           backgroundColor: '#FFFFFF',
//           textColor: '#000000',
//           placeholderColor: 'gray'
//         }}
//         style={{
//           height: 50,
//           marginVertical: 30,
//         }}
//         onCardChange={(cardDetails) => setCardDetails(cardDetails)}
//       />

//       {loading ? (
//         <ActivityIndicator size="large" color="#0000ff" />
//       ) : (
//         <Button onPress={handlePayPress} title="Pay Now" />
//       )}
//     </View>
//   );
// };

// export default PaymentScreen;

import React from 'react';
import { View, Text } from 'react-native';

const PaymentScreen = () => {
    return (
        <View style={{ padding: 20 }}>
            <Text>Payment features are currently disabled.</Text>
        </View>
    );
};

export default PaymentScreen;