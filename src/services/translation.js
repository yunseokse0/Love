import { chatAPI } from './api';

// Google Translate API 연동
export const translateText = async (text, targetLanguage) => {
  try {
    const response = await chatAPI.translateMessage(text, targetLanguage);
    return response.data.translatedText;
  } catch (error) {
    console.error('Translation error:', error);
    return text; // 번역 실패 시 원본 반환
  }
};

// 언어 코드 매핑
export const languageCodes = {
  ko: 'ko', // 한국어
  en: 'en', // 영어
  ja: 'ja', // 일본어
  zh: 'zh-CN', // 중국어 간체
};

// 감정 키워드 감지
export const emotionalKeywords = {
  ko: ['사랑해', '보고싶어', '행복해', '좋아해', '그리워'],
  en: ['love you', 'miss you', 'happy', 'like you'],
  ja: ['愛してる', '会いたい', '幸せ', '好き'],
  zh: ['爱你', '想你', '幸福', '喜欢你'],
};

export const detectEmotion = (text, language = 'ko') => {
  const keywords = emotionalKeywords[language] || emotionalKeywords.ko;
  return keywords.some(keyword => text.toLowerCase().includes(keyword.toLowerCase()));
};

