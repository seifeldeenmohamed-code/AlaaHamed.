
import { SERIES_DATA } from './constants.js';

try {
    console.log('Successfully loaded SERIES_DATA');
    console.log('Number of series:', SERIES_DATA.length);
    SERIES_DATA.forEach(s => {
        console.log(`Series: ${s.title}, Videos: ${s.videos.length}`);
    });
} catch (error) {
    console.error('Error loading constants:', error);
}
