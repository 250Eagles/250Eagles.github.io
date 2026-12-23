# 250 Eagles — team36855 website

Static site for GitHub Pages. No build step.

- `index.html` — all four pages (Home, Team, Sponsors, Contact). Links like `#team` open a page directly.
- `style.css` — all styling. The four colors and two fonts are set at the top.
- `assets/fonts/` — Big Shoulders and IBM Plex Sans (open licenses included).
- `script.js` — page switching and the mailto contact/sponsor forms.
- `robot.js` — the 3D robot on the home page.
- `assets/robot.glb` — the robot model, converted from our CAD (STEP) file and compressed (meshopt).
- `assets/team/` — member photos (filenames must match the `<img>` paths in `index.html`).

## Updating the roster
Copy one `<div class="person">…</div>` block in `index.html`, change the photo path, role, and name.
Keep Titus Li and Akshaj Sharma at the bottom of the list.

## Screws
Add `data-bolts` to any box in `index.html` and `script.js` puts a screw in each corner.

## Contact
Both forms open an email to 250eaglesfirsttechchallenge@gmail.com (set in each form's `data-mailto`).
