import type { QuizQuestion } from '../types';

/** Her zaman 3 ipucu; eksikleri genel yönlendirme ile doldurur (doğrudan şık cevabı vermez). */
export function tripleHints(q: QuizQuestion, lang: 'tr' | 'en'): [string, string, string] {
  const custom = (lang === 'tr' ? q.hints?.tr : q.hints?.en)?.filter(Boolean) ?? [];
  const fb =
    lang === 'tr'
      ? [
          'Sorudaki anahtar kelimeyi bul; şıkları o kelimeyle tek tek eşleştir.',
          'React’e özgü terimleri genel “araç / veritabanı” cevaplarına tercih et.',
          'İki şıkkı elenen net bir gerekçe yaz; sonra kalanlar arasında karar ver.',
        ]
      : [
          'Find the keyword in the stem and match each option to it.',
          'Prefer React-specific wording over generic tooling/database answers.',
          'Eliminate two options with a one-line wrong reason, then decide.',
        ];
  return [custom[0] ?? fb[0], custom[1] ?? fb[1], custom[2] ?? fb[2]];
}
