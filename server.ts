import crypto from 'crypto';
import dotenv from 'dotenv';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';

dotenv.config();

const PORT = Number(process.env.PORT) || 3000;
const app = express();
app.use(express.json({ limit: '1mb' }));

function getAiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is not configured on the server.');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

// In-memory cache for generated TTS WAV audio (bounded to 120 entries)
const ttsCache = new Map<string, string>();

function setTtsCache(key: string, value: string) {
  if (ttsCache.size >= 120) {
    const oldestKey = ttsCache.keys().next().value;
    if (oldestKey) ttsCache.delete(oldestKey);
  }
  ttsCache.set(key, value);
}

app.post('/api/tts', async (req, res) => {
  try {
    const { text, voiceName = 'Kore', style } = req.body as {
      text?: string;
      voiceName?: string;
      style?: string;
    };

    if (!text || !text.trim()) {
      return res.status(400).json({ error: 'Text is required for speech generation.' });
    }

    const cleanText = text.trim().slice(0, 1200);
    const allowedVoices = new Set(['Puck', 'Charon', 'Kore', 'Fenrir', 'Zephyr']);
    const selectedVoice = allowedVoices.has(voiceName) ? voiceName : 'Kore';
    const selectedStyle =
      style ||
      'Warm, energetic, crystal-clear Indian exam tutor explaining simply';

    const cacheKey = crypto
      .createHash('sha256')
      .update(`${selectedVoice}|${selectedStyle}|${cleanText}`)
      .digest('hex');

    const cached = ttsCache.get(cacheKey);
    if (cached) {
      return res.json({ audioBase64: cached, mimeType: 'audio/wav', cached: true });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return res.status(500).json({ error: 'GEMINI_API_KEY is not configured on the server.' });
    }

    const attempts: Array<{
      apiVersion?: string;
      model: string;
      useSpeechConfig: boolean;
      useSpeechMetadata: boolean;
    }> = [
      { apiVersion: 'v1alpha', model: 'gemini-3.8-flash-lite-tts', useSpeechConfig: true, useSpeechMetadata: true },
      { apiVersion: 'v1beta', model: 'gemini-3.8-flash-lite-tts', useSpeechConfig: true, useSpeechMetadata: false },
      { apiVersion: undefined, model: 'gemini-3.8-flash-lite-tts', useSpeechConfig: false, useSpeechMetadata: false },
      { apiVersion: 'v1beta', model: 'gemini-2.5-flash-preview-tts', useSpeechConfig: true, useSpeechMetadata: false },
    ];

    let lastError = 'Speech model returned no audio data.';

    for (const attempt of attempts) {
      try {
        const client = new GoogleGenAI({
          apiKey,
          ...(attempt.apiVersion ? { apiVersion: attempt.apiVersion } : {}),
          httpOptions: {
            headers: {
              'User-Agent': 'aistudio-build',
            },
          },
        });

        const part: Record<string, unknown> = attempt.useSpeechMetadata
          ? { text: cleanText, speechMetadata: { style: selectedStyle } }
          : { text: `Read aloud clearly in a friendly teacher tone: ${cleanText}` };

        const config: Record<string, unknown> = {
          responseModalities: ['AUDIO'],
        };

        if (attempt.useSpeechConfig) {
          config.speechConfig = {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: selectedVoice },
            },
          };
        }

        const response = await client.models.generateContent({
          model: attempt.model,
          contents: [{ role: 'user', parts: [part] }],
          config,
        });

        const inlineData = response.candidates?.[0]?.content?.parts?.[0]?.inlineData;
        const base64Audio = inlineData?.data;
        const rawMime = inlineData?.mimeType || 'audio/wav';

        if (base64Audio) {
          // If model returns raw PCM (audio/L16;codec=pcm;rate=24000), wrap with 44-byte WAV header
          let finalBase64 = base64Audio;
          let finalMime = rawMime;

          if (rawMime.toLowerCase().includes('l16') || rawMime.toLowerCase().includes('pcm')) {
            const pcmBuffer = Buffer.from(base64Audio, 'base64');
            const wavHeader = Buffer.alloc(44);
            const sampleRate = 24000;
            const numChannels = 1;
            const bitsPerSample = 16;
            const byteRate = sampleRate * numChannels * (bitsPerSample / 8);
            const blockAlign = numChannels * (bitsPerSample / 8);

            wavHeader.write('RIFF', 0);
            wavHeader.writeUInt32LE(36 + pcmBuffer.length, 4);
            wavHeader.write('WAVE', 8);
            wavHeader.write('fmt ', 12);
            wavHeader.writeUInt32LE(16, 16);
            wavHeader.writeUInt16LE(1, 20);
            wavHeader.writeUInt16LE(numChannels, 22);
            wavHeader.writeUInt32LE(sampleRate, 24);
            wavHeader.writeUInt32LE(byteRate, 28);
            wavHeader.writeUInt16LE(blockAlign, 32);
            wavHeader.writeUInt16LE(bitsPerSample, 34);
            wavHeader.write('data', 36);
            wavHeader.writeUInt32LE(pcmBuffer.length, 40);

            finalBase64 = Buffer.concat([wavHeader, pcmBuffer]).toString('base64');
            finalMime = 'audio/wav';
          }

          setTtsCache(cacheKey, finalBase64);
          return res.json({
            audioBase64: finalBase64,
            mimeType: finalMime,
            modelUsed: attempt.model,
            cached: false,
          });
        }
      } catch (err: unknown) {
        lastError = err instanceof Error ? err.message : String(err);
      }
    }

    console.error('All TTS attempts failed. Last error:', lastError);
    return res.status(502).json({ error: lastError });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'TTS generation failed';
    console.error('TTS error:', err);
    return res.status(500).json({ error: message });
  }
});

