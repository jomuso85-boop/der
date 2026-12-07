import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;

// Allow compact base64 frame payloads from short sign-language clips
app.use(express.json({ limit: '12mb' }));

interface FrameInput {
  mimeType: string;
  data: string;
}

interface AnalyzeSignBody {
  frames?: FrameInput[];
  fileName?: string;
}

const ALLOWED_IMAGE_MIMES = new Set(['image/jpeg', 'image/png', 'image/webp']);

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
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

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.post('/api/analyze-sign', async (req, res) => {
  try {
    const body = req.body as AnalyzeSignBody;
    const frames = Array.isArray(body?.frames) ? body.frames : [];

    if (frames.length === 0 || frames.length > 8) {
      res.status(400).json({
        error: 'Se requieren entre 1 y 8 fotogramas extraídos del clip de video para analizar la seña.',
      });
      return;
    }

    for (const frame of frames) {
      if (
        typeof frame?.data !== 'string' ||
        frame.data.length === 0 ||
        frame.data.length > 2_500_000 ||
        !ALLOWED_IMAGE_MIMES.has(frame?.mimeType)
      ) {
        res.status(400).json({
          error: 'Formato de fotograma inválido. Sube un clip de video estándar (MP4, WebM o MOV).',
        });
        return;
      }
    }

    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error:
          'El servicio de análisis visual de señas requiere configurar GEMINI_API_KEY en el servidor.',
      });
      return;
    }

    const imageParts = frames.map((frame) => ({
      inlineData: {
        mimeType: frame.mimeType,
        data: frame.data,
      },
    }));

    const promptText = `Eres un especialista en Lengua de Señas Peruana (LSP) y en el marco legal de las personas con discapacidad en el Perú (Ley N.° 29973, Ley N.° 29535, Convención de la ONU CDPD, CONADIS y OMAPED).

Se te entregan ${frames.length} fotogramas secuenciales extraídos cronológicamente de un clip corto de video donde una persona realiza una seña o gesto en Lengua de Señas Peruana para buscar información legal en el portal "Manos y Ley".

Observa cuidadosamente la configuración de las manos, la ubicación respecto al rostro o torso, la trayectoria del movimiento entre fotogramas y la expresión facial.

Asocia la seña o intención comunicativa con uno de los temas legales del portal peruano (por ejemplo: "Ley 29535", "Lengua de Señas Peruana", "Ley 29973", "Derecho", "Ajustes razonables", "Accesibilidad", "Intérprete", "Educación inclusiva", "Salud", "Trabajo", "Cuota laboral", "Justicia", "Capacidad jurídica", "Igualdad", "Discriminación", "CONADIS", "Gracias" o "Saludos").

Si la imagen no muestra claramente una seña o tiene poca luz, indícalo con honestidad en visualObservation, asigna confidence "baja" y sugiere la consulta legal más cercana si se percibe alguna postura manual, o "Ley 29535" como punto de partida general.

Responde estrictamente en español y siguiendo el esquema JSON indicado.`;

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: {
        parts: [...imageParts, { text: promptText }],
      },
      config: {
        thinkingConfig: {
          thinkingLevel: ThinkingLevel.LOW,
        },
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            detectedSign: {
              type: Type.STRING,
              description: 'Nombre breve de la seña o concepto identificado en español.',
            },
            searchQuery: {
              type: Type.STRING,
              description:
                'Palabra clave o frase corta en español (1 a 3 palabras) para buscar en el portal de leyes y derechos.',
            },
            relatedTopics: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'Entre 2 y 4 términos legales relacionados en el marco peruano.',
            },
            visualObservation: {
              type: Type.STRING,
              description:
                'Explicación breve y clara (1 a 2 oraciones) del movimiento o configuración de manos observada.',
            },
            confidence: {
              type: Type.STRING,
              description: 'Nivel de confianza: alta, media o baja.',
            },
          },
          required: [
            'detectedSign',
            'searchQuery',
            'relatedTopics',
            'visualObservation',
            'confidence',
          ],
        },
      },
    });

    const rawText = (response.text ?? '').trim();
    if (!rawText) {
      res.status(502).json({
        error: 'No se pudo obtener una interpretación del clip de video. Intenta con mayor iluminación.',
      });
      return;
    }

    const parsed = JSON.parse(rawText) as {
      detectedSign?: string;
      searchQuery?: string;
      relatedTopics?: string[];
      visualObservation?: string;
      confidence?: string;
    };

    const normalizedConfidence =
      parsed.confidence === 'alta' || parsed.confidence === 'media' || parsed.confidence === 'baja'
        ? parsed.confidence
        : 'media';

    res.json({
      detectedSign: parsed.detectedSign || 'Seña identificada',
      searchQuery: parsed.searchQuery || 'Ley 29535',
      relatedTopics: Array.isArray(parsed.relatedTopics) ? parsed.relatedTopics.slice(0, 4) : [],
      visualObservation:
        parsed.visualObservation || 'Se analizó la secuencia de movimientos manuales del video.',
      confidence: normalizedConfidence,
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Error inesperado al analizar el video.';
    console.error('[api/analyze-sign] error:', message);
    res.status(500).json({
      error: 'No fue posible analizar el clip de video en este momento. Verifica tu conexión o intenta con otro clip.',
      details: message,
    });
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
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('/{*splat}', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Manos y Ley server running at http://0.0.0.0:${PORT}`);
  });
}

startServer();
