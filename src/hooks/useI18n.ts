import { useTranslation } from 'react-i18next';
import { changeLanguage, getCurrentLanguage, isRTL } from '../i18n';

export const useI18n = () => {
  const { t } = useTranslation();

  return {
    t,
    changeLanguage,
    getCurrentLanguage,
    isRTL: isRTL(),
    currentLanguage: getCurrentLanguage(),
  };
}; 