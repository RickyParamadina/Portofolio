// Data awal portfolio; samakan dengan public/portfolio-backup.json sebelum deploy.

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
  "profile": {
    "name": "Ricky Prayoga S",
    "initials": "RP",
    "headline": "Information Technology Student & Aspiring Developer.",
    "tagline": "IT Student | Frontend Developer | Technology Enthusiast",
    "intro": "Saya adalah mahasiswa Teknik Informatika yang memiliki ketertarikan besar pada dunia teknologi dan pengembangan digital. Saya senang merancang dan membangun berbagai hal di dunia web, mengeksplorasi pengembangan software, serta mempelajari dunia game development. Bagi saya, setiap proyek adalah kesempatan untuk mencoba hal baru, mengasah kemampuan, dan menciptakan sesuatu yang bermanfaat.\n",
    "photoId": "c7dd2380-38ee-461d-abf7-45ae351cab4a",
    "cvName": "CV_Ricky_Prayoga_Saputra.pdf"
  },
  "about": {
    "text": "## Tentang Saya\n\nPerjalanan saya di dunia teknologi dimulai dari pendidikan SMK jurusan \"Teknik Kendaraan Ringan\". Pada tahun 2018, saya mendapatkan pengalaman kerja pertama melalui program magang di \"Bonecom Tricom\", yang mengajarkan saya tentang kedisiplinan, tanggung jawab, dan dunia kerja profesional.\n\nSaat ini, saya merupakan mahasiswa \"Teknik Informatika di Universitas Paramadina\" sekaligus bekerja di \"PT CJ Foodville Bakery and Cafe Indonesia\" sebagai Operator Produksi. Menjalani pekerjaan dan pendidikan secara bersamaan membentuk pribadi yang disiplin, adaptif, dan mampu mengelola waktu dengan baik.\n\nSaya memiliki ketertarikan pada \"Web & Frontend Development, Software Development, dan Game Development\". Saya senang mempelajari teknologi baru, mengeksplorasi ide, serta mengembangkan proyek sebagai sarana untuk meningkatkan kemampuan.\n\nSaya percaya bahwa setiap proses adalah kesempatan untuk berkembang. Tujuan saya adalah terus belajar, membangun karya nyata, dan mempersiapkan diri untuk berkontribusi di industri teknologi.\n\n\"Learn. Build. Improve. Repeat.\"",
    "photoId": "2a9126d4-bf4f-45f2-98eb-b59198b78aaf"
  },
  "skills": [
    {
      "id": "s1",
      "name": "JavaScript",
      "group": "programming",
      "level": 3
    },
    {
      "id": "s2",
      "name": "Python",
      "group": "programming",
      "level": 3
    },
    {
      "id": "s3",
      "group": "frontend",
      "name": "HTML",
      "level": 1
    },
    {
      "id": "s4",
      "group": "frontend",
      "name": "CSS",
      "level": 1
    },
    {
      "id": "s5",
      "group": "frontend",
      "name": "React.js",
      "level": 1
    },
    {
      "id": "s6",
      "name": "Git",
      "group": "tools",
      "level": 3
    },
    {
      "id": "s7",
      "name": "GitHub",
      "group": "tools",
      "level": 3
    },
    {
      "id": "s8",
      "name": "VS Code",
      "group": "tools",
      "level": 4
    },
    {
      "id": "s9",
      "name": "MongoDB",
      "group": "tools",
      "level": 2
    },
    {
      "id": "s10",
      "name": "Linux",
      "group": "tools",
      "level": 2
    },
    {
      "id": "s11",
      "group": "interests",
      "name": "Web Development",
      "level": 0
    },
    {
      "id": "s12",
      "group": "interests",
      "name": "Software Development",
      "level": 0
    },
    {
      "id": "s13",
      "group": "interests",
      "name": "Game Development",
      "level": 0
    },
    {
      "id": "s14",
      "group": "interests",
      "name": "Digital Technology",
      "level": 0
    },
    {
      "id": "ed7dbe27-dd47-41ed-af7b-baf74e2eeb08",
      "name": "Xampp",
      "group": "tools",
      "level": 3
    }
  ],
  "projects": [
    {
      "id": "p1",
      "title": "Personal Portfolio Website",
      "category": "Frontend",
      "description": "SAMPLE project. A portfolio site built with React, Vite, and Tailwind CSS, with an in-browser editor for managing content. Replace this entry with your own project.",
      "tech": [
        "React",
        "Vite",
        "Tailwind CSS"
      ],
      "date": "2026-12",
      "status": "In Progress",
      "demoUrl": "",
      "githubUrl": "",
      "coverId": null,
      "sample": true
    },
    {
      "id": "p2",
      "title": "Task Tracker Web App",
      "category": "Web Development",
      "description": "DEMO entry that shows how a web project looks in this portfolio. Edit it, or delete it and add a real project with its own cover image, links, and description.",
      "tech": [
        "JavaScript",
        "HTML",
        "CSS"
      ],
      "date": "2026-11",
      "status": "Planning",
      "demoUrl": "",
      "githubUrl": "",
      "coverId": null,
      "sample": true
    },
    {
      "id": "p3",
      "title": "Course Assignment Write-up",
      "category": "Academic Projects",
      "description": "SAMPLE entry for coursework. Use this category for assignments, lab reports, and group projects from your Informatics Engineering classes.",
      "tech": [
        "Python"
      ],
      "date": "2026-10",
      "status": "Completed",
      "demoUrl": "",
      "githubUrl": "",
      "coverId": null,
      "sample": true
    }
  ],
  "experience": [
    {
      "id": "e1",
      "type": "education",
      "title": "Informatics Engineering (Teknik Informatika)",
      "org": "Universitas Paramadina",
      "period": "Ongoing",
      "description": "Studying while working. Add your focus areas, notable courses, or GPA here."
    },
    {
      "id": "e2",
      "type": "education",
      "title": "Student (SMK Teknik Kendaraan Ringan)",
      "org": "SMK Yapin 02 Setu",
      "period": "2017-2020 Graduated 2020",
      "description": "SMK Yapin 02 Setu Disini Banyak Perjalanan dan Pengalaman"
    },
    {
      "id": "e3",
      "type": "experience",
      "title": "Internship",
      "org": "Bonecom Tricom",
      "period": "2018",
      "description": "Program Magang PKL Di Bagian Buffing"
    },
    {
      "id": "876dbf70-46d9-4bb3-8ea0-0e37abbe20d5",
      "type": "experience",
      "title": "Operator Produksi",
      "org": "PT CJ Foodville Bakery And Cafe Indonesia",
      "period": "2021-Sekarang",
      "description": "Stocker Produksi\nBaker Produksi\nPrepare Team"
    },
    {
      "id": "97bcc970-ee51-461b-be6e-ec00348324df",
      "type": "education",
      "title": "Student (Sekolah Menengah Pertama)",
      "org": "SMP Taman Qur'aniyah",
      "period": "2014-2017 Graduated 2017",
      "description": "Sekolah Menengah Pertama"
    },
    {
      "id": "be76865b-1009-413e-94a9-530934b78b94",
      "type": "education",
      "title": "Student",
      "org": "SD Islam Al Akhyar",
      "period": "2008-2014 Graduated 2014",
      "description": ""
    }
  ],
  "certs": [],
  "gallery": [
    {
      "id": "f7ad0e52-f5b9-4d17-afde-80bc985f3604",
      "imageId": "3479fe7d-f908-4b1b-8df9-18735b00c40a",
      "caption": "",
      "tag": "Other"
    },
    {
      "id": "ff7bc67b-2efd-4801-8971-4bae0d320744",
      "imageId": "312822e6-aede-419d-8e10-a4b8174132ca",
      "caption": "Uji Coba",
      "tag": "Other"
    },
    {
      "id": "ad1a7151-f886-4ca1-ab98-5ae3bd4119c8",
      "imageId": "6228eb1f-55ca-42df-9b72-68053d1df61b",
      "caption": "Coach Women Futsal di CJ CUP",
      "tag": "Other"
    },
    {
      "id": "96185805-5fea-4ced-87eb-8d91f0f0ff48",
      "imageId": "d19ab268-e19b-440b-b106-b8d58987af6c",
      "caption": "Kampus Paramadina",
      "tag": "Other"
    },
    {
      "id": "b0aab6ff-a8b0-4e56-9960-34b367514460",
      "imageId": "02e3887e-9b5f-46ab-af6a-bf7286973743",
      "caption": "Alam Memberikan Ketenangan",
      "tag": "Other"
    },
    {
      "id": "7a6ebbf4-1bcc-457a-99ee-3473f45257d5",
      "imageId": "3d258aab-e14a-40f1-98f8-3edf3a26c326",
      "caption": "",
      "tag": "Other"
    },
    {
      "id": "b5c3b07c-aae7-4e7c-837a-a9be76aef96d",
      "imageId": "f5f27d77-73d8-4dab-ab13-4a6429a334cd",
      "caption": "",
      "tag": "Other"
    }
  ],
  "contacts": {
    "email": "rickyprayogasaputra@gmail.com",
    "whatsapp": "6281212445191",
    "linkedin": "https://www.linkedin.com/in/ricky-prayoga-saputra-9944a3457/",
    "github": "https://github.com/RickyParamadina",
    "instagram": "https://www.instagram.com/_zeinitsuu/"
  }
};
