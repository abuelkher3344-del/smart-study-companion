import { GoogleGenAI } from '@google/genai';
import { STAGES, LANGUAGES_LIST } from '../i18n/translations';
import {
  buildDemoSummary,
  buildDemoFlashcards,
  buildDemoQuiz,
  buildDemoSolution,
  buildDemoTranslation,
  buildDemoGrammarCheck,
  buildDemoChatReply,
  DAILY_VOCAB_BY_STAGE,
} from '../data/demoData';

// Current recommended Gemini models (upgraded from legacy gemini-2.5-* to Gemini 4 / 3.5 family)
export const GEMINI_MODELS = [
  {
    id: 'gemini-4-hydrogen',
    labelAr: 'Gemini 4 Hydrogen (موصى به — سريع ومتوازن للنصوص والصور والـ PDF)',
    labelEn: 'Gemini 4 Hydrogen (Recommended — Fast multimodal text, image & PDF)',
  },
  {
    id: 'gemini-3.5-flash-lite',
    labelAr: 'Gemini 3.5 Flash-Lite (فائق السرعة والأكثر توفيراً)',
    labelEn: 'Gemini 3.5 Flash-Lite (Ultra-fast & lightweight)',
  },
  {
    id: 'gemini-4-argon',
    labelAr: 'Gemini 4 Argon (تحليل أعمق للمسائل الرياضية والعلمية)',
    labelEn: 'Gemini 4 Argon (Deeper reasoning for math & science)',
  },
];

export const DEFAULT_GEMINI_MODEL = 'gemini-4-hydrogen';

function extractOutputText(interaction) {
  if (!interaction) return '';
  if (typeof interaction.output_text === 'string' && interaction.output_text.trim()) {
    return interaction.output_text.trim();
  }
  if (Array.isArray(interaction.steps)) {
    const texts = [];
    for (const step of interaction.steps) {
      if (step?.type === 'model_output' && Array.isArray(step.content)) {
        for (const item of step.content) {
          if (item?.type === 'text' && item.text) {
            texts.push(item.text);
          }
        }
      }
    }
    return texts.join('\n').trim();
  }
  return '';
}

