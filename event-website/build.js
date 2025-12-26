
const fs = require('fs');

const css = fs.readFileSync('event-website/src/style.css', 'utf-8');
const schedule = fs.readFileSync('event-website/src/schedule.json', 'utf-8');
let js = fs.readFileSync('event-website/src/script.js', 'utf-8');

// Replace the fetch call with the actual schedule data
js = js.replace("fetch('schedule.json')", "new Promise(resolve => resolve(new Response(JSON.stringify(" + schedule + "))))");


let html = fs.readFileSync('event-website/src/index.html', 'utf-8');

html = html.replace('<link rel="stylesheet" href="style.css">', `<style>${css}</style>`);
html = html.replace('<script src="script.js"></script>', `<script>${js}</script>`);

fs.writeFileSync('event-website/build/index.html', html);
console.log('Build complete! index.html is ready in the build directory.');