app.post('/api/generate-short', async (req, res) => {
  try {
    const { topic, customQuestion } = req.body as {
      topic?: string;
      customQuestion?: string;
    };

    if (!topic?.trim() && !customQuestion?.trim()) {
      return res
        .status(400)
        .json({ error: 'Please provide an SSC CHSL topic or question to explain.' });
    }

    const ai = getAiClient();

    const prompt = customQuestion?.trim()
      ? `Solve and explain this SSC CHSL (10+2) 2026 question as an ultra-simple 4-scene animated Shorts video script (bilingual English + Devanagari Hindi + Hinglish):
Question: ${customQuestion.trim()}
Context/Topic hint: ${topic?.trim() || 'SSC CHSL 20-Year High-Frequency PYQ Pattern'}`
      : `Create one ultra-high-probability SSC CHSL (10+2) 2026 expected exam question reflecting exactly how SSC twists 2006-2025 PYQs (including realistic trap options!) for topic: "${topic?.trim()}". Return full bilingual English + Devanagari Hindi text, ultra-simple everyday step-by-step logic (never mention "Class 1" or "kid"), 10-second speed trick, and 4 vertical copy-style Short scenes.`;

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: prompt,
      config: {
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        systemInstruction:
          'You are India’s best SSC CHSL (10+2) mentor. You understand the exact 20-year SSC examiner psychology (trap options, wording twists, 15-minute sectional timer pressure) AND explain every calculation step-by-step vertically like writing neatly on a white notebook copy so any beginner immediately follows every number (never say "Class 1" or "child/kid"). Always provide accurate Devanagari Hindi translations for Quant, Reasoning, and GK questions (for English grammar/vocab, keep the question in English with Hindi meaning in parentheses). Verify all math 100%.',
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING, description: 'Short punchy title for the question' },
            section: {
              type: Type.STRING,
              description: 'One of: Quant, Reasoning, English, General Awareness',
            },
            repeatFrequency: {
              type: Type.STRING,
              description: 'e.g. Asked 14 times in 2011-2025 SSC CHSL',
            },
            probability2026: {
              type: Type.STRING,
              description: 'e.g. 94% Expected in 2026',
            },
            questionText: { type: Type.STRING },
            questionTextHi: {
              type: Type.STRING,
              description: 'Accurate Devanagari Hindi translation of questionText',
            },
            options: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'Exactly 4 answer options in English',
            },
            optionsHi: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'Exactly 4 answer options in Hindi',
            },
            correctIndex: {
              type: Type.INTEGER,
              description: 'Zero-based index 0..3 of the correct option',
            },
            class1AnalogyHinglish: {
              type: Type.STRING,
              description: '2-3 sentences in simple Hinglish explaining the logic with everyday examples',
            },
            class1AnalogyHi: {
              type: Type.STRING,
              description: '2-3 sentences in simple Devanagari Hindi explaining the logic clearly',
            },
            class1AnalogyEnglish: {
              type: Type.STRING,
              description: '2-3 sentences in simple clear English explaining the logic step by step',
            },
            slowMethodSummary: {
              type: Type.STRING,
              description: 'Brief summary of the slow textbook method students should avoid',
            },
            speedTrickTitle: {
              type: Type.STRING,
              description: 'Name of the 10-second trick',
            },
            speedTrickFormula: {
              type: Type.STRING,
              description: 'Crisp one-line shortcut formula or pattern rule',
            },
            sscMindset: {
              type: Type.STRING,
              description: 'How SSC examiners twist this question and design trap options',
            },
            sscMindsetHi: {
              type: Type.STRING,
              description: 'Devanagari Hindi explanation of how SSC examiners trap students here',
            },
            examTrap: {
              type: Type.STRING,
              description: 'Common mistake students make on this pattern in SSC CHSL',
            },
            scenes: {
              type: Type.ARRAY,
              description: 'Exactly 4 sequential storyboard scenes for the 9:16 Shorts player',
              items: {
                type: Type.OBJECT,
                properties: {
                  stageLabel: {
                    type: Type.STRING,
                    description: 'e.g. Easy Logic, Visual Setup, Step Calculation, Final Answer',
                  },
                  headline: { type: Type.STRING },
                  boardLines: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING },
                    description: '2 to 4 crisp vertical notebook calculation steps written one below another showing every number step clearly',
                  },
                  highlightPill: {
                    type: Type.STRING,
                    description: 'Short key number or result shown prominently',
                  },
                  hinglishVoice: {
                    type: Type.STRING,
                    description: 'Natural spoken Hinglish voiceover script (25-40 words)',
                  },
                  hindiVoice: {
                    type: Type.STRING,
                    description: 'Natural spoken Devanagari Hindi voiceover script (25-40 words)',
                  },
                  englishVoice: {
                    type: Type.STRING,
                    description: 'Natural spoken English voiceover script (25-40 words)',
                  },
                },
                required: [
                  'stageLabel',
                  'headline',
                  'boardLines',
                  'highlightPill',
                  'hinglishVoice',
                  'hindiVoice',
                  'englishVoice',
                ],
              },
            },
          },
          required: [
            'title',
            'section',
            'repeatFrequency',
            'probability2026',
            'questionText',
            'questionTextHi',
            'options',
            'optionsHi',
            'correctIndex',
            'class1AnalogyHinglish',
            'class1AnalogyHi',
            'class1AnalogyEnglish',
            'slowMethodSummary',
            'speedTrickTitle',
            'speedTrickFormula',
            'sscMindset',
            'sscMindsetHi',
            'examTrap',
            'scenes',
          ],
        },
      },
    });

    const jsonText = (response.text ?? '{}').trim();
    const parsed = JSON.parse(jsonText);
    return res.json({ generated: parsed });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Failed to generate explainer short';
    console.error('Generate short error:', err);
    return res.status(500).json({ error: message });
  }
});

