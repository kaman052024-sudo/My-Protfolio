# Aman Kumar — Personal Portfolio

A tactile, interactive personal portfolio built with **HTML5**, **CSS3**, **Vanilla JavaScript**, and **GSAP**, customized for **Aman Kumar** (Developer | B.Tech CSE Student | Freelancer | Photographer | Video Editor, India).

---

## Project Structure

```text
aman-portfolio/
├── index.html                      # Complete page structure, doors, timeline, ability card & enquiry modal
├── style.css                       # Warm stone + charcoal dark mode, flip calendar, arched doors, 3D card & responsive rules
├── script.js                       # Editable PORTFOLIO_CONFIG + loader, pull-cord, doors, odometer timeline, 3D card & form logic
├── README.md                       # Setup, customization & Live Server guide
└── assets/
    ├── images/
    │   └── profile-placeholder.txt # Instructions to add your portrait photograph
    └── icons/
        └── README.txt              # Notes for adding custom favicons/icons
```

---

## Key Interactive Features

1. **Opening Loader**: Stacked glass discipline pills, `OPENING UP THE WORK` progress bar, and animated counter (`000` → `100`).
2. **Pull-Cord Theme Switch**: Hanging cord on the top-right edge toggles smoothly between Warm Stone light mode and Charcoal dark mode.
3. **Hero + 3D Flip Calendar**: Tilted ring-bound flip calendar cycling your roles (`Web Developer`, `App Developer`, `UI/UX Designer`, `Graphic Designer`, `Photographer`) + portrait placeholder + `My ability card` button.
4. **Interactive Wall of 5 Doors**: Hover/focus to reveal skill checklists on the wall; swipe/drag horizontally; click any door (**Web Developer**, **App Developer**, **UI/UX Designer**, **Graphic Designer**, **Photographer**) to enter its work room featuring **HomeFit**, **CineBook**, **KisanSmart**, and **PrintGo**.
5. **My Story Odometer Timeline**: Sticky radial dial + rolling 4-digit year display (`2026` / `2025`), scroll sync, and Previous/Next navigation for your 3 timeline entries.
6. **Interactive 3D Ability Card**: Pointer-reactive holographic tilt, drag physics, tap/click to flip front/back, and close button.
7. **5-Step Hire Me Enquiry Modal**: Animated multi-step questionnaire with INR (default), USD, and GBP currency tiers, validation, and confirmation summary.

---

## How to Extract, Open in VS Code & Run with Live Server (MacBook)

1. **Extract the ZIP**:
   - Locate `aman-portfolio.zip` in Finder and double-click it to extract the `aman-portfolio/` folder.
2. **Open in VS Code**:
   - Open **Visual Studio Code** → **File** → **Open Folder...** → choose `aman-portfolio` → click **Open**.
3. **Install Live Server**:
   - Open the Extensions panel (`Cmd + Shift + X`), search for **Live Server** (by Ritwick Dey), and click **Install**.
4. **Run the Website**:
   - Right-click `index.html` in the VS Code Explorer and choose **Open with Live Server**.

---

## How to Customize Your Details

1. **Replace Your Profile Photograph**:
   - Save your portrait image as `assets/images/profile.jpg` (a transparent PNG cutout or clean portrait JPG works great).
   - Open `index.html`, search for `<!-- PROFILE PHOTO PLACEHOLDER -->`, uncomment the `<img src="assets/images/profile.jpg" ...>` tag, and remove/comment out the `<div class="portrait-placeholder">` block.
2. **Edit Name, Email, Phone & Social Media Links**:
   - Open `script.js` and edit `PORTFOLIO_CONFIG.owner` (`emailPlaceholder`, `phonePlaceholder`) and `PORTFOLIO_CONFIG.socials` at the top of the file.
   - Update your name or hero intro text in `index.html` under `#home`.
3. **Update Project Descriptions**:
   - Edit `PORTFOLIO_CONFIG.projects` and `PORTFOLIO_CONFIG.doors` inside `script.js` to add or refine **HomeFit**, **CineBook**, **KisanSmart**, **PrintGo**, or new projects.
4. **Modify Skills, Timeline & Animations**:
   - **Ability Card Skills**: Edit `PORTFOLIO_CONFIG.abilityCardSkills` in `script.js` (no fake percentages needed—edit the labels and notes directly).
   - **Timeline Entries**: Edit `PORTFOLIO_CONFIG.timeline` in `script.js`.
   - **Animations & Colors**: Adjust CSS variables (`--background`, `--foreground`, `--e-spring`, `--e-soft`) at the top of `style.css`.
