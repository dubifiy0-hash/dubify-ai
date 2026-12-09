const express = require('express');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const ffmpeg = require('fluent-ffmpeg');
const googleTTS = require('google-tts-api');
const { GoogleGenAI } = require('@google/genai');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

if (!fs.existsSync('uploads')) fs.mkdirSync('uploads');
if (!fs.existsSync('outputs')) fs.mkdirSync('outputs');

app.use('/outputs', express.static(path.join(__dirname, 'outputs')));

const upload = multer({ dest: 'uploads/' });
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const langCodeMap = {
  English: 'en',
  Bengali: 'bn',
  Chinese: 'zh-CN',
  Hindi: 'hi',
  Spanish: 'es',
  Arabic: 'ar',
};

const extractAudio = (videoPath, audioPath) => {
  return new Promise((resolve, reject) => {
    ffmpeg(videoPath)
      .toFormat('mp3')
      .on('end', () => resolve(audioPath))
      .on('error', (err) => reject(err))
      .save(audioPath);
  });
};

const mergeAudioWithVideo = (videoPath, newAudioPath, outputPath) => {
  return new Promise((resolve, reject) => {
    ffmpeg()
      .input(videoPath)
      .input(newAudioPath)
      .outputOptions(['-c:v copy', '-map 0:v:0', '-map 1:a:0', '-shortest'])
      .on('end', () => resolve(outputPath))
      .on('error', (err) => reject(err))
      .save(outputPath);
  });
};

app.post('/api/dub', upload.single('file'), async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'কোনো ফাইল আপলোড করা হয়নি।' });
  }

  const { sourceLang, targetLang, voiceTone } = req.body;
  const inputPath = req.file.path;
  const isVideo = req.file.mimetype.startsWith('video/');
  const timestamp = Date.now();

  const extractedAudioPath = path.join(__dirname, 'uploads', `audio_${timestamp}.mp3`);
  const dubbedAudioPath = path.join(__dirname, 'outputs', `dubbed_audio_${timestamp}.mp3`);
  const finalOutputPath = path.join(__dirname, 'outputs', `dubbed_${timestamp}${isVideo ? '.mp4' : '.mp3'}`);

  try {
    const audioToProcess = isVideo
      ? await extractAudio(inputPath, extractedAudioPath)
      : inputPath;

    const audioBuffer = fs.readFileSync(audioToProcess);
    const base64Audio = audioBuffer.toString('base64');

    const prompt = `Listen to this ${sourceLang} audio carefully. Transcribe what is being said and translate it naturally into ${targetLang} with a ${voiceTone} tone. Return ONLY the final translated text in ${targetLang}, without any extra explanation or labels.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: [
        { inlineData: { data: base64Audio, mimeType: 'audio/mp3' } },
        prompt,
      ],
    });

    const translatedText = response.text.trim();
    console.log('অনুবাদিত টেক্সট:', translatedText);

    const targetCode = langCodeMap[targetLang] || 'en';
    const audioBase64Results = await googleTTS.getAllAudioBase64(translatedText, {
      lang: targetCode,
      slow: false,
      host: 'https://translate.google.com',
    });

    const combinedBuffer = Buffer.concat(
      audioBase64Results.map((item) => Buffer.from(item.base64, 'base64'))
    );
    fs.writeFileSync(dubbedAudioPath, combinedBuffer);

    if (isVideo) {
      await mergeAudioWithVideo(inputPath, dubbedAudioPath, finalOutputPath);
    } else {
      fs.copyFileSync(dubbedAudioPath, finalOutputPath);
    }

    if (fs.existsSync(inputPath)) fs.unlinkSync(inputPath);
    if (isVideo && fs.existsSync(extractedAudioPath)) fs.unlinkSync(extractedAudioPath);

    const baseUrl = `${req.protocol}://${req.get('host')}`;
    const fileUrl = `${baseUrl}/outputs/${path.basename(finalOutputPath)}`;

    res.json({
      success: true,
      translatedText,
      outputUrl: fileUrl,
    });
  } catch (error) {
    console.error('Dubbing Error:', error);
    res.status(500).json({ error: 'ডাবিং প্রসেস ব্যর্থ হয়েছে। সার্ভার লগ চেক করুন।' });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Dubifi Backend running on http://localhost:${PORT}`);
});
    
