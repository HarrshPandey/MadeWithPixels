// India-wide pages: national hub, state hubs, city pages, service-in-city and industry-in-city pages (English).
const L=require('./lib'), D=require('./india-data'), I18=require('./i18n');
const {SITE,esc,sec,pageHero,faqHTML,ctaSection,faqNode}=L;
const {LANGS,PRICES,inr,IND,STATES,CITIES,SVC,INDCITY}=D;

const lis=a=>a.map(x=>'<div class="int-link"><a href="'+x[0]+'">'+x[1]+'<span>'+(x[2]||'Read more')+'</span></a></div>').join('');
const linkGrid=a=>'<div class="links-grid rv">'+lis(a)+'</div>';
const stateOf=s=>STATES.find(x=>x.slug===s), cityOf=s=>CITIES.find(x=>x.slug===s);
const cityPath=c=>'/web-design-company-'+c.slug, statePath=s=>'/web-design-company-'+s.slug, svcPath=(v,c)=>'/'+v.slug+'-'+c.slug;
const list=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' and '+a[a.length-1];
const crumbs=a=>a;
const hasLang=p=>I18.has(p);
const langNote=(p,s)=>hasLang(p)?` This page is also available in <a href="${I18.pathFor(p)}" hreflang="${s.lang}" lang="${s.lang}">${LANGS[s.lang].native}</a>.`:'';

const priceRows=()=>'<dl class="facts rv">'+[['Landing page',PRICES.landing],['Custom website',PRICES.website],['UI/UX design',PRICES.uiux],['Brand identity',PRICES.brand],['E-commerce store',PRICES.ecom],['Web app',PRICES.app]].map(r=>'<div><dt>'+r[0]+'</dt><dd>from '+inr(r[1])+'</dd></div>').join('')+'<div><dt>Care plan</dt><dd>from '+inr(PRICES.care)+' / month</dd></div></dl>';
const costP='<p class="body-text rv">These starting prices come from the same estimator on our <a href="/contact#estimate">contact page</a>. Add pages, features and a faster timeline and the figure moves; the estimator shows you the range before you talk to anyone.</p>';
const indCells=(c)=>'<div class="cells c4 rv">'+c.ind.map((k,i)=>'<article class="cell-i"><span class="n mono">0'+(i+1)+' — '+esc(IND[k].label)+'</span><div><h3>'+esc(IND[k].label.replace(/^./,m=>m.toUpperCase()))+'</h3><p>'+esc(IND[k].design.replace(/^./,m=>m.toUpperCase()))+'.</p></div></article>').join('')+'</div>';

function finish(p,file,title,desc,body,crumb,graph,kw,v,extra={}){
  return {path:p,file:file||p.slice(1)+'.html',opts:Object.assign({path:p,title,desc,keywords:kw,nav:null,body,crumbs:crumb,graph,v,alts:I18.altsFor(p)},extra)};
}
const svcNode=(p,name,area)=>({'@type':'Service','@id':SITE.url+p+'#service',name,serviceType:'Web design and development',provider:{'@id':SITE.url+'/#business'},areaServed:area,url:SITE.url+p});
const faqN=(p,faq)=>Object.assign({},faqNode(faq),{'@id':SITE.url+p+'#faq'});

