
import { SERIES_DATA } from './constants';

try {
    console.log('Successfully loaded SERIES_DATA');
    console.log('Number of series:', SERIES_DATA.length);
    SERIES_DATA.forEach(s => {
        // console.log(`Series: ${s.title}, Videos: ${s.videos.length}`);
        if (!s.videos) {
            console.error(`Series ${s.id} has no videos array!`);
        }
    });
    console.log('Done checking series.');
} catch (error) {
    console.error('Error loading constants:', error);
}
