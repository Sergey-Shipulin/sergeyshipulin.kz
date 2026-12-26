<script setup>
import { typo } from '../../utils/typography'
import ToolStatus from './ToolStatus.vue'

// Схема на первом экране: у каждого инструмента своя.
defineProps({ name: { type: String, required: true } })

const ladder = typo([
  ['3 года', 'Каким станет бизнес, если всё получится'],
  ['1 год', 'Что нужно доказать, чтобы это стало возможным'],
  ['3 месяца', 'Что должно заработать к концу квартала'],
  ['1 месяц', 'Какой результат снимет главное ограничение']
])
const limit = typo('То, что сильнее всего мешает цели на месяц. Связывает таблицу с работой на неделю.')

const canvas = [
  { title: 'Продукт', text: 'Мы знаем, что нужно клиенту', cells: [['Проблема', 'ok'], ['Целевая аудитория', 'ok'], ['Решение', 'ok'], ['Ценностное предложение', 'warn'], ['Конкуренты', 'warn']] },
  { title: 'Бизнес', text: 'На продукте можно зарабатывать', cells: [['Метрики', 'warn'], ['Пилот', 'warn'], ['Стейкхолдеры', 'warn'], ['Рынок', 'warn']] },
  { title: 'Выход на рынок', text: 'Клиентов можно привлекать системно', cells: [['Маркетинг', 'warn'], ['Продажи', 'warn']] },
  { title: 'Масштабирование', text: 'Модель выдержит рост', cells: [['План роста', 'warn']] }
]

const steps = ['Предложение', 'Проблема', 'MVP', 'Подтверждение', 'Первые продажи']
const segments = typo([
  { name: 'Пекарни: сотрудник не вышел на смену', cells: [['Замена за 30 минут', 'ok'], ['9 из 12 назвали проблему сами', 'ok'], ['Искали замены вручную для 2 пекарен', 'ok'], ['Обе просят продолжать', 'ok'], ['3 оплаты: ценят скорость', 'ok']] },
  { name: 'Кофейни: график собирают в мессенджере', cells: [['График за 10 минут', 'ok'], ['7 из 10 назвали проблему сами', 'ok'], ['Собрали график вручную для 1 кофейни', 'ok'], ['Готовим образцы для 5 кофеен', 'bad'], ['', 'off']] },
  { name: 'Сети: график ведёт кадровик', idle: true, cells: [['Пока нет', 'off'], ['Не в работе', 'off'], ['', 'off'], ['', 'off'], ['', 'off']] }
])

const hadi = typo([
  ['H', 'Гипотеза', 'Что изменим и какую цифру это сдвинет'],
  ['A', 'Действие', 'Что сделаем за неделю, чтобы это проверить'],
  ['D', 'Данные', 'Что посчитаем и где запишем'],
  ['I', 'Вывод', 'Подтвердилась гипотеза или нет и что делаем дальше']
])

const weeks = [
  { title: 'План на квартал', text: '1 проверка', on: w => w === 13 },
  { title: 'Циклы по две недели', text: '6 проверок', on: w => w % 2 === 0 },
  { title: 'Недельные циклы', text: '13 проверок', on: () => true }
]
</script>

<template>
  <div v-if="name === 'goals'" class="visual">
    <div class="v-ladder">
      <div v-for="[title, text] in ladder" :key="title" class="v-cell"><h2>{{ title }}</h2><p>{{ text }}</p></div>
    </div>
    <div class="v-strip"><b>Главное ограничение</b><span>{{ limit }}</span></div>
  </div>

  <div v-else-if="name === 'canvas'" class="visual">
    <div class="v-canvas">
      <div v-for="col in canvas" :key="col.title">
        <h2>{{ col.title }}</h2>
        <p>{{ col.text }}</p>
        <ul><li v-for="[label, status] in col.cells" :key="label" class="v-cell" :class="status">{{ label }}</li></ul>
      </div>
    </div>
    <div class="v-legend"><ToolStatus status="ok">Проверенная гипотеза: 3</ToolStatus><ToolStatus status="warn">Рабочая гипотеза: 9</ToolStatus><span>Статусы из примера ниже</span></div>
  </div>

  <div v-else-if="name === 'traction'" class="visual">
    <div class="v-map">
      <div class="v-map-row v-map-head" aria-hidden="true"><span>Сегмент</span><span v-for="s in steps" :key="s">{{ s }}</span></div>
      <div v-for="seg in segments" :key="seg.name" class="v-map-row" :class="{ idle: seg.idle }">
        <h2>{{ seg.name }}</h2>
        <div v-for="([text, status], i) in seg.cells" :key="i" class="v-cell" :class="[status, { empty: !text }]"><small>{{ steps[i] }}</small><span>{{ text }}</span></div>
      </div>
    </div>
    <div class="v-legend"><ToolStatus status="ok">Доказано фактом</ToolStatus><ToolStatus status="bad">Красная ячейка: работа на эту неделю</ToolStatus><span>Цифры придуманы для иллюстрации</span></div>
  </div>

  <div v-else-if="name === 'hadi'" class="visual">
    <div class="v-hadi">
      <div v-for="[letter, title, text] in hadi" :key="letter" class="v-cell"><b aria-hidden="true">{{ letter }}</b><h2>{{ title }}</h2><p>{{ text }}</p></div>
    </div>
    <div class="v-strip center"><i aria-hidden="true">←</i><b>Вывод одной недели становится гипотезой следующей</b></div>
  </div>

  <div v-else-if="name === 'agile'" class="visual">
    <div v-for="row in weeks" :key="row.title" class="v-weeks">
      <div><h2>{{ row.title }}</h2><small>{{ row.text }}</small></div>
      <div class="v-weeks-line" aria-hidden="true"><span v-for="w in 13" :key="w" :class="{ on: row.on(w) }">{{ w }}</span></div>
    </div>
    <div class="v-legend"><ToolStatus status="accent">Показали клиенту и можем исправить план</ToolStatus><span>В квартале 13 недель</span></div>
  </div>
</template>
