# Tania — AI Product Manager portfolio

An editorial dark and light page in jet black, smoke grey and cherry red. Sections follow her reference video: hero with portrait arch, statement, numbers, about, a tilted card, a 3D gallery on a mirror floor, the Taana forecast, draggable skill bubbles, and a timeline dial.

**Your photo:** save it as `public/tania.webp` and it fills both portrait arches.

## Run it on your computer

    npm install
    npm run dev

Then open http://localhost:5180

## Put it online (free)

1. Upload this folder to a new GitHub repository.
2. On vercel.com (or netlify.com), choose "Add new project" and pick that repository.
3. Build command `npm run build`, output folder `dist`.

## Contact form

Get a free key from web3forms.com and add it as `VITE_WEB3FORMS_KEY` (a `.env` file locally, and in the host's project settings).
Without a key, the form opens the visitor's mail app.

## Where to edit

| What | File |
|---|---|
| Home page words | `index.html` |
| The skills palette text | `src/main.js` (`POOLS`) |
| AbKya story | `work/abkya/index.html` |
| Taana story and the forecast sample tasks | `work/taana/index.html`, `src/forecast.js` (`TASKS`) |
| Colours, fonts, layout | `src/style.css` |
| The butterfly drawing | `src/butterfly.js` |
| Résumé | `public/cv/Tania_Resume.pdf` |

## Add your pictures

- **Your photo:** save it as `public/tania.webp`. It appears taped to the first page. No file, no photo.
- **Hobbies:** `public/hobbies/sketching-1.jpg`, `painting-1.jpg`, `singing-1.jpg`, `reading-1.jpg`. Any you leave out keeps its drawn icon.
- **Screens:** `public/shots/*.jpg` (1280 x 800). The pencil versions in `public/sketch/` are made from them; ask for new ones after you replace a screen.

## Things only you can fill in

In both case-study files, look for the comment "Add the things you said no to here". Two or three lines on what you chose not to build, and why, are the strongest thing a recruiter can read.
