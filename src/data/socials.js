import { Code2, Github, Instagram, Linkedin, Terminal, Trophy } from 'lucide-react'

export const email = 'vsyaswanth008@gmail.com'
export const resume = '/Yaswanth_Resume.pdf'

/** @typedef {{ name: string, href: string, handle: string, icon: import('lucide-react').LucideIcon }} Profile */
export const githubUsername = 'Yaswanth876'
export const github = 'https://github.com/' + githubUsername

/** @type {Profile[]} */
const social = [
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/yaswanthv876/',
    handle: 'yaswanthv876',
    icon: Linkedin,
  },
  {
    name: 'GitHub',
    href: github,
    handle: githubUsername,
    icon: Github,
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/itz_yaswxnt/',
    handle: 'itz_yaswxnt',
    icon: Instagram,
  },
]

/** @type {Profile[]} */
const coding = [
  {
    name: 'LeetCode',
    href: 'https://leetcode.com/u/vsyaswanth008/',
    handle: 'vsyaswanth008',
    icon: Code2,
  },
  {
    name: 'HackerRank',
    href: 'https://www.hackerrank.com/profile/vsyaswanth008',
    handle: 'vsyaswanth008',
    icon: Terminal,
  },
  {
    name: 'SkillRack',
    href: 'http://www.skillrack.com/profile/513616/27e0aa1d6f9442b3815f72c2d77f52b61f1957de',
    handle: '513616',
    icon: Trophy,
  },
]

export const profileGroups = [
  { label: 'Social', profiles: social },
  { label: 'Coding profiles', profiles: coding },
]
export const featuredProfiles = [...social, ...coding].filter(({ name }) =>
  ['LinkedIn', 'GitHub', 'LeetCode'].includes(name),
)
