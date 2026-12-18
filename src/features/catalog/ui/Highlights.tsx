import { Clapperboard, Layers, Mic, ChartNoAxesColumn } from 'lucide-react';
import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import styles from './Highlights.module.css';

const ITEMS = [
  { key: 'stories', icon: <Clapperboard /> },
  { key: 'speak', icon: <Mic /> },
  { key: 'context', icon: <Layers /> },
  { key: 'progress', icon: <ChartNoAxesColumn /> },
] as const satisfies readonly { key: string; icon: ReactNode }[];

/** The four product promises under the Home hero. */
export function Highlights() {
  const { t } = useTranslation('catalog');
  return (
    <section aria-label={t('home.highlights')}>
      <ul className={styles.list}>
        {ITEMS.map(({ key, icon }) => (
          <li key={key} className={styles.item}>
            <span className={styles.icon} aria-hidden="true">
              {icon}
            </span>
            <span>
              <strong className={styles.title}>{t(`home.highlight.${key}.title`)}</strong>
              <span className={styles.body}>{t(`home.highlight.${key}.body`)}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
