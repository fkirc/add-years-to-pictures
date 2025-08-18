const Jimp = require('jimp');

async function addTextToImage() {
  try {
    const image = await Jimp.read('input.jpg');
    const font = await Jimp.loadFont(Jimp.FONT_SANS_128_WHITE);
    
    // Print the text on the image
    image.print(font, 20, 20, "2025");
    
    // Save the new image
    await image.writeAsync('output-jimp.jpg');
    console.log("Image saved successfully!");
  } catch (err) {
    console.error(err);
  }
}

addTextToImage();
