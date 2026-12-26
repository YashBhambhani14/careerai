import { careers } from '../data/careers'

const matches = (chosen, wanted) => wanted.filter((item) => chosen.includes(item))
const join = (items) => items.join(' and ').toLowerCase()

export function recommend(answers) {
  return careers.map((c) => {
    const interests = matches(answers.interests, c.interests)
    const skills = matches(answers.skills, c.skills)
    const envs = matches(answers.environments, c.environments)
    const academic = c.backgrounds.includes(answers.background)
    const score =
      (interests.length / c.interests.length) * 40 +
      (skills.length / c.skills.length) * 30 +
      (academic ? 20 : 0) +
      (envs.length / c.environments.length) * 10

    const reasons = []
    if (interests.length) reasons.push(`Your interest in ${join(interests.slice(0, 2))} fits this role.`)
    if (skills.length) reasons.push(`Your ${join(skills.slice(0, 2))} skills align with it.`)
    if (academic) reasons.push(`Your ${answers.background} background is relevant.`)
    if (envs.length) reasons.push(`It offers the ${join(envs)} you prefer.`)
    if (!reasons.length) reasons.push('Few of your answers match this career yet.')

    return { ...c, raw: score, score: Math.round(score), reasons, preferred: c.category === answers.preference }
  })
  // Career preference only breaks ties; it does not change the percentage.
  .sort((a, b) => b.raw - a.raw || b.preferred - a.preferred)
  .slice(0, 3)
}
