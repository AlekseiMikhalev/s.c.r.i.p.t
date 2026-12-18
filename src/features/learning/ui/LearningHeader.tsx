import { useTranslation } from 'react-i18next';
import styles from './LearningHeader.module.css';

interface LearningHeaderProps {
  /** BCP 47 tag of the language being learned, e.g. `es-ES`. */
  contentLanguage: string;
  title: string;
}

/** "My Spanish" over the screen's title; one heading, so the page has a single h1. */
export function LearningHeader({ contentLanguage, title }: LearningHeaderProps) {
  const { t, i18n } = useTranslation('learning');
  const code = contentLanguage.split('-')[0] ?? contentLanguage;
  const language = new Intl.DisplayNames([i18n.language], { type: 'language' }).of(code) ?? code;
  return (
    <h1 className={styles.title}>
      <span className={styles.eyebrow}>{t('eyebrow', { language })}</span>{' '}
      <span className={styles.subtitle}>{title}</span>
    </h1>
  );
}
