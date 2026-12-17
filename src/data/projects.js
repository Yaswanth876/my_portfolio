/**
 * @typedef {Object} Project
 * @property {string} title
 * @property {'AI/ML' | 'Full Stack' | 'Ongoing'} category
 * @property {string} description
 * @property {string[]} tech
 * @property {string} [host]
 * @property {string} [github]
 * @property {string} [live]
 * @property {string} [status]
 */
/** @type {Project[]} */
export const projects = [
  {
    title: 'TCE-Connect',
    category: 'Full Stack',
    description: 'Students can register for department club events at TCE.',
    tech: ['MERN'],
    host: 'Render + Vercel',
    github: 'https://github.com/Yaswanth876/tce-connect-deploy',
    live: 'https://tce-connect-frontend.vercel.app/',
  },
  {
    title: 'TCE-COAS',
    category: 'Full Stack',
    description: 'TCE-COAS automates the calculation of course outcome attainment.',
    tech: ['React', 'Supabase', 'FastAPI'],
    host: 'Render + Vercel',
    github: 'https://github.com/Yaswanth876/CO',
    live: 'https://tce-coas.vercel.app/',
  },
  {
    title: 'Grocery-POS-System',
    category: 'Full Stack',
    description: 'This point-of-sale system handles billing for grocery purchases.',
    tech: ['React', 'Flask', 'MySQL'],
    host: 'Render + Vercel',
    github: 'https://github.com/Yaswanth876/grocery-pos-system',
    live: 'https://grocery-pos-app.vercel.app',
  },
  {
    title: 'MultiVerse',
    category: 'Full Stack',
    description: 'MultiVerse lets people watch together in an online watch party.',
    tech: ['MERN', 'Cloudflare'],
    host: 'Render',
    github: 'https://github.com/Yaswanth876/MultiVerse',
    live: 'https://multi-verse.onrender.com',
  },
  {
    title: 'QR-Forge',
    category: 'Full Stack',
    description: 'QR-Forge generates QR codes from user input.',
    tech: ['HTML', 'CSS', 'Flask'],
    host: 'Render',
    github: 'https://github.com/Yaswanth876/QR_Forge',
    live: 'https://qr-forge.onrender.com',
  },
  {
    title: 'FeelTrack',
    category: 'AI/ML',
    description: 'FeelTrack analyzes the sentiment of text using a pretrained model from Hugging Face.',
    tech: ['HTML', 'CSS', 'JavaScript', 'Flask', 'Hugging Face'],
    host: 'Render',
    github: 'https://github.com/Yaswanth876/FeelTrack',
    live: 'https://feeltrack.onrender.com',
  },
  {
    title: 'InspireMe',
    category: 'Full Stack',
    description: 'InspireMe displays a randomly selected quote.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/Yaswanth876/InspireMe',
    live: 'https://inspire-me-hazel.vercel.app/',
  },
  {
    title: 'Sethu-Store',
    category: 'Full Stack',
    description: 'This landing page introduces the Sethu grocery store.',
    tech: ['React.js'],
    host: 'Vercel',
    github: 'https://github.com/Yaswanth876/sethu-store',
    live: 'https://sethu-store.vercel.app/',
  },
  {
    title: 'TCE-Cyclothon',
    category: 'Full Stack',
    description: 'This landing page promotes a cycling event to raise awareness about drug abuse.',
    tech: ['Next.js'],
    host: 'Vercel',
    github: 'https://github.com/Yaswanth876/tce-cyclothon',
    live: 'https://tce-cyclothon27.vercel.app',
  },
  {
    title: 'RedStone',
    category: 'Full Stack',
    description: 'RedStone helps students manage their class timetables.',
    tech: ['MERN'],
    host: 'Render + Vercel',
    github: 'https://github.com/Yaswanth876/RedStone',
    live: 'https://red-stone-nine.vercel.app/',
  },
  {
    title: 'RemindMe',
    category: 'Full Stack',
    description: 'RemindMe lets users set reminders for tasks.',
    tech: ['React.js'],
    host: 'Netlify',
    github: 'https://github.com/Yaswanth876/RemindMe',
    live: 'https://remind-meee.netlify.app/',
  },
  {
    title: 'April',
    category: 'Ongoing',
    status: 'In progress',
    description: 'April is a desktop assistant for launching AI agents.',
    tech: ['Python', 'PySide6'],
  },
]
