import React from 'react';
import { Text, StyleSheet } from 'react-native';
import ShimmerPlaceholder from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';


const CustomText = ({ style, visible, value, shimmerColors, textStyle, }) => {
  return (
    <ShimmerPlaceholder
      LinearGradient={LinearGradient}
      style={style}
      visible={visible}
      shimmerColors={shimmerColors || ['#E0E0E0', '#F5F5F5', '#E0E0E0']}
    ><Text style={textStyle}>
        {value}
      </Text>
    </ShimmerPlaceholder>
  );
};

const styles = StyleSheet.create({
  defaultStyle: {
    borderRadius: 10,
    margin: 5,
  },
});

export default CustomText;
