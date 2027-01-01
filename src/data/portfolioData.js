export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Tech Stack', href: '#tech-stack' },
  { label: 'Contact', href: '#contact' },
]

export const rotatingWords = ['Machine Learning', 'Computer Vision', 'Python', 'Azure ML']

export const socialLinks = [
  { label: 'GitHub', href: 'https://github.com/rymonindra' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/monindra-roy/' },
]

export const contactEmail = 'rymonindra@gmail.com'; export const cvUrl = import.meta.env.BASE_URL + 'Monindra_Roy_CV.pdf'

export const seasonOptions = [
  { value: 'winter', label: 'Snow' },
  { value: 'rain', label: 'Rain' },
  { value: 'spring', label: 'Spring' },
  { value: 'autumn', label: 'Autumn' },
  { value: 'off', label: 'Off' },
]

const devicon = (name) =>
  `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${name}/${name}-original.svg`

export const techStack = [
  { name: 'Python', icon: devicon('python') },
  { name: 'JavaScript', icon: devicon('javascript') }, { name: 'C++', icon: devicon('cplusplus') },
  { name: 'HTML5', icon: devicon('html5') },
  { name: 'CSS3', icon: devicon('css3') },
  { name: 'React', icon: devicon('react') },
  { name: 'PyTorch', icon: devicon('pytorch') },
  { name: 'OpenCV', icon: devicon('opencv') },
  { name: 'NumPy', icon: devicon('numpy') },
  { name: 'Pandas', icon: devicon('pandas') },
  { name: 'scikit-learn', icon: devicon('scikitlearn') },
  { name: 'Matplotlib', icon: devicon('matplotlib') },
  { name: 'Jupyter', icon: devicon('jupyter') },
  { name: 'Kaggle', icon: devicon('kaggle') },
  { name: 'Git', icon: devicon('git') },
  { name: 'GitHub', icon: devicon('github') },
  { name: 'VS Code', icon: devicon('vscode') },
  { name: 'Node.js', icon: devicon('nodejs') },
  { name: 'Vite', icon: devicon('vitejs') },
  { name: 'Azure', icon: devicon('azure') }, { name: 'FastAPI', icon: devicon('fastapi') }, { name: 'MongoDB', icon: devicon('mongodb') },
]

export const skillGroups = [
  { title: 'Programming', skills: ['Python', 'JavaScript', 'C++'] },
  {
    title: 'Machine Learning',
    skills: ['Computer Vision', 'Deep Learning', 'PyTorch', 'NumPy', 'Pandas', 'scikit-learn', 'Matplotlib', 'Data Analysis'],
  },
  { title: 'Web / Backend', skills: ['React', 'HTML', 'CSS', 'FastAPI', 'MongoDB (database)'] },
  {
    title: 'Tools',
    skills: ['Git', 'GitHub', 'VS Code', 'Jupyter', 'Kaggle', 'Node.js', 'Vite', 'Azure ML (learning)'],
  },
]

export const projects = [
  {
    title: 'Telecom Churn Prediction',
    description:
      'Predicts which telecom customers will leave. Found a one-year renewal cliff, with 63.7% churn at 11-12 months. HistGradientBoosting model reached ROC-AUC 0.692.',
    tags: ['Python', 'scikit-learn', 'Machine Learning'],
    link: 'https://github.com/rymonindra/telecom-churn-prediction',
  },
  {
    title: 'Agri-Vision — Multiple Leaf Disease Classification',
    description:
      'Deep learning classification of 19 leaf disease classes across bottle gourd, papaya, and tomato using ConvNeXt-Tiny in PyTorch, trained on 3,753 deduplicated images with a stratified 70/15/15 split, capped oversampling, two-stage fine-tuning, MixUp and Grad-CAM analysis. Held-out test accuracy 77.26% with TTA (macro F1 0.7308, macro AUC 0.9849).',
    tags: ['PyTorch', 'ConvNeXt-Tiny', 'Computer Vision', 'Deep Learning'],
  },
  {
    title: 'Weather Forecasting Research',
    description:
      'Machine learning research on weather forecasting in Bangladesh using historical weather station data, with a focus on cold-wave prediction.',
    tags: ['Python', 'Machine Learning', 'Data Analysis'],
  },
  {
    title: 'Personal Portfolio Website',
    description:
      'This site, built with React and Vite and deployed on GitHub Pages.',
    tags: ['React', 'Vite', 'CSS'],
    link: 'https://github.com/rymonindra/portfolio',
  },
]
