// Generated from the original index.html. Edit freely.
export interface Ability { title: string; text: string }
export interface Project { name: string; aka?: string; desc: string; img: string; href?: string; server?: boolean; role?: string; tags?: string[] }
export interface WorkGroup { title: string; desc: string; icon: string; reverse: boolean; items: Project[] }
export interface Skill { name: string; icon: string; invert?: boolean }
export interface SkillGroup { title: string; items: Skill[] }
export interface Post { text: string; img: string; alt: string; href?: string }
export const abilities: Ability[] = [{"title": "Ethical hacking", "text": "legally probing systems to enhance cybersecurity, preempting potential breaches."}, {"title": "Tool development", "text": "creating cybersecurity tools and software with the goal of finding and fixing system flaws to provide strong digital defence."}, {"title": "Web development", "text": "I build responsive websites and full-stack web applications. I create accessible interfaces with React and TypeScript and build APIs with Node.js and Express."}, {"title": "Content creation", "text": "Sharing knowledge through engaging content, tutorials, and insights on cybersecurity trends and techniques."}, {"title": "Design", "text": "A rural designer who likes to make posters and design anything."}, {"title": "FiveM Developer", "text": "A passionate FiveM developer specializing in server development, custom scripts, debugging, and creating unique roleplay experiences with QBCore, Qbox, and ESX."}];
export const work: WorkGroup[] = [{"title": "Tool Development", "desc": "Designing and developing innovative cybersecurity tools and software aimed at identifying vulnerabilities and reinforcing digital defenses.", "icon": "/work/tools.png", "reverse": false, "items": [{"name": "White spikes", "desc": "Automated Social Media Phishing Tool. Automated tool that allow us to hack accounts with 2FA Bypass.", "img": "/work/phishing.png"}, {"name": "cyrix86", "desc": "Windows high-level payload. CYRIx86 provides you with a fully GUI-based control panel for attacks.", "img": "/work/windows.png"}, {"name": "keymon", "desc": "Keylogger with a GUI-based panel. Log real-time keystrokes", "img": "/work/keyboard.png"}, {"name": "Powershell-Kovak", "desc": "Powershell-Kovak is a Powershell obfuscation tool built with Node.js, designed for ethical hacking purposes.", "img": "/work/powershell.png"}, {"name": "EnigmaScope", "desc": "EnigmaScope is a flexible Python utility that hides and encapsulates several components into a single container.", "img": "/work/hide.png"}, {"name": "recontime", "desc": "recontime is a comprehensive bug hunting tool designed for ethical hacking purposes.", "img": "/work/recontime.png"}]}, {"title": "Dev Tools / Others", "desc": "Building efficient software and packages to streamline development processes, boost productivity, and enhance collaboration.", "icon": "/work/dev.png", "reverse": true, "items": [{"name": "SaturJs", "desc": "A lightweight web library that combines the best of server-side rendering and client-side state management.", "img": "/work/saturjs_logo.webp"}, {"name": "octavia DB", "desc": "OctaviaDB is a lightweight Node.js module for creating encrypted collections of data on the filesystem.", "img": "/work/db.png"}, {"name": "tarkine", "desc": "tarkine - A powerful and flexible template engine for Node.js applications.", "img": "/work/web.png"}, {"name": "octavia api", "desc": "octavia-api is an API for an octavia-client.", "img": "/work/api.png"}, {"name": "octavia client", "desc": "octavia client is a client for an octavia-api.", "img": "/work/live.png"}, {"name": "0chunks theme", "desc": "0chunks dark theme for vscode.", "img": "/work/theme.png"}]}, {"title": "Game Development", "desc": "Design and develop immersive gameplay-driven tools and games that simulate cyber threats, uncover digital vulnerabilities, and encourage stronger security practices.", "icon": "/work/game-development.png", "reverse": false, "items": [{"name": "Bbinnotek", "desc": "BB-Innotek — The first studio that gave me the opportunity to work as a game developer, and where I’m still actively building games today.", "img": "/work/bbinnotek.png", "href": "https://www.bbinnotek.com/"}]}, {"title": "FiveM Server Development", "desc": "Developing FiveM roleplay servers and their communities, building scripts and systems on the QBox, ESX and QBCore frameworks.", "icon": "/work/game-development.png", "reverse": false, "items": [{"name": "GENZDEV", "desc": "I own the GENZDEV FiveM server and manage its Discord community. I develop custom scripts for the server under the name ZRDEV.", "img": "/work/genzdev.png", "href": "https://discord.gg/E2XHc8W44A", "server": true, "role": "Owner", "tags": ["QBox", "ESX", "QBCore"]}, {"aka": "Zeeradev", "name": "ZRDEV", "desc": "As ZRDEV, I build custom scripts and gameplay systems for FiveM roleplay servers using QBox, ESX, and QBCore.", "img": "/work/zrdev.png", "href": "https://discord.gg/E2XHc8W44A", "server": true, "role": "Developer", "tags": ["QBox", "ESX", "QBCore"]}]}];
export const skills: SkillGroup[] = [{"title": "Programming languages", "items": [{"name": "javascript", "icon": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg"}, {"name": "python", "icon": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg"}, {"name": "golang", "icon": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/go/go-original.svg"}, {"name": "c++", "icon": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cplusplus/cplusplus-original.svg"}, {"name": "PHP", "icon": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/php/php-original.svg"}, {"name": "C", "icon": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/c/c-original.svg"}, {"name": "Lua", "icon": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/lua/lua-original.svg"}]}, {"title": "Front-end", "items": [{"name": "HTML", "icon": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg"}, {"name": "CSS", "icon": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg"}, {"name": "javascript", "icon": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg"}, {"name": "bootstrap", "icon": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/bootstrap/bootstrap-original.svg"}, {"name": "bulma css", "icon": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/bulma/bulma-plain.svg"}, {"name": "react", "icon": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg"}]}, {"title": "Back-end", "items": [{"name": "node js", "icon": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg"}, {"name": "express js", "icon": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg", "invert": true}, {"name": "socket.io", "icon": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/socketio/socketio-original.svg", "invert": true}, {"name": "flask", "icon": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/flask/flask-original.svg", "invert": true}, {"name": "fastapi", "icon": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/fastapi/fastapi-original.svg"}, {"name": "PHP", "icon": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/php/php-original.svg"}]}, {"title": "Desktop (CLI / GUI)", "items": [{"name": "node js", "icon": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg"}, {"name": "electron js", "icon": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/electron/electron-original.svg"}, {"name": "python", "icon": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg"}, {"name": "golang", "icon": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/go/go-original.svg"}, {"name": "c++", "icon": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cplusplus/cplusplus-original.svg"}]}, {"title": "Mobile", "items": [{"name": "react native", "icon": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg"}, {"name": "kotlin", "icon": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/kotlin/kotlin-original.svg"}]}, {"title": "Databases", "items": [{"name": "mongo DB", "icon": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg"}, {"name": "firebase", "icon": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/firebase/firebase-original.svg"}, {"name": "mySQL", "icon": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg"}]}, {"title": "Tools and hosting", "items": [{"name": "docker", "icon": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg"}, {"name": "github", "icon": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg"}, {"name": "puppeteer", "icon": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/puppeteer/puppeteer-original.svg"}, {"name": "netlify", "icon": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/netlify/netlify-original.svg"}, {"name": "glitch", "icon": "/work/glitch-i.png"}]}, {"title": "Design", "items": [{"name": "Adobe photoshop", "icon": "https://www.adobe.com/content/dam/acom/one-console/icons_rebrand/ps_appicon.svg"}, {"name": "Adobe Illustrator", "icon": "/icon/adobe-illustrator-svgrepo-com.svg"}, {"name": "Adobe Premiere", "icon": "/icon/adobe-premiere-svgrepo-com.svg"}, {"name": "Adobe After Effects", "icon": "https://upload.wikimedia.org/wikipedia/commons/c/cb/Adobe_After_Effects_CC_icon.svg"}, {"name": "CorelDraw", "icon": "/icon/corel-draw-svgrepo-com.svg"}]}];
export const blog: Post[] = [
  {
    "text": "BOTSTORE: Digital Accounts, Activation Keys & Premium Products. Bakong KHQR, ABA PayWay, Crypto Payments, and Discord/Google Authentication.",
    "img": "/blogs/BotStore.png",
    "alt": "BOTSTORE Digital Marketplace",
    "href": "https://botstore.wasmer.app/verify"
  },
  {
    "text": "GENZDEV Digital Store: FiveM Resources, Scripts & Developer Services. Bakong KHQR Payments and Discord/Google Authentication.",
    "img": "/blogs/genzstore.png",
    "alt": "GENZDEV Digital Store"
  },
  {
    "text": "Building a Pixel Art Space Shooter with Python and Pygame",
    "img": "/blogs/1.png",
    "alt": "A spaceship faces red aliens above the towers of Angkor Wat at sunset.",
    "href": "https://github.com/Borayeim/Space-Invaders-Pygame"
  },
  {
    "text": "Building a 3D Road-Crossing Game with HTML, CSS, and JavaScript",
    "img": "/blogs/2.png",
    "alt": "A blocky chicken waits at the roadside as cars and trucks pass by.",
    "href": "https://game-gthub.vercel.app/"
  },
  {
    "text": "Python Keylogger Project",
    "img": "/blogs/3.jpg",
    "alt": "An orange keyboard on a black background under the words “Keylogger Malware”.",
    "href": "https://github.com/Borayeim/Keylogger"
  },
  {
    "text": "Wi-Fi Denial-of-Service Project in Python",
    "img": "/blogs/4.png",
    "alt": "A terminal displays a Wi-Fi tool reporting that no wireless controller is connected.",
    "href": "https://github.com/Borayeim/Wifi-dos-Attack"
  },
  {
    "text": "Coffee 1bit Online Ordering Website",
    "img": "/blogs/5.png",
    "alt": "The Coffee 1bit homepage features three cups of coffee, an Order Now button, and a shopping cart.",
    "href": "https://coffee1bit-bora.vercel.app/"
  },
  {
    "text": "Building a PHP Management System for 1Bit Café",
    "img": "/blogs/6.png",
    "alt": "The 1Bit Café login screen includes navigation for menu items, categories, sales, and reports."
  },
  {
    "text": "A Python Discord Bot for Stock Checks and Orders",
    "img": "/blogs/7.png",
    "alt": "Python code in VS Code alongside a Discord product list with Check Stock and Buy buttons.",
    "href": "https://github.com/borayeim-blip/bot-discord1"
  },
  {
    "text": "iPhone 17 Promotional Poster Design",
    "img": "/blogs/8.png",
    "alt": "An iPhone lineup in orange, silver, and blue beneath a Khmer headline."
  },
  {
    "text": "Animating a Food Ad in Adobe After Effects",
    "img": "/blogs/9.png",
    "alt": "Sliced vegetables surround a 30% discount on an orange background in the After Effects preview."
  },
  {
    "text": "Wing and ABA Motion Graphics in Adobe After Effects",
    "img": "/blogs/10.png",
    "alt": "An After Effects composition shows a green Wing kiosk beside Khmer text mentioning ABA."
  }
];

export interface Playlist { title: string; artist: string; url: string; embed: string }
// Edit freely: paste any Spotify track / album / playlist link as `url`, and the same path after /embed/ as `embed`.
export const music: Playlist = {
  title: "Sweet & Poison",
  artist: "M-Fatt",
  url: "https://open.spotify.com/album/0OivSIdnjYWbxv9VFZ0aLy",
  embed: "https://open.spotify.com/embed/album/0OivSIdnjYWbxv9VFZ0aLy?theme=0",
};
