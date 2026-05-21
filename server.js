const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const fetch = require('node-fetch');

// 환경 변수 로드
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// 미들웨어 설정
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());
app.use(express.static('public')); // public 디렉토리 정적 파일 서빙

// OpenRouter API 키 선택 (우선순위: OPENROUTER_API_KEY -> Studykey)
const getApiKey = () => {
  const apiKey = process.env.OPENROUTER_API_KEY;
  if (apiKey && apiKey !== 'YOUR_OPENROUTER_API_KEY') {
    return apiKey;
  }
  return process.env.Studykey;
};

// POST /api/analyze 엔드포인트
app.post('/api/analyze', async (req, res) => {
  try {
    const { diaryText } = req.body;

    // 클라이언트 입력 유효성 검사
    if (!diaryText || typeof diaryText !== 'string' || diaryText.trim() === '') {
      return res.status(400).json({
        error: '일기 내용을 입력해 주세요. 당신의 소중한 이야기가 궁금해요.',
        emotion: '평온',
        score: 0,
        empathyMessage: '입력된 일기 내용이 없습니다. 소중한 하루를 한 줄로 들려주세요.'
      });
    }

    const apiKey = getApiKey();
    if (!apiKey) {
      console.error('API Key is missing in env configurations.');
      return res.status(500).json({
        error: 'AI 비서가 잠시 휴식 중이에요. 잠시 후 다시 일기를 들려주세요.',
        emotion: '평온',
        score: 50,
        empathyMessage: '마음 분석 서버가 잠시 휴식 중이에요. 하지만 오늘 하루 정말 수고 많으셨고, 당신이 어떤 감정을 느꼈든 다 소중하답니다. 힘내세요!'
      });
    }

    console.log(`[Diary Text Received]: "${diaryText}"`);

    // OpenRouter API 프롬프트 구성
    const systemPrompt = `당신은 사용자의 일기를 분석하고 깊이 공감해주는 따뜻한 인공지능 공감 요정입니다.
사용자가 작성한 일기(diaryText)를 분석하여 다음 조건에 맞게 정확히 하나의 JSON 객체로만 답변해야 합니다. 마크다운 기호(\`\`\`json ... \`\`\`)나 다른 설명 텍스트 없이 순수한 JSON 데이터만 반환하세요.

반환할 JSON 구조:
{
  "emotion": "슬픔" | "기쁨" | "분노" | "불안" | "평온" | "피로",
  "score": 0~100 사이의 정수 (해당 감정의 강도),
  "empathyMessage": "따뜻하고 공감 가득한 위로 및 응원의 한마디 (3줄 이내)"
}

규칙:
1. "emotion" 필드는 반드시 "슬픔", "기쁨", "분노", "불안", "평온", "피로" 중 하나여야 합니다.
2. "score" 필드는 0에서 100 사이의 정수여야 합니다.
3. "empathyMessage" 필드는 일기 내용에 맞는 깊은 공감과 위로를 주는 말이어야 하며, 3줄 이내여야 합니다.
4. 출력물에는 JSON 이외의 어떠한 설명, 서론, 결론, 마크다운 백틱(\`\`\`)도 포함해서는 안 됩니다.`;

    const userPrompt = `사용자의 일기: "${diaryText}"`;

    // OpenRouter API 호출 시도할 모델 리스트 (가장 좋은 무료 딥시크 모델들)
    const modelsToTry = [
      'deepseek/deepseek-chat:free',
      'deepseek/deepseek-r1:free',
      'deepseek/deepseek-chat'
    ];

    let response;
    let data;
    let successModel = '';

    for (const model of modelsToTry) {
      try {
        console.log(`[OpenRouter API Call] Trying model: ${model}`);
        const tempRes = await fetch('https://openrouter.ai/api/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${apiKey}`,
            'HTTP-Referer': 'https://github.com/vibe-coding/ai-empathy-diary',
            'X-Title': 'AI Empathy Diary'
          },
          body: JSON.stringify({
            model: model,
            messages: [
              { role: 'system', content: systemPrompt },
              { role: 'user', content: userPrompt }
            ],
            temperature: 0.7
          })
        });

        if (tempRes.ok) {
          const tempJson = await tempRes.json();
          if (tempJson.choices && tempJson.choices.length > 0) {
            response = tempRes;
            data = tempJson;
            successModel = model;
            console.log(`[OpenRouter API Success] Model ${model} responded successfully.`);
            break;
          }
        } else {
          const errText = await tempRes.text();
          console.warn(`[OpenRouter API Warning] Model ${model} failed: ${tempRes.status} - ${errText}`);
        }
      } catch (err) {
        console.warn(`[OpenRouter API Warning] Model ${model} request error:`, err.message);
      }
    }

    if (!data) {
      throw new Error('All attempted OpenRouter models failed to respond.');
    }

    const rawResponse = data.choices[0].message.content;
    console.log(`[Raw AI Response from ${successModel}]: ${rawResponse}`);

    // AI 응답 파싱 및 정제
    let cleanedText = rawResponse.trim();
    const jsonMatch = cleanedText.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      cleanedText = jsonMatch[0];
    }

    let parsedResult;
    try {
      parsedResult = JSON.parse(cleanedText);
    } catch (parseError) {
      console.error('Failed to parse AI response as JSON:', rawResponse);
      throw new Error('AI 응답을 JSON 형식으로 파싱하는 데 실패했습니다.');
    }

    // JSON 스키마 기본 보장 검사
    const validEmotions = ['슬픔', '기쁨', '분노', '불안', '평온', '피로'];
    const emotion = validEmotions.includes(parsedResult.emotion) ? parsedResult.emotion : '평온';
    const score = typeof parsedResult.score === 'number' && !isNaN(parsedResult.score)
      ? Math.min(Math.max(Math.round(parsedResult.score), 0), 100)
      : 50;
    const empathyMessage = parsedResult.empathyMessage || '오늘 하루 정말 수고 많으셨어요. 당신의 내일을 응원합니다.';

    const finalResponse = { emotion, score, empathyMessage };
    console.log('[Analysis Success]:', finalResponse);

    return res.json(finalResponse);

  } catch (error) {
    console.error('[Error in /api/analyze]:', error);
    
    // 친절한 기본 실패 응답
    return res.status(500).json({
      error: 'AI 비서가 잠시 휴식 중이에요. 잠시 후 다시 일기를 들려주세요.',
      emotion: '평온',
      score: 50,
      empathyMessage: '마음 분석 서버가 잠시 휴식 중이에요. 하지만 오늘 하루 정말 수고 많으셨고, 당신이 어떤 감정을 느꼈든 다 소중하답니다. 힘내세요!'
    });
  }
});

// 서버 기동
app.listen(PORT, () => {
  console.log(`==================================================`);
  console.log(`  AI Empathy Diary Backend Server is running!`);
  console.log(`  Local Address: http://localhost:${PORT}`);
  console.log(`==================================================`);
});
