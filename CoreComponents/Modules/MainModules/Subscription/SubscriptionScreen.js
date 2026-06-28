import React, { useState, useEffect } from "react";
import { Carousel, Flex, Provider } from '@ant-design/react-native';
import { View, FlatList, Dimensions, Image, ScrollView, useWindowDimensions, ImageBackground } from "react-native";
import { Card, Text, Button } from "react-native-paper";
import { Icon } from '@ant-design/react-native';
import * as Animatable from 'react-native-animatable';
import { useColorScheme } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { useTheme } from "../../../ContextProviders/ThemeContext";
import { darkTheme, lightTheme } from "../../../Theme/Themes";
import LottieView from "lottie-react-native";
import PromoCode from "../../TestingScreens/PromoCode";
import { Api, getAxiosWithoutHeader, postAxiosWithHeader } from "../../../Networks/API";
import { handleApiError } from "../../../Utils/HandleAPIErrors";
import { t } from "i18next";

// const plans = [
//     {
//         name: "Spark",
//         price: "₹199/mo",
//         features: ["HD Videos"],
//         bestValue: false,
//         bgColour: '#FFE082',
//         btnColour: '#FFA000',
//         txtColour: '#333333',
//         icon: 'thunderbolt',
//         lottie: 'spark'
//     },
//     {
//         name: "Flame",
//         price: "₹299/mo",
//         features: ["HD Videos", "Download Access"],
//         bestValue: false,
//         bgColour: '#FF8A65',
//         btnColour: '#D84315',
//         txtColour: '#ffffff',
//         icon: 'fire',
//         lottie: 'flame'
//     },
//     {
//         name: "Blaze",
//         price: "₹499/mo",
//         features: ["HD Videos", "Download Access", "New Content Weekly", "Priority Support"],
//         bestValue: true,
//         bgColour: '#D32F2F',
//         btnColour: '#B71C1C',
//         txtColour: '#ffffff',
//         icon: 'rocket',
//         lottie: 'blaze'
//     },
// ];

// const allFeatures = [
//     "HD Videos",
//     "Download Access",
//     "New Content Weekly",
//     "Priority Support",
// ];

