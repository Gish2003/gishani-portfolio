// Edit this file to update personal details, links and skills.

export const site = {
  name: 'Gishani Nethmini Kirillawala',
  shortName: 'Gishani Kirillawala',
  role: 'Full-Stack AI Engineer',
  headline: 'Building intelligent applications, from AI systems to the web experiences that bring them to life.',
  intro:
    'I’m a third-year AI undergraduate at the University of Moratuwa. I build LLM agents, RAG knowledge bases, Python and TypeScript backends, and the webhook and notification integrations that connect them to real systems.',
  // Set to '' to hide the availability line.
  availability: 'Open to Software Engineering / AI internships',
  email: 'kirillawalagishani@gmail.com',
  github: 'https://github.com/Gish2003',
  linkedin: 'https://linkedin.com/in/gishani-kirillawala',
  // Put the PDF in public/ and write its file name here, e.g. 'Gishani_Kirillawala_CV.pdf'.
  // While this is '' no CV button is shown. Do not publish a copy with your phone number.
  cvFile: 'Gishani_Kirillawala_CV.pdf',
};

export const skillGroups = [
  {
    title: 'AI & LLMs',
    layer: 'Intelligence',
    skills: ['LangGraph', 'LangChain', 'RAG', 'Embeddings', 'Vector search (pgvector)', 'LLM APIs (Groq, Gemini)', 'OCR'],
    usedIn: ['helplk-ai', 'pharmalens', 'chamora'],
  },
  {
    title: 'Backend & Integrations',
    layer: 'Services',
    skills: ['FastAPI', 'Async Python', 'NestJS', 'Spring Boot', 'REST APIs', 'Webhooks', 'RabbitMQ', 'SSE', 'Email / SMS'],
    usedIn: ['swiftdrop', 'chamora', 'helplk-ai'],
  },
  {
    title: 'Data & Infrastructure',
    layer: 'Data',
    skills: ['PostgreSQL', 'Supabase', 'Prisma', 'SQLAlchemy', 'Docker', 'Prometheus', 'VictoriaMetrics', 'Git'],
    usedIn: ['chamora', 'swiftdrop', 'helplk-ai'],
  },
  {
    title: 'Frontend & Testing',
    layer: 'Interface',
    skills: ['React', 'Next.js', 'Tailwind CSS', 'pytest', 'Jest', 'Supertest', 'Playwright'],
    usedIn: ['swiftdrop', 'helplk-ai', 'pharmalens'],
  },
];

export const languages = ['Python', 'TypeScript', 'JavaScript', 'Java', 'C / C++', 'SQL', 'PromQL', 'Jac'];

export const about = {
  education: {
    degree: 'BSc (Hons) in Artificial Intelligence',
    school: 'University of Moratuwa, Sri Lanka',
    note: 'Third year · expected graduation 2028',
  },
  statement:
    'I like building the whole path: the agent or model, the service that makes it dependable, and the screen someone actually uses. Where an answer has to be right, I want fixed rules and tests to carry it, and the LLM to do the language work.',
  interests: ['Agentic AI & intelligent agents', 'LLM applications', 'Machine learning', 'Data science', 'AI research'],
  activities: [
    { name: 'IEEE Women in Engineering (WIE)', role: 'Organizing Committee Member & Team Lead' },
    { name: 'IEEE Robotics and Automation Society (RAS)', role: 'Organizing Committee Member & Team Lead' },
    { name: 'Taekwondo', role: 'University Team Player, 2024–2025' },
  ],
  courses: [
    { name: 'Retrieval-Augmented Generation', by: 'DeepLearning.AI' },
    { name: 'Agentic AI', by: 'DeepLearning.AI' },
    { name: 'Machine Learning Specialization', by: 'DeepLearning.AI' },
    { name: 'CS50P', by: 'Harvard' },
  ],
};
