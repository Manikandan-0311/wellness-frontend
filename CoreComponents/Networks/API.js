import axios from "axios";
let ProductionServerURL = "";
let UATServerURL = "http://192.168.7.7:9090/";
let LocalTestURL = "http://192.168.10.15:9090/";
let homeServerURL = "http://10.133.69.11:9090"


export const Api = {
    baseUrl: UATServerURL,
    saveOrUpdate: 'user/saveOrUpdate',
    userAuthentication: 'user/userAuthentication',
    logDetails: 'user/logDetails',
    forgotPassword: 'user/forgotPassword',
    otpVerification: 'user/otpVerification',
    resetPassword: 'user/resetPassword',
    welcomeDetails: 'user/welcomeDetails',
    recommendedQuestionsAndOptions: 'user/recommendedQuestionsAndOptions',
    recommendedAnswer: 'user/recommendedAnswer',
    profileUpload: 'user/profileImageUpload',
    userDetails: 'user/userDetails',
    category: 'category/categoryList',
    subCategory: 'category/subCategory',
    episode: 'category/episodeList',
    saveOrUpdateFavorite: 'users/saveOrUpdateFavorite',
    checkEpisodeFavorite: 'users/checkEpisodeFavorite',
    favoriteEpisode: 'users/favoriteEpisode',
    saveOrUpdateEpisodeHistory: 'users/saveOrUpdateEpisodeHistory',
    recommendedEpisodes: 'category/recommendedEpisodes',
    verifyToken: 'user/verifyToken',
    recentlyUsedEpisodes: 'category/recentlyUsedEpisodes',
    mostPlayedEpisode: 'category/mostPlayedEpisode',
    userVideoReport: 'category/userVideoReport',
    watchedEpisodeHistory: 'category/watchedEpisodeHistory',
    subscriptionProducts: 'subscription/subscriptionProducts',
    searchEpisodes: 'category/searchEpisodes',
    usersaveOrUpdateFeedback: 'users/saveOrUpdateFeedback',
    remainderType: 'remainder/remainderType',
    saveOrUpdateRemainder: 'remainder/saveOrUpdateRemainder',
    userRemainderDetails: 'remainder/userRemainderDetails'
}

export const getAxiosWithoutHeader = (baseUrl, getMappingName) => {
    const result = axios.get(baseUrl + getMappingName)
        .catch(error => {
            if (String(error).includes('500')) {
                console.log("Server not reachable. Kindly try after sometime")
            }
            else if (String(error).includes('Network Error')) {
                console.log(String('Please Check Your Internet Connection'))
            }
            else if (String(error).includes('404')) {
                console.log('Please Contact Admin')
            }
            console.log("API Error - " + getMappingName + " " + error);
            throw error;
        }
        );

    if (result) {
        console.log("API Success - " + baseUrl + getMappingName);
        console.log(JSON.stringify(result))
        return result;
    }

}

export const getAxiosWithHeader = (baseUrl, getMappingName, parameters, headers) => {
    const result = axios.get(baseUrl + getMappingName, parameters,
        {
            headers
        }

    ).catch(error => {
        if (String(error).includes('500')) {
            console.log("Server not reachable. Kindly try after sometime")
        }
        else if (String(error).includes('Network Error')) {
            console.log(String('Please Check Your Internet Connection'))
        }
        else if (String(error).includes('404')) {
            console.log('Please Contact Admin')
        }
        console.log("API Error - " + baseUrl + getMappingName + parameters + headers + " " + error);
        throw error;
    }
    );

    if (result) {
        console.log("API Success - " + baseUrl + getMappingName + parameters + JSON.stringify(headers));
        return result;
    }

}

// export const getAxiosWithHeader = async (baseUrl, endpoint, payload, headers) => {
//     return axios
//         .get(baseUrl + endpoint, payload, { headers })
//         .then(response => {
//             console.log("API Success - ", baseUrl + endpoint, JSON.stringify(payload), headers);
//             return response;
//         })
//         .catch(error => {
//             if (String(error).includes('500')) {
//                 console.log("Server not reachable. Kindly try after some time.");
//             } else if (String(error).includes('Network Error')) {
//                 console.log('Please check your internet connection.');
//             } else if (String(error).includes('404')) {
//                 console.log('Please contact admin.');
//             }
//             console.error("API Error - ", baseUrl + endpoint, JSON.stringify(payload), headers, error);
//             throw error;
//         });
// };


export const postAxiosWithoutHeader = (baseUrl, postMappingName, requestBody) => {
    console.log(baseUrl + postMappingName, requestBody)
    const result = axios.post(baseUrl + postMappingName, requestBody);
    return result;
}


export const postAxiosWithHeader = (baseUrl, postMappingName, parameters, headers) => {
    const result = axios.post(baseUrl + postMappingName, parameters, {
        headers: headers
    }).catch(error => {
        console.log("API Error - " + postMappingName + " " + error);
        // if (String(error).includes('500')) {
        //     console.log("Server not reachable. Kindly try after sometime")
        // }
        // else if (String(error).includes('Network Error')) {
        //     console.log(String('Please Check Your Internet Connection'))
        // }
        // else if (String(error).includes('404')) {
        //     console.log('Please Contact Admin')
        // }
        // console.log("API Error - " + postMappingName + " " + JSON.stringify(error.response.data));
        // throw error;
    }
    );
    if (result) {
        console.log("API Success - " + baseUrl + postMappingName + parameters + headers);
        return result;
    }
}

export const postAxiosWithHeaderAndBody = (baseUrl, postMappingName, body, headers) => {

    headers['Content-Type'] = 'application/json';

    const result = axios.post(baseUrl + postMappingName, body, { headers: headers })
        .then(response => {
            // console.log("API Success -", JSON.stringify(response.data));
            return response;
        })
        .catch(error => {
            console.log("API Error - " + postMappingName + " " + error);

            if (String(error).includes('500')) {
                console.log("Server not reachable. Kindly try after sometime");
            } else if (String(error).includes('Network Error')) {
                console.log("Please check your internet connection");
            } else if (String(error).includes('404')) {
                console.log("Please contact admin");
            }
            throw error;
        });

    console.log("API called with:", baseUrl + postMappingName, body, headers);

    return result;
};