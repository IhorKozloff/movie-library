import onNoPosterSmall from '../images/onNoPoster.svg';
import onNoPosterLarge from '../images/onNoPosterLarge.jpg';

export const posterGuard = (data:string, size:string, tmdbSize: 'original' | 'w500' | 'w780' = 'original') => {

    if (data !== null) {
        return `https://image.tmdb.org/t/p/${tmdbSize}${data}`;
    } else {
        switch (size) {
        case 'small':
            return onNoPosterSmall;
        case 'large':
            return onNoPosterLarge;
        default:
            return; 
        }
    };
};
