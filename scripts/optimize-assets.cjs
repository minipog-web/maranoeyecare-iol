const { Jimp } = require('jimp');
const fs = require('fs');
const path = require('path');

const imagesDir = path.join(__dirname, '..', 'public', 'assets', 'images');

async function optimizeImage({ name, width, height, mime, quality }) {
  const file = path.join(imagesDir, name);
  if (!fs.existsSync(file)) return;

  const beforeSize = fs.statSync(file).size;
  const img = await Jimp.read(file);

  if (width && height) {
    img.resize({ w: width, h: height });
  }

  const buffer =
    mime === 'image/png' ? await img.getBuffer('image/png') : await img.getBuffer('image/jpeg', { quality });

  if (buffer.length > 0 && buffer.length < beforeSize) {
    fs.writeFileSync(file, buffer);
    console.log(
      `${name}: ${(beforeSize / 1024).toFixed(1)} KB -> ${(buffer.length / 1024).toFixed(1)} KB`
    );
  } else {
    console.log(
      `${name}: kept original (${(beforeSize / 1024).toFixed(1)} KB, re-encoded=${(buffer.length / 1024).toFixed(1)} KB)`
    );
  }
}

async function optimize() {
  console.log('--- Optimizing active images for production performance ---');

  const jobs = [
    // Real IOL studio macro cards (1024x1024 ~580KB -> 768x768 q82)
    { name: 'vivity_iol_real.jpg', width: 768, height: 768, mime: 'image/jpeg', quality: 82 },
    { name: 'panoptix_iol_real.jpg', width: 768, height: 768, mime: 'image/jpeg', quality: 82 },
    { name: 'puresee_iol_real.jpg', width: 768, height: 768, mime: 'image/jpeg', quality: 82 },

    // LENSAR ALLY hardware cutout (1000x1032 -> 680x702 PNG preserving alpha)
    { name: 'lensar_ally_system.png', width: 680, height: 702, mime: 'image/png' },

    // Simulator day distance & intermediate scenes (1200x960 / 1024x819 -> 800x640 q80)
    { name: 'monofocal_day_distance_pro.jpg', width: 800, height: 640, mime: 'image/jpeg', quality: 80 },
    { name: 'sharp_day_intermediate_pro.jpg', width: 800, height: 640, mime: 'image/jpeg', quality: 80 },
    { name: 'monofocal_day_intermediate_pro.jpg', width: 800, height: 640, mime: 'image/jpeg', quality: 80 },

    // Simulator day near scenes (697x558 q80)
    { name: 'panoptix_day_near_pro.jpg', width: 697, height: 558, mime: 'image/jpeg', quality: 80 },
    { name: 'monofocal_day_near_pro_v2.jpg', width: 697, height: 558, mime: 'image/jpeg', quality: 80 },
    { name: 'puresee_day_near_pro.jpg', width: 697, height: 558, mime: 'image/jpeg', quality: 80 },
    { name: 'vivity_day_near_pro.jpg', width: 697, height: 558, mime: 'image/jpeg', quality: 80 },

    // Testimonial founder thumbnail (240x240 -> 160x160 PNG)
    { name: 'marano_thumbnail.png', width: 160, height: 160, mime: 'image/png' },
  ];

  for (const job of jobs) {
    await optimizeImage(job);
  }

  console.log('--- Image optimization complete ---');
}

optimize().catch((err) => {
  console.error(err);
  process.exit(1);
});
