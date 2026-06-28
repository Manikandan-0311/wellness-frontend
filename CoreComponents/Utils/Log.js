export const log = (message, type) => {
    if (message) {
        if (type) {
            if (type === 'warn') {
                console.warn(message);
            } else if (type === 'error') {
                console.error(message);
            } else {
                console.info(message)
            }
        } else {
            console.log(message)
        }
    } else {
        console.log('Empty Log');
    }
};