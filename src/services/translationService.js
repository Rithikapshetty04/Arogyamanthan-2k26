export const translations = {
  en: { greeting: 'Hello', save: 'Save', error: 'An error occurred' },
  kn: { greeting: 'ಹಲೋ', save: 'ಉಳಿಸಿ', error: 'ತಪ್ಪು ಸಂಭವಿಸಿದೆ' },
  hi: { greeting: 'नमस्ते', save: 'सहेजें', error: 'एक त्रुटि हुई' },
  ta: { greeting: 'வணக்கம்', save: 'சேமி', error: 'பிழை ஏற்பட்டது' },
  te: { greeting: 'హలో', save: 'సేవ్', error: 'లోపం వచ్చింది' },
}

export function translateText(key, language = 'en') {
  return translations[language]?.[key] || translations.en[key] || key
}
