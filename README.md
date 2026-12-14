# Kinesis College Demo Website

A multi-page static college showcase website with dark/light theme persistence, scroll reveal animations, responsive mobile navigation, and a simulated admissions contact form.

**Live Demo:** [https://rishav-raj-genx.github.io/Kinesis-College-Demo-Website/](https://rishav-raj-genx.github.io/Kinesis-College-Demo-Website/)

## Pages & Features

- **Home (`index.html`):** Hero showcase, institutional highlights, program previews, and key statistics.
- **About (`about.html`):** Institutional overview, mission/vision cards, and leadership showcase.
- **Courses (`courses.html`):** Academic program cards across Engineering, Science, Design, and Management tracks.
- **Contact (`contact.html`):** Client-side validated admissions inquiry form with inline confirmation and toast notification, plus campus map embed.
- **Theme Persistence & Navigation:** Light/dark theme toggle saved in `localStorage` (`kinesis-theme`), responsive hamburger drawer on mobile, active link highlighting, and smooth scroll-to-top button.

## Tech Stack

- HTML5 (4-page semantic layout)
- CSS3 (CSS custom properties for light/dark themes and responsive breakpoints)
- Vanilla JavaScript (`ES5` IIFE in `script.js`)

## Project Structure

```text
Kinesis-College-Demo-Website/
├── index.html       # Landing page
├── about.html       # Mission, vision, and leadership page
├── courses.html     # Academic programs catalog
├── contact.html     # Admissions inquiry form and campus map
├── style.css        # Light/dark theme tokens and responsive styles
├── script.js        # Theme toggle, mobile nav, scroll reveal, form feedback
├── logo-light.jpg   # Light-mode header/footer logo
├── logo-dark.jpg    # Dark-mode header/footer logo
└── LICENSE          # MIT License
```

## Running Locally

No build step is required. Serve the repository over HTTP:

```bash
python3 -m http.server 8080
```

Open `http://localhost:8080` in your browser.

## Limitations

- The contact/admissions form performs client-side validation and displays a simulated submission banner; no backend email or database handler is attached.
- Program imagery and campus map rely on external Unsplash image URLs and a Google Maps embed iframe.
- No automated test suite is configured.

## License

Licensed under the [MIT License](LICENSE).