/* ---------------------------------------------------------------- national hub */
function national(v){
  const p='/web-design-company-india', cr=[['Home','/'],['Services','/services'],['Web design company in India',p]];
  const faq=[
    ['Do you work with clients outside Mumbai?','Yes. MadeOfPixels Studio is based in Vasai East, Maharashtra and works with businesses across India remotely: calls, screen-shares, WhatsApp and email. Most of our process happens online, so your city does not change the quality or the speed.'],
    ['How much does a website cost in India?','Our starting prices are '+inr(PRICES.landing)+' for a landing page, '+inr(PRICES.website)+' for a custom website, '+inr(PRICES.ecom)+' for an online store and '+inr(PRICES.app)+' for a web app. Use the estimator on our contact page for a range that fits your scope.'],
    ['Can you build the site in my regional language?','We build English-first sites and can add pages in Hindi, Marathi, Gujarati, Kannada, Tamil, Telugu, Bengali, Malayalam and Punjabi. Tell us which languages your customers read and we plan the structure for it.'],
    ['How do you work with clients in other cities?','We start with a free call and a written brief, share designs for review in a link you can open on your phone, and keep every update in one WhatsApp or email thread. You see progress in real time, and nothing needs a visit.'],
    ['Will my website rank on Google?','We build every site with the foundations that rank: fast loading, mobile layouts, clean headings, schema markup and local pages for the areas you serve. Rankings depend on competition and effort over time, so we do not promise a position; we do make sure the site is never what holds you back.'],
    ['What makes you different from template agencies?','We hand-code every site, with no WordPress themes, page builders or templates. That gives you faster pages, cleaner code for search engines and a design that is yours alone.']
  ];
  let body=pageHero({crumbs:cr,tag:'Serving businesses across India',h1:'Web design company in {{India}}.',sub:'Custom, hand-coded websites, online stores and web apps for businesses in every major Indian state. Built remotely from Vasai East, Maharashtra, with zero templates and SEO built in.',actions:'<a class="btn btn-primary" href="/contact" data-open-contact>Get a free quote →</a><a class="btn" href="/free-website-audit">Free website audit</a>'});
  body+='\n'+sec({id:'s1',stage:'Overview',num:'01',name:'Across India',tagline:'MadeOfPixels Studio',cls:'lp',body:`    <h2 class="sec-title rv">One studio. Every {{state}}.</h2>
    <div class="rv"><div class="two-col"><div><p class="body-text">Most of what makes a website good happens on a screen: a brief, a design, a build, a review. That is why a Pune manufacturer, a Jaipur jeweller and a Kochi tour operator get the same hand-coded quality from us as a Mumbai business does.</p><p class="body-text">We are a Vasai East studio that works with businesses in Maharashtra, Gujarat, Delhi NCR, Karnataka, Tamil Nadu, Telangana, Rajasthan, West Bengal, Uttar Pradesh, Madhya Pradesh, Kerala and Punjab, and we write for how each city searches.</p></div><div><p class="body-text">Every page in this section is written for a real place: the industries that drive its business, the districts people search from and the questions its customers ask.</p><p class="body-text">If your city is not listed, we still work with you. Send a message and we will tell you honestly how we can help.</p></div></div></div>`});
  body+='\n'+sec({id:'s2',stage:'States',num:'02',name:'States',tagline:'Where we work',cls:'lp',body:`    <h2 class="sec-title rv">Choose your {{state}}.</h2>
    ${linkGrid(STATES.map(s=>[statePath(s),'Web design in '+s.name,s.cities.map(c=>cityOf(c).name).slice(0,3).join(' · ')]))}`});
  body+='\n'+sec({id:'s3',stage:'Cost',num:'03',name:'Pricing',tagline:'Starting prices in INR',cls:'lp',body:`    <h2 class="sec-title rv">What a website {{costs}}.</h2>\n    ${priceRows()}\n    ${costP}`});
  body+='\n'+sec({id:'s4',stage:'FAQ',num:'04',name:'FAQs',tagline:'MadeOfPixels Studio',cls:'lp',body:`    <h2 class="sec-title rv">Common {{questions}}.</h2>\n    <div class="rv">${faqHTML(faq)}</div>`});
  body+='\n'+sec({id:'s5',stage:'Cities',num:'05',name:'Cities',tagline:'Local pages',cls:'lp',body:`    <h2 class="sec-title rv">Find your {{city}}.</h2>\n    ${linkGrid(CITIES.map(c=>[cityPath(c),'Web design in '+c.name,stateOf(c.state).name]))}`});
  body+='\n'+ctaSection({num:'06'});
  return finish(p,null,'Web Design Company in India | MadeOfPixels Studio','Custom, hand-coded websites, online stores and web apps for businesses across India. Prices in INR, zero templates, free quote in 24 hours from MadeOfPixels Studio.',body,cr,[faqN(p,faq),svcNode(p,'Web design in India',{'@type':'Country',name:'India'})],'web design company in India, website design company India, custom website development India, hand-coded websites India, ecommerce website development India, UI UX design agency India',v);
}

