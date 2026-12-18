(async()=>{
 const base=window.PPH_CONTENT;if(!base)return;
 let data=base;
 if(new URLSearchParams(location.search).get('preview')==='1'){try{data=(await PPHStore.read())||base;}catch{}}
 async function loadContent(){
 let data=base;
 // Read the public content sheet, keeping the bundled content as a fallback.
 const contentUrl='https://script.google.com/macros/s/AKfycbxDpdHS7BXwIcc2pAw3suDlsSvlDcgwRqqNLDQkPmUQdBHAxzS2cdujOE3Q_mxw5KNlIQ/exec?view=content';
 if(new URLSearchParams(location.search).get('preview')!=='1'){
  const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),4000);
  try{
   const response=await fetch(contentUrl,{signal:controller.signal});
   if(response.ok){
    const rows=await response.json();
    if(Array.isArray(rows)){
     const convert=r=>({
      title:r.title_th||r.title_en||r.title_zh||'',
      description:r.description_th||'',image:r.image||'',
      _i18n:{
       en:{title:r.title_en||r.title_th||'',description:r.description_en||r.description_th||''},
       zh:{title:r.title_zh||r.title_th||'',description:r.description_zh||r.description_th||''}
      }
     });
     const group=type=>rows.filter(r=>r&&String(r.type).trim().toLowerCase()===type&&r.title_th).map(convert);
     const fleet=group('fleet'),services=group('service'),promotions=group('promotion');
     data={...data};
     if(fleet.length)data.fleet=fleet;
     if(services.length)data.services=services;
     if(promotions.length)data.promotions=promotions;
     data.pages={...data.pages};data.brand={...data.brand};data.nav=data.nav.map(x=>({...x}));
     data.places=data.places.map(x=>({...x}));data.contacts=data.contacts.map(x=>({...x}));
     const applyText=(target,r,key,th,en,zh)=>{
      if(!r[th]&&!r[en]&&!r[zh])return;
      target[key]=r[th]||target[key]||'';
      target._i18n={...target._i18n};
      for(const [lang,col] of [['en',en],['zh',zh]]){
       target._i18n[lang]={...target._i18n[lang],[key]:r[col]||target[key]};
      }
     };
     for(const r of rows.filter(Boolean)){
      const type=String(r.type||'').trim().toLowerCase(),id=String(r.id||'').trim();
      if(type==='page'&&Object.hasOwn(data.pages,id)){
       const p=data.pages[id]={...data.pages[id]};
       applyText(p,r,'title','title_th','title_en','title_zh');
       applyText(p,r,'subtitle','description_th','description_en','description_zh');
       if(r.image)p.image=r.image;
      }
      if(type==='nav'){
       const n=data.nav.find(x=>x.id===id);
       if(n)applyText(n,r,'label','title_th','title_en','title_zh');
      }
      if(type==='accent'&&Object.hasOwn(data.pages,id)){
       const p=data.pages[id]={...data.pages[id]};
       applyText(p,r,'accent','title_th','title_en','title_zh');
      }
      if(type==='contact'){
       const ids={phone1:0,phone2:1,line1:2},i=ids[id],c=data.contacts[i];
       if(c){applyText(c,r,'label','title_th','title_en','title_zh');if(r.description_th)c.value=r.description_th;}
      }
      if(type==='site'){
       if(['top','bottom','logo','profile','profileName'].includes(id)){
        if((id==='logo'||id==='profile')&&r.image)data.brand[id]=r.image;
        else applyText(data.brand,r,id,'title_th','title_en','title_zh');
       }
       if(id==='footer')applyText(data,r,'footer','title_th','title_en','title_zh');
       if(id==='bookingNote')applyText(data,r,'bookingNote','title_th','title_en','title_zh');
      }
      if(type==='place_bangkok'||type==='place_chonburi'){
       const region=type==='place_bangkok'?'กรุงเทพฯ':'ชลบุรี';
       let p=data.places.find(x=>String(x.id)===id&&x.region===region);
       if(!p&&id&&r.title_th){p={id,region,featured:false};data.places.push(p);}
       if(p){
        applyText(p,r,'name','title_th','title_en','title_zh');
        applyText(p,r,'description','description_th','description_en','description_zh');
        if(r.image&&r.image!==p.image){p.image=r.image;p.source='';p.author='';p.license='';p.licenseUrl='';}
       }
      }
     }
    }
   }
  }catch{}finally{clearTimeout(timeout);}
 }
 return data;
 }
 function render(data,showWelcome){
 let lang='th';try{const saved=localStorage.getItem('pph-language');if(['th','en','zh'].includes(saved))lang=saved;}catch{}
 document.documentElement.lang=lang==='zh'?'zh-Hans':lang;
 const tr=v=>PPH_LANG.translate(v,lang);
 const textKeys=new Set(['title','accent','subtitle','caption','kicker','description','label','name','period','bookingNote','footer','profileName']);
 const localize=v=>{
  if(Array.isArray(v))return v.map(localize);
  if(!v||typeof v!=='object')return v;
  const out={...v};
  for(const [k,x] of Object.entries(v)){
   if(k==='_i18n')continue;
   if(textKeys.has(k)&&typeof x==='string')out[k]=v._i18n?.[lang]?.[k]??tr(x);
   else if(x&&typeof x==='object')out[k]=localize(x);
  }
  return out;
 };
 data=localize(data);
 const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=tr(text);return n;};
 const link=(text,url,cls)=>{const a=el('a',cls,text);a.href=url;return a;};
 const img=(src,alt,cls)=>{const n=el('img',cls);n.src=src;n.alt=alt;n.loading='lazy';return n;};
 const file={home:'index.html',services:'services.html',fleet:'fleet.html',promotions:'promotions.html',destinations:'destinations.html',bangkok:'bangkok.html',chonburi:'chonburi.html',booking:'booking.html',contact:'contact.html'};
 const current=Object.keys(file).find(k=>file[k]===(location.pathname.split('/').pop()||'index.html'))||'home';
 let theme='light';try{theme=localStorage.getItem('pph-theme')||'light';}catch{}
 const applyTheme=()=>{document.documentElement.dataset.theme=theme;};applyTheme();
 const bar=document.querySelector('.bar');bar.replaceChildren();
 const brand=link('',file.home,'brand');brand.append(img(data.brand.logo,'โลโก้ '+data.brand.top));const brandText=el('span');brandText.append(el('strong','',data.brand.top),el('small','',data.brand.bottom));brand.append(brandText);bar.append(brand);
 const makeNav=()=>{const n=el('nav');n.setAttribute('aria-label',tr('เมนูหลัก'));for(const item of data.nav.filter(x=>x.visible&&file[x.id])){const a=link(item.label,file[item.id]);if(item.id===current)a.setAttribute('aria-current','page');n.append(a);}return n;};
 bar.append(makeNav());const tools=el('div','bar-tools');const toggle=el('button','theme-toggle');toggle.type='button';const labelTheme=()=>{toggle.textContent=tr(theme==='dark'?'☀ โหมดสว่าง':'☾ โหมดมืด');toggle.setAttribute('aria-label',tr('สลับธีมสี'));};labelTheme();toggle.onclick=()=>{theme=theme==='dark'?'light':'dark';applyTheme();labelTheme();try{localStorage.setItem('pph-theme',theme);}catch{}};tools.append(toggle);
 const language=el('select','language-select');language.setAttribute('aria-label',tr('ภาษา'));
 for(const [code,label] of [['th','ไทย'],['en','English'],['zh','中文']]){const option=el('option','',label);option.value=code;language.append(option);}
 language.value=lang;language.onchange=()=>{try{localStorage.setItem('pph-language',language.value);}catch{}location.reload();};tools.append(language);
 const mobile=el('details','mobile-nav');mobile.append(el('summary','','เมนู ☰'),makeNav());tools.append(mobile);bar.append(tools);
 const main=document.querySelector('main');main.replaceChildren();const page=data.pages[current]||data.pages.home;document.title=page.title+' | '+data.brand.top+' '+data.brand.bottom;
 const actions=(...links)=>{const n=el('div','actions');n.append(...links);return n;};
 const button=(text,url,outline=false)=>link(text,url,'button'+(outline?' outline':''));
 const section=(cls='section')=>el('section',cls);
 const grid=(items,cls='grid')=>{const n=el('div',cls);n.append(...items);return n;};
 const card=(item,extra)=>{const n=el('article','card');if(item.image)n.append(img(item.image,item.title||item.name||''));const c=el('div','copy');c.append(el('h3','',item.title||item.name||''));if(item.description)c.append(el('p','',item.description));if(item.period)c.append(el('p','muted',item.period));if(extra)c.append(extra);if(item.source){const credit=el('small','credit');credit.append(document.createTextNode(tr('ภาพ')+' '+(item.author||'')+' · '),link(item.license||'แหล่งภาพ',item.source));if(item.licenseUrl){credit.append(document.createTextNode(' · '),link('เงื่อนไขการใช้ภาพ',item.licenseUrl));}c.append(credit);}n.append(c);return n;};
 const heading=()=>{const n=section('page-heading');n.append(el('p','kicker',page.kicker),el('h1','',page.title));if(page.subtitle)n.append(el('p','lead',page.subtitle));if(page.image)n.append(img(page.image,page.title,'page-banner'));main.append(n);};
 const placeCard=p=>{const a=link('ดูแผนที่ ↗','https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(p.name+' '+p.region));a.target='_blank';a.rel='noopener';return card(p,a);};
 if(current==='home'){
  const hero=section('hero'),copy=el('div');copy.append(el('span','tag',page.kicker));const h=el('h1','',page.title);h.append(el('br'),el('span','',page.accent||''));copy.append(h,el('p','lead',page.subtitle),actions(button('ขอจองรถ →',file.booking),button('ดูรถของเรา',file.fleet,true)));hero.append(copy);if(page.image){const f=el('figure','hero-photo');const photo=img(page.image,page.caption||page.title);photo.loading='eager';f.append(photo);if(page.caption)f.append(el('figcaption','',page.caption));hero.append(f);}main.append(hero);
  const featured=data.places.filter(p=>p.featured);if(featured.length){const s=section('section home-destinations');s.append(el('p','kicker','TRAVEL HIGHLIGHTS'),el('h2','','จุดหมายปลายทางแนะนำ'),grid(featured.map(p=>card(p,link('สำรวจสถานที่ →',p.region==='กรุงเทพฯ'?file.bangkok:file.chonburi)))));main.append(s);}
  const q=section('section quick');q.append(el('p','kicker','EXPLORE'),el('h2','','สำรวจบริการ'),grid(['destinations','promotions','contact'].map(id=>card({title:data.nav.find(n=>n.id===id)?.label||id},link('ดูรายละเอียด →',file[id])))));main.append(q);
 }else{
  heading();const s=section();main.append(s);
  if(current==='services'||current==='fleet'){s.append(grid(data[current].map(x=>card(x)),'grid two'),actions(button('ขอจองรถ →',file.booking)));}
  if(current==='destinations'){s.append(grid(['กรุงเทพฯ','ชลบุรี'].map((r,i)=>{const p=data.places.find(x=>x.region===r);return card({title:r,image:p?.image,source:p?.source,author:p?.author,license:p?.license,licenseUrl:p?.licenseUrl},button('ดูสถานที่ →',i?file.chonburi:file.bangkok));}),'grid two'));}
  if(current==='bangkok'||current==='chonburi'){const region=current==='bangkok'?'กรุงเทพฯ':'ชลบุรี';s.append(link('← กลับหน้าแนะนำแหล่งท่องเที่ยว',file.destinations),grid(data.places.filter(p=>p.region===region).map(placeCard)),actions(button('ขอจองรถ →',file.booking)));}
  if(current==='booking'){s.append(el('p','muted',data.bookingNote));const a=button('เปิดแบบฟอร์มจองรถ ↗',data.bookingUrl);a.target='_blank';a.rel='noopener';s.append(a);}
  if(current==='contact'){if(data.brand.profile){s.append(img(data.brand.profile,data.brand.profileName,'profile-photo'),el('h2','',data.brand.profileName));}s.append(grid(data.contacts.map(c=>{let url=c.kind==='phone'?'tel:'+c.value.replace(/[^\d+]/g,''):c.kind==='line'?'https://line.me/ti/p/~'+encodeURIComponent(c.value):c.value;return card({title:c.label},link(c.value,url));})),actions(button('ไปที่หน้าจองรถ →',file.booking)));}
  if(current==='promotions'){const g=el('div','grid');s.append(g);const add=items=>{for(const x of items)g.append(card({title:x.title,description:x.description||x.detail,image:x.image,period:x.period}));};add(data.promotions);if(data.promotionFeed)fetch(data.promotionFeed).then(r=>r.ok?r.json():[]).then(x=>{if(Array.isArray(x))add(x.map(p=>localize({...p,title:p['title_'+lang]||p.title,detail:p['detail_'+lang]||p.detail,period:p['period_'+lang]||p.period})));if(!g.children.length)s.append(el('p','muted','ยังไม่มีโปรโมชั่นให้แสดง'));}).catch(()=>{if(!g.children.length)s.append(el('p','muted','ยังไม่มีโปรโมชั่นให้แสดง'));});else if(!g.children.length)s.append(el('p','muted','ยังไม่มีโปรโมชั่นให้แสดง'));}
 }
 const foot=document.querySelector('footer');foot.textContent=data.footer;
 let hasChoice=true;try{hasChoice=!!localStorage.getItem('pph-language');}catch{}
 if(showWelcome&&!hasChoice&&typeof HTMLDialogElement!=='undefined'){
  const dialog=el('dialog','language-dialog');
  const title=el('h2','','เลือกภาษา · Choose a language · 选择语言');title.id='language-title';
  dialog.setAttribute('aria-labelledby',title.id);dialog.append(title);
  const choices=el('div','language-choices');
  const choose=code=>{try{localStorage.setItem('pph-language',code);}catch{}dialog.close();dialog.remove();if(code!==lang)location.reload();};
  for(const [code,label] of [['th','ไทย'],['en','English'],['zh','中文']]){
   const b=el('button','',label);b.type='button';b.onclick=()=>choose(code);choices.append(b);
  }
  dialog.append(choices);
  const close=el('button','language-close','ปิด · Close · 关闭');close.type='button';close.onclick=()=>choose('th');dialog.append(close);
  dialog.addEventListener('cancel',e=>{e.preventDefault();choose('th');});
  document.body.append(dialog);dialog.showModal();
 }
 }
 render(data,true);
 if(new URLSearchParams(location.search).get('preview')!=='1'){
  loadContent().then(updated=>{if(updated!==base)render(updated,false);}).catch(()=>{});
 }
})();
