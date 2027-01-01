export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

export const rotatingWords = ['Machine Learning', 'React', 'Python', 'Azure ML']

export const socialLinks = [
  { label: 'GitHub', href: 'https://github.com/rymonindra' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/monindra-roy/' },
]

export const contactEmail = 'monindraroy2000@gmail.com'

export const seasonOptions = [
  { value: 'winter', label: 'Snow' },
  { value: 'rain', label: 'Rain' },
  { value: 'spring', label: 'Spring' },
  { value: 'autumn', label: 'Autumn' },
  { value: 'off', label: 'Off' },
]

export const skillGroups = [
  {
    title: 'Programming',
    skills: ['Python', 'JavaScript'],
  },
  {
    title: 'Machine Learning',
    skills: ['scikit-learn', 'Data Analysis'],
  },
  {
    title: 'Web',
    skills: ['React', 'HTML', 'CSS'],
  },
  {
    title: 'Tools',
    skills: ['GitHub', 'VS Code', 'Azure ML (learning)'],
  },
]

export const projects = [
  {
    title: 'Telecom Churn Prediction',
    description:
      'Machine learning project predicting which telecom customers will leave. I found a one-year renewal cliff, with 63.7% churn at 11-12 months, and my HistGradientBoosting model reached a ROC-AUC of 0.692.',
    tags: ['Python', 'scikit-learn', 'Machine Learning'],
    link: 'https://github.com/rymonindra/telecom-churn-prediction',
  },
  {
    title: 'Personal Portfolio Website',
    description:
      'This portfolio website, built with React and Vite and deployed on GitHub Pages. It presents my skills, projects, and contact information.',
    tags: ['React', 'Vite', 'CSS'],
    link: 'https://github.com/rymonindra/portfolio',
  },
]