/* ---------------------------------------------------------------- state hubs */
function statePage(s,v){
  const p=statePath(s), cr=[['Home','/'],['India','/web-design-company-india'],['Web design in '+s.name,p]], cities=s.cities.map(cityOf);
  const mumbai=s.slug==='maharashtra'?[['/web-design-company-mumbai','Web design in Mumbai','Greater Mumbai'],['/web-design-company-thane','Web design in Thane','Thane'],['/web-design-company-vasai','Web design in Vasai','Our home base'],['/web-design-company-navi-mumbai','Web design in Navi Mumbai','Navi Mumbai'],['/web-design-company-palghar','Web design in Palghar','Palghar district']]:[];
  const faq=[
    [`How much does a website cost in ${s.name}?`,`A landing page starts from ${inr(PRICES.landing)}, a custom website from ${inr(PRICES.website)}, an online store from ${inr(PRICES.ecom)} and a web app from ${inr(PRICES.app)}. Use the estimator on our contact page for a range that fits your scope.`],
    [`Do you work with businesses across ${s.name}?`,`Yes. We are based in Vasai East, Maharashtra and work with ${s.name} businesses remotely through calls, screen-shares, WhatsApp and email.`],
    [`Can my site be in ${LANGS[s.lang].name} as well as English?`,`Yes. We build English-first sites and can add ${LANGS[s.lang].name} pages so customers across ${s.name} read your business in their own language.${langNote(p,s)}`],
    [`Which industries in ${s.name} do you build for?`,`We build for ${list(s.industries.map(k=>IND[k].label))} businesses, and more. Each site is planned around how that trade actually wins customers.`]
  ];
  let body=pageHero({crumbs:cr,tag:`Web design · ${s.name}`,h1:`Web design company in ${s.name.split(' ').slice(0,-1).concat('{{'+s.name.split(' ').pop()+'}}.').join(' ')}`,sub:`Custom, hand-coded websites for ${s.name} businesses, built remotely from Vasai East. Zero templates, SEO built in, free quote in 24 hours.`,actions:'<a class="btn btn-primary" href="/contact" data-open-contact>Get a free quote →</a><a class="btn" href="/web-design-company-india">All of India</a>'});
  body+='\n'+sec({id:'s1',stage:'Overview',num:'01',name:s.name,tagline:'MadeOfPixels Studio',cls:'lp',body:`    <h2 class="sec-title rv">Websites for ${esc(s.name)} {{businesses}}.</h2>
    <div class="rv"><div class="two-col"><div><p class="body-text">${esc(s.intro)}</p><p class="body-text">If you run a business in ${esc(s.name)}, you compete for the same searches as everyone in ${esc(list(cities.map(c=>c.name)))}. We build sites that load fast, read clearly on a phone and are written for how your customers search.</p></div><div><p class="body-text">We are a Vasai East studio and we work with ${esc(s.name)} clients remotely: a free call, a written brief, designs you review from a link, and every update in one thread.${langNote(p,s)}</p></div></div></div>`});
  body+='\n'+sec({id:'s2',stage:'Cities',num:'02',name:'Cities',tagline:`Local pages in ${s.name}`,cls:'lp',body:`    <h2 class="sec-title rv">Choose your {{city}}.</h2>\n    ${linkGrid(cities.map(c=>[cityPath(c),'Web design in '+c.name,c.areas.slice(0,3).join(' · ')]).concat(mumbai))}`});
  body+='\n'+sec({id:'s3',stage:'Industries',num:'03',name:'Industries',tagline:'What drives business here',cls:'lp',body:`    <h2 class="sec-title rv">Built for the way ${esc(s.name)} {{sells}}.</h2>
    <div class="cells c${Math.min(4,s.industries.length)} rv">${s.industries.slice(0,4).map((k,i)=>'<article class="cell-i"><span class="n mono">0'+(i+1)+' — '+esc(IND[k].label)+'</span><div><h3>'+esc(IND[k].label.replace(/^./,m=>m.toUpperCase()))+'</h3><p>'+esc(IND[k].design.replace(/^./,m=>m.toUpperCase()))+'.</p></div></article>').join('')}</div>`});
  body+='\n'+sec({id:'s4',stage:'Cost',num:'04',name:'Pricing',tagline:'Starting prices in INR',cls:'lp',body:`    <h2 class="sec-title rv">What a website {{costs}}.</h2>\n    ${priceRows()}\n    ${costP}`});
  body+='\n'+sec({id:'s5',stage:'FAQ',num:'05',name:'FAQs',tagline:'MadeOfPixels Studio',cls:'lp',body:`    <h2 class="sec-title rv">Common {{questions}}.</h2>\n    <div class="rv">${faqHTML(faq)}</div>`});
  body+='\n'+ctaSection({num:'06'});
  return finish(p,null,`Web Design Company in ${s.name} | MadeOfPixels`,`Custom, hand-coded websites for businesses in ${s.name}, including ${cities.map(c=>c.name).join(', ')}. Prices in INR, zero templates, free quote in 24 hours.`,body,cr,[faqN(p,faq),svcNode(p,'Web design in '+s.name,{'@type':'AdministrativeArea',name:s.name})],`web design company in ${s.name}, website design company ${s.name}, website developer ${s.name}, web designer ${s.name}, ${cities.map(c=>'web design '+c.name).join(', ')}`,v);
}

