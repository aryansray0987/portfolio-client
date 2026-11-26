import { Award, Briefcase, Code2, FolderGit2, GraduationCap } from 'lucide-react';

/**
 * Drives the generic CollectionPage. Field names must match the server whitelist
 * in server/src/config/collections.js.
 *
 * Field types: text | url | textarea | checkbox | tags | image
 */
export const collections = {
  projects: {
    label: 'Projects',
    singular: 'project',
    Icon: FolderGit2,
    primary: (p) => p.title,
    secondary: (p) => [p.featured && '★ Featured', p.tech?.join(', ')].filter(Boolean).join(' · '),
    thumb: (p) => p.image_url,
    fields: [
      { name: 'title', label: 'Title', type: 'text', required: true },
      { name: 'slug', label: 'URL slug', type: 'text', hint: 'Used in /projects/<slug>. Leave empty to generate from the title.' },
      { name: 'summary', label: 'Short summary', type: 'textarea', rows: 2, hint: 'Shown on the project card (1–2 sentences).' },
      { name: 'description', label: 'Full description', type: 'textarea', rows: 8, hint: 'Shown on the project detail page.' },
      { name: 'tech', label: 'Tech used', type: 'tags', hint: 'Comma separated, e.g. React, Node.js, PostgreSQL' },
      { name: 'image_url', label: 'Cover image', type: 'image', folder: 'projects' },
      { name: 'github_url', label: 'GitHub URL', type: 'url' },
      { name: 'live_url', label: 'Live demo URL', type: 'url' },
      { name: 'featured', label: 'Featured project (shown first)', type: 'checkbox' },
    ],
  },
  skills: {
    label: 'Skills',
    singular: 'skill',
    Icon: Code2,
    primary: (s) => s.name,
    secondary: (s) => s.category,
    fields: [
      { name: 'name', label: 'Name', type: 'text', required: true },
      {
        name: 'category',
        label: 'Category',
        type: 'text',
        required: true,
        suggestions: ['Languages', 'Frontend', 'Backend', 'Database', 'DevOps', 'Tools'],
      },
      {
        name: 'icon',
        label: 'Icon',
        type: 'text',
        hint: 'A devicon name (react, nodejs, python, postgresql, git…) — see devicon.dev — or an image URL.',
      },
    ],
  },
  experience: {
    label: 'Experience',
    singular: 'experience',
    Icon: Briefcase,
    primary: (e) => `${e.role} @ ${e.company}`,
    secondary: (e) => `${e.start_date || ''} — ${e.end_date || 'Present'}`,
    fields: [
      { name: 'role', label: 'Role', type: 'text', required: true },
      { name: 'company', label: 'Company', type: 'text', required: true },
      { name: 'location', label: 'Location', type: 'text', hint: 'e.g. Remote, Bengaluru' },
      { name: 'start_date', label: 'Start', type: 'text', hint: 'e.g. Jun 2025' },
      { name: 'end_date', label: 'End', type: 'text', hint: 'Leave empty for "Present"' },
      { name: 'description', label: 'What you did', type: 'textarea', rows: 6, hint: 'One bullet point per line.' },
    ],
  },
  education: {
    label: 'Education',
    singular: 'education',
    Icon: GraduationCap,
    primary: (e) => e.degree,
    secondary: (e) => `${e.institution}${e.end_year ? ` · ${e.end_year}` : ''}`,
    fields: [
      { name: 'institution', label: 'College / School', type: 'text', required: true },
      { name: 'degree', label: 'Degree', type: 'text', required: true, hint: 'e.g. B.Tech' },
      { name: 'field', label: 'Field of study', type: 'text', hint: 'e.g. Computer Science' },
      { name: 'start_year', label: 'Start year', type: 'text' },
      { name: 'end_year', label: 'End year', type: 'text', hint: 'Leave empty if ongoing' },
      { name: 'grade', label: 'Grade', type: 'text', hint: 'e.g. CGPA 8.7 / 10' },
      { name: 'description', label: 'Details', type: 'textarea', rows: 4, hint: 'Coursework, achievements, clubs…' },
    ],
  },
  certifications: {
    label: 'Certifications',
    singular: 'certification',
    Icon: Award,
    primary: (c) => c.title,
    secondary: (c) => [c.issuer, c.issued_on].filter(Boolean).join(' · '),
    thumb: (c) => c.image_url,
    fields: [
      { name: 'title', label: 'Title', type: 'text', required: true },
      { name: 'issuer', label: 'Issuer', type: 'text', hint: 'e.g. Coursera, Google, AWS' },
      { name: 'issued_on', label: 'Date', type: 'text', hint: 'e.g. Mar 2026' },
      {
        name: 'image_url',
        label: 'Certificate image',
        type: 'image',
        folder: 'certifications',
        hint: 'JPG/PNG/WebP. For a PDF certificate, upload a screenshot of it (or put the PDF link in Credential URL).',
      },
      { name: 'url', label: 'Credential URL', type: 'url', hint: 'Verification link, if the issuer provides one.' },
    ],
  },
};

export const profileFields = [
  { name: 'name', label: 'Full name', type: 'text', required: true },
  { name: 'title', label: 'Title', type: 'text', hint: 'e.g. Full-Stack Developer' },
  { name: 'tagline', label: 'Tagline', type: 'textarea', rows: 2, hint: 'One line under your name on the hero.' },
  { name: 'bio', label: 'About me', type: 'textarea', rows: 6 },
  { name: 'avatar_url', label: 'Profile photo', type: 'image', folder: 'profile' },
  { name: 'resume_url', label: 'Resume (PDF)', type: 'file', folder: 'resume', accept: 'application/pdf' },
  { name: 'email', label: 'Public email', type: 'text' },
  { name: 'location', label: 'Location', type: 'text' },
  { name: 'github_url', label: 'GitHub URL', type: 'url' },
  { name: 'linkedin_url', label: 'LinkedIn URL', type: 'url' },
  { name: 'twitter_url', label: 'X / Twitter URL', type: 'url' },
  { name: 'website_url', label: 'Other website', type: 'url' },
  { name: 'open_to_work', label: 'Show "Open to opportunities" badge', type: 'checkbox' },
];
