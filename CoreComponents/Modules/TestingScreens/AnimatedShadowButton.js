import React, { useRef, useState } from "react";
import {
	Pressable,
	StyleSheet,
	Text,
	View,
	Animated,
	Easing,
	Dimensions,
	TouchableOpacity,
} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import { ActivityIndicator } from "react-native";
const styles = StyleSheet.create({
	container: {
		alignItems: "center",
		borderRadius: 8,
		flexDirection: "row",
		gap: 8,
		justifyContent: "center",
	},
	title: {
		flexShrink: 1,
		fontWeight: "600",
	},
	rippleContainer: {
		position: "absolute",
		top: 0,
		left: 0,
		right: 0,
		bottom: 0,
		justifyContent: "center",
		alignItems: "center",
		color: 'red'
	},
	ripple: {
		position: "absolute",
		backgroundColor: "#C25D91",
		borderRadius: Dimensions.get("window").width,
	},
});

const colorVariants = {
	primary: {
		colors: ["#3498db", "#000000", "#cc1818"],
		titleColor: "#ffffff",
	},
	danger: {
		colors: ["#e74c3c", "#c0392b"],
		titleColor: "#ffffff",
	},
	success: {
		colors: ["#2ecc71", "#27ae60"],
		titleColor: "#ffffff",
	},
	transparent: {
		colors: ["transparent", "transparent"],
		titleColor: "#3498db",
	},
};

const sizeVariants = {
	small: {
		container: {

			paddingHorizontal: 12,
			paddingVertical: 8,
		},
		title: {
			fontSize: 14,
		},
	},
	medium: {
		container: {
			// height: 42,
			paddingHorizontal: 12,
			paddingVertical: 8,
			// width:70
		},
		title: {
			fontSize: 18,
		},
	},
	large: {
		container: {
			// height: 52,
			paddingHorizontal: 16,
			paddingVertical: 12,
			// width:90
		},
		title: {
			fontSize: 20,
		},
	},
};
const AdvancedButton = ({
	accessibilityHint,
	accessibilityLabel,
	color = "primary",
	customColors,
	Icon,
	isDisabled,
	isLoading = false,
	onPress,
	size = "medium",
	title,
	style,
}) => {
	const [loading, setLoading] = useState(isLoading);
	const bounceValue = useRef(new Animated.Value(1)).current;
	const rippleScale = useRef(new Animated.Value(0)).current;
	const rippleOpacity = useRef(new Animated.Value(1)).current;
	const [isTap, setIsTap] = useState(true);
	let touchStartY = 0;
	// Merge custom colors with default ones if provided
	const finalColors =
		customColors?.colors || colorVariants[color]?.colors || ["#000", "#fff"];
	const titleColor =
		customColors?.titleColor || colorVariants[color]?.titleColor || "#fff";

	// const handlePressIn = () => {

	// 	if (!loading) {
	// 		Animated.spring(bounceValue, {
	// 			toValue: 1.1,
	// 			friction: 3,
	// 			tension: 40,
	// 			useNativeDriver: true,
	// 		}).start();
	// 	}
	// };

	// const handlePressOut = () => {

	// 	if (!loading) {
	// 		Animated.spring(bounceValue, {
	// 			toValue: 1,
	// 			friction: 3,
	// 			tension: 40,
	// 			useNativeDriver: true,
	// 		}).start(() => {
	// 			triggerRipple();
	// 			setLoading(true);
	// 			setTimeout(() => {
	// 				setLoading(false);
	// 			}, 2000);
	// 			onPress && onPress(() => setLoading(false));
	// 		});
	// 	}
	// };


	const handlePressIn = (event) => {
		touchStartY = event?.nativeEvent?.pageY || 0;

		if (!loading) {
			console.log(loading)
			Animated.spring(bounceValue, {
				toValue: 1.1,
				friction: 3,
				tension: 40,
				useNativeDriver: true,
			}).start();
		}
	};

	const handlePressOut = (event) => {
		const touchEndY = event?.nativeEvent?.pageY || 0;
		const distance = Math.abs(touchEndY - touchStartY);
		if (!loading && (distance < 10 || !distance)) {
			Animated.spring(bounceValue, {
				toValue: 1,
				friction: 3,
				tension: 40,
				useNativeDriver: true,
			}).start(() => {
				triggerRipple();
				setLoading(true);

				setTimeout(() => {
					setLoading(false);
				}, 2000);

				onPress && onPress(() => setLoading(false));
			});
		} else {
			Animated.spring(bounceValue, {
				toValue: 1,
				friction: 3,
				tension: 40,
				useNativeDriver: true,
			}).start();
		}
	};

	const triggerRipple = () => {
		rippleScale.setValue(0);
		rippleOpacity.setValue(1);
		Animated.parallel([
			Animated.timing(rippleScale, {
				toValue: 1,
				duration: 2000,
				easing: Easing.out(Easing.quad),
				useNativeDriver: true,
			}),
			Animated.timing(rippleOpacity, {
				toValue: 0,
				duration: 2000,
				useNativeDriver: true,
			}),
		]).start();
	};

	return (
		<Pressable
			accessible
			accessibilityHint={accessibilityHint}
			accessibilityLabel={accessibilityLabel}
			accessibilityRole="button"
			accessibilityState={{
				busy: loading,
				disabled: isDisabled || loading,
			}}
			disabled={isDisabled || loading}
			hitSlop={16}
			onPress={handlePressIn}
			onAccessibilityAction={(event) => {
				if (event.nativeEvent.actionName === 'activate') {
					handlePressIn();
					setTimeout(() => {
						handlePressOut();
					}, 100);
				}
			}}
			accessibilityActions={[
				{ name: 'activate', label: 'Activate' }, // Ensure "activate" action is supported
			]}
			onPressIn={handlePressIn}
			onPressOut={handlePressOut}
			style={style}
		>
			<View>
				<Animated.View
					style={{
						transform: [{ scale: bounceValue }],
						borderRadius: 8,
						overflow: "hidden",
					}}
				>
					<LinearGradient
						colors={finalColors}
						start={{ x: 0, y: 0 }}
						end={{ x: 1, y: 1 }}
						style={[
							styles.container,
							sizeVariants[size].container,
							{ opacity: isDisabled ? 0.5 : 1 },
							style,
						]}
					>
						{loading ? (
							<ActivityIndicator
								color={titleColor}
								size={sizeVariants[size].title.fontSize}
							/>
						) : (
							<>
								{Icon}
								<Text
									numberOfLines={1}
									style={[
										styles.title,
										sizeVariants[size].title,
										{
											color: titleColor,
										},
									]}
								>
									{title}
								</Text>
							</>
						)}
					</LinearGradient>
				</Animated.View>
				<View style={styles.rippleContainer} pointerEvents="none">
					<Animated.View
						style={[
							styles.ripple,
							{
								width: 100,
								height: 100,

								transform: [{ scale: rippleScale }],
								opacity: rippleOpacity,
							},
						]}
					/>
				</View>
			</View>
		</Pressable>
	);
};

export default AdvancedButton;



