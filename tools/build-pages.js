/* Hajeela page files (11 Dec 2026).
   The site is one app (index.html + assets/). So that every address loads with its own title, description and
   share preview, this script opens each page in a browser, reads the tags the app sets, and writes a copy of
   index.html with those tags at the matching path (cleanUrls: /trips/dahab is served from trips/dahab.html).
   It also writes 404.html and sitemap.xml.
   Run after ANY change to index.html, assets/app.js or the trips data:   node tools/build-pages.js && python3 tools/prerender.py
   (12 Dec 2026: prerender.py then writes each page's content and Google labels into its file; always run both, in that order)
   Needs: node, playwright, a Chrome at /usr/bin/google-chrome (or set CHROME). */
const fs=require('fs'),path=require('path'),http=require('http');
let chromium;try{({chromium}=require('playwright'))}catch(e){({chromium}=require(process.env.PLAYWRIGHT||'/home/claude/tools/node_modules/playwright'))}
const ROOT=path.resolve(__dirname,'..'),SITE='https://www.hajeela.com',PORT=8791;
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp','.avif':'image/avif','.mp4':'video/mp4'};
const shell=fs.readFileSync(path.join(ROOT,'index.html'),'utf8');
const server=http.createServer((q,r)=>{let p=decodeURIComponent(q.url.split('?')[0]);if(p.startsWith('/api/')){r.end('{}');return}const f=path.join(ROOT,p);
  try{if(fs.statSync(f).isFile()){r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'});return fs.createReadStream(f).pipe(r)}}catch(e){}
  r.writeHead(200,{'content-type':types['.html']});r.end(shell)}).listen(PORT);
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
function page(m){let h=shell;
  const set=(re,tag)=>{if(re.test(h))h=h.replace(re,tag);else h=h.replace('</title>','</title>\n'+tag)};
  h=h.replace(/<title>[^<]*<\/title>/,`<title>${esc(m.title)}</title>`);
  set(/<meta name="description"[^>]*>/,`<meta name="description" content="${esc(m.desc)}">`);
  set(/<meta property="og:title"[^>]*>/,`<meta property="og:title" content="${esc(m.ogTitle)}">`);
  set(/<meta property="og:description"[^>]*>/,`<meta property="og:description" content="${esc(m.desc)}">`);
  set(/<meta property="og:image"[^>]*>/,`<meta property="og:image" content="${esc(m.ogImage)}">`);
  set(/<meta property="og:url"[^>]*>/,`<meta property="og:url" content="${esc(m.url)}">`);
  set(/<link rel="canonical"[^>]*>/,`<link rel="canonical" href="${esc(m.url)}">`);
  set(/<meta name="robots"[^>]*>/,`<meta name="robots" content="${esc(m.robots)}">`);
  return h}
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome'});const p=await b.newPage({viewport:{width:1280,height:800}});
  const B='http://localhost:'+PORT,seen=new Map(),q=['/'];
  const read=()=>p.evaluate(()=>{const g=s=>{const e=document.head.querySelector(s);return e?(e.content||e.href):''};return{path:location.pathname,title:document.title,desc:g('meta[name="description"]'),ogTitle:g('meta[property="og:title"]'),ogImage:g('meta[property="og:image"]'),url:g('link[rel="canonical"]'),robots:g('meta[name="robots"]'),
    links:[...new Set([...document.querySelectorAll('a[href^="/"]')].map(a=>a.getAttribute('href').split(/[?#]/)[0]).filter(h=>!/\.\w+$/.test(h)&&!h.startsWith('/api')))]}});
  /* every page you can reach by links, plus a booking page for every trip and every mood filter */
  while(q.length){const u=q.shift();if(seen.has(u))continue;await p.goto(B+u,{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>document.documentElement.classList.contains('routed'));const m=await read();seen.set(u,m);
    for(const l of m.links)if(!seen.has(l)&&!q.includes(l))q.push(l);
    if(/^\/trips\/[^/]+$/.test(u)&&!/^\/trips\/(sand|sea|summit|snow|kind-)/.test(u)){const bk=u.replace('/trips/','/book/');if(!seen.has(bk)&&!q.includes(bk))q.push(bk)}}
  for(const u0 of ['/new-years-eve-egypt','/sent','/play/sand','/play/sea','/play/summit','/play/snow']){if(!seen.has(u0)){await p.goto(B+u0);await p.waitForFunction(()=>document.documentElement.classList.contains('routed'));seen.set(u0,await read())}}
  for(const w of ['sand','sea','summit','snow']){const u='/trips/'+w;if(!seen.has(u)){await p.goto(B+u);await p.waitForFunction(()=>document.documentElement.classList.contains('routed'));seen.set(u,await read())}}
  /* not found */
  await p.goto(B+'/this-page-does-not-exist');await p.waitForFunction(()=>document.documentElement.classList.contains('routed'));const nf=await read();
  await b.close();server.close();
  /* clear the previous run's files, then write */
  const listFile=path.join(ROOT,'tools','pages.txt');
  if(fs.existsSync(listFile))for(const f of fs.readFileSync(listFile,'utf8').split('\n').filter(Boolean)){try{fs.unlinkSync(path.join(ROOT,f))}catch(e){}}
  const written=[],bad=[];
  for(const [u,m] of seen){if(u==='/')continue;if(/not found/i.test(m.title)){bad.push(u);continue}
    const f=u.slice(1)+'.html';fs.mkdirSync(path.dirname(path.join(ROOT,f)),{recursive:true});fs.writeFileSync(path.join(ROOT,f),page(m));written.push(f)}
  fs.writeFileSync(path.join(ROOT,'404.html'),page({...nf,url:SITE+'/',robots:'noindex'}));
  fs.writeFileSync(listFile,written.sort().join('\n')+'\n');
  const urls=[...seen.values()].filter(m=>/index/.test(m.robots)&&!/noindex/.test(m.robots)&&!/not found/i.test(m.title)).map(m=>m.url).sort();
  fs.writeFileSync(path.join(ROOT,'sitemap.xml'),`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u=>`  <url><loc>${u}</loc></url>`).join('\n')}\n</urlset>\n`);
  console.log(`wrote ${written.length} pages + 404.html + sitemap.xml (${urls.length} urls)`);if(bad.length)console.log('NOT FOUND (skipped):',bad.join(' '));
})().catch(e=>{console.error(e);server.close();process.exit(1)});