app.post('/api/doubt-tutor', async (req, res) => {
  try {
    const { questionText, currentTrick, userDoubt, language = 'hinglish' } = req.body as {
      questionText?: string;
      currentTrick?: string;
      userDoubt?: string;
      language?: 'hinglish' | 'hindi' | 'english';
    };

    if (!userDoubt?.trim()) {
      return res.status(400).json({ error: 'Please write your doubt first.' });
    }

    const ai = getAiClient();
    const langInstruction =
      language === 'hindi'
        ? 'Pure simple Devanagari Hindi (हिंदी) with easy math numbers'
        : language === 'hinglish'
        ? 'Simple Hinglish (Hindi written in English script + simple English math terms)'
        : 'Simple English';

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: `Question: ${questionText || 'SSC CHSL Question'}
Speed Trick Used: ${currentTrick || 'Shortcut'}
Student Doubt: ${userDoubt.trim()}
Preferred Language: ${langInstruction}

Explain the answer in 3-4 short, crystal-clear step-by-step copy calculation lines so any beginner immediately sees where each number came from (never mention "Class 1" or "child"), and end with a 1-line memory trick.`,
      config: {
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
      },
    });

    return res.json({ answer: response.text ?? 'Try breaking the numbers into tens!' });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Could not resolve doubt';
    console.error('Doubt tutor error:', err);
    return res.status(500).json({ error: message });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    if (fs.existsSync(distDir)) {
      app.use(express.static(distDir));
      app.get('*', (_req, res) => {
        res.sendFile(path.join(distDir, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`SSC CHSL 15-Day Sprint server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
