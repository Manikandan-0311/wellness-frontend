import { launchCamera, launchImageLibrary } from "react-native-image-picker";

export const openCamera = async () => {
    console.log('camera open')
    return new Promise(async (resolve, reject) => {
        const options = {
            title: 'Select Image',
            mediaType: 'photo',
            storageOptions: {
                path: 'images/',
            },
        };
        await launchCamera(options, (response) => {
            resolve(response)
        });
    })

}

export const openGallery = async () => {
    console.log('open gallery')
    return new Promise(async (resolve, reject) => {
        const option = {
            allowsEditing: false,
            aspect: [4, 3],
            quality: 1,
            mediaType: 'photo',
        }
        await launchImageLibrary(option, (response) => {
            resolve(response)
        });
    })

}