function parseJsonSafely(rawText) {
  if (!rawText) throw new Error('Empty response from Gemini');
  const cleaned = rawText
    .replace(/^```json\s*/i, '')
    .replace(/^```\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();
  try {
    return JSON.parse(cleaned);
  } catch {
    const firstBrace = cleaned.indexOf('{');
    const lastBrace = cleaned.lastIndexOf('}');
    if (firstBrace !== -1 && lastBrace > firstBrace) {
      return JSON.parse(cleaned.slice(firstBrace, lastBrace + 1));
    }
    const firstBracket = cleaned.indexOf('[');
    const lastBracket = cleaned.lastIndexOf(']');
    if (firstBracket !== -1 && lastBracket > firstBracket) {
      return JSON.parse(cleaned.slice(firstBracket, lastBracket + 1));
    }
    throw new Error('Could not parse structured JSON output');
  }
}

function fileToContentPart(filePayload) {
  if (!filePayload?.base64 || !filePayload?.mimeType) return null;
  if (filePayload.mimeType === 'application/pdf') {
    return {
      type: 'document',
      data: filePayload.base64,
      mime_type: 'application/pdf',
    };
  }
  return {
    type: 'image',
    data: filePayload.base64,
    mime_type: filePayload.mimeType,
  };
}

async function callGeminiInteraction({
  apiKey,
  model = DEFAULT_GEMINI_MODEL,
  systemInstruction,
  prompt,
  filePayload = null,
  jsonSchema = null,
}) {
  const ai = new GoogleGenAI({ apiKey: apiKey.trim() });

  const inputParts = [{ type: 'text', text: prompt }];
  const mediaPart = fileToContentPart(filePayload);
  if (mediaPart) {
    inputParts.push(mediaPart);
  }

  const requestBody = {
    model,
    system_instruction: systemInstruction,
    input: inputParts.length === 1 ? prompt : inputParts,
    store: false,
  };

  if (jsonSchema) {
    requestBody.response_format = {
      type: 'text',
      mime_type: 'application/json',
      schema: jsonSchema,
    };
  }

  const interaction = await ai.interactions.create(requestBody);
  const text = extractOutputText(interaction);
  return jsonSchema ? parseJsonSafely(text) : text;
}

export async function testGeminiConnection(apiKey, model = DEFAULT_GEMINI_MODEL) {
  if (!apiKey || !apiKey.trim()) {
    return { ok: false, message: 'No API key provided.' };
  }
  try {
    const text = await callGeminiInteraction({
      apiKey,
      model,
      systemInstruction: 'Reply in 5 words or fewer confirming readiness.',
      prompt: 'Ping test: confirm ready.',
    });
    return { ok: true, message: text || 'Connected successfully!' };
  } catch (err) {
    return { ok: false, message: err?.message || 'Connection failed.' };
  }
}

export async function generateSmartSummary({
  apiKey,
  model,
  demoMode,
  stage,
  lang,
  text,
  filePayload,
}) {
  if (demoMode || !apiKey?.trim()) {
    await new Promise((r) => setTimeout(r, 650));
    return {
      data: buildDemoSummary({ text, fileName: filePayload?.name, stage, lang }),
      usedDemo: true,
    };
  }

  const stageGuide = STAGES[stage]?.[lang]?.promptGuide || STAGES.middle.ar.promptGuide;
  const outputLang = lang === 'en' ? 'English' : 'Arabic (العربية الفصحى الواضحة)';

  try {
    const data = await callGeminiInteraction({
      apiKey,
      model,
      systemInstruction: `You are an elite, joyful educational tutor. Adapt all explanations strictly for: ${stageGuide}. Output language: ${outputLang}. Return valid JSON matching the exact schema.`,
      prompt: `Analyze the provided lesson text and/or uploaded textbook image or PDF document. Create:
1. A concise engaging title and 2-sentence overview.
2. 4 to 6 crisp, organized key points.
3. 3 to 5 key terms with brief clear definitions.
4. An ELI5 explanation ("Explain Like I'm 5" — warm, simple, memorable analogy).
5. A deep academic explanation suited to the student's stage.
6. One actionable study tip.
7. An interactive Mind Map hierarchy (root label + 3-4 main branches, each with 2-3 short leaf children).

Lesson Text:
${text || '(See attached image or PDF document)'}`,
      filePayload,
      jsonSchema: {
        type: 'object',
        properties: {
          title: { type: 'string' },
          overview: { type: 'string' },
          keyPoints: { type: 'array', items: { type: 'string' } },
          keyTerms: {
            type: 'array',
            items: {
              type: 'object',
              properties: { term: { type: 'string' }, definition: { type: 'string' } },
              required: ['term', 'definition'],
            },
          },
          eli5: { type: 'string' },
          academic: { type: 'string' },
          studyTip: { type: 'string' },
          mindMap: {
            type: 'object',
            properties: {
              label: { type: 'string' },
              children: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    label: { type: 'string' },
                    children: {
                      type: 'array',
                      items: {
                        type: 'object',
                        properties: { label: { type: 'string' } },
                        required: ['label'],
                      },
                    },
                  },
                  required: ['label', 'children'],
                },
              },
            },
            required: ['label', 'children'],
          },
        },
        required: ['title', 'overview', 'keyPoints', 'keyTerms', 'eli5', 'academic', 'studyTip', 'mindMap'],
      },
    });
    return { data, usedDemo: false };
  } catch (err) {
    return {
      data: buildDemoSummary({ text, fileName: filePayload?.name, stage, lang }),
      usedDemo: true,
      fallbackReason: err?.message,
    };
  }
}