/* ---------------------------------------------------------------- city pages */
function cityPage(c,v){
  const s=stateOf(c.state), p=cityPath(c), name=c.name, cr=[['Home','/'],['India','/web-design-company-india'],[s.name,statePath(s)],['Web design in '+name,p]];
  const inds=c.ind.map(k=>IND[k].label);
  const faq=[
    [`How much does a website cost in ${name}?`,`A landing page starts from ${inr(PRICES.landing)}, a custom website from ${inr(PRICES.website)}, an online store from ${inr(PRICES.ecom)} and a web app from ${inr(PRICES.app)}. The estimator on our contact page gives a range for your exact scope.`],
    [`Do you work with ${name} businesses remotely?`,`Yes. We are based in Vasai East, Maharashtra and work with ${name} businesses through calls, screen-shares, WhatsApp and email. You never need to travel, and you see progress from a link on your phone.`],
    [`Will my website rank for "web design in ${name}" style searches?`,`We build in the foundations that rank: fast loading, mobile layouts, clean headings, schema markup and pages for the areas you serve, such as ${list(c.areas.slice(0,3))}. Rankings depend on competition and effort over time, so we never promise a position.`],
    [`Which ${name} industries do you build for?`,`We build for ${list(inds)} businesses, and more. A ${inds[0]} site needs ${IND[c.ind[0]].design}.`],
    ['How long does a website take?','A landing page takes about a week, a standard business website 1–3 weeks and a larger site or app 3–6 weeks. You get a clear timeline before we start.'],
    [`Can my site be in ${LANGS[s.lang].name} too?`,`Yes. We build English-first sites and can add ${LANGS[s.lang].name} pages for your ${name} customers.${langNote(p,s)}`]
  ];
  const svcLinks=c.top?SVC.map(x=>[svcPath(x,c),x.h+' in '+name,'From '+inr(x.price)]):[];
  const near=CITIES.filter(x=>x.state===c.state&&x.slug!==c.slug).map(x=>[cityPath(x),'Web design in '+x.name,s.name]);
  let body=pageHero({crumbs:cr,tag:`Web design company · ${name}, ${s.name}`,h1:'Web design company in '+name.split(' ').slice(0,-1).concat('{{'+name.split(' ').pop()+'}}.').join(' '),sub:`Custom, hand-coded websites for ${name} businesses, built remotely from Vasai East. Zero templates, SEO built in, free quote in 24 hours.`,actions:'<a class="btn btn-primary" href="/contact" data-open-contact>Get a free quote →</a><a class="btn" href="/free-website-audit">Free website audit</a>'});
  body+='\n'+sec({id:'s1',stage:'Overview',num:'01',name:`${name} businesses`,tagline:'MadeOfPixels Studio',cls:'lp',body:`    <h2 class="sec-title rv">Websites for ${esc(name)} {{businesses}}.</h2>
    <div class="rv"><div class="two-col"><div><p class="body-text">${esc(c.blurb)}</p><p class="body-text">Customers searching from ${esc(list(c.areas.slice(0,4)))} compare you with every other ${esc(inds[0])} business in ${esc(name)} in a few seconds. A fast, clear, well-built site is what makes them call you first.</p></div><div><p class="body-text"><strong>MadeOfPixels Studio</strong> is based in Vasai East, Maharashtra. We work with ${esc(name)} clients remotely: a free call, a written brief, designs you review from a link and every update in one thread.</p><p class="body-text">Everything is hand-coded, with no templates, so your site is faster, cleaner for search engines and different from your competitors.${langNote(p,s)}</p></div></div></div>`});
  body+='\n'+sec({id:'s2',stage:'Industries',num:'02',name:'Industries',tagline:`How ${name} businesses win customers`,cls:'lp',body:`    <h2 class="sec-title rv">Built for the way ${esc(name)} {{sells}}.</h2>\n    ${indCells(c)}`});
  body+='\n'+sec({id:'s3',stage:'Cost',num:'03',name:'Pricing',tagline:'Starting prices in INR',cls:'lp',body:`    <h2 class="sec-title rv">What a website costs in {{${esc(name)}}}.</h2>\n    ${priceRows()}\n    ${costP}`});
  body+='\n'+sec({id:'s4',stage:'FAQ',num:'04',name:'FAQs',tagline:'MadeOfPixels Studio',cls:'lp',body:`    <h2 class="sec-title rv">Common {{questions}}.</h2>\n    <div class="rv">${faqHTML(faq)}</div>`});
  body+='\n'+sec({id:'s5',stage:'Related',num:'05',name:'Related',tagline:'More from MadeOfPixels',cls:'lp',body:`    <h2 class="sec-title rv">More for ${esc(name)} {{businesses}}.</h2>\n    ${linkGrid(svcLinks.concat(near,[[statePath(s),'Web design in '+s.name,'State overview'],['/web-design-company-india','Web design in India','All cities'],['/free-website-audit','Free website audit','Check your site now']]))}`});
  body+='\n'+ctaSection({num:'06'});
  return finish(p,null,`Web Design Company in ${name} | MadeOfPixels`,`Custom, hand-coded websites for businesses in ${name}, ${s.name}. Prices in INR, zero templates, SEO built in. Free quote in 24 hours from MadeOfPixels Studio.`,body,cr,[faqN(p,faq),svcNode(p,'Web design in '+name,{'@type':'City',name})],`web design company in ${name}, web designer ${name}, website developer ${name}, website design ${name}, web design agency ${name}, ${c.areas.slice(0,2).map(a=>'web design '+a).join(', ')}`,v);
}

