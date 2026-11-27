import htmlLogo from './assets/html.png'
import cssLogo from './assets/css.png'
import jsLogo from './assets/js.png'
import reactLogo from './assets/react.png'
import phpLogo from './assets/php.png'
import laravelLogo from './assets/laravel.png'
import mysqlLogo from './assets/mysql.png'

export const SKILLS = [
  { name: 'HTML', img: htmlLogo, level: 90 },
  { name: 'CSS', img: cssLogo, level: 85 },
  { name: 'JavaScript', img: jsLogo, level: 80 },
  { name: 'React', img: reactLogo, level: 78 },
  { name: 'PHP', img: phpLogo, level: 82 },
  { name: 'Laravel', img: laravelLogo, level: 75 },
  { name: 'MySQL', img: mysqlLogo, level: 80 },
]

export const PROJECTS = [
  {
    title: 'StudentAI',
    tag: 'Featured • Full Stack',
    desc: 'AI learning platform for students.',
    points: ['AI study assistant', 'Smart notes & quiz generation', 'Personal learning dashboard'],
    tech: ['React', 'PHP', 'Laravel', 'MySQL'],
    live: 'https://studentai-frontend.pages.dev',
    featured: true,
  },
  { title: 'E-Commerce Website', tag: 'Full Stack', desc: 'Online store with cart & admin panel.', tech: ['PHP', 'Laravel', 'MySQL'], live: '#' },
  { title: 'School Management System', tag: 'Full Stack', desc: 'Attendance, fees & student records.', tech: ['Laravel', 'MySQL', 'Bootstrap'], live: '#' },
  { title: 'Portfolio Website', tag: 'Frontend', desc: 'This modern portfolio with orbit animation.', tech: ['React', 'CSS'], live: '#' },
]