const SubscriptionScreen = () => {
    const { theme } = useTheme();
    const themeMode = useColorScheme();
    const isDark = themeMode === "dark";
    const navigation = useNavigation();
    const windowWidth = Dimensions.get("window").width;
    const [modal, setShowModal] = useState(false)
    const [selectedPlan, setSelectedPlan] = useState('')
    const [selectedPrice, setSelectedPrice] = useState('')
    const { height, width } = useWindowDimensions();
    const windowDimensions = Dimensions.get("window");
    const [loading, setLoading] = useState(true);
    const [dimensions, setDimensions] = useState({ window: windowDimensions });
    const [promoCode, setPromoCode] = useState('');

    useEffect(() => {
        fetchSubscriptionProducts();
    }, []);

    const renderPlanCard = ({ item }) => {
        return (
            <Card
                style={{
                    margin: 10,
                    padding: 16,
                    width: windowWidth * 0.85,
                    alignSelf: "center",
                    backgroundColor: item.bgColour,
                    borderRadius: 16,
                    elevation: 5,
                    height: '90%',
                }}
            >
                <Text style={{ fontSize: 22, fontWeight: "bold", marginBottom: 8, color: item.txtColour }}>
                    {item.name}
                </Text>
                <Text style={{ fontSize: 18, marginBottom: 12, color: item.txtColour }}>{item.price}</Text>

                {item.features.map((feature, idx) => (
                    <Text key={idx} style={{ fontSize: 14, marginBottom: 4, color: item.txtColour }}>
                        ✅ {feature}
                    </Text>
                ))}

                <Button
                    mode="contained"
                    onPress={() => console.log("Subscribe to", item.name)}
                    style={{ backgroundColor: item.btnColour, borderRadius: 10, }}
                >
                    Subscribe
                </Button>
            </Card>
        );
    };

    // const renderComparisonTable = () => {
    //     return (
    //         <View
    //             style={{
    //                 marginTop: 20,
    //                 paddingHorizontal: 10,
    //                 backgroundColor: darkTheme.background,
    //                 padding: 10,
    //                 borderRadius: 15,
    //                 margin: 8,
    //                 borderWidth: 1,
    //                 borderColor: 'white'
    //             }}
    //         >
    //             <Text style={{ fontSize: 18, fontWeight: "bold", marginBottom: 10 }}>
    //                 Plan Comparison
    //             </Text>

    //             <View style={{ flexDirection: "row", borderBottomWidth: 1, paddingBottom: 5, borderBottomColor: 'white' }}>
    //                 <Text style={{ flex: 2 }}>Features</Text>
    //                 <Text style={{ flex: 1, textAlign: "center" }}>Spark</Text>
    //                 <Text style={{ flex: 1, textAlign: "center" }}>Flame</Text>
    //                 <Text style={{ flex: 1, textAlign: "center" }}>Blaze</Text>
    //             </View>

    //             {allFeatures.map((feature, index) => (
    //                 <View
    //                     key={index}
    //                     style={{
    //                         flexDirection: "row",
    //                         paddingVertical: 8,
    //                         borderBottomWidth: index === allFeatures.length - 1 ? 0 : 0.5,
    //                         borderBottomColor: 'white'
    //                     }}
    //                 >
    //                     <Text style={{ flex: 2 }}>{feature}</Text>
    //                     {[0, 1, 2].map((planIndex) => {
    //                         const included = plans[planIndex].features.includes(feature);
    //                         return (
    //                             <Text
    //                                 key={planIndex}
    //                                 style={{
    //                                     flex: 1,
    //                                     textAlign: "center",
    //                                     color: included ? "green" : "red",
    //                                 }}
    //                             >
    //                                 {included ? "✓" : "✕"}
    //                             </Text>
    //                         );
    //                     })}
    //                 </View>
    //             ))}
    //         </View>
    //     );
    // };

    // const plans = [
    //     {
    //         name: "Spark",
    //         price: "₹199/mo",
    //         description: "Get started with HD streaming and enjoy curated beginner-friendly content.",
    //         features: [
    //             "HD Video Streaming",
    //             "Access to Selected Courses",
    //             "Ad-Free Experience (Limited)"
    //         ],
    //         bestValue: false,
    //         bgColour: "#E3F2FD",        // Light blue
    //         btnColour: "#1E88E5",       // Medium blue
    //         txtColour: "#0D47A1",       // Dark blue text
    //         icon: "zap",                // Updated icon for modern style
    //         lottie: "spark"
    //     },
    //     {
    //         name: "Flame",
    //         price: "₹299/mo",
    //         description: "Expand your learning with downloads and full course access.",
    //         features: [
    //             "HD Video Streaming",
    //             "Full Course Access",
    //             "Download for Offline Use",
    //             "Ad-Free Experience"
    //         ],
    //         bestValue: false,
    //         bgColour: "#FFF3E0",        // Light orange
    //         btnColour: "#FB8C00",       // Vibrant orange
    //         txtColour: "#BF360C",       // Dark burnt orange text
    //         icon: "fire",
    //         lottie: "flame"
    //     },
    //     {
    //         name: "Blaze",
    //         price: "₹499/mo",
    //         description: "Unlock everything — including priority support and weekly content updates.",
    //         features: [
    //             "HD Video Streaming",
    //             "Unlimited Downloads",
    //             "Exclusive Weekly Content",
    //             "Priority Customer Support",
    //             "Certificate of Completion"
    //         ],
    //         bestValue: true,
    //         bgColour: "#FCE4EC",        // Light pink
    //         btnColour: "#D81B60",       // Bold pink/magenta
    //         txtColour: "#880E4F",       // Deep rose text
    //         icon: "rocket",
    //         lottie: "blaze"
    //     }
    // ];

    // const allFeatures = [
    //     "HD Video Streaming",
    //     "Access to Selected Courses",
    //     "Full Course Access",
    //     "Download for Offline Use",
    //     "Unlimited Downloads",
    //     "Exclusive Weekly Content",
    //     "Priority Customer Support",
    //     "Certificate of Completion",
    //     "Ad-Free Experience"
    // ];

    const fetchSubscriptionProducts = async () => {
        setLoading(true)

        try {
            const response = await getAxiosWithoutHeader(Api.baseUrl, Api.subscriptionProducts);
            const data = response.data;
            if (data.success == true) {
                console.log(data)
            } else {
            }
        } catch (error) {
            setLoading(false);
            handleApiError(error, t)
        }


    }

    const plans = [
        {
            name: "Spark",
            price: "₹199/mo",
            description: "Start your yoga journey with essential guided sessions and a calming experience.",
            features: [
                "HD Video & Audio Sessions",
                "Beginner Yoga Routines",
                "1 Language Option",
                "Basic Reminder Setup",
                "Limited Offline Access"
            ],
            bestValue: false,
            bgColour: "#E0F7FA",        // Light aqua
            btnColour: "#00ACC1",       // Teal
            txtColour: "#006064",       // Deep teal text
            icon: "leaf",
            lottie: "spark"
        },
        {
            name: "Flame",
            price: "₹299/mo",
            description: "Deepen your practice with offline downloads and multilingual support.",
            features: [
                "HD Video & Audio Sessions",
                "All-Level Programs",
                "Multi-Language Support",
                "Advanced Reminder Setup",
                "Download for Offline Use",
                "Ad-Free Experience"
            ],
            bestValue: false,
            bgColour: "#FFF8E1",        // Light warm yellow
            btnColour: "#FFB300",       // Amber
            txtColour: "#E65100",       // Burnt orange
            icon: "sun",
            lottie: "flame"
        },
        {
            name: "Blaze",
            price: "₹499/mo",
            description: "Unlock the full yoga library with exclusive content, expert sessions, and certification.",
            features: [
                "Everything in Flame",
                "Unlimited Downloads",
                "New Sessions Weekly",
                "Live Expert Workshops",
                "Personalized Routines",
                "Certificate of Completion",
                "Priority Support"
            ],
            bestValue: true,
            bgColour: "#FCE4EC",        // Light pink
            btnColour: "#D81B60",       // Bold magenta
            txtColour: "#880E4F",       // Deep rose
            icon: "lotus",              // Custom or themed icon
            lottie: "blaze"
        }
    ];

    const allFeatures = [
        "HD Video & Audio Sessions",
        "Beginner Yoga Routines",
        "All-Level Programs",
        "1 Language Option",
        "Multi-Language Support",
        "Basic Reminder Setup",
        "Advanced Reminder Setup",
        "Download for Offline Use",
        "Unlimited Downloads",
        "Ad-Free Experience",
        "New Sessions Weekly",
        "Live Expert Workshops",
        "Personalized Routines",
        "Certificate of Completion",
        "Priority Support"
    ];

    const renderComparisonTable = () => {
        return (
            <View
                style={{
                    marginTop: 20,
                    paddingHorizontal: 10,
                    backgroundColor: darkTheme.background,
                    padding: 12,
                    borderRadius: 15,
                    margin: 8,
                    borderWidth: 1,
                    borderColor: '#ffffff40',
                }}
            >
                <Text
                    style={{
                        fontSize: 20,
                        fontWeight: "bold",
                        marginBottom: 12,
                        color: "#FFFFFF",
                        textAlign: "center",
                    }}
                >
                    Beam Plan Comparison
                </Text>

                {/* Header Row */}
                <View style={{ flexDirection: "row", borderBottomWidth: 1, paddingBottom: 6, borderBottomColor: '#ffffff70' }}>
                    <Text style={{ flex: 2, fontWeight: "600", color: "#CCCCCC" }}>Features</Text>
                    <Text style={{ flex: 1, textAlign: "center", fontWeight: "600", color: "#CCCCCC" }}>Spark</Text>
                    <Text style={{ flex: 1, textAlign: "center", fontWeight: "600", color: "#CCCCCC" }}>Flame</Text>
                    <Text style={{ flex: 1, textAlign: "center", fontWeight: "600", color: "#CCCCCC" }}>Blaze</Text>
                </View>

                {/* Feature Rows */}
                {allFeatures.map((feature, index) => (
                    <View
                        key={index}
                        style={{
                            flexDirection: "row",
                            paddingVertical: 8,
                            borderBottomWidth: index === allFeatures.length - 1 ? 0 : 0.5,
                            borderBottomColor: '#ffffff30',
                        }}
                    >
                        <Text style={{ flex: 2, color: "#DDDDDD" }}>{feature}</Text>
                        {[0, 1, 2].map((planIndex) => {
                            const included = plans[planIndex].features.includes(feature);
                            return (
                                <Text
                                    key={planIndex}
                                    style={{
                                        flex: 1,
                                        textAlign: "center",
                                        color: included ? "#4CAF50" : "#F44336",
                                        fontWeight: "600",
                                        fontSize: 16,
                                    }}
                                >
                                    {included ? "✓" : "✕"}
                                </Text>
                            );
                        })}
                    </View>
                ))}
            </View>
        );
    };

    const lottieAnimations = {
        spark: require('../../../Utils/LottieAnimations/spark.json'),
        flame: require('../../../Utils/LottieAnimations/flame.json'),
        blaze: require('../../../Utils/LottieAnimations/blaze.json'),
    };

    const checkPromoAndContinuePayment = () => {

        navigation.navigate('PaymentButton', {
            'clientSecret': 'pi_3RYoNQPiHh0Fdal70uGp6zns_secret_pNyt2cjgxqzGuNVcjoK8x2LUr',
            'planName': selectedPlan,
            'planPrice': selectedPrice,
            'userEmail': 'eazibiztestmobile@gmail.com',
            'ephemeralKey': 'ek_test_YWNjdF8xUldyWHRQaUhoMEZkYWw3LEg3VmNuTldVRTNPVWNyWUZ1ZUJ6bjhUWm5hUkw5d1o_00oF8cdxCb',
        })
    }

    const PlanCard = ({ plan }) => {
        const animationSource = lottieAnimations[plan.lottie];
        // console.log(animationSource)

        return (
            // <Animatable.View animation='rotate' delay={300} duration={1200}>
            <View>
                <Card
                    style={{
                        margin: 10,
                        padding: 16,
                        minWidth: 190,
                        maxHeight: '100%',
                        alignSelf: 'center',
                        backgroundColor: plan.bgColour,
                        borderRadius: 16,
                        elevation: 5,
                        borderWidth: plan.bestValue ? 4 : 0,
                        borderColor: plan.bestValue ? '#FFD700' : 'transparent',
                        // transform: plan.bestValue ? [{ scale: 1.05 }] : [],
                    }}
                >
                    <View style={{ flex: 1 }}>
                        <View style={{ flexGrow: 1 }}>
                            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}>
                                {/* <Icon name={plan.icon} size="md" color={plan.txtColour} style={{ marginRight: 8 }} /> */}
                                <LottieView
                                    source={animationSource}
                                    autoPlay
                                    loop
                                    style={{
                                        width: 80,
                                        height: 70,
                                        marginLeft: plan.lottie === 'blaze' ? -15 : -20,
                                        marginRight: -15,
                                        marginBottom: 15,
                                    }}
                                />
                                <Text style={{ fontSize: 23, fontWeight: 'bold', color: plan.txtColour, marginLeft: plan.lottie === 'blaze' ? 10 : 0 }}>
                                    {plan.name}
                                </Text>
                            </View>
                            {plan.bestValue && (
                                <Text
                                    style={{
                                        backgroundColor: 'gold',
                                        color: '#000',
                                        fontWeight: 'bold',
                                        paddingHorizontal: 8,
                                        paddingVertical: 4,
                                        alignSelf: 'flex-start',
                                        borderRadius: 8,
                                        marginBottom: 10,
                                        marginTop: -10
                                    }}
                                >
                                    Best Value
                                </Text>
                            )}

                            <Text style={{ fontSize: 19, color: plan.txtColour, marginBottom: 10, fontWeight: 'bold' }}>
                                {plan.price}
                            </Text>

                            {plan.features.map((feature, idx) => (
                                <Text key={idx} style={{ fontSize: 16, marginBottom: 4, color: plan.txtColour, marginLeft: 20, marginTop: 2 }}>
                                    ✅ {feature}
                                </Text>
                            ))}
                        </View>

                        <View style={{ marginBottom: 10, marginTop: 10 }}>
                            <Button
                                mode="contained"
                                onPress={() => {
                                    setShowModal(true);
                                    setSelectedPlan(plan.name)
                                    setSelectedPrice(plan.price)
                                }}
                                style={{
                                    backgroundColor: plan.btnColour,
                                    borderRadius: 10,
                                }}
                                labelStyle={{
                                    color: 'white', fontWeight: 'bold', textShadowColor: 'black',
                                    textShadowOffset: { width: 2, height: 2 },
                                    textShadowRadius: 1,
                                }}
                            >
                                SUBSCRIBE
                            </Button>
                        </View>
                    </View>
                </Card>
                {/* </Animatable.View > */}
            </View>
        )
    };

    return (
        <>
            <Provider>
                <ImageBackground style={{
                    height: dimensions.window.height,
                    width: dimensions.window.width,
                }}
                    resizeMode='cover'
                    source={require('../../../Images/homeBG.png')}
                >
                    <View
                        style={{
                            height: dimensions.window.height,
                            width: dimensions.window.width,
                            backgroundColor: 'rgba(0,0,0,0.25)'
                        }}>
                        <ScrollView
                            contentContainerStyle={{
                                paddingBottom: 100,
                                paddingTop: 20
                            }}>
                            {/* <FlatList
                                data={plans}
                                keyExtractor={(item) => item.name}
                                renderItem={renderPlanCard}
                                horizontal
                                showsHorizontalScrollIndicator={false}
                            /> */}
                            <FlatList
                                data={plans}
                                keyExtractor={(item) => item.name}
                                renderItem={({ item }) => <PlanCard plan={item} />}
                                horizontal
                                showsHorizontalScrollIndicator={false}
                                contentContainerStyle={{ paddingHorizontal: 10 }}
                            />
                            {/* {plans.map((plan, index) => (
                                <PlanCard key={index} plan={plan} />
                            ))} */}

                            {renderComparisonTable()}
                        </ScrollView>
                    </View>
                    <PromoCode
                        visible={modal}
                        heading="🎉 Have any promo codes?"
                        content="Enter the promo code, to avail latest offers and discounts 🥳"
                        onYesPress={() => {
                            setShowModal(false)
                            // checkPromoAndContinuePayment();
                            console.log(promoCode)
                        }}
                        onNoPress={() => {
                            setShowModal(false)
                        }}
                        promoCode={promoCode}                 //  pass value
                        setPromoCode={setPromoCode}          //  pass setter
                    />
                </ImageBackground>
            </Provider>
        </>

        // <ScrollView
        //   contentContainerStyle={{
        //     paddingVertical: 20,
        //     backgroundColor: darkTheme.homescreenBackground,
        //     height:'100%'
        //   }}
        // >
        //   <FlatList
        //     data={plans}
        //     keyExtractor={(item) => item.name}
        //     renderItem={renderPlanCard}
        //     horizontal
        //     showsHorizontalScrollIndicator={false}
        //   />

        //   {renderComparisonTable()}
        // </ScrollView >
    );
};

export default SubscriptionScreen;