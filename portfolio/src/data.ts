export const profile = {
  name: 'Poojari Himasri', email: 'poojarihimasri@gmail.com', phone: '+91 6300139352',
  github: 'https://github.com/poojariHimasri',
  linkedin: 'https://www.linkedin.com/in/himasri-poojari-8aa289456/',
  leetcode: 'https://leetcode.com/u/Hima_10905/',
}
export const skills = [
  { icon: 'code', title: 'Programming Languages', items: ['Python', 'SQL', 'Java'] },
  { icon: 'server', title: 'Backend & APIs', items: ['Flask', 'REST APIs'] },
  { icon: 'layout', title: 'Frontend', items: ['React.js', 'HTML5', 'CSS3', 'JavaScript'] },
  { icon: 'db', title: 'Databases', items: ['MySQL'] },
  { icon: 'net', title: 'Core Concepts', items: ['Computer Networking', 'Cybersecurity Fundamentals'] },
  { icon: 'tool', title: 'Tools & Cloud', items: ['Git', 'GitHub', 'VS Code'] },
]
export const projects = [
  { no: '01', title: 'Personal Finance Manager',
    overview: 'A full-stack personal finance management web application to track income, expenses, budgets and savings goals through a secure multi-user system.',
    problem: 'Tracking money across spreadsheets and notes makes it hard to see where it goes, stay within budgets and work toward savings goals.',
    solution: 'A single secure web app where each user manages their own transactions, budgets and goals, and sees them on an interactive dashboard.',
    tech: ['Python', 'Flask', 'SQLAlchemy', 'Flask-Login', 'SQLite', 'Chart.js'],
    features: ['Secure login and registration', 'Password hashing', 'Session management', 'Income and expense tracking', 'Budget management', 'Savings goals', 'Interactive financial dashboard', 'Spending trend visualization', 'Budget alerts', 'CSV/PDF report export', 'Relational database architecture'],
    repo: '', demo: '' },
  { no: '02', title: 'Cyber Shield SIEM', subtitle: 'Security Information and Event Management System',
    overview: 'A web-based SIEM platform to centralize security log collection, monitoring and threat analysis across multiple sources.',
    problem: 'Security logs are scattered across sources, so suspicious behaviour is easy to miss without centralized monitoring and correlation.',
    solution: 'A platform that gathers logs in one place, applies rule-based detection and presents alerts and incidents on a security dashboard.',
    tech: ['Python', 'Flask', 'SQLite', 'Chart.js'],
    features: ['Centralized security log monitoring', 'Rule-based threat detection', 'Brute-force login detection', 'Port scanning detection', 'Anomalous activity identification', 'Real-time log correlation', 'Interactive security dashboard', 'Alert management', 'Incident tracking', 'Historical event storage'],
    repo: '', demo: '' },
]
export const certs = [
  { title: 'Cybersecurity Fundamentals', issuer: 'IBM SkillsBuild', date: 'Dec 18, 2025', url: 'https://www.credly.com/badges/174c066c-3f70-403b-91e8-bd6cda52be86' },
  { title: 'Programming Fundamentals using Python (Part 1)', issuer: 'Infosys Springboard', date: 'Jun 13, 2026', url: 'https://verify.onwingspan.com' },
  { title: 'Programming Fundamentals using Python (Part 2)', issuer: 'Infosys Springboard', date: 'Jun 13, 2026', url: 'https://verify.onwingspan.com' },
  { title: 'SQL and Relational Databases 101', issuer: 'IBM / CognitiveClass.ai', date: 'Jul 26, 2026', url: 'https://courses.cognitiveclass.ai/certificates/610b9ccc657b4884bda163adf6399774' },
  { title: 'AWS Academy Graduate – Data Engineering', issuer: 'AWS Academy (40 hours)', date: 'Dec 12, 2025', url: 'https://www.credly.com/go/IJS7ObFj' },
]
