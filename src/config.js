// Контакты и внешние сервисы сайта.

export const PHONE = { href: 'tel:+77076634540', label: '+7 (707) 663 45 40' }
export const WHATSAPP_NUMBER = '77076634540'

// Счётчик Яндекс.Метрики, общий для сайта, блога и taplink. Тот же номер стоит в public/index.html
export const METRIKA_ID = 116886099

// Политика конфиденциальности: Google Документ, доступ на чтение по ссылке
export const PRIVACY_URL = 'https://docs.google.com/document/d/1tBh8UV7tdtSSMW0NdP_SBKJwe1daqCBoTpTWoY24mQ0/preview'

// Заявки уходят в Google Форму «Заявка с сайта sergeyshipulin.kz»
// (ответы — во вкладке «Ответы» формы, уведомления — на почту).
// Если форму пересоздадите, замените action и коды полей entry.*.
export const GOOGLE_FORM = {
  action: 'https://docs.google.com/forms/d/e/1FAIpQLSe4_DvaZcFeGgHbKcgVO9E403esEg0foVMbX_YIH4niymcY1g/formResponse',
  fields: {
    name: 'entry.472378760',
    phone: 'entry.889404817',
    telegram: 'entry.1481861068',
    email: 'entry.294922373',
    plan: 'entry.278573818',
    quiz: 'entry.1112790649',
    calc: 'entry.2079411903'
  }
}
