# Project memory

## Product intent & audience

- Personal portfolio for Sreenidhi Pradeep, 4th-year Integrated MSc Data Science student and aspiring AI researcher; audience: recruiters, internship/research opportunity reviewers, collaborators.
- Single-page static site (no backend/database). Sections: Hero, About, Skills, Projects, Education, Certifications, Contact.
- Featured projects: AgriVision (climate intelligence / agricultural monitoring), Union Budget AI Assistant (RAG app), Deep Learning research projects.
- Skills: Python, SQL, Machine Learning, Deep Learning, Data Visualization, HTML, CSS, JavaScript.
- User requested drag-and-drop editable sections; implemented an in-browser "Arrange sections" control for reordering section components.

## Brand personality & voice

- Premium, modern, professional; aspirational AI-researcher framing alongside data science identity.

## Visual design & UX direction

- **Redesigned from dark navy to a light theme**: white, lavender, soft blue gradients; airy editorial layout.
- Minimalist layout, premium typography, creative section transitions, animated CTA buttons, interactive hover effects.
- Hero frames user as "Data Science Student" and aspiring AI researcher; retains uploaded profile photo.
- Fully responsive (desktop/tablet/mobile); Lucide icons; skill content in creative skill cards; certification cards with course/provider fields.
- Prior dark-theme patterns (glass cards, glowing photo frame) superseded by the light editorial system.

## Decisions, constraints & rationale

- Built on Vite + React + Tailwind per `.bolt/prompt`; no extra UI/icon packages added — drag-and-drop and animations implemented without dependencies.
- One component per section under `src/components/`, wired in `App`, `@/` alias imports.
- Section order persisted only in-browser (client-side state); resets on page refresh by design so far.
- Kept the previously uploaded user profile photo through the redesign; typecheck and production build pass.
- Transient dev-server "missing file" startup errors observed once — harmless.

## Open questions & assumptions

- Real email, LinkedIn, GitHub URLs not yet provided — placeholders in use.
- Certification details (names, issuers) are sample content pending real credentials.
- Layout ordering persistence (e.g., localStorage) not yet decided/implemented.
- Downloadable résumé/CV button unconfirmed.
- Nav avatar variant of the profile photo unconfirmed.