export async function generateSmartFlashcards({
  apiKey,
  model,
  demoMode,
  stage,
  lang,
  topic,
  count = 6,
}) {
  if (demoMode || !apiKey?.trim()) {
    await new Promise((r) => setTimeout(r, 550));
    return {
      data: buildDemoFlashcards({ topic, stage, lang, count }),
      usedDemo: true,
    };
  }

  const stageGuide = STAGES[stage]?.[lang]?.promptGuide || STAGES.middle.ar.promptGuide;
  const outputLang = lang === 'en' ? 'English' : 'Arabic';

  try {
    const result = await callGeminiInteraction({
      apiKey,
      model,
      systemInstruction: `You are a study flashcard creator adapting to: ${stageGuide}. Respond in ${outputLang}. Return valid JSON.`,
      prompt: `Generate ${count} high-impact active-recall study flashcards for this topic or lesson:\n\n${topic}\n\nEach flashcard needs a concise front question, clear back answer, short memory hint, and short deck category name.`,
      jsonSchema: {
        type: 'object',
        properties: {
          deckName: { type: 'string' },
          cards: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                front: { type: 'string' },
                back: { type: 'string' },
                hint: { type: 'string' },
              },
              required: ['front', 'back', 'hint'],
            },
          },
        },
        required: ['deckName', 'cards'],
      },
    });
    const cards = (result.cards || []).map((c, idx) => ({
      id: `ai-fc-${Date.now()}-${idx}`,
      deck: result.deckName || topic.slice(0, 24),
      front: c.front,
      back: c.back,
      hint: c.hint || '',
      status: 'review',
    }));
    return { data: cards, usedDemo: false };
  } catch (err) {
    return {
      data: buildDemoFlashcards({ topic, stage, lang, count }),
      usedDemo: true,
      fallbackReason: err?.message,
    };
  }
}

export async function generateAIQuiz({
  apiKey,
  model,
  demoMode,
  stage,
  lang,
  topic,
  type = 'mixed',
  count = 5,
}) {
  if (demoMode || !apiKey?.trim()) {
    await new Promise((r) => setTimeout(r, 600));
    return {
      data: buildDemoQuiz({ topic, stage, type, count, lang }),
      usedDemo: true,
    };
  }

  const stageGuide = STAGES[stage]?.[lang]?.promptGuide || STAGES.middle.ar.promptGuide;
  const outputLang = lang === 'en' ? 'English' : 'Arabic';
  const typeInstruction =
    type === 'mcq'
      ? 'All questions must be 4-option multiple choice (type="mcq").'
      : type === 'tf'
      ? `All questions must be True/False (type="tf", options=${lang === 'en' ? '["True","False"]' : '["صح","خطأ"]'}).`
      : 'Mix multiple-choice (type="mcq", 4 options) and True/False (type="tf", 2 options).';

  try {
    const data = await callGeminiInteraction({
      apiKey,
      model,
      systemInstruction: `You are an expert exam writer tailored for: ${stageGuide}. Language: ${outputLang}. Return valid JSON.`,
      prompt: `Create a ${count}-question practice quiz on:\n${topic}\n\n${typeInstruction}\nProvide correctIndex (0-based integer) and a clear pedagogical explanation for why the correct answer is right.`,
      jsonSchema: {
        type: 'object',
        properties: {
          title: { type: 'string' },
          questions: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                type: { type: 'string' },
                question: { type: 'string' },
                options: { type: 'array', items: { type: 'string' } },
                correctIndex: { type: 'integer' },
                explanation: { type: 'string' },
              },
              required: ['type', 'question', 'options', 'correctIndex', 'explanation'],
            },
          },
        },
        required: ['title', 'questions'],
      },
    });
    return {
      data: {
        title: data.title,
        questions: (data.questions || []).map((q, i) => ({ ...q, id: `ai-q-${i + 1}` })),
      },
      usedDemo: false,
    };
  } catch (err) {
    return {
      data: buildDemoQuiz({ topic, stage, type, count, lang }),
      usedDemo: true,
      fallbackReason: err?.message,
    };
  }
}

