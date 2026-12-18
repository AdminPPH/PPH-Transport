window.PPHStore = {
  open(){return new Promise((resolve,reject)=>{const r=indexedDB.open('pph-site-drafts',1);r.onupgradeneeded=()=>r.result.createObjectStore('drafts');r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);});},
  async read(){const db=await this.open();return new Promise((resolve,reject)=>{const t=db.transaction('drafts','readonly'),r=t.objectStore('drafts').get('current');r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);t.oncomplete=()=>db.close();});},
  async write(value){const db=await this.open();return new Promise((resolve,reject)=>{const t=db.transaction('drafts','readwrite');t.objectStore('drafts').put(value,'current');t.oncomplete=()=>{db.close();resolve();};t.onerror=()=>reject(t.error);});}
};
