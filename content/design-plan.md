# Design plan — "Pollen" (v3: premium editorial + meaningful 3D)

## Why this direction
The meadow game-world (v2) looked cartoonish for a Product Manager role and made recruiters work to find the content. A PM portfolio is itself a product, and the recruiter is its user. So:

- **Content first.** A clean, calm, editorial page that reads in one scroll.
- **3D only where it explains how I think**: decisions, tradeoffs, teams, priorities. 3D never hides content or needs to be learned.
- **Respect the recruiter's time.** They scan in under a minute, often on a phone from LinkedIn.

**The idea in one line:** a butterfly carries pollen from flower to flower; a PM carries insight between users, design, engineering, data and business. The butterfly (my own sign) is the thread through the page. It is refined and glass-like, not a cartoon.

## What a recruiter must get in the first screen
1. Who I am and the role: *Product Manager.*
2. Proof: two products taken from the first question to a live website, on my own.
3. One click to the résumé, one click to the work.

No intro gate, no "enter" button, no controls to learn.

## Look and feel
| Role | Colour |
|---|---|
| Page | Mist `#F5F1E8` |
| Text | Deep moss `#2F4237` |
| Secondary text | `#5B6F62` |
| Lines, quiet shapes | Sage `#A9BFA3` |
| Accent (one only) | taken from my butterfly sign; fallback pale gold `#E9C77B` |
| Soft highlight | Blush `#F2C4BC` |

- **Fonts (free):** Instrument Serif for headings, Inter for text.
- **Materials in 3D:** frosted glass, thin light lines, paper, soft depth of field. No toy shapes, no flat-shaded low-poly, no bright saturated colours.
- **Layout:** one reading column with generous space. Content always in the same place: text column left-aligned, 3D sits beside or behind it. Never alternating sides.
- **Motion:** slow and soft (0.8–1.4 s), only on scroll or hover. Nothing flashes.

## The page, top to bottom

### 1. Opening
- Left: "Hi, I'm Tania." / **I turn messy problems into products people can use.** / supporting line / buttons *See the work* and *Résumé* / small line: graduate 2026 · Greater Noida · open to relocating anywhere · looking for PM roles.
- Right: the **glass butterfly** in 3D. It breathes slowly, tilts toward the pointer, and its wings catch soft light.

### 2. Proof, said plainly
One sentence, not a stats strip: *"I planned, built and launched two products on my own, collected and checked 300+ courses by hand, kept one honest with 170+ tests, and mentored 100+ students."*

### 3. The work (the heart of the page)
Two flagship case studies, AbKya and Taana. Each opens as its own page with the same PM structure:

1. **The problem:** who was stuck and why.
2. **What I found:** research, data, what people said.
3. **The decision map (3D):** a small floating map you can turn. It shows Problem → Options I considered → **What I chose** → **What I said no to, and why** → What shipped → What happened. Faded branches are the options I cut.
4. **What shipped:** screenshots of the live product.
5. **Result:** numbers or direction, plus what users said.
6. **What I'd do differently next time.**
7. **Links:** live site, PRD, product flow.

On the main page each product is a frosted card with a real screenshot, a one-line problem, and *Read the case study*.

### 4. How I work across teams (3D)
A calm network of five glowing points: **Users, Design, Engineering, Data, Business**. As you scroll, the butterfly flies between them and a short line appears at each:
- Users: I start with who is stuck.
- Design: I share the problem, not the solution.
- Engineering: I write PRDs engineers can build from, and I know what is hard.
- Data: I check the numbers before I decide.
- Business: I say what we skip and why.

Side note: *Why a PM who can code?*

### 5. Prioritising (3D, small)
Three floating glass layers, **Now / Next / Later**, using a real example from AbKya: what I built first, what waited, what I dropped.

### 6. Leading people at scale
- **Hackathons:** 40 points of light (the teams) gather into one shape as you scroll. Text: core team for 3 national hackathons, 40 teams each, venue design, planning and running the day.
- **Internship:** SoftAir, remote team of 8–9, Figma to production.
- **Mentoring and writing:** 100+ students; LinkedIn gold badge.

### 7. Smaller builds
Four clean cards with screenshots and live links: Smart-Fridge, BeeProductive, FinTrack, Sky-Mart.

### 8. About and off the screen
A short, warm About. Then hobbies (sketching, painting, singing, reading) as a quiet gallery strip. Placeholders until photos arrive.

### 9. Contact
"Let's talk", a short form, email, LinkedIn, GitHub, résumé. When the message sends, the butterfly flies off the page.

## Navigation
- A small, quiet menu: *Work · How I work · About · Contact* and a *Résumé* button. No logo block.
- Every piece of content reachable in at most two clicks.
- Case studies are real pages with their own links, so a recruiter can share one.

## Professional basics
- First screen loads in under 3 s; Lighthouse 90+.
- Works fully on phones. On phones the 3D is lighter (a still butterfly render, simpler maps).
- All text is real HTML. Keyboard works everywhere. Images have alt text.
- "Reduce motion" setting turns the 3D into still images.
- If the browser cannot draw 3D, the page still reads perfectly.

## Kept different from the reference site
No chapter picker, no year-range chapter titles, no "show me the work" shortcut, no side panels sliding in, no figure on a globe, no "Still going." ending.

## Tech (all free)
Vite, Three.js (only for the butterfly, decision maps, team network, priority layers, hackathon lights), GSAP with ScrollTrigger, Web3Forms for the form, Vercel or Netlify hosting.

## From the old builds
- **Keep:** content and copy, case-study text, the butterfly wing drawing as a starting point, form handling.
- **Retire:** the meadow world, places, wish-seeds, picnic and mailbox objects. Move them to `archive/`.

## Build steps (a demo after each)
1. Page structure, type, colours, opening with the glass butterfly.
2. Work cards and the two case-study pages with decision maps.
3. Team network, Now/Next/Later layers, hackathon lights.
4. Smaller builds, about, hobbies, contact.
5. Phone layout, reduce-motion, speed, SEO, share image.
6. Deploy.

## What I need from Tania (this matters more than design)
- **For each product:** 2–3 decisions you made, and 1–2 things you chose **not** to build, with the reason.
- **Results:** users, feedback, anything that changed. If no exact numbers, the direction.
- **One line each:** "What I'd do differently next time."
- **Hackathons:** what you handled between teams (timelines, conflicts, judging, venue).
- **Images:** your butterfly sign, screenshots of AbKya and Taana, and later hobby photos.
