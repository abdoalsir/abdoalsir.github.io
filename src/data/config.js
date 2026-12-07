// ============================================================
//  SITE SETTINGS — edit this one file for links and the sheet.
// ============================================================

export const PROFILE = {
  name: 'Abdulrahman Sirelkhatim Tagalsir Ali',
  email: 'abdulrahmanalsir4@gmail.com',
  github: 'https://github.com/abdoalsir',
  // Paste your real LinkedIn URL between the quotes:
  linkedin: 'https://www.linkedin.com/in/abdulrahman-sirelkhatim-18585b22a/',
  // Formspree form ID for the contact form (the part after /f/):
  formspreeId: 'xwleozle',
}

// ------------------------------------------------------------
//  (Google Sheet support is switched off)
//  After following README-ADMIN.md, paste the three "Publish to web
//  → CSV" links here. Leave a link empty ('') and that page simply
//  uses the data bundled in the site.
// ------------------------------------------------------------
export const SHEET = { projects: '', papers: '', sessions: '', editUrl: '' } // unused: content is edited in src/data/*.json

// CV downloads. Files live in /public/cv/. Leave `full` empty to hide that button.
export const CV_FILES = {
  onePage: '/cv/Abdulrahman_Sirelkhatim_CV_1Page.pdf',
  twoPage: '/cv/Abdulrahman_Sirelkhatim_CV_2Page.pdf',
  full: '/cv/Abdulrahman_Sirelkhatim_CV_Full.pdf',
}

// Profile photo: put the file at /public/photo/profile.jpg (square, 400px+).
export const PHOTO = '/photo/profile.jpg'

// Numbers shown on the home page that are not computed from the data.

