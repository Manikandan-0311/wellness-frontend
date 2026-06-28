import { showToast } from "./ToastMessage";

export const handleApiError = (error, t) => {
    const errStr = String(error);
    console.log(errStr)
    if (errStr.includes('500')) {
        showToast(t, 'serverNotReachable', 'navToast');
        showToast(t, 'pleaseContactAdmin', 'navToast');
    } else if (errStr.includes('405')) {
        showToast(t, 'methodNotAllowed', 'navToast');
    } else if (errStr.includes('404')) {
        // showToast(t, 'notFound', 'navToast');
        // showToast(t, 'pleaseContactAdmin', 'navToast');
    } else if (errStr.toLowerCase().includes('network error')) {
        showToast(t, 'pleaseCheckYourInternetConnection', 'navToast');
    } else if (errStr.includes('401')) {
        showToast(t, 'unauthorizedAccess', 'navToast');
    } else if (errStr.includes('403')) {
        showToast(t, 'forbiddenAccess', 'navToast');
    } else if (errStr.includes('408')) {
        showToast(t, 'requestTimeout', 'navToast');
    } else if (errStr.includes('429')) {
        showToast(t, 'tooManyRequests', 'navToast');
    } else {
        showToast(t, 'serverNotReachable', 'navToast');
    }

    console.log('Handled API Error:', errStr);
};

