/* ===================== regional language prompt =====================
   On an English page that has a regional version, offer it when the visitor's browser language, or (failing that) their
   state from /api/region, matches. Nothing is stored except a "not now" choice in this browser. */
(function(){
  const cur=(document.documentElement.lang||'en').toLowerCase(); if(cur.indexOf('en')!==0) return;
  const loc=$$('link[rel="alternate"][hreflang]').map(l=>({h:(l.getAttribute('hreflang')||'').toLowerCase(),u:l.getAttribute('href')})).filter(a=>a.h&&a.h.indexOf('en')!==0&&a.h!=='x-default');
  if(!loc.length||ls.get('mop-lang-no')==='1') return;
  const alt=loc[0], code=alt.h.slice(0,2);
  const TXT={
    hi:['यह पेज हिन्दी में पढ़ना चाहेंगे?','हिन्दी में देखें'],mr:['हे पेज मराठीत वाचायचे आहे का?','मराठीत पहा'],gu:['શું તમે આ પેજ ગુજરાતીમાં વાંચવા માંગો છો?','ગુજરાતીમાં જુઓ'],
    kn:['ಈ ಪುಟವನ್ನು ಕನ್ನಡದಲ್ಲಿ ಓದಲು ಬಯಸುವಿರಾ?','ಕನ್ನಡದಲ್ಲಿ ನೋಡಿ'],ta:['இந்தப் பக்கத்தை தமிழில் படிக்க விரும்புகிறீர்களா?','தமிழில் பார்க்க'],te:['ఈ పేజీని తెలుగులో చదవాలనుకుంటున్నారా?','తెలుగులో చూడండి'],
    bn:['আপনি কি এই পেজটি বাংলায় পড়তে চান?','বাংলায় দেখুন'],ml:['ഈ പേജ് മലയാളത്തിൽ വായിക്കണോ?','മലയാളത്തിൽ കാണുക'],pa:['ਕੀ ਤੁਸੀਂ ਇਹ ਪੇਜ ਪੰਜਾਬੀ ਵਿੱਚ ਪੜ੍ਹਨਾ ਚਾਹੁੰਦੇ ਹੋ?','ਪੰਜਾਬੀ ਵਿੱਚ ਵੇਖੋ']
  };
  const REGION={MH:'mr',GJ:'gu',DL:'hi',HR:'hi',UP:'hi',RJ:'hi',MP:'hi',BR:'hi',JH:'hi',CG:'hi',UK:'hi',HP:'hi',KA:'kn',TN:'ta',TG:'te',AP:'te',WB:'bn',KL:'ml',PB:'pa'};
  if(!TXT[code]) return;
  function show(){
    if($('.langbar')) return;
    const b=document.createElement('div'); b.className='langbar'; b.setAttribute('role','region'); b.setAttribute('aria-label','Language');
    b.innerHTML='<p lang="'+code+'">'+TXT[code][0]+'</p><a href="'+alt.u+'" hreflang="'+alt.h+'" lang="'+code+'">'+TXT[code][1]+'</a><button type="button">Not now</button>';
    $('button',b).addEventListener('click',()=>{ ls.set('mop-lang-no','1'); b.remove(); });
    body.appendChild(b);
  }
  const prefs=(navigator.languages||[navigator.language||'']).map(x=>String(x).toLowerCase());
  if(prefs.some(x=>x.slice(0,2)===code)){ setTimeout(show,1200); return; }
  if(location.hostname==='localhost') return;
  fetch('/api/region',{cache:'no-store'}).then(r=>r.ok?r.json():null).then(d=>{ if(d&&d.country==='IN'&&REGION[d.region]===code) setTimeout(show,800); }).catch(()=>{});
})();
