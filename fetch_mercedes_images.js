import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const SEARCH_TERMS = [
    'mercedes amg gt black series',
    'mercedes g63 amg',
    'mercedes sls amg',
    'mercedes amg one',
    'mercedes c63 amg w205',
    'mercedes s63 amg coupe',
    'mercedes e63 amg',
    'mercedes sl65 amg black series',
    'mercedes amg f1 w11',
    'mercedes amg gt63s'
];

async function fetchDiverseImages() {
    console.log('Fetching optimized, lightning-fast Mercedes-AMG models...');
    let allImages = [];
    
    for (const term of SEARCH_TERMS) {
        // iiurlwidth=800 forces Wikipedia to give us a fast 800px thumbnail instead of returning 30MB RAW files!
        const url = `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(term)}&gsrnamespace=6&gsrlimit=3&prop=imageinfo&iiprop=url&iiurlwidth=800&format=json&origin=*`;
        try {
            const response = await fetch(url, { headers: { 'User-Agent': 'MercedesAMG_WebApp_Bot/3.0' }});
            const data = await response.json();
            
            if (data.query && data.query.pages) {
                for (const pageId in data.query.pages) {
                    const page = data.query.pages[pageId];
                    if (page.imageinfo && page.imageinfo[0].thumburl) {
                        const imgUrl = page.imageinfo[0].thumburl; // USE THUMBURL so it's only ~80kb!
                        if (!imgUrl.toLowerCase().endsWith('.svg') && !imgUrl.toLowerCase().endsWith('.png')) {
                            allImages.push(imgUrl);
                        }
                    }
                }
            }
        } catch (e) {
            console.error(`Failed to fetch ${term}: ${e.message}`);
        }
    }
    
    // Shuffle the images so the grid looks totally random and diverse
    allImages = allImages.sort(() => Math.random() - 0.5);
    
    if (allImages.length === 0) throw new Error('Failed to fetch any images');
    
    console.log(`✅ Successfully fetched ${allImages.length} fast-loading, unique Mercedes vehicles!`);
    return allImages;
}

async function applyImagesAndStyles() {
    const urls = await fetchDiverseImages();
    console.log("Injecting lightweight images into your React code...");

    function updateFile(filePath) {
        if (!fs.existsSync(filePath)) return;
        let content = fs.readFileSync(filePath, 'utf-8');
        
        const regex = /https:\/\/(upload\.wikimedia\.org|images\.unsplash\.com|picsum\.photos|loremflickr\.com)[^'"]+/g;
        
        let replaceCount = 0;
        content = content.replace(regex, () => {
            const url = urls[replaceCount % urls.length];
            replaceCount++;
            return url; 
        });

        if (replaceCount > 0) {
            fs.writeFileSync(filePath, content, 'utf-8');
            console.log(`✅ Updated ${replaceCount} images in ${path.basename(filePath)}`);
        }
    }

    const filesToUpdate = [
        path.join(__dirname, 'src', 'data', 'models.js'),
        path.join(__dirname, 'src', 'data', 'heritage.js'),
        path.join(__dirname, 'src', 'pages', 'AuthPage.jsx'),
        path.join(__dirname, 'src', 'pages', 'ModelsPage.jsx'),
        path.join(__dirname, 'src', 'pages', 'ServicesPage.jsx'),
        path.join(__dirname, 'src', 'pages', 'HeritagePage.jsx'),
        path.join(__dirname, 'src', 'components', 'Hero.jsx'),
        path.join(__dirname, 'src', 'components', 'BookingModal.jsx'),
        path.join(__dirname, 'src', 'components', 'Philosophy.jsx'),
        path.join(__dirname, 'src', 'components', 'Protocol.jsx')
    ];

    filesToUpdate.forEach(updateFile);

    console.log("\n🎉 ALL DONE! The images will now load instantly and accurately!");
    console.log("Run 'npm run build; firebase deploy' once more to push to the web!");
    process.exit(0);
}

applyImagesAndStyles();
