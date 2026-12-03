# N.S Jayathilake — Software Developer Portfolio

A modern, editorial-style personal portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Motion**, and **Lucide React** for **N.S Jayathilake** (Computer Science and Technology Undergraduate, Software Developer, and IEEE WIE Webmaster).

---

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4 (`Barlow Condensed` + `Inter` + `Cormorant Garamond` via `next/font/google`)
- **Animations:** `motion` (with `reducedMotion="user"` support)
- **Icons:** `lucide-react`
- **Media:** Next.js `Image`, lazy-loaded `<video preload="none">` demonstration modal, and PDF thumbnail previews

---

## Project Structure

```text
public/
  documents/                    # Place Naduni-Jayathilake-CV.pdf here when ready
  images/
    certificates/               # Certificate images, PDFs, and generated *-thumb.png previews
    ieee/                       # IEEE recognition PDF and thumbnail
    profile/                    # Profile portrait (nadu.jpeg)
    projects/                   # Project poster frames & Smart Greenhouse assets
  videos/                       # Project demonstration MP4 videos
src/
  app/
    layout.tsx                  # Metadata API, Google fonts, MotionProvider
    page.tsx                    # Main single-page editorial portfolio
    projects/[slug]/page.tsx    # Dynamic statically generated project detail pages
  components/
    layout/                     # Navbar, Footer
    projects/                   # Project detail interactive video & gallery components
    sections/                   # Hero, About, Skills, Projects, Education, Certifications, Leadership, Research, Contact
    ui/                         # Reveal, SectionHeading, CvActions, VideoModal, CertificateModal
  data/                         # Editable structured TypeScript data files
  lib/
    cv.ts                       # CV availability & file existence check
  types/
    portfolio.ts                # Shared TypeScript interfaces
```

---

## 1. Running Locally

1. Install dependencies:

   ```bash
   npm install
   ```

2. (Optional) Configure Contact Form submission by creating `.env.local` based on `.env.example`:

   ```env
   NEXT_PUBLIC_FORMSPREE_ENDPOINT=https://formspree.io/f/your-form-id
   ```

   If `NEXT_PUBLIC_FORMSPREE_ENDPOINT` is not set, the contact form cleanly provides a direct `mailto:` fallback rather than simulating a successful submission.

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 2. Replacing the Profile Image

1. Replace or add your portrait inside `public/images/profile/` (for example, overwrite `public/images/profile/nadu.jpeg` or add a new file such as `public/images/profile/portrait.jpg`).
2. If you use a new filename, update `portraitPath` and `portraitAlt` in `src/data/profile.ts`.
3. Recommended aspect ratio is `4:5` (portrait orientation) with clear lighting so it fits both the dark Hero frame and the light About frame.

---

## 3. Adding or Updating Projects

All project entries live in `src/data/projects.ts` and automatically drive both the homepage showcase and the `/projects/[slug]` detail routes.

1. Add any project poster/gallery images under `public/images/projects/<project-slug>/` and optional demo video under `public/videos/`.
2. Append a new `ProjectItem` object to `projectsData` in `src/data/projects.ts`:
   - `slug`: URL segment for `/projects/<slug>`
   - `order`: Display index (`"01"`, `"02"`, ...)
   - `name` & `title`: Short name and full editorial title
   - `type` & `isGroupProject`: Project classification
   - `shortDescription`, `overview`, `problemStatement`, `proposedSolution`
   - `techStack`, `keyFeatures`, optional `technicalHighlights`, `challengesAndLessons`
   - `posterImage`, `posterAlt`, optional `demoVideo`, optional `demoLink`, optional `repositories`, optional `gallery`
3. Sections without data (e.g., `repositories` or `gallery`) are hidden automatically.

---

## 4. Adding Certificates

1. Place the certificate image (`.png`/`.jpg`) or `.pdf` in `public/images/certificates/`.
2. If adding a PDF certificate, also add a rendered PNG preview thumbnail (e.g. `my-cert-thumb.png`) for the card grid and modal preview.
3. Add a new `CertificationItem` entry to `certificationsData` in `src/data/certifications.ts` with `title`, `issuer`, `issueDate`, `credentialType`, optional `certificateId`, optional `verificationUrl`, `previewImage`, `documentPath`, and `isPdf`.

---

## 5. Adding the CV Later

CV visibility is controlled centrally via `src/data/profile.ts` and verified on the server by `src/lib/cv.ts`:

1. Place your PDF at:
   `public/documents/Naduni-Jayathilake-CV.pdf`
2. Open `src/data/profile.ts` and change `cv.isAvailable` from `false` to `true`:

   ```ts
   cv: {
     isAvailable: true,
     filePath: "/documents/Naduni-Jayathilake-CV.pdf",
     fileName: "Naduni-Jayathilake-CV.pdf",
     label: "Download CV",
     viewLabel: "View CV",
   }
   ```

3. Both **Download CV** and **View CV** buttons in the Navbar and Hero will automatically become active without any layout changes. When `isAvailable` is `false`, production builds hide the unavailable download button cleanly.

---

## 6. Updating Data Content

All portfolio content is decoupled from UI components inside `src/data/`:

- `src/data/profile.ts` — Name, title, bio, social links, CV toggle, contact heading
- `src/data/skills.ts` — Categorized skill groups
- `src/data/projects.ts` — Featured projects and detail pages
- `src/data/education.ts` — University and degree timeline
- `src/data/certifications.ts` — Continuous learning credentials
- `src/data/leadership.ts` — IEEE WIE role, previous roles, and recognition certificate
- `src/data/research.ts` — Ongoing undergraduate research details and conceptual pipeline

---

## 7. Deploying to Vercel

1. Push the repository to GitHub.
2. Import the repository in [Vercel](https://vercel.com/).
3. Framework preset: **Next.js** (detected automatically).
4. (Optional) Add `NEXT_PUBLIC_FORMSPREE_ENDPOINT` under **Project Settings → Environment Variables**.
5. Click **Deploy**. Static routes including `/projects/[slug]` are pre-rendered via `generateStaticParams()`.
