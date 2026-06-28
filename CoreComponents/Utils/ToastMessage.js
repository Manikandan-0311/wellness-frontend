import { Toast as AntToast, Icon } from '@ant-design/react-native';
import Toast from 'react-native-simple-toast';
import { View, Image, Text } from 'react-native';
let isToastActive = false;
let toastQueue = [];

export const showToast = (t, content, type, time) => {
    const displayToast = () => {
        isToastActive = true;
        if (type) {
            if (type === 'success') {
                AntToast.success({ content: t(content), duration: 2, position: 'bottom', mask: false });
            } else if (type === 'fail') {
                AntToast.fail({ content: t(content), duration: time, position: 'bottom', mask: false });
            } else if (type === 'loading') {
                AntToast.loading({ content: t(content), duration: 2, position: 'bottom', mask: false });
            } else if (type === 'offline') {
                AntToast.offline({ content: t(content), duration: 2, position: 'bottom', mask: false });
            } else if (type === 'info') {
                AntToast.info({
                    content: t(content),
                    duration: 2,
                    position: 'bottom',
                    mask: false,
                    // icon: <Icon name="info-circle" size={35} style={{ color: 'white', textAlign: 'center', textAlignVertical: 'center' }} />,
                });
                // AntToast.info({
                //     content: (
                //         <>
                //             <View style={{
                //                 flexDirection: 'row',
                //                 alignItems: 'center',
                //                 paddingHorizontal: 15,
                //                 paddingVertical: 10,
                //                 maxWidth: '80%',
                //             }}>
                //                 <Icon name="info-circle" size={35} style={{ color: 'white', textAlign: 'center', textAlignVertical: 'center' }} />,
                //                 <Text style={{ color: 'white', flexShrink: 1 }}>{t(content)}</Text>
                //             </View>
                //         </>
                //     ),
                //     duration: 2,
                //     position: 'bottom',
                //     mask: false
                // });
                // AntToast.info({
                //     content: (
                //         <View style={{
                //             justifyContent: 'flex-end',
                //             marginBottom: 40,
                //         }}>
                //             <View style={{ flexDirection: 'row', alignItems: 'center', width: 'auto' }}>
                //                 <Icon name="info-circle" size={23} style={{ color: 'white', marginRight: 8 }} />
                //                 <Text style={{ color: 'white' }}>{t(content)}</Text>
                //             </View>
                //         </View>
                //     ),
                //     duration: 2,
                //     mask: false
                // });
            } else if (type === 'navToast') {
                Toast.show(t(content), Toast.SHORT);
            } else {
                AntToast.show({ content: t(content), duration: 2, position: 'bottom', mask: false });
            }
        } else {
            AntToast.show({ content: t(content), duration: 2, position: 'bottom', mask: false });
        }

        setTimeout(() => {
            isToastActive = false;
            if (toastQueue.length > 0) {
                const nextToast = toastQueue.shift();
                showToast(nextToast.t, nextToast.content, nextToast.type);
            }
        }, 2200);
    };

    if (isToastActive) {
        toastQueue.push({ t, content, type });
    } else {
        displayToast();
    }
};