export async function solveStepByStep({
  apiKey,
  model,
  demoMode,
  stage,
  lang,
  problem,
  filePayload,
}) {
  if (demoMode || !apiKey?.trim()) {
    await new Promise((r) => setTimeout(r, 650));
    return {
      data: buildDemoSolution({ problem, fileName: filePayload?.name, stage, lang }),
      usedDemo: true,
    };
  }

  const stageGuide = STAGES[stage]?.[lang]?.promptGuide || STAGES.high.ar.promptGuide;
  const outputLang = lang === 'en' ? 'English' : 'Arabic (with standard math symbols)';

  try {
    const data = await callGeminiInteraction({
      apiKey,
      model,
      systemInstruction: `You are a patient STEM tutor explaining every step clearly for: ${stageGuide}. Never skip intermediate algebra or reasoning steps. Respond in ${outputLang}. Return valid JSON.`,
      prompt: `Solve this math or science problem step by step (from text and/or attached photo):\n${problem || '(See attached photo of the problem)'}\n\nProvide subject name, givens list, main formula/rule used, ordered step-by-step explanations (title + detail), highlighted finalAnswer, and a short verification checkTip.`,
      filePayload,
      jsonSchema: {
        type: 'object',
        properties: {
          subject: { type: 'string' },
          givens: { type: 'array', items: { type: 'string' } },
          formula: { type: 'string' },
          steps: {
            type: 'array',
            items: {
              type: 'object',
              properties: { title: { type: 'string' }, detail: { type: 'string' } },
              required: ['title', 'detail'],
            },
          },
          finalAnswer: { type: 'string' },
          checkTip: { type: 'string' },
        },
        required: ['subject', 'givens', 'formula', 'steps', 'finalAnswer', 'checkTip'],
      },
    });
    return { data, usedDemo: false };
  } catch (err) {
    return {
      data: buildDemoSolution({ problem, fileName: filePayload?.name, stage, lang }),
      usedDemo: true,
      fallbackReason: err?.message,
    };
  }
}

export async function translateTextAI({
  apiKey,
  model,
  demoMode,
  text,
  sourceLang,
  targetLang,
}) {
  if (demoMode || !apiKey?.trim()) {
    await new Promise((r) => setTimeout(r, 400));
    return {
      data: buildDemoTranslation({ text, sourceLang, targetLang }),
      usedDemo: true,
    };
  }

  const srcName = LANGUAGES_LIST.find((l) => l.code === sourceLang)?.en || sourceLang;
  const tgtName = LANGUAGES_LIST.find((l) => l.code === targetLang)?.en || targetLang;

  try {
    const data = await callGeminiInteraction({
      apiKey,
      model,
      systemInstruction: 'You are a professional multilingual translator. Preserve nuance, tone, and idioms. Return valid JSON.',
      prompt: `Translate the following text from ${srcName} to ${tgtName}:\n\n${text}\n\nAlso provide a concise pronunciation guide (or transliteration if non-Latin), 1-2 natural alternative phrasings, and a brief usage note in Arabic.`,
      jsonSchema: {
        type: 'object',
        properties: {
          translatedText: { type: 'string' },
          pronunciation: { type: 'string' },
          alternatives: { type: 'array', items: { type: 'string' } },
          notes: { type: 'string' },
        },
        required: ['translatedText', 'pronunciation', 'alternatives', 'notes'],
      },
    });
    return { data, usedDemo: false };
  } catch (err) {
    return {
      data: buildDemoTranslation({ text, sourceLang, targetLang }),
      usedDemo: true,
      fallbackReason: err?.message,
    };
  }
}

export async function generateDailyVocabAI({ apiKey, model, demoMode, stage, topic = '' }) {
  if (demoMode || !apiKey?.trim()) {
    await new Promise((r) => setTimeout(r, 500));
    const list = DAILY_VOCAB_BY_STAGE[stage] || DAILY_VOCAB_BY_STAGE.middle;
    return { data: list, usedDemo: true };
  }

  const stageGuide = STAGES[stage]?.en?.promptGuide || STAGES.middle.en.promptGuide;

  try {
    const data = await callGeminiInteraction({
      apiKey,
      model,
      systemInstruction: `You are an English vocabulary coach designing 10 high-utility daily English words for an Arabic-speaking student (${stageGuide}). Return valid JSON.`,
      prompt: `Generate exactly 10 practical English vocabulary words${topic ? ` around the theme "${topic}"` : ''}. For each word return: word, ipa pronunciation, pos (Noun/Verb/Adjective/etc.), meaningAr (accurate Arabic meaning), exampleEn (natural English sentence), exampleAr (Arabic translation), and tipAr (short Arabic usage tip).`,
      jsonSchema: {
        type: 'object',
        properties: {
          words: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                word: { type: 'string' },
                ipa: { type: 'string' },
                pos: { type: 'string' },
                meaningAr: { type: 'string' },
                exampleEn: { type: 'string' },
                exampleAr: { type: 'string' },
                tipAr: { type: 'string' },
              },
              required: ['word', 'ipa', 'pos', 'meaningAr', 'exampleEn', 'exampleAr', 'tipAr'],
            },
          },
        },
        required: ['words'],
      },
    });
    return { data: data.words || DAILY_VOCAB_BY_STAGE[stage], usedDemo: false };
  } catch (err) {
    return {
      data: DAILY_VOCAB_BY_STAGE[stage] || DAILY_VOCAB_BY_STAGE.middle,
      usedDemo: true,
      fallbackReason: err?.message,
    };
  }
}

