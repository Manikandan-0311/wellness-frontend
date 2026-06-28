import { GoogleSignin, statusCodes } from '@react-native-google-signin/google-signin';
import { useEffect, useState } from 'react';
import { Api, postAxiosWithHeader, postAxiosWithoutHeader } from '../../Networks/API';
import { getData, setData } from '../../Utils/Storage';
import { useTranslation } from 'react-i18next';
import { showToast } from '../../Utils/ToastMessage';
import { useNavigation } from '@react-navigation/native';
import { handleApiError } from '../../Utils/HandleAPIErrors';
import messaging from '@react-native-firebase/messaging';

const GoogleAuth = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const { t, i18n } = useTranslation();
  const navigation = useNavigation();
  const [showModal, setShowModal] = useState(false); // For CustomAlert modal


  // useEffect(() => {
  //   checkCurrentUser();
  // }, []);

  // const checkCurrentUser = async () => {
  //   try {
  //     const isSignedIn = await GoogleSignin.isSignedIn();
  //     if (isSignedIn) {
  //       getCurrentUser();
  //     }
  //   } catch (error) {
  //     console.error('Check user error:', error);
  //   }
  // };

  // const getCurrentUser = async () => {
  //   try {
  //     const currentUser = await GoogleSignin.getCurrentUser();
  //     setUser(currentUser);
  //   } catch (error) {
  //     console.error('Get current user error:', error);
  //   }
  // };

  useEffect(() => {
    GoogleSignin.configure({
      webClientId: '680620381822-tuvgmala2e228vu7co6q8vfj0hrj1dv3.apps.googleusercontent.com',
      iosClientId: '680620381822-en5222ocghia8bvqstf4uc19stsl852d.apps.googleusercontent.com',
      scopes: ['profile', 'email'],
      offlineAccess: true, // if you want to access server-side
    });
  }, []);

  const signIn = async () => {
    try {
      setLoading(true);
      setError(null);
      setShowModal(false);

      await GoogleSignin.hasPlayServices();
      await GoogleSignin.signOut();

      const userInfo = await GoogleSignin.signIn();
      setUser(userInfo);

      const { accessToken, idToken } = await GoogleSignin.getTokens();
      const params = {
        "token": idToken
      }

      const response = await postAxiosWithoutHeader(Api.baseUrl, Api.verifyToken, params);
      const data = response.data;
      if (data.success == true) {
        showToast(t, data.message, 'navToast');
        await setData(t, 'userId', data.responseData.userId);
        await setData(t, 'LoginResponse', data.responseData);
        await setData(t, 'authorizedToken', data.responseData.mobileToken)
        const param = {
          fcmToken: await getData('fcmToken'),
          userId: data.responseData.userId,
          active: true,
          pwdFailCount: 5
        }
        console.log(await param);
        const headers = {
          'authorizedToken': data.responseData.mobileToken
        }

        try {
          const response = await postAxiosWithHeader(Api.baseUrl, Api.saveOrUpdate, param, headers);
          const data1 = response.data;
          if (data1.success == true) {
            if (data.responseData.isNewLogin) {
              setLoading(false)
              navigation.navigate('FeaturesScreen');
            } else {
              setLoading(false)
              navigation.navigate('BottomNavigation');
            }
          } else {
            showToast(t, 'UserDetailsMismatchPleaseContactAdmin', 'navToast')
          }
        } catch (error) {
          setLoading(false);
          handleApiError(error, t);
        }

      } else {
        setShowModal(true);
      }
    } catch (error) {
      setLoading(false);
      handleApiError(error, t);
    } finally {
      setLoading(false);
    }
  };

  const signOut = async () => {
    try {
      await GoogleSignin.revokeAccess();
      await GoogleSignin.signOut();
      setUser(null);
      setShowModal(false);
    } catch (error) {
      setLoading(false);
      handleApiError(error, t);
    }
  };

  return {
    user,
    loading,
    error,
    signIn,
    signOut,
    showModal,
    setShowModal,
  };
};

export default GoogleAuth;
