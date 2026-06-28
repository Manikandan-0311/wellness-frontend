import 'intl-pluralrules';
import React, { useEffect, useRef, useState } from 'react';
import { ThemeProvider } from './CoreComponents/ContextProviders/ThemeContext';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { I18nextProvider } from 'react-i18next';
import i18n from './CoreComponents/Labels/MultiLanguageLabels';
import StartupScreen from './CoreComponents/Modules/InitialScreens/StartupScreen';
import ComponentTesting from './CoreComponents/Modules/TestingScreens/ComponentTesting';
import LoginScreen from './CoreComponents/Modules/UserAuthentication/LoginScreen';
import RegistrationScreen from './CoreComponents/Modules/UserAuthentication/RegistrationScreen';
import ChangeLanguage from './CoreComponents/Settings/ChangeLanguage';
import SetInitialData from './CoreComponents/Utils/SetInitialData';
import ForgotPassword from './CoreComponents/Modules/UserAuthentication/ForgotPassword';
import ResetPassword from './CoreComponents/Modules/UserAuthentication/ResetPassword';
import FeaturesScreen from './CoreComponents/Modules/WelcomeScreens/FeaturesScreen';
import UserPreference from './CoreComponents/Modules/WelcomeScreens/UserPreference';
import BottomNavigation from './CoreComponents/Modules/MainModules/BottomNavigation/BottomNavigation';
import DetailScreen from './CoreComponents/Modules/MainModules/DetailsScreen/DetailsScreen';
import Profile from './CoreComponents/Modules/MainModules/HomeScreen/Profile';
import SubCategoryDetails from './CoreComponents/Modules/MainModules/DetailsScreen/SubCategoryDetails';
// import TestingScreens from './CoreComponents/Modules/TestingScreens/NeededCodes';
// import LanguageTranslator from './CoreComponents/Modules/TestingScreens/LanguageTranslater';
// import Feedback from './CoreComponents/Utils/Feedback';
// import AnimatedShadowButton from './CoreComponents/Modules/TestingScreens/AnimatedShadowButton';
// import VLCMediaPlayer from './CoreComponents/Modules/TestingScreens/VLCMediaPlayer';
import SettingScreen from './CoreComponents/Modules/MainModules/More/Settings';
import { Provider as AntProvider } from '@ant-design/react-native'; //  IMPORT THIS
// import { StripeProvider } from '@stripe/stripe-react-native';
import PaymentButton from './CoreComponents/Modules/TestingScreens/PaymentButton';
import PromoCode from './CoreComponents/Modules/TestingScreens/PromoCode';
import { AppState } from 'react-native';
import { removeData, setData } from './CoreComponents/Utils/Storage';
import Timer from './CoreComponents/Modules/MainModules/More/Timer.js'
import Feedback from './CoreComponents/Utils/Feedback.js';
import { VideoProvider } from 'react-native-corner-video';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import MiniPlayer from "./CoreComponents/Modules/MainModules/DetailsScreen/MiniPlayer.js";
import { MiniPlayerProvider } from "./CoreComponents/Modules/MainModules/DetailsScreen/MiniPlayerProvider.js";
import Remainder from './CoreComponents/Modules/MainModules/More/Remainder.js';


const Stack = createStackNavigator();

const App = () => {
  return (
    <I18nextProvider i18n={i18n}>
      <AntProvider>
        <ThemeProvider>
          <GestureHandlerRootView style={{ flex: 1 }}>
            <VideoProvider>
              <MiniPlayerProvider>
                {/* <StripeProvider publishableKey='pk_test_51RWrXtPiHh0Fdal758Tzupb7RFZHVJbueW53zg2VBKt5SmFIeLKn8Ap2JdmklvGsF89Ac9Kec0SYCfGMW23jwpIJ00ydXk0Dig'> */}
                <NavigationContainer>
                  <Stack.Navigator initialRouteName='SetInitialData'>
                    <Stack.Screen name="StartupScreen" component={StartupScreen} options={{ headerShown: false }} />
                    <Stack.Screen name="ComponentTesting" component={ComponentTesting} options={{ headerShown: true, headerTitle: 'Test Screen', headerStyle: { backgroundColor: '#35ead7' } }} />
                    <Stack.Screen name="LoginScreen" component={LoginScreen} options={{ headerShown: false }} />
                    <Stack.Screen name="RegistrationScreen" component={RegistrationScreen} options={{ headerShown: false }} />
                    <Stack.Screen name="ChangeLanguage" component={ChangeLanguage} options={{ headerShown: false }} />
                    <Stack.Screen name="SetInitialData" component={SetInitialData} options={{ headerShown: false }} />
                    <Stack.Screen name="ForgotPassword" component={ForgotPassword} options={{ headerShown: false }} />
                    <Stack.Screen name="ResetPassword" component={ResetPassword} options={{ headerShown: false }} />
                    <Stack.Screen name="FeaturesScreen" component={FeaturesScreen} options={{ headerShown: false }} />
                    <Stack.Screen name="UserPreference" component={UserPreference} options={{ headerShown: false }} />
                    <Stack.Screen name='BottomNavigation' component={BottomNavigation} options={{ headerShown: false }} />
                    <Stack.Screen name='DetailsScreen' component={DetailScreen} options={{ headerShown: false }} />
                    <Stack.Screen name='Profile' component={Profile} options={{ headerShown: false }} />
                    <Stack.Screen name='SubCategoryDetails' component={SubCategoryDetails} options={{ headerShown: false }} />
                    {/* <Stack.Screen name='TestingScreens' component={TestingScreens} options={{ headerShown: false }} /> */}
                    {/* <Stack.Screen name='AnimatedShadowButton' component={AnimatedShadowButton} options={{ headerShown: false }} /> */}
                    {/* <Stack.Screen name='LanguageTranslator' component={LanguageTranslator} options={{ headerShown: false }} /> */}
                    {/* <Stack.Screen name='VLCMediaPlayer' component={VLCMediaPlayer} options={{ headerShown: false }} /> */}
                    <Stack.Screen name='PaymentButton' component={PaymentButton} options={{ headerShown: false }} />
                    <Stack.Screen name='SettingScreen' component={SettingScreen} options={{ headerShown: false }} />
                    <Stack.Screen name='PromoCode' component={PromoCode} options={{ headerShown: false }} />
                    <Stack.Screen name='Timer' component={Timer} options={{ headerShown: false }} />
                    <Stack.Screen name='Feedback' component={Feedback} options={{ headerShown: false }} />
                    <Stack.Screen name='Remainder' component={Remainder} options={{ headerShown: false }} />
                  </Stack.Navigator>
                </NavigationContainer>
                {/* </StripeProvider> */}
                <MiniPlayer />
              </MiniPlayerProvider>
            </VideoProvider>
          </GestureHandlerRootView>
        </ThemeProvider>
      </AntProvider>
    </I18nextProvider >
  );
};

export default App;