import AsyncStorage from "@react-native-async-storage/async-storage";
import { showToast } from "./ToastMessage";

export const setData = async (t, key, value) => {
    try {
        const jsonValue = JSON.stringify(value);
        await AsyncStorage.setItem(key, jsonValue);
    } catch (error) {
        showToast(t, 'errorStoringData', 'navToast')
    }
};

export const getData = async (key) => {
    try {
        const jsonValue = await AsyncStorage.getItem(key);
        return jsonValue != null ? JSON.parse(jsonValue) : null;
    } catch (error) {
        showToast(t, 'errorRetrievingData', 'navToast')
        return null;
    }
};

export const removeData = async (key) => {
    try {
        await AsyncStorage.removeItem(key);
        return true;
    }
    catch (exception) {
        showToast(t, 'errorRemoveDataFromAsyncStorage', 'navToast')
        return false;
    }
}