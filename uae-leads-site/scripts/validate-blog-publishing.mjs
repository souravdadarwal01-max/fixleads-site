import { access, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"..");
const slug=process.argv[2];
if(!slug||!/^[a-z0-9-]+$/.test(slug)){console.error("Usage: node scripts/validate-blog-publishing.mjs <slug>");process.exit(1);}
for(const [relative,label] of [[`app/blog/${slug}/page.js`,"article route"],[`public/${slug}.svg`,"thumbnail asset"]]){
 try{await access(path.join(root,relative));console.log(`OK  ${label}: ${relative}`);}
 catch{console.error(`FAIL ${label}: missing ${relative}`);process.exitCode=1;}
}
const [index,sitemap,article]=await Promise.all([readFile(path.join(root,"app/blog/page.js"),"utf8"),readFile(path.join(root,"app/sitemap.js"),"utf8"),readFile(path.join(root,`app/blog/${slug}/page.js`),"utf8").catch(()=>"")]);
for(const [ok,label] of [[index.includes(slug),"blog index entry"],[sitemap.includes(`/blog/${slug}`),"sitemap entry"],[article.includes(`/${slug}.svg`),"article thumbnail reference"],[article.includes(`canonical:"/blog/${slug}"`) || article.includes(`canonical: "/blog/${slug}"`),"self-referencing canonical"]]){
 console.log(`${ok?"OK":"FAIL"} ${label}`);if(!ok)process.exitCode=1;
}
if(process.exitCode)process.exit(1);
console.log(`All publishing checks passed for ${slug}.`);
