import { useTheme } from "../../ContextProviders/ThemeContext";
import { StyleSheet, Platform, Dimensions } from 'react-native';

const CommonStyles = () => {
    const { theme, toggleTheme } = useTheme();
    return (StyleSheet.create({
        OuterView: {
            backgroundColor: '#068ade',
            height: Dimensions.get('window').height,
            width: Dimensions.get('window').width,
            alignSelf: 'center',
            justifyContent: 'center'
        },
    }));
}

export default CommonStyles;