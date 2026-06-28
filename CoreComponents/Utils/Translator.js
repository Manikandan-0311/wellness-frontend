

import React, { useEffect, useState } from 'react';
import { Text } from 'react-native';
import { translate } from '@vitalets/google-translate-api';

// // const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
// // export const Translator = async (text, fromLanguage, toLanguage) => {
// //     const apiUrl = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${fromLanguage}|${toLanguage}`;
// //     try {
// //         await sleep(5000);
// //         const response = await fetch(apiUrl);
// //         if (!response.ok) {
// //             throw new Error(`HTTP error! status: ${response.status}`);
// //         }
// //         const data = await response.json();
// //         if (Array.isArray(data.matches) && data.matches.length > 0) {
// //             const bestMatch = data.matches.reduce((prev, current) =>
// //                 current.match > prev.match ? current : prev
// //             );
// //             return bestMatch.translation;
// //         } else if (data.responseData && data.responseData.translatedText) {
// //             return data.responseData.translatedText;
// //         } else {
// //             throw new Error("Unexpected API response format");
// //         }
// //     } catch (error) {
// //         console.error("Fetch error:", error.message || error);
// //         throw error;
// //     }
// // };


// export const Translator = async (text, fromLanguage, toLanguage) => {
//     const apiUrl = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${fromLanguage}|${toLanguage}`;
//     let retries = 3;

//     while (retries > 0) {
//         try {
//             const response = await fetch(apiUrl);
//             if (!response.ok) {
//                 throw new Error(`HTTP error! status: ${response.status}`);
//             }

//             const data = await response.json();
//             if (Array.isArray(data.matches) && data.matches.length > 0) {
//                 const bestMatch = data.matches.reduce((prev, current) =>
//                     current.match > prev.match ? current : prev
//                 );
//                 return bestMatch.translation;
//             } else if (data.responseData && data.responseData.translatedText) {
//                 return data.responseData.translatedText;
//             } else {
//                 throw new Error("Unexpected API response format");
//             }
//         } catch (error) {
//             console.error("Fetch error:", error.message || error);
//             TranslatorGAPI(text, fromLanguage, toLanguage)
//         }
//     }
// };


// export const TranslatorGAPI = async (text, fromLanguage,toLanguage) => {
//     try {
//         await sleep(2000);
//         const { text: translatedText } = await translate(text, { to: toLanguage });
//         console.log(`Translated Text: ${translatedText}`);
//         return translatedText;
//     } catch (error) {
//         console.error('Translation Error:', error);
//         Translator(text, fromLanguage,toLanguage)
//     }
// };



// const TranslatedText = ({ text, fromLanguage, toLanguage, style }) => {
//     const [translatedText, setTranslatedText] = useState(text);
//         useEffect(() => {
//             const translate = async () => {
//                 try {
//                     if (text) {
//                         const result = await Translator(text, toLanguage);
//                         setTranslatedText(result);
//                     }
//                 } catch (error) {
//                     console.error("Translation error:", error);
//                     // setTranslatedText(text);
//                 }
//             };
//             translate();
//         }, [text, fromLanguage, toLanguage]);

//     return <Text style={style}>{translatedText}</Text>;
// };

// export default TranslatedText;


export const Translator = async (text, fromLanguage, toLanguage) => {
    const apiUrl = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${fromLanguage}|${toLanguage}`;
    let retries = 3;

    while (retries > 0) {
        try {
            const response = await fetch(apiUrl);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();
            if (Array.isArray(data.matches) && data.matches.length > 0) {
                const bestMatch = data.matches.reduce((prev, current) =>
                    current.match > prev.match ? current : prev
                );
                return bestMatch.translation;
            } else if (data.responseData && data.responseData.translatedText) {
                return data.responseData.translatedText;
            } else {
                throw new Error("Unexpected API response format");
            }
        } catch (error) {
            console.error("Primary Translation Error:", error.message || error);
            retries -= 1;
        }
    }

    throw new Error("Translation failed after multiple retries.");
};

export const TranslatorGAPI = async (text, fromLanguage, toLanguage) => {
    try {
        const { text: translatedText } = await translate(text, { from: fromLanguage, to: toLanguage });
        // console.log(`Fallback Translated Text: ${translatedText}`);
        return translatedText;
    } catch (error) {
        console.error("Fallback Translation Error:", error);
        throw new Error("Fallback translation failed.");
    }
};

const TranslatedText = ({ text, fromLanguage, toLanguage, style }) => {
    const [translatedText, setTranslatedText] = useState(text);
    const [errorOccurred, setErrorOccurred] = useState(false);

    useEffect(() => {
        const translate = async () => {
            try {
                if (text) {
                    const result = !errorOccurred
                        ? await Translator(text, fromLanguage, toLanguage)
                        : await TranslatorGAPI(text, fromLanguage, toLanguage);
                    setTranslatedText(result);
                }
            } catch (error) {
                console.error("Final Translation Error:", error);
                if (!errorOccurred) {
                    setErrorOccurred(true);
                } else {
                    setTranslatedText(text);
                }
            }
        };

        translate();
    }, [text, fromLanguage, toLanguage, errorOccurred]);

    return <Text style={style}>{translatedText}</Text>;
};

export default TranslatedText;