/* ---------------------------------------------------------------- service in city */
function svcCityPage(x,c,v){
  const s=stateOf(c.state), p=svcPath(x,c), name=c.name, cr=[['Home','/'],['India','/web-design-company-india'],['Web design in '+name,cityPath(c)],[x.h+' in '+name,p]];
  const i0=IND[c.ind[0]], i1=IND[c.ind[1]];
  const faq=[
    [`How much does ${x.name.toLowerCase()} cost in ${name}?`,`Our ${x.from} work starts from ${inr(x.price)}. The final cost depends on pages, features and timeline; the estimator on our contact page shows a range before you talk to anyone.`],
    [`Can you do ${x.name.toLowerCase()} for ${name} businesses remotely?`,`Yes. We are based in Vasai East, Maharashtra and work with ${name} clients through calls, screen-shares, WhatsApp and email. Designs are shared as links you can open on your phone.`],
    [`How long does it take?`,x.key==='app'?'A first working version usually takes 4–8 weeks, depending on scope. We agree a clear plan and milestones before we start.':x.key==='ecom'?'A store usually takes 3–6 weeks, depending on catalogue size and integrations. You get a clear plan before we start.':'A standard site takes 1–3 weeks and a larger one 3–6 weeks. You get a clear timeline before we start.'],
    [`Do you use templates?`,'No. Everything is hand-coded, with no WordPress themes or page builders. That means faster pages, cleaner code for search engines and a design that is yours alone.'],
    [`What happens after launch?`,`You can update the site yourself where it makes sense, or use a care plan from ${inr(PRICES.care)} a month where we handle updates, backups and fixes.`]
  ];
  const others=SVC.filter(o=>o!==x).map(o=>[svcPath(o,c),o.h+' in '+name,'From '+inr(o.price)]);
  const nearTop=CITIES.filter(o=>o.top&&o.slug!==c.slug).slice(0,3).map(o=>[svcPath(x,o),x.h+' in '+o.name,o.name]);
  let body=pageHero({crumbs:cr,tag:`${x.h} · ${name}`,h1:x.h+' in '+name.split(' ').slice(0,-1).concat('{{'+name.split(' ').pop()+'}}.').join(' '),sub:`${x.short.replace(/^./,m=>m.toUpperCase())}, for ${name} businesses. Built remotely from Vasai East. Free quote in 24 hours.`,actions:'<a class="btn btn-primary" href="/contact" data-open-contact>Get a free quote →</a><a class="btn" href="/contact#estimate">Estimate the cost</a>'});
  body+='\n'+sec({id:'s1',stage:'Overview',num:'01',name:`${x.h} in ${name}`,tagline:'MadeOfPixels Studio',cls:'lp',body:`    <h2 class="sec-title rv">${esc(x.h)} for ${esc(name)} {{businesses}}.</h2>
    <div class="rv"><div class="two-col"><div><p class="body-text">${esc(c.blurb)}</p><p class="body-text">For ${esc(i0.label)} businesses in ${esc(name)}, ${esc(x.key==='design'?'that means '+i0.design:x.key==='ecom'?'an online store means '+i0.ecom:'a web app means '+i0.app)}. For ${esc(i1.label)} businesses it means ${esc(i1[x.key])}.</p></div><div><p class="body-text"><strong>MadeOfPixels Studio</strong> builds ${esc(x.short)}. We are based in Vasai East, Maharashtra and work with ${esc(name)} clients remotely, so you get the same hand-coded quality as a client down the road from us.</p><p class="body-text">Searches from ${esc(list(c.areas.slice(0,3)))} and the rest of ${esc(name)} are what we build for, with pages, speed and structure that search engines can read.</p></div></div></div>`});
  body+='\n'+sec({id:'s2',stage:'Included',num:'02',name:'What is included',tagline:'Every project',cls:'lp',body:`    <h2 class="sec-title rv">What you {{get}}.</h2>\n    <div class="cells c${x.inc.length>4?3:4} rv">${x.inc.map((t,i)=>'<article class="cell-i"><span class="n mono">0'+(i+1)+'</span><div><h3>'+esc(t)+'</h3></div></article>').join('')}</div>`});
  body+='\n'+sec({id:'s3',stage:'Cost',num:'03',name:'Pricing',tagline:'Starting prices in INR',cls:'lp',body:`    <h2 class="sec-title rv">What it {{costs}}.</h2>\n    <dl class="facts rv"><div><dt>${esc(x.name)}</dt><dd>from ${inr(x.price)}</dd></div><div><dt>Care plan</dt><dd>from ${inr(PRICES.care)} / month</dd></div><div><dt>Free website audit</dt><dd>${inr(0)}</dd></div></dl>\n    ${costP}`});
  body+='\n'+sec({id:'s4',stage:'FAQ',num:'04',name:'FAQs',tagline:'MadeOfPixels Studio',cls:'lp',body:`    <h2 class="sec-title rv">Common {{questions}}.</h2>\n    <div class="rv">${faqHTML(faq)}</div>`});
  body+='\n'+sec({id:'s5',stage:'Related',num:'05',name:'Related',tagline:'More from MadeOfPixels',cls:'lp',body:`    <h2 class="sec-title rv">More for {{${esc(name)}}}.</h2>\n    ${linkGrid(others.concat([[cityPath(c),'Web design in '+name,'City overview'],[statePath(s),'Web design in '+s.name,'State overview']],nearTop))}`});
  body+='\n'+ctaSection({num:'06'});
  const title=`${x.h} in ${name} | MadeOfPixels`;
  return finish(p,null,title,`${x.h} in ${name} from ${inr(x.price)}: ${x.short}. Built remotely from Vasai East, zero templates, free quote in 24 hours.`,body,cr,[faqN(p,faq),svcNode(p,x.h+' in '+name,{'@type':'City',name})],`${x.name.toLowerCase()} in ${name}, ${x.name.toLowerCase()} ${name}, ${x.key==='design'?'website designer '+name:x.key==='ecom'?'online store developer '+name:'web app developer '+name}, ${c.areas.slice(0,2).join(', ')}`,v);
}

