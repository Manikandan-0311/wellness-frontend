import { getContrast } from 'polished';

export const GetContrastRatio = (backgroundColor, ratio) => {
    const blackContrast = getContrast(backgroundColor, '#000000');
    const whiteContrast = getContrast(backgroundColor, '#FFFFFF');

    if (blackContrast >= ratio) {
        return '#000000';
    } else if (whiteContrast >= ratio) {
        return '#FFFFFF';
    } else {
        return blackContrast > whiteContrast ? '#000000' : '#FFFFFF';
    }
};
