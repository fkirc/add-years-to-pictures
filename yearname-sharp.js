const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const subfoldersToProcess = [
    '2012',
    '2013',
    '2014',
    '2015',
    '2016',
    '2017',
    '2018',
    '2019',
    '2020',
    '2021',
    '2022',
    '2023',
    '2024',
    '2025',
];

async function addTextToImage(inputPath, outputPath, text) {
    if (inputPath.includes("edited")) {
        return;
    }
    try {
        console.log("Processing: " + inputPath);

        const image = await sharp(inputPath);
        const metadata = await image.metadata();
        if (!metadata || !metadata.width || !metadata.height) {
            console.error(`Error: Could not retrieve metadata for ${inputPath}.`);
            return;
        }

        const fontSize = Math.round(metadata.height * 0.1);
        const width = metadata.width;
        const height = metadata.height;

        const strokeWidth = metadata.width < 500 ? 2 : 5;

        // Create an SVG with the text
        const svgText = `
    <svg width="${width}" height="${height}">
      <style>
      .title { fill: white; font-size: ${fontSize}px; font-weight: bold; stroke-width: ${strokeWidth}px; stroke: black; }
      </style>
      <text x="0%" y="10%" text-anchor="start" class="title">${text}</text>
    </svg>`;

        // Composite the SVG on the JPEG image
        image
            .composite([{
                input: Buffer.from(svgText),
                top: 50,
                left: 100
            }])
            .toFile(outputPath);

        console.log("Image saved: " + outputPath);
    } catch (err) {
        console.error(err);
        fs.copyFileSync(inputPath, outputPath);
        console.log(`Original image copied to: ${outputPath}`);
    }
}

const outputFolder = "outputMix";

async function processAllImages() {
    for (const year of subfoldersToProcess) {
        console.log(`\nProcessing images in: ${year}`);
        try {
            const files = fs.readdirSync(year);

            // const imageFiles = files.filter(file =>
            //     path.extname(file).toLowerCase() === '.jpg' ||
            //     path.extname(file).toLowerCase() === '.jpeg'
            // );
            const imageFiles = files;

            if (imageFiles.length === 0) {
                console.log(`No image files found in ${year}.`);
                continue;
            }

            for (const file of imageFiles) {
                const inputPath = path.join(year, file);
                const outputFilename = year + `_${file}`;
                const outputPath = path.join(outputFolder, outputFilename);

                await addTextToImage(inputPath, outputPath, year);
            }
        } catch (err) {
            console.error(`Could not read directory ${year}:`, err);
        }
    }
}

processAllImages();

