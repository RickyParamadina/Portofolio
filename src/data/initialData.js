// Data awal portfolio. Semua nilai ini bisa diubah lewat "Edit Portfolio" di website,
// atau langsung di file ini untuk mengubah data default / hasil reset.

export const CATEGORIES = ['Web Development', 'Frontend', 'Software Development', 'Academic Projects', 'Other Projects'];
export const STATUSES = ['Planning', 'In Progress', 'Completed'];
export const LEVELS = ['Learning', 'Basic', 'Intermediate', 'Advanced', 'Expert'];
export const SKILL_GROUPS = [
  { id: 'programming', label: 'Programming Languages' },
  { id: 'frontend', label: 'Frontend Development' },
  { id: 'tools', label: 'Tools & Technologies' },
  { id: 'interests', label: 'Other Interests' },
];
export const CERT_TYPES = ['Training Certificate', 'Competency Certificate', 'Seminar', 'Workshop', 'Academic Achievement', 'Non-academic Achievement'];
export const GALLERY_TAGS = ['Profile', 'University', 'Projects', 'Experience', 'Other'];

export const initialData = {
  profile: {
    name: 'Ricky Prayoga S',
    initials: 'RP',
    headline: 'Information Technology Student & Aspiring Developer.',
    tagline: 'IT Student | Frontend Developer | Technology Enthusiast',
    intro:
      'I study Information Technology and enjoy building things for the web. I am curious about software, games, and digital technology, and I learn by making one project at a time.',
    photoId: 'c7dd2380-38ee-461d-abf7-45ae351cab4a',
    cvName: 'CV_Ricky_Prayoga_Saputra.pdf',
  },
  about: {
    text:
      'My path into technology started in vocational school, where I studied Light Vehicle Engineering (SMK Teknik Kendaraan Ringan) and learned to think step by step about how machines work. In 2018 I joined an internship program at Bonecom Tricom, an early taste of professional work.\n\nToday I am an Information Technology student who also works. Balancing both has taught me discipline, time management, and the value of learning by building.\n\nI am especially drawn to web and frontend development, software development, and game development. My goal is to keep sharpening my skills, build real projects, and prepare for a career in the IT industry.',
    photoId: '2a9126d4-bf4f-45f2-98eb-b59198b78aaf',
  },
  skills: [
    { id: 's1', group: 'programming', name: 'JavaScript', level: 1 },
    { id: 's2', group: 'programming', name: 'Python', level: 1 },
    { id: 's3', group: 'frontend', name: 'HTML', level: 1 },
    { id: 's4', group: 'frontend', name: 'CSS', level: 1 },
    { id: 's5', group: 'frontend', name: 'React.js', level: 1 },
    { id: 's6', group: 'tools', name: 'Git', level: 1 },
    { id: 's7', group: 'tools', name: 'GitHub', level: 1 },
    { id: 's8', group: 'tools', name: 'VS Code', level: 1 },
    { id: 's9', group: 'tools', name: 'MongoDB', level: 1 },
    { id: 's10', group: 'tools', name: 'Linux', level: 1 },
    { id: 's11', group: 'interests', name: 'Web Development', level: 0 },
    { id: 's12', group: 'interests', name: 'Software Development', level: 0 },
    { id: 's13', group: 'interests', name: 'Game Development', level: 0 },
    { id: 's14', group: 'interests', name: 'Digital Technology', level: 0 },
  ],
  projects: [
    {
      id: 'p1',
      title: 'Personal Portfolio Website',
      category: 'Frontend',
      description:
        'SAMPLE project. A portfolio site built with React, Vite, and Tailwind CSS, with an in-browser editor for managing content. Replace this entry with your own project.',
      tech: ['React', 'Vite', 'Tailwind CSS'],
      date: '2026-12',
      status: 'In Progress',
      demoUrl: '',
      githubUrl: '',
      coverId: null,
      sample: true,
    },
    {
      id: 'p2',
      title: 'Task Tracker Web App',
      category: 'Web Development',
      description:
        'DEMO entry that shows how a web project looks in this portfolio. Edit it, or delete it and add a real project with its own cover image, links, and description.',
      tech: ['JavaScript', 'HTML', 'CSS'],
      date: '2026-11',
      status: 'Planning',
      demoUrl: '',
      githubUrl: '',
      coverId: null,
      sample: true,
    },
    {
      id: 'p3',
      title: 'Course Assignment Write-up',
      category: 'Academic Projects',
      description:
        'SAMPLE entry for coursework. Use this category for assignments, lab reports, and group projects from your Informatics Engineering classes.',
      tech: ['Python'],
      date: '2026-10',
      status: 'Completed',
      demoUrl: '',
      githubUrl: '',
      coverId: null,
      sample: true,
    },
  ],
  experience: [
    {
      id: 'e1',
      type: 'education',
      title: 'Informatics Engineering (Teknik Informatika)',
      org: 'Universitas Paramadina',
      period: 'Ongoing',
      description: 'Studying while working. Add your focus areas, notable courses, or GPA here.',
    },
    {
      id: 'e2',
      type: 'education',
      title: 'Light Vehicle Engineering (SMK Teknik Kendaraan Ringan)',
      org: 'Vocational high school',
      period: 'Graduated 2020',
      description: 'Add your school name and what you learned here.',
    },
    {
      id: 'e3',
      type: 'experience',
      title: 'Internship',
      org: 'Bonecom Tricom',
      period: '2018',
      description: 'Internship program. Add what you worked on and what you learned.',
    },
  ],
  certs: [],
  gallery: [],
  contacts: {
    email: 'rickyprayogasaputra@gmail.com',
    whatsapp: '6281212445191',
    linkedin: 'https://www.linkedin.com/in/ricky-prayoga-saputra-9944a3457/',
    github: 'https://github.com/RickyParamadina',
    instagram: 'https://www.instagram.com/_zeinitsuu/',
  },
};
