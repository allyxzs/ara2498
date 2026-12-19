import{readFileSync}from'fs';const h=readFileSync(new URL('../index.html',import.meta.url),'utf8');
const must=['English','Português','Español','localStorage','aria-live','viewport'];
for(const m of must)if(!h.includes(m))throw new Error('missing '+m);
const d=JSON.parse(h.match(/const D=(\{.*?\}),K=/s)[1]);
for(const l of['en','pt','es']){if(d.facts[l].length!==4)throw new Error(l+' facts');
if(!d.title[l]||!d.ui[l].quiz)throw new Error(l+' ui')}
if(/lia/i.test(h.replace(/family|familiar/gi,''))&&h.includes('sprite'))throw new Error('lia sprite');
console.log('ok ara'+d.num,'3 languages, 4 facts each');