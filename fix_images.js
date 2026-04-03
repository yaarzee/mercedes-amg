import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { execSync } from 'child_process';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Source paths
const weFolderPath = 'C:\\Users\\bawan\\Downloads\\we';
const weZipPath = 'C:\\Users\\bawan\\Downloads\\we.zip';
const publicImagesDir = path.join(__dirname, 'public', 'images');
const tempExtractDir = path.join(__dirname, 'temp_extracted_images');

// Ensure destination exists
if (!fs.existsSync(publicImagesDir)) {
    fs.mkdirSync(publicImagesDir, { recursive: true });
}

let foundImages = [];

// Helper to recursively find images
function findImagesRecursively(dir) {
    if (!fs.existsSync(dir)) return;
    const files = fs.readdirSync(dir);
    for (const file of files) {
        const fullPath = path.join(dir, file);
        if (fs.statSync(fullPath).isDirectory()) {
            findImagesRecursively(fullPath);
        } else {
            const ext = path.extname(fullPath).toLowerCase();
            if (['.jpg', '.jpeg', '.png', '.webp'].includes(ext)) {
                foundImages.push(fullPath);
            }
        }
    }
}

console.log("Searching for images in C:\\Users\\bawan\\Downloads\\we...");
findImagesRecursively(weFolderPath);

// If not enough images found, try extracting the ZIP directly
if (foundImages.length < 5 && fs.existsSync(weZipPath)) {
    console.log("Not many images found in folder. Extracting we.zip...");
    try {
        if (!fs.existsSync(tempExtractDir)) fs.mkdirSync(tempExtractDir);
        // Using PowerShell to expand archive since node doesn't have native zip extraction without libs
        execSync(`powershell -Command "Expand-Archive -Path '${weZipPath}' -DestinationPath '${tempExtractDir}' -Force"`);
        findImagesRecursively(tempExtractDir);
    } catch (e) {
        console.error("Failed to extract zip:", e.message);
    }
}

// Ensure unique images
foundImages = [...new Set(foundImages)];

if (foundImages.length === 0) {
    console.error("❌ No images found! Please check if your folder contains .jpg or .png files.");
    process.exit(1);
}

console.log(`✅ Found ${foundImages.length} images! Copying them to public/images...`);

const copiedImages = [];
let imgCounter = 1;

for (const sourcePath of foundImages) {
    const ext = path.extname(sourcePath).toLowerCase();
    const fileName = `car-${imgCounter}${ext}`;
    const destPath = path.join(publicImagesDir, fileName);
    fs.copyFileSync(sourcePath, destPath);
    copiedImages.push(`/images/${fileName}`);
    imgCounter++;
}

console.log(`✅ Copied ${copiedImages.length} images successfully.`);

console.log("Updating your code to use the new images...");

function updateFile(filePath) {
    if (!fs.existsSync(filePath)) return;
    let content = fs.readFileSync(filePath, 'utf-8');
    
    // Find all image URL patterns
    const regex = /https:\/\/(images\.unsplash\.com|picsum\.photos|loremflickr\.com)[^'"]+/g;
    
    let replaceCount = 0;
    content = content.replace(regex, (match) => {
        const localImg = copiedImages[replaceCount % copiedImages.length];
        replaceCount++;
        return localImg;
    });

    if (replaceCount > 0) {
        fs.writeFileSync(filePath, content, 'utf-8');
        console.log(`✅ Updated ${replaceCount} images in ${path.basename(filePath)}`);
    }
}

// The files we want to update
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

console.log("\n🎉 ALL DONE! Your website now officially uses your local images!");
console.log("Run 'npm run build; firebase deploy' to push the fixed images to the web.");

if (fs.existsSync(tempExtractDir)) {
    fs.rmSync(tempExtractDir, { recursive: true, force: true });
}
