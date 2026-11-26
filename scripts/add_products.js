import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { MongoClient } from 'mongodb';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const MONGODB_URI = 'mongodb+srv://audioenterprisebhuj_db_user:N0csDNfFudsme5RG@jbl-audio.7csuwei.mongodb.net/jbl_audio_db';

async function main() {
  const jsonPath = path.join(rootDir, 'src', 'data', 'defaultProducts.json');
  let products = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));

  // 1. Updates to existing Shupu products matching wired mic .txt
  const updates = [
    {
      modelMatch: (m) => m === 'SM 9.4S' || m === 'SM-9.4S',
      data: {
        name: 'SHUPU SM 9.4S Wired Microphone',
        brand: 'SHUPU',
        category: 'Microphones',
        subcategory: 'Wired',
        description: 'Polar pattem: Cardioid-direction\nFrequency Response: 50Hz-16KHz\nOutput Impedance: 600Ω±30%(at1KHz)\nSensitivity: -73dB±3dB\nDimension(mm): 177×50\nWeight(g): 280',
        specifications: {
          'Polar pattern': 'Cardioid-direction',
          'Frequency Response': '50Hz-16KHz',
          'Output Impedance': '600Ω±30%(at1KHz)',
          'Sensitivity': '-73dB±3dB',
          'Dimension(mm)': '177×50',
          'Weight(g)': '280'
        }
      }
    },
    {
      modelMatch: (m) => m === 'SM8000' || m === 'SM-8000' || m === 'SHUPU SM-8000',
      data: {
        name: 'SHUPU SM-8000 Wired Microphone',
        brand: 'SHUPU',
        category: 'Microphones',
        subcategory: 'Wired',
        description: 'Polar pattem: Cardioid-direction\nFrequency Response: 60Hz-14KHz\nOutput Impedance: 600Ω±30%(at1KHz)\nSensitivity: -73dB±3dB\nDimension(mm): 195×40\nWeight(g): 285',
        specifications: {
          'Polar pattern': 'Cardioid-direction',
          'Frequency Response': '60Hz-14KHz',
          'Output Impedance': '600Ω±30%(at1KHz)',
          'Sensitivity': '-73dB±3dB',
          'Dimension(mm)': '195×40',
          'Weight(g)': '285'
        }
      }
    },
    {
      modelMatch: (m) => m === 'SM98A' || m === 'SM-98A' || m === 'SHUPU  SM-98A',
      data: {
        name: 'SHUPU SM-98A Wired Microphone',
        brand: 'SHUPU',
        category: 'Microphones',
        subcategory: 'Wired',
        description: 'Polar pattem: Cardioid-direction\nFrequency Response: 60Hz-14KHz\nOutput Impedance: 600Ω±30%(at1KHz)\nSensitivity: -73dB±3dB\nDimension(mm): 180×54\nWeight(g): 285',
        specifications: {
          'Polar pattern': 'Cardioid-direction',
          'Frequency Response': '60Hz-14KHz',
          'Output Impedance': '600Ω±30%(at1KHz)',
          'Sensitivity': '-73dB±3dB',
          'Dimension(mm)': '180×54',
          'Weight(g)': '285'
        }
      }
    },
    {
      modelMatch: (m) => m === 'SM 2.1' || m === 'SM-2.1' || m === 'SHUPU SM-2.1',
      data: {
        name: 'SHUPU SM-2.1 Wired Microphone',
        brand: 'SHUPU',
        category: 'Microphones',
        subcategory: 'Wired',
        description: 'Polar pattem: Cardioid-direction\nFrequency Response: 55Hz-14KHz\nOutput Impedance: 600Ω±30%(at1KHz)\nSensitivity: -54dB±3dB\nDimension(mm): 180×54\nWeight(g): 335',
        specifications: {
          'Polar pattern': 'Cardioid-direction',
          'Frequency Response': '55Hz-14KHz',
          'Output Impedance': '600Ω±30%(at1KHz)',
          'Sensitivity': '-54dB±3dB',
          'Dimension(mm)': '180×54',
          'Weight(g)': '335'
        }
      }
    },
    {
      modelMatch: (m) => m === 'SM303' || m === 'SM-303' || m === 'SHUPU  SM-303',
      data: {
        name: 'SHUPU SM-303 Wired Microphone',
        brand: 'SHUPU',
        category: 'Microphones',
        subcategory: 'Wired',
        description: 'Polar pattem: Cardioid-direction\nFrequency Response: 60Hz-14KHz\nOutput Impedance: 600Ω±30%(at1KHz)\nSensitivity: -73dB±3dB\nDimension(mm): 175×49\nWeight(g): 320',
        specifications: {
          'Polar pattern': 'Cardioid-direction',
          'Frequency Response': '60Hz-14KHz',
          'Output Impedance': '600Ω±30%(at1KHz)',
          'Sensitivity': '-73dB±3dB',
          'Dimension(mm)': '175×49',
          'Weight(g)': '320'
        }
      }
    },
    {
      modelMatch: (m) => m === 'SM999' || m === 'SM-999',
      data: {
        name: 'SHUPU SM-999 Wired Microphone',
        brand: 'SHUPU',
        category: 'Microphones',
        subcategory: 'Wired',
        description: 'Sensitivity: -53.0dB±2dB\nOutput Impedance: 600Ω±15% (at1KHz)\nPolar pattern: Cardioid\nFrequency Response: 60-17 KHz',
        specifications: {
          'Polar pattern': 'Cardioid',
          'Frequency Response': '60-17 KHz',
          'Output Impedance': '600Ω±15% (at1KHz)',
          'Sensitivity': '-53.0dB±2dB'
        }
      }
    }
  ];

  for (const up of updates) {
    const existing = products.find(p => up.modelMatch(p.model));
    if (existing) {
      Object.assign(existing, up.data);
      console.log(`Updated Shupu product ID ${existing.id} (${existing.model}) with provided details.`);
    }
  }

  // 2. New SS Audio Microphones to add
  const newMics = [
    {
      id: 111,
      slug: 'ss-audio-ss-600-wired-microphone',
      name: 'SS Audio SS 600 Wired Microphone',
      model: 'SS 600',
      brand: 'SS Audio',
      category: 'Microphones',
      subcategory: 'Wired',
      price: 1800,
      oldPrice: 2200,
      rating: 4.6,
      reviews: 24,
      feature: 'Cardioid-unidirectional • 600Ω • 50dB',
      image: '/microphone1.webp',
      images: ['/microphone1.webp'],
      description: 'Polar pattem: Cardioid-unidirectional\nFrequency Response: 60Hz-15KHz\nOutput Impedance: 600Ω\nSensitivity: -50dB',
      specifications: {
        'Polar pattern': 'Cardioid-unidirectional',
        'Frequency Response': '60Hz-15KHz',
        'Output Impedance': '600Ω',
        'Sensitivity': '-50dB'
      },
      tags: ['new', 'professional']
    },
    {
      id: 112,
      slug: 'ss-audio-ss-845s-wired-microphone',
      name: 'SS Audio SS 845s Wired Microphone',
      model: 'SS 845s',
      brand: 'SS Audio',
      category: 'Microphones',
      subcategory: 'Wired',
      price: 2100,
      oldPrice: 2600,
      rating: 4.7,
      reviews: 19,
      feature: 'Cardioid-unidirectional • 400Ω • 52dB',
      image: '/microphone2.webp',
      images: ['/microphone2.webp'],
      description: 'Polar pattem: Cardioid-unidirectional\nFrequency Response: 60Hz-14KHz\nOutput Impedance: 400Ω\nSensitivity: -52dB',
      specifications: {
        'Polar pattern': 'Cardioid-unidirectional',
        'Frequency Response': '60Hz-14KHz',
        'Output Impedance': '400Ω',
        'Sensitivity': '-52dB'
      },
      tags: ['new', 'professional']
    },
    {
      id: 113,
      slug: 'ss-audio-ss-706-wired-microphone',
      name: 'SS Audio SS 706 Wired Microphone',
      model: 'SS 706',
      brand: 'SS Audio',
      category: 'Microphones',
      subcategory: 'Wired',
      price: 2300,
      oldPrice: 2800,
      rating: 4.6,
      reviews: 28,
      feature: 'Cardioid-unidirectional • 600Ω • 49.4dB',
      image: '/microphone3.webp',
      images: ['/microphone3.webp'],
      description: 'Polar pattem: Cardioid-unidirectional\nFrequency Response: 50Hz-15KHz\nOutput Impedance: 600Ω\nSensitivity: -49.4dB',
      specifications: {
        'Polar pattern': 'Cardioid-unidirectional',
        'Frequency Response': '50Hz-15KHz',
        'Output Impedance': '600Ω',
        'Sensitivity': '-49.4dB'
      },
      tags: ['new', 'professional']
    },
    {
      id: 114,
      slug: 'ss-audio-ss-313-wired-microphone',
      name: 'SS Audio SS 313 Wired Microphone',
      model: 'SS 313',
      brand: 'SS Audio',
      category: 'Microphones',
      subcategory: 'Wired',
      price: 1900,
      oldPrice: 2400,
      rating: 4.5,
      reviews: 16,
      feature: 'Cardioid-unidirectional • 600Ω • 51.5dB',
      image: '/microphone4.webp',
      images: ['/microphone4.webp'],
      description: 'Polar pattem: Cardioid-unidirectional\nFrequency Response: 50Hz-14KHz\nOutput Impedance: 600Ω\nSensitivity: -51.5dB',
      specifications: {
        'Polar pattern': 'Cardioid-unidirectional',
        'Frequency Response': '50Hz-14KHz',
        'Output Impedance': '600Ω',
        'Sensitivity': '-51.5dB'
      },
      tags: ['new', 'budget']
    },
    {
      id: 115,
      slug: 'ss-audio-ss-dmk-7-1-drum-microphone-kit',
      name: 'SS Audio SS DMK 7.1 Drum Microphone Kit',
      model: 'SS DMK 7.1',
      brand: 'SS Audio',
      category: 'Microphones',
      subcategory: 'Wired',
      price: 14500,
      oldPrice: 18000,
      rating: 4.9,
      reviews: 32,
      badge: 'NEW',
      feature: '7pc Drum Microphones incldunig 2 condenssors type',
      image: '/microphone5.webp',
      images: ['/microphone5.webp'],
      description: '7pc Drum Microphones incldunig 2 condenssors type\n✅ 1x Kick Bass Mic\n✅ 2x Cymbal Mics\n✅ 4x Snare Mics\n✅ Free Carrying Case Included\n\nperfect suitable For Drum and Roto instruments',
      specifications: {
        'Set Configuration': '7pc Drum Microphones incldunig 2 condenssors type',
        'Kick Bass': '1x Kick Bass Mic',
        'Cymbal Mics': '2x Cymbal Mics',
        'Snare Mics': '4x Snare Mics',
        'Carrying Case': 'Free Carrying Case Included',
        'Suitable For': 'perfect suitable For Drum and Roto instruments'
      },
      tags: ['new', 'professional', 'bestseller']
    }
  ];

  for (const mic of newMics) {
    const idx = products.findIndex(p => p.id === mic.id || p.slug === mic.slug);
    if (idx !== -1) {
      products[idx] = mic;
    } else {
      products.push(mic);
    }
    console.log(`Added/Updated mic: ${mic.name} (ID: ${mic.id})`);
  }

  // 3. New Mixers from mixer website.txt
  const newMixers = [
    {
      id: 205,
      slug: 'ss-audio-nz-8-2fx-audio-mixer',
      name: 'SS Audio NZ 8-2FX Audio Mixer',
      model: 'NZ 8-2FX',
      brand: 'SS Audio',
      category: 'Mixers',
      price: 19500,
      oldPrice: 24000,
      rating: 4.8,
      reviews: 21,
      badge: 'NEW',
      feature: '8 Mic/Line + 24-bit 199 Dual DSP + Bluetooth & Dual OTG',
      image: '/mixer1.webp',
      images: ['/mixer1.webp'],
      description: `8 mic/line(mono) input + 1 stereo input\n\nBuild in Big Display With 24-bit digital 199 Dual DSP effect.\n\nAudjustable fancy led LIghts for better looks\n\n4 Band EQ per channel.\n\ncompressor on Each channel controll Knobs\n\nPre post Switch on Aux\n\n7 band Graphic Equilizer\n\nHigh quality USb MP3 player with Bluetoot and direct Recording function.\n\nSoundcard , Dual Otg For type C Mobile video & Audio Streaming\n\nEach channel with mute, G1-2, and Main Switch\n\nSmooth premium-quality faders.\n\n2 aux sending and 2 Return\n\nSignal & clip LED indication for master level.\n\nPeak LED indication per channel.\n\n2 Headphone monitor output.\n\nEach channel with individual +48v Phantom switch.\n\nSeparate switch to change mode from stereo to MP3.\n\nAUX 1,2, control, FX control and L/R PAN control.\n\nGroups Out fader Volume available\n\nControl nobs for Returns, FX1 to AUX1, FX2 to AUX1,FX1 to AUX2, FX2 to AUX2.`,
      specifications: {
        'Inputs': '8 mic/line(mono) input + 1 stereo input',
        'DSP Effects': '24-bit digital 199 Dual DSP effect with Big Display',
        'EQ': '4 Band EQ per channel, 7 band Graphic Equilizer',
        'Compressor': 'compressor on Each channel controll Knobs',
        'USB & Streaming': 'High quality USb MP3 player with Bluetoot and direct Recording function, Soundcard, Dual Otg For type C Mobile video & Audio Streaming',
        'Phantom Power': 'Each channel with individual +48v Phantom switch',
        'Aux & Returns': '2 aux sending and 2 Return, Pre post Switch on Aux',
        'Monitoring': '2 Headphone monitor output, Signal & clip LED indication',
        'Faders & Groups': 'Smooth premium-quality faders, Groups Out fader Volume available',
        'Controls': 'AUX 1,2, control, FX control and L/R PAN control, Control nobs for Returns, FX1 to AUX1, FX2 to AUX1,FX1 to AUX2, FX2 to AUX2',
        'Lighting': 'Audjustable fancy led LIghts for better looks'
      },
      tags: ['new', 'professional', 'bestseller']
    },
    {
      id: 206,
      slug: 'ss-audio-nz-12-2fx-audio-mixer',
      name: 'SS Audio NZ 12-2FX Audio Mixer',
      model: 'NZ 12-2FX',
      brand: 'SS Audio',
      category: 'Mixers',
      price: 26500,
      oldPrice: 32000,
      rating: 4.8,
      reviews: 18,
      badge: 'NEW',
      feature: '12 Mic/Line + 24-bit 199 Dual DSP + Bluetooth & Dual OTG',
      image: '/mixer2.webp',
      images: ['/mixer2.webp'],
      description: `12 mic/line(mono) input + 1 stereo input\n\nBuild in Big Display With 24-bit digital 199 Dual DSP effect.\n\n4 Band EQ per channel.\n\ncompressor on Each channel controll Knobs\n\n7 band Graphic Equilizer\n\nHigh quality USb MP3 player with Bluetoot and direct Recording function.\n\nSoundcard , Dual Otg For type C Mobile video & Audio Streaming\n\nEach channel with mute, G1-2, and Main Switch\n\nSmooth premium-quality faders.\n\n2 aux sending and 2 Return\n\nSignal & clip LED indication for master level.\n\nPeak LED indication per channel.\n\n2 Headphone monitor output.\n\nEach channel with individual +48v Phantom switch.\n\nSeparate switch to change mode from stereo to MP3.\n\nAUX 1,2, control, FX control and L/R PAN control.\n\nGroups Out fader Volume available\n\nControl nobs for Returns, FX1 to AUX1, FX2 to AUX1,FX1 to AUX2, FX2 to AUX2.`,
      specifications: {
        'Inputs': '12 mic/line(mono) input + 1 stereo input',
        'DSP Effects': '24-bit digital 199 Dual DSP effect with Big Display',
        'EQ': '4 Band EQ per channel, 7 band Graphic Equilizer',
        'Compressor': 'compressor on Each channel controll Knobs',
        'USB & Streaming': 'High quality USb MP3 player with Bluetoot and direct Recording function, Soundcard, Dual Otg For type C Mobile video & Audio Streaming',
        'Phantom Power': 'Each channel with individual +48v Phantom switch',
        'Aux & Returns': '2 aux sending and 2 Return',
        'Monitoring': '2 Headphone monitor output, Signal & clip LED indication',
        'Faders & Groups': 'Smooth premium-quality faders, Groups Out fader Volume available',
        'Controls': 'AUX 1,2, control, FX control and L/R PAN control, Control nobs for Returns, FX1 to AUX1, FX2 to AUX1,FX1 to AUX2, FX2 to AUX2'
      },
      tags: ['new', 'professional']
    },
    {
      id: 207,
      slug: 'ss-audio-nz-18-2fx-audio-mixer',
      name: 'SS Audio NZ 18-2FX Audio Mixer',
      model: 'NZ 18-2FX',
      brand: 'SS Audio',
      category: 'Mixers',
      price: 36500,
      oldPrice: 44000,
      rating: 4.9,
      reviews: 26,
      badge: 'FLAGSHIP',
      feature: '18 Mic/Line + 24-bit 199 Dual DSP + 6 Aux + 100mm Faders',
      image: '/mixer3.webp',
      images: ['/mixer3.webp'],
      description: `18 mic/line(mono) input + 1 stereo input\n\nBuild in Big Display With 24-bit digital 199 Dual DSP effect.\n\n4 Band EQ per channel .\n\ncompressor on Each channel control Knobs\n\ninserts and Direct Out availlbale in Each channel input\n\n7 band Graphic Equilizer Left & Right\n\nHigh quality USb MP3 player with Bluetooth and direct Recording function.\n\nSoundcard ,  Otg For type C Mobile video & Audio Streaming\n\nEach channel with mute, G1-2 G2- G3, and Main Switch\n\n100mm Smooth premium-quality faders.\n\n6 aux sending and  Return\n\nSignal & clip LED indication for master level.\n\nPeak LED indication per channel.\n\n2 Headphone monitor output.\n\nEach channel with individual +48v Phantom switch.\n\nSeparate switch to change mode from stereo to MP3.\n\nAUX 1,2,3,4,5,6 control, FX control and L/R PAN control.\n\nPre and Post Switch Available\n\nGroups Out fader Volume available\n\nControl nobs for Returns, FX1&FX2 to AUX1,2,3,4,5,6, FX2 to AUX1,FX1 to AUX2, FX2 to AUX2.`,
      specifications: {
        'Inputs': '18 mic/line(mono) input + 1 stereo input',
        'Inserts & Direct Out': 'inserts and Direct Out availlbale in Each channel input',
        'DSP Effects': '24-bit digital 199 Dual DSP effect with Big Display',
        'EQ': '4 Band EQ per channel, 7 band Graphic Equilizer Left & Right',
        'Compressor': 'compressor on Each channel control Knobs',
        'USB & Streaming': 'High quality USb MP3 player with Bluetooth and direct Recording function, Soundcard, Otg For type C Mobile video & Audio Streaming',
        'Phantom Power': 'Each channel with individual +48v Phantom switch',
        'Faders': '100mm Smooth premium-quality faders',
        'Aux & Returns': '6 aux sending and Return, Pre and Post Switch Available',
        'Monitoring': '2 Headphone monitor output, Signal & clip LED indication',
        'Controls': 'AUX 1,2,3,4,5,6 control, FX control and L/R PAN control, Groups Out fader Volume available'
      },
      tags: ['new', 'professional', 'flagship']
    },
    {
      id: 208,
      slug: 'em-audio-super-6-audio-mixer',
      name: 'EM Audio SUPER 6 Audio Mixer',
      model: 'SUPER 6',
      brand: 'EM Audio',
      category: 'Mixers',
      price: 11500,
      oldPrice: 14000,
      rating: 4.7,
      reviews: 15,
      badge: 'NEW',
      feature: '6 CH Mono XLR + 99 DSP Effect + Bluetooth Soundcard',
      image: '/mixer4.webp',
      images: ['/mixer4.webp'],
      description: `6 CH MONO XLR INPUTS.\nMute Switch in each channel\n99 dsp Effect Proccessor with repeat Adjustable\nbuilt in usb ,Blutooth Soundcard\n3 Band EQ per channel .\n+48V PHANTOM AND PAD Swich In Each Channel\n2 Aux ( include 1 effect) ,& Return\n5 band Graphic Equilizer with On/off Switch\nheadphone out and Volume`,
      specifications: {
        'Inputs': '6 CH MONO XLR INPUTS',
        'Effects Processor': '99 dsp Effect Proccessor with repeat Adjustable',
        'Channel EQ': '3 Band EQ per channel',
        'Graphic EQ': '5 band Graphic Equilizer with On/off Switch',
        'Phantom & Pad': '+48V PHANTOM AND PAD Swich In Each Channel',
        'USB & Bluetooth': 'built in usb ,Blutooth Soundcard',
        'Aux & Returns': '2 Aux ( include 1 effect) ,& Return',
        'Monitoring': 'headphone out and Volume',
        'Channel Controls': 'Mute Switch in each channel'
      },
      tags: ['new', 'compact', 'popular']
    }
  ];

  for (const mx of newMixers) {
    const idx = products.findIndex(p => p.id === mx.id || p.slug === mx.slug);
    if (idx !== -1) {
      products[idx] = mx;
    } else {
      products.push(mx);
    }
    console.log(`Added/Updated mixer: ${mx.name} (ID: ${mx.id})`);
  }

  // Sort by category and ID
  products.sort((a, b) => a.id - b.id);

  // 4. Save to defaultProducts.json
  fs.writeFileSync(jsonPath, JSON.stringify(products, null, 2), 'utf8');
  console.log(`Successfully wrote ${products.length} products to ${jsonPath}`);

  // 5. Sync directly to MongoDB Atlas
  console.log('Connecting to MongoDB Atlas...');
  const client = new MongoClient(MONGODB_URI, { serverSelectionTimeoutMS: 8000 });
  try {
    await client.connect();
    const db = client.db('jbl_audio_db');
    const col = db.collection('products');
    
    for (const p of products) {
      await col.updateOne(
        { id: p.id },
        { $set: p },
        { upsert: true }
      );
    }
    console.log(`Successfully upserted ${products.length} products to MongoDB Atlas!`);
  } catch (err) {
    console.error('MongoDB Atlas update error:', err.message);
  } finally {
    await client.close();
  }
}

main();
