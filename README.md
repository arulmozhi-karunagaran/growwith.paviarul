# Pavi & Arul | Growth Mentors: website

A static site: plain HTML, CSS and JS. No framework, no build step, no backend.
Visitors read about the sessions, pay through Cashfree (paid sessions), and book a slot on
Google Calendar.

```
growwith-paviarul-website/
├── index.html        page content and sections
├── styles.css        design (colours, fonts, layout)
├── script.js         LINKS + CONFIG (links, sessions, prices) and page logic
├── README.md         this file
└── assets/
    ├── resume-checklist.pdf   (add this) the free checklist download
    ├── pavi.jpg, arul.jpg     (optional) mentor photos
    └── gallery/               (optional) seminar and workshop photos
```

Preview locally by double-clicking `index.html`.

---

## 1. Where to paste your links

Open `script.js`. The first block is `LINKS`:

```js
const LINKS = {
  clarity: "https://calendar.app.google/...",   // free call → Google Calendar booking page
  resume: "",     // Cashfree link: Resume + LinkedIn review (₹49)
  hr: "",         // Cashfree link: HR round prep (₹49)
  tech: "",       // Cashfree link: Technical round prep (₹49)
  mock: "",       // Cashfree link: Full mock interview (₹149)
  liveQA: "https://www.instagram.com/growwith.paviarul/",  // or a signup form
  checklist: "assets/resume-checklist.pdf",
};
```

- Paste each link between the quotes and save.
- An **empty** link shows "Payment link not set yet" (or similar) instead of a broken button,
  so the site is safe to publish before every link is ready.
- The checklist button says "coming soon" until `assets/resume-checklist.pdf` actually exists
  on the live site.

Below `LINKS` is `CONFIG`:

| Setting | What it does |
|---|---|
| `sessions` | Name, mentor, duration, `price` (0 = free), description, button text, which link it uses. |
| `rescheduleHours` | Hours shown in the "Can I reschedule or cancel?" FAQ. |
| `refundPolicy` | One sentence added to that FAQ answer. Leave `""` until you've decided. |
| `photos`, `gallery` | Mentor photos and seminar/workshop photos. |
| `instagramUrl`, `instagramHandle` | Footer Instagram link. |

Page text (hero, bios, "Who this is for", resources, steps, FAQ) is in `index.html`.

---

## 2. Booking calendars (Google Calendar)

Create one **appointment schedule** per session in Google Calendar
(Create → Appointment schedule), each with the right length:

| Session | Length | Linked from |
|---|---|---|
| Career clarity call (free) | 30 min | the website (`LINKS.clarity`) |
| Resume + LinkedIn review | 30 min | Cashfree redirect only |
| HR round prep | 30 min | Cashfree redirect only |
| Technical round prep | 45 min | Cashfree redirect only |
| Full mock interview | 60 min | Cashfree redirect only |

Turn on Google Meet for each, set buffer time and a minimum booking notice, and add booking
questions like "Resume link" and "Preferred language (Tamil / English / Both)".

Keep the paid sessions' calendar links **off the website**. Students only reach them after
paying (see below).

---

## 3. Payments with Cashfree (no backend)

1. Sign up at [cashfree.com](https://www.cashfree.com) and complete merchant KYC. Cashfree
   reviews your website during onboarding and usually expects pages for terms, privacy,
   refund/cancellation policy and contact details. Ask if you want these added to the site.
2. In the dashboard, create a **Payment Link** or **Payment Form** for each paid session
   (₹49, ₹49, ₹49, ₹149). Payment Forms are reusable and let you collect name, email and phone.
3. For each one, set the **redirect URL after successful payment** to that session's Google
   Calendar booking link. Flow: *Pay → redirected to calendar → book slot*.
   (If a link type doesn't offer a redirect setting, use a Payment Form instead.)
4. Paste each Cashfree link into `LINKS` (`resume`, `hr`, `tech`, `mock`). Paid buttons open
   Cashfree in the same tab; the free call opens the calendar in a new tab.

**Before each paid session**, check the booking's name/email against your Cashfree payments.
With no backend, anyone who gets hold of a paid calendar link could book without paying.

---

## 4. Deploy (free)

### Netlify (easiest)
1. Go to [app.netlify.com/drop](https://app.netlify.com/drop) and sign in.
2. Drag this whole folder onto the page. You get a URL like `random-name.netlify.app`.
3. Rename it under *Site configuration → Change site name* (e.g. `growwith-paviarul`).
4. To update later: *Deploys* → drag the folder in again.

### Vercel
1. Put this folder in a GitHub repository (github.com → New repository → upload files).
2. On [vercel.com](https://vercel.com) → *Add New → Project* → import that repository.
3. Framework preset: **Other**. Leave build command empty and the output directory as the
   root. Click *Deploy*.
4. Every change pushed to GitHub redeploys automatically.

### After deploying
- In `index.html`, uncomment the `og:url` and `og:image` lines and put in your live URL
  (and a 1200 × 630 image in `assets/` if you want a nice WhatsApp/LinkedIn preview).
- Instagram → Edit profile → **Links → Add external link** → paste the site URL.
- Test the full flow on your phone: a free booking, and one paid booking (pay, get redirected,
  book).

---

## 5. Photos and the checklist

- **Resume checklist:** save the PDF as `assets/resume-checklist.pdf`.
- **Mentor photos:** square photos saved as `assets/pavi.jpg` and `assets/arul.jpg` replace
  the initials automatically.
- **Seminar/workshop photos:** put them in `assets/gallery/` and list them in `CONFIG.gallery`.
  The section appears below "Who you'll talk to" once at least one photo exists.

Shrink large phone photos at [squoosh.app](https://squoosh.app) before uploading.

---

## 6. Stats, testimonials and animations

- **Stats band** (under the hero): edit the numbers in `index.html` (`data-count="20"`) and
  the label text next to them. They count up from 0 when they scroll into view.
- **Testimonials:** add entries to `CONFIG.testimonials` in `script.js`
  (`quote`, `name`, `detail`, optional `photo`). Only use real feedback, with the student's
  permission. Until there's at least one, a "Student stories are coming soon" card shows.
- **Workshop photos:** `CONFIG.gallery` currently loads photos from
  `arulmozhi-karunagaran.github.io/photos/`. To keep the site independent, copy them into
  `assets/gallery/` and change each `src` to `assets/gallery/<file>.jpg`.
- **Animations:** the staircase ball, section fade-ins, count-up numbers and card hover
  effects all switch off automatically for visitors who turn on "reduce motion" in their
  phone or computer settings.
