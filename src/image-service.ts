import type { LocalImageService } from 'astro';
import astroSharp from 'astro/assets/services/sharp';
import sharp from 'sharp';

const imageService: LocalImageService = {
  ...astroSharp,
  async transform(input, options, config, logger) {
    const { width, height, background, fit, format, quality } = options;
    if (fit !== 'contain' || !background || !width || !height || format !== 'jpg') {
      return astroSharp.transform(input, options, config, logger);
    }

    // Pad the image to the requested canvas so the whole livery fits in the card.
    const data = await sharp(input)
      .autoOrient()
      .resize({ width, height, fit: 'contain', background })
      .flatten({ background })
      .jpeg({ quality: Number(quality) || 86, mozjpeg: true })
      .toBuffer();
    return { data, format: 'jpg' };
  },
};

export default imageService;
