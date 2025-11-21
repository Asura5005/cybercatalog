import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      "Welcome to": "Welcome to",
      "Teachers": "Teachers",
      "Schedule": "Schedule",
      "Materials": "Materials",
      "Events": "Events",
      "Gallery": "Gallery",
      "See more": "See more",
      "Dark Mode": "Dark Mode",
      "Light Mode": "Light Mode"
    }
  },
  ru: {
    translation: {
      "Welcome to": "Добро пожаловать в",
      "Teachers": "Учителя",
      "Schedule": "Расписание",
      "Materials": "Материалы",
      "Events": "Мероприятия",
      "Gallery": "Галерея",
      "See more": "Подробнее",
      "Dark Mode": "Тёмный режим",
      "Light Mode": "Светлый режим"
    }
  },
  uz: {
    translation: {
      "Welcome to": "Xush kelibsiz",
      "Teachers": "O‘qituvchilar",
      "Schedule": "Dars jadvali",
      "Materials": "Materiallar",
      "Events": "Tadbirlar",
      "Gallery": "Galereya",
      "See more": "Batafsil",
      "Dark Mode": "Tungi rejim",
      "Light Mode": "Kunduzgi rejim"
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en',
    fallbackLng: 'en',
    interpolation: { escapeValue: false }
  });

export default i18n;
