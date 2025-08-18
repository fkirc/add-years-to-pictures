const sharp = require('sharp');

async function addTextToImage() {
  try {
    const text = '2025';
    const width = 500;
    const height = 500;
    
    // Create an SVG with the text
    const svgText = `
    <svg width="${width}" height="${height}">
      <style>
      .title { fill: white; font-size: 200px; font-weight: bold; }
      </style>
      <text x="0%" y="50%" text-anchor="start" class="title">${text}</text>
    </svg>`;
    
    // Composite the SVG on the JPEG image
    await sharp('input.jpg')
      .composite([{
        input: Buffer.from(svgText),
        top: 50,
        left: 100
      }])
      .toFile('output-sharp.jpg');
    
    console.log("Image saved successfully!");
  } catch (err) {
    console.error(err);
  }
}

addTextToImage();
