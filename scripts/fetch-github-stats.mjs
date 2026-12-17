import { existsSync } from 'node:fs'
import { writeFile, rename } from 'node:fs/promises'
import { githubUsername } from '../src/data/socials.js'
import { streaks } from './streaks.mjs'

const output = new URL('../src/data/github-stats.json', import.meta.url)
const fields = `
  name url description isPrivate primaryLanguage { name color }
  stargazerCount forkCount pushedAt
`

// GitHub's default contributionsCollection covers the preceding year.
const profileQuery = `
  query Profile($login: String!) {
    user(login: $login) {
      login url avatarUrl
      repositories(first: 1, privacy: PUBLIC) { totalCount }
      pinnedItems(first: 6, types: REPOSITORY) {
        nodes { ... on Repository { ${fields} } }
      }
      contributionsCollection {
        contributionCalendar {
          totalContributions
          weeks {
            contributionDays { date contributionCount contributionLevel }
          }
        }
      }
    }
  }
`

const recentQuery = `
  query Recent($login: String!) {
    user(login: $login) {
      repositories(first: 6, privacy: PUBLIC, isFork: false, isArchived: false,
        ownerAffiliations: [OWNER], orderBy: { field: PUSHED_AT, direction: DESC }) {
        nodes { ${fields} }
      }
    }
  }
`

async function query(document) {
  const response = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: {
      Authorization: 'Bearer ' + process.env.GITHUB_TOKEN,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ query: document, variables: { login: githubUsername } }),
    signal: AbortSignal.timeout(15000),
  })
  if (!response.ok) throw new Error('GitHub HTTP ' + response.status)
  const { data, errors } = await response.json()
  if (errors?.length || !data?.user) throw new Error('Incomplete GitHub GraphQL response')
  return data.user
}

async function repositories(pinned) {
  const repos = pinned.filter((repo) => repo?.isPrivate === false)
  if (repos.length) return repos
  const recent = await query(recentQuery)
  return recent.repositories.nodes.filter((repo) => repo?.isPrivate === false)
}

async function sync() {
  if (!process.env.GITHUB_TOKEN && existsSync('.env')) process.loadEnvFile('.env')
  if (!process.env.GITHUB_TOKEN) throw new Error('GITHUB_TOKEN is missing')

  const user = await query(profileQuery)
  const repos = await repositories(user.pinnedItems.nodes)
  const calendar = user.contributionsCollection.contributionCalendar
  const levels = ['NONE', 'FIRST_QUARTILE', 'SECOND_QUARTILE', 'THIRD_QUARTILE', 'FOURTH_QUARTILE']
  const weeks = calendar.weeks.map(({ contributionDays }) => ({
    days: contributionDays.map(({ date, contributionCount: count, contributionLevel }) => {
      const level = levels.indexOf(contributionLevel)
      if (level < 0 || !Number.isInteger(count) || !Number.isFinite(Date.parse(date))) {
        throw new Error('Invalid contribution day')
      }
      return { date, count, level }
    }),
  }))
  const days = weeks.flatMap((week) => week.days)
  if (!days.length) throw new Error('Empty contribution calendar')
  const generatedAt = new Date().toISOString()
  const snapshot = {
    username: user.login,
    profileUrl: user.url,
    avatarUrl: user.avatarUrl,
    generatedAt,
    totalContributions: calendar.totalContributions,
    ...streaks(days, generatedAt.slice(0, 10)),
    publicRepos: user.repositories.totalCount,
    weeks,
    repos: repos.map((repo) => ({
      name: repo.name,
      url: repo.url,
      description: repo.description,
      language: repo.primaryLanguage?.name ?? null,
      languageColor: repo.primaryLanguage?.color ?? null,
      stars: repo.stargazerCount,
      forks: repo.forkCount,
      updatedAt: repo.pushedAt,
    })),
  }

  const temp = new URL('github-stats.json.tmp', output)
  await writeFile(temp, JSON.stringify(snapshot, null, 2) + '\n')
  await rename(temp, output)
  console.log('Updated GitHub stats for ' + user.login)
}

sync().catch((error) => {
  console.warn('GitHub stats skipped: ' + error.message + '. Keeping the existing snapshot.')
})