export async function checkEnglishGrammarAI({ apiKey, model, demoMode, stage, text }) {
  if (demoMode || !apiKey?.trim()) {
    await new Promise((r) => setTimeout(r, 550));
    return { data: buildDemoGrammarCheck({ text }), usedDemo: true };
  }

  const stageGuide = STAGES[stage]?.en?.promptGuide || STAGES.middle.en.promptGuide;

  try {
    const data = await callGeminiInteraction({
      apiKey,
      model,
      systemInstruction: `You are a friendly English writing teacher for Arabic-speaking students (${stageGuide}). Explain every grammar/spelling mistake clearly in Arabic. Return valid JSON.`,
      prompt: `Review this English paragraph for spelling, grammar, punctuation, and clarity:\n\n"${text}"\n\nReturn:\n- correctedText (fully polished English)\n- score (integer 0-100)\n- issues (array of { original, correction, type, explanationAr })\n- tipsAr (2-3 brief writing improvement tips in Arabic).`,
      jsonSchema: {
        type: 'object',
        properties: {
          correctedText: { type: 'string' },
          score: { type: 'integer' },
          issues: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                original: { type: 'string' },
                correction: { type: 'string' },
                type: { type: 'string' },
                explanationAr: { type: 'string' },
              },
              required: ['original', 'correction', 'type', 'explanationAr'],
            },
          },
          tipsAr: { type: 'array', items: { type: 'string' } },
        },
        required: ['correctedText', 'score', 'issues', 'tipsAr'],
      },
    });
    return { data, usedDemo: false };
  } catch (err) {
    return {
      data: buildDemoGrammarCheck({ text }),
      usedDemo: true,
      fallbackReason: err?.message,
    };
  }
}

export async function sendEnglishTutorMessage({
  apiKey,
  model,
  demoMode,
  stage,
  scenario,
  history,
  userMessage,
}) {
  if (demoMode || !apiKey?.trim()) {
    await new Promise((r) => setTimeout(r, 450));
    return {
      data: buildDemoChatReply({ userMessage, scenario, stage }),
      usedDemo: true,
    };
  }

  const stageGuide = STAGES[stage]?.en?.promptGuide || STAGES.middle.en.promptGuide;
  const transcript = (history || [])
    .slice(-8)
    .map((m) => `${m.role === 'user' ? 'Student' : 'Tutor'}: ${m.text}`)
    .join('\n');

  try {
    const data = await callGeminiInteraction({
      apiKey,
      model,
      systemInstruction: `You are an encouraging English conversation tutor speaking with an Arabic-speaking student (${stageGuide}). Scenario: ${scenario}. Keep responses natural, warm, and conversational (2-3 sentences + a follow-up question). If the student made ANY grammar/spelling/phrasing mistake in their latest message, populate "correction" with original, corrected, and a friendly explanation in Arabic ("noteAr"); otherwise set correction to null. Return valid JSON.`,
      prompt: `Conversation so far:\n${transcript}\nStudent: ${userMessage}\n\nRespond naturally as the English tutor, include a brief Arabic helper hint ("replyArHint"), optional "correction" object (or null), and 3 short suggested next replies in English ("suggestions").`,
      jsonSchema: {
        type: 'object',
        properties: {
          replyEn: { type: 'string' },
          replyArHint: { type: 'string' },
          correction: {
            type: ['object', 'null'],
            properties: {
              original: { type: 'string' },
              corrected: { type: 'string' },
              noteAr: { type: 'string' },
            },
          },
          suggestions: { type: 'array', items: { type: 'string' } },
        },
        required: ['replyEn', 'replyArHint', 'suggestions'],
      },
    });
    return { data, usedDemo: false };
  } catch (err) {
    return {
      data: buildDemoChatReply({ userMessage, scenario, stage }),
      usedDemo: true,
      fallbackReason: err?.message,
    };
  }
}
