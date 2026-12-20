# CyberBrief

CyberBrief is a responsive, browser-only cybersecurity awareness website built with plain HTML, CSS, and JavaScript.

## Features

- Security score dashboard
- Browser-only suspicious-message analyzer
- Privacy settings guide
- Dark/light theme switcher
- Downloadable security checklist
- Six fictional phishing scenarios
- Local progress saving for checklist, quiz score, and theme

## Preview locally

1. Download or clone this repository.
2. Open `index.html` in a modern browser.

No build step, backend, package installation, or external service is required.

## Deploy with GitHub Pages

1. Create a GitHub repository and push these files to its `main` branch.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select the `main` branch and the `/ (root)` folder, then save.
5. Wait for GitHub Pages to publish the site.

The site uses relative asset paths (`./styles.css` and `./app.js`), so it works from a repository subpath such as `https://username.github.io/cyberbrief/`.

## Files

- `index.html` — page structure and content
- `styles.css` — responsive layout, dashboard styling, and accessibility states
- `app.js` — menu, password demo, checklist, and quiz behavior
- `README.md` — setup and deployment notes

## Privacy and scope

The password demo processes input only in the current browser tab. It does not save or transmit values. CyberBrief is for general educational use and is not a complete security audit or professional incident-response service.
