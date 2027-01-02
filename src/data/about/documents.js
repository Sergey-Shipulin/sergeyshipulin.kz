import { typo } from '../../utils/typography'

// file — имя скана в assets/images/documents: <file>.webp открывается по клику,
// <file>-small.webp показывается в карточке.
export const letters = typo([
  { file: 'letter-rocket-study', title: 'ТОО «Rocket Study»', quote: '«Показал себя ответственным сотрудником, самостоятельно справляющимся с огромным объемом работ»', text: 'Камиев Самат, ведущий разработчик' },
  { file: 'letter-click-logistics', title: 'ТОО «Click Logistics»', quote: '«Специалист, которому можно доверить сложные задачи»', text: 'Каримов Камиль, директор' },
  { file: 'letter-ozimiz', title: 'IT-холдинг «OZIMIZ.KZ»', quote: '«Не только талантливый кодер, но и эффективный лидер команды»', text: 'Омирзак Ернар, генеральный директор' },
  { file: 'letter-netdev', title: 'NetDev (ТОО «Qala Agency»)', quote: '«Проекты успешно завершались в срок и с высоким качеством»', text: 'Несипбаев Самат, директор' }
])

export const certificates = typo([
  { file: 'cert-mentoring', title: 'Школа наставничества', text: 'НПП РК «Атамекен», 2026' },
  { file: 'cert-marketing', title: 'Интернет-маркетолог', text: 'GeekBrains, 2024' },
  { file: 'cert-coursera', title: 'Introduction to Project Management', text: 'Coursera' },
  { file: 'cert-javascript', title: 'JavaScript Tutorial', text: 'SoloLearn' },
  { file: 'cert-javascript-basic', title: 'JavaScript Basics', text: 'SoloLearn' },
  { file: 'cert-html', title: 'HTML', text: 'SoloLearn' },
  { file: 'cert-css', title: 'CSS', text: 'SoloLearn' }
])

export const thanksTall = typo([
  { file: 'thanks-worldskills-2025', title: 'WorldSkills Qonaev 2025', text: 'Независимый эксперт, «Веб-технологии»' },
  { file: 'thanks-worldskills-2026-expert', title: 'WorldSkills Qonaev 2026', text: 'Независимый эксперт, «Веб-технологии»' },
  { file: 'thanks-worldskills-2026', title: 'WorldSkills Qonaev 2026', text: 'За вклад в проведение чемпионата' }
])
export const thanksWide = typo([
  { file: 'thanks-digital-office', title: 'Управление цифровых технологий', text: 'Алматинская область, 2025' },
  { file: 'thanks-amanat', title: 'AMANAT, «Жастар Рухы»', text: 'За развитие Alatau IT Hub' },
  { file: 'thanks-alatau-hub', title: 'Alatau Hub', text: 'За вклад в цифровое развитие области' },
  { file: 'thanks-alatau-hub-camp', title: 'Alatau Hub', text: 'За участие в IT-лагере и Pitch Day' }
])
