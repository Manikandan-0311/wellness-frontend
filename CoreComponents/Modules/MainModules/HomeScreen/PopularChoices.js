import { useNavigation } from '@react-navigation/native';
import React, { useState, useEffect, useRef, useLayoutEffect } from 'react';
import { View, Image, useWindowDimensions, TouchableOpacity } from 'react-native';
import Animated, { useSharedValue, useAnimatedScrollHandler, interpolate, useAnimatedStyle } from 'react-native-reanimated';
import image from './../../../Images/yogaImage.jpg'
import { Api } from '../../../Networks/API';
import { log } from '../../../Utils/Log';
import { sharedTheme } from '../../../Theme/Themes';
import { Card } from 'react-native-paper';
import ShimmerPlaceholder from 'react-native-shimmer-placeholder'
export const CustomImage = ({ item, x, index, size, spacer, loading }) => {
    if (!item.thumbImageUrl) {
        return <View style={{ width: spacer, height: 160 }} key={`spacer-${index}`} />;
    }
    const style = useAnimatedStyle(() => {
        const scale = interpolate(
            x.value,
            [(index - 1) * size, index * size, (index + 1) * size],
            [0.9, 1, 0.9],
            'clamp'
        );

        return {
            transform: [{ scale }],
        };
    });



    return (
        <View style={{ width: size, padding: 10, display: item?.thumbImageUrl || item?.image }} key={index}>
            <Animated.View
                style={[
                    {
                        borderRadius: 16,
                        alignItems: 'center',
                        justifyContent: 'center',
                        padding: 10,
                        backgroundColor: sharedTheme.white
                    },
                    style,
                ]}
            >
                <ShimmerPlaceholder style={{
                    width: '100%', height: 160,
                }} visible={loading} >
                    <Image
                        source={{ uri: Api.baseUrl + 'EpisodeImages/' + item?.thumbImageUrl }}
                        style={{
                            width: '100%',
                            height: 160,
                            borderRadius: 16,
                        }}
                        resizeMode='stretch' />
                </ShimmerPlaceholder>
            </Animated.View>
        </View>
    );
};

export const CustomImageHome = ({ item, x, index, size, spacer, loading }) => {
    const { height, width } = useWindowDimensions();
    const navigation = useNavigation();
    if (!item.thumbImageUrl) {
        return <View style={{ width: spacer, height: 160 }} key={`spacer-${index}`} />;
    }
    const style = useAnimatedStyle(() => {
        const scale = interpolate(
            x.value,
            [(index - 1) * size, index * size, (index + 1) * size],
            [0.9, 1, 0.9],
            'clamp'
        );

        return {
            transform: [{ scale }],
        };
    });
    return (
        <>
            <View style={{ height: height * 0.25, width: size, display: item?.thumbImageUrl || item?.image }} key={index}>
                <Card onPress={() => { navigation.navigate('DetailsScreen', { episodeDTO: item }) }}
                    style={{ backgroundColor: 'transparent' }} >
                    <Animated.View
                        style={[
                            {
                                borderRadius: 16,
                                alignItems: 'center',
                                justifyContent: 'center',
                                padding: 10,
                                backgroundColor: sharedTheme.white
                            },
                            style,
                        ]}
                    >
                        <ShimmerPlaceholder style={{ height: '100%', width: '100%' }} visible={loading} >
                            <Image
                                // source={{ uri: Api.baseUrl + 'EpisodeImages/' + item?.thumbImageUrl }}
                                source={{ uri: `${Api.baseUrl}EpisodeImages/${encodeURIComponent(item?.thumbImageUrl)}` }}

                                style={{
                                    width: '100%',
                                    height: '100%',
                                    borderRadius: 16,
                                }}
                                resizeMode={height > 900 ? 'cover' : 'stretch'}
                            />
                        </ShimmerPlaceholder>
                    </Animated.View>
                </Card>
            </View >
        </>
    );
};

const PopularChoices = ({ data = [], loading }) => {
    const scrollViewRef = useRef(null);
    const [newData, setNewData] = useState([]);
    const { width } = useWindowDimensions();
    const SIZE = width * 0.7;
    const SPACER = (width - SIZE) / 2;
    const x = useSharedValue(0);
    const navigation = useNavigation();

    useEffect(() => {
        setNewData([{ key: 'spacer-left' }, ...data, { key: 'spacer-right' }]);
    }, [data]);

    const onScroll = useAnimatedScrollHandler({
        onScroll: (event) => {
            x.value = event.contentOffset.x;
        },
    });

    return (
        <View style={{ flex: 1, }}>
            <Animated.ScrollView
                ref={scrollViewRef}
                horizontal
                decelerationRate="normal"
                snapToInterval={SIZE}
                bounces={false}
                showsHorizontalScrollIndicator={false}
                onScroll={onScroll}
                scrollEventThrottle={16}
            >
                {newData.map((item, index) => (
                    <TouchableOpacity
                        key={`index${index}`}
                        onPress={() => {
                            navigation.navigate('DetailsScreen', { imageData: item.uri });
                        }}>
                        <CustomImageHome
                            key={item.key || index}
                            index={index}
                            item={item}
                            x={x}
                            size={SIZE}
                            spacer={SPACER}
                            loading={loading}
                        />
                    </TouchableOpacity>
                ))}
            </Animated.ScrollView>
        </View>
    );
};

export default PopularChoices;