/* ---------------------------------------------------------------- industry in city */
function indCityPage(x,v){
  const c=cityOf(x.city), s=stateOf(c.state), p='/'+x.slug, name=c.name, i=IND[x.ind];
  const cr=[['Home','/'],['India','/web-design-company-india'],['Web design in '+name,cityPath(c)],[x.h,p]];
  const faq=[
    [`How much does a website cost for ${x.label} in ${name}?`,`A custom website starts from ${inr(PRICES.website)}, an online store from ${inr(PRICES.ecom)} and a web app from ${inr(PRICES.app)}. The estimator on our contact page shows a range for your scope.`],
    [`Can you build for ${x.label} in ${name} remotely?`,`Yes. We are based in Vasai East, Maharashtra and work with ${name} clients through calls, screen-shares, WhatsApp and email.`],
    [`What should a website for ${x.label} include?`,`It should include ${i.design}.`],
    ['Do you use templates?','No. Everything is hand-coded, which means faster pages, cleaner code for search engines and a design that is yours alone.']
  ];
  const svcLinks=SVC.filter(o=>c.top).map(o=>[svcPath(o,c),o.h+' in '+name,'From '+inr(o.price)]);
  const same=INDCITY.filter(o=>o!==x&&o.city===x.city).map(o=>['/'+o.slug,o.h,name]);
  let body=pageHero({crumbs:cr,tag:`${x.label.replace(/^./,m=>m.toUpperCase())} · ${name}`,h1:'Websites for '+x.label+' in {{'+name+'}}.',sub:`Custom, hand-coded websites for ${x.label} in ${name}, built remotely from Vasai East. Zero templates, SEO built in, free quote in 24 hours.`,actions:'<a class="btn btn-primary" href="/contact" data-open-contact>Get a free quote →</a><a class="btn" href="/free-website-audit">Free website audit</a>'});
  body+='\n'+sec({id:'s1',stage:'Overview',num:'01',name:x.label.replace(/^./,m=>m.toUpperCase()),tagline:name,cls:'lp',body:`    <h2 class="sec-title rv">Built for ${esc(x.label)} in {{${esc(name)}}}.</h2>
    <div class="rv"><div class="two-col"><div><p class="body-text">${esc(x.lead)}</p></div><div><p class="body-text">${esc(c.blurb)}</p><p class="body-text"><strong>MadeOfPixels Studio</strong> is based in Vasai East, Maharashtra and works with ${esc(name)} clients remotely, with a free call, a written brief and designs you review from a link.</p></div></div></div>`});
  body+='\n'+sec({id:'s2',stage:'Included',num:'02',name:'What it includes',tagline:name,cls:'lp',body:`    <h2 class="sec-title rv">What the site {{does}}.</h2>\n    <div class="cells c${x.points.length>4?3:4} rv">${x.points.map((t,k)=>'<article class="cell-i"><span class="n mono">0'+(k+1)+'</span><div><h3>'+esc(t)+'</h3></div></article>').join('')}</div>`});
  body+='\n'+sec({id:'s3',stage:'Cost',num:'03',name:'Pricing',tagline:'Starting prices in INR',cls:'lp',body:`    <h2 class="sec-title rv">What it {{costs}}.</h2>\n    ${priceRows()}\n    ${costP}`});
  body+='\n'+sec({id:'s4',stage:'FAQ',num:'04',name:'FAQs',tagline:'MadeOfPixels Studio',cls:'lp',body:`    <h2 class="sec-title rv">Common {{questions}}.</h2>\n    <div class="rv">${faqHTML(faq)}</div>`});
  body+='\n'+sec({id:'s5',stage:'Related',num:'05',name:'Related',tagline:'More from MadeOfPixels',cls:'lp',body:`    <h2 class="sec-title rv">More for {{${esc(name)}}}.</h2>\n    ${linkGrid(same.concat(svcLinks,[[cityPath(c),'Web design in '+name,'City overview'],[statePath(s),'Web design in '+s.name,'State overview']]))}`});
  body+='\n'+ctaSection({num:'06'});
  return finish(p,null,`${x.h} | MadeOfPixels`,`Custom, hand-coded websites for ${x.label} in ${name}. Zero templates, SEO built in, free quote in 24 hours from MadeOfPixels Studio.`,body,cr,[faqN(p,faq),svcNode(p,x.h,{'@type':'City',name})],`website for ${x.label} in ${name}, ${x.label} website design ${name}, web designer for ${x.label} ${name}`,v);
}

function all(v){
  const out=[national(v)];
  STATES.forEach(s=>out.push(statePage(s,v)));
  CITIES.forEach(c=>out.push(cityPage(c,v)));
  CITIES.filter(c=>c.top).forEach(c=>SVC.forEach(x=>out.push(svcCityPage(x,c,v))));
  INDCITY.forEach(x=>out.push(indCityPage(x,v)));
  return out;
}
module.exports={all,national,statePage,cityPage,svcCityPage,indCityPage,statePath,cityPath,svcPath,CITIES,STATES};
