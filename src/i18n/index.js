import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import * as SecureStore from 'expo-secure-store';

import ko from './locales/ko.json';
import en from './locales/en.json';
import ja from './locales/ja.json';
import zh from './locales/zh.json';

const resources = {
  ko: { translation: ko },
  en: { translation: en },
  ja: { translation: ja },
  zh: { translation: zh },
};

export const setupI18n = async () => {
  let savedLanguage = await SecureStore.getItemAsync('appLanguage');
  if (!savedLanguage) {
    savedLanguage = 'ko'; // 기본값: 한국어
  }

  i18n
    .use(initReactI18next)
    .init({
      resources,
      lng: savedLanguage,
      fallbackLng: 'ko',
      interpolation: {
        escapeValue: false,
      },
    });

  return i18n;
};

export default i18n;

