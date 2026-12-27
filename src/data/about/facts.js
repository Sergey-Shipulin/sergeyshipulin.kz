import { experienceLabel } from '../../utils/experience'

// Цифры «обо мне» для главной и страницы /about/. Стаж считается от даты.
// Число проектов при сборке сверяется со списком в projects.js.
export const PROJECTS_COUNT = 22

export const facts = {
  experience: experienceLabel(),
  projects: String(PROJECTS_COUNT),
  students: '100+',
  leads: '500+'
}
