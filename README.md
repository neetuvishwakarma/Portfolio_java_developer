# Neetu Vishwakarma — Developer Portfolio

A responsive, dark-purple portfolio website built with plain HTML, CSS and JavaScript. It is designed for GitHub Pages hosting and requires no build tools.

## 1. Add your profile photo
The résumé provided for this site does not contain a portrait. Add a square or portrait image named `profile-photo.jpg` inside the `assets` folder. The hero section will display it automatically. If you do not add one, the initials placeholder appears.

## 2. Add your résumé PDF
Copy your résumé into this project folder and name it `resume.pdf`. To add a download button, place this link where you want it in `index.html`:
`<a class="button button-ghost" href="resume.pdf" download>Download résumé</a>`

## 3. Add real project links
The résumé mentions project links but does not provide their actual URLs in the extracted content. Replace the two `mailto:` project links in `index.html` with your verified GitHub repository or live-demo URLs when ready. Do not publish placeholder or guessed URLs.

## 4. Preview locally
- Extract the ZIP.
- Open the `neetu-portfolio` folder.
- Double-click `index.html` to preview in your browser.
- For a more reliable local preview, open the folder in VS Code and use the Live Server extension.

## 5. Publish free with GitHub Pages
1. Sign in to https://github.com/ or create a free account.
2. Create a new public repository named `neetu-vishwakarma.github.io` (replace the username with your exact GitHub username; the repository name must match it exactly).
3. Upload all files and folders from this project. Make sure `index.html` is at the repository root, not inside an extra nested folder.
4. In the repository, open **Settings → Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**.
6. Select **main** and **/(root)**, then click **Save**.
7. Wait for GitHub Pages to publish. Your site URL will be `https://YOUR-GITHUB-USERNAME.github.io/`.
8. Open the URL and test the navigation, mobile layout, email link and assistant.

## About the assistant
The floating portfolio assistant is an interactive, browser-based demo with preset answers about the information in the résumé. It does not call a live AI model or send visitor messages to a server. Connecting a real AI service requires a secure backend and API key; never put a private API key in `script.js` or other public website files.

## Editing
- Main content: `index.html`
- Colors, layout and responsive styling: `style.css`
- Assistant answers and interactions: `script.js`
