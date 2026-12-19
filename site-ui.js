(async()=>{
 const base=window.PPH_CONTENT;if(!base)return;
 const regions={bangkok:'กรุงเทพฯ',chonburi:'ชลบุรี',rayong:'ระยอง',ayutthaya:'พระนครศรีอยุธยา'};
 let data=base;
 if(new URLSearchParams(location.search).get('preview')==='1'){try{data=(await PPHStore.read())||base;}catch{}}
 async function loadContent(){
 let data=base;
 // Read the public content sheet, keeping the bundled content as a fallback.
 const contentUrl='https://script.google.com/macros/s/AKfycbxDpdHS7BXwIcc2pAw3suDlsSvlDcgwRqqNLDQkPmUQdBHAxzS2cdujOE3Q_mxw5KNlIQ/exec?view=content';
 if(location.protocol!=='file:'&&new URLSearchParams(location.search).get('preview')!=='1'){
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
      if(type.startsWith('place_')&&Object.hasOwn(regions,type.slice(6))){
       const region=regions[type.slice(6)];
       if((data.retiredPlaceIds||[]).includes(id))continue;
       let p=data.places.find(x=>String(x.id)===id&&x.region===region);
       if(!p&&id&&r.title_th){p={id,region,featured:false,kind:'landmark'};data.places.push(p);}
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
 const file={home:'index.html',services:'services.html',fleet:'fleet.html',promotions:'promotions.html',destinations:'destinations.html',bangkok:'bangkok.html',chonburi:'chonburi.html',rayong:'rayong.html',ayutthaya:'ayutthaya.html',booking:'booking.html',contact:'contact.html'};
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
 const card=(item,extra)=>{const n=el('article','card');if(item.image){if(item.sprite){const v=el('div','place-sprite');v.setAttribute('role','img');v.setAttribute('aria-label',item.title||item.name||'');v.style.backgroundImage='url('+JSON.stringify(item.image)+')';v.style.backgroundSize=(item.sprite.cols*100)+'% '+(item.sprite.rows*100)+'%';v.style.backgroundPosition=(100*item.sprite.x/(item.sprite.cols-1))+'% '+(100*item.sprite.y/(item.sprite.rows-1))+'%';n.append(v);}else n.append(img(item.image,item.title||item.name||''));}const c=el('div','copy');c.append(el('h3','',item.title||item.name||''));if(item.description)c.append(el('p','',item.description));if(item.period)c.append(el('p','muted',item.period));if(extra)c.append(extra);if(item.source){const credit=el('small','credit');credit.append(document.createTextNode(tr('ภาพ')+' '+(item.author||'')+' · '),link(item.license||'แหล่งภาพ',item.source));if(item.licenseUrl){credit.append(document.createTextNode(' · '),link('เงื่อนไขการใช้ภาพ',item.licenseUrl));}c.append(credit);}n.append(c);return n;};
 const heading=()=>{const n=section('page-heading');n.append(el('p','kicker',page.kicker),el('h1','',page.title));if(page.subtitle)n.append(el('p','lead',page.subtitle));if(page.image)n.append(img(page.image,page.title,'page-banner'));main.append(n);};
 const categoryLabels={
  all:{th:'ทุกประเภท',en:'All categories',zh:'全部类别'},
  temple:{th:'วัดท่องเที่ยว',en:'Temples',zh:'旅游寺庙'},
  landmark:{th:'แลนด์มาร์ก',en:'Landmarks',zh:'地标'},
  restaurant:{th:'ร้านอาหาร',en:'Restaurants',zh:'餐厅'},
  cafe:{th:'คาเฟ่',en:'Cafés',zh:'咖啡馆'}
 };
 const categoryArt=kind=>{
  const shapes={
   temple:'<path d="M85 135h190v-13H85zM105 120l75-46 75 46zM123 103l57-41 57 41zM151 82l29-48 29 48zM174 37l6-20 6 20z"/><path d="M119 135v26h122v-26M157 161v-22h46v22"/>',
   landmark:'<path d="M180 32c-31 0-53 23-53 51 0 37 53 79 53 79s53-42 53-79c0-28-22-51-53-51z"/><circle cx="180" cy="82" r="17" fill="#263a42"/>',
   restaurant:'<path d="M132 43v40c0 12 8 18 16 20v57h13v-57c9-3 15-9 15-20V43h-8v33h-7V43h-9v33h-8V43zM209 43c-17 20-21 47-21 67h18v50h14V43z"/>',
   cafe:'<path d="M111 76h111v40c0 26-20 42-55 42s-56-16-56-42zM222 84h15c26 0 26 33 0 33h-15v-11h14c12 0 12-12 0-12h-14zM98 164h143v7H98z"/><path d="M141 63c-13-11 13-17 0-30M172 63c-13-11 13-17 0-30M203 63c-13-11 13-17 0-30" fill="none" stroke="#e6ba73" stroke-width="5" stroke-linecap="round"/>'
  };
  const svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 200"><defs><linearGradient id="g" x2="1" y2="1"><stop stop-color="#18252c"/><stop offset="1" stop-color="#42616b"/></linearGradient></defs><rect width="360" height="200" fill="url(#g)"/><circle cx="180" cy="100" r="84" fill="none" stroke="#c9a76a" stroke-opacity=".35"/><circle cx="180" cy="100" r="96" fill="none" stroke="#c9a76a" stroke-opacity=".17"/><g fill="#dfbc80" stroke="#dfbc80" stroke-linejoin="round" stroke-width="2">'+(shapes[kind]||shapes.landmark)+'</g></svg>';
  return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
 };
 const placeCard=p=>{
  const a=link('ดูแผนที่ ↗','https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(p.name+' '+p.region));a.target='_blank';a.rel='noopener';
  const box=card(p,a);
  if(categoryLabels[p.kind])box.querySelector('.copy').prepend(el('small','credit',categoryLabels[p.kind][lang]));
  if(!p.image){
   const illustration=img(categoryArt(p.kind),categoryLabels[p.kind]?.[lang]||'');
   illustration.style.cssText='width:100%;aspect-ratio:1.8;object-fit:cover;display:block';
   box.prepend(illustration);
   box.querySelector('.copy').append(el('small','credit',({th:'ภาพประกอบประเภทสถานที่',en:'Category illustration',zh:'类别示意图'})[lang]));
  }
  if(p.infoUrl){const info=link('ข้อมูลสถานที่ ↗',p.infoUrl,'place-info');info.target='_blank';info.rel='noopener';box.querySelector('.copy').append(info);}
  return box;
 };
 if(current==='home'){
  const hero=section('hero'),copy=el('div');copy.append(el('span','tag',page.kicker));const h=el('h1','',page.title);h.append(el('br'),el('span','',page.accent||''));copy.append(h,el('p','lead',page.subtitle),actions(button('ขอจองรถ →',file.booking),button('ดูรถของเรา',file.fleet,true)));hero.append(copy);if(page.image){const f=el('figure','hero-photo');const photo=img(page.image,page.caption||page.title);photo.loading='eager';f.append(photo);if(page.caption)f.append(el('figcaption','',page.caption));hero.append(f);}main.append(hero);
  const featured=data.places.filter(p=>p.featured);if(featured.length){const s=section('section home-destinations');s.append(el('p','kicker','TRAVEL HIGHLIGHTS'),el('h2','','จุดหมายปลายทางแนะนำ'),grid(featured.map(p=>card(p,link('สำรวจสถานที่ →',file[Object.keys(regions).find(k=>regions[k]===p.region)]||file.destinations)))));main.append(s);}
  const q=section('section quick');q.append(el('p','kicker','EXPLORE'),el('h2','','สำรวจบริการ'),grid(['destinations','promotions','contact'].map(id=>card({title:data.nav.find(n=>n.id===id)?.label||id},link('ดูรายละเอียด →',file[id])))));main.append(q);
 }else{
  heading();const s=section();main.append(s);
  if(current==='services'||current==='fleet'){s.append(grid(data[current].map(x=>card(x)),'grid two'),actions(button('ขอจองรถ →',file.booking)));}
  if(current==='destinations'){s.append(grid(Object.entries(regions).map(([key,r])=>{const p=data.places.find(x=>x.region===r&&x.image);return card({title:r,image:p?.image,sprite:p?.sprite,source:p?.source,author:p?.author,license:p?.license,licenseUrl:p?.licenseUrl},button('ดูสถานที่ →',file[key]));}),'grid two'));}
  if(Object.hasOwn(regions,current)){
   const region=regions[current],places=data.places.filter(p=>p.region===region);
   const search=el('input','place-search');search.type='search';search.placeholder=tr('ค้นหาสถานที่');search.setAttribute('aria-label',tr('ค้นหาสถานที่'));
   const category=el('select','language-select');
    category.setAttribute('aria-label',({th:'ประเภทสถานที่',en:'Place category',zh:'地点类别'})[lang]);
    for(const [key,labels] of Object.entries(categoryLabels)){const o=el('option','',labels[lang]);o.value=key;category.append(o);}
    const results=el('div'),pager=el('div','actions place-pager');let index=0;
   const draw=()=>{
    const q=search.value.trim().toLocaleLowerCase(),filtered=places.filter(p=>(category.value==='all'||(p.kind||'landmark')===category.value)&&(p.name+' '+(p.description||'')).toLocaleLowerCase().includes(q));
    const pages=Math.max(1,Math.ceil(filtered.length/24));index=Math.min(index,pages-1);
    results.replaceChildren(grid(filtered.slice(index*24,(index+1)*24).map(placeCard)));
    if(!filtered.length)results.append(el('p','muted','ไม่พบสถานที่'));
    pager.replaceChildren();
    for(const [label,delta] of [['←',-1],['→',1]]){
     const b=el('button','button outline',label);b.type='button';b.disabled=index+delta<0||index+delta>=pages;b.onclick=()=>{index+=delta;draw();search.scrollIntoView({block:'start'});};pager.append(b);
     if(delta===-1)pager.append(el('span','muted',String(index+1)+' / '+String(pages)));
    }
   };
   search.oninput=()=>{index=0;draw();};
    category.onchange=()=>{index=0;draw();};
   s.append(link('← กลับหน้าแนะนำแหล่งท่องเที่ยว',file.destinations),search,category,results,pager,actions(button('ขอจองรถ →',file.booking)));draw();
  }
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
