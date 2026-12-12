
/* ============================================================
   CONFIGURACIÓN — pegá acá los datos de tu proyecto de Supabase
   (Supabase → Project Settings → API). Si quedan vacíos, la app
   funciona en "modo prueba" y guarda solo en este dispositivo.
   ============================================================ */
const SUPABASE_URL = 'https://spsfrepcsnxjqmwlckkq.supabase.co';
const SUPABASE_KEY = 'sb_publishable_sCek0Zow3BXW7p5x8wLnRw_lvT1owlT';
/* ============================================================ */

const DEMO = {"personal":[],"asistencia":[]};
const DEMO_LLUVIAS = [];
const AVAROGA_LOGO = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGQAAABmCAYAAAA9KjRfAAAFnElEQVR42u2dbWhVdRzHP3du7tHMzNaDWdKDrFoPLLGMDGpFRb6wUSKNHim0XrSwF/miEAqyqAR7sSBakctIo0SysMhYy7AUK2sRYk840iJLcWZO5+nF+V+ca273nt939x7G7wMHNrj33HO/3/O75/z/53x/B0YH5wIzcVLDcmCdy5AOLgAOAxFwhctRfFYGMyLgPZejuFwK9PUz5AjQ4LIUjzX9zMgu77osxWFGqIiBhvQBl7g8hWfdIGZkl5UuT2GZNYQZUTjrutBlKhwdwxgSAW+4TIXhhhzMiIBDwDSXa2TJABtzNCQCXnPJRpbZeZgRAb3AOS7byFACbMnTkAh42aUbGW5LYEYEHATOdvm0lALfJTQkAlpdQi3NBjMi4ABwpsuoYSywzWhIBCxzKQs77hhu2Q+c5nLaqQB2iEx53uXU0CIyZB9Q63LaqQZ2iUxZ4nJqeExkyF7gZJfTznhgt8iUJ11ODYtFhvwFTHA57ZwUfnIUpjzhcmpYIjLkz/Az6BipBXpEpixyOTUsFRnyOzDO5bRzBvGEocKUR11ODa0iQ34DqlxOO1OJL9EqTHnY5dTwqsiQHUCly2nnfI5GEazLgy6nhhUiQ34Byl1OOxdxbCTBstzvcmp4R2TIduJLxo6RBgaPJiRZ7nY5NbwvMuQHoMzltDNTZEgE3OFyalgvMqSL+OY8x8i1wiq53eXUsEFkyNfAGJfTzs3CKpnjctrJAJtFhmwmjkE4RuYIq+QWl9NOCfCtyJCNXiUa5gmr5EaX005pGHUrDOkMxybHyD0iQ44A17mcdsYCP4lM+cSrRMMCYZXMcjntKAM/H7qcGlqEVeLNNgUoAz9rXU4NqsBPHzDd5bSjDPysdjk1LBZWyWUup52JwB6RKatcTg2qwM9hoN7ltKMM/LzpcmpQBX4OAXUup53J6AI/r7ucGlSBn17gPJfTzlTibnMKU15xOTW0iQw5GAx2jEwLB2aFKS+5nBpUgZ8DwBSX0049uljciy6nBlXgZz9wustp53J0sbgXXE4Na0WG9OBtBCVchS4W94zLaScDfIyujeCkJBvh+Ydj6QbuEqynPEyprHdJ7VXymahK/ibugOcVYmQXmtBnRRgsdrikNkqATaIq2U2ebQS9Qv5Pth/jXMG6Kom7aXe6rDbGAN+IquQP8mgj6BVy/CrZCzQJ1lUdDvCfu6w2ytAFfnYGY6S0h/KzLO0pEbuG+NGtw/U0UQV+IuIbvmXMwD75lqZ8RQZ4NofXKQM/3YjaCGaAjwQb1EG6EkjzcnzdfGGVPKTY8EZGZ5J1dY47SCW6wM+vGNsIlgBfCDZkE+nKepeFQdtZOb6+RVglD1g2vEm0EU0pq46F5Pes3JpwpqTQ4keGaCM41DiklPhB8ZOMX76r3x5WbMqJn4lIOMGoIn6WSNcw7+sNVdUo2IYJwM/E3Yby4l7RHnFnSqqiOnynurCz7QGey+N0dHyYUlFoso08G6RVEPexHa1dPrOGrAljjVxZLDyWNOezwY+IPnR+SkfhGeJp9k7gmnCMyAVl4Of7XKeuTgij6tQMhEaI7cDWBO97WlglcwtZlgtTbEYt8cWj7oTv3SfSaOtww4FT0Dx0K68p5yKwKEyJ7CRZlGCpsEpuLcQHPZ5iM0rDz9WVxNn1JJN+k4F/RFptOd6MwRQ0qaI9JLi4X0CuD+Mrwhjrg4RzbK3CKpk92AeoshJpf9bsU8DF/f5fQLJnhygDP18O3Cnq0OQkeoBTU25I+4ADaSbs7Q0J1tUmrJKb+q/4bdFKl6XcjHFB/IFUAW8BJ+a5PmXgZ0N2pdPR3NP6bx6zp8U4kNeEs6urw7Eju0wM0yLNCU/VVwirpDF78UkxadYG3JdCM8rCWVFF+HtM+JnKcPRKZh9xf97lCcYm9cBXaG4Y+fQ/luLF9/ksjKYAAAAASUVORK5CYII=";
const NUBE = !!(SUPABASE_URL && SUPABASE_KEY && window.supabase);
const EN_MARCO = (()=>{try{return window.self!==window.top}catch(e){return true}})();
async function BAJAR(nombre,blob){
  if(EN_MARCO&&window.claude&&window.claude.use){const d=await window.claude.use('downloads');
    if(!d){toast('La descarga no está disponible en esta vista');return false}
    try{await d.save({filename:nombre,data:blob});toast('Archivo descargado');return true}catch(e){if(e&&e.code!=='declined')toast('No se pudo descargar');return false}}
  const u=URL.createObjectURL(blob);const a=document.createElement('a');a.href=u;a.download=nombre;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),60000);toast('Archivo descargado');return true}
window.BAJAR=BAJAR;
/* lee cantidades escritas como 14,5 · 14.5 · 1.234,5 · 1,234.5 */
function numES(v){if(v==null)return null;if(typeof v==='number')return isFinite(v)?v:null;let t=String(v).trim().replace(/\s|Gs\.?/gi,'');if(!t)return null;
  const c=t.lastIndexOf(','),d=t.lastIndexOf('.');
  if(c>=0&&d>=0){if(c>d)t=t.replace(/\./g,'').replace(',','.');else t=t.replace(/,/g,'')}
  else if(c>=0){t=(t.match(/,/g).length>1)?t.replace(/,/g,''):t.replace(',','.')}
  else if(d>=0&&(t.match(/\./g).length>1||/^\d{1,3}(\.\d{3})+$/.test(t)&&t.length>5))t=t.replace(/\./g,'');
  const n=Number(t);return isFinite(n)?n:null}
window.numES=numES;
/* caracteres que la letra del PDF no tiene */
const pdfTxt=x=>typeof x==='string'?x.replace(/[\u2033\u201C\u201D\u201E\u02DD]/g,'"').replace(/[\u2032\u2018\u2019\u201A]/g,"'").replace(/[\u2013\u2014\u2212]/g,'-').replace(/\u2026/g,'...').replace(/\u00A0/g,' ').replace(/[\u2264]/g,'<=').replace(/[\u2265]/g,'>=').replace(/[^\x00-\xFF]/g,''):x;
const pdfCel=c=>c&&typeof c==='object'&&!Array.isArray(c)?{...c,content:pdfTxt(c.content)}:pdfTxt(c);
const pdfFil=rows=>Array.isArray(rows)?rows.map(r=>Array.isArray(r)?r.map(pdfCel):r):rows;
window.pdfTxt=pdfTxt;
const BAJAR_XLSX=(wb,n)=>BAJAR(n,new Blob([XLSX.write(wb,{bookType:'xlsx',type:'array'})],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'}));window.BAJAR_XLSX=BAJAR_XLSX;

/* ---------- utilidades ---------- */
const DIAS=['Domingo','Lunes','Martes','Miércoles','Jueves','Viernes','Sábado'];
const DC=['Dom','Lun','Mar','Mié','Jue','Vie','Sáb'];
const pad=n=>String(n).padStart(2,'0');
const iso=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const parse=s=>{const[a,b,c]=s.split('-').map(Number);return new Date(a,b-1,c)};
const addD=(s,n)=>{const d=parse(s);d.setDate(d.getDate()+n);return iso(d)};
const dm=s=>{const d=parse(s);return `${pad(d.getDate())}/${pad(d.getMonth()+1)}`};
const gs=n=>String(Math.round(n||0)).replace(/\B(?=(\d{3})+(?!\d))/g,'.');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const t5=v=>v?String(v).slice(0,5):'';
const mins=t=>{if(!t)return null;const[h,m]=t.split(':').map(Number);return h*60+m};
const tramo=(a,b)=>{const x=mins(a),y=mins(b);return(x!=null&&y!=null&&y>x)?(y-x)/60:0};
const horasDe=r=>r?Math.round((tramo(r.ent_am,r.sal_am)+tramo(r.ent_pm,r.sal_pm))*100)/100:0;
const uid=()=>(crypto.randomUUID?crypto.randomUUID():Date.now().toString(36)+Math.random().toString(36).slice(2));
const fmtH=h=>h?(Number.isInteger(h)?String(h):h.toFixed(2).replace(/0$/,'')):'';
window.toast=toast;
function toast(m){const t=document.getElementById('toast');t.textContent=m;t.classList.add('show');clearTimeout(toast.k);toast.k=setTimeout(()=>t.classList.remove('show'),1400)}

const AJ_DEF={empresa:'Avaroga Arquitectura S.A',obra:'Locales comerciales · Vanguard S.A',
  am_ent:'07:00',am_sal:'12:00',pm_ent:'13:00',pm_sal:'17:00',horasJornada:9,inicioSemana:6,horasLluvia:8};
/* ---------- empresa ejecutora / membrete: cada obra puede tener la suya ---------- */
const EMP_DEF={id:'avaroga',nombre:'Avaroga Arquitectura S.A',ruc:'80130705-8',prof:'Arq. Hugo Gaona',tel:'+595 987 179275',
  dir:'Juan L. Mallorquín Nro. 1220 c/ Cerro Corá – 3er Piso',email:'avarogaarq@gmail.com',ciudad:'Encarnación, Paraguay',logo:null};
function empresas(){const L=(typeof S!=='undefined'&&S.aj&&Array.isArray(S.aj.empresas)&&S.aj.empresas.length)?S.aj.empresas:[{...EMP_DEF,nombre:(typeof S!=='undefined'&&S.aj&&S.aj.empresa)||EMP_DEF.nombre}];return L}
function MEMB(o){if(window.MEMB_OVR)return window.MEMB_OVR;if(o===undefined&&typeof obraAct==='function')o=obraAct();const e=(o&&o.empresa&&o.empresa.nombre)?o.empresa:empresas()[0];
  return{...EMP_DEF,...e,logo:e.logo||(e.id==='avaroga'&&typeof AVAROGA_LOGO!=='undefined'?AVAROGA_LOGO:null)}}
window.MEMB=MEMB;window.EMPRESAS=empresas;window.EMP_DEF=EMP_DEF;
/* dibuja el membrete arriba de cada hoja: logo (respeta proporción), nombre y contacto */
/* marca ARKURI en los PDF: grafito, arena y bronce (paleta Kuri'y) */
const ARK_PDF={graf:[36,36,36],papel:[246,244,240],arena:[230,221,208],arenaS:[241,236,228],bronce:[155,123,92],verde:[47,74,60],linea:[196,184,168]};
const pdfArk=m=>!!(m&&/arkuri/i.test(m.nombre||''));
function membretePdf(doc,m,ML,MR,W,y0){y0=y0||10;let tieneLogo=false;const ark=pdfArk(m);
  if(m.logo){try{const pr=doc.getImageProperties(m.logo);const r=pr.width/pr.height||1;let h=13,w=h*r;if(w>48){w=48;h=w/r}
    doc.addImage(m.logo,/image\/jpe?g/.test(m.logo)?'JPEG':'PNG',ML,y0,w,h,'membrete-logo','FAST');tieneLogo=true}catch(e){}}
  doc.setTextColor(...(ark?ARK_PDF.graf:[0,0,0]));
  if(ark&&tieneLogo){if(m.ruc){doc.setFont('helvetica','normal');doc.setFontSize(7);doc.text('RUC '+m.ruc,ML,y0+17.5)}}
  else{doc.setFont('helvetica','bold');doc.setFontSize(tieneLogo?9.5:13);doc.text(m.nombre||'',ML,tieneLogo?y0+17:y0+9);
  if(m.ruc){doc.setFont('helvetica','normal');doc.setFontSize(7);doc.text('RUC '+m.ruc,ML,tieneLogo?y0+20.3:y0+14)}}
  doc.setFont('helvetica','normal');doc.setFontSize(7.5);const x=W-MR;
  [m.tel?'Tel: '+m.tel:'',m.dir,m.email,m.ciudad].filter(Boolean).forEach((t,i)=>doc.text(String(t),x,y0+2+i*3.5,{align:'right'}));
  if(ark){doc.setDrawColor(...ARK_PDF.bronce);doc.setLineWidth(0.8);doc.line(ML,y0+22,W-MR,y0+22);doc.setDrawColor(0);doc.setTextColor(0)}
  else{doc.setLineWidth(0.3);doc.line(ML,y0+22,W-MR,y0+22)}}
window.membretePdf=membretePdf;

/* ---------- almacenamiento: local (prueba) o Supabase (nube) ---------- */
function backendLocal(){
  const K='asistencia_obra_v1'; let d=null;
  try{d=JSON.parse(localStorage.getItem(K)||'null')}catch(e){}
  if(!d){
    const personal=DEMO.personal.map(p=>({...p,id:uid()}));
    const byName=Object.fromEntries(personal.map(p=>[p.nombre,p.id]));
    const asistencia=DEMO.asistencia.map(a=>{const r={id:uid(),personal_id:byName[a.nombre],fecha:a.fecha,
      ent_am:a.ent_am,sal_am:a.sal_am,ent_pm:a.ent_pm,sal_pm:a.sal_pm,obs:''};r.horas=horasDe(r);return r});
    d={personal,asistencia,descuentos:[],ajustes:null};
  }
  if(!d.obras){const id=uid();d.obras=[{id,nombre:'Locales comerciales',cliente:'Vanguard S.A',ubicacion:'Cambyretá, Itapúa',inicio:'2026-09-02',activa:true,tipo:'Comercial',estado:'activo'}];
    d.personal.forEach(p=>{p.obra_id=p.obra_id||id});d.asistencia.forEach(a=>{a.obra_id=a.obra_id||id});d.descuentos.forEach(x=>{x.obra_id=x.obra_id||id})}
  if(!d.lluvias){const o=d.obras.find(x=>/locales comerciales/i.test(x.nombre))||d.obras[0];d.lluvias=[];
    if(o){if(!o.ubicacion)o.ubicacion='Cambyretá, Itapúa';if(!o.inicio)o.inicio='2026-09-02';d.lluvias=DEMO_LLUVIAS.map(r=>({id:uid(),obra_id:o.id,...r}))}}
  const save=()=>{try{localStorage.setItem(K,JSON.stringify(d))}catch(e){}};
  save();
  return{
    async obras(){return d.obras.slice()},
    async saveObra(o){if(o.id){const i=d.obras.findIndex(x=>x.id===o.id);d.obras[i]={...d.obras[i],...o}}else{o.id=uid();d.obras.push(o)}save();return o},
    async personal(){return d.personal.slice()},
    async savePersonal(p){if(p.id){const i=d.personal.findIndex(x=>x.id===p.id);d.personal[i]={...d.personal[i],...p}}else{p.id=uid();d.personal.push(p)}save();return p},
    async asistencias(a,b){return d.asistencia.filter(r=>r.fecha>=a&&r.fecha<=b)},
    async ultimaFecha(){return d.asistencia.reduce((m,r)=>r.fecha>m?r.fecha:m,'')},
    async upsertAsis(r){const i=d.asistencia.findIndex(x=>x.personal_id===r.personal_id&&x.fecha===r.fecha);
      if(i>=0)d.asistencia[i]={...d.asistencia[i],...r};else d.asistencia.push({id:uid(),...r});save()},
    async borrarAsis(pid,f){d.asistencia=d.asistencia.filter(x=>!(x.personal_id===pid&&x.fecha===f));save()},
    async descuentos(a,b){return d.descuentos.filter(r=>r.fecha>=a&&r.fecha<=b)},
    async addDesc(r){d.descuentos.push({id:uid(),...r});save()},
    async delDesc(id){d.descuentos=d.descuentos.filter(x=>x.id!==id);save()},
    async updDesc(id,r){const i=d.descuentos.findIndex(x=>x.id===id);if(i>=0)d.descuentos[i]={...d.descuentos[i],...r};save()},
    async ajustes(){return d.ajustes},
    async saveAjustes(v){d.ajustes=v;save()},
    async lluvias(oid){return d.lluvias.filter(r=>r.obra_id===oid)},
    async saveLluvia(r){const i=d.lluvias.findIndex(x=>x.obra_id===r.obra_id&&x.fecha===r.fecha);
      if(i>=0)d.lluvias[i]={...d.lluvias[i],...r};else d.lluvias.push({id:uid(),...r});save()},
    async delLluvia(oid,f){d.lluvias=d.lluvias.filter(x=>!(x.obra_id===oid&&x.fecha===f));save()},
    async contratistas(oid){if(!d.contratistas){const o=d.obras.find(x=>/locales comerciales/i.test(x.nombre))||d.obras[0];
        d.contratistas=SEMILLA_CONTRATISTAS.map(c=>({...JSON.parse(JSON.stringify(c)),id:uid(),obra_id:o?o.id:null}));save()}
      return d.contratistas.filter(c=>c.obra_id===oid).map(c=>JSON.parse(JSON.stringify(c)))},
    async delContratista(id){d.contratistas=d.contratistas.filter(x=>x.id!==id);save()},
    async proyectos(){if(!d.proyectos){d.proyectos=JSON.parse(JSON.stringify(SEMILLA_PRY));save()}return JSON.parse(JSON.stringify(d.proyectos))},
    async saveProyecto(p){d.proyectos=d.proyectos||[];const i=d.proyectos.findIndex(x=>x.id===p.id);if(i>=0)d.proyectos[i]=p;else d.proyectos.unshift(p);save()},
    async delProyecto(id){d.proyectos=(d.proyectos||[]).filter(x=>x.id!==id);save()},
    async saveArchPry(a){try{localStorage.setItem('pry_arch_'+a.id,a.data)}catch(e){throw new Error('En la prueba no entra un archivo tan grande')}},
    async archPry(id){try{return localStorage.getItem('pry_arch_'+id)}catch(e){return null}},
    async delArchPry(id){try{localStorage.removeItem('pry_arch_'+id)}catch(e){}},
    async gastos(oid){return JSON.parse(JSON.stringify((d.gastos||[]).filter(g=>g.obra_id===oid)))},
    async saveGasto(g){d.gastos=d.gastos||[];const v=JSON.parse(JSON.stringify(g));if(!v.id){v.id='g'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);v.creado=new Date().toISOString()}const i=d.gastos.findIndex(x=>x.id===v.id);if(i>=0)d.gastos[i]={...d.gastos[i],...v};else d.gastos.push(v);save();return JSON.parse(JSON.stringify(d.gastos.find(x=>x.id===v.id)))},
    async delGasto(id){d.gastos=(d.gastos||[]).filter(x=>x.id!==id);save()},
    async desembolsos(oid){return JSON.parse(JSON.stringify((d.desem||[]).filter(g=>g.obra_id===oid)))},
    async saveDesembolso(g){d.desem=d.desem||[];const v=JSON.parse(JSON.stringify(g));if(!v.id){v.id='d'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);v.creado=new Date().toISOString()}const i=d.desem.findIndex(x=>x.id===v.id);if(i>=0)d.desem[i]={...d.desem[i],...v};else d.desem.push(v);save();return JSON.parse(JSON.stringify(d.desem.find(x=>x.id===v.id)))},
    async delDesembolso(id){d.desem=(d.desem||[]).filter(x=>x.id!==id);save()},
    async docSubir(path,file){const u=await new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(r.result);r.onerror=()=>no(new Error('No se pudo leer el archivo'));r.readAsDataURL(file)});try{localStorage.setItem('pry_doc_'+path,u)}catch(e){throw new Error('En la prueba no entra un archivo tan grande (en la app real sí)')}},
    async docUrl(path){try{return localStorage.getItem('pry_doc_'+path)}catch(e){return null}},
    async docBorrar(path){try{localStorage.removeItem('pry_doc_'+path)}catch(e){}},
    async saveContratista(c){const v=JSON.parse(JSON.stringify(c));const i=d.contratistas.findIndex(x=>x.id===c.id);if(i>=0)d.contratistas[i]=v;else d.contratistas.push(v);save()},
    async presupuesto(oid){if(!d.presupuestos){const o=d.obras.find(x=>/locales comerciales/i.test(x.nombre))||d.obras[0];d.presupuestos=[];
        if(SEMILLA_PRES&&o)d.presupuestos.push({...JSON.parse(JSON.stringify(SEMILLA_PRES)),obra_id:o.id});save()}
      const p=d.presupuestos.find(x=>x.obra_id===oid);return p?JSON.parse(JSON.stringify(p)):null},
    async savePresupuesto(p){const v=JSON.parse(JSON.stringify(p));const i=d.presupuestos.findIndex(x=>x.obra_id===p.obra_id);if(i>=0)d.presupuestos[i]=v;else d.presupuestos.push(v);save()},
    async pedidos(oid){if(!d.pedidos){const o=d.obras.find(x=>/locales comerciales/i.test(x.nombre))||d.obras[0];
        d.pedidos=o?SEMILLA_PEDIDOS.map(p=>({...JSON.parse(JSON.stringify(p)),id:uid(),obra_id:o.id})):[];save()}
      return d.pedidos.filter(p=>p.obra_id===oid).map(p=>JSON.parse(JSON.stringify(p)))},
    async savePedido(p){const v=JSON.parse(JSON.stringify(p));const i=d.pedidos.findIndex(x=>x.id===p.id);if(i>=0)d.pedidos[i]=v;else d.pedidos.push(v);save()},
    async delPedido(id){d.pedidos=d.pedidos.filter(x=>x.id!==id);save()},
    async proveedores(oid){d.proveedores=d.proveedores||[];const leg=d.proveedores.filter(x=>!x.obra_id);if(leg.length){d.proveedores=d.proveedores.filter(x=>x.obra_id);d.obras.forEach(o=>leg.forEach(v=>d.proveedores.push({...JSON.parse(JSON.stringify(v)),id:uid(),obra_id:o.id})));save()}return JSON.parse(JSON.stringify(d.proveedores.filter(x=>x.obra_id===oid)))},
    async saveProveedor(v){const x=JSON.parse(JSON.stringify(v));const i=d.proveedores.findIndex(y=>y.id===v.id);if(i>=0)d.proveedores[i]=x;else d.proveedores.push(x);save()},
    async delProveedor(id){d.proveedores=d.proveedores.filter(x=>x.id!==id);save()},
    async perfiles(){return JSON.parse(JSON.stringify(d.perfiles||[]))},
    async tareas(oid){return JSON.parse(JSON.stringify((d.tareas||[]).filter(t=>t.obra_id===oid)))},
    async lps(oid){return JSON.parse(JSON.stringify((d.lps||{})[oid]||null))},
    async saveLps(oid,doc){d.lps=d.lps||{};d.lps[oid]=JSON.parse(JSON.stringify(doc));save()},
    async obraCfg(oid){return ((d.obraCfg||{})[oid])||null},
    async saveObraCfg(oid,margen){d.obraCfg=d.obraCfg||{};d.obraCfg[oid]={obra_id:oid,margen};save()},
    async rutina(sem){return JSON.parse(JSON.stringify((d.rutina||[]).filter(x=>x.semana===sem)))},
    async marcarRutina(oid,sem,tipo,on){d.rutina=(d.rutina||[]).filter(x=>!(x.obra_id===oid&&x.semana===sem&&x.tipo===tipo));if(on)d.rutina.push({obra_id:oid,semana:sem,tipo});save()},
    async otPersonas(oid){if(!d.otPersonas){const o=d.obras.find(x=>/locales comerciales/i.test(x.nombre))||d.obras[0];d.otPersonas=o?SEMILLA_OTP.map(p=>({...p,id:uid(),obra_id:o.id})):[];save()}
      const leg=d.otPersonas.filter(x=>!x.obra_id);if(leg.length){d.otPersonas=d.otPersonas.filter(x=>x.obra_id);d.obras.forEach(o=>leg.forEach(p=>d.otPersonas.push({...p,id:uid(),obra_id:o.id})));save()}
      return JSON.parse(JSON.stringify(d.otPersonas.filter(x=>x.obra_id===oid)))},
    async saveOtPersona(p){const v=JSON.parse(JSON.stringify(p));const i=d.otPersonas.findIndex(x=>x.id===p.id);if(i>=0)d.otPersonas[i]=v;else d.otPersonas.push(v);save()},
    async delOtPersona(id){d.otPersonas=d.otPersonas.filter(x=>x.id!==id);save()},
    async ots(oid){return JSON.parse(JSON.stringify((d.ots||[]).filter(x=>x.obra_id===oid)))},
    async saveOt(o){d.ots=d.ots||[];const v=JSON.parse(JSON.stringify(o));const i=d.ots.findIndex(x=>x.id===o.id);if(i>=0)d.ots[i]=v;else d.ots.push(v);save()},
    async delOt(id){d.ots=(d.ots||[]).filter(x=>x.id!==id);save()},
    async comps(oid){d.composiciones=d.composiciones||[];if(!d.composiciones.some(x=>x.obra_id===oid)){const leg=d.composiciones.filter(x=>!x.obra_id);const tpl=leg.length?leg:SEMILLA_COMP;tpl.forEach(c=>d.composiciones.push({...JSON.parse(JSON.stringify(c)),obra_id:oid}));d.composiciones=d.composiciones.filter(x=>x.obra_id);save()}return JSON.parse(JSON.stringify(d.composiciones.filter(x=>x.obra_id===oid)))},
    async saveComp(c){const v=JSON.parse(JSON.stringify(c));const i=d.composiciones.findIndex(x=>x.id===c.id&&x.obra_id===c.obra_id);if(i>=0)d.composiciones[i]=v;else d.composiciones.push(v);save()},
    async delComp(oid,id){d.composiciones=d.composiciones.filter(x=>!(x.id===id&&x.obra_id===oid));save()},
    async computo(oid){return JSON.parse(JSON.stringify((d.computos||{})[oid]||{}))},
    async saveComputo(oid,v){d.computos=d.computos||{};d.computos[oid]=JSON.parse(JSON.stringify(v));save()},
    async saveTarea(t){d.tareas=d.tareas||[];const v=JSON.parse(JSON.stringify(t));const i=d.tareas.findIndex(x=>x.id===t.id);if(i>=0)d.tareas[i]=v;else d.tareas.push(v);save()},
    async delTarea(id){d.tareas=(d.tareas||[]).filter(x=>x.id!==id);save()},
    async aprob(oid){return JSON.parse(JSON.stringify((d.aprob||[]).filter(x=>x.obra_id===oid)))},
    async aprobTodas(){return JSON.parse(JSON.stringify(d.aprob||[]))},
    async pedirAprob(r){d.aprob=d.aprob||[];const i=d.aprob.findIndex(x=>x.obra_id===r.obra_id&&x.tipo===r.tipo&&x.ref===r.ref);const v={...r,id:i>=0?d.aprob[i].id:uid()};if(i>=0)d.aprob[i]=v;else d.aprob.push(v);save();return JSON.parse(JSON.stringify(v))},
    async resolverAprob(id,estado,com){const x=(d.aprob||[]).find(a=>a.id===id);if(!x)throw new Error('No existe la solicitud');Object.assign(x,{estado,comentario:(com||'').trim()||null,resuelto:new Date().toISOString(),resuelto_por:(window.CLI&&window.CLI.nombre)||S.email||'Cliente'});save();return JSON.parse(JSON.stringify(x))},
    async quitarAprob(oid,t,r){d.aprob=(d.aprob||[]).filter(x=>!(x.obra_id===oid&&x.tipo===t&&x.ref===r));save()},
    async asignarUsuario(v){d.perfiles=d.perfiles||[];const i=d.perfiles.findIndex(x=>x.email===v.email.toLowerCase());const row={user_id:i>=0?d.perfiles[i].user_id:uid(),email:v.email.toLowerCase(),nombre:v.nombre,rol:v.rol,obras:v.obras,modulos:v.modulos};if(i>=0)d.perfiles[i]=row;else d.perfiles.push(row);save()},
    async quitarPerfil(id){d.perfiles=(d.perfiles||[]).filter(x=>x.user_id!==id);save()},
  };
}
function backendNube(sb){
  const ok=({data,error})=>{if(error){toast('Error: '+error.message);throw error}return data};
  const normA=r=>({...r,ent_am:t5(r.ent_am),sal_am:t5(r.sal_am),ent_pm:t5(r.ent_pm),sal_pm:t5(r.sal_pm),horas:Number(r.horas)});
  return{
    /* las fotos y membretes pesan mucho: se guardan en el dispositivo y solo se bajan cuando cambian (huella media_v) */
    async obras(){const LIG='id,nombre,cliente,activa,creado,ubicacion,inicio,tipo,estado,avance,color,modo';
      let L=await sb.from('obras').select(LIG+',media_v').order('creado');
      if(L.error)return ok(await sb.from('obras').select('*').order('creado'));
      L=L.data||[];let C={};try{C=JSON.parse(localStorage.getItem('obras_media')||'{}')}catch(e){}
      const falta=L.filter(o=>!C[o.id]||C[o.id].v!==o.media_v).map(o=>o.id);
      if(falta.length){let r=await sb.from('obras').select('id,foto,empresa').in('id',falta);if(r.error)r=await sb.from('obras').select('id,foto').in('id',falta);
        for(const m of ok(r)){const o=L.find(x=>x.id===m.id);C[m.id]={v:o&&o.media_v,foto:m.foto??null,empresa:m.empresa??null}}
        const N={};L.forEach(o=>{if(C[o.id])N[o.id]=C[o.id]});try{localStorage.setItem('obras_media',JSON.stringify(N))}catch(e){}}
      return L.map(o=>{const m=C[o.id]||{};const{media_v,...x}=o;return{...x,foto:m.foto??null,empresa:m.empresa??null}})},
    async saveObra(o){const row={...o};if(!row.id)delete row.id;let r=await sb.from('obras').upsert(row).select().single();
      if(r.error&&/empresa/i.test(r.error.message||'')&&'empresa' in row){delete row.empresa;r=await sb.from('obras').upsert(row).select().single();if(!r.error){toast('Falta pegar el SQL 22 en Supabase para guardar la empresa de la obra');return{...ok(r),empresa:o.empresa}}}
      return ok(r)},
    async personal(){return ok(await sb.from('personal').select('*')).map(p=>({...p,jornada:Number(p.jornada)}))},
    async savePersonal(p){const row={...p};if(!row.id)delete row.id;return ok(await sb.from('personal').upsert(row).select().single())},
    async asistencias(a,b){return ok(await sb.from('asistencia').select('*').gte('fecha',a).lte('fecha',b)).map(normA)},
    async ultimaFecha(){const r=ok(await sb.from('asistencia').select('fecha').order('fecha',{ascending:false}).limit(1));return r[0]?.fecha||''},
    async upsertAsis(r){const row={...r};delete row.id;for(const k of['ent_am','sal_am','ent_pm','sal_pm'])if(!row[k])row[k]=null;
      ok(await sb.from('asistencia').upsert(row,{onConflict:'personal_id,fecha'}))},
    async borrarAsis(pid,f){ok(await sb.from('asistencia').delete().eq('personal_id',pid).eq('fecha',f))},
    async descuentos(a,b){return ok(await sb.from('descuentos').select('*').gte('fecha',a).lte('fecha',b)).map(x=>({...x,monto:Number(x.monto)}))},
    async addDesc(r){ok(await sb.from('descuentos').insert(r))},
    async delDesc(id){ok(await sb.from('descuentos').delete().eq('id',id))},
    async updDesc(id,r){ok(await sb.from('descuentos').update(r).eq('id',id))},
    async ajustes(){let h=await sb.from('ajustes').select('ajustes_v').eq('clave','general');
      if(!h.error){const v=h.data&&h.data[0]&&h.data[0].ajustes_v;if(!v)return null;try{const c=JSON.parse(localStorage.getItem('ajustes_cache')||'null');if(c&&c.v===v)return c.valor}catch(e){}
        const r=ok(await sb.from('ajustes').select('valor').eq('clave','general'));const val=r[0]?.valor||null;try{localStorage.setItem('ajustes_cache',JSON.stringify({v,valor:val}))}catch(e){}return val}
      const r=ok(await sb.from('ajustes').select('valor').eq('clave','general'));return r[0]?.valor||null},
    async saveAjustes(v){ok(await sb.from('ajustes').upsert({clave:'general',valor:v}))},
    async lluvias(oid){return ok(await sb.from('lluvias').select('*').eq('obra_id',oid).order('fecha'))
      .map(r=>({...r,horas:Number(r.horas)||0,mm:r.mm==null?null:Number(r.mm),actividades:r.actividades||[],observaciones:r.observaciones||''}))},
    async saveLluvia(r){const row={...r};delete row.id;ok(await sb.from('lluvias').upsert(row,{onConflict:'obra_id,fecha'}))},
    async delLluvia(oid,f){ok(await sb.from('lluvias').delete().eq('obra_id',oid).eq('fecha',f))},
    async contratistas(oid){if(!oid)return[];const l=ok(await sb.from('contratistas').select('*').eq('obra_id',oid).order('creado'));
      /* avance real (borrador): solo la dirección; el cliente, el aprobador y el equipo no lo leen */
      if(!window.CLI&&!window.COL&&l.length){try{const r=ok(await sb.from('avance_real').select('contratista_id,cant,fecha').eq('obra_id',oid));const m=Object.fromEntries(r.map(x=>[x.contratista_id,x]));l.forEach(c=>{const x=m[c.id];if(x)c.real={cant:x.cant||{},fecha:x.fecha||''}})}catch(e){console.error(e)}}
      return l},
    async realHist(cid){return ok(await sb.from('avance_real_hist').select('semana,cant,guardado').eq('contratista_id',cid).order('semana',{ascending:false}).limit(30))},
    async saveReal(c){ok(await sb.from('avance_real').upsert({contratista_id:c.id,obra_id:c.obra_id,cant:(c.real&&c.real.cant)||{},fecha:(c.real&&c.real.fecha)||null,actualizado:new Date().toISOString()}))},
    async delContratista(id){ok(await sb.from('contratistas').delete().eq('id',id))},
    async proyectos(){return ok(await sb.from('proyectos').select('id,datos,actualizado').order('actualizado',{ascending:false})).map(r=>({...r.datos,id:r.id}))},
    async saveProyecto(p){const{id,...datos}=p;ok(await sb.from('proyectos').upsert({id,datos,actualizado:new Date().toISOString()}))},
    async delProyecto(id){ok(await sb.from('proyectos').delete().eq('id',id))},
    async saveArchPry(a){ok(await sb.from('proyecto_archivos').insert({id:a.id,proyecto_id:a.proyecto_id,nombre:a.nombre,tipo:a.tipo,tam:a.tam,data:a.data}))},
    async archPry(id){const r=ok(await sb.from('proyecto_archivos').select('data').eq('id',id));return r[0]?r[0].data:null},
    async delArchPry(id){ok(await sb.from('proyecto_archivos').delete().eq('id',id))},
    async gastos(oid){if(!oid)return[];return ok(await sb.from('gastos').select('*').eq('obra_id',oid).order('fecha',{ascending:false}))},
    async saveGasto(g){const v={...g};if(!v.id)delete v.id;else delete v.creado;if(!v.id)v.autor=S.email||null;const r=v.id?await sb.from('gastos').update(v).eq('id',v.id).select().single():await sb.from('gastos').insert(v).select().single();return ok(r)},
    async delGasto(id){ok(await sb.from('gastos').delete().eq('id',id))},
    async desembolsos(oid){if(!oid)return[];return ok(await sb.from('desembolsos').select('*').eq('obra_id',oid).order('fecha',{ascending:false}))},
    async saveDesembolso(g){const v={...g};if(!v.id)delete v.id;else delete v.creado;if(!v.id)v.autor=S.email||null;const r=v.id?await sb.from('desembolsos').update(v).eq('id',v.id).select().single():await sb.from('desembolsos').insert(v).select().single();return ok(r)},
    async delDesembolso(id){ok(await sb.from('desembolsos').delete().eq('id',id))},
    async docSubir(path,file){const r=await sb.storage.from('proyectos').upload(path,file,{contentType:file.type||'application/octet-stream',upsert:false});if(r.error)throw r.error},
    async docUrl(path,nombre){const r=await sb.storage.from('proyectos').createSignedUrl(path,900,nombre?{download:nombre}:undefined);if(r.error)throw r.error;return r.data.signedUrl},
    async docBorrar(path){const r=await sb.storage.from('proyectos').remove([path]);if(r.error)throw r.error},
    async archSubir(b,path,file){const r=await sb.storage.from(b).upload(path,file,{contentType:file.type||'application/octet-stream',upsert:false});if(r.error)throw r.error},
    async archUrl(b,path){const r=await sb.storage.from(b).createSignedUrl(path,900);if(r.error)throw r.error;return r.data.signedUrl},
    async archBorrar(b,path){const r=await sb.storage.from(b).remove([path]);if(r.error)throw r.error},
    async saveContratista(c){ok(await sb.from('contratistas').upsert({id:c.id,obra_id:c.obra_id,nombre:c.nombre,tipo:c.tipo,cuadrilla:!!c.cuadrilla,items:c.items,certs:c.certs,des:c.des}))},
    async presupuesto(oid){if(!oid)return null;const r=ok(await sb.from('presupuestos').select('*').eq('obra_id',oid).limit(1));const p=r[0];if(!p)return null;
      return{...p,m2:Number(p.m2)||0,usd:Number(p.usd)||0,indice:Number(p.indice)||1,base:p.base||{},certs:p.certs||[],vinculos:p.vinculos||{},baseHasta:p.base_hasta||'',cronograma:p.cronograma||null}},
    async savePresupuesto(p){const row={obra_id:p.obra_id,items:p.items,base:p.base||{},certs:p.certs||[],vinculos:p.vinculos||{},base_hasta:p.baseHasta||null,m2:p.m2||null,usd:p.usd||null,indice:p.indice||1};if(p.cronograma!==undefined)row.cronograma=p.cronograma;
      let r=await sb.from('presupuestos').upsert(row,{onConflict:'obra_id'});if(r.error&&/cronograma/i.test(r.error.message||'')){delete row.cronograma;r=await sb.from('presupuestos').upsert(row,{onConflict:'obra_id'});if(!r.error)toast('Falta pegar el SQL 24 en Supabase para guardar el cronograma')}ok(r)},
    async pedidos(oid){if(!oid)return[];return ok(await sb.from('pedidos').select('*').eq('obra_id',oid).order('numero')).map(p=>({...p,items:p.items||[]}))},
    async savePedido(p){ok(await sb.from('pedidos').upsert({id:p.id,obra_id:p.obra_id,numero:p.numero,fecha:p.fecha,ref:p.ref||null,proveedor:p.proveedor||null,nota:p.nota||null,items:p.items,sugeridos:p.sugeridos||[],borrador:!!p.borrador}))},
    async delPedido(id){ok(await sb.from('pedidos').delete().eq('id',id))},
    async proveedores(oid){if(!oid)return[];return ok(await sb.from('proveedores').select('*').eq('obra_id',oid).order('nombre')).map(v=>({...v,rubros:v.rubros||[]}))},
    async saveProveedor(v){ok(await sb.from('proveedores').upsert({id:v.id,obra_id:v.obra_id,nombre:v.nombre,contacto:v.contacto||null,telefono:v.telefono||null,whatsapp:v.whatsapp||null,email:v.email||null,direccion:v.direccion||null,notas:v.notas||null,rubros:v.rubros||[],favorito:!!v.favorito}))},
    async delProveedor(id){ok(await sb.from('proveedores').delete().eq('id',id))},
    async perfiles(){return ok(await sb.from('perfiles').select('*').order('creado'))},
    async tareas(oid){if(!oid)return[];return ok(await sb.from('tareas').select('*').eq('obra_id',oid).order('creado'))},
    async lps(oid){if(!oid)return null;const r=ok(await sb.from('lps').select('doc').eq('obra_id',oid));return r&&r[0]?r[0].doc:null},
    async saveLps(oid,doc){ok(await sb.from('lps').upsert({obra_id:oid,doc,actualizado:new Date().toISOString()}))},
    async obraCfg(oid){if(!oid)return null;const r=ok(await sb.from('obra_config').select('margen').eq('obra_id',oid));return r&&r[0]?{margen:Number(r[0].margen)}:null},
    async saveObraCfg(oid,margen){ok(await sb.from('obra_config').upsert({obra_id:oid,margen,actualizado:new Date().toISOString()}))},
    async rutina(sem){return ok(await sb.from('rutina_hecha').select('obra_id,semana,tipo').eq('semana',sem))},
    async marcarRutina(oid,sem,tipo,on){if(on)ok(await sb.from('rutina_hecha').upsert({obra_id:oid,semana:sem,tipo}));else ok(await sb.from('rutina_hecha').delete().eq('obra_id',oid).eq('semana',sem).eq('tipo',tipo))},
    async otPersonas(oid){if(!oid)return[];return ok(await sb.from('ot_personas').select('*').eq('obra_id',oid).order('orden').order('creado'))},
    async saveOtPersona(p){ok(await sb.from('ot_personas').upsert({id:p.id,obra_id:p.obra_id,nombre:p.nombre,ci:p.ci||null,cargo:p.cargo||null}))},
    async delOtPersona(id){ok(await sb.from('ot_personas').delete().eq('id',id))},
    async ots(oid){if(!oid)return[];return ok(await sb.from('ots').select('*').eq('obra_id',oid))},
    async saveOt(o){ok(await sb.from('ots').upsert({id:o.id,obra_id:o.obra_id,numero:String(o.numero),fecha:o.fecha,datos:o.datos}))},
    async delOt(id){ok(await sb.from('ots').delete().eq('id',id))},
    async comps(oid){if(!oid)return[];let r=ok(await sb.from('composiciones').select('*').eq('obra_id',oid).order('rubro'));
      if(!r.length){const tpl=ok(await sb.from('composiciones').select('*').is('obra_id',null));if(tpl.length){ok(await sb.from('composiciones').insert(tpl.map(c=>({id:c.id,obra_id:oid,rubro:c.rubro,nombre:c.nombre,ud:c.ud,mats:c.mats}))));r=ok(await sb.from('composiciones').select('*').eq('obra_id',oid).order('rubro'))}}
      return r.map(c=>({...c,mats:c.mats||[]}))},
    async saveComp(c){ok(await sb.from('composiciones').upsert({id:c.id,obra_id:c.obra_id,rubro:c.rubro||null,nombre:c.nombre,ud:c.ud,mats:c.mats},{onConflict:'obra_id,id'}))},
    async delComp(oid,id){ok(await sb.from('composiciones').delete().eq('obra_id',oid).eq('id',id))},
    async computo(oid){if(!oid)return{};const r=ok(await sb.from('computos').select('datos').eq('obra_id',oid).limit(1));return(r[0]&&r[0].datos)||{}},
    async saveComputo(oid,v){ok(await sb.from('computos').upsert({obra_id:oid,datos:v},{onConflict:'obra_id'}))},
    async saveTarea(t){const base={id:t.id,obra_id:t.obra_id,titulo:t.titulo,fecha:t.fecha||null,prioridad:t.prioridad||'media',responsable:t.responsable||null,nota:t.nota||null,hecha:!!t.hecha,hecha_el:t.hecha_el||null};
      if(!DB._tarSin){const r=await sb.from('tareas').upsert({...base,estado:t.estado||'pendiente',adjuntos:t.adjuntos||[]});if(!r.error)return{};if(!/estado|adjuntos|column/i.test(r.error.message||''))return ok(r);DB._tarSin=true}
      ok(await sb.from('tareas').upsert(base));return{sinColumnas:true}},
    async delTarea(id){ok(await sb.from('tareas').delete().eq('id',id))},
    async aprob(oid){if(!oid)return[];const r=await sb.from('aprobaciones').select('*').eq('obra_id',oid);if(r.error)throw r.error;return r.data},
    async aprobTodas(){const r=await sb.from('aprobaciones').select('*').order('solicitado',{ascending:false}).limit(300);if(r.error)throw r.error;return r.data},
    async pedirAprob(row){const r=await sb.from('aprobaciones').upsert(row,{onConflict:'obra_id,tipo,ref'}).select().single();if(r.error)throw r.error;return r.data},
    async resolverAprob(id,estado,com){const r=await sb.rpc('resolver_aprobacion',{p_id:id,p_estado:estado,p_comentario:com||''});if(r.error)throw r.error;return Array.isArray(r.data)?r.data[0]:r.data},
    async quitarAprob(oid,t,ref){const r=await sb.from('aprobaciones').delete().eq('obra_id',oid).eq('tipo',t).eq('ref',ref);if(r.error)throw r.error},
    async asignarUsuario(v){const{error}=await sb.rpc('asignar_usuario',{p_email:v.email,p_nombre:v.nombre||null,p_rol:v.rol,p_obras:v.obras,p_modulos:v.modulos});if(error)throw error},
    async quitarPerfil(id){ok(await sb.from('perfiles').delete().eq('user_id',id))},
  };
}

/* ---------- estado ---------- */
const hoy=iso(new Date());
const S={lluv:[],llF:hoy,llConf:false,editDesc:null,tab:'cargar',dia:hoy,ref:hoy,rango:null,obras:[],obra:null,editObra:null,personal:[],asis:{},desc:[],aj:{...AJ_DEF},filtro:'',inactivos:false,abierto:null,edit:null,cargando:false};
let DB=null, SB=null;
const key=(pid,f)=>pid+'|'+f;
const costoHora=p=>(Number(p.jornada)||0)/(Number(S.aj.horasJornada)||9);
const obraAct=()=>S.obras.find(o=>o.id===S.obra)||null;
const nombreObra=()=>{const o=obraAct();return o?o.nombre+(o.cliente?' · '+o.cliente:''):'Sin obra seleccionada'};
const deObra=p=>p.obra_id===S.obra;
const enObra=r=>r.obra_id?r.obra_id===S.obra:(S.personal.find(p=>p.id===r.personal_id)?.obra_id===S.obra);
const activos=()=>S.personal.filter(p=>p.activo!==false&&deObra(p));
/* marca de la empresa ejecutora: dentro de una obra de ARKURI la app toma sus colores y letras */
const esArkuri=o=>!!(o&&o.empresa&&/arkuri/i.test(o.empresa.nombre||''));
window.ES_ARKURI=esArkuri;
function aplicarMarca(){const o=(S.tab==='inicio'||S.tab==='proyectos')?null:obraAct();const m=esArkuri(o)?'arkuri':'';const r=document.documentElement;
  if((r.dataset.marca||'')===m)return;if(m){r.dataset.marca=m;if(!document.getElementById('f-arkuri')){const l=document.createElement('link');l.id='f-arkuri';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Jost:wght@300;500;600&family=Instrument+Sans:wght@400;600&family=IBM+Plex+Mono:wght@400;600&display=swap';document.head.appendChild(l)}}else delete r.dataset.marca}
function elegirObra(id){S.obra=id;try{localStorage.setItem('obra_sel',id)}catch(e){}}
/* orden del personal: capataz/encargado, oficiales, medio oficiales, ayudantes y el resto; dentro de cada grupo por N° y nombre */
const catRank=c=>{const t=String(c||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');return /capataz|encargad/.test(t)?0:/medio|\bmed\b|med\.|m\. ?of|1\/2 ?of/.test(t)?2:/oficial/.test(t)?1:/ayud|peon/.test(t)?3:4};
const catClave=c=>['','oficial','medio','ayudante',''][catRank(c)];
const ordenar=l=>l.slice().sort((a,b)=>catRank(a.categoria)-catRank(b.categoria)||(a.numero??999)-(b.numero??999)||a.nombre.localeCompare(b.nombre));
const JORNAL_DEF={oficial:150000,medio:135000,ayudante:100000};
const jornales=()=>({...JORNAL_DEF,...((typeof S!=='undefined'&&S.aj&&S.aj.jornales)||{})});
function periodo(ref){const d=parse(ref);const off=(d.getDay()-Number(S.aj.inicioSemana)+7)%7;const a=addD(ref,-off);return{a,b:addD(a,6)}}
const ndias=(a,b)=>Math.round((parse(b)-parse(a))/864e5)+1;
const diasDe=({a,b})=>Array.from({length:ndias(a,b)},(_,i)=>addD(a,i));
const rango=()=>S.rango||periodo(S.ref);
const MAX_DIAS=93;

async function cargarRango(a,b){
  const rows=await DB.asistencias(a,b);
  for(const k of Object.keys(S.asis)){const f=k.split('|')[1];if(f>=a&&f<=b)delete S.asis[k]}
  for(const r of rows)S.asis[key(r.personal_id,r.fecha)]=r;
}
async function refrescar(){
  S.cargando=true;
  S.lluv=S.obra?await DB.lluvias(S.obra):[];
  if(S.tab==='cargar')await cargarRango(S.dia,S.dia);
  if(S.tab==='planilla'||S.tab==='liquidacion'){const p=rango();await cargarRango(p.a,p.b);await cargarDesc()}
  S.cargando=false;render();
}
/* descuentos del período y, aparte, los que ya quedaron para la semana siguiente (adelantos a cobrar) */
async function cargarDesc(){const{a,b}=rango();S.desc=await DB.descuentos(a,b);const n=addD(b,1);try{S.descProx=await DB.descuentos(n,addD(n,6))}catch(e){S.descProx=[]}}

/* ---------- vistas ---------- */
const presets=()=>({
  completa:{ent_am:S.aj.am_ent,sal_am:S.aj.am_sal,ent_pm:S.aj.pm_ent,sal_pm:S.aj.pm_sal},
  manana:{ent_am:S.aj.am_ent,sal_am:S.aj.am_sal,ent_pm:'',sal_pm:''},
  tarde:{ent_am:'',sal_am:'',ent_pm:S.aj.pm_ent,sal_pm:S.aj.pm_sal}});
function estadoDe(r){
  if(!r)return'falta';const P=presets();
  const eq=(x,y)=>['ent_am','sal_am','ent_pm','sal_pm'].every(k=>(t5(x[k])||'')===(y[k]||''));
  if(eq(r,P.completa))return'completa';if(eq(r,P.manana))return'manana';if(eq(r,P.tarde))return'tarde';return'otro';
}

function vCargar(){
  const d=parse(S.dia);
  let lista=ordenar(S.inactivos?S.personal.filter(deObra):activos());
  if(S.filtro){const f=S.filtro.toLowerCase();lista=lista.filter(p=>(p.nombre+' '+(p.categoria||'')).toLowerCase().includes(f))}
  const base=lista;const esta=p=>!!S.asis[key(p.id,S.dia)];
  if(S.verC==='si')lista=lista.filter(esta);else if(S.verC==='no')lista=lista.filter(p=>!esta(p));
  const GR=['Capataz','Oficiales','Medio oficiales','Ayudantes','Otros'];let gAnt=-1;
  const regs=activos().map(p=>S.asis[key(p.id,S.dia)]).filter(Boolean);
  const hs=regs.reduce((s,r)=>s+r.horas,0);
  const monto=regs.reduce((s,r)=>{const p=S.personal.find(x=>x.id===r.personal_id);return s+r.horas*costoHora(p)},0);
  const sinMarcar=activos().filter(p=>!S.asis[key(p.id,S.dia)]).length;
  const filas=lista.map(p=>{
    const r=S.asis[key(p.id,S.dia)];const e=estadoDe(r);const ab=S.abierto===p.id||e==='otro';
    const b=(k,t,cls='')=>`<button data-act="marcar" data-pid="${p.id}" data-k="${k}" class="${e===k?'on '+cls:''}" aria-pressed="${e===k}">${t}</button>`;
    const g=catRank(p.categoria);let cab='';if(g!==gAnt){gAnt=g;const G=base.filter(x=>catRank(x.categoria)===g);const en=G.filter(esta).length;cab=`<div class="gcab"><b>${GR[g]}</b><span>${en} de ${G.length} en obra</span></div>`}
    return cab+`<div class="fila st-${r?(e==='completa'?'ok':'par'):'no'}">
      <div class="who"><button type="button" class="nlink" data-act="editar" data-pid="${p.id}" title="Editar datos"><b>${esc(p.nombre)}</b></button><small>${esc(p.categoria||'')}${p.activo===false?' · inactivo':''}</small></div>
      <div class="acts bar">
        <div class="seg">${b('completa','Completa')}${b('manana','Mañana','parcial')}${b('tarde','Tarde','parcial')}${b('otro','Otro','parcial')}${b('falta','Falta','falta')}</div>
        <span class="hs">${r?fmtH(r.horas)+' h':'—'}</span>
      </div>
      ${ab?`<div class="otro">
        <label>Entrada mañana<input type="time" id="t-${p.id}-ent_am" data-pid="${p.id}" data-f="ent_am" value="${t5(r?.ent_am)}"></label>
        <label>Salida mañana<input type="time" id="t-${p.id}-sal_am" data-pid="${p.id}" data-f="sal_am" value="${t5(r?.sal_am)}"></label>
        <label>Entrada tarde<input type="time" id="t-${p.id}-ent_pm" data-pid="${p.id}" data-f="ent_pm" value="${t5(r?.ent_pm)}"></label>
        <label>Salida tarde<input type="time" id="t-${p.id}-sal_pm" data-pid="${p.id}" data-f="sal_pm" value="${t5(r?.sal_pm)}"></label>
        <label class="full">Observación<input type="text" id="t-${p.id}-obs" data-pid="${p.id}" data-f="obs" value="${esc(r?.obs||'')}" placeholder="Ej.: se retiró por lluvia"></label>
      </div>`:''}
    </div>`}).join('');
  return `
  <div class="bar between">
    <div class="daynav">
      <button class="btn icon" data-act="dia" data-n="-1" aria-label="Día anterior">‹</button>
      <input type="date" id="dia" value="${S.dia}">
      <button class="btn icon" data-act="dia" data-n="1" aria-label="Día siguiente">›</button>
      <span class="dlabel">${DIAS[d.getDay()]} ${dm(S.dia)}</span>
      ${S.dia!==hoy?`<button class="btn ghost" data-act="hoy">Hoy</button>`:''}
    </div>
    <div class="bar" style="gap:6px;flex-wrap:wrap"><button class="btn ghost" data-act="copiar-ayer" ${sinMarcar?'':'disabled'} title="Repite lo que cargaste el último día con asistencias">Copiar del día anterior</button><button class="btn primary" data-act="todos" ${sinMarcar?'':'disabled'}>Marcar ${sinMarcar} sin cargar como jornada completa</button></div>
  </div>
  ${avisoLluvia(S.dia)}
  <div class="stats">
    <div class="stat"><small>En obra</small><b>${regs.length}</b></div>
    <div class="stat"><small>No están / sin cargar</small><b>${sinMarcar}</b></div>
    <div class="stat"><small>Horas del día</small><b>${fmtH(Math.round(hs*100)/100)||0}</b></div>
    <div class="stat"><small>Costo del día</small><b>${gs(monto)}</b></div>
  </div>
  <div class="bar">
    <input type="text" id="filtro" placeholder="Buscar por nombre o categoría" value="${esc(S.filtro)}" style="flex:1">
    <div class="bar" style="gap:6px"><button class="chip-p" data-act="ver-c" data-v="" aria-pressed="${!S.verC}">Todos ${base.length}</button><button class="chip-p" data-act="ver-c" data-v="si" aria-pressed="${S.verC==='si'}">En obra ${base.filter(esta).length}</button><button class="chip-p" data-act="ver-c" data-v="no" aria-pressed="${S.verC==='no'}">No están ${base.filter(p=>!esta(p)).length}</button></div>
    <label class="bar sub"><input type="checkbox" id="inactivos" ${S.inactivos?'checked':''}> Ver inactivos</label>
  </div>
  <div class="panel lista">${filas||`<div class="fila sub">${S.obra?'Esta obra todavía no tiene personal. Agregalo en la pestaña Personal.':'Creá tu primera obra en Ajustes.'}</div>`}</div>
  <p class="sub">Jornada completa = ${S.aj.am_ent}–${S.aj.am_sal} y ${S.aj.pm_ent}–${S.aj.pm_sal}. Cada toque se guarda al instante.</p>`;
}

function datosPeriodo(){
  const p=rango();const dias=diasDe(p);
  const conDatos=new Set(Object.values(S.asis).filter(r=>r.fecha>=p.a&&r.fecha<=p.b&&enObra(r)).map(r=>r.personal_id));
  const descO=S.desc.filter(enObra);
  for(const d of descO)conDatos.add(d.personal_id);
  const gente=ordenar(S.personal.filter(x=>(deObra(x)&&x.activo!==false)||conDatos.has(x.id)));
  const filas=gente.map(x=>{
    const regs=dias.map(f=>{const r=S.asis[key(x.id,f)];return r&&enObra(r)?r:null});
    const horas=regs.reduce((s,r)=>s+(r?r.horas:0),0);
    const ch=costoHora(x);const bruto=Math.round(horas*ch);
    const desc=descO.filter(d=>d.personal_id===x.id);
    const totDesc=desc.reduce((s,d)=>s+Number(d.monto),0);
    return{p:x,regs,horas:Math.round(horas*100)/100,dias:horas/(Number(S.aj.horasJornada)||9),ch,bruto,desc,totDesc,neto:bruto-totDesc};
  });
  return{per:p,dias,filas};
}
function navPeriodo(){
  const{a,b}=rango();const n=ndias(a,b);
  return `<div class="panel rango no-print">
    <div class="daynav">
      <button class="btn icon" data-act="sem" data-n="-1" aria-label="Período anterior">‹</button>
      <label class="fecha">Desde<input type="date" id="r-a" value="${a}"></label>
      <label class="fecha">Hasta<input type="date" id="r-b" value="${b}" min="${a}"></label>
      <button class="btn icon" data-act="sem" data-n="1" aria-label="Período siguiente">›</button>
      <span class="sub">${DC[parse(a).getDay()]} ${dm(a)} → ${DC[parse(b).getDay()]} ${dm(b)} · ${n} ${n===1?'día':'días'}</span>
    </div>
    <div class="bar">
      <button class="btn ${S.rango?'ghost':'primary'}" data-act="semanal">Semana de pago</button>
      <button class="btn ghost" data-act="rapido" data-k="mes">Este mes</button>
      <button class="btn ghost" data-act="rapido" data-k="mesant">Mes anterior</button>
      ${!S.rango&&periodo(hoy).a!==a?`<button class="btn ghost" data-act="semhoy">Semana actual</button>`:''}
    </div>
  </div>`;
}
const membrete=t=>{const{a,b}=rango();return `<div class="membrete"><div><b>${esc(MEMB().nombre)}</b><br>Obra: ${esc(nombreObra())}</div><div style="text-align:right"><b>${t}</b><br>Período ${dm(a)} al ${dm(b)}/${parse(b).getFullYear()}</div></div>`};
const botonesSalida=()=>EN_MARCO
  ?`<button class="btn primary no-print" data-act="pdf">Descargar PDF</button><button class="btn no-print" data-act="excel">Descargar Excel</button>`
  :`<button class="btn primary no-print" data-act="pdf">Descargar PDF</button><button class="btn no-print" data-act="excel">Descargar Excel</button><button class="btn ghost no-print" data-act="imprimir">Imprimir</button>`;

function vPlanilla(){
  const{dias,filas}=datosPeriodo();
  const vis=filas.filter(f=>f.horas>0);
  const cel=(r,f,x)=>{if(!r)return`<button class="cell none" data-act="ir" data-f="${f}">—</button>`;
    const full=r.horas>=(Number(S.aj.horasJornada)||9);return`<button class="cell ${full?'full':'part'}" data-act="ir" data-f="${f}" title="${t5(r.ent_am)}–${t5(r.sal_am)} / ${t5(r.ent_pm)}–${t5(r.sal_pm)}">${fmtH(r.horas)}</button>`};
  const porDia=dias.map((f,i)=>vis.filter(x=>x.regs[i]).length);
  const tH=vis.reduce((s,x)=>s+x.horas,0),tG=vis.reduce((s,x)=>s+x.bruto,0);
  return `
  ${membrete('PLANILLA DE PERSONAL EN OBRA')}
  <div class="bar between"><div><h2>Planilla de personal</h2><div class="sub no-print">${esc(nombreObra())}</div></div><div class="bar">${botonesSalida()}</div></div>
  ${navPeriodo()}
  <div class="stats">
    <div class="stat"><small>Personas con asistencia</small><b>${vis.length}</b></div>
    <div class="stat"><small>Horas totales</small><b>${fmtH(Math.round(tH*100)/100)||0}</b></div>
    <div class="stat"><small>Total a pagar (bruto)</small><b>${gs(tG)}</b></div>
  </div>
  <div class="panel tw"><table>
    <thead><tr><th>N°</th><th>Nombre</th><th>Categoría</th>${dias.map(f=>`<th class="c">${DC[parse(f).getDay()]}<br>${dm(f)}${tagLluvia(f)}</th>`).join('')}<th class="n">Días</th><th class="n">Horas</th><th class="n">Jornada Gs</th><th class="n">Total Gs</th></tr></thead>
    <tbody>${vis.map(x=>`<tr><td class="n">${x.p.numero??''}</td><td>${esc(x.p.nombre)}</td><td>${esc(x.p.categoria||'')}</td>
      ${x.regs.map((r,i)=>`<td class="c">${cel(r,dias[i],x)}</td>`).join('')}
      <td class="n">${x.dias.toFixed(2)}</td><td class="n">${fmtH(x.horas)}</td><td class="n">${gs(x.p.jornada)}</td><td class="n">${gs(x.bruto)}</td></tr>`).join('')
      ||`<tr><td colspan="${dias.length+7}" class="sub">Sin asistencias cargadas en este período.</td></tr>`}</tbody>
    <tfoot><tr><td></td><td>Presentes por día</td><td></td>${porDia.map(n=>`<td class="c num">${n}</td>`).join('')}<td></td><td class="n">${fmtH(Math.round(tH*100)/100)}</td><td></td><td class="n">${gs(tG)}</td></tr></tfoot>
  </table></div>
  <p class="sub no-print">Tocá una celda para ir a corregir ese día. Verde = jornada completa, ámbar = parcial.</p>`;
}

function vLiquidacion(){
  const{dias,filas}=datosPeriodo();
  const vis=filas.filter(f=>f.horas>0||f.desc.length);
  const tB=vis.reduce((s,x)=>s+x.bruto,0),tD=vis.reduce((s,x)=>s+x.totDesc,0);
  const tarjetas=vis.map(x=>`
    <div class="panel liq">
      <div class="hd"><div><h3>${esc(x.p.nombre)}</h3><div class="sub">${esc(x.p.categoria||'')}${x.p.ci?' · C.I. '+esc(x.p.ci):''}</div></div>
        <div class="sub num">Jornada ${gs(x.p.jornada)} · Hora ${gs(x.ch)}</div></div>
      <div class="tw"><table>
        <thead><tr><th>Día</th><th>Mañana</th><th>Tarde</th><th class="n">Horas</th><th class="n">Monto Gs</th></tr></thead>
        <tbody>${x.regs.map((r,i)=>r?`<tr><td>${DC[parse(dias[i]).getDay()]} ${dm(dias[i])}</td>
          <td class="num">${r.ent_am&&r.sal_am?t5(r.ent_am)+'–'+t5(r.sal_am):'—'}</td><td class="num">${r.ent_pm&&r.sal_pm?t5(r.ent_pm)+'–'+t5(r.sal_pm):'—'}</td>
          <td class="n">${fmtH(r.horas)}</td><td class="n">${gs(r.horas*x.ch)}</td></tr>`:'').join('')}</tbody>
        <tfoot><tr><td colspan="3">Subtotal (${x.dias.toFixed(2)} jornadas)</td><td class="n">${fmtH(x.horas)}</td><td class="n">${gs(x.bruto)}</td></tr></tfoot>
      </table></div>
      ${x.desc.length?`<div class="tw"><table><thead><tr><th>Descuento</th><th>Fecha</th><th class="n">Monto Gs</th><th class="no-print"></th></tr></thead><tbody>
        ${x.desc.map(d=>d.id===S.editDesc?`<tr><td colspan="4">
          <form class="desc-edit no-print" data-id="${d.id}">
            <label>Persona<select id="ep-${d.id}" name="personal_id">${ordenar(S.personal.filter(p=>deObra(p)||p.id===d.personal_id)).map(p=>`<option value="${p.id}" ${p.id===d.personal_id?'selected':''}>${esc(p.nombre)}</option>`).join('')}</select></label>
            <label>Concepto<input type="text" id="ec-${d.id}" name="concepto" value="${esc(d.concepto)}" required></label>
            <label>Fecha<input type="date" id="ef-${d.id}" name="fecha" value="${d.fecha}" required></label>
            <label>Monto Gs<input type="number" id="em-${d.id}" name="monto" min="0" step="1000" value="${Number(d.monto)}" required></label>
            <div class="bar acciones"><button class="btn primary">Guardar</button><button type="button" class="btn ghost" data-act="canceldesc">Cancelar</button>
              <button type="button" class="btn ghost peligro" data-act="deldesc" data-id="${d.id}">Eliminar</button></div>
          </form></td></tr>`
          :`<tr><td>${esc(d.concepto)}</td><td class="num">${dm(d.fecha)}</td><td class="n">− ${gs(d.monto)}</td><td class="no-print"><button class="btn ghost" data-act="editdesc" data-id="${d.id}">Editar</button></td></tr>`).join('')}
      </tbody></table></div>`:''}
      <form class="desc-add no-print" data-pid="${x.p.id}">
        <select id="dc-${x.p.id}" name="concepto"><option>Adelanto</option><option>Botas</option><option>Herramienta</option><option>Otro</option></select>
        <input type="text" id="dd-${x.p.id}" name="detalle" placeholder="Detalle (opcional)">
        <input type="number" id="dm-${x.p.id}" name="monto" min="0" step="1000" placeholder="Monto Gs" required>
        <button class="btn">Descontar esta semana</button>
        <button class="btn" data-prox="1" title="Para un adelanto que le das hoy y le cobrás en la próxima liquidación">Descontar la semana que viene</button>
      </form>
      ${(()=>{const L=(S.descProx||[]).filter(d=>d.personal_id===x.p.id&&enObra(d));return L.length?`<div class="sub" style="margin-top:6px">Para descontar la semana que viene: ${L.map(d=>`<b>${esc(d.concepto)}</b> Gs. ${gs(d.monto)}`).join(' · ')}</div>`:''})()}
      <div class="neto"><span>Neto a pagar</span><b>Gs. ${gs(x.neto)}</b></div>
      <div class="firmas"><div>Recibí conforme — ${esc(x.p.nombre)}</div><div>Entregado por</div></div>
    </div>`).join('');
  return `
  ${membrete(S.rango?'LIQUIDACIÓN DE PERSONAL':'LIQUIDACIÓN SEMANAL DE PERSONAL')}
  <div class="bar between"><div><h2>${S.rango?'Liquidación del período':'Liquidación semanal'}</h2><div class="sub no-print">${esc(nombreObra())} · desglose por persona para el pago</div></div><div class="bar">${botonesSalida()}</div></div>
  ${navPeriodo()}
  <div class="stats">
    <div class="stat"><small>A pagar</small><b>${vis.length} personas</b></div>
    <div class="stat"><small>Bruto</small><b>${gs(tB)}</b></div>
    <div class="stat"><small>Descuentos</small><b>${gs(tD)}</b></div>
    <div class="stat"><small>Neto total</small><b>${gs(tB-tD)}</b></div>
  </div>
  ${tarjetas||'<div class="panel liq sub">Sin asistencias en este período.</div>'}`;
}


/* ---------- PDF con membrete de la empresa ejecutora (compartido) ---------- */
/* color de etiqueta de cada obra: identifica a qué obra pertenece un pedido impreso */
const OBRA_COLORES=[['verde','#2e8b57','Verde'],['azul','#2f6fbf','Azul'],['naranja','#e07b20','Naranja'],['rojo','#c0392b','Rojo'],['violeta','#7d4cc0','Violeta'],['turquesa','#138a8a','Turquesa'],['rosa','#d14d8b','Rosa'],['marron','#8a5a2b','Marrón']];
function colorObra(o){if(!o)return null;let c=OBRA_COLORES.find(x=>x[0]===o.color);
  if(!c){const L=(S.obras||[]).slice().sort((a,b)=>(a.creado||'').localeCompare(b.creado||''));const usados=new Set(L.map(x=>x.color).filter(Boolean));const libres=OBRA_COLORES.filter(x=>!usados.has(x[0]));
    const sin=L.filter(x=>!OBRA_COLORES.some(y=>y[0]===x.color));const i=Math.max(0,sin.findIndex(x=>x.id===o.id));c=(libres.length?libres:OBRA_COLORES)[i%(libres.length||OBRA_COLORES.length)]}
  return{k:c[0],hex:c[1],nombre:c[2]}}
window.OBRA_COLORES=OBRA_COLORES;window.colorObra=colorObra;
const PDFK={
  ok(){if(!window.jspdf?.jsPDF||!window.jspdf.jsPDF.API.autoTable){toast('No se pudo cargar el generador de PDF');return false}return true},
  nuevo(orient){const doc=new window.jspdf.jsPDF({unit:'mm',format:'a4',orientation:orient||'portrait'});doc.__o=orient||'portrait';return doc},
  dims(doc){return doc.__o==='landscape'?{W:297,H:210}:{W:210,H:297}},
  TOP:40,ML:14,MR:14,
  ark(){return pdfArk(MEMB())},
  titulo(doc,t,kvs){const{W}=this.dims(doc);let y=this.TOP;const ark=this.ark(),F=ark?'helvetica':'times';doc.setTextColor(...(ark?ARK_PDF.graf:[0,0,0]));doc.setFont(F,'bold');doc.setFontSize(13);doc.text(pdfTxt(t),this.ML,y);y+=6;doc.setFontSize(ark?9.5:10);
    (kvs||[]).filter(k=>k&&k[1]).forEach(([k,v])=>{v=pdfTxt(String(v));doc.setFont(F,'bold');doc.text(k,this.ML,y);const kw=doc.getTextWidth(k+' ');doc.setFont(F,'normal');doc.text(String(v),this.ML+kw,y);y+=4.8});doc.setTextColor(0);return y+2},
  tabla(doc,opts){const base={margin:{left:this.ML,right:this.MR,top:this.TOP,bottom:18},theme:'grid',showFoot:'lastPage',
      styles:{font:'times',fontSize:8.5,cellPadding:1.4,textColor:0,lineColor:[150,150,150],lineWidth:0.15,valign:'middle'},
      headStyles:{fillColor:[230,230,230],textColor:0,fontStyle:'bold'},footStyles:{fillColor:[240,240,240],textColor:0,fontStyle:'bold'}};
    opts={...opts,head:pdfFil(opts.head),body:pdfFil(opts.body),foot:pdfFil(opts.foot)};
    if(this.ark()&&opts.theme!=='plain'){const A=ARK_PDF,gris=c=>Array.isArray(c)&&c.length===3&&c[0]===c[1]&&c[1]===c[2]&&c[0]>=200&&c[0]<255;
      base.styles.font='helvetica';base.styles.textColor=A.graf;base.styles.lineColor=A.linea;
      base.headStyles={fillColor:A.graf,textColor:A.papel,fontStyle:'bold'};base.footStyles={fillColor:A.arena,textColor:A.graf,fontStyle:'bold'};
      if(opts.headStyles)opts.headStyles={...opts.headStyles,fillColor:A.graf,textColor:A.papel};if(opts.styles&&opts.styles.font==='times')opts.styles={...opts.styles,font:'helvetica'};
      const dp=opts.didParseCell;opts.didParseCell=d=>{if(dp)dp(d);const st=d.cell.styles;if(st.font==='times')st.font='helvetica';
        if(d.section==='head'){st.fillColor=A.graf;st.textColor=A.papel}else if(gris(st.fillColor))st.fillColor=st.fillColor[0]>=236?A.arenaS:A.arena}}
    doc.autoTable(Object.assign(base,opts,{styles:Object.assign(base.styles,opts.styles||{})}));return doc.lastAutoTable.finalY},
  firmas(doc,y,lista){const{W,H}=this.dims(doc);if(y>H-45){doc.addPage();y=this.TOP+10}y+=22;const n=lista.length,ancho=(W-this.ML-this.MR)/n;
    doc.setFont(this.ark()?'helvetica':'times','normal');doc.setFontSize(9.5);lista.forEach((l,i)=>{const x=this.ML+ancho*i+8,w=ancho-16;doc.setLineWidth(0.3);doc.line(x,y,x+w,y);
      String(l).split('\n').forEach((t,j)=>doc.text(t,x+w/2,y+4.5+j*4.2,{align:'center'}))});return y+14},
  cerrar(doc,nombre){const{W,H}=this.dims(doc);const m=MEMB();const emp=m.nombre;const n=doc.getNumberOfPages();
    const co=doc.__etq?colorObra(doc.__etq):null;const rgb=co?[1,3,5].map(k=>parseInt(co.hex.slice(k,k+2),16)):null;
    for(let i=1;i<=n;i++){doc.setPage(i);
      if(co){/* etiqueta de color de la obra: debajo de la línea del membrete (y=32 mm), sin franjas laterales */
        doc.setFillColor(...rgb);const tx=String(doc.__etq.nombre||'').toUpperCase();doc.setFont('helvetica','bold');doc.setFontSize(9);const w=doc.getTextWidth(tx)+8;
        doc.roundedRect(W-this.MR-w,33.5,w,6,1.5,1.5,'F');doc.setTextColor(255,255,255);doc.text(tx,W-this.MR-w/2,37.6,{align:'center'});doc.setTextColor(0,0,0)}
      membretePdf(doc,m,this.ML,this.MR,W,10);
      doc.setFont('helvetica','normal');doc.setFontSize(7.5);if(pdfArk(m)){doc.setDrawColor(...ARK_PDF.bronce);doc.setLineWidth(0.3);doc.line(this.ML,H-11.5,W-this.MR,H-11.5);doc.setDrawColor(0);doc.setTextColor(...ARK_PDF.graf)}
      doc.text('©'+new Date().getFullYear()+' | '+(pdfArk(m)?'ARKURI · Arquitectura y Construcción':emp),this.ML,H-8);doc.text('Pág. '+i+' de '+n,W-this.MR,H-8,{align:'right'});doc.setTextColor(0)}
    if(this.capturar){this.capturado=new File([doc.output('blob')],nombre.replace(/[^\wáéíóúñÁÉÍÓÚÑ.-]+/g,'_')+'.pdf',{type:'application/pdf'});return}
    BAJAR(nombre.replace(/[^\wáéíóúñÁÉÍÓÚÑ.-]+/g,'_')+'.pdf',doc.output('blob'))}
  ,
  /* arma el PDF en memoria (para compartir) en vez de descargarlo */
  archivo(fn){this.capturar=true;this.capturado=null;try{fn()}finally{this.capturar=false}return this.capturado}
};
window.PDFK=PDFK;
const obraTxt=()=>{const o=obraAct();return o?o.nombre:'—'};
function pdfPlanilla(){
  if(!PDFK.ok())return;const{per,dias,filas}=datosPeriodo();const vis=filas.filter(f=>f.horas>0);const o=obraAct();
  const doc=PDFK.nuevo('landscape');const largo=dias.length>16;
  let y=PDFK.titulo(doc,'PLANILLA DE PERSONAL EN OBRA',[['Obra:',obraTxt()],['Cliente:',o?.cliente],['Ubicación:',o?.ubicacion],['Período:',`${DIAS[parse(per.a).getDay()]} ${dm(per.a)}/${parse(per.a).getFullYear()} al ${DIAS[parse(per.b).getDay()].toLowerCase()} ${dm(per.b)}/${parse(per.b).getFullYear()}`]]);
  const head=['N°','Nombre','Categoría',...(largo?[]:dias.map(f=>DC[parse(f).getDay()]+'\n'+dm(f))),'Días','Horas','Jornada Gs','Total Gs'];
  const body=vis.map(x=>[x.p.numero??'',x.p.nombre,x.p.categoria||'',...(largo?[]:x.regs.map(r=>r?fmtH(r.horas):'—')),x.dias.toFixed(2).replace('.',','),fmtH(x.horas),gs(x.p.jornada),gs(x.bruto)]);
  const tH=vis.reduce((s,x)=>s+x.horas,0),tG=vis.reduce((s,x)=>s+x.bruto,0);
  const foot=[['','Total','',...(largo?[]:dias.map((f,i)=>String(vis.filter(x=>x.regs[i]).length))),'',fmtH(Math.round(tH*100)/100),'',gs(tG)]];
  const nd=largo?0:dias.length;const cs={0:{halign:'right',cellWidth:8}};for(let i=3;i<3+nd;i++)cs[i]={halign:'center'};[3+nd,4+nd,5+nd,6+nd].forEach(i=>cs[i]={halign:'right'});
  y=PDFK.tabla(doc,{startY:y,head:[head],body:body.length?body:[[{content:'Sin asistencias en el período.',colSpan:head.length}]],foot,columnStyles:cs,styles:{fontSize:largo?8.5:8}});
  if(largo){doc.setFont('times','italic');doc.setFontSize(8.5);doc.text(`Período de ${dias.length} días: se muestran los totales por persona. El detalle diario está en la planilla Excel.`,PDFK.ML,y+5);y+=5}
  doc.setFont('times','normal');doc.setFontSize(8.5);doc.text('Fila de totales: cantidad de personas presentes por día.',PDFK.ML,y+5);
  y=PDFK.firmas(doc,y+4,['Dirección de Obra\n'+MEMB().nombre]);
  PDFK.cerrar(doc,`Planilla_${obraTxt()}_${per.a}_al_${per.b}`);
}
function pdfLiquidacion(){
  if(!PDFK.ok())return;const{per,dias,filas}=datosPeriodo();const vis=filas.filter(f=>f.horas>0||f.desc.length);const o=obraAct();
  const doc=PDFK.nuevo('portrait');
  let y=PDFK.titulo(doc,S.rango?'LIQUIDACIÓN DE PERSONAL':'LIQUIDACIÓN SEMANAL DE PERSONAL',[['Obra:',obraTxt()],['Cliente:',o?.cliente],['Período:',`${dm(per.a)}/${parse(per.a).getFullYear()} al ${dm(per.b)}/${parse(per.b).getFullYear()}`]]);
  const tB=vis.reduce((s,x)=>s+x.bruto,0),tD=vis.reduce((s,x)=>s+x.totDesc,0);
  y=PDFK.tabla(doc,{startY:y,head:[['Nombre','Categoría','Horas','Bruto Gs','Descuentos Gs','Neto Gs']],body:vis.map(x=>[x.p.nombre,x.p.categoria||'',fmtH(x.horas),gs(x.bruto),x.totDesc?'− '+gs(x.totDesc):'—',gs(x.neto)]),
    foot:[['Total','','',gs(tB),tD?'− '+gs(tD):'—',gs(tB-tD)]],columnStyles:{2:{halign:'right'},3:{halign:'right'},4:{halign:'right'},5:{halign:'right',fontStyle:'bold'}}});
  vis.forEach(x=>{
    doc.addPage();let yy=PDFK.titulo(doc,'RECIBO DE PAGO · '+x.p.nombre.toUpperCase(),[['Categoría:',x.p.categoria],['C.I.:',x.p.ci],['Obra:',obraTxt()],['Período:',`${dm(per.a)} al ${dm(per.b)}/${parse(per.b).getFullYear()}`],['Jornada:',gs(x.p.jornada)+' Gs · hora '+gs(x.ch)+' Gs']]);
    const body=x.regs.map((r,i)=>r?[DIAS[parse(dias[i]).getDay()]+' '+dm(dias[i]),r.ent_am&&r.sal_am?t5(r.ent_am)+' – '+t5(r.sal_am):'—',r.ent_pm&&r.sal_pm?t5(r.ent_pm)+' – '+t5(r.sal_pm):'—',fmtH(r.horas),gs(r.horas*x.ch)]:null).filter(Boolean);
    yy=PDFK.tabla(doc,{startY:yy,head:[['Día','Mañana','Tarde','Horas','Monto Gs']],body,foot:[['Subtotal ('+x.dias.toFixed(2).replace('.',',')+' jornadas)','','',fmtH(x.horas),gs(x.bruto)]],columnStyles:{3:{halign:'right'},4:{halign:'right'}}});
    if(x.desc.length)yy=PDFK.tabla(doc,{startY:yy+4,head:[['Descuento','Fecha','Monto Gs']],body:x.desc.map(d=>[d.concepto,dm(d.fecha),'− '+gs(d.monto)]),columnStyles:{2:{halign:'right'}}});
    doc.setFont('times','bold');doc.setFontSize(12);doc.text('NETO A PAGAR: Gs. '+gs(x.neto),PDFK.ML,yy+9);
    doc.setFont('times','normal');doc.setFontSize(9.5);doc.text('Son guaraníes: '+letrasGs(x.neto),PDFK.ML,yy+15);
    PDFK.firmas(doc,yy+16,['Recibí conforme\n'+x.p.nombre+(x.p.ci?'\nC.I. '+x.p.ci:''),'Entregado por\n'+MEMB().nombre]);
  });
  PDFK.cerrar(doc,`Liquidacion_${obraTxt()}_${per.a}_al_${per.b}`);
}
function letrasGs(n){
  n=Math.round(n);if(n<=0)return 'cero';
  const U=['','uno','dos','tres','cuatro','cinco','seis','siete','ocho','nueve','diez','once','doce','trece','catorce','quince','dieciséis','diecisiete','dieciocho','diecinueve','veinte','veintiuno','veintidós','veintitrés','veinticuatro','veinticinco','veintiséis','veintisiete','veintiocho','veintinueve'];
  const Dd=['','','','treinta','cuarenta','cincuenta','sesenta','setenta','ochenta','noventa'];
  const C=['','ciento','doscientos','trescientos','cuatrocientos','quinientos','seiscientos','setecientos','ochocientos','novecientos'];
  const c999=x=>{if(x===100)return 'cien';const c=Math.floor(x/100),r=x%100;let s=C[c];if(r){s+=(s?' ':'')+(r<30?U[r]:Dd[Math.floor(r/10)]+(r%10?' y '+U[r%10]:''))}return s};
  const miles=x=>{const q=[];const mi=Math.floor(x/1000),re=x%1000;if(mi)q.push(mi===1?'mil':c999(mi).replace(/uno$/,'un')+' mil');if(re)q.push(c999(re));return q.join(' ')};
  const p=[];const mm=Math.floor(n/1e6),resto=n%1e6;
  if(mm)p.push(mm===1?'un millón':miles(mm).replace(/uno$/,'un')+' millones');if(resto)p.push(miles(resto));
  const s=p.join(' ').replace(/veintiun\b/g,'veintiún');return s.charAt(0).toUpperCase()+s.slice(1);
}
window.letrasGs=letrasGs;
/* ---------- libro de lluvias (por obra) ---------- */
const AFL={total:'Obra parada',parcial:'Parcial',sin:'Sin afectar'};
const ACTS_LL=['Excavación','Fundaciones','Hormigonado','Mampostería','Reboque exterior','Contrapiso','Techo / cubierta','Pintura exterior','Instalaciones','Limpieza / acopio'];
const MESES=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
const hJL=()=>Number(S.aj.horasLluvia)||8;
const perdido=r=>r.afectacion==='total'?1:r.afectacion==='parcial'?Math.min(1,(Number(r.horas)||0)/hJL()):0;
const n1=v=>String(Math.round((v||0)*100)/100).replace('.',',');
const ddmmyy=s=>`${dm(s)}/${parse(s).getFullYear()}`;
function inicioObra(){
  const o=obraAct();const pri=S.lluv.reduce((m,r)=>!m||r.fecha<m?r.fecha:m,'');
  const c=[o?.inicio,pri].filter(Boolean).sort()[0];
  return c||addD(hoy,-60);
}
function avisoLluvia(f){
  const r=S.lluv.find(x=>x.fecha===f);if(!r)return'';
  const txt=r.afectacion==='total'?'obra parada por lluvia':r.afectacion==='parcial'?`afectación parcial por lluvia (${n1(r.horas)} h perdidas)`:'llovió sin afectar los trabajos';
  return `<div class="ll-aviso"><span><b>Día de lluvia:</b> ${txt}.</span><button class="btn ghost" data-act="irll" data-f="${f}">Ver en libro de lluvias</button></div>`;
}
function tagLluvia(f){const r=S.lluv.find(x=>x.fecha===f);return r?`<br><span class="ll-tag ${r.afectacion}" title="${AFL[r.afectacion]}">${r.afectacion==='total'?'LLUVIA':r.afectacion==='parcial'?'LL. '+n1(r.horas)+'h':'llovió'}</span>`:''}

function vLluvias(){
  if(!S.obra)return `<h2>Libro de lluvias</h2><div class="panel liq sub">Creá tu primera obra en Ajustes.</div>`;
  const o=obraAct();const ini=inicioObra();
  const regs=S.lluv.slice().sort((a,b)=>a.fecha<b.fecha?-1:1);
  const by=Object.fromEntries(regs.map(r=>[r.fecha,r]));
  let tot=0,par=0,eq=0;regs.forEach(r=>{if(r.afectacion==='total')tot++;if(r.afectacion==='parcial')par++;eq+=perdido(r)});

  const meses=[];const s=parse(ini),e=parse(hoy);
  for(let y=s.getFullYear(),m=s.getMonth();y<e.getFullYear()||(y===e.getFullYear()&&m<=e.getMonth());){
    const first=new Date(y,m,1),nd=new Date(y,m+1,0).getDate();let ml=0,mr=0;
    let cel=DC.map(d=>`<div class="ll-dow">${d}</div>`).join('')+'<div></div>'.repeat(first.getDay());
    for(let d=1;d<=nd;d++){
      const f=`${y}-${pad(m+1)}-${pad(d)}`;const r=by[f];if(r){mr++;ml+=perdido(r)}
      const cls=['ll-day',new Date(y,m,d).getDay()===0?'sun':'',f===hoy?'today':'',f===S.llF?'sel':'',r?r.afectacion:''].filter(Boolean).join(' ');
      cel+=`<button type="button" class="${cls}" data-act="llday" data-f="${f}" ${f<ini||f>hoy?'disabled':''} aria-label="${d} de ${MESES[m]}${r?', '+AFL[r.afectacion]:''}"><span>${d}</span>${r&&r.afectacion==='parcial'?`<em>${n1(r.horas)} h</em>`:''}</button>`;
    }
    meses.push(`<div><h3 class="ll-mes">${MESES[m]} ${y} <small class="sub num">${mr} con lluvia · ${n1(ml)} perdidos</small></h3><div class="ll-grid">${cel}</div></div>`);
    m++;if(m>11){m=0;y++}
  }
  meses.reverse();

  const r=by[S.llF];const af=r?.afectacion||'total';const hj=hJL();
  const horas=af==='total'?hj:af==='sin'?0:(r?.horas??hj/2);
  const acts=[...new Set([...ACTS_LL,...(r?.actividades||[])])];
  const d=parse(S.llF);
  const form=`<form class="panel form ll-form" id="fll">
    <h3 style="grid-column:1/-1">${r?'Corregir':'Registrar'} · ${DIAS[d.getDay()]} ${dm(S.llF)}</h3>
    <label style="grid-column:1/-1">Fecha<input type="date" id="ll-fecha" name="fecha" value="${S.llF}" min="${ini}" max="${hoy}" required></label>
    <div class="ll-seg" style="grid-column:1/-1" role="radiogroup" aria-label="Cómo afectó la lluvia">
      ${[['total','Obra parada todo el día','No se pudo trabajar'],['parcial','Afectación parcial','Se perdieron algunas horas o se trabajó bajo techo'],['sin','Llovió sin afectar','Queda anotado, no suma días perdidos']]
        .map(([v,t,sm])=>`<label><input type="radio" name="af" value="${v}" ${af===v?'checked':''}><span><b>${t}</b><small>${sm}</small></span></label>`).join('')}
    </div>
    <label>Horas perdidas<input type="number" id="ll-horas" name="horas" min="0" max="12" step="0.5" value="${horas}" ${af!=='parcial'?'disabled':''}></label>
    <label>Lluvia (mm)<input type="number" id="ll-mm" name="mm" min="0" step="1" value="${r?.mm??''}" placeholder="opcional"></label>
    <div style="grid-column:1/-1;display:flex;flex-direction:column;gap:6px"><span class="sub" style="font-size:12px;text-transform:uppercase;letter-spacing:.05em">Trabajos afectados</span>
      <div class="ll-chips">${acts.map((x,i)=>`<label><input type="checkbox" id="ll-act-${i}" name="act" value="${esc(x)}" ${(r?.actividades||[]).includes(x)?'checked':''}>${esc(x)}</label>`).join('')}</div></div>
    <label style="grid-column:1/-1">Observaciones<textarea id="ll-obs" name="observaciones" placeholder="Ej.: terreno anegado, se suspendió el hormigonado">${esc(r?.observaciones||'')}</textarea></label>
    <div class="bar" style="grid-column:1/-1"><button class="btn primary">${r?'Actualizar día':'Guardar día'}</button>
      ${S.llF!==hoy?`<button type="button" class="btn ghost" data-act="llhoy">Ir a hoy</button>`:''}
      ${r?`<button type="button" class="btn ghost peligro" data-act="lldel">Borrar este día</button>`:''}</div>
    ${S.llConf&&r?`<div class="ll-confirm"><span>¿Borrar el registro del <b>${ddmmyy(S.llF)}</b>?</span><button type="button" class="btn peligro" data-act="llsi">Sí, borrar</button><button type="button" class="btn ghost" data-act="llno">Cancelar</button></div>`:''}
  </form>`;

  const filas=regs.slice().reverse().map(x=>`<tr class="ll-row" data-act="llday" data-f="${x.fecha}">
    <td class="num">${ddmmyy(x.fecha)}</td><td>${DC[parse(x.fecha).getDay()]}</td><td><span class="ll-pill ${x.afectacion}">${AFL[x.afectacion]}</span></td>
    <td class="n">${x.afectacion==='sin'?'—':n1(x.horas)}</td><td class="n">${n1(perdido(x))}</td><td class="n">${x.mm==null||x.mm===''?'—':x.mm}</td>
    <td class="wrap">${esc((x.actividades||[]).join(', ')||'—')}</td><td class="wrap">${esc(x.observaciones||'—')}</td></tr>`).join('');

  const salida=`<button class="btn primary no-print" data-act="llpdf" ${regs.length?'':'disabled'}>Descargar constancia (PDF)</button>`;
  return `
  <div class="bar between"><div><h2>Libro de lluvias</h2><div class="sub">${esc(nombreObra())}${o?.ubicacion?' · '+esc(o.ubicacion):''} · desde ${ddmmyy(ini)}${o?.inicio?'':' (cargá el inicio de obra en Ajustes)'}</div></div><div class="bar">${salida}</div></div>
  <div class="stats">
    <div class="stat ll"><small>Días perdidos (equiv.)</small><b>${n1(eq)}</b></div>
    <div class="stat"><small>Obra parada</small><b>${tot}</b></div>
    <div class="stat"><small>Afectación parcial</small><b>${par}</b></div>
    <div class="stat"><small>Días con lluvia</small><b>${regs.length}</b></div>
  </div>
  <div class="ll-main">
    <section class="panel ll-cal" aria-label="Calendario de jornadas">
      <div class="ll-legend"><span><i class="t"></i>Obra parada</span><span><i class="p"></i>Parcial</span><span><i class="s"></i>Llovió sin afectar</span></div>
      ${meses.join('')}
    </section>
    ${form}
  </div>
  <div class="panel tw"><table>
    <thead><tr><th>Fecha</th><th>Día</th><th>Afectación</th><th class="n">Horas perd.</th><th class="n">Días perd.</th><th class="n">mm</th><th>Trabajos afectados</th><th>Observaciones</th></tr></thead>
    <tbody>${filas||'<tr><td colspan="8" class="sub">Todavía no hay días de lluvia en esta obra. Tocá un día del calendario para anotarlo.</td></tr>'}</tbody>
  </table></div>
  <p class="sub">Días perdidos = jornadas paradas + horas perdidas ÷ ${hj} en las parciales. Tocá una fila o un día para corregirlo.</p>`;
}

function buildPdfLluvias(jsPDF,recs,hoyISO,logo,info){
  const DOWL=['Domingo','Lunes','Martes','Miércoles','Jueves','Viernes','Sábado'];
  const f=s=>ddmmyy(s);
  const hj=info.hj;
  const lostD=r=>r.afectacion==='total'?1:r.afectacion==='parcial'?Math.min(1,(Number(r.horas)||0)/hj):0;
  const nf=v=>String(Math.round(v*100)/100).replace('.',',');
  const list=recs.slice().sort((a,b)=>a.fecha<b.fecha?-1:1);
  let tot=0,par=0,sin=0,eq=0;
  list.forEach(r=>{if(r.afectacion==='total')tot++;else if(r.afectacion==='parcial')par++;else sin++;eq+=lostD(r)});
  const doc=new jsPDF({unit:'mm',format:'a4',orientation:'portrait'});
  const W=210,ML=20,MR=20,TOP=46;
  function membrete(){
    membretePdf(doc,info.memb||{...EMP_DEF,nombre:info.empresa,logo:logo},ML,MR,W,13);
    doc.setFontSize(8);doc.text('©'+parse(hoyISO).getFullYear()+' | '+info.empresa,W/2,287,{align:'center'});
  }
  let y=TOP;
  doc.setTextColor(0);doc.setFont('times','bold');doc.setFontSize(13);
  doc.text('CONSTANCIA DE DÍAS DE LLUVIA Y AFECTACIÓN EN OBRA',ML,y);y+=7;
  doc.setFontSize(11);
  const kv=(k,v)=>{doc.setFont('times','bold');doc.text(k,ML,y);const kw=doc.getTextWidth(k+' ');doc.setFont('times','normal');doc.text(v,ML+kw,y);y+=5.5};
  kv('Obra:',info.obra);
  if(info.cliente)kv('Cliente:',info.cliente);
  if(info.ubicacion)kv('Ubicación:',info.ubicacion);
  kv('Período:',DOWL[parse(info.inicio).getDay()]+' '+f(info.inicio)+' al '+DOWL[parse(hoyISO).getDay()].toLowerCase()+' '+f(hoyISO));
  kv('Fecha de emisión:',f(hoyISO));
  y+=3;
  doc.setFont('times','bold');doc.text('Resumen',ML,y);y+=6;
  doc.autoTable({startY:y,margin:{left:ML,right:MR,top:TOP},theme:'plain',tableWidth:120,
    body:[['Jornadas con obra parada por lluvia',String(tot)],['Jornadas con afectación parcial',String(par)],['Días con lluvia sin afectación',String(sin)],['Total de días de obra perdidos (equivalente)',nf(eq)+' días']],
    styles:{font:'times',fontSize:10.5,cellPadding:{top:1.2,bottom:1.2,left:0,right:2},textColor:0},
    columnStyles:{1:{halign:'right',fontStyle:'bold'}},
    didParseCell:d=>{if(d.row.index===3){d.cell.styles.fontStyle='bold';d.cell.styles.lineWidth={top:0.3};d.cell.styles.lineColor=0}}});
  y=doc.lastAutoTable.finalY+8;
  doc.setFont('times','bold');doc.setFontSize(11);doc.text('Detalle de jornadas',ML,y);y+=3;
  const body=list.map(r=>[f(r.fecha),DOWL[parse(r.fecha).getDay()],AFL[r.afectacion]||r.afectacion,
    r.afectacion==='sin'?'—':nf(Number(r.horas)||0),nf(lostD(r)),(r.actividades||[]).join(', ')||'—',r.observaciones||'—']);
  doc.autoTable({startY:y,margin:{left:ML,right:MR,top:TOP,bottom:22},
    head:[['Fecha','Día','Afectación','Horas perd.','Días perd.','Trabajos afectados','Observaciones']],
    body:body.length?body:[[{content:'Sin registros en el período.',colSpan:7}]],theme:'grid',
    styles:{font:'times',fontSize:8.5,cellPadding:1.6,textColor:0,lineColor:[150,150,150],lineWidth:0.15,valign:'top'},
    headStyles:{fillColor:[235,235,235],textColor:0,fontStyle:'bold',fontSize:8.5},
    columnStyles:{0:{cellWidth:17},1:{cellWidth:16},2:{cellWidth:17},3:{cellWidth:12,halign:'right'},4:{cellWidth:11,halign:'right'},5:{cellWidth:24},6:{cellWidth:'auto'}}});
  y=doc.lastAutoTable.finalY+6;
  if(y>240){doc.addPage();y=TOP}
  doc.setFont('times','italic');doc.setFontSize(9);
  const nota=doc.splitTextToSize(`Días perdidos equivalentes: cada jornada con obra parada cuenta 1 día; las jornadas con afectación parcial se computan como horas perdidas / ${nf(hj)} (jornada de ${nf(hj)} horas).`,W-ML-MR);
  doc.text(nota,ML,y);y+=nota.length*4+22;
  if(y>270){doc.addPage();y=TOP+22}
  doc.setLineWidth(0.3);doc.line(W-MR-70,y,W-MR,y);
  doc.setFont('times','normal');doc.setFontSize(10);
  doc.text('Dirección de Obra',W-MR-35,y+5,{align:'center'});
  doc.text(info.empresa,W-MR-35,y+10,{align:'center'});
  const n=doc.getNumberOfPages();
  for(let i=1;i<=n;i++){doc.setPage(i);membrete();doc.setFont('helvetica','normal');doc.setFontSize(7.5);doc.text('Pág. '+i+' de '+n,W-MR,287,{align:'right'})}
  return doc;
}
function descargarConstancia(){
  if(!window.jspdf?.jsPDF)return toast('No se pudo cargar el generador de PDF');
  const o=obraAct();if(!o)return;
  try{
    const doc=buildPdfLluvias(window.jspdf.jsPDF,S.lluv,hoy,MEMB().logo,
      {empresa:MEMB().nombre,memb:MEMB(),obra:o.nombre,cliente:o.cliente||'',ubicacion:o.ubicacion||'',inicio:inicioObra(),hj:hJL()});
    BAJAR(`Constancia_lluvias_${o.nombre.replace(/[^\wáéíóúñÁÉÍÓÚÑ]+/g,'_')}_${hoy}.pdf`,doc.output('blob'));
  }catch(e){toast('No se pudo generar el PDF')}
}

/* ventana emergente para agregar o editar a una persona (desde Personal o desde Cargar) */
function vEditPer(){const e=S.edit;if(!e)return '';
  return `<div class="rs-ov" data-act="cancelar"></div><div class="rs-win" role="dialog" aria-modal="true" aria-label="${e.id?'Editar':'Agregar'} personal">
    <div class="rs-wh"><b>${e.id?'Editar '+esc(e.nombre||'personal'):'Agregar personal'}</b><button type="button" class="rs-x" data-act="cancelar" aria-label="Cerrar">✕</button></div>
    <div class="rs-wc"><form class="form" id="fp" style="padding:0">
    
    <label>N°<input type="number" id="p-numero" name="numero" value="${e.numero??''}"></label>
    <label>Nombre<input type="text" id="p-nombre" name="nombre" value="${esc(e.nombre||'')}" required></label>
    <label>Categoría<input type="text" id="p-categoria" name="categoria" value="${esc(e.categoria||'')}" placeholder="OFICIAL, MEDIO OFICIAL, AYUDANTE" list="p-cats"></label><datalist id="p-cats"><option value="OFICIAL"><option value="MEDIO OFICIAL"><option value="AYUDANTE"><option value="CAPATAZ"></datalist>
    <label>C.I.<input type="text" id="p-ci" name="ci" value="${esc(e.ci||'')}"></label>
    <label>Jornada completa (Gs)<input type="number" id="p-jornada" name="jornada" step="1000" value="${e.jornada??''}" required data-auto="${e.jornada?'':'1'}"></label>
    <label>Calce<input type="text" id="p-calce" name="calce" value="${esc(e.calce??'')}"></label>
    <label>Obra<select id="p-obra" name="obra_id">${S.obras.filter(o=>o.activa!==false||o.id===e.obra_id).map(o=>`<option value="${o.id}" ${o.id===(e.obra_id||S.obra)?'selected':''}>${esc(o.nombre)}</option>`).join('')}</select></label>
    <label class="chk"><input type="checkbox" id="p-activo" name="activo" ${e.activo!==false?'checked':''}> Activo en obra</label>
    <div class="bar" style="grid-column:1/-1"><button class="btn primary">Guardar</button><button type="button" class="btn ghost" data-act="cancelar">Cancelar</button></div>
  </form></div></div>`}
function vJornales(){const J=jornales();const L=S.personal.filter(deObra);
  const cambian=L.filter(p=>{const k=catClave(p.categoria);return k&&Number(p.jornada)!==Number(J[k])}).length;const sinCat=L.filter(p=>!catClave(p.categoria)&&catRank(p.categoria)!==0).length;
  return `<details class="panel jr" ${S.jrAbierto?'open':''}><summary><b>Jornal por categoría</b><span class="sub">Oficial Gs ${gs(J.oficial)} · Medio oficial Gs ${gs(J.medio)} · Ayudante Gs ${gs(J.ayudante)}</span></summary>
    <div class="jr-c"><div class="jr-f"><label>Oficial (Gs)<input type="number" id="jr-oficial" step="1000" value="${J.oficial}"></label><label>Medio oficial (Gs)<input type="number" id="jr-medio" step="1000" value="${J.medio}"></label><label>Ayudante (Gs)<input type="number" id="jr-ayudante" step="1000" value="${J.ayudante}"></label></div>
    <p class="sub" style="margin:0">${cambian?`Al aplicar cambia el jornal de <b>${cambian}</b> persona${cambian===1?'':'s'} de esta obra según su categoría.`:'Todo el personal de esta obra ya tiene el jornal de su categoría.'}${sinCat?` ${sinCat} sin categoría reconocida no se tocan.`:''} El capataz no cambia. Cuando agregás a alguien, el jornal se completa solo según la categoría.</p>
    <p class="sub" style="margin:0">Ojo: la planilla y la liquidación de semanas anteriores se recalculan con el jornal nuevo. Si ya pagaste una semana con el valor viejo, bajá su liquidación antes de aplicar.</p>
    <div class="bar"><button class="btn primary" data-act="jornales-aplicar">Guardar y aplicar a esta obra</button><button class="btn ghost" data-act="jornales-guardar">Solo guardar los valores</button></div></div></details>`}
function vPersonal(){
  const e=S.edit;
  const form='';
  return `
  <div class="bar between"><div><h2>Personal</h2><div class="sub">${esc(nombreObra())}</div></div><button class="btn primary" data-act="nuevo" ${S.obra?'':'disabled'}>Agregar personal</button></div>
  ${form}${vJornales()}
  ${(()=>{const L=S.personal.filter(deObra);const na=L.filter(p=>p.activo!==false).length;return `<div class="bar" style="gap:6px;flex-wrap:wrap;align-items:center"><button class="chip-p" data-act="ver-per" data-v="" aria-pressed="${!S.verPer}">Todos ${L.length}</button><button class="chip-p" data-act="ver-per" data-v="act" aria-pressed="${S.verPer==='act'}">Activos ${na}</button><button class="chip-p" data-act="ver-per" data-v="ina" aria-pressed="${S.verPer==='ina'}">Inactivos ${L.length-na}</button><span class="sub" style="margin-left:auto">Tocá el interruptor para activar o desactivar a alguien</span></div>`})()}
  <div class="panel tw"><table>
    <thead><tr><th>N°</th><th>Nombre</th><th>Categoría</th><th>C.I.</th><th class="n">Jornada Gs</th><th class="n">Hora Gs</th><th>Calce</th><th>Estado</th><th></th></tr></thead>
    <tbody>${ordenar(S.personal.filter(deObra).filter(p=>S.verPer==='act'?p.activo!==false:S.verPer==='ina'?p.activo===false:true)).map(p=>`<tr class="${p.activo===false?'inact':''}"><td class="n">${p.numero??''}</td><td><button type="button" class="nlink" data-act="editar" data-pid="${p.id}">${esc(p.nombre)}</button></td><td>${esc(p.categoria||'')}</td><td>${esc(p.ci||'')}</td>
      <td class="n">${gs(p.jornada)}</td><td class="n">${gs(costoHora(p))}</td><td>${esc(p.calce??'')}</td>
      <td><button type="button" class="sw ${p.activo===false?'':'on'}" role="switch" aria-checked="${p.activo!==false}" data-act="toggle-activo" data-pid="${p.id}" aria-label="${esc(p.nombre)}: ${p.activo===false?'inactivo':'activo'}"><i></i><span>${p.activo===false?'Inactivo':'Activo'}</span></button></td>
      <td><button class="btn ghost" data-act="editar" data-pid="${p.id}">Editar</button></td></tr>`).join('')}</tbody>
  </table></div>
  <p class="sub">Costo hora = jornada ÷ ${S.aj.horasJornada} horas. Un inactivo deja de aparecer en la carga diaria, pero su historial queda.</p>`;
}

function vAjustes(){
  const a=S.aj;
  const eo=S.editObra;
  const obrasH=`<div class="bar between"><h3>Obras</h3><button class="btn primary" data-act="nuevaobra">Agregar obra</button></div>
  ${eo?`<form class="panel form" id="fo">
    <label>Nombre de la obra<input type="text" id="o-nombre" name="nombre" value="${esc(eo.nombre||'')}" required placeholder="Ej.: Vivienda familia López"></label>
    <label>Cliente<input type="text" id="o-cliente" name="cliente" value="${esc(eo.cliente||'')}"></label>
    <label>Ubicación<input type="text" id="o-ubicacion" name="ubicacion" value="${esc(eo.ubicacion||'')}" placeholder="Ej.: Cambyretá, Itapúa"></label>
    <label>Inicio de obra<input type="date" id="o-inicio" name="inicio" value="${eo.inicio||''}"></label>
    <label class="chk"><input type="checkbox" id="o-activa" name="activa" ${eo.activa!==false?'checked':''}> Obra en curso</label>
    <div class="bar" style="grid-column:1/-1"><button class="btn primary">Guardar obra</button><button type="button" class="btn ghost" data-act="cancelarobra">Cancelar</button></div>
  </form>`:''}
  <div class="panel tw"><table><thead><tr><th>Obra</th><th>Cliente</th><th>Ubicación</th><th>Inicio</th><th class="n">Personal activo</th><th>Estado</th><th></th></tr></thead><tbody>
  ${S.obras.map(o=>`<tr><td>${esc(o.nombre)}${o.id===S.obra?' <span class="pill">Seleccionada</span>':''}</td><td>${esc(o.cliente||'')}</td><td>${esc(o.ubicacion||'')}</td><td class="num">${o.inicio?dm(o.inicio)+'/'+parse(o.inicio).getFullYear():''}</td>
    <td class="n">${S.personal.filter(p=>p.obra_id===o.id&&p.activo!==false).length}</td>
    <td><span class="pill ${o.activa===false?'off':''}">${o.activa===false?'Terminada':'En curso'}</span></td>
    <td><button class="btn ghost" data-act="editobra" data-id="${o.id}">Editar</button></td></tr>`).join('')||'<tr><td colspan="7" class="sub">Todavía no hay obras.</td></tr>'}
  </tbody></table></div>
  <p class="sub">Una obra terminada deja de aparecer en el selector de arriba, pero su historial queda guardado. La ubicación y el inicio de obra salen en la constancia de lluvias.</p>`;
  return `<h2>Ajustes</h2>${obrasH}<h3>General</h3>
  <form class="panel form" id="fa">
    <label>Empresa<input type="text" id="a-empresa" name="empresa" value="${esc(a.empresa)}"></label>
    <label>Entrada mañana<input type="time" id="a-am_ent" name="am_ent" value="${a.am_ent}"></label>
    <label>Salida mañana<input type="time" id="a-am_sal" name="am_sal" value="${a.am_sal}"></label>
    <label>Entrada tarde<input type="time" id="a-pm_ent" name="pm_ent" value="${a.pm_ent}"></label>
    <label>Salida tarde<input type="time" id="a-pm_sal" name="pm_sal" value="${a.pm_sal}"></label>
    <label>Horas por jornada<input type="number" id="a-horas" name="horasJornada" step="0.5" value="${a.horasJornada}"></label>
    <label>Jornada para días de lluvia (h)<input type="number" id="a-hll" name="horasLluvia" step="0.5" value="${a.horasLluvia??8}"></label>
    <label>La semana de pago empieza el<select id="a-inicio" name="inicioSemana">${DIAS.map((d,i)=>`<option value="${i}" ${Number(a.inicioSemana)===i?'selected':''}>${d}</option>`).join('')}</select></label>
    <div class="bar" style="grid-column:1/-1"><button class="btn primary">Guardar ajustes</button></div>
  </form>
  ${NUBE?`<div class="bar"><span class="sub">Sesión: ${esc(S.email||'')}</span><button class="btn" data-act="salir">Cerrar sesión</button></div>`
       :`<p class="sub">Modo prueba: los datos se guardan solo en este navegador. Al conectar Supabase se comparten entre celular y computadora.</p>`}`;
}

function vLogin(err=''){
  return `<form class="panel login" id="fl">
    <h2>Control de Obras</h2><div class="sub">${esc(AJ_DEF.empresa)}</div>
    <label class="sub">Correo<input type="email" id="l-email" name="email" required autocomplete="username" style="width:100%"></label>
    <label class="sub">Contraseña<input type="password" id="l-pass" name="pass" required autocomplete="current-password" style="width:100%"></label>
    <button class="btn primary">Entrar</button>${err?`<div class="err">${esc(err)}</div>`:''}
  </form>`;
}

const SUBP=[['cargar','Cargar'],['planilla','Planilla'],['liquidacion','Liquidación'],['lluvias','Lluvias'],['ot','OT'],['personal','Personal'],['ajustes','Ajustes']];
const MODS=[['inicio','← Obras'],['obra','Resumen'],['personal-obra','Personal en obra'],['contratistas','Contratistas'],['presupuesto','Presupuesto'],['planos','Planos'],['materiales','Materiales'],['gastos','Caja'],['planificacion','Planificación'],['tareas','Tareas']];
const esP=t=>t!=='contratistas'&&t!=='presupuesto'&&t!=='planos'&&t!=='materiales'&&t!=='inicio'&&t!=='tareas'&&t!=='gastos'&&t!=='obra'&&t!=='proyectos'&&t!=='planificacion';
function render(){
  if((window.CLI||window.COL)&&S.tab==='proyectos')S.tab='inicio';
  if(window.CLI&&S.tab!=='inicio'&&!window.CLI.mods.includes(S.tab))S.tab=window.CLI.mods[0]||'inicio';
  if(window.COL&&!['inicio','obra'].includes(S.tab)&&(S.tab==='ajustes'||!window.COL.mods.includes(esP(S.tab)?'personal':S.tab)))S.tab='obra';
  const V={cargar:vCargar,planilla:vPlanilla,liquidacion:vLiquidacion,lluvias:vLluvias,contratistas:()=>'<div id="cert-root"></div>',presupuesto:()=>'<div id="pres-root"></div>',planos:()=>'<div id="planos-root"></div>',materiales:()=>'<div id="ped-root"></div>',inicio:()=>'<div id="ini-root"></div>',proyectos:()=>'<div id="pry-root"></div>',obra:()=>'<div id="rs-root"></div>',ot:()=>'<div id="ot-root"></div>',tareas:()=>'<div id="tar-root"></div>',planificacion:()=>'<div id="lps-root"></div>',gastos:()=>'<div id="gas-root"></div>',personal:vPersonal,ajustes:vAjustes}[S.tab];
  aplicarMarca();
  const foco=document.activeElement?.id;
  document.getElementById('app').innerHTML=`
  <header class="top"><div class="brand"><b data-tab="inicio" style="cursor:pointer" title="Ir al inicio">Control <i>de</i> Obras<span class="marca-ark" title="Obra de ARKURI · Arquitectura y Construcción"><img src="arkuri-isotipo.png" alt=""><span>ARKURI</span></span></b>
    ${S.tab==='inicio'||S.tab==='proyectos'?'':S.obras.length?`<select id="obra-sel" class="obra-sel" aria-label="Obra">${S.obras.filter(o=>o.activa!==false||o.id===S.obra).map(o=>`<option value="${o.id}" ${o.id===S.obra?'selected':''}>${esc(o.nombre)}${o.cliente?' · '+esc(o.cliente):''}</option>`).join('')}</select>`:'<span>Sin obras</span>'}</div>
    ${(S.tab==='inicio'||S.tab==='proyectos')&&NUBE&&!(window.CLI&&window.CLI.preview)?`<div class="sesion"><span class="sub">${esc(S.email||'')}</span><button class="btn-salir" data-act="salir">Cerrar sesión</button></div>`:''}${S.tab==='inicio'||S.tab==='proyectos'?(window.CLI||window.COL?'':`<nav class="tabs nav-raiz"><button data-tab="inicio" aria-current="${S.tab==='inicio'}"><span class="nl">Obras</span><span class="ns">Obras</span></button><button data-tab="proyectos" aria-current="${S.tab==='proyectos'}"><span class="nl">Proyectos</span><span class="ns">Proyectos</span></button></nav>`):`<nav class="tabs">${MODS.filter(([k])=>(!window.CLI||k==='inicio'||window.CLI.mods.includes(k))&&(!window.COL||k==='inicio'||k==='obra'||window.COL.mods.includes(k==='personal-obra'?'personal':k))).map(([k,t])=>{const act=k==='personal-obra'?esP(S.tab):S.tab===k;return `<button data-tab="${k==='personal-obra'?(S.lastP||'cargar'):k}" aria-current="${act}"><span class="nl">${t}</span><span class="ns">${({inicio:'←',obra:'Resumen','personal-obra':'Personal',contratistas:'Contrat.',presupuesto:'Presup.',planos:'Planos',materiales:'Pedidos',gastos:'Caja',planificacion:'Plan',tareas:'Tareas'})[k]}</span></button>`}).join('')}</nav>`}</header>
  ${window.CLI?`<div class="demo cli-banner">${window.CLI.preview?(window.CLI.aprobador?'Vista previa: así ve la obra la administración del cliente (ve y aprueba) · ':'Vista previa: así ve la obra tu cliente (solo lectura) · ')+'<button class="btn sm" data-iact="salirprev">Salir de la vista previa</button>':(window.CLI.aprobador?'Administración del cliente':'Acceso de cliente')+(window.CLI.nombre?' · '+esc(window.CLI.nombre):'')+(window.CLI.aprobador?' · ve y aprueba':' · solo lectura')}</div>`:''}${NUBE||window.CLI?'':'<div class="demo">Prueba integrada: asistencia, lluvias, contratistas, presupuesto, planos y pedidos de materiales con tus planillas · se guarda solo en este dispositivo</div>'}
  <main>${esP(S.tab)?`<div class="subnav-p no-print">${SUBP.map(([k,t])=>`<button class="chip-p" data-tab="${k}" aria-pressed="${S.tab===k}">${t}</button>`).join('')}</div>`:''}${V()}${S.edit&&(S.tab==='personal'||S.tab==='cargar')?vEditPer():''}</main>`;
  if(S.tab==='contratistas'&&window.CERT)window.CERT.mount();
  if(S.tab==='presupuesto'&&window.PRES)window.PRES.mount();
  if(S.tab==='planos'&&window.PLANOS)window.PLANOS.mount();
  if(S.tab==='materiales'&&window.MATERIALES)window.MATERIALES.mount();
  if(S.tab==='proyectos'&&window.PROY)window.PROY.mount();
  if(S.tab==='inicio'&&window.INICIO)window.INICIO.mount();
  if(S.tab==='obra'&&window.RESUMEN)window.RESUMEN.mount();
  if(window.APROB)window.APROB.check();
  if(window.LATERAL)window.LATERAL();
  if(S.tab==='ot'&&window.OT)window.OT.mount();
  if(S.tab==='tareas'&&window.TAREAS)window.TAREAS.mount();
  if(S.tab==='planificacion'&&window.LPS)window.LPS.mount();
  if(S.tab==='gastos'&&window.GASTOS)window.GASTOS.mount();
  if(foco){const el=document.getElementById(foco);if(el&&el.type==='text'){el.focus();const v=el.value;el.setSelectionRange(v.length,v.length)}}
}

/* ---------- acciones ---------- */
async function guardarAsis(pid,campos){
  const prev=S.asis[key(pid,S.dia)]||{personal_id:pid,fecha:S.dia,ent_am:'',sal_am:'',ent_pm:'',sal_pm:'',obs:''};
  const r={...prev,...campos,obra_id:S.obra};r.horas=horasDe(r);
  S.asis[key(pid,S.dia)]=r;render();
  await DB.upsertAsis({personal_id:pid,fecha:S.dia,obra_id:S.obra,ent_am:r.ent_am,sal_am:r.sal_am,ent_pm:r.ent_pm,sal_pm:r.sal_pm,horas:r.horas,obs:r.obs||''});
  toast('Guardado');
}
document.addEventListener('keydown',ev=>{if(ev.key==='Escape'&&S.edit&&document.querySelector('.rs-win #fp')){S.edit=null;render()}});
document.addEventListener('click',async ev=>{
  const t=ev.target.closest('[data-tab],[data-act]');if(!t)return;
  if(t.dataset.tab){S.tab=t.dataset.tab;if(esP(S.tab))S.lastP=S.tab;if(S.tab==='inicio'&&window.INICIO)window.INICIO.refrescar();S.edit=null;render();return refrescar()}
  const a=t.dataset.act;
  if(a==='dia'){S.dia=addD(S.dia,+t.dataset.n);S.abierto=null;return refrescar()}
  if(a==='hoy'){S.dia=hoy;return refrescar()}
  if(a==='sem'){const n=+t.dataset.n;
    if(S.rango){const L=ndias(S.rango.a,S.rango.b);S.rango={a:addD(S.rango.a,n*L),b:addD(S.rango.b,n*L)}}
    else S.ref=addD(S.ref,7*n);return refrescar()}
  if(a==='semhoy'){S.rango=null;S.ref=hoy;return refrescar()}
  if(a==='semanal'){if(S.rango)S.ref=S.rango.b;S.rango=null;return refrescar()}
  if(a==='rapido'){const d=parse(hoy);if(t.dataset.k==='mesant')d.setMonth(d.getMonth()-1);
    const ini=new Date(d.getFullYear(),d.getMonth(),1),fin=new Date(d.getFullYear(),d.getMonth()+1,0);
    S.rango={a:iso(ini),b:iso(fin)};return refrescar()}
  if(a==='ir'){S.dia=t.dataset.f;S.tab='cargar';S.lastP='cargar';return refrescar()}
  if(a==='marcar'){
    const pid=t.dataset.pid,k=t.dataset.k;
    if(k==='falta'){delete S.asis[key(pid,S.dia)];S.abierto=null;render();await DB.borrarAsis(pid,S.dia);return toast('Marcado ausente')}
    if(k==='otro'){S.abierto=S.abierto===pid?null:pid;return render()}
    S.abierto=null;return guardarAsis(pid,presets()[k]);
  }
  if(a==='ver-c'){S.verC=t.dataset.v||'';return render()}
  if(a==='copiar-ayer'){let f=null;const fechas=[...new Set(Object.values(S.asis).filter(r=>r.fecha<S.dia&&enObra(r)).map(r=>r.fecha))].sort();f=fechas[fechas.length-1];
    if(!f){try{const desde=addD(S.dia,-31);const L=await DB.asistencias(desde,addD(S.dia,-1));const F=[...new Set(L.filter(enObra).map(r=>r.fecha))].sort();f=F[F.length-1];if(f)L.filter(r=>r.fecha===f&&enObra(r)).forEach(r=>S.asis[key(r.personal_id,r.fecha)]=r)}catch(e){}}
    if(!f)return toast('No encontré un día anterior con asistencias');
    const faltan=activos().filter(p=>!S.asis[key(p.id,S.dia)]&&S.asis[key(p.id,f)]);if(!faltan.length)return toast('No hay nada para copiar');
    for(const p of faltan){const o=S.asis[key(p.id,f)];const r={personal_id:p.id,fecha:S.dia,obra_id:S.obra,ent_am:o.ent_am,sal_am:o.sal_am,ent_pm:o.ent_pm,sal_pm:o.sal_pm,obs:''};r.horas=horasDe(r);S.asis[key(p.id,S.dia)]=r}
    render();for(const p of faltan){await DB.upsertAsis({...S.asis[key(p.id,S.dia)]})}
    return toast(`Copiados ${faltan.length} del ${DIAS[parse(f).getDay()].toLowerCase()} ${dm(f)}`)}
  if(a==='todos'){
    const P=presets().completa;const faltan=activos().filter(p=>!S.asis[key(p.id,S.dia)]);
    for(const p of faltan){const r={personal_id:p.id,fecha:S.dia,obra_id:S.obra,...P,obs:''};r.horas=horasDe(r);S.asis[key(p.id,S.dia)]=r}
    render();for(const p of faltan){const r=S.asis[key(p.id,S.dia)];await DB.upsertAsis({...r})}
    return toast(`${faltan.length} cargados`);
  }
  if(a==='deldesc'){await DB.delDesc(t.dataset.id);S.desc=S.desc.filter(d=>d.id!==t.dataset.id);S.descProx=(S.descProx||[]).filter(d=>d.id!==t.dataset.id);S.editDesc=null;render();return toast('Descuento eliminado')}
  if(a==='editdesc'){S.editDesc=t.dataset.id;return render()}
  if(a==='canceldesc'){S.editDesc=null;return render()}
  if(a==='ver-per'){S.verPer=t.dataset.v||'';return render()}
  if(a==='toggle-activo'){const p=S.personal.find(x=>x.id===t.dataset.pid);if(!p)return;const nv=p.activo===false;t.disabled=true;
    try{const g=await DB.savePersonal({...p,activo:nv});const i=S.personal.findIndex(x=>x.id===p.id);S.personal[i]={...S.personal[i],...g,activo:nv};render();return toast(`${p.nombre}: ${nv?'activo':'inactivo'}`)}
    catch(e){t.disabled=false;return toast('No se pudo cambiar el estado')}}
  if(a==='jornales-aplicar'||a==='jornales-guardar'){const J={oficial:Number(document.getElementById('jr-oficial').value)||0,medio:Number(document.getElementById('jr-medio').value)||0,ayudante:Number(document.getElementById('jr-ayudante').value)||0};
    if(!J.oficial||!J.medio||!J.ayudante)return toast('Completá los tres jornales');S.jrAbierto=true;S.aj={...S.aj,jornales:J};try{await DB.saveAjustes(S.aj)}catch(e){}
    if(a==='jornales-guardar'){render();return toast('Jornales guardados')}
    let n=0;for(const p of S.personal.filter(deObra)){const k=catClave(p.categoria);if(!k||Number(p.jornada)===J[k])continue;
      try{const g=await DB.savePersonal({...p,jornada:J[k]});const i=S.personal.findIndex(x=>x.id===p.id);S.personal[i]={...S.personal[i],...g,jornada:J[k]};n++}catch(e){}}
    render();return toast(n?`Jornal actualizado a ${n} persona${n===1?'':'s'}`:'No había jornales para cambiar')}
  if(a==='nuevo'){S.edit={activo:true,obra_id:S.obra,numero:(Math.max(0,...S.personal.filter(deObra).map(p=>p.numero||0))+1)};return render()}
  if(a==='editar'){S.edit={...S.personal.find(p=>p.id===t.dataset.pid)};return render()}
  if(a==='cancelar'){S.edit=null;return render()}
  if(a==='nuevaobra'){S.editObra={activa:true};return render()}
  if(a==='editobra'){S.editObra={...S.obras.find(o=>o.id===t.dataset.id)};return render()}
  if(a==='cancelarobra'){S.editObra=null;return render()}
  if(a==='llday'){S.llF=t.dataset.f;S.llConf=false;render();if(window.innerWidth<860)document.getElementById('fll')?.scrollIntoView({behavior:'smooth'});return}
  if(a==='llhoy'){S.llF=hoy;S.llConf=false;return render()}
  if(a==='lldel'){S.llConf=true;return render()}
  if(a==='llno'){S.llConf=false;return render()}
  if(a==='llsi'){const f=S.llF;await DB.delLluvia(S.obra,f);S.lluv=S.lluv.filter(r=>r.fecha!==f);S.llConf=false;render();return toast('Día borrado')}
  if(a==='irll'){S.llF=t.dataset.f;S.llConf=false;S.tab='lluvias';S.lastP='lluvias';return refrescar()}
  if(a==='llpdf'){return descargarConstancia()}
  if(a==='imprimir'){return window.print()}
  if(a==='excel'){return exportarExcel()}
  if(a==='pdf'){return S.tab==='liquidacion'?pdfLiquidacion():pdfPlanilla()}
  if(a==='salir'){await SB.auth.signOut();location.reload()}
});
let deb={};
document.addEventListener('input',ev=>{if(ev.target.id!=='p-categoria')return;const j=document.getElementById('p-jornada');if(!j||j.dataset.auto!=='1')return;const k=catClave(ev.target.value);if(k)j.value=jornales()[k]});
document.addEventListener('input',ev=>{if(ev.target.id==='p-jornada')ev.target.dataset.auto='';});
document.addEventListener('input',ev=>{
  const t=ev.target;
  if(t.id==='filtro'){S.filtro=t.value;return render()}
  if(t.dataset.pid&&t.dataset.f){const pid=t.dataset.pid,f=t.dataset.f;clearTimeout(deb[pid+f]);
    deb[pid+f]=setTimeout(()=>{if(t.type==='text'){const r=S.asis[key(pid,S.dia)];if(!r)return;r.obs=t.value;DB.upsertAsis({...r}).then(()=>toast('Guardado'))}},600)}
});
document.addEventListener('change',ev=>{
  const t=ev.target;
  if(t.id==='dia'&&t.value){S.dia=t.value;return refrescar()}
  if(t.id==='inactivos'){S.inactivos=t.checked;return render()}
  if(t.id==='ll-fecha'&&t.value){S.llF=t.value;S.llConf=false;return render()}
  if(t.name==='af'&&t.form?.id==='fll'){const h=document.getElementById('ll-horas');
    if(t.value==='total'){h.value=hJL();h.disabled=true}else if(t.value==='sin'){h.value=0;h.disabled=true}
    else{h.disabled=false;if(!(Number(h.value)>0&&Number(h.value)<hJL()))h.value=hJL()/2;h.focus()}return}
  if(t.id==='obra-sel'){elegirObra(t.value);S.edit=null;S.abierto=null;return refrescar()}
  if((t.id==='r-a'||t.id==='r-b')&&t.value){
    let{a,b}=rango();if(t.id==='r-a'){a=t.value;if(b<a)b=a}else{b=t.value;if(b<a)a=b}
    if(ndias(a,b)>MAX_DIAS){toast(`Máximo ${MAX_DIAS} días por planilla`);if(t.id==='r-a')b=addD(a,MAX_DIAS-1);else a=addD(b,-(MAX_DIAS-1))}
    S.rango={a,b};return refrescar()}
  if(t.dataset.pid&&t.dataset.f&&t.type==='time'){S.abierto=t.dataset.pid;guardarAsis(t.dataset.pid,{[t.dataset.f]:t.value})}
});
document.addEventListener('submit',async ev=>{
  ev.preventDefault();const f=ev.target;const fd=Object.fromEntries(new FormData(f));
  if(f.id==='fll'){
    const fecha=fd.fecha;const ini=inicioObra();
    if(!fecha||fecha>hoy||fecha<ini)return toast('Elegí una fecha entre el inicio de obra y hoy');
    const af=fd.af||'total';const hj=hJL();
    const horas=af==='total'?hj:af==='sin'?0:Number(document.getElementById('ll-horas').value);
    if(af==='parcial'&&!(horas>0&&horas<=hj))return toast(`Indicá entre 0,5 y ${hj} horas perdidas`);
    const r={obra_id:S.obra,fecha,afectacion:af,horas,mm:fd.mm===''||fd.mm==null?null:Number(fd.mm),
      actividades:new FormData(f).getAll('act'),observaciones:(fd.observaciones||'').trim()};
    await DB.saveLluvia(r);const i=S.lluv.findIndex(x=>x.fecha===fecha);if(i>=0)S.lluv[i]={...S.lluv[i],...r};else S.lluv.push(r);
    S.llF=fecha;render();return toast('Día de lluvia guardado')}
  if(f.id==='fl'){const{data,error}=await SB.auth.signInWithPassword({email:fd.email,password:fd.pass});
    if(error){document.getElementById('app').innerHTML=vLogin('Correo o contraseña incorrectos.');return}return iniciar(data.session)}
  if(f.id==='fp'){const p={...S.edit,numero:fd.numero?Number(fd.numero):null,nombre:fd.nombre.trim(),categoria:fd.categoria.trim(),ci:fd.ci.trim(),
      jornada:Number(fd.jornada)||0,calce:fd.calce.trim(),activo:!!fd.activo,obra_id:fd.obra_id||S.obra};
    const g=await DB.savePersonal(p);const i=S.personal.findIndex(x=>x.id===g.id);if(i>=0)S.personal[i]={...S.personal[i],...g};else S.personal.push(g);
    S.edit=null;render();return toast(p.obra_id!==S.obra?'Guardado y movido a otra obra':'Personal guardado')}
  if(f.id==='fo'){const o={...S.editObra,nombre:fd.nombre.trim(),cliente:fd.cliente.trim(),ubicacion:(fd.ubicacion||'').trim(),inicio:fd.inicio||null,activa:!!fd.activa};
    const nueva=!o.id;const g=await DB.saveObra(o);const i=S.obras.findIndex(x=>x.id===g.id);if(i>=0)S.obras[i]={...S.obras[i],...g};else S.obras.push(g);
    if(nueva||!S.obra)elegirObra(g.id);
    if(g.activa===false&&g.id===S.obra){const otra=S.obras.find(x=>x.activa!==false);if(otra)elegirObra(otra.id)}
    S.editObra=null;render();return toast(nueva?'Obra creada y seleccionada':'Obra guardada')}
  if(f.id==='fa'){S.aj={...S.aj,...fd,horasJornada:Number(fd.horasJornada)||9,horasLluvia:Number(fd.horasLluvia)||8,inicioSemana:Number(fd.inicioSemana)};await DB.saveAjustes(S.aj);render();return toast('Ajustes guardados')}
  if(f.classList.contains('desc-edit')){const id=f.dataset.id;const monto=Number(fd.monto);if(!monto||!fd.fecha)return;
    const antes=S.desc.find(d=>d.id===id);const cambios={personal_id:fd.personal_id,concepto:fd.concepto.trim(),fecha:fd.fecha,monto};
    const nuevoDueno=S.personal.find(p=>p.id===fd.personal_id);if(nuevoDueno?.obra_id)cambios.obra_id=nuevoDueno.obra_id;
    await DB.updDesc(id,cambios);const{a,b}=rango();await cargarDesc();S.editDesc=null;render();
    const fuera=fd.fecha<a||fd.fecha>b;
    return toast(fuera?'Guardado · la fecha quedó fuera de este período':(antes&&antes.personal_id!==fd.personal_id?'Descuento pasado a '+(nuevoDueno?.nombre||'otra persona'):'Descuento corregido'))}
  if(f.classList.contains('desc-add')){const pid=f.dataset.pid;const monto=Number(fd.monto);if(!monto)return;
    const{a,b}=rango();const prox=!!(ev.submitter&&ev.submitter.dataset.prox);const fecha=prox?addD(b,1):hoy>=a&&hoy<=b?hoy:b;
    const r={personal_id:pid,obra_id:S.obra,fecha,concepto:fd.concepto+(fd.detalle?' · '+fd.detalle:''),monto};
    await DB.addDesc(r);await cargarDesc();render();return toast(prox?`${fd.concepto} de Gs. ${gs(monto)} anotado: se descuenta en la liquidación del ${dm(fecha)} al ${dm(addD(fecha,6))}`:'Descuento agregado')}
});

function exportarExcel(){
  if(!window.XLSX)return toast('No se pudo cargar el generador de Excel');
  const{per,dias,filas}=datosPeriodo();const vis=filas.filter(f=>f.horas>0||f.desc.length);
  const p1=[[MEMB().nombre],['Obra: '+nombreObra()],[`Planilla de personal · ${dm(per.a)} al ${dm(per.b)}`],[],
    ['N°','Nombre','Categoría',...dias.map(f=>DC[parse(f).getDay()]+' '+dm(f)),'Días','Horas','Jornada Gs','Total Gs'],
    ...vis.map(x=>[x.p.numero,x.p.nombre,x.p.categoria,...x.regs.map(r=>r?r.horas:''),Number(x.dias.toFixed(2)),x.horas,Number(x.p.jornada),x.bruto])];
  const p2=[[MEMB().nombre],['Obra: '+nombreObra()],[`Liquidación semanal · ${dm(per.a)} al ${dm(per.b)}`],[],['Nombre','Categoría','Fecha','Mañana','Tarde','Horas','Monto Gs']];
  for(const x of vis){
    x.regs.forEach((r,i)=>{if(r)p2.push([x.p.nombre,x.p.categoria,dm(dias[i]),r.ent_am?r.ent_am+'-'+r.sal_am:'',r.ent_pm?r.ent_pm+'-'+r.sal_pm:'',r.horas,Math.round(r.horas*x.ch)])});
    p2.push(['','Subtotal','','','',x.horas,x.bruto]);
    for(const d of x.desc)p2.push(['','Descuento: '+d.concepto,dm(d.fecha),'','','',-Number(d.monto)]);
    p2.push(['','NETO A PAGAR','','','','',x.neto],[]);
  }
  const wb=XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb,XLSX.utils.aoa_to_sheet(p1),'Planilla');
  XLSX.utils.book_append_sheet(wb,XLSX.utils.aoa_to_sheet(p2),'Liquidación');
  BAJAR_XLSX(wb,`Personal_${(obraAct()?.nombre||'obra').replace(/[^\wáéíóúñÁÉÍÓÚÑ]+/g,'_')}_${per.a}_al_${per.b}.xlsx`);
}


/* ---------- puentes con el módulo de contratistas ---------- */
window.ASIS_OBRA=()=>obraAct();
window.PRYB={list:()=>DB.proyectos(),save:p=>DB.saveProyecto(p),del:id=>DB.delProyecto(id),arch:{save:a=>DB.saveArchPry(a),get:id=>DB.archPry(id),del:id=>DB.delArchPry(id)},doc:{subir:(pa,f)=>DB.docSubir(pa,f),url:(pa,n)=>DB.docUrl(pa,n),borrar:pa=>DB.docBorrar(pa)}};
window.GDB={list:oid=>DB.gastos(oid),save:g=>DB.saveGasto(g),del:id=>DB.delGasto(id),des:{list:oid=>DB.desembolsos(oid),save:g=>DB.saveDesembolso(g),del:id=>DB.delDesembolso(id)},subir:(pa,f)=>NUBE?DB.archSubir('gastos',pa,f):DB.docSubir('g_'+pa,f),url:pa=>NUBE?DB.archUrl('gastos',pa):DB.docUrl('g_'+pa),borrarArch:pa=>NUBE?DB.archBorrar('gastos',pa):DB.docBorrar('g_'+pa)};
const SEMILLA_PRY=[];
window.CDB={list:oid=>DB.contratistas(oid),save:c=>DB.saveContratista(c),del:id=>DB.delContratista(id),saveReal:c=>DB.saveReal(c),hist:cid=>DB.realHist?DB.realHist(cid):Promise.resolve([])};
window.PDB={get:oid=>DB.presupuesto(oid),save:p=>DB.savePresupuesto(p)};
window.MDB={list:oid=>DB.pedidos(oid),save:p=>DB.savePedido(p),del:id=>DB.delPedido(id)};
window.PVB={list:oid=>DB.proveedores(oid),save:v=>DB.saveProveedor(v),del:id=>DB.delProveedor(id)};
window.OTB={personas:oid=>DB.otPersonas(oid),savePersona:p=>DB.saveOtPersona(p),delPersona:id=>DB.delOtPersona(id),list:oid=>DB.ots(oid),save:o=>DB.saveOt(o),del:id=>DB.delOt(id)};
const SEMILLA_OTP=[];
window.CMB={comps:oid=>DB.comps(oid),saveComp:c=>DB.saveComp(c),delComp:(oid,id)=>DB.delComp(oid,id),get:oid=>DB.computo(oid),save:(oid,v)=>DB.saveComputo(oid,v)};
const SEMILLA_COMP=[];
window.APB={todas:()=>DB.aprobTodas(),list:oid=>DB.aprob(oid),pedir:r=>DB.pedirAprob(r),resolver:(id,e,c)=>DB.resolverAprob(id,e,c),quitar:(o,t,r)=>DB.quitarAprob(o,t,r)};
window.LPB={get:oid=>DB.lps(oid),save:(oid,doc)=>DB.saveLps(oid,doc)};
window.OCFG={get:oid=>DB.obraCfg(oid),save:(oid,m)=>DB.saveObraCfg(oid,m)};
window.RUT={list:sem=>DB.rutina(sem),marcar:(oid,sem,tipo,on)=>DB.marcarRutina(oid,sem,tipo,on)};
window.TDB={list:oid=>DB.tareas(oid),save:t=>DB.saveTarea(t),del:id=>DB.delTarea(id)};
window.USR={list:()=>DB.perfiles(),asignar:v=>DB.asignarUsuario(v),quitar:id=>DB.quitarPerfil(id),nube:()=>NUBE,email:()=>S.email||''};
const SEMILLA_PEDIDOS=[];
window.PLB=(()=>{
  if(NUBE)return{
    async list(oid){if(!oid)return[];const{data,error}=await SB.from('planos').select('*').eq('obra_id',oid).order('creado',{ascending:false});if(error)throw error;return data||[]},
    async upload(oid,file,meta){const id=(crypto.randomUUID?crypto.randomUUID():String(Date.now()));const path=`${oid}/${id}.pdf`;
      const up=await SB.storage.from('planos').upload(path,file,{contentType:'application/pdf',upsert:false});if(up.error)throw up.error;
      const row={id,obra_id:oid,nombre:meta.nombre,categoria:meta.categoria,revision:meta.revision||null,path,tamano:file.size};
      const{data,error}=await SB.from('planos').insert(row).select().single();if(error){await SB.storage.from('planos').remove([path]);throw error}return data},
    async url(p,seg){const{data,error}=await SB.storage.from('planos').createSignedUrl(p.path,seg);if(error)throw error;return data.signedUrl},
    async descargar(p){const{data,error}=await SB.storage.from('planos').download(p.path);if(error)throw error;return data},
    async fuente(p){return{url:await this.url(p,3600)}},
    async remove(p){const r=await SB.storage.from('planos').remove([p.path]);if(r.error)throw r.error;const{error}=await SB.from('planos').delete().eq('id',p.id);if(error)throw error},
    async update(p,c){const{error}=await SB.from('planos').update(c).eq('id',p.id);if(error)throw error}
  };
  /* modo prueba: los archivos quedan en este navegador */
  const mem=new Map();let dbp=null;
  const idb=()=>dbp||(dbp=new Promise((ok,no)=>{try{const r=indexedDB.open('planos_demo',1);r.onupgradeneeded=()=>r.result.createObjectStore('f',{keyPath:'id'});r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)}catch(e){no(e)}}));
  const tx=async(modo,fn)=>{try{const db=await idb();return await new Promise((ok,no)=>{const t=db.transaction('f',modo);const st=t.objectStore('f');const q=fn(st);t.oncomplete=()=>ok(q&&q.result);t.onerror=()=>no(t.error)})}catch(e){return null}};
  const todos=async()=>{const r=await tx('readonly',st=>st.getAll());return r||[...mem.values()]};
  return{
    async list(oid){return(await todos()).filter(x=>x.obra_id===oid).map(({blob,...m})=>m).sort((a,b)=>a.creado<b.creado?1:-1)},
    async upload(oid,file,meta){const row={id:String(Date.now())+Math.random().toString(36).slice(2,6),obra_id:oid,...meta,tamano:file.size,creado:new Date().toISOString()};
      const blob=await file.arrayBuffer();const ok=await tx('readwrite',st=>st.put({...row,blob}));if(ok===null)mem.set(row.id,{...row,blob});return row},
    async url(){throw new Error('demo')},
    async fuente(p){const r=(await todos()).find(x=>x.id===p.id);return{data:new Uint8Array(r.blob.slice(0))}},
    async descargar(p){const r=(await todos()).find(x=>x.id===p.id);return new Blob([r.blob],{type:'application/pdf'})},
    async remove(p){await tx('readwrite',st=>st.delete(p.id));mem.delete(p.id)},
    async update(p,c){const r=(await todos()).find(x=>x.id===p.id);if(r){Object.assign(r,c);await tx('readwrite',st=>st.put(r));if(mem.has(p.id))mem.set(p.id,r)}}
  };
})();

const SEMILLA_PRES=null;
const SEMILLA_CONTRATISTAS=[];
window.ASIS_FIN=a=>addD(a,6);
window.ASIS_SEMANA_PAGO=f=>periodo(addD(f,-1)).a;
window.ASIS_LLUV_REG=()=>({oid:S.obra,L:S.lluv||[]});
window.ASIS_LLUVIAS=()=>(S.lluv||[]).map(r=>({f:r.fecha,p:perdido(r),af:r.afectacion}));
window.ASIS_LLUVIA=()=>{const m={};(S.lluv||[]).forEach(r=>{const a=periodo(r.fecha).a;m[a]=(m[a]||0)+perdido(r)});return m};
window.ASIS_MO=async()=>{
  const rows=await DB.asistencias('2000-01-01','2999-12-31');
  const per=Object.fromEntries(S.personal.map(p=>[p.id,p]));const sem={};
  for(const r of rows){const p=per[r.personal_id];if(!p)continue;const ob=r.obra_id||p.obra_id;if(ob!==S.obra)continue;
    const a=periodo(r.fecha).a;sem[a]=sem[a]||{m:0,h:0};sem[a].m+=(Number(r.horas)||0)*costoHora(p);sem[a].h+=(Number(r.horas)||0)/(Number(S.aj.horasJornada)||9)}
  return Object.entries(sem).sort().map(([a,o])=>({a,monto:o.m,jornadas:o.h}));
};
/* ---------- arranque ---------- */
async function iniciar(session){
  if(session)S.email=session.user.email;
  document.getElementById('app').innerHTML='<main><p class="sub">Cargando…</p></main>';
  if(NUBE&&session){let pr;try{const r=await SB.from('perfiles').select('*').eq('user_id',session.user.id).maybeSingle();pr=r.error?null:(r.data||'sin')}catch(e){pr=null}
    if(pr==='sin'){document.getElementById('app').innerHTML=`<main><div class="panel" style="padding:20px;max-width:520px;margin:40px auto"><h2>Sin acceso todavía</h2><p class="sub">Tu usuario (${esc(session.user.email)}) existe pero la dirección de obra todavía no te dio acceso a ninguna obra.</p><button class="btn" data-act="salir">Cerrar sesión</button></div></main>`;return}
    if(pr&&(pr.rol==='cliente'||pr.rol==='aprobador')){window.CLI={aprobador:pr.rol==='aprobador',mods:['obra',...(pr.modulos||[]).filter(m=>['contratistas','presupuesto','planos','materiales'].includes(m))],nombre:pr.nombre||'',preview:false};document.body.classList.add('modo-cliente')}
    if(pr&&pr.rol==='equipo'){window.COL={mods:pr.modulos||[],obras:pr.obras||[],nombre:pr.nombre||''};document.body.classList.add('modo-col')}}
  /* todo lo inicial se pide a la vez (antes iba de a uno y en el celular se sumaban las esperas) */
  const[aj,obs,per,ult]=await Promise.all([DB.ajustes(),DB.obras(),DB.personal(),DB.ultimaFecha()]);
  S.aj={...AJ_DEF,...(aj||{})};
  S.obras=obs;
  let guardada=null;try{guardada=localStorage.getItem('obra_sel')}catch(e){}
  const ok=S.obras.find(o=>o.id===guardada)||S.obras.find(o=>o.activa!==false)||S.obras[0];
  S.obra=ok?ok.id:null;
  S.personal=per;S.tab='inicio';
  if(ult&&ult<periodo(hoy).a)S.ref=ult;
  render();refrescar();
}
(async()=>{
  if(NUBE){
    SB=window.supabase.createClient(SUPABASE_URL,SUPABASE_KEY);DB=backendNube(SB);
    const{data}=await SB.auth.getSession();
    if(!data.session){document.getElementById('app').innerHTML=vLogin();return}
    return iniciar(data.session);
  }
  DB=backendLocal();iniciar(null);
})();

(function(){


const OBRA={empresa:'Avaroga Arquitectura S.A',ruc:'80130705-8',obra:'Locales comerciales',direccion:'Cambyretá, Itapúa',cliente:'Vanguard S.A',superficie:'846,10 m²',firma:'Arq. Hugo Gaona'};

const gs=n=>(n<0?'−':'')+String(Math.round(Math.abs(n||0))).replace(/\B(?=(\d{3})+(?!\d))/g,'.');
const mill=n=>{const a=Math.abs(n);return (n<0?'−':'')+(a>=1e6?(a/1e6).toFixed(1).replace('.',',')+' M':gs(a))};
const pct=x=>isFinite(x)?(Math.round(x*1000)/10).toString().replace('.',',')+'%':'—';
const qf=x=>x?(Math.round(x*100)/100).toString().replace('.',','):'';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fdm=s=>s?s.slice(8,10)+'/'+s.slice(5,7)+'/'+s.slice(0,4):'';
const hoy=(()=>{const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`})();
const toast=m=>window.toast(m);

/* número a letras (guaraníes) */
function letras(n){
  n=Math.round(n);if(n===0)return 'cero';
  const U=['','uno','dos','tres','cuatro','cinco','seis','siete','ocho','nueve','diez','once','doce','trece','catorce','quince','dieciséis','diecisiete','dieciocho','diecinueve','veinte','veintiuno','veintidós','veintitrés','veinticuatro','veinticinco','veintiséis','veintisiete','veintiocho','veintinueve'];
  const D=['','','','treinta','cuarenta','cincuenta','sesenta','setenta','ochenta','noventa'];
  const C=['','ciento','doscientos','trescientos','cuatrocientos','quinientos','seiscientos','setecientos','ochocientos','novecientos'];
  const c999=x=>{if(x===100)return 'cien';const c=Math.floor(x/100),r=x%100;let s=C[c];
    if(r){s+=(s?' ':'')+(r<30?U[r]:D[Math.floor(r/10)]+(r%10?' y '+U[r%10]:''))}return s};
  const mil=x=>{const q=[];const mi=Math.floor(x/1000),re=x%1000;if(mi)q.push(mi===1?'mil':c999(mi).replace(/uno$/,'un')+' mil');if(re)q.push(c999(re));return q.join(' ')};
  const parts=[];const mm=Math.floor(n/1e6),rr=n%1e6;
  if(mm)parts.push(mm===1?'un millón':mil(mm).replace(/uno$/,'un')+' millones');
  if(rr)parts.push(mil(rr));
  const s=parts.join(' ').replace(/veintiun\b/g,'veintiún');return s.charAt(0).toUpperCase()+s.slice(1);
}


/* fechas: certificados de sábado a viernes, pago el sábado siguiente */
const pz=n=>String(n).padStart(2,'0');
const isoD=d=>`${d.getFullYear()}-${pz(d.getMonth()+1)}-${pz(d.getDate())}`;
const prs=s=>{const[a,b,c]=s.split('-').map(Number);return new Date(a,b-1,c)};
const addDay=(s,n)=>{const d=prs(s);d.setDate(d.getDate()+n);return isoD(d)};
const sabado=s=>{const d=prs(s);d.setDate(d.getDate()-((d.getDay()+1)%7));return isoD(d)};
const DSEM=['Dom','Lun','Mar','Mié','Jue','Vie','Sáb'];
const ddm=s=>s?`${DSEM[prs(s).getDay()]} ${s.slice(8,10)}/${s.slice(5,7)}`:'';
function propuestaPeriodo(){const ult=[...D.certs].reverse().find(c=>c.hasta);if(ult)return addDay(ult.hasta,1);return addDay(sabado(hoy),-7)}
/* estado */
const clon=x=>JSON.parse(JSON.stringify(x));
let ALL={contratistas:[]};let D=null;let OBRA_CARGADA=undefined,CARGANDO=false;
const guardar=()=>{if(D&&window.CDB)window.CDB.save(D).catch(()=>toast('No se pudo guardar en la base. Revisá la conexión.'))};
const S={tab:'contratistas',sel:0,cert:null,soloAvance:true,buscar:'',borrador:{},per:null};
function usar(i){S.sel=i;D=ALL.contratistas[i]||null;S.cert=null;S.borrador={};S.buscar='';S.soloAvance=true;S.per=null;S.rb=null}
async function asegurar(oid){if(CARGANDO)return;CARGANDO=true;try{ALL={contratistas:await window.CDB.list(oid)}}catch(e){ALL={contratistas:[]};toast('No se pudieron leer los contratistas')}
  OBRA_CARGADA=oid;CARGANDO=false;usar(Math.min(S.sel,Math.max(0,ALL.contratistas.length-1)));if(!D)S.tab='contratistas';render()}
function conR(c){const p=D;D=c;const r=resumen();r.alertas=controles(r);D=p;return r}

/* cálculos */
const byId=()=>Object.fromEntries(D.items.map(i=>[i.id,i]));
function acumHasta(n){ // cantidades acumuladas incluyendo certificado n
  const a={};for(const c of D.certs){if(c.n>n)continue;for(const[k,q]of Object.entries(c.pres))a[k]=(a[k]||0)+q}return a}
function montoCert(c){const I=byId();let o=0,ad=0;for(const[k,q]of Object.entries(c.pres)){const it=I[k];if(!it)continue;const m=q*it.pu;if(it.sec==='ADIC')ad+=m;else o+=m}return{o,ad,t:o+ad}}
function resumen(){
  const orig=D.items.filter(i=>i.sec==='ORIG').reduce((s,i)=>s+i.cant*i.pu,0);
  const adic=D.items.filter(i=>i.sec==='ADIC').reduce((s,i)=>s+i.cant*i.pu,0);
  const ult=D.certs.length?D.certs[D.certs.length-1].n:0;
  const ac=acumHasta(ult);const I=byId();
  let certO=0,certA=0;for(const[k,q]of Object.entries(ac)){const it=I[k];if(!it)continue;if(it.sec==='ADIC')certA+=q*it.pu;else certO+=q*it.pu}
  const desO=D.des.reduce((s,d)=>s+d.orig,0),desA=D.des.reduce((s,d)=>s+d.adic,0);
  const over=D.items.filter(i=>(ac[i.id]||0)>i.cant+1e-9).map(i=>({i,q:ac[i.id]}));
  return{orig,adic,ult,ac,certO,certA,desO,desA,over};
}

/* vistas */
function controles(R){
  const al=[];const dif=(R.desO+R.desA)-(R.certO+R.certA);
  R.over.forEach(x=>al.push(['rojo',`<b>${esc(x.i.n)} ${esc(x.i.desc)}</b><div class="sub">Certificado ${qf(x.q)} de ${qf(x.i.cant)} ${esc(x.i.unidad)} contratados: ${gs((x.q-x.i.cant)*x.i.pu)} Gs por encima del contrato.</div>`]));
  if(Math.abs(dif)>1000)al.push([dif>0?'rojo':'amarillo',`<b>${dif>0?'Se pagó más de lo certificado':'Hay certificado pendiente de pago'}</b><div class="sub">Desembolsado ${gs(R.desO+R.desA)} · certificado acumulado ${gs(R.certO+R.certA)} · diferencia ${gs(dif)}</div>`]);
  if(R.orig&&R.adic/R.orig>0.05)al.push(['amarillo',`<b>Adicionales por encima del 5% del contrato</b><div class="sub">${pct(R.adic/R.orig)} sobre el original</div>`]);
  D.items.filter(i=>i.ref_cant!=null&&(i.cant>i.ref_cant+1e-9||(i.ref_pu>0&&i.pu>i.ref_pu+0.5))).forEach(i=>al.push(['amarillo',`<b>${esc(i.n)} ${esc(i.desc)}</b><div class="sub">Contratado ${qf(i.cant)} ${esc(i.unidad)} a ${gs(i.pu)}; en el presupuesto del cliente figuran ${qf(i.ref_cant)}${i.ref_pu>0?` a ${gs(i.ref_pu)} de mano de obra. Diferencia ${gs(i.cant*i.pu-i.ref_cant*i.ref_pu)} Gs por encima de lo presupuestado al cliente.`:` ${esc(i.unidad)} (sin costo de M.O en el presupuesto). Se contrató más cantidad de la presupuestada.`}</div>`]));
  const conPrecio=new Set(D.items.filter(i=>i.pu>0).map(i=>i.rubro));const sinPrecio=D.items.filter(i=>i.sec==='ORIG'&&!i.pu&&conPrecio.has(i.rubro));
  if(sinPrecio.length)al.push(['amarillo',`<b>${sinPrecio.length} ítem${sinPrecio.length>1?'s':''} sin precio en el contrato</b><div class="sub">${sinPrecio.map(i=>esc(i.n+' '+i.desc.slice(0,36))).join(' · ')}. Si los va a hacer este contratista, conviene fijar el precio antes de empezar.</div>`]);
  return al;
}

const barra=(f,rojo)=>`<div class="mini"><div class="track"><i class="${rojo?'rojo':''}" style="width:${Math.min(100,f*100)}%"></i></div><span class="pct">${pct(f)}</span></div>`;



const n2=v=>String(Math.round((v||0)*100)/100).replace('.',',');
const fdm2=a=>a.slice(8,10)+'/'+a.slice(5,7);
async function llenarMO(){
  const el=document.getElementById('mo-total');if(!el||!window.ASIS_MO)return;
  const ll=window.ASIS_LLUVIA?window.ASIS_LLUVIA():{};
  /* 1) mano de obra pagada: solo certificados (la cuadrilla del contratista se paga por avance) */
  const sem={};const add=(a,k,v)=>{sem[a]=sem[a]||{};sem[a][k]=(sem[a][k]||0)+v};
  ALL.contratistas.forEach((c,i)=>c.des.forEach(d=>add(window.ASIS_SEMANA_PAGO(d.fecha),'c'+i,d.orig+d.adic)));
  Object.keys(ll).forEach(a=>{sem[a]=sem[a]||{}});
  const ks=Object.keys(sem).sort();
  const cols=ALL.contratistas.map((c,i)=>['c'+i,esc(c.nombre.split(' (')[0])+'<br><span class="sub">'+esc(c.tipo.replace('Mano de obra · ',''))+'</span>']);
  const tot={};let gran=0,llT=0;
  const filas=ks.map(a=>{let t=0;const tds=cols.map(([k])=>{const v=sem[a][k]||0;t+=v;tot[k]=(tot[k]||0)+v;return `<td class="n">${v?gs(v):'—'}</td>`}).join('');gran+=t;const l=ll[a]||0;llT+=l;
    return `<tr><td class="num">${fdm2(a)} – ${fdm2(window.ASIS_FIN(a))}</td><td class="n">${l?n2(l):'—'}</td>${tds}<td class="n"><b>${gs(t)}</b></td></tr>`}).join('');
  el.innerHTML=`<div class="bar between" style="padding:12px 14px;border-bottom:1px solid var(--line)"><h3>Mano de obra pagada</h3><span class="sub">Pagos por certificado, semana a semana</span></div>
  <div class="tw"><table><thead><tr><th>Semana</th><th class="n">Días perdidos<br><span class="sub">por lluvia</span></th>${cols.map(([,t])=>`<th class="n">${t}</th>`).join('')}<th class="n">Total</th></tr></thead>
  <tbody>${filas||`<tr><td colspan="${cols.length+3}" class="sub">Sin pagos todavía.</td></tr>`}</tbody>
  <tfoot><tr><td>Total</td><td class="n">${n2(llT)}</td>${cols.map(([k])=>`<td class="n">${gs(tot[k]||0)}</td>`).join('')}<td class="n">${gs(gran)}</td></tr></tfoot></table></div>`;
  const cr=document.getElementById('cruce');if(cr)cr.innerHTML=await cruceHTML();
}
/* 2) análisis cruzado: certificado del contratista vs. costo de su cuadrilla según asistencia */
async function cruceHTML(){
  const ci=ALL.contratistas.findIndex(c=>c.cuadrilla);if(ci<0||!window.ASIS_MO)return'';
  const c=ALL.contratistas[ci];const propio=await window.ASIS_MO();const ll=window.ASIS_LLUVIA?window.ASIS_LLUVIA():{};
  const prev=D;D=c;const certs=c.certs.map(x=>{const d=c.des.find(p=>p.cert===x.n);return{n:x.n,desde:x.desde||null,f:(d&&d.fecha)||x.fecha||null,m:montoCert(x).t}});D=prev;
  const W={};const g=a=>W[a]=W[a]||{h:0,costo:0,cert:0,ns:[]};
  propio.forEach(w=>{const o=g(w.a);o.h+=w.jornadas;o.costo+=w.monto});
  certs.forEach(x=>{const k=x.desde||(x.f&&window.ASIS_SEMANA_PAGO(x.f));if(!k)return;const o=g(k);o.cert+=x.m;o.ns.push(x.n)});
  const ks=Object.keys(W).sort();let T={h:0,costo:0,cert:0,certCon:0,costoCon:0};
  const est=r=>r==null?'':r<1?'rojo':r>2?'amarillo':'verde';
  const filas=ks.map(a=>{const o=W[a];T.h+=o.h;T.costo+=o.costo;T.cert+=o.cert;if(o.costo&&o.cert){T.certCon+=o.cert;T.costoCon+=o.costo}
    const r=o.costo&&o.cert?o.cert/o.costo:null;const l=ll[a]||0;
    return `<tr><td class="num">${fdm2(a)} – ${fdm2(window.ASIS_FIN(a))}</td><td class="n">${l?n2(l):'—'}</td><td class="n">${o.h?n2(o.h):'—'}</td><td class="n">${o.costo?gs(o.costo):'—'}</td>
      <td class="n">${o.cert?gs(o.cert):'—'}${o.ns.length?` <span class="sub">N°${o.ns.join(', ')}</span>`:''}</td><td class="n">${o.costo&&o.cert?gs(o.cert-o.costo):'—'}</td>
      <td class="n">${r==null?`<span class="sub">${o.cert?'sin asistencia':'sin certificado'}</span>`:`<i class="dot ${est(r)}"></i> ${n2(r)}`}</td></tr>`}).join('');
  const R=T.costoCon?T.certCon/T.costoCon:null;
  const msg=R==null?'Todavía no hay semanas con asistencia y certificado para comparar.'
    :R<1?`El certificado no alcanza a cubrir el costo de la cuadrilla: el contratista estaría perdiendo plata. Riesgo de que baje el ritmo, abandone o reclame.`
    :R>2?`El certificado más que duplica el costo de la cuadrilla. Revisá que las cantidades medidas coincidan con lo hecho en obra.`
    :`Relación normal: el certificado cubre el costo de la cuadrilla y deja un margen razonable al contratista.`;
  return `<div class="bar between" style="padding:12px 14px;border-bottom:1px solid var(--line)"><h3>Análisis cruzado · ${esc(c.nombre)} vs. su cuadrilla</h3><span class="sub">Se paga por avance; la asistencia sirve para controlar</span></div>
  <div class="kpis" style="padding:12px 14px">
    <div class="kpi"><small>Certificado por cada Gs 1 de cuadrilla</small><b>${R==null?'—':n2(R)}</b><em>semanas con asistencia y certificado</em></div>
    <div class="kpi"><small>Costo de la cuadrilla</small><b>${mill(T.costo)}</b><em>${n2(T.h)} jornadas según asistencia</em></div>
    <div class="kpi"><small>Certificado al contratista</small><b>${mill(T.cert)}</b><em>margen estimado del contratista ${mill(T.certCon-T.costoCon)}</em></div>
  </div>
  <div class="alerta" style="border-top:1px solid var(--line)"><i class="dot ${est(R)||'verde'}"></i><div>${msg}</div></div>
  <div class="tw"><table><thead><tr><th>Semana</th><th class="n">Días perdidos<br><span class="sub">por lluvia</span></th><th class="n">Jornadas<br><span class="sub">cuadrilla</span></th><th class="n">Costo cuadrilla<br><span class="sub">según asistencia</span></th><th class="n">Certificado</th><th class="n">Diferencia</th><th class="n">Cert. ÷ cuadrilla</th></tr></thead>
  <tbody>${filas}</tbody>
  <tfoot><tr><td>Total</td><td></td><td class="n">${n2(T.h)}</td><td class="n">${gs(T.costo)}</td><td class="n">${gs(T.cert)}</td><td class="n">${gs(T.cert-T.costo)}</td><td class="n">${R==null?'':n2(R)}</td></tr></tfoot></table></div>
  <p class="sub" style="padding:0 14px 12px">Costo cuadrilla = horas cargadas × costo hora de cada persona. Cada certificado se compara con su período (sábado a viernes) y se paga el sábado siguiente. Verde entre 1 y 2; rojo si el certificado no cubre la cuadrilla; amarillo si la supera más del doble.</p>`;
}

/* ===== Importar contratista desde Excel (presupuesto de M.O, certificados y desembolsos) ===== */
let CI=null; // {archivo,hojas:[{nombre,tipo,n}],base,nombre,tipo,conCerts,res}
const ciNz=x=>String(x??'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/\s+/g,' ').trim();
const ciTitulo=s=>String(s||'').toLowerCase().replace(/(^|[\s(/-])([a-zñáéíóú])/g,(m,a,b)=>a+b.toUpperCase()).trim();
function ciCelda(ws,r,c){const x=ws[XLSX.utils.encode_cell({r,c})];return x||null}
function ciTxt(ws,r,c){const x=ciCelda(ws,r,c);if(!x||x.t==='e'||x.v==null)return '';return String(x.t==='n'&&x.w?x.w:x.v).trim()}
function ciNum(ws,r,c){const x=ciCelda(ws,r,c);if(!x||x.t==='e'||x.v==null||x.v==='')return null;if(typeof x.v==='number')return x.v;const t=String(x.v).trim();if(!t||!/\d/.test(t))return null;return window.numES(t.replace(/\s|gs\.?|₲/gi,''))}
function ciNumero(ws,r,c){ // N° del ítem tal como se ve (1.10 no debe volverse 1.1)
  const x=ciCelda(ws,r,c);if(!x||x.v==null)return '';if(x.t==='n'){const w=String(x.w||x.v).trim();return /^[\d.,]+$/.test(w)?w.replace(',','.'):String(x.v)}return String(x.v).trim()}
/* columnas de precio: en un presupuesto de cliente hay costo material, costo M.O, costo unitario y precio unitario; al contratista le corresponde la M.O */
const ciEsMO=t=>/m\.? ?(de )?o(bra)?\b|mano de obra|\bmo\b/.test(t);
function ciEncabezado(ws,desde,hasta,pref){
  for(let r=desde;r<=hasta;r++){let cD=-1,cC=-1,cU=-1,cN=-1;const precios=[],totales=[];
    for(let c=0;c<=24;c++){const t=ciNz(ciTxt(ws,r,c));if(!t)continue;
      if(cD<0&&/rubro|descrip|detalle|concepto/.test(t))cD=c;else if(cU<0&&/^unid|^u\.?$|^und|^um$/.test(t))cU=c;else if(cC<0&&/^cant/.test(t))cC=c;
      else if(/total|importe|monto|^t\. /.test(t))totales.push({c,t});
      else if(/unit|^p\.? ?u\.?$|^costo|^precio/.test(t))precios.push({c,t});
      else if(cN<0&&/^n|^item|^it\.?$/.test(t))cN=c}
    if(cD<0||cC<0||!precios.length)continue;
    const elegir=()=>{if(pref!=null){const x=precios.find(p=>p.c===pref);if(x)return x}
      return precios.find(p=>ciEsMO(p.t))||precios.find(p=>/precio unit|^p\.? ?u/.test(p.t))||precios.find(p=>/unit/.test(p.t))||precios[0]};
    const P=elegir();const mo=ciEsMO(P.t);
    const T=mo?(totales.find(x=>ciEsMO(x.t))):(/costo/.test(P.t)&&!/unit/.test(P.t)?null:(totales.find(x=>/precio total/.test(x.t))||totales.find(x=>!ciEsMO(x.t)&&!/material|^t\. /.test(x.t))));
    return{r,cN:cN>=0?cN:(cD>0?cD-1:-1),cD,cU,cC,cP:P.c,cT:T?T.c:-1,precios:precios.map(p=>({c:p.c,t:ciTxt(ws,r,p.c)})),mo}}
  return null}
function ciLeerHoja0(ws,pref){
  const R=XLSX.utils.decode_range(ws['!ref']||'A1');const H=ciEncabezado(ws,R.s.r,Math.min(R.e.r,40),pref);if(!H)return null;
  let cPres=-1,cAnt=-1;
  for(let r=H.r;r<=Math.min(R.e.r,H.r+12)&&cPres<0;r++)for(let c=Math.max(H.cP,H.cT)+1;c<=Math.max(H.cP,H.cT)+10;c++){const t=ciNz(ciTxt(ws,r,c));if(t==='presente'&&cPres<0){cPres=c}if(t==='anterior'&&cAnt<0)cAnt=c}
  const items=[];let rubro='',sector='',sec='ORIG',totalHoja=null,totalAdic=null;
  for(let r=H.r+1;r<=R.e.r;r++){
    const n=ciNumero(ws,r,H.cN>=0?H.cN:H.cD),d=ciTxt(ws,r,H.cD),u=H.cU>=0?ciTxt(ws,r,H.cU):'';
    const nN=ciNz(H.cN>=0?n:''),nD=ciNz(d);
    if(/^(n|n°|item)$/.test(nN)&&/rubro|descrip/.test(nD))continue; // encabezado repetido
    if(nN==='adicionales'||(nD==='adicionales'&&!u)){sec='ADIC';rubro='ADICIONALES';sector='';continue}
    if(/^(sub ?total|total)/.test(nN)||/^(sub ?total|total)/.test(nD)){
      if(/^total/.test(nN)||/^total/.test(nD)){const v=ciNum(ws,r,H.cT>=0?H.cT:H.cP+1);if(v!=null){if(sec==='ORIG'&&totalHoja==null)totalHoja=v}}continue}
    const cant=ciNum(ws,r,H.cC);let pu=ciNum(ws,r,H.cP);const tot=H.cT>=0?ciNum(ws,r,H.cT):null;
    if(!d&&!n){if(sec==='ADIC'&&totalAdic==null){const v=ciNum(ws,r,H.cT>=0?H.cT:H.cP+1);if(v!=null&&items.some(i=>i.sec==='ADIC'))totalAdic=v}continue}
    if(!d)continue;
    const esItem=(cant!=null&&cant!==0)||(!!u&&(cant!=null||pu!=null));
    if(!esItem){
      if(sec==='ADIC')continue;
      if(/^\d+$/.test(n)){rubro=n+'. '+d.replace(/\s+/g,' ').trim();sector=''}
      else if(!u&&d.length<60)sector=ciTitulo(d);
      continue}
    const nn=n.replace(/\s/g,'');
    const it={sec,rubro:rubro||(sec==='ADIC'?'ADICIONALES':'GENERAL'),sector:sec==='ADIC'?'':sector,n:nn,desc:d.replace(/\s+/g,' ').trim(),unidad:u,cant:cant||0,pu:pu||0};
    if(tot!=null&&cant&&Math.abs(cant*(pu||0)-tot)>1){it.pu=tot/cant;it.ajPu=true}
    if(cPres>=0)it.pres=ciNum(ws,r,cPres)||0;if(cAnt>=0)it.ant=ciNum(ws,r,cAnt)||0;
    items.push(it)}
  let nombre='',certN=null;
  for(let r=R.s.r;r<H.r;r++)for(let c=0;c<=6;c++){const t=ciTxt(ws,r,c);if(!t)continue;
    const m=t.match(/^\s*(profesional|contratista|sub ?contratista|responsable)\s*:\s*(.+)$/i);if(m&&!nombre)nombre=ciTitulo(m[2].replace(/\s+/g,' '));
    const k=t.match(/cert\w*\s*n[°ºo.]*\s*(\d+)/i);if(k&&certN==null)certN=+k[1]}
  /* columna de precio que usan las fórmulas de montos del certificado (ej. =O11*K11) */
  let cForm=null;
  if(cPres>=0){let cM=-1;for(let r=H.r;r<=Math.min(R.e.r,H.r+12)&&cM<0;r++)for(let c=cPres+1;c<=cPres+12;c++)if(ciNz(ciTxt(ws,r,c))==='presente'){cM=c;break}
    if(cM>=0){const cnt={};for(let r=H.r+1;r<=Math.min(R.e.r,H.r+80);r++){const x=ciCelda(ws,r,cM);if(!x||!x.f)continue;
      (x.f.match(/\$?([A-Z]{1,3})\$?\d+/g)||[]).forEach(ref=>{const col=XLSX.utils.decode_col(ref.replace(/[$\d]/g,''));if(col!==cPres&&H.precios.some(p=>p.c===col))cnt[col]=(cnt[col]||0)+1})}
      const best=Object.entries(cnt).sort((a,b)=>b[1]-a[1])[0];if(best)cForm=+best[0]}}
  return{items,cPres,cAnt,nombre,certN,totalHoja,totalAdic,precios:H.precios,cP:H.cP,mo:H.mo,cForm}}
function ciLeerHoja(ws,pref){
  let L=ciLeerHoja0(ws,pref);if(!L||pref!=null)return L;
  if(L.cForm!=null&&L.cForm!==L.cP){const L2=ciLeerHoja0(ws,L.cForm);if(L2){L2.porFormula=true;return L2}}
  if(L.cForm!=null){L.porFormula=true;return L}
  return L}
function ciDesembolsos(ws){
  const R=XLSX.utils.decode_range(ws['!ref']||'A1');
  for(let r=R.s.r;r<=R.e.r;r++){let cS=-1,cF=-1,cO=-1,cA=-1,cT=-1;
    for(let c=0;c<=14;c++){const t=ciNz(ciTxt(ws,r,c));if(!t)continue;
      if(/^sem/.test(t))cS=c;else if(/^fecha/.test(t))cF=c;else if(/desembolso.*orig/.test(t))cO=c;else if(/desembolso.*adic/.test(t))cA=c;else if(/desembolso.*total|^desembolso$|^monto|^importe/.test(t))cT=c}
    if(cF<0||(cO<0&&cT<0))continue;
    const out=[];
    for(let q=r+1;q<=R.e.r;q++){const x=ciCelda(ws,q,cF);if(!x||x.v==null||x.v==='')continue;
      let f=null;if(x.v instanceof Date)f=x.v;else if(typeof x.v==='number'){const p=XLSX.SSF.parse_date_code(x.v);if(p)f=new Date(p.y,p.m-1,p.d)}
      else{const m=String(x.v).match(/(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{2,4})/);if(m)f=new Date(+(m[3].length===2?'20'+m[3]:m[3]),+m[2]-1,+m[1])}
      if(!f||isNaN(f))continue;
      const o=cO>=0?(ciNum(ws,q,cO)||0):(ciNum(ws,q,cT)||0),a=cA>=0?(ciNum(ws,q,cA)||0):0;if(!o&&!a)continue;
      const fecha=f.getFullYear()+'-'+String(f.getMonth()+1).padStart(2,'0')+'-'+String(f.getDate()).padStart(2,'0');
      out.push({sem:cS>=0?(ciNum(ws,q,cS)||out.length+1):out.length+1,fecha,orig:o,adic:a,total:o+a})}
    return out}
  return[]}
function ciTipo(hoja,items,nombre){
  const limpiar=x=>{let t=ciNz(x).replace(/\.xlsx?$|\.xlsm$/,'').replace(/[_]+/g,' ').replace(/presupuesto|certificado|cert\.?|planilla|contrato|n[°º]?\s*\d+|m\.?\s?o\.?(?=\s|$)|\bmo\b|mano de obra|copia|final|version|nuevo|actualizad\w*|revisad\w*/g,' ').replace(/[^a-zñ ]/g,' ');ciNz(nombre||'').split(' ').filter(w=>w.length>2).forEach(w=>{t=t.replace(new RegExp('\\b'+w+'\\b','g'),' ')});return t.replace(/\b(de|del|la|el|y|para)\b/g,' ').replace(/\s+/g,' ').trim()};
  let t=limpiar(CI.archivo||'');if(!t||t.length<3)t=limpiar(hoja);
  if((!t||t.length<3)&&new Set(items.filter(i=>i.sec==='ORIG'&&i.pu).map(i=>i.rubro)).size>=4)t='obra civil';
  if(!t||t.length<3){const c={};items.filter(i=>i.sec==='ORIG').forEach(i=>{const r=i.rubro.replace(/^\d+\.\s*/,'');c[r]=(c[r]||0)+i.cant*i.pu});const top=Object.entries(c).sort((a,b)=>b[1]-a[1])[0];t=top?ciNz(top[0]).replace(/\(.*\)/,'').trim():''}
  return 'Mano de obra'+(t?' · '+t:'')}
/* relación con el presupuesto de la obra: mismo rubro y misma descripción, o mismo N°, o misma unidad y cantidad */
function ciVincular(items){
  const P=CI.pres&&CI.pres.items||[];const out={hay:P.length>0,ok:0,total:0,sin:[],mas:[]};if(!P.length)return out;
  const d=t=>ciNz(t).replace(/[^a-z0-9]+/g,' ').trim();const rn=r=>String(r||'').split('.')[0].trim();
  const tok=t=>new Set(d(t).split(' ').filter(w=>w.length>2||/\d/.test(w)));const jac=(a,b)=>{let n=0;a.forEach(w=>{if(b.has(w))n++});return a.size+b.size?n/(a.size+b.size-n):0};
  const uni=u=>{const x=d(u).replace(/ /g,'');return /^(u|un|und|unid|unidad|unidades|pza|pieza)$/.test(x)?'un':/^(gl|global|glb)$/.test(x)?'gl':/^m2|^m²/.test(x)?'m2':/^m3/.test(x)?'m3':/^(ml|m|mts|metro)$/.test(x)?'ml':x};
  const PT=P.map(p=>({p,t:tok(p.desc),d:d(p.desc),u:uni(p.unidad)}));const usados=new Set();
  const puntaje=(it,x)=>{if(x.d===d(it.desc))return 200+(Math.abs(x.p.cant-it.cant)<1e-6?5:0);const j=jac(tok(it.desc),x.t);
    const mc=Math.abs(x.p.cant-it.cant)<1e-6&&it.cant;return j*70+(x.u===uni(it.unidad)?15:0)+(mc?(it.cant===1?10:30):0)+(it.n&&String(x.p.n).trim()===it.n&&j>=0.3?10:0)};
  items.filter(i=>i.sec==='ORIG').forEach(it=>{out.total++;
    const cs=PT.filter(x=>rn(x.p.rubro)===rn(it.rubro)&&!usados.has(x.p.id)).map(x=>({x,s:puntaje(it,x)})).sort((a,b)=>b.s-a.s);
    const best=cs[0],seg=cs[1];
    if(best&&best.s>=45&&(!seg||best.s-seg.s>=8||best.s>=200)){const p=best.x.p;usados.add(p.id);out.ok++;it.ref_cant=p.cant;it.ref_pu=p.mo||null;it.ref_n=p.n;
      if(it.cant>p.cant+1e-9||(p.mo&&it.pu>p.mo+0.5))out.mas.push(it)}
    else out.sin.push(it)});
  return out}
function ciAnalizar(){
  const wb=CI.wb;const certH=[],presH=[];let desH=null;
  wb.SheetNames.forEach(nm=>{const ws=wb.Sheets[nm];const z=ciNz(nm);
    if(/desembols|pagos/.test(z)){desH=nm;return}
    const L=ciLeerHoja(ws,(nm===CI.base||CI.base==='@cert')?CI.colPu:null);if(!L||!L.items.length)return;
    if(/certif|\bcert\b/.test(z)||(L.cPres>=0&&L.items.some(i=>i.pres||i.ant))){const m=nm.match(/(\d+)\s*$/)||nm.match(/n[°º]?\s*(\d+)/i);certH.push({nm,L,n:L.certN||(m?+m[1]:certH.length+1)})}
    else presH.push({nm,L})});
  certH.sort((a,b)=>a.n-b.n);
  CI.opciones=[...(certH.length?[{v:'@cert',t:`Último certificado (${certH[certH.length-1].nm.trim()})`}]:[]),...presH.map(p=>({v:p.nm,t:p.nm.trim()}))];
  if(CI.base==null){const mo=presH.find(p=>/\bm\.?\s?o\b|mano de obra/i.test(p.nm));CI.base=certH.length?'@cert':(mo||presH.slice().sort((a,b)=>b.L.items.filter(i=>i.pu).length-a.L.items.filter(i=>i.pu).length)[0]||{nm:null}).nm}
  const B=CI.base==='@cert'?certH[certH.length-1]:presH.find(p=>p.nm===CI.base);
  if(!B){CI.res=null;return}
  let k=0;const items=B.L.items.map(i=>({id:'x'+(++k),sec:i.sec,rubro:i.rubro,sector:i.sector,n:i.n,desc:i.desc,unidad:i.unidad,cant:i.cant,pu:i.pu}));
  const vin=ciVincular(items);
  const clave=i=>i.sec+'|'+i.n+'|'+ciNz(i.desc).slice(0,50);const porClave={};items.forEach(i=>{porClave[clave(i)]=porClave[clave(i)]||i.id});
  const porN={};items.forEach(i=>{const c=i.sec+'|'+i.n;porN[c]=porN[c]===undefined?i.id:null});
  const buscar=i=>porClave[clave(i)]||(i.n&&porN[i.sec+'|'+i.n])||null;
  const certs=[];let sueltos=0;const CI_corr=new Set();
  if(certH.length){
    /* acumulado que declara cada hoja (anterior + presente); si una hoja vieja suma de más y la siguiente lo corrige, manda la última */
    const pasos=[];const prim=certH[0];
    const antP={};prim.L.items.forEach(i=>{if(i.ant){const id=buscar(i);if(id)antP[id]=(antP[id]||0)+i.ant}});
    if(Object.keys(antP).length&&prim.n>1)pasos.push({n:prim.n-1,acum:antP,acumulado:true});
    let run={...antP};
    certH.forEach(h=>{const ac={};const tieneAnt=h.L.cAnt>=0;const vistos=new Set();
      h.L.items.forEach(i=>{const id=buscar(i);if(!id){if(i.pres)sueltos++;return}vistos.add(id);ac[id]=(ac[id]||0)+(tieneAnt?(i.ant||0)+(i.pres||0):(i.pres||0))});
      if(!tieneAnt)Object.keys(run).forEach(k=>{ac[k]=(ac[k]||0)+run[k]});
      Object.keys(run).forEach(k=>{if(!vistos.has(k)&&ac[k]==null)ac[k]=run[k]});
      run=ac;if(!pasos.some(p=>p.n===h.n))pasos.push({n:h.n,acum:ac})});
    const ids=new Set(pasos.flatMap(p=>Object.keys(p.acum)));let tope={};
    for(let j=pasos.length-1;j>=0;j--){const a=pasos[j].acum;const m={};ids.forEach(k=>{const v=a[k]||0;const t=j===pasos.length-1?v:Math.min(v,tope[k]);if(t<v-1e-9)CI_corr.add(k);m[k]=t});pasos[j].aj=m;tope=m}
    let prev={};pasos.forEach(p=>{const pres={};ids.forEach(k=>{const d=(p.aj[k]||0)-(prev[k]||0);if(Math.abs(d)>1e-9)pres[k]=Math.round(d*1e6)/1e6});prev=p.aj;if(Object.keys(pres).length)certs.push({n:p.n,fecha:null,desde:null,hasta:null,pres,acumulado:!!p.acumulado})})}
  const des=desH?ciDesembolsos(wb.Sheets[desH]):[];
  des.forEach((d,i)=>{const c=certs.find(x=>x.n===d.sem)||certs[i];if(c){d.cert=c.n;if(!c.fecha)c.fecha=d.fecha}else d.cert=null});
  const nombre=(certH.concat(presH).map(h=>h.L.nombre).find(Boolean))||'';
  if(!CI.nombreTocado)CI.nombre=nombre;if(!CI.tipoTocado)CI.tipo=ciTipo(B.nm,items,CI.nombre);
  CI.res={hoja:B.nm,vin,precios:B.L.precios||[],cP:B.L.cP,mo:B.L.mo,porFormula:!!B.L.porFormula,items,certs,des,sueltos,corr:[...CI_corr].map(k=>items.find(i=>i.id===k)).filter(Boolean),ajPu:B.L.items.filter(i=>i.ajPu).length,totalHoja:B.L.totalHoja,totalAdic:B.L.totalAdic,nCertH:certH.length,desH}}
function ciMonto(R){const I=Object.fromEntries(R.items.map(i=>[i.id,i]));let o=0,a=0;R.certs.forEach(c=>Object.entries(c.pres).forEach(([k,q])=>{const it=I[k];if(it){if(it.sec==='ADIC')a+=q*it.pu;else o+=q*it.pu}}));return{o,a}}
function ciRelacion(R){const V=R.vin;
  if(!V.hay)return `<div class="alerta"><i class="dot amarillo"></i><div><b>Esta obra no tiene presupuesto cargado</b><div class="sub">Los ítems se importan igual, pero no se pueden comparar con lo presupuestado al cliente ni sumar al avance del cliente hasta que cargues el presupuesto.</div></div></div>`;
  const lst=a=>a.slice(0,10).map(i=>esc(i.n+' '+i.desc.slice(0,38))).join(' · ')+(a.length>10?` y ${a.length-10} más`:'');
  return `<div class="alerta"><i class="dot ${V.sin.length?'amarillo':'verde'}"></i><div><b>Relación con el presupuesto de la obra: ${V.ok} de ${V.total} ítems vinculados</b><div class="sub">${V.sin.length?`Sin vincular: ${lst(V.sin)}. Esos ítems no suman al avance del cliente hasta que los vincules en Presupuesto → Avance al cliente.`:'Cada ítem tiene su par en el presupuesto (mismo rubro y descripción, N° o cantidad).'}</div></div></div>
  ${V.mas.length?`<div class="alerta"><i class="dot amarillo"></i><div><b>${V.mas.length} ítem${V.mas.length>1?'s':''} por encima del presupuesto</b><div class="sub">Cantidad o precio de M.O mayor a lo presupuestado al cliente: ${lst(V.mas)}.</div></div></div>`:''}`}
function vImpContr(){
  if(!CI)return `<div class="panel ci-panel" style="padding:14px 16px;display:flex;gap:12px;align-items:center;justify-content:space-between;flex-wrap:wrap">
    <div><h3 style="margin:0">Importar contratista desde Excel</h3><div class="sub">Subí la planilla de presupuesto de mano de obra (o sus certificados). Se crea el contratista con sus ítems y, si los trae, los certificados y pagos ya hechos. Después todo se maneja desde acá.</div></div>
    <label class="btn primary" style="cursor:pointer">Elegir Excel<input type="file" id="c-imp" accept=".xlsx,.xls,.xlsm" hidden></label></div>`;
  const R=CI.res;
  if(!R)return `<div class="panel ci-panel" style="padding:16px"><h3>No encontré ítems en ${esc(CI.archivo)}</h3><p class="sub">La hoja tiene que tener una fila de títulos con N°, RUBROS (o DESCRIPCIÓN), UNIDAD, CANTIDAD y PRECIO UNIT.</p><button class="btn" data-cimp="cancelar">Cerrar</button></div>`;
  const O=R.items.filter(i=>i.sec==='ORIG'),A=R.items.filter(i=>i.sec==='ADIC');
  const tO=O.reduce((s,i)=>s+i.cant*i.pu,0),tA=A.reduce((s,i)=>s+i.cant*i.pu,0);const M=ciMonto(R);
  const pagos=R.des.reduce((s,d)=>s+d.total,0);
  const rub={};O.forEach(i=>{rub[i.rubro]=rub[i.rubro]||{n:0,t:0};rub[i.rubro].n++;rub[i.rubro].t+=i.cant*i.pu});
  const cuadra=R.totalHoja!=null?Math.abs(R.totalHoja-tO)<=Math.max(5,tO*1e-6):null;
  const repe=ALL.contratistas.some(c=>ciNz(c.nombre)===ciNz(CI.nombre));
  const usaCerts=CI.conCerts&&(R.certs.length||R.des.length);
  return `<div class="panel ci-panel" style="padding:0">
  <div class="bar between" style="padding:12px 16px;border-bottom:1px solid var(--line)"><div><h3 style="margin:0">Revisá antes de crear</h3><div class="sub">${esc(CI.archivo)}</div></div><button class="btn ghost sm" data-cimp="cancelar">Cancelar</button></div>
  <div class="form" style="padding:14px 16px;border-bottom:1px solid var(--line)">
    <label>Nombre del contratista<input id="ci-nom" value="${esc(CI.nombre)}" placeholder="Nombre y apellido"></label>
    <label class="wide">Trabajo<input id="ci-tipo" value="${esc(CI.tipo)}"></label>
    ${R.precios.length>1?`<label class="wide">Precio del contratista<select id="ci-pu">${R.precios.map(p=>`<option value="${p.c}" ${p.c===R.cP?'selected':''}>${esc(p.t)}</option>`).join('')}</select></label>`:''}
    ${CI.opciones.length>1?`<label class="wide">Leer ítems de<select id="ci-hoja">${CI.opciones.map(o=>`<option value="${esc(o.v)}" ${o.v===CI.base?'selected':''}>${esc(o.t)}</option>`).join('')}</select></label>`:''}
  </div>
  ${repe?`<div class="alerta"><i class="dot amarillo"></i><div><b>Ya hay un contratista con ese nombre en esta obra.</b><div class="sub">Si lo creás, quedan los dos. Cambiá el nombre si es otro contrato.</div></div></div>`:''}
  <div class="kpis" style="padding:14px 16px">
    <div class="kpi"><small>Contrato original</small><b>${mill(tO)}</b><em>${O.length} ítems · ${O.filter(i=>!i.pu).length?O.filter(i=>!i.pu).length+' sin precio':'todos con precio'}</em></div>
    <div class="kpi"><small>Adicionales</small><b>${mill(tA)}</b><em>${A.length} ítems</em></div>
    <div class="kpi"><small>Certificados</small><b>${R.certs.length}</b><em>${R.certs.length?'Certificado '+mill(M.o+M.a):'Ninguno en la planilla'}</em></div>
    <div class="kpi"><small>Pagos</small><b>${R.des.length}</b><em>${R.des.length?'Pagado '+mill(pagos):'Ninguno en la planilla'}</em></div>
  </div>
  ${cuadra!=null?`<div class="alerta"><i class="dot ${cuadra?'verde':'amarillo'}"></i><div><b>${cuadra?'El total coincide con la planilla':'El total no coincide con la planilla'}</b><div class="sub">Suma de ítems ${gs(tO)} · total de la planilla ${gs(R.totalHoja)}${cuadra?'':' · revisá ítems con precio o cantidad en celdas combinadas'}</div></div></div>`:''}
  ${R.precios.length>1?`<div class="alerta"><i class="dot ${R.mo||R.porFormula?'verde':'amarillo'}"></i><div><b>${R.porFormula?'Se toma el precio con el que la planilla calcula los certificados':R.mo?'Se toma el costo de mano de obra':'Revisá qué precio se toma'}</b><div class="sub">La planilla tiene varias columnas de precio (${R.precios.map(p=>esc(p.t)).join(' · ')}). Se está usando <b>${esc((R.precios.find(p=>p.c===R.cP)||{}).t||'')}</b>; cambialo arriba si corresponde otro.</div></div></div>`:''}
  ${ciRelacion(R)}
  ${R.ajPu?`<div class="alerta"><i class="dot verde"></i><div><b>${R.ajPu} ítem${R.ajPu>1?'s':''} con precio total redondeado en la planilla</b><div class="sub">Se respetó el precio total del contrato (el unitario queda con decimales).</div></div></div>`:''}
  ${R.corr.length&&CI.conCerts?`<div class="alerta"><i class="dot amarillo"></i><div><b>Certificados viejos corregidos por el último</b><div class="sub">${R.corr.map(i=>esc(i.n+' '+i.desc.slice(0,40))).join(' · ')}: un certificado anterior sumaba más de lo que después arrastra la planilla. Se tomó lo del último certificado.</div></div></div>`:''}
  ${R.sueltos?`<div class="alerta"><i class="dot amarillo"></i><div><b>${R.sueltos} renglones de certificados no coinciden con ningún ítem</b><div class="sub">No se suman. Pasa cuando un certificado viejo tiene ítems que después se renumeraron.</div></div></div>`:''}
  ${R.certs.length||R.des.length?`<label style="display:flex;gap:8px;align-items:center;padding:10px 16px;border-top:1px solid var(--line)"><input type="checkbox" id="ci-certs" ${CI.conCerts?'checked':''}> Traer también ${[R.certs.length?R.certs.length+' certificados'+(R.certs.some(c=>c.acumulado)?' (el primero junta lo anterior)':''):'',R.des.length?R.des.length+' pagos':''].filter(Boolean).join(' y ')}</label>`:''}
  <div class="tw" style="max-height:340px;overflow:auto;border-top:1px solid var(--line)"><table><thead><tr><th>Rubro</th><th class="n">Ítems</th><th class="n">Monto</th></tr></thead>
    <tbody>${Object.entries(rub).map(([r,x])=>`<tr><td>${esc(r)}</td><td class="n">${x.n}</td><td class="n">${gs(x.t)}</td></tr>`).join('')}${A.length?`<tr><td>ADICIONALES</td><td class="n">${A.length}</td><td class="n">${gs(tA)}</td></tr>`:''}</tbody></table></div>
  <div class="bar" style="padding:12px 16px;border-top:1px solid var(--line);justify-content:flex-end;gap:8px"><button class="btn" data-cimp="cancelar">Cancelar</button><button class="btn primary" data-cimp="crear" ${O.length+A.length?'':'disabled'}>Crear contratista${usaCerts?' con certificados':''}</button></div>
  </div>`}
async function ciArchivo(file){
  let pres=null;try{pres=window.PDB?await window.PDB.get(OBRA_CARGADA):null}catch(e){}
  try{const wb=XLSX.read(await file.arrayBuffer(),{type:'array',cellDates:true});CI={archivo:file.name,wb,base:null,colPu:null,conCerts:true,nombre:'',tipo:'',pres};ciAnalizar()}
  catch(e){CI=null;toast('No se pudo leer el Excel');return}
  render();const p=document.querySelector('#cert-root .ci-panel');if(p)p.scrollIntoView({block:'start',behavior:'smooth'})}
function ciCrear(){
  const R=CI.res;if(!R)return;const nombre=(CI.nombre||'').trim();if(!nombre){toast('Poné el nombre del contratista');const e=document.getElementById('ci-nom');if(e)e.focus();return}
  const uid=()=>crypto.randomUUID?crypto.randomUUID():'i'+Date.now()+Math.random().toString(36).slice(2,7);
  const mapa={};const items=R.items.map(i=>{const id=uid();mapa[i.id]=id;return{...i,id}});
  const traer=CI.conCerts;
  const certs=traer?R.certs.map(c=>({n:c.n,fecha:c.fecha||null,desde:null,hasta:null,pres:Object.fromEntries(Object.entries(c.pres).map(([k,q])=>[mapa[k],q]))})):[];
  const des=traer?R.des.map(d=>({...d})):[];
  ALL.contratistas.push({id:(crypto.randomUUID?crypto.randomUUID():'c'+Date.now()),obra_id:OBRA_CARGADA,nombre,tipo:(CI.tipo||'Mano de obra').trim(),cuadrilla:false,items,certs,des});
  CI=null;usar(ALL.contratistas.length-1);S.tab='contrato';guardar();render();window.scrollTo(0,0);
  toast(`${nombre} creado con ${items.length} ítems${certs.length?' y '+certs.length+' certificados':''}`)}
document.addEventListener('change',async e=>{if(!document.getElementById('cert-root'))return;const t=e.target;
  if(t.id==='c-imp'&&t.files&&t.files[0]){if(window.CLI)return;await ciArchivo(t.files[0]);t.value='';return}
  if(t.id==='ci-hoja'&&CI){CI.base=t.value;CI.colPu=null;ciAnalizar();render();return}
  if(t.id==='ci-pu'&&CI){CI.colPu=+t.value;ciAnalizar();render();return}
  if(t.id==='ci-certs'&&CI){CI.conCerts=t.checked;render()}});
document.addEventListener('input',e=>{if(!CI)return;const t=e.target;if(t.id==='ci-nom'){CI.nombre=t.value;CI.nombreTocado=true}if(t.id==='ci-tipo'){CI.tipo=t.value;CI.tipoTocado=true}});
document.addEventListener('click',e=>{const b=e.target.closest('[data-cimp]');if(!b||!document.getElementById('cert-root'))return;
  if(b.dataset.cimp==='cancelar'){CI=null;render()}if(b.dataset.cimp==='crear'&&!window.CLI)ciCrear()});
/* ===== Eliminar contratista ===== */
let CDEL=null;
function vBorrarContr(){
  if(window.CLI||!D)return '';
  if(CDEL!==D.id)return `<button class="btn ghost sm ci-panel" data-cimp="del-pedir" style="color:var(--bad);border-color:var(--bad)">Eliminar contratista</button>`;
  return `<div class="panel ci-panel" style="padding:12px 14px;border-color:var(--bad);background:var(--bad-bg);flex-basis:100%">
    <b>¿Eliminar a ${esc(D.nombre)}?</b><div class="sub" style="color:var(--ink)">Se borran su contrato (${D.items.length} ítems), ${D.certs.length} certificado${D.certs.length===1?'':'s'} y ${D.des.length} pago${D.des.length===1?'':'s'} de esta obra. No se puede deshacer.</div>
    <div class="bar" style="gap:8px;margin-top:10px"><button class="btn" data-cimp="del-cancelar">Cancelar</button><button class="btn" data-cimp="del-si" style="background:var(--bad);border-color:var(--bad);color:#fff">Sí, eliminar</button></div></div>`}
document.addEventListener('click',async e=>{const b=e.target.closest('[data-cimp^="del-"]');if(!b||!document.getElementById('cert-root')||window.CLI)return;const a=b.dataset.cimp;
  if(a==='del-pedir'){CDEL=D.id;render();return}
  if(a==='del-cancelar'){CDEL=null;render();return}
  if(a==='del-si'&&D&&CDEL===D.id){const c=D;b.disabled=true;
    try{await window.CDB.del(c.id)}catch(err){b.disabled=false;toast('No se pudo eliminar. Revisá la conexión.');return}
    ALL.contratistas=ALL.contratistas.filter(x=>x.id!==c.id);CDEL=null;usar(0);S.tab='contratistas';render();window.scrollTo(0,0);toast(c.nombre+' eliminado')}});

/* ===== Vistas visuales de contratistas: tarjetas, dinero en barras, certificados semana a semana y detalle en ventanas ===== */
const CV={ver:null,arg:null,soloAv:true,ctrl:false};
const conD=(c,fn)=>{const p=D;D=c;try{return fn()}finally{D=p}};
const iniciales=n=>String(n||'?').replace(/\(.*\)/,'').trim().split(/\s+/).slice(0,2).map(w=>w[0]||'').join('').toUpperCase()||'?';
const fcorta=s=>s?s.slice(8,10)+'/'+s.slice(5,7):'';
const capR=s=>{s=String(s||'').replace(/^\d+\.\s*/,'').toLowerCase();return s.charAt(0).toUpperCase()+s.slice(1)};
const tipoCorto=t=>String(t||'').replace(/^Mano de obra · /,'');
function datosC(c){return conD(c,()=>{const R=resumen();R.alertas=controles(R);
  const certs=D.certs.map(x=>{const m=montoCert(x);const p=D.des.find(d=>d.cert===x.n);return{n:x.n,desde:x.desde||'',hasta:x.hasta||x.fecha||'',m:m.t,mo:m.o,ma:m.ad,pago:p||null}});
  const pag=R.desO+R.desA,cert=R.certO+R.certA,tot=R.orig+R.adic;
  return{R,certs,pag,cert,tot,sinPagar:Math.max(0,cert-pag),avance:R.orig?R.certO/R.orig:0,estado:R.alertas.some(a=>a[0]==='rojo')?'rojo':R.alertas.length?'amarillo':'verde'}})}
function anilloC(f,tam,clase){const r=44,c=2*Math.PI*r,a=Math.max(0,Math.min(1,f||0));
  return `<svg viewBox="0 0 110 110" width="${tam}" height="${tam}" class="cv-ring ${clase||''}" aria-hidden="true"><circle cx="55" cy="55" r="${r}" class="tr"/><circle cx="55" cy="55" r="${r}" class="a1" stroke-dasharray="${c*a} ${c}" transform="rotate(-90 55 55)"/><text x="55" y="61" text-anchor="middle" class="rv">${Math.round(a*100)}<tspan class="rp">%</tspan></text></svg>`}
function barraDinero(pag,sinPagar,tot,leyenda){const f=x=>tot?Math.max(0,Math.min(100,x/tot*100)):0;const resto=Math.max(0,tot-pag-sinPagar);
  return `<div class="cv-money"><i class="pg" style="width:${f(pag)}%"></i><i class="sp" style="width:${f(sinPagar)}%"></i></div>
  ${leyenda?`<div class="cv-ml"><span><i class="pg"></i>Pagado <b>${mill(pag)}</b></span>${sinPagar>1?`<span><i class="sp"></i>Certificado sin pagar <b>${mill(sinPagar)}</b></span>`:''}<span><i class="rs"></i>Por ejecutar <b>${mill(resto)}</b></span></div>`:''}`}
const estTxt={verde:'Todo en regla',amarillo:'Para revisar',rojo:'Atención'};
/* motivo corto de los avisos, para mostrarlo en la tarjeta */
function motivos(al){const c={};al.forEach(([n,h])=>{const k=/pendiente de pago/.test(h)?'Certificado sin pagar':/pagó más/.test(h)?'Pagado de más':/Adicionales por encima/.test(h)?'Adicionales sobre el 5%':/sin precio en el contrato/.test(h)?'sinp':/presupuesto del cliente/.test(h)?'sobre':/por encima del contrato/.test(h)?'exc':'Otro';
  if(k==='sinp'){const m=h.match(/<b>(\d+) ítem/);c[k]=(c[k]||0)+(m?+m[1]:1)}else c[k]=(c[k]||0)+1});
  return Object.entries(c).map(([k,v])=>k==='sinp'?`${v} ítem${v>1?'s':''} sin precio`:k==='sobre'?`${v} ítem${v>1?'s':''} sobre el presupuesto del cliente`:k==='exc'?`${v} ítem${v>1?'s':''} pasado${v>1?'s':''} de lo contratado`:k).join(' · ')}

/* ---------- Todos ---------- */
function vTodos(){
  const L=ALL.contratistas.map((c,i)=>({c,i,X:datosC(c)}));
  const T=L.reduce((a,{X})=>({tot:a.tot+X.tot,pag:a.pag+X.pag,cert:a.cert+X.cert,sp:a.sp+X.sinPagar}),{tot:0,pag:0,cert:0,sp:0});
  const pend=L.flatMap(({c,i,X})=>X.certs.filter(k=>!k.pago).map(k=>({c,i,k}))).sort((a,b)=>(a.k.hasta||'').localeCompare(b.k.hasta||''));
  const tarjeta=({c,i,X})=>{const u=X.certs[X.certs.length-1];
    return `<button class="cv-card" data-cact="abrir" data-i="${i}">
      <div class="cv-ch"><span class="cv-av">${esc(iniciales(c.nombre))}</span><span class="cv-cn"><b>${esc(c.nombre)}</b><span class="sub">${esc(tipoCorto(c.tipo))}</span></span>${anilloC(X.avance,62)}</div>
      ${barraDinero(X.pag,X.sinPagar,X.tot,false)}
      <div class="cv-cs"><span><small>Contrato</small><b>${mill(X.tot)}</b></span><span><small>Certificado</small><b>${mill(X.cert)}</b></span><span><small>Pagado</small><b>${mill(X.pag)}</b></span></div>
      ${verReal()?(()=>{const Z=datosReal(c);return Z.hay?`<div class="sub">Avance real <b>${pct(Z.av)}</b>${Z.sin>1?` · ${mill(Z.sin)} hecho sin certificar`:''}</div>`:''})():''}
      ${X.R.alertas.length?`<div class="cv-mot ${X.estado}">${esc(motivos(X.R.alertas))}</div>`:''}
      <div class="cv-cf"><span class="cv-est ${X.estado}"><i class="dot ${X.estado}"></i>${estTxt[X.estado]}</span><span class="sub">${u?`Cert. N°${u.n}${u.hasta?' al '+fcorta(u.hasta):''}`:'Sin certificados'}</span></div>
    </button>`};
  return `
  <div class="bar between"><div><h2>Contratistas</h2><div class="sub">${esc(OBRA.obra)}${OBRA.cliente?' · '+esc(OBRA.cliente):''} · ${L.length} contratista${L.length===1?'':'s'}</div></div>
    <div class="bar">${L.length?`<button class="btn" data-cx="ayuda">? Cómo leer</button><button class="btn primary" data-cact="pdfres">Descargar PDF</button>`:''}</div></div>
  ${L.length?`<div class="panel cv-hero">
    <div class="cv-hk"><span><small>Contratado (con adicionales)</small><b>${mill(T.tot)}</b></span><span><small>Certificado</small><b>${mill(T.cert)}</b><em>${pct(T.tot?T.cert/T.tot:0)}</em></span><span><small>Pagado</small><b>${mill(T.pag)}</b><em>${pct(T.tot?T.pag/T.tot:0)}</em></span><span><small>Saldo por pagar</small><b>${mill(T.tot-T.pag)}</b></span></div>
    ${barraDinero(T.pag,T.sp,T.tot,true)}</div>`:''}
  ${!window.CLI&&pend.length?`<div class="panel cv-pend"><div class="cv-ph"><b>Para pagar</b><span class="sub">${pend.length} certificado${pend.length===1?'':'s'} emitido${pend.length===1?'':'s'} sin pago cargado · ${gs(pend.reduce((s,x)=>s+x.k.m,0))} Gs</span></div>
    ${pend.map(({c,i,k})=>`<button class="cv-pr" data-cx="ircert" data-i="${i}" data-n="${k.n}"><span class="cv-av sm">${esc(iniciales(c.nombre))}</span><span><b>${esc(c.nombre)}</b><span class="sub">Certificado N°${k.n}${k.desde?' · '+fcorta(k.desde)+' al '+fcorta(k.hasta):k.hasta?' · al '+fcorta(k.hasta):''}</span></span><b class="num">${gs(k.m)}</b><span class="cv-go">›</span></button>`).join('')}</div>`:''}
  <div class="cv-grid">${L.map(tarjeta).join('')||'<div class="panel" style="padding:16px">Todavía no hay contratistas en esta obra.</div>'}</div>
  ${window.CLI?'':`<details class="panel cv-add" ${L.length?'':'open'}><summary><b>+ Agregar contratista</b><span class="sub">Importar su Excel o crearlo a mano</span></summary><div class="cv-addc">${vImpContr()}
  <form class="panel form" id="f-nuevo">
    <h3 style="grid-column:1/-1">Crear a mano</h3>
    <label>Nombre<input id="n-nom" name="nombre" required></label>
    <label class="wide">Trabajo<input id="n-tipo" name="tipo" required placeholder="Ej.: Mano de obra · pintura"></label>
    <button class="btn primary">Agregar</button>
  </form></div></details>`}
  ${ventanaC()}`}

/* ---------- Resumen de un contratista ---------- */
function vRes(){
  const X=datosC(D);const R=X.R;const I=byId();
  const rubros=[...new Set(D.items.filter(i=>i.sec==='ORIG').map(i=>i.rubro))].map(r=>{const its=D.items.filter(i=>i.rubro===r&&i.sec==='ORIG');const tot=its.reduce((s,i)=>s+i.cant*i.pu,0);const ce=its.reduce((s,i)=>s+Math.min(R.ac[i.id]||0,i.cant)*i.pu,0);return{r,tot,ce,n:its.length}}).filter(x=>x.tot>0);
  const adic=D.items.filter(i=>i.sec==='ADIC');
  const maxM=Math.max(1,...X.certs.map(k=>k.m));
  const barras=X.certs.map(k=>`<button class="cv-b ${k.pago?'ok':'sp'}" data-cx="ircert" data-n="${k.n}" title="Certificado N°${k.n}: ${gs(k.m)} Gs${k.pago?' · pagado '+fcorta(k.pago.fecha):' · sin pago'}"><span class="cv-bv">${mill(k.m)}</span><i style="height:${Math.max(3,k.m/maxM*100)}%"></i><span class="cv-bn">N°${k.n}</span><span class="cv-bd">${fcorta(k.hasta)}</span></button>`).join('');
  return `
  <div class="panel cv-rh">
    <div class="cv-rt"><span class="cv-av lg">${esc(iniciales(D.nombre))}</span><div><h2>${esc(D.nombre)}</h2><div class="sub">${esc(D.tipo)} · ${esc(OBRA.obra)}</div>
      <div class="cv-chips"><button class="cv-est ${X.estado}" data-cx="controles"><i class="dot ${X.estado}"></i>${estTxt[X.estado]}${R.alertas.length?` · ${R.alertas.length} aviso${R.alertas.length>1?'s':''}`:''}</button><span class="cv-chip">${D.certs.length} certificado${D.certs.length===1?'':'s'}</span>${adic.length?`<button class="cv-chip" data-ctab="adicionales">${adic.length} adicional${adic.length>1?'es':''} · ${mill(R.adic)}</button>`:''}</div></div></div>
    <div class="cv-rr">${anilloC(X.avance,120,'big')}<span class="cv-rl"><b>Avance del contrato</b><span class="sub">${mill(R.certO)} de ${mill(R.orig)}</span>${verReal()?(()=>{const Z=datosReal(D);return Z.hay?`<button class="cv-chip" data-ctab="real">Avance real ${pct(Z.av)}${Z.sin>1?' · '+mill(Z.sin)+' sin certificar':''}</button>`:`<button class="cv-chip" data-ctab="real">Cargar avance real</button>`})():''}${!window.CLI?`<button class="btn primary sm" data-cx="nuevo">+ Certificado N°${R.ult+1}</button>`:''}</span></div>
  </div>
  <div class="panel cv-mb"><div class="cv-ph"><b>Plata del contrato</b><span class="sub">${mill(X.tot)} con adicionales</span></div>${barraDinero(X.pag,X.sinPagar,X.tot,true)}</div>
  <div class="cv-two">
    <div class="panel cv-box"><div class="cv-ph"><b>Certificados semana a semana</b><span class="cv-lg"><span><i class="ok"></i>Pagado</span><span><i class="sp"></i>Sin pagar</span></span></div>
      ${X.certs.length?`<div class="cv-bars">${barras}</div><p class="sub cv-nota">Tocá una barra para abrir ese certificado.</p>`:'<p class="sub" style="padding:20px 0;text-align:center">Todavía no hay certificados.</p>'}</div>
    <div class="panel cv-box"><div class="cv-ph"><b>Avance por rubro</b><span class="sub">Tocá uno para ver sus ítems</span></div>
      <div class="cv-rubs">${rubros.map(x=>{const f=x.tot?x.ce/x.tot:0;return `<button class="cv-rb" data-cx="rubro" data-r="${esc(x.r)}"><span class="cv-rn">${esc(capR(x.r))}</span><span class="cv-tr"><i class="${f>=1?'ok':''}" style="width:${Math.min(100,f*100)}%"></i></span><span class="cv-rp">${pct(f)}</span></button>`}).join('')||'<p class="sub">Sin ítems con precio.</p>'}</div></div>
  </div>
  ${D.cuadrilla&&!window.CLI?`<details class="panel cv-add"><summary><b>Análisis cruzado con la cuadrilla</b><span class="sub">Certificado contra el costo de su cuadrilla según asistencia</span></summary><div id="cruce"></div></details>`:''}
  ${ventanaC()}`}

/* ---------- ventanas ---------- */
function ventanaC(){if(!CV.ver)return '';let t='',h='',ancho=false;
  if(CV.ver==='ayuda'){t='Cómo leer esta pantalla';h=`<div class="rs-ay">
    <div><span class="rs-sw" style="background:var(--ok)"></span><div><b>Pagado</b><p>Lo que ya se le pagó al contratista.</p></div></div>
    <div><span class="rs-sw" style="background:var(--warn)"></span><div><b>Certificado sin pagar</b><p>Trabajo ya medido en un certificado que todavía no tiene pago cargado.</p></div></div>
    <div><span class="rs-sw" style="background:var(--chip)"></span><div><b>Por ejecutar</b><p>Lo que falta del contrato (con adicionales).</p></div></div>
    <div><span class="rs-sw" style="background:var(--accent)"></span><div><b>Anillo</b><p>Avance del contrato original: lo certificado sobre lo contratado.</p></div></div>
    <div><span class="dot verde" style="margin:6px"></span><div><b>Punto de color</b><p>Verde: todo en regla. Amarillo: algo para revisar (por ejemplo un pago pendiente o un ítem por encima del presupuesto). Rojo: un ítem superó lo contratado o se pagó de más.</p></div></div></div>`}
  else if(CV.ver==='rubro'&&D){const R=resumen();const its=D.items.filter(i=>i.rubro===CV.arg&&i.sec==='ORIG');const vis=its.filter(i=>!CV.soloAv||(R.ac[i.id]||0)>0);ancho=true;t=capR(CV.arg);
    const tot=its.reduce((s,i)=>s+i.cant*i.pu,0),ce=its.reduce((s,i)=>s+Math.min(R.ac[i.id]||0,i.cant)*i.pu,0);let ls=null;
    h=`<div class="rs-rh">${anilloC(tot?ce/tot:0,88)}<div><div class="sub">${its.length} ítems · ${gs(tot)} Gs contratados</div><b class="rs-big">${pct(tot?ce/tot:0)} certificado</b><div class="sub">${gs(ce)} Gs certificados · faltan ${gs(tot-ce)} Gs</div></div></div>
      <label class="rs-chk"><input type="checkbox" data-cxsolo ${CV.soloAv?'checked':''}> Mostrar solo ítems con avance</label>
      <div class="rs-its">${vis.map(i=>{const q=R.ac[i.id]||0,f=i.cant?q/i.cant:0;const s=i.sector&&i.sector!==ls?`<div class="rs-sec">${esc(i.sector)}</div>`:'';ls=i.sector||ls;
        return `${s}<div class="rs-it"><div class="rs-itt"><span class="num">${esc(i.n)}</span> ${esc(i.desc)}</div><div class="rs-itb"><span class="rs-tr sm ${f>=1?'ok':''} ${f>1.0001?'over':''}"><i style="width:${Math.min(100,f*100)}%"></i></span><span class="sub">${qf(q)||'0'} de ${qf(i.cant)} ${esc(i.unidad)} · ${gs(q*i.pu)} Gs</span><b>${pct(f)}</b></div></div>`}).join('')||'<p class="sub">Este rubro todavía no tiene avance.</p>'}</div>`}
  else if(CV.ver==='controles'&&D){const R=resumen();const al=controles(R);t='Controles del contrato';
    h=al.map(([n,x])=>`<div class="alerta" style="border-top:0;padding:8px 0"><i class="dot ${n}"></i><div>${x}</div></div>`).join('')||'<div class="alerta" style="border-top:0"><i class="dot verde"></i><div><b>Todo en regla.</b><div class="sub">Ningún ítem supera lo contratado y lo pagado coincide con lo certificado.</div></div></div>'}
  if(!t)return '';
  return `<div class="rs-ov" data-cxcerrar></div><div class="rs-win ${ancho?'ancho':''}" role="dialog" aria-modal="true" aria-label="${esc(t)}"><div class="rs-wh"><b>${esc(t)}</b><button class="rs-x" data-cxcerrar aria-label="Cerrar">✕</button></div><div class="rs-wc">${h}</div></div>`}
document.addEventListener('click',e=>{const root=document.getElementById('cert-root');if(!root||!root.contains(e.target))return;
  if(e.target.closest('[data-cxcerrar]')){CV.ver=null;document.body.classList.remove('rs-modal');render();return}
  const b=e.target.closest('[data-cx]');if(!b)return;const a=b.dataset.cx;
  if(a==='ircert'){if(b.dataset.i!=null)usar(+b.dataset.i);S.tab='certificado';S.cert=+b.dataset.n;CV.ver=null;document.body.classList.remove('rs-modal');render();window.scrollTo(0,0);return}
  if(a==='nuevo'){const ult=D.certs.length?D.certs[D.certs.length-1].n:0;S.tab='certificado';S.cert=ult+1;render();window.scrollTo(0,0);return}
  CV.ver=a;CV.arg=b.dataset.r||null;document.body.classList.add('rs-modal');render();const x=document.querySelector('#cert-root .rs-x');if(x)x.focus()});
document.addEventListener('change',e=>{if(e.target.matches&&e.target.matches('#cert-root [data-cxsolo]')){CV.soloAv=e.target.checked;render()}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&CV.ver&&document.getElementById('cert-root')){CV.ver=null;document.body.classList.remove('rs-modal');render()}});
(function(){const st=document.createElement('style');st.textContent=`
#cert-root{--k1:var(--accent);--k2:var(--ink)}
#cert-root .cv-ring .tr{fill:none;stroke:var(--chip);stroke-width:10}#cert-root .cv-ring .a1{fill:none;stroke:var(--accent);stroke-width:10;stroke-linecap:round}
#cert-root .cv-ring .rv{font-family:var(--f-num,monospace);font-size:28px;font-weight:700;fill:var(--ink)}#cert-root .cv-ring .rp{font-size:15px}
.cv-av{width:44px;height:44px;border-radius:12px;background:var(--ink);color:var(--accent);display:grid;place-items:center;font-family:var(--f-display,inherit);font-weight:700;font-size:18px;flex:none}
.cv-av.sm{width:34px;height:34px;font-size:14px;border-radius:10px}.cv-av.lg{width:64px;height:64px;font-size:26px;border-radius:16px}
.cv-money{display:flex;height:14px;border-radius:99px;background:var(--chip);overflow:hidden}.cv-money i{display:block;height:100%}.cv-money .pg{background:var(--ok)}.cv-money .sp{background:var(--warn)}
.cv-ml{display:flex;gap:18px;flex-wrap:wrap;font-size:13px;color:var(--muted);margin-top:8px}.cv-ml span{display:flex;align-items:center;gap:6px}.cv-ml b{color:var(--ink);font-family:var(--f-num,monospace)}
.cv-ml i,.cv-lg i{width:10px;height:10px;border-radius:3px;display:inline-block}.cv-ml .pg,.cv-lg .ok{background:var(--ok)}.cv-ml .sp,.cv-lg .sp{background:var(--warn)}.cv-ml .rs{background:var(--chip);border:1px solid var(--line)}
.cv-hero{padding:16px;display:flex;flex-direction:column;gap:12px}
.cv-hk{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}.cv-hk span{display:flex;flex-direction:column}.cv-hk small{color:var(--muted);font-size:12px}.cv-hk b{font-family:var(--f-num,monospace);font-size:22px}.cv-hk em{font-style:normal;font-size:12px;color:var(--muted)}
.cv-pend{padding:12px 14px;display:flex;flex-direction:column;gap:4px;border-left:4px solid var(--warn)}
.cv-ph{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:6px}.cv-ph b{font-size:16px}
.cv-pr{display:grid;grid-template-columns:auto 1fr auto auto;gap:12px;align-items:center;background:none;border:1px solid transparent;border-radius:10px;padding:7px 8px;text-align:left;cursor:pointer;color:inherit}
.cv-pr>span:nth-child(2){display:flex;flex-direction:column}.cv-pr:hover{border-color:var(--accent)}.cv-go{color:var(--muted)}
.cv-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:14px}
.cv-card{display:flex;flex-direction:column;gap:12px;background:var(--panel);border:1px solid var(--line);border-radius:16px;padding:16px;text-align:left;cursor:pointer;color:inherit;transition:transform .15s,box-shadow .15s,border-color .15s}
.cv-card:hover{transform:translateY(-2px);box-shadow:0 10px 24px rgb(0 0 0/.08);border-color:var(--accent)}
.cv-ch{display:grid;grid-template-columns:auto 1fr auto;gap:12px;align-items:center}.cv-cn{display:flex;flex-direction:column;min-width:0}.cv-cn b{font-size:17px;line-height:1.2}
.cv-cs{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.cv-cs span{display:flex;flex-direction:column}.cv-cs small{font-size:11px;color:var(--muted);text-transform:uppercase;letter-spacing:.05em}.cv-cs b{font-family:var(--f-num,monospace);font-size:15px}
.cv-cf{display:flex;justify-content:space-between;align-items:center;gap:8px;border-top:1px solid var(--line);padding-top:10px}
.cv-mot{font-size:12.5px;line-height:1.35;color:var(--warn)}.cv-mot.rojo{color:var(--bad)}
.cv-est{display:inline-flex;align-items:center;gap:6px;font-size:13px;font-weight:600;border-radius:99px;padding:3px 10px 3px 6px;border:0;color:inherit;background:var(--chip)}
.cv-est.verde{background:var(--ok-bg);color:var(--ok)}.cv-est.amarillo{background:var(--warn-bg);color:var(--warn)}.cv-est.rojo{background:var(--bad-bg);color:var(--bad)}
button.cv-est,button.cv-chip{cursor:pointer}
.cv-chip{font-size:13px;border-radius:99px;padding:3px 10px;background:var(--chip);border:0;color:inherit}
.cv-add{padding:0}.cv-add summary{display:flex;gap:10px;align-items:center;padding:14px 16px;cursor:pointer;list-style:none}.cv-add summary::-webkit-details-marker{display:none}
.cv-addc{display:flex;flex-direction:column;gap:12px;padding:0 12px 12px}
.cv-rh{display:flex;justify-content:space-between;align-items:center;gap:18px;padding:18px;flex-wrap:wrap}
.cv-rt{display:flex;gap:14px;align-items:center}#cert-root .cv-rt h2{font-size:28px}
.cv-chips{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px}
.cv-rr{display:flex;gap:14px;align-items:center}.cv-rl{display:flex;flex-direction:column;gap:4px}.cv-rl b{font-size:16px}
.cv-mb{padding:14px 16px}
.cv-two{display:grid;grid-template-columns:1.2fr 1fr;gap:14px}
.cv-box{padding:14px 16px;min-width:0}
.cv-lg{display:flex;gap:12px;font-size:12px;color:var(--muted)}.cv-lg span{display:flex;align-items:center;gap:5px}
.cv-bars{display:flex;align-items:flex-end;gap:8px;height:210px;overflow-x:auto;padding:4px 2px 0}
.cv-b{flex:1 0 38px;max-width:70px;height:100%;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;gap:3px;background:none;border:0;cursor:pointer;color:inherit;padding:0}
.cv-b i{width:100%;border-radius:6px 6px 2px 2px;display:block;transition:filter .15s}.cv-b.ok i{background:var(--ok)}.cv-b.sp i{background:var(--warn)}.cv-b:hover i{filter:brightness(1.15)}
.cv-bv{font-size:11px;font-family:var(--f-num,monospace);color:var(--muted);white-space:nowrap}.cv-bn{font-size:12px;font-weight:700}.cv-bd{font-size:11px;color:var(--muted)}
.cv-nota{margin:6px 0 0;font-size:12px}
.cv-rubs{display:flex;flex-direction:column;gap:2px;max-height:300px;overflow:auto}
.cv-rb{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1.3fr) 56px;gap:10px;align-items:center;background:none;border:1px solid transparent;border-radius:8px;padding:6px;cursor:pointer;color:inherit;text-align:left}
.cv-rb:hover{border-color:var(--accent)}.cv-rn{font-size:14px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cv-rp{font-family:var(--f-num,monospace);font-size:13px;font-weight:600;text-align:right}
.cv-tr{height:10px;border-radius:99px;background:var(--chip);overflow:hidden;display:block}.cv-tr i{display:block;height:100%;background:var(--accent);border-radius:99px}.cv-tr i.ok{background:var(--ok)}
.rs-tr.over i{background:var(--bad)}
@media (max-width:900px){.cv-two{grid-template-columns:1fr}.cv-hk{grid-template-columns:1fr 1fr}}
@media (max-width:760px){.cv-rh{flex-direction:column;align-items:flex-start}#cert-root .cv-rt h2{font-size:21px;line-height:1.1}.cv-rt{align-items:flex-start}.cv-av.lg{width:48px;height:48px;font-size:19px;border-radius:12px}.cv-rb{grid-template-columns:minmax(0,1fr) 54px;row-gap:4px}.cv-rb .cv-tr{grid-column:1/-1;grid-row:2}.cv-rr{align-self:stretch;justify-content:center}.cv-pr{grid-template-columns:auto 1fr auto}.cv-pr .cv-go{display:none}.cv-hk b{font-size:18px}}
`;document.head.appendChild(st)})();
/* aprobaciones del cliente sobre certificados de contratistas */
function apbInfo(c,n){return conD(c,()=>{const x=D.certs.find(k=>k.n===n);if(!x)return null;const m=montoCert(x);return{titulo:`Certificado N°${n} · ${c.nombre}`,detalle:`${tipoCorto(c.tipo)}${x.desde?' · '+fcorta(x.desde)+' al '+fcorta(x.hasta):''}`,monto:m.t}})}
function apbPedir(c,n){const i=apbInfo(c,n);if(i&&window.APROB)window.APROB.pedir(OBRA_CARGADA,'cert_contratista',c.id+':'+n,i.titulo,i.detalle,i.monto)}

function vContratistas(){
  const rs=ALL.contratistas.map((c,i)=>({c,i,R:conR(c)}));
  let T={o:0,a:0,ce:0,pa:0};
  const filas=rs.map(({c,i,R})=>{const ce=R.certO+R.certA,pa=R.desO+R.desA;T.o+=R.orig;T.a+=R.adic;T.ce+=ce;T.pa+=pa;
    const rojo=R.alertas.some(a=>a[0]==='rojo'),am=R.alertas.length;
    return `<tr data-cact="abrir" data-i="${i}" style="cursor:pointer"><td><i class="dot ${rojo?'rojo':am?'amarillo':'verde'}"></i></td><td><b>${esc(c.nombre)}</b><div class="sub">${esc(c.tipo)}</div></td>
      <td class="n">${gs(R.orig)}</td><td class="n">${gs(R.adic)}</td><td class="n">${R.ult}</td><td class="n">${gs(ce)}</td><td>${barra(R.orig?R.certO/R.orig:0)}</td><td class="n">${gs(pa)}</td><td class="n">${gs(R.orig+R.adic-pa)}</td>
      <td><button class="btn sm" data-cact="abrir" data-i="${i}">Abrir</button></td></tr>`}).join('');
  return `
  <div class="bar between"><div><h2>Contratistas</h2><div class="sub">${esc(OBRA.obra)} · ${esc(OBRA.cliente)} · ${esc(OBRA.direccion)}</div></div>${ALL.contratistas.length?`<button class="btn primary" data-cact="pdfres">Descargar PDF</button>`:''}</div>
  <div class="kpis">
    <div class="kpi"><small>Contratado (con adicionales)</small><b>${mill(T.o+T.a)}</b><em>${ALL.contratistas.length} contratistas</em></div>
    <div class="kpi"><small>Certificado</small><b>${mill(T.ce)}</b><em>${pct(T.ce/(T.o+T.a))} del total contratado</em></div>
    <div class="kpi"><small>Pagado</small><b>${mill(T.pa)}</b><em>Saldo por pagar ${mill(T.o+T.a-T.pa)}</em></div>
  </div>
  <div class="panel tw"><table>
    <thead><tr><th></th><th>Contratista</th><th class="n">Contrato</th><th class="n">Adicionales</th><th class="n">Cert.</th><th class="n">Certificado</th><th>Avance</th><th class="n">Pagado</th><th class="n">Saldo</th><th></th></tr></thead>
    <tbody>${filas}</tbody>
    <tfoot><tr><td></td><td>Total</td><td class="n">${gs(T.o)}</td><td class="n">${gs(T.a)}</td><td></td><td class="n">${gs(T.ce)}</td><td></td><td class="n">${gs(T.pa)}</td><td class="n">${gs(T.o+T.a-T.pa)}</td><td></td></tr></tfoot>
  </table></div>
  ${window.CLI?'':vImpContr()}
  <form class="panel form" id="f-nuevo">
    <h3 style="grid-column:1/-1">Agregar contratista</h3>
    <label>Nombre<input id="n-nom" name="nombre" required></label>
    <label class="wide">Trabajo<input id="n-tipo" name="tipo" required placeholder="Ej.: Mano de obra · pintura"></label>
    <button class="btn primary">Agregar</button>
  </form>
  <p class="sub">El punto de color resume los controles de cada contrato: rojo si algo supera lo contratado o lo pagado no coincide con lo certificado, amarillo si hay algo para revisar.</p>`;
}

function vResumen(){
  const R=resumen();const dif=(R.desO+R.desA)-(R.certO+R.certA);
  const rubros=[...new Set(D.items.filter(i=>i.sec==='ORIG').map(i=>i.rubro))];
  const filas=rubros.map(r=>{const its=D.items.filter(i=>i.rubro===r);const tot=its.reduce((s,i)=>s+i.cant*i.pu,0);const cert=its.reduce((s,i)=>s+(R.ac[i.id]||0)*i.pu,0);return{r,tot,cert}}).filter(x=>x.tot>0);
  const al=controles(R);
  return `
  <div class="bar between" style="flex-wrap:wrap;gap:10px"><div><h2>Contrato de ${esc(D.nombre)}</h2><div class="sub">${esc(D.tipo)} · ${esc(OBRA.obra)} · ${esc(OBRA.cliente)} · ${esc(OBRA.direccion)} · ${esc(OBRA.superficie)}</div></div>${vBorrarContr()}</div>
  <div class="kpis">
    <div class="kpi"><small>Contrato original</small><b>${mill(R.orig)}</b><em>${D.items.filter(i=>i.sec==='ORIG'&&i.pu>0).length} ítems con precio</em></div>
    <div class="kpi"><small>Adicionales</small><b>${mill(R.adic)}</b><em>${pct(R.adic/R.orig)} sobre el original</em></div>
    <div class="kpi"><small>Certificado acumulado</small><b>${mill(R.certO+R.certA)}</b><em>Avance del contrato ${pct(R.certO/R.orig)} · ${R.ult} certificados</em></div>
    <div class="kpi"><small>Desembolsado</small><b>${mill(R.desO+R.desA)}</b><em>Saldo por pagar ${mill(R.orig+R.adic-R.desO-R.desA)}</em></div>
    <div class="kpi ${Math.abs(dif)<=1000?'ok':'bad'}"><small>Pagado − certificado</small><b>${gs(dif)}</b><em>${Math.abs(dif)<=1000?'Conciliado con el certificado N°'+R.ult:'Revisar antes del próximo pago'}</em></div>
  </div>
  <div class="panel"><div class="bar between" style="padding:12px 14px;border-bottom:1px solid var(--line)"><h3>Controles</h3><span class="sub">Se revisan solos con cada certificado</span></div>
    ${al.map(([n,h])=>`<div class="alerta"><i class="dot ${n}"></i><div>${h}</div></div>`).join('')||'<div class="alerta"><i class="dot verde"></i><div><b>Todo en regla.</b><div class="sub">Ningún ítem supera lo contratado y lo pagado coincide con lo certificado.</div></div></div>'}
  </div>
  ${D.cuadrilla?'<div class="panel" id="cruce"></div>':''}
  <div class="panel tw"><table>
    <thead><tr><th>Rubro</th><th class="n">Monto</th><th class="n">Incidencia</th><th class="n">Certificado</th><th>Avance del rubro</th></tr></thead>
    <tbody>${filas.map(x=>`<tr><td>${esc(x.r)}</td><td class="n">${gs(x.tot)}</td><td class="n">${pct(x.tot/R.orig)}</td><td class="n">${gs(x.cert)}</td><td>${barra(x.tot?x.cert/x.tot:0)}</td></tr>`).join('')}</tbody>
    <tfoot><tr><td>Total original</td><td class="n">${gs(R.orig)}</td><td class="n">100%</td><td class="n">${gs(R.certO)}</td><td>${barra(R.certO/R.orig)}</td></tr></tfoot>
  </table></div>`;
}

function vCertificado(){
  const ult=D.certs.length?D.certs[D.certs.length-1].n:0;
  if(window.CLI){if(!ult)return `<div class="panel" style="padding:16px">${esc(D.nombre)} todavía no tiene certificados emitidos.</div>`;if(S.cert==null||S.cert>ult)S.cert=ult}
  if(S.cert==null||S.cert<1)S.cert=ult||1;
  const nuevo=S.cert===ult+1;
  if(nuevo&&!S.per)S.per=propuestaPeriodo();
  const cv=nuevo?null:D.certs.find(x=>x.n===S.cert);
  const ed=!nuevo&&!window.CLI&&S.ed===S.cert;
  const c=nuevo?{n:ult+1,pres:S.borrador}:ed?{...cv,pres:S.borrador}:cv;
  const ant=acumHasta(c.n-1);const fin=ed?acumHasta(ult):null;const carga=nuevo||ed;
  const pago=!nuevo&&D.des.find(d=>d.cert===c.n);
  const solapa=nuevo&&D.certs.find(x=>x.desde&&!(addDay(S.per,6)<x.desde||S.per>x.hasta));
  const q=(S.buscar||'').toLowerCase();
  const rows=[];let lastR=null,lastS=null;const sub={};
  let tO=0,tA=0,aO=0,aA=0,over=[];
  for(const it of D.items){
    const a=ant[it.id]||0,p=Number(c.pres[it.id]||0),ac=a+p;
    const mA=a*it.pu,mP=p*it.pu,mAc=ac*it.pu;
    if(it.sec==='ADIC'){tA+=mP;aA+=mAc}else{tO+=mP;aO+=mAc}
    sub[it.rubro]=sub[it.rubro]||{mA:0,mP:0,mAc:0,tot:0};const s=sub[it.rubro];s.mA+=mA;s.mP+=mP;s.mAc+=mAc;s.tot+=it.cant*it.pu;
    const tope=ed?(fin[it.id]||0)-Number(cv.pres[it.id]||0)+p:ac;if(tope>it.cant+1e-9)over.push(it);
    const visible=(q?(it.desc+' '+it.n+' '+it.rubro).toLowerCase().includes(q):true)&&(S.soloAvance?(carga?it.pu>0:(ac>0||p>0)):true);
    if(!visible)continue;
    if(it.rubro!==lastR){rows.push(`<tr class="rubro"><td colspan="13">${esc(it.rubro)}</td></tr>`);lastR=it.rubro;lastS=null}
    if(it.sector&&it.sector!==lastS){rows.push(`<tr class="sector"><td></td><td colspan="12">${esc(it.sector)}</td></tr>`);lastS=it.sector}
    rows.push(`<tr class="${ac>it.cant+1e-9?'over':''} ${p?'has':''}"><td class="num">${esc(it.n)}</td><td class="desc">${esc(it.desc)}</td><td>${esc(it.unidad)}</td>
      <td class="n">${qf(it.cant)}</td><td class="n">${gs(it.pu)}</td>
      <td class="n">${qf(a)}</td>
      <td class="n pres">${carga?`<input type="text" inputmode="decimal" autocomplete="off" id="p-${it.id}" data-id="${it.id}" value="${esc(S.raw&&S.raw[it.id]!=null?S.raw[it.id]:qf(p))}" aria-label="Presente ${esc(it.desc)}">`:qf(p)}</td>
      <td class="n">${qf(ac)}</td><td class="n">${it.cant?pct(ac/it.cant):''}</td>
      <td class="n">${gs(mA)}</td><td class="n">${gs(mP)}</td><td class="n">${gs(mAc)}</td>
      <td class="n">${gs(it.cant*it.pu)}</td></tr>`);
  }
  const total=tO+tA;
  const chips=D.certs.map(x=>`<button class="chip" data-cact="vercert" data-n="${x.n}" aria-pressed="${x.n===S.cert}">N°${x.n}</button>`).join('')+
    `<button class="chip nuevo" data-cact="vercert" data-n="${ult+1}" aria-pressed="${nuevo}">+ Nuevo N°${ult+1}</button>`;
  return `
  <div class="bar between"><div><h2>Certificado N°${c.n}</h2><div class="sub">${esc(D.nombre)} · ${esc(D.tipo)} · ${esc(OBRA.obra)}</div>
    ${!nuevo&&c.desde?`<div class="sub">Período <b>${ddm(c.desde)} al ${ddm(c.hasta)}</b>${pago?` · pagado el <b>${ddm(pago.fecha)}</b>`:` · pago previsto el <b>${ddm(addDay(c.hasta,1))}</b>`}${c.corregido?` · corregido el ${ddm(c.corregido)}`:''}</div>`:''}</div><div class="chips">${chips}</div></div>
  ${nuevo?`<div class="panel form" style="grid-template-columns:repeat(auto-fit,minmax(170px,1fr))">
    <label>Desde (sábado)<input type="date" id="c-desde" value="${S.per}"></label>
    <label>Hasta (viernes)<input type="date" value="${addDay(S.per,6)}" disabled></label>
    <label>Pago (sábado)<input type="date" value="${addDay(S.per,7)}" disabled></label>
    ${solapa?`<div class="hint rojo" style="grid-column:1/-1">Este período se superpone con el certificado N°${solapa.n} (${ddm(solapa.desde)} al ${ddm(solapa.hasta)}). Elegí la semana siguiente.</div>`:''}
  </div>`:''}
  ${ed?`<div class="hint amarillo"><b>Estás corrigiendo el certificado N°${c.n}.</b> Cambiá la columna <b>Presente</b> y tocá <b>Guardar corrección</b>. Los certificados siguientes se recalculan solos (su Anterior y Acumulado).${pago?` Tiene un pago registrado de ${gs(pago.total)} Gs: al guardar se actualiza al nuevo monto.`:''}</div>`:''}
  ${nuevo?`<div class="hint amarillo">Cargá solo la columna <b>Presente</b> (lo medido esta semana). Anterior y Acumulado se calculan de los certificados ya emitidos, así no se pueden desfasar.</div>`:''}
  <div class="bar">
    <input type="search" id="buscar" placeholder="Buscar ítem o rubro" value="${esc(S.buscar)}" style="flex:1;min-width:200px">
    <label class="bar sub"><input type="checkbox" id="solo" ${S.soloAvance?'checked':''}> ${carga?'Solo ítems con precio':'Solo ítems con avance'}</label>
  </div>
  <div class="panel tw"><table>
    <thead>
      <tr><th colspan="5"></th><th class="grp" colspan="4">Cantidades</th><th class="grp" colspan="3">Montos Gs</th><th></th></tr>
      <tr><th>N°</th><th>Rubro</th><th>Unid.</th><th class="n">Cant.</th><th class="n">P. unit.</th><th class="n">Anterior</th><th class="n">Presente</th><th class="n">Acumulado</th><th class="n">% avance</th><th class="n">Anterior</th><th class="n">Presente</th><th class="n">Acumulado</th><th class="n">P. total</th></tr>
    </thead>
    <tbody>${rows.join('')||'<tr><td colspan="13" class="sub">Ningún ítem coincide con el filtro.</td></tr>'}</tbody>
  </table></div>
  <div class="totales">
    <div><small>Total certificado</small><b>${gs(tO)}</b></div>
    <div><small>Total adicional</small><b>${gs(tA)}</b></div>
    <div><small>Total a pagar Gs</small><b>${gs(total)}</b></div>
    <div><small>Acumulado contrato</small><b>${pct(aO/(resumen().orig||1))}</b></div>
    ${ed?`<button class="btn primary" data-cact="guardared" ${over.length?'disabled':''}>Guardar corrección</button><button class="btn ghost" data-cact="cancelared">Cancelar</button>`:nuevo?`<button class="btn primary" data-cact="emitir" ${(!total||over.length||solapa)?'disabled':''}>Emitir certificado N°${c.n}</button>`:`${selModo()}<button class="btn primary" data-cact="pdfcert" data-n="${c.n}">Descargar PDF</button><button class="btn" data-cact="pagar" data-n="${c.n}" ${pago?'disabled':''}>${pago?'Pagado el '+ddm(pago.fecha):'Registrar pago'+(c.hasta?' del '+ddm(addDay(c.hasta,1)):'')}</button>`}${!nuevo&&!ed?`<button class="btn ghost" data-cact="corregir" data-n="${c.n}">Corregir</button>${c.n===ult?`<button class="btn ghost" data-cact="anularcert" data-n="${c.n}" ${S.anular===c.n?'style="color:var(--bad)"':''}>${S.anular===c.n?'¿Anular el N°'+c.n+'? Tocá otra vez':'Anular'}</button>`:''}`:''}
    <div class="letras">En letras: ${total?letras(total)+' guaraníes':'—'}</div>
    ${over.length?`<div class="hint rojo letras">No se puede ${ed?'guardar':'emitir'}: ${over.map(i=>esc(i.n+' '+i.desc.slice(0,40))).join(' · ')} supera${over.length>1?'n':''} la cantidad contratada. Si es trabajo extra, cargalo como adicional en Contrato.</div>`:''}
  </div>`;
}

/* ---------- Avance real (borrador): lo hecho en obra aunque no esté certificado. Solo la dirección ---------- */
const verReal=()=>!window.CLI&&!window.COL;
/* calcula, ítem por ítem, lo certificado, lo real (lo cargado o, si está vacío, lo certificado) y lo que falta certificar */
function calcReal(cant){const R=resumen();const L=[];let tot=0,ce=0,re=0,sin=0;
  for(const it of D.items){const c=R.ac[it.id]||0;const has=cant[it.id]!=null&&cant[it.id]!=='';const r=has?Number(cant[it.id])||0:c;
    const e=Math.max(c,Math.min(r,it.cant));const d=Math.max(0,e-c);
    if(it.sec==='ORIG'){tot+=it.cant*it.pu;ce+=Math.min(c,it.cant)*it.pu;re+=e*it.pu}sin+=d*it.pu;
    L.push({it,c,has,r,e,d,over:r>it.cant+1e-9,bajo:has&&r<c-1e-9})}
  return{R,L,tot,ce,re,sin}}
function datosReal(c){return conD(c,()=>{const K=calcReal((c.real&&c.real.cant)||{});return{hay:!!(c.real&&Object.keys(c.real.cant||{}).length),fecha:(c.real&&c.real.fecha)||'',av:K.tot?K.re/K.tot:0,sin:K.sin}})}
/* copias semanales del avance real: cuánto se produjo desde el viernes elegido */
const vieDe=d=>addD(d,(5-parse(d).getDay()+7)%7);
function cargarHist(){if(S.rhCid===D.id)return;S.rhCid=D.id;S.rh=null;S.rhSel=null;
  window.CDB.hist(D.id).then(l=>{if(S.rhCid!==D.id)return;S.rh=l||[];const va=vieDe(hoy);const p=S.rh.find(x=>x.semana<va);S.rhSel=p?p.semana:null;if(S.tab==='real')render()}).catch(()=>{S.rh=[]})}
function histE(it,cant,sem){const ac=(D.certs||[]).filter(x=>(x.hasta||x.fecha||'')<=sem).reduce((t,x)=>t+(+((x.pres||{})[it.id])||0),0);
  const has=cant[it.id]!=null&&cant[it.id]!=='';const r=has?Number(cant[it.id])||0:ac;return Math.max(ac,Math.min(r,it.cant))}
function prodSemana(K){const h=(S.rh||[]).find(x=>x.semana===S.rhSel);if(!h)return null;const P={};let tot=0;
  for(const x of K.L){const d=x.e-histE(x.it,h.cant||{},h.semana);if(Math.abs(d)>1e-9){P[x.it.id]=d;tot+=d*x.it.pu}}return{P,tot,h}}
function vReal(){
  if(S.rb==null){S.rb={...((D.real&&D.real.cant)||{})};S.rraw={};S.rf=(D.real&&D.real.fecha)||hoy;S.rdirty=false}
  cargarHist();
  const K=calcReal(S.rb);const PS=prodSemana(K);const ult=K.R.ult;const q=(S.buscar||'').toLowerCase();
  const rows=[];let lastR=null,lastS=null;const over=K.L.filter(x=>x.over),bajo=K.L.filter(x=>x.bajo);
  for(const x of K.L){const it=x.it;
    const visible=(q?(it.desc+' '+it.n+' '+it.rubro).toLowerCase().includes(q):true)&&(S.soloAvance?it.pu>0:true);if(!visible)continue;
    if(it.rubro!==lastR){rows.push(`<tr class="rubro"><td colspan="9">${esc(it.rubro)}</td></tr>`);lastR=it.rubro;lastS=null}
    if(it.sector&&it.sector!==lastS){rows.push(`<tr class="sector"><td></td><td colspan="8">${esc(it.sector)}</td></tr>`);lastS=it.sector}
    const val=S.rraw[it.id]!=null?S.rraw[it.id]:(x.has?qf(x.r):'');
    rows.push(`<tr class="${x.over?'over':''} ${x.d>1e-9?'has':''}"><td class="num">${esc(it.n)}</td><td class="desc">${esc(it.desc)}${PS&&PS.P[it.id]?`<div class="sub rh-d">${PS.P[it.id]>0?'+':''}${qf(PS.P[it.id])} ${esc(it.unidad)} desde el ${ddm(PS.h.semana)} · ${gs(PS.P[it.id]*it.pu)} Gs</div>`:''}${x.bajo?`<div class="sub" style="color:var(--warn)">Menos de lo ya certificado (${qf(x.c)})</div>`:''}</td><td>${esc(it.unidad)}</td>
      <td class="n">${qf(it.cant)}</td><td class="n">${qf(x.c)||'0'}</td>
      <td class="n pres"><input type="text" inputmode="decimal" autocomplete="off" id="r-${it.id}" data-rid="${it.id}" value="${esc(val)}" placeholder="${esc(qf(x.c)||'0')}" aria-label="Avance real ${esc(it.desc)}"></td>
      <td class="n">${it.cant?pct(x.e/it.cant):''}</td><td class="n">${x.d>1e-9?qf(x.d):''}</td><td class="n">${x.d>1e-9?gs(x.d*it.pu):''}</td></tr>`)}
  return `
  <div class="bar between"><div><h2>Avance real · borrador</h2><div class="sub">${esc(D.nombre)} · ${esc(D.tipo)} · ${esc(OBRA.obra)}</div>
    <div class="sub">Lo que está hecho en obra, aunque todavía no esté certificado. <b>Solo lo ve la dirección.</b> No cambia pagos, caja ni certificados.</div></div></div>
  <div class="kpis">
    <div class="kpi"><small>Certificado</small><b>${mill(K.ce)}</b><em>${pct(K.tot?K.ce/K.tot:0)} del contrato · ${ult} certificado${ult===1?'':'s'}</em></div>
    <div class="kpi"><small>Avance real</small><b>${mill(K.re)}</b><em>${pct(K.tot?K.re/K.tot:0)} del contrato${D.real&&D.real.fecha?' · medido al '+ddm(D.real.fecha):''}</em></div>
    <div class="kpi"><small>Hecho sin certificar</small><b>${mill(K.sin)}</b><em>${K.sin>1?'Se puede certificar más adelante':'Nada pendiente'}</em></div>
    ${PS?`<div class="kpi"><small>Producido desde el ${ddm(PS.h.semana)}</small><b>${mill(PS.tot)}</b><em>${gs(PS.tot)} Gs · comparado con la copia de ese viernes</em></div>`:''}
  </div>
  ${(S.rh||[]).length?`<div class="panel rh"><label>Copias semanales<select id="rh-sel">${S.rh.map(x=>`<option value="${x.semana}" ${x.semana===S.rhSel?'selected':''}>${ddm(x.semana)}${x.semana===vieDe(hoy)?' (esta semana)':''}</option>`).join('')}</select></label>
    <span class="sub">Cada vez que guardás, queda una copia de esa semana. Elegí un viernes para ver cuánto se hizo desde entonces y verlo ítem por ítem.</span>
    ${S.rhVer?`<div class="rh-l">${(()=>{const h=S.rh.find(x=>x.semana===S.rhSel);if(!h)return'';const L=D.items.filter(it=>h.cant&&h.cant[it.id]!=null);return L.length?L.map(it=>`<div><b>${esc(it.n)}</b> ${esc(it.desc.slice(0,60))} <span class="num">${qf(h.cant[it.id])} ${esc(it.unidad)}</span></div>`).join(''):'<span class="sub">Esa copia no tiene ítems cargados.</span>'})()}</div>`:''}
    <div class="bar"><button class="btn sm ghost" data-cact="rhver">${S.rhVer?'Ocultar la copia':'Ver lo que decía ese viernes'}</button></div></div>`:''}
  <div class="hint amarillo">En <b>Real a la fecha</b> escribí cuánto hay hecho <b>en total</b> de cada ítem. Si lo dejás vacío, se toma lo certificado. El cronograma y el resumen de la obra miden el atraso con este avance.</div>
  <div class="panel form" style="grid-template-columns:repeat(auto-fit,minmax(170px,1fr))"><label>Medido al<input type="date" id="r-fecha" value="${esc(S.rf||hoy)}"></label></div>
  <div class="bar">
    <input type="search" id="buscar" placeholder="Buscar ítem o rubro" value="${esc(S.buscar)}" style="flex:1;min-width:200px">
    <label class="bar sub"><input type="checkbox" id="solo" ${S.soloAvance?'checked':''}> Solo ítems con precio</label>
  </div>
  <div class="panel tw"><table>
    <thead><tr><th>N°</th><th>Rubro</th><th>Unid.</th><th class="n">Cant.</th><th class="n">Certificado</th><th class="n">Real a la fecha</th><th class="n">% real</th><th class="n">Sin certificar</th><th class="n">Sin certificar Gs</th></tr></thead>
    <tbody>${rows.join('')||'<tr><td colspan="9" class="sub">Ningún ítem coincide con el filtro.</td></tr>'}</tbody>
  </table></div>
  <div class="totales">
    <div><small>Hecho sin certificar</small><b>${gs(K.sin)}</b></div>
    <div><small>Avance real del contrato</small><b>${pct(K.tot?K.re/K.tot:0)}</b></div>
    <button class="btn primary" data-cact="rguardar" ${over.length||!S.rdirty?'disabled':''}>${S.rdirty?'Guardar avance real':'Guardado'}</button>
    ${S.rdirty?'<button class="btn ghost" data-cact="rdescartar">Descartar cambios</button>':''}
    ${selModo()}<button class="btn" data-cact="pdfreal">Descargar PDF</button>
    <button class="btn" data-cact="rpasar"${over.length||K.sin<=1?'disabled':''}>Pasar al certificado N°${ult+1}</button>
    ${over.length?`<div class="hint rojo letras">No se puede guardar: ${over.map(x=>esc(x.it.n+' '+x.it.desc.slice(0,40))).join(' · ')} supera${over.length>1?'n':''} la cantidad contratada. Si es trabajo extra, cargalo como adicional en Contrato.</div>`:''}
    ${bajo.length?`<div class="hint amarillo letras">${bajo.length} ítem${bajo.length>1?'s tienen':' tiene'} menos avance real que lo ya certificado. Para el cronograma se toma lo certificado.</div>`:''}
  </div>`;
}
async function guardarReal(){const cant={};for(const[k,v]of Object.entries(S.rb||{}))if(v!==''&&v!=null&&isFinite(Number(v)))cant[k]=Number(v);
  const prev=D.real;D.real={cant,fecha:S.rf||hoy};
  try{await window.CDB.saveReal(D)}catch(e){D.real=prev;toast('No se pudo guardar el avance real. Revisá la conexión.');return false}
  S.rb={...cant};S.rraw={};S.rdirty=false;return true}

function vDesembolsos(){
  const R=resumen();
  let aO=0,aA=0;
  const filas=D.des.map((d,i)=>{aO+=d.orig;aA+=d.adic;const cc=D.certs.find(x=>x.n===d.cert);return `<tr><td class="n">${i+1}</td><td class="num">${fdm(d.fecha)}</td><td>${cc?`N°${cc.n}${cc.desde?` <span class="sub">${ddm(cc.desde)} al ${ddm(cc.hasta)}</span>`:''}`:'—'}</td><td class="n">${gs(d.orig)}</td><td class="n">${gs(d.adic)}</td><td class="n">${gs(d.orig+d.adic)}</td><td class="n">${gs(aO+aA)}</td><td class="n">${gs(R.orig+R.adic-aO-aA)}</td><td>${barra((aO+aA)/(R.orig+R.adic))}</td></tr>`}).join('');
  const dO=R.desO-R.certO,dA=R.desA-R.certA;
  return `
  <div class="bar between"><div><h2>Control de desembolsos</h2><div class="sub">Siempre conciliado contra el último certificado emitido (N°${R.ult})</div></div><button class="btn primary" data-cact="pdfdes">Descargar PDF</button></div>
  <div class="panel tw"><table>
    <thead><tr><th></th><th class="n">Original</th><th class="n">Adicional</th><th class="n">Total</th></tr></thead>
    <tbody>
      <tr><td>Presupuesto de obra</td><td class="n">${gs(R.orig)}</td><td class="n">${gs(R.adic)}</td><td class="n">${gs(R.orig+R.adic)}</td></tr>
      <tr><td>Certificado acumulado (N°${R.ult})</td><td class="n">${gs(R.certO)}</td><td class="n">${gs(R.certA)}</td><td class="n">${gs(R.certO+R.certA)}</td></tr>
      <tr><td>Desembolsado</td><td class="n">${gs(R.desO)}</td><td class="n">${gs(R.desA)}</td><td class="n">${gs(R.desO+R.desA)}</td></tr>
      <tr class="subt"><td>Diferencia (desembolsado − certificado)</td><td class="n">${gs(dO)}</td><td class="n">${gs(dA)}</td><td class="n">${gs(dO+dA)}</td></tr>
      <tr><td>Saldo pendiente del contrato</td><td class="n">${gs(R.orig-R.desO)}</td><td class="n">${gs(R.adic-R.desA)}</td><td class="n">${gs(R.orig+R.adic-R.desO-R.desA)}</td></tr>
    </tbody></table></div>
  <div class="panel tw"><table>
    <thead><tr><th class="n">Sem.</th><th>Pagado el</th><th>Certificado · período</th><th class="n">Original</th><th class="n">Adicional</th><th class="n">Total</th><th class="n">Acumulado</th><th class="n">Saldo</th><th>% pagado</th></tr></thead>
    <tbody>${filas}</tbody></table></div>
  <p class="sub">Para registrar un pago, abrí el certificado correspondiente y tocá <b>Registrar pago</b>: toma los montos del certificado, sin tipearlos.</p>`;
}

function vContrato(){
  const R=resumen();const its=D.items.filter(i=>i.sec==='ORIG');
  const vis=its.filter(i=>S.contratoTodo||i.pu>0);
  const rubros=[...new Set(vis.map(i=>i.rubro))];
  const filas=rubros.map(r=>{const xs=vis.filter(i=>i.rubro===r);const tot=xs.reduce((s,i)=>s+i.cant*i.pu,0);const cert=xs.reduce((s,i)=>s+(R.ac[i.id]||0)*i.pu,0);
    return `<tr class="rubro"><td colspan="5">${esc(r||'Sin rubro')}</td><td class="n">${gs(tot)}</td><td class="n">${gs(cert)}</td><td>${barra(tot?cert/tot:0)}</td></tr>`+
    xs.map(i=>{const a=R.ac[i.id]||0;return `<tr class="${a>i.cant+1e-9?'over':''}"><td class="num">${esc(i.n)}</td><td class="desc">${esc(i.desc)}</td><td>${esc(i.unidad)}</td><td class="n">${qf(i.cant)}</td><td class="n">${i.pu?gs(i.pu):'<span class="sub">sin precio</span>'}</td><td class="n">${gs(i.cant*i.pu)}</td><td class="n">${qf(a)}</td><td>${i.cant?barra(a/i.cant,a>i.cant+1e-9):''}</td></tr>`}).join('')}).join('');
  return `
  <div class="bar between"><div><h2>Contrato original</h2><div class="sub">${esc(D.nombre)} · ${esc(D.tipo)} · los precios quedan fijos desde el primer certificado</div></div>
    <div class="bar"><label class="bar sub"><input type="checkbox" id="contrato-todo" ${S.contratoTodo?'checked':''}> Mostrar ítems sin precio</label><button class="btn primary" data-cact="pdfcontrato">Descargar PDF</button></div></div>
  <div class="kpis">
    <div class="kpi"><small>Monto del contrato</small><b>${mill(R.orig)}</b><em>${its.filter(i=>i.pu>0).length} ítems con precio</em></div>
    <div class="kpi"><small>Certificado</small><b>${mill(R.certO)}</b><em>avance ${pct(R.orig?R.certO/R.orig:0)}</em></div>
    <div class="kpi"><small>Saldo del contrato</small><b>${mill(R.orig-R.certO)}</b><em>sin contar adicionales</em></div>
  </div>
  <div class="panel tw"><table>
    <thead><tr><th>N°</th><th>Ítem</th><th>Unid.</th><th class="n">Cant.</th><th class="n">P. unit.</th><th class="n">Total</th><th class="n">Certificado</th><th>Avance</th></tr></thead>
    <tbody>${filas||'<tr><td colspan="8" class="sub">Todavía no hay ítems en el contrato.</td></tr>'}</tbody>
    <tfoot><tr><td></td><td>Total contrato original</td><td colspan="3"></td><td class="n">${gs(R.orig)}</td><td class="n">${gs(R.certO)}</td><td>${barra(R.orig?R.certO/R.orig:0)}</td></tr></tfoot>
  </table></div>
  ${!D.certs.length?`<form class="panel form" id="f-item">
    <h3 style="grid-column:1/-1">Agregar ítem al contrato</h3>
    <label class="wide">Rubro<input id="o-rub" name="rubro" list="rubs" required placeholder="15. INSTALACIÓN ELÉCTRICA"><datalist id="rubs">${[...new Set(its.map(i=>i.rubro).filter(Boolean))].map(r=>`<option value="${esc(r)}">`).join('')}</datalist></label>
    <label>N°<input id="o-n" name="n" placeholder="15.28"></label>
    <label class="wide">Descripción<input id="o-desc" name="desc" required></label>
    <label>Unidad<input id="o-un" name="unidad" required></label>
    <label>Cantidad<input id="o-cant" name="cant" type="text" inputmode="decimal" autocomplete="off" required></label>
    <label>Precio unitario Gs<input id="o-pu" name="pu" type="text" inputmode="decimal" autocomplete="off" required></label>
    <button class="btn primary">Agregar ítem</button>
  </form>`:`<p class="sub">El contrato quedó cerrado con el certificado N°1. Cualquier trabajo extra o cambio se carga en <b>Adicionales</b>.</p>`}
  <form class="panel form" id="f-datos">
    <h3 style="grid-column:1/-1">Datos del contratista</h3>
    <label>Nombre<input id="d-nom" name="nombre" value="${esc(D.nombre)}" required></label>
    <label class="wide">Trabajo<input id="d-tipo" name="tipo" value="${esc(D.tipo)}" required></label>
    <button class="btn">Guardar</button>
  </form>`;
}
/* obra propia: el adicional del contratista pasa al presupuesto del cliente con material y ganancia */
const OBX=()=>(window.ASIS_OBRA&&window.ASIS_OBRA())||{};
const propia=()=>!window.CLI&&OBX().modo==='propia';
function margenObra(){const o=OBX();if(S.mgOid===o.id)return S.margen;S.mgOid=o.id;S.margen=20;if(window.OCFG)window.OCFG.get(o.id).then(c=>{if(c&&S.mgOid===o.id){S.margen=c.margen;const el=document.getElementById('a-mg');if(el&&!el.dataset.tocado){el.value=String(c.margen).replace('.',',');prevCli()}}}).catch(()=>{});return S.margen}
const precioCli=(cant,pu,mat,mg)=>Math.round(((cant||0)*(pu||0)+(mat||0))*(1+(mg||0)/100));
function prevCli(){['f-adic','f-aded'].forEach(id=>{const fm=document.getElementById(id);if(fm)prevForm(fm)})}
function prevForm(fm){const el=fm.querySelector('.ad-prev');if(!el)return;const v=k=>window.numES(fm[k]&&fm[k].value)||0;
  const on=!fm.alcli||fm.alcli.checked;el.innerHTML=on?`El cliente ve: <b>${gs(precioCli(v('cant'),v('pu'),v('mat'),v('margen')))} Gs</b> <span class="sub">(mano de obra + material + ${String(v('margen')).replace('.',',')}%)</span>`:'<span class="sub">No se suma al presupuesto del cliente.</span>'}
function campoCli(it){const mg=it&&it.cli?it.cli.margen:margenObra();const num=v=>v==null?'':String(v).replace('.',',');
  return `<fieldset class="ad-cli wide"><legend>Para el cliente <span class="sub">· obra propia</span></legend>
    <label>Material Gs <span class="sub">(total, si lo ponés vos)</span><input name="mat" type="text" inputmode="decimal" autocomplete="off" value="${it&&it.cli?gs(it.cli.mat||0):''}" placeholder="0"></label>
    <label>Ganancia %<input id="a-mg" name="margen" type="text" inputmode="decimal" autocomplete="off" value="${num(mg)}"></label>
    <label class="ad-chk"><input type="checkbox" name="alcli" ${!it||it.cli?'checked':''}> Sumar al presupuesto del cliente</label>
    <div class="ad-prev wide"></div></fieldset>`}
async function alCliente(it,quitar){const o=OBX();let P;try{P=await window.PDB.get(o.id)}catch(e){P=null}
  if(!P){toast('La obra no tiene presupuesto del cliente: el adicional quedó solo en el contratista');return false}
  const x=P.items.find(p=>p.adic&&p.adic.cid===D.id&&p.adic.iid===it.id);
  if(quitar){if(!x)return true;const cert=(P.certs||[]).some(c=>(c.pres||{})[x.id]>0)||((P.base||{})[x.id]>0);
    if(cert){toast('Ese adicional ya está certificado al cliente: corregilo en Presupuesto');return false}
    P.items=P.items.filter(p=>p!==x)}
  else{const ix=P.indice||1;const m=1+(+it.cli.margen||0)/100;const cant=+it.cant||1;let y=x;
    if(!y){const ad=P.items.filter(p=>p.rubro==='ADICIONALES');const nn=Math.max(0,...ad.map(p=>{const k=/^A(\d+)$/.exec(p.n||'');return k?+k[1]:0}))+1;
      y={id:'pa'+Date.now(),n:'A'+nn,rubro:'ADICIONALES',sector:'',adic:{cid:D.id,iid:it.id}};P.items.push(y)}
    Object.assign(y,{desc:it.desc,unidad:it.unidad,cant:+it.cant||0,mo:Math.round((+it.pu||0)*m/ix),mat:Math.round((+it.cli.mat||0)/cant*m/ix)})}
  try{await window.PDB.save(P)}catch(e){toast('No se pudo guardar el presupuesto del cliente');return false}
  if(window.PRES&&window.PRES.invalidar)window.PRES.invalidar();return true}
document.addEventListener('change',e=>{if(e.target.id!=='rh-sel')return;S.rhSel=e.target.value;render()});
document.addEventListener('input',e=>{const fm=e.target.form;if(!fm||(fm.id!=='f-adic'&&fm.id!=='f-aded'))return;if(e.target.name==='margen')e.target.dataset.tocado='1';prevCli()});
document.addEventListener('change',e=>{const fm=e.target.form;if(fm&&(fm.id==='f-adic'||fm.id==='f-aded')&&e.target.name==='alcli')prevCli()});
function vAdicionales(){
  setTimeout(prevCli,0);
  const R=resumen();const ad=D.items.filter(i=>i.sec==='ADIC');
  const certA=ad.reduce((s,i)=>s+(R.ac[i.id]||0)*i.pu,0);
  const pctA=R.orig?R.adic/R.orig:0;
  return `
  <div class="bar between"><div><h2>Adicionales</h2><div class="sub">${esc(D.nombre)} · obra extra fuera del contrato original, con su propio control y pago</div></div><button class="btn primary" data-cact="pdfadic">Descargar PDF</button></div>
  <div class="kpis">
    <div class="kpi ${pctA>0.05?'bad':''}"><small>Total adicionales</small><b>${mill(R.adic)}</b><em>${pct(pctA)} sobre el contrato original${pctA>0.05?' · supera el 5%':''}</em></div>
    <div class="kpi"><small>Certificado</small><b>${mill(certA)}</b><em>${pct(R.adic?certA/R.adic:0)} de los adicionales</em></div>
    <div class="kpi"><small>Pagado</small><b>${mill(R.desA)}</b><em>saldo ${mill(R.adic-R.desA)}</em></div>
  </div>
  <div class="panel tw"><table>
    <thead><tr><th>N°</th><th>Adicional</th><th>Aprobado</th><th>Unid.</th><th class="n">Cant.</th><th class="n">P. unit.</th><th class="n">Total</th><th class="n">Certificado</th><th>Avance</th><th class="ad-ed-td"></th></tr></thead>
    <tbody>${ad.map(i=>{const a=R.ac[i.id]||0;return `<tr class="${a>i.cant+1e-9?'over':''} ad-fila" data-cact="adeditar" data-id="${esc(i.id)}" title="Tocá para editar"><td class="num">${esc(i.n)}</td><td class="desc">${esc(i.desc)}${i.motivo?`<div class="sub">${esc(i.motivo)}</div>`:''}</td><td class="num">${i.aprobado?fdm(i.aprobado):'—'}</td><td>${esc(i.unidad)}</td><td class="n">${qf(i.cant)}</td><td class="n">${gs(i.pu)}</td><td class="n">${gs(i.cant*i.pu)}</td><td class="n">${qf(a)}</td><td>${barra(i.cant?a/i.cant:0,a>i.cant+1e-9)}</td><td class="ad-ed-td"><button type="button" class="btn sm ghost" data-cact="adeditar" data-id="${esc(i.id)}">Editar</button></td></tr>`}).join('')||'<tr><td colspan="10" class="sub">Sin adicionales por ahora.</td></tr>'}</tbody>
    <tfoot><tr><td></td><td>Total adicionales</td><td colspan="4"></td><td class="n">${gs(R.adic)}</td><td class="n">${gs(certA)}</td><td></td><td class="ad-ed-td"></td></tr></tfoot>
  </table></div>
  <form class="panel form" id="f-adic">
    <h3 style="grid-column:1/-1">Agregar adicional</h3>
    <label class="wide">Descripción<input id="a-desc" name="desc" required placeholder="Ej.: Reparación de vallado por tormenta"></label>
    <label class="wide">Motivo<input id="a-mot" name="motivo" placeholder="Ej.: pedido del cliente, lluvia, cambio de proyecto"></label>
    <label>Aprobado el<input id="a-apr" name="aprobado" type="date" value="${hoy}"></label>
    <label>Unidad<input id="a-un" name="unidad" required placeholder="gl"></label>
    <label>Cantidad<input id="a-cant" name="cant" type="text" inputmode="decimal" autocomplete="off" required></label>
    <label>Precio unitario Gs<input id="a-pu" name="pu" type="text" inputmode="decimal" autocomplete="off" required></label>
    ${propia()?campoCli(null):''}
    <button class="btn primary">Agregar adicional</button>
  </form>
  <p class="sub">Los adicionales aparecen en cada certificado debajo del contrato original, en su propio rubro, y se suman aparte como "Total adicional". Para corregir o eliminar uno, tocá su fila.</p>${vAdEd()}`;
}
function usoAdic(id){const cs=D.certs.filter(c=>Number(c.pres&&c.pres[id]));const q=cs.reduce((s,c)=>s+Number(c.pres[id]),0);const pg=cs.filter(c=>D.des.some(d=>d.cert===c.n));return{q,certs:cs,pagos:pg}}
function vAdEd(){if(!S.adEd)return'';setTimeout(prevCli,0);const it=D.items.find(x=>x.id===S.adEd&&x.sec==='ADIC');if(!it){S.adEd=null;return''}
  const U=usoAdic(it.id);const bloq=U.q>0;const num=v=>v==null?'':String(v).replace('.',',');
  return `<div class="rs-ov" data-cact="adcerrar"></div><div class="rs-win ancho" role="dialog" aria-modal="true" aria-label="Editar adicional">
  <div class="rs-wh"><b>Editar adicional ${esc(it.n)}</b><button type="button" class="rs-x" data-cact="adcerrar" aria-label="Cerrar sin guardar">✕</button></div>
  <form class="rs-wc" id="f-aded" autocomplete="off">
    ${bloq?`<div class="hint amarillo">Este adicional ya tiene <b>${qf(U.q)} ${esc(it.unidad)}</b> certificados en ${U.certs.map(c=>'N°'+c.n).join(', ')}. Si cambiás el precio, se recalcula el monto de esos certificados${U.pagos.length?` y de su${U.pagos.length>1?'s':''} pago${U.pagos.length>1?'s':''} en Desembolsos`:''}. La cantidad no puede quedar por debajo de lo certificado.</div>`:''}
    <div class="form" style="padding:0">
      <label>N°<input name="n" value="${esc(it.n)}" required></label>
      <label class="wide">Descripción<textarea name="desc" rows="2" required>${esc(it.desc)}</textarea></label>
      <label class="wide">Motivo<input name="motivo" value="${esc(it.motivo||'')}" placeholder="Ej.: pedido del cliente, lluvia, cambio de proyecto"></label>
      <label>Aprobado el<input name="aprobado" type="date" value="${esc(it.aprobado||'')}"></label>
      <label>Unidad<input name="unidad" value="${esc(it.unidad)}" required></label>
      <label>Cantidad<input name="cant" type="text" inputmode="decimal" value="${num(it.cant)}" required></label>
      <label>Precio unitario Gs<input name="pu" type="text" inputmode="decimal" value="${gs(it.pu)}" required></label>
      ${propia()?campoCli(it):''}
    </div>
    <div class="sub" style="margin:6px 0 10px">Total actual: <b>${gs(it.cant*it.pu)} Gs</b></div>
    <div class="bar"><button class="btn primary">Guardar cambios</button><button type="button" class="btn ghost" data-cact="adcerrar">Cancelar</button></div>
    <div style="margin-top:14px;padding-top:12px;border-top:1px solid var(--line)">${S.adBorrar?(bloq?`<div class="hint rojo">No se puede eliminar: ya está certificado en ${U.certs.map(c=>'N°'+c.n).join(', ')}. Si ya no va, bajá su cantidad a lo certificado o corregí esos certificados primero.</div><button type="button" class="btn ghost" data-cact="adborrarno">Entendido</button>`
      :`<div class="hint rojo"><b>¿Eliminar el adicional ${esc(it.n)} "${esc(it.desc.slice(0,70))}"?</b> Se descuentan ${gs(it.cant*it.pu)} Gs de los adicionales. No se puede deshacer.</div><div class="bar"><button type="button" class="btn" style="background:var(--bad);color:#fff" data-cact="adborrarsi">Sí, eliminar</button><button type="button" class="btn ghost" data-cact="adborrarno">No, volver</button></div>`)
      :`<button type="button" class="btn ghost" style="color:var(--bad)" data-cact="adborrar">Eliminar este adicional…</button>`}</div>
  </form></div>`}


/* ---------- PDF ---------- */
const PK=()=>window.PDFK;
const enLetras=n=>(window.letrasGs?window.letrasGs(n):letras(n));
const pdfModo=()=>{const el=document.getElementById('pdf-modo');const v=el?el.value:'ejec';try{localStorage.setItem('pdf_modo',v)}catch(e){}return v};
const pdfModoGuardado=()=>{try{return localStorage.getItem('pdf_modo')||'ejec'}catch(e){return 'ejec'}};
const selModo=()=>`<select id="pdf-modo" aria-label="Ítems del PDF" title="Qué ítems lleva el PDF"><option value="ejec" ${pdfModoGuardado()==='ejec'?'selected':''}>PDF: solo ítems ejecutados</option><option value="todos" ${pdfModoGuardado()==='todos'?'selected':''}>PDF: todos los ítems</option></select>`;
function pdfCertificado(n,modo){
  const P=PK();if(!P||!P.ok())return;const c=D.certs.find(x=>x.n===n);if(!c)return;
  const ant=acumHasta(n-1);const doc=P.nuevo('landscape');
  let y=P.titulo(doc,'CERTIFICADO N°'+n+' · '+(D.tipo||'').toUpperCase(),[['Obra:',OBRA.obra],['Cliente:',OBRA.cliente],['Dirección:',OBRA.direccion],['Contratista:',D.nombre],['Período:',c.desde?`${ddm(c.desde)}/${c.desde.slice(0,4)} al ${ddm(c.hasta)}/${c.hasta.slice(0,4)}`:'']]);
  const body=[];let tO=0,tA=0,lastR=null,sub=null;
  const cierra=()=>{if(sub&&(sub.t||sub.ma||sub.mp)){body.push([{content:'Subtotal',colSpan:5,styles:{fontStyle:'bold',halign:'right'}},{content:gs(sub.t),styles:{fontStyle:'bold',halign:'right'}},'','','','',{content:gs(sub.ma),styles:{fontStyle:'bold',halign:'right'}},{content:gs(sub.mp),styles:{fontStyle:'bold',halign:'right'}},{content:gs(sub.mac),styles:{fontStyle:'bold',halign:'right'}}])}};
  for(const it of D.items){
    const a=ant[it.id]||0,p=Number(c.pres[it.id]||0),ac=a+p;
    if(modo==='ejec'?!(ac>0):!(it.pu>0||ac>0))continue;
    if(it.rubro!==lastR){cierra();sub={t:0,ma:0,mp:0,mac:0};body.push([{content:it.rubro||'',colSpan:13,styles:{fillColor:[238,238,238],fontStyle:'bold'}}]);lastR=it.rubro}
    const mA=a*it.pu,mP=p*it.pu,mAc=ac*it.pu;sub.t+=it.cant*it.pu;sub.ma+=mA;sub.mp+=mP;sub.mac+=mAc;
    if(it.sec==='ADIC')tA+=mP;else tO+=mP;
    body.push([it.n,it.desc,it.unidad,qf(it.cant),gs(it.pu),gs(it.cant*it.pu),qf(a),p?qf(p):'',qf(ac),it.cant?pct(ac/it.cant):'',gs(mA),p?gs(mP):'',gs(mAc)]);
  }
  cierra();
  const R=(()=>{const s0=resumen();return s0})();
  y=P.tabla(doc,{startY:y,head:[[{content:'N°'},{content:'Descripción'},{content:'Unid.'},{content:'Cant.'},{content:'P. unit.'},{content:'P. total'},{content:'Anterior'},{content:'Presente'},{content:'Acumulado'},{content:'% av.'},{content:'Monto anterior'},{content:'Monto presente'},{content:'Monto acumulado'}]],
    body,styles:{fontSize:7.2,cellPadding:1.1,overflow:'linebreak',valign:'middle'},headStyles:{fillColor:[230,230,230],textColor:0,fontStyle:'bold',halign:'center',valign:'middle'},columnStyles:{0:{cellWidth:10},1:{cellWidth:'auto',minCellWidth:80},2:{cellWidth:10,halign:'center'},3:{cellWidth:13,halign:'right'},4:{cellWidth:16,halign:'right'},5:{cellWidth:19,halign:'right'},6:{cellWidth:14,halign:'right'},7:{cellWidth:14,halign:'right',fontStyle:'bold'},8:{cellWidth:16,halign:'right'},9:{cellWidth:11,halign:'right'},10:{cellWidth:19,halign:'right'},11:{cellWidth:19,halign:'right',fontStyle:'bold'},12:{cellWidth:20,halign:'right'}}});
  const total=tO+tA;
  if(y>150){doc.addPage();y=P.TOP}
  y=P.tabla(doc,{startY:y+5,theme:'plain',tableWidth:110,margin:{left:297-P.MR-110,right:P.MR,top:P.TOP},body:[['TOTAL CERTIFICADO',gs(tO)],['TOTAL ADICIONAL',gs(tA)],['TOTAL A PAGAR EN GS.',gs(total)]],
    styles:{fontSize:10,fontStyle:'bold'},columnStyles:{1:{halign:'right'}},didParseCell:d=>{if(d.row.index===2){d.cell.styles.lineWidth={top:0.4};d.cell.styles.lineColor=0}}});
  doc.setFont('times','normal');doc.setFontSize(9.5);doc.text('En letras: '+enLetras(total)+' guaraníes.',P.ML,y+6);
  P.firmas(doc,y+6,['Profesional '+OBRA.empresa+'\n'+(OBRA.firma||''),'Contratista\n'+D.nombre]);
  if(modo==='ejec'){doc.setFont('times','italic');doc.setFontSize(8);doc.text('Se muestran solo los ítems con avance ejecutado.',P.ML,y+16)}
  P.cerrar(doc,`Certificado_${n}_${D.nombre}_${c.desde||hoy}${modo==='ejec'?'_ejecutados':''}`);
}
/* PDF del avance real (borrador interno): lo que se ve en pantalla, con o sin guardar */
function pdfReal(modo){
  const P=PK();if(!P||!P.ok())return;
  const cant=S.rb!=null?S.rb:((D.real&&D.real.cant)||{});const fecha=(S.rb!=null?S.rf:(D.real&&D.real.fecha))||hoy;
  const K=calcReal(cant);const doc=P.nuevo('landscape');
  let y=P.titulo(doc,'AVANCE REAL · BORRADOR · '+(D.tipo||'').toUpperCase(),[['Obra:',OBRA.obra],['Cliente:',OBRA.cliente],['Contratista:',D.nombre],['Medido al:',`${ddm(fecha)}/${fecha.slice(0,4)}`],['Certificados emitidos:',K.R.ult?'hasta el N°'+K.R.ult:'ninguno']]);
  const body=[];let lastR=null,sub=null;const b=v=>({content:v,styles:{fontStyle:'bold',halign:'right'}});
  const cierra=()=>{if(sub&&(sub.t||sub.mc||sub.mr)){body.push([{content:'Subtotal',colSpan:5,styles:{fontStyle:'bold',halign:'right'}},b(gs(sub.t)),'','','','',b(gs(sub.mc)),b(gs(sub.mr)),b(sub.ms?gs(sub.ms):'')])}};
  for(const x of K.L){const it=x.it;
    if(modo==='ejec'?!(x.e>0):!(it.pu>0||x.e>0))continue;
    if(it.rubro!==lastR){cierra();sub={t:0,mc:0,mr:0,ms:0};body.push([{content:it.rubro||'',colSpan:13,styles:{fillColor:[238,238,238],fontStyle:'bold'}}]);lastR=it.rubro}
    const mc=x.c*it.pu,mr=x.e*it.pu,ms=x.d*it.pu;sub.t+=it.cant*it.pu;sub.mc+=mc;sub.mr+=mr;sub.ms+=ms;
    body.push([it.n,it.desc,it.unidad,qf(it.cant),gs(it.pu),gs(it.cant*it.pu),qf(x.c),qf(x.e),it.cant?pct(x.e/it.cant):'',x.d>1e-9?qf(x.d):'',gs(mc),gs(mr),x.d>1e-9?gs(ms):''])}
  cierra();
  y=P.tabla(doc,{startY:y,head:[['N°','Descripción','Unid.','Cant.','P. unit.','P. total','Certificado','Real','% real','Sin certif.','Monto certificado','Monto real','Sin certificar Gs']],
    body:body.length?body:[[{content:'Ningún ítem con avance.',colSpan:13}]],styles:{fontSize:7.2,cellPadding:1.1,overflow:'linebreak',valign:'middle'},headStyles:{fillColor:[230,230,230],textColor:0,fontStyle:'bold',halign:'center',valign:'middle'},
    columnStyles:{0:{cellWidth:10},1:{cellWidth:'auto',minCellWidth:80},2:{cellWidth:10,halign:'center'},3:{cellWidth:13,halign:'right'},4:{cellWidth:16,halign:'right'},5:{cellWidth:19,halign:'right'},6:{cellWidth:15,halign:'right'},7:{cellWidth:14,halign:'right',fontStyle:'bold'},8:{cellWidth:11,halign:'right'},9:{cellWidth:14,halign:'right'},10:{cellWidth:19,halign:'right'},11:{cellWidth:19,halign:'right',fontStyle:'bold'},12:{cellWidth:20,halign:'right'}}});
  if(y>150){doc.addPage();y=P.TOP}
  y=P.tabla(doc,{startY:y+5,theme:'plain',tableWidth:130,margin:{left:297-P.MR-130,right:P.MR,top:P.TOP},body:[['CERTIFICADO ACUMULADO',gs(K.ce)+'  ('+pct(K.tot?K.ce/K.tot:0)+')'],['AVANCE REAL',gs(K.re)+'  ('+pct(K.tot?K.re/K.tot:0)+')'],['HECHO SIN CERTIFICAR EN GS.',gs(K.sin)]],
    styles:{fontSize:10,fontStyle:'bold'},columnStyles:{1:{halign:'right'}},didParseCell:d=>{if(d.row.index===2){d.cell.styles.lineWidth={top:0.4};d.cell.styles.lineColor=0}}});
  doc.setFont('times','italic');doc.setFontSize(8);doc.text('Documento interno de la dirección. No es un certificado. Porcentajes sobre el contrato original.'+(modo==='ejec'?' Se muestran solo los ítems con avance.':''),P.ML,y+6);
  P.cerrar(doc,`Avance_real_${D.nombre}_${fecha}${modo==='ejec'?'_ejecutados':''}`);
}
function pdfDesembolsos(){
  const P=PK();if(!P||!P.ok())return;const R=resumen();const doc=P.nuevo('portrait');
  let y=P.titulo(doc,'CONTROL DE DESEMBOLSOS',[['Obra:',OBRA.obra],['Cliente:',OBRA.cliente],['Contratista:',D.nombre+' · '+D.tipo],['Fecha:',fdm(hoy)]]);
  y=P.tabla(doc,{startY:y,head:[['','Original','Adicional','Total']],body:[
    ['Presupuesto de obra',gs(R.orig),gs(R.adic),gs(R.orig+R.adic)],['Certificado acumulado (N°'+R.ult+')',gs(R.certO),gs(R.certA),gs(R.certO+R.certA)],
    ['Desembolsado',gs(R.desO),gs(R.desA),gs(R.desO+R.desA)],['Diferencia (desembolsado − certificado)',gs(R.desO-R.certO),gs(R.desA-R.certA),gs(R.desO+R.desA-R.certO-R.certA)],
    ['Saldo pendiente',gs(R.orig-R.desO),gs(R.adic-R.desA),gs(R.orig+R.adic-R.desO-R.desA)]],columnStyles:{1:{halign:'right'},2:{halign:'right'},3:{halign:'right'}}});
  let aT=0;const body=D.des.map((d,i)=>{aT+=d.orig+d.adic;const cc=D.certs.find(x=>x.n===d.cert);return[String(i+1),fdm(d.fecha),cc?('N°'+cc.n+(cc.desde?' · '+ddm(cc.desde)+' al '+ddm(cc.hasta):'')):'—',gs(d.orig),gs(d.adic),gs(d.orig+d.adic),gs(aT),pct(aT/((R.orig+R.adic)||1))]});
  y=P.tabla(doc,{startY:y+6,head:[['Sem.','Pagado el','Certificado · período','Original','Adicional','Total','Acumulado','% pagado']],body:body.length?body:[[{content:'Sin pagos registrados.',colSpan:8}]],
    styles:{fontSize:8},columnStyles:{3:{halign:'right'},4:{halign:'right'},5:{halign:'right'},6:{halign:'right'},7:{halign:'right'}}});
  P.firmas(doc,y,['Aprobación cliente\n'+(OBRA.cliente||''),'Aprobación '+OBRA.empresa+'\n'+(OBRA.firma||'')]);
  P.cerrar(doc,`Desembolsos_${D.nombre}_${hoy}`);
}

function pdfContrato(){
  const P=PK();if(!P||!P.ok())return;const R=resumen();const doc=P.nuevo('landscape');
  let y=P.titulo(doc,'CONTRATO · '+(D.tipo||'').toUpperCase(),[['Obra:',OBRA.obra],['Cliente:',OBRA.cliente],['Dirección:',OBRA.direccion],['Contratista:',D.nombre],['Fecha:',fdm(hoy)]]);
  const body=[];let lastR=null,sub=null;
  const cierra=()=>{if(sub)body.push([{content:'Subtotal',colSpan:5,styles:{fontStyle:'bold',halign:'right'}},{content:gs(sub.t),styles:{fontStyle:'bold',halign:'right'}},'',{content:gs(sub.c),styles:{fontStyle:'bold',halign:'right'}},{content:pct(sub.t?sub.c/sub.t:0),styles:{fontStyle:'bold',halign:'right'}}])};
  D.items.filter(i=>i.sec==='ORIG'&&(i.pu>0||(R.ac[i.id]||0)>0)).forEach(i=>{
    if(i.rubro!==lastR){cierra();sub={t:0,c:0};body.push([{content:i.rubro||'',colSpan:9,styles:{fillColor:[238,238,238],fontStyle:'bold'}}]);lastR=i.rubro}
    const a=R.ac[i.id]||0;sub.t+=i.cant*i.pu;sub.c+=a*i.pu;
    body.push([i.n,i.desc,i.unidad,qf(i.cant),gs(i.pu),gs(i.cant*i.pu),qf(a),gs(a*i.pu),i.cant?pct(a/i.cant):'']);
  });cierra();
  y=P.tabla(doc,{startY:y,head:[['N°','Ítem','Unid.','Cant.','P. unit.','P. total','Cant. certificada','Monto certificado','% avance']],body:body.length?body:[[{content:'Sin ítems en el contrato.',colSpan:9}]],
    foot:[[{content:'TOTAL CONTRATO ORIGINAL',colSpan:5},{content:gs(R.orig),styles:{halign:'right'}},'',{content:gs(R.certO),styles:{halign:'right'}},{content:pct(R.orig?R.certO/R.orig:0),styles:{halign:'right'}}]],
    styles:{fontSize:7.6,cellPadding:1.1},columnStyles:{0:{cellWidth:11},1:{cellWidth:95},2:{cellWidth:12},3:{halign:'right'},4:{halign:'right'},5:{halign:'right'},6:{halign:'right'},7:{halign:'right'},8:{halign:'right'}}});
  doc.setFont('times','normal');doc.setFontSize(9.5);doc.text('Monto del contrato original en letras: '+enLetras(R.orig)+' guaraníes.',P.ML,y+6);
  if(R.adic)doc.text('Adicionales aprobados: '+gs(R.adic)+' Gs ('+pct(R.adic/R.orig)+' sobre el original), detallados en su planilla aparte.',P.ML,y+11);
  P.firmas(doc,y+10,['Profesional '+OBRA.empresa+'\n'+(OBRA.firma||''),'Contratista\n'+D.nombre]);
  P.cerrar(doc,`Contrato_${D.nombre}_${hoy}`);
}
function pdfAdicionales(){
  const P=PK();if(!P||!P.ok())return;const R=resumen();const ad=D.items.filter(i=>i.sec==='ADIC');const doc=P.nuevo('landscape');
  let y=P.titulo(doc,'ADICIONALES (OBRA EXTRA) · '+(D.tipo||'').toUpperCase(),[['Obra:',OBRA.obra],['Cliente:',OBRA.cliente],['Contratista:',D.nombre],['Fecha:',fdm(hoy)]]);
  let tc=0;const body=ad.map(i=>{const a=R.ac[i.id]||0;tc+=a*i.pu;return[i.n,i.desc+(i.motivo?'\nMotivo: '+i.motivo:''),i.aprobado?fdm(i.aprobado):'—',i.unidad,qf(i.cant),gs(i.pu),gs(i.cant*i.pu),qf(a),gs(a*i.pu),i.cant?pct(a/i.cant):'']});
  y=P.tabla(doc,{startY:y,head:[['N°','Adicional','Aprobado','Unid.','Cant.','P. unit.','Total','Cant. certificada','Monto certificado','% avance']],body:body.length?body:[[{content:'Sin adicionales.',colSpan:10}]],
    foot:[[{content:'TOTAL ADICIONALES',colSpan:6},{content:gs(R.adic),styles:{halign:'right'}},'',{content:gs(tc),styles:{halign:'right'}},'']],
    styles:{fontSize:8},columnStyles:{0:{cellWidth:11},1:{cellWidth:95},4:{halign:'right'},5:{halign:'right'},6:{halign:'right'},7:{halign:'right'},8:{halign:'right'},9:{halign:'right'}}});
  y=P.tabla(doc,{startY:y+5,theme:'plain',tableWidth:120,body:[['Contrato original',gs(R.orig)],['Adicionales',gs(R.adic)+'  ('+pct(R.orig?R.adic/R.orig:0)+')'],['Total contratado',gs(R.orig+R.adic)],['Adicionales pagados',gs(R.desA)],['Saldo de adicionales',gs(R.adic-R.desA)]],
    styles:{fontSize:9.5},columnStyles:{1:{halign:'right',fontStyle:'bold'}}});
  doc.setFont('times','normal');doc.setFontSize(9.5);doc.text('Total adicionales en letras: '+enLetras(R.adic)+' guaraníes.',P.ML,y+6);
  P.firmas(doc,y+6,['Aprobación cliente\n'+(OBRA.cliente||''),'Profesional '+OBRA.empresa+'\n'+(OBRA.firma||''),'Contratista\n'+D.nombre]);
  P.cerrar(doc,`Adicionales_${D.nombre}_${hoy}`);
}
function pdfResumen(){
  const P=PK();if(!P||!P.ok())return;const doc=P.nuevo('landscape');
  let y=P.titulo(doc,'RESUMEN DE CONTRATISTAS',[['Obra:',OBRA.obra],['Cliente:',OBRA.cliente],['Ubicación:',OBRA.direccion],['Fecha:',fdm(hoy)]]);
  let T={o:0,a:0,ce:0,pa:0};
  const body=ALL.contratistas.map(c=>{const R=conR(c);const ce=R.certO+R.certA,pa=R.desO+R.desA;T.o+=R.orig;T.a+=R.adic;T.ce+=ce;T.pa+=pa;
    return[c.nombre,c.tipo,gs(R.orig),gs(R.adic),String(R.ult),gs(ce),pct(R.orig?R.certO/R.orig:0),gs(pa),gs(R.orig+R.adic-pa),R.alertas.length?R.alertas.map(a=>a[1].replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim().split('.')[0]).join(' · '):'En regla']});
  y=P.tabla(doc,{startY:y,head:[['Contratista','Trabajo','Contrato','Adicionales','Cert.','Certificado','Avance','Pagado','Saldo','Controles']],body,
    foot:[['Total','',gs(T.o),gs(T.a),'',gs(T.ce),'',gs(T.pa),gs(T.o+T.a-T.pa),'']],styles:{fontSize:8},
    columnStyles:{2:{halign:'right'},3:{halign:'right'},4:{halign:'right'},5:{halign:'right'},6:{halign:'right'},7:{halign:'right'},8:{halign:'right'},9:{cellWidth:70}}});
  P.firmas(doc,y,['Dirección de Obra\n'+OBRA.empresa]);
  P.cerrar(doc,`Resumen_contratistas_${hoy}`);
}

const TABS=[['contratistas','Todos'],['resumen','Resumen'],['certificado','Certificados'],['real','Avance real'],['desembolsos','Desembolsos'],['contrato','Contrato'],['adicionales','Adicionales']];
function render(){
  const ROOT=document.getElementById('cert-root');if(!ROOT)return;
  const o=window.ASIS_OBRA&&window.ASIS_OBRA();if(o){OBRA.obra=o.nombre;OBRA.cliente=o.cliente||'';OBRA.direccion=o.ubicacion||'';if(window.MEMB){const m=window.MEMB(o);OBRA.empresa=m.nombre;OBRA.ruc=m.ruc||'';OBRA.firma=m.prof||''}}
  const oid=o?o.id:null;
  if(oid!==OBRA_CARGADA){ROOT.innerHTML='<p class="sub">Cargando contratistas…</p>';asegurar(oid);return}
  if(window.CERT_IR){const x=window.CERT_IR;window.CERT_IR=null;const i=ALL.contratistas.findIndex(c=>c.id===x.cid);if(i>=0){usar(i);S.tab='certificado';S.cert=x.n;S.soloAvance=true}}
  if(!D&&S.tab!=='contratistas')S.tab='contratistas';
  if(S.tab==='real'&&!verReal())S.tab='certificado';
  const V={contratistas:vTodos,resumen:vRes,certificado:vCertificado,real:vReal,desembolsos:vDesembolsos,contrato:vContrato,adicionales:vAdicionales}[S.tab];
  const foco=document.activeElement&&document.activeElement.id;
  ROOT.innerHTML=`<div class="subnav">
    <div class="subnav-p">${(()=>{const sub=TABS.filter(([k])=>k!=='contratistas'&&k!=='resumen'&&(k!=='real'||verReal()));const enC=S.tab!=='contratistas'&&D;
      return `<button class="chip-p" data-ctab="contratistas" aria-pressed="${S.tab==='contratistas'}">Todos</button>`+ALL.contratistas.map((c,i)=>{const sel=enC&&i===S.sel;
        return `<button class="chip-p solo-lateral" data-lvl="1" data-cact="abrir" data-i="${i}" aria-pressed="${sel?'true':'false'}">${esc(c.nombre.split(' (')[0])}</button>`+(sel?sub.map(([k,t])=>`<button class="chip-p" data-lvl="2" data-ctab="${k}" aria-pressed="${S.tab===k}">${t}</button>`).join(''):'')}).join('')})()}</div>
    ${S.tab!=='contratistas'?`<select id="sel" aria-label="Contratista">${ALL.contratistas.map((c,i)=>`<option value="${i}" ${i===S.sel?'selected':''}>${esc(c.nombre)} · ${esc(c.tipo.replace('Mano de obra · ',''))}</option>`).join('')}</select>`:''}
  </div>${(()=>{const h=V();const ban=S.tab==='certificado'&&D&&window.APROB&&D.certs.some(x=>x.n===S.cert)?window.APROB.banner('cert_contratista',D.id+':'+S.cert,apbInfo(D,S.cert)):'';return ban+h})()}`;
  if(foco){const el=document.getElementById(foco);if(el&&ROOT.contains(el)){el.focus();if(el.type==='text'&&el.setSelectionRange){const n=el.value.length;el.setSelectionRange(n,n)}}}
  if(S.tab==='contratistas')llenarMO();
  if(S.tab==='resumen'&&D.cuadrilla)cruceHTML().then(h=>{const e=document.getElementById('cruce');if(e)e.innerHTML=h});
}
window.CERT={mount:render};
document.addEventListener('click',async e=>{
  if(!document.getElementById('cert-root'))return;const t=e.target.closest('[data-ctab],[data-cact]');if(!t)return;
  if(t.dataset.ctab){S.tab=t.dataset.ctab;render();return}
  const a=t.dataset.cact;
  if(a==='abrir'){usar(+t.dataset.i);S.tab='certificado';S.cert=null;render();window.scrollTo(0,0);return}
  if(a==='pdfcert'){return pdfCertificado(+t.dataset.n,pdfModo())}
  if(a==='pdfdes'){return pdfDesembolsos()}
  if(a==='pdfreal'){if(!verReal())return;return pdfReal(pdfModo())}
  if(a==='pdfres'){return pdfResumen()}
  if(a==='pdfcontrato'){return pdfContrato()}
  if(a==='pdfadic'){return pdfAdicionales()}
  if(a==='adeditar'){if(window.CLI)return;S.adEd=t.dataset.id;S.adBorrar=false;return render()}
  if(a==='adcerrar'){S.adEd=null;S.adBorrar=false;return render()}
  if(a==='adborrar'){S.adBorrar=true;return render()}
  if(a==='adborrarno'){S.adBorrar=false;return render()}
  if(a==='adborrarsi'){const id=S.adEd;if(usoAdic(id).q>0)return;const it=D.items.find(x=>x.id===id);if(it&&it.cli&&!(await alCliente(it,true)))return;D.items=D.items.filter(x=>x.id!==id);S.adEd=null;S.adBorrar=false;guardar();render();return toast('Adicional '+(it?it.n:'')+' eliminado')}
  if(a==='vercert'){S.cert=+t.dataset.n;S.soloAvance=true;if(S.ed){S.ed=null;S.borrador={};S.raw={}}S.anular=null;return render()}
  if(a==='corregir'){const c=D.certs.find(x=>x.n===+t.dataset.n);if(!c)return;S.ed=c.n;S.borrador={...c.pres};S.raw={};S.soloAvance=true;S.anular=null;return render()}
  if(a==='cancelared'){S.ed=null;S.borrador={};S.raw={};return render()}
  if(a==='guardared'){const c=D.certs.find(x=>x.n===S.ed);if(!c)return;const pres={};for(const[k,v]of Object.entries(S.borrador))if(Number(v))pres[k]=Number(v);
    c.pres=pres;c.corregido=hoy;const pg=D.des.find(d=>d.cert===c.n);if(pg){const m=montoCert(c);pg.orig=m.o;pg.adic=m.ad;pg.total=m.t}
    S.ed=null;S.borrador={};S.raw={};guardar();if(window.APROB&&window.APROB.get('cert_contratista',D.id+':'+c.n))apbPedir(D,c.n);render();return toast(`Certificado N°${c.n} corregido`+(pg?' · pago actualizado':''))}
  if(a==='anularcert'){const n=+t.dataset.n;if(S.anular!==n){S.anular=n;return render()}
    D.certs=D.certs.filter(x=>x.n!==n);D.des=D.des.filter(d=>d.cert!==n);S.anular=null;S.cert=null;S.ed=null;guardar();if(window.APROB)window.APROB.quitar(OBRA_CARGADA,'cert_contratista',D.id+':'+n);render();return toast(`Certificado N°${n} anulado`)}
  if(a==='emitir'){const ult=D.certs.length?D.certs[D.certs.length-1].n:0;const pres={};for(const[k,v]of Object.entries(S.borrador))if(Number(v))pres[k]=Number(v);
    D.certs.push({n:ult+1,fecha:hoy,desde:S.per,hasta:addDay(S.per,6),pres});S.borrador={};S.raw={};S.per=null;S.cert=ult+1;guardar();apbPedir(D,ult+1);render();return toast(`Certificado N°${ult+1} emitido`)}
  if(a==='rdescartar'){S.rb=null;return render()}
  if(a==='rguardar'){t.disabled=true;guardarReal().then(okk=>{S.rhCid=null;render();if(okk)toast('Avance real guardado · copia de la semana actualizada')});return}
  if(a==='rhver'){S.rhVer=!S.rhVer;return render()}
  if(a==='rpasar'){t.disabled=true;(async()=>{if(S.rdirty&&!(await guardarReal()))return render();
    const K=calcReal(S.rb||{});const pres={};K.L.forEach(x=>{if(x.d>1e-9)pres[x.it.id]=Math.round(x.d*1e6)/1e6});
    if(!Object.keys(pres).length){render();return toast('No hay avance sin certificar')}
    S.tab='certificado';S.cert=K.R.ult+1;S.ed=null;S.borrador=pres;S.raw={};S.per=null;S.soloAvance=true;S.anular=null;render();window.scrollTo(0,0);
    toast('Se cargó en Presente todo lo hecho sin certificar. Bajá lo que no quieras certificar esta semana.')})();return}
  if(a==='pagar'){const c=D.certs.find(x=>x.n===+t.dataset.n);const m=montoCert(c);D.des.push({sem:D.des.length+1,fecha:c.hasta?addDay(c.hasta,1):hoy,orig:m.o,adic:m.ad,total:m.t,cert:c.n});D.des.sort((a,b)=>a.fecha<b.fecha?-1:1);guardar();render();return toast('Pago registrado en Desembolsos')}

});
document.addEventListener('input',e=>{
  if(!document.getElementById('cert-root'))return;const t=e.target;
  if(t.id==='buscar'){S.buscar=t.value;return render()}
  if(t.dataset.rid){const k=t.dataset.rid;S.rraw=S.rraw||{};S.rraw[k]=t.value;if(!t.value.trim())delete S.rb[k];else{const v=window.numES(t.value);S.rb[k]=v==null?0:v}S.rdirty=true;clearTimeout(S.k);S.k=setTimeout(render,500);return}
  if(t.dataset.id){S.raw=S.raw||{};S.raw[t.dataset.id]=t.value;const v=window.numES(t.value);S.borrador[t.dataset.id]=v==null?0:v;clearTimeout(S.k);S.k=setTimeout(render,500)}
});
document.addEventListener('change',e=>{if(!document.getElementById('cert-root'))return;if(e.target.id==='solo'){S.soloAvance=e.target.checked;render()}if(e.target.id==='contrato-todo'){S.contratoTodo=e.target.checked;return render()}if(e.target.id==='r-fecha'&&e.target.value){S.rf=e.target.value;S.rdirty=true;return render()}if(e.target.id==='c-desde'&&e.target.value){const v=sabado(e.target.value);if(v!==e.target.value)toast('Ajustado al sábado '+v.slice(8,10)+'/'+v.slice(5,7));S.per=v;return render()}if(e.target.id==='sel'){usar(+e.target.value);if(S.tab==='contratistas'||S.tab==='resumen')S.tab='certificado';render()}});
document.addEventListener('submit',async e=>{
  if(!document.getElementById('cert-root')||!document.getElementById('cert-root').contains(e.target))return;
  e.preventDefault();e.stopImmediatePropagation();const f=e.target;const fd=Object.fromEntries(new FormData(f));
  if(f.id==='f-datos'){D.nombre=fd.nombre.trim();D.tipo=fd.tipo.trim();guardar();render();return toast('Datos guardados')}
  if(f.id==='f-nuevo'){ALL.contratistas.push({id:(crypto.randomUUID?crypto.randomUUID():'c'+Date.now()),obra_id:OBRA_CARGADA,nombre:fd.nombre.trim(),tipo:fd.tipo.trim(),cuadrilla:false,items:[],certs:[],des:[]});usar(ALL.contratistas.length-1);S.tab='contrato';guardar();render();return toast('Contratista agregado: cargá su contrato')}
  if(f.id==='f-item'){D.items.push({id:'o'+Date.now(),sec:'ORIG',rubro:fd.rubro.trim(),sector:'',n:fd.n.trim(),desc:fd.desc.trim(),unidad:fd.unidad.trim(),cant:window.numES(fd.cant)||0,pu:window.numES(fd.pu)||0});guardar();render();return toast('Ítem agregado al contrato')}
  if(f.id==='f-aded'){const it=D.items.find(x=>x.id===S.adEd);if(!it)return;const U=usoAdic(it.id);const cant=window.numES(fd.cant),pu=window.numES(fd.pu);
    if(cant==null||cant<0)return toast('Revisá la cantidad');if(pu==null||pu<0)return toast('Revisá el precio');
    if(cant+1e-9<U.q)return toast('La cantidad no puede ser menor a lo certificado ('+qf(U.q)+')');
    Object.assign(it,{n:fd.n.trim()||it.n,desc:fd.desc.trim(),motivo:(fd.motivo||'').trim(),aprobado:fd.aprobado||null,unidad:fd.unidad.trim(),cant,pu});
    if(propia()){if(fd.alcli){it.cli={mat:window.numES(fd.mat)||0,margen:window.numES(fd.margen)||0};if(!await alCliente(it))delete it.cli}else if(it.cli){if(await alCliente(it,true))delete it.cli}}
    let np=0;for(const c of U.certs){const pg=D.des.find(d=>d.cert===c.n);if(pg){const m=montoCert(c);pg.orig=m.o;pg.adic=m.ad;pg.total=m.t;np++}}
    S.adEd=null;S.adBorrar=false;guardar();render();return toast('Adicional '+it.n+' guardado'+(np?' · '+np+' pago'+(np>1?'s':'')+' actualizado'+(np>1?'s':''):''))}
  if(f.id==='f-adic'){const ad=D.items.filter(i=>i.sec==='ADIC');const n='1.'+(Math.max(0,...ad.map(i=>{const m=/^1\.(\d+)$/.exec(i.n);return m?+m[1]:0}))+1);
    const it={id:'a'+Date.now(),sec:'ADIC',rubro:'ADICIONALES',sector:'',n,desc:fd.desc.trim(),motivo:(fd.motivo||'').trim(),aprobado:fd.aprobado||null,unidad:fd.unidad.trim(),cant:window.numES(fd.cant)||0,pu:window.numES(fd.pu)||0};D.items.push(it);
    if(propia()&&fd.alcli){it.cli={mat:window.numES(fd.mat)||0,margen:window.numES(fd.margen)||0};guardar();render();const ok2=await alCliente(it);if(!ok2){delete it.cli;guardar()}return toast('Adicional '+n+' agregado'+(ok2?' · también en el presupuesto del cliente ('+gs(precioCli(it.cant,it.pu,it.cli&&it.cli.mat,it.cli&&it.cli.margen))+' Gs)':''))}
    guardar();render();toast('Adicional '+n+' agregado')}
});

})();

(function(){
/* ============ Módulo Presupuesto de obra ============ */
const pc=x=>isFinite(x)?(Math.round(x*1000)/10).toString().replace('.',',')+'%':'—';
const q2=x=>x?(Math.round(x*100)/100).toString().replace('.',','):'';
const ml=n=>{const a=Math.abs(n||0);if(a<1e6)return (n<0?'−':'')+gs(a);const[e,d]=(a/1e6).toFixed(1).split('.');return (n<0?'−':'')+gs(Number(e))+','+d+' M'};
const sab=s=>{const d=parse(s);d.setDate(d.getDate()-((d.getDay()+1)%7));return iso(d)};
const ddm=s=>s?`${DC[parse(s).getDay()]} ${dm(s)}`:'';
const ES={tab:'resumen',doc:null,oid:undefined,cargando:false,con:[],buscar:'',cert:null,borr:{},per:null};
const precio=i=>(i.mat+i.mo)*(ES.doc.indice||1);
const rnum=r=>String(r||'').split('.')[0].trim();

async function cargar(oid){
  if(ES.cargando)return;ES.cargando=true;
  try{ES.doc=await window.PDB.get(oid)}catch(e){ES.doc=null;toast('No se pudo leer el presupuesto')}
  try{ES.con=window.CDB?await window.CDB.list(oid):[]}catch(e){ES.con=[]}
  ES.oid=oid;ES.cargando=false;ES.cert=null;ES.borr={};ES.raw={};ES.corte=null;ES.cargado=null;ES.raw={};render();
}
const guardar=()=>{if(ES.doc&&window.PDB)window.PDB.save(ES.doc).catch(()=>toast('No se pudo guardar en la base. Revisá la conexión.'))};


/* ---------- vínculo contratistas → presupuesto ---------- */
const nz=t=>String(t||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
const nu=u=>{const t=nz(u).replace(/\s+/g,'');return /^(u|un|und|unid|unidad|unidades|uni|pza|pieza)$/.test(t)?'u':/^(ml|mlineal|metrolineal|mts|mt|m)$/.test(t)?'ml':/^(m2|mt2|mts2|metro2)$/.test(t)?'m2':/^(m3|mt3|mts3|metro3)$/.test(t)?'m3':/^(gl|glb|global)$/.test(t)?'gl':t};
function mapa(){
  const byDesc={},byCant={};
  for(const i of ES.doc.items){const k=rnum(i.rubro)+'|'+nz(i.desc);(byDesc[k]=byDesc[k]||[]).push(i);const k2=rnum(i.rubro)+'|'+nu(i.unidad)+'|'+i.cant;(byCant[k2]=byCant[k2]||[]).push(i)}
  const V=ES.doc.vinculos||{};const M={};
  for(const c of ES.con)for(const it of c.items||[]){
    if(it.sec==='ADIC'){const x=ES.doc.items.find(p=>p.adic&&p.adic.cid===c.id&&p.adic.iid===it.id);if(x)M[c.id+'|'+it.id]=x.id;continue}
    if(it.sec!=='ORIG')continue;const key=c.id+'|'+it.id;
    if(V[key]){M[key]=V[key]==='-'?null:V[key];continue}
    let m=byDesc[rnum(it.rubro)+'|'+nz(it.desc)];
    if(m&&m.length>1)m=m.filter(x=>Math.abs(x.cant-it.cant)<1e-6);
    if((!m||m.length!==1)&&it.n){const mn=ES.doc.items.filter(x=>rnum(x.rubro)===rnum(it.rubro)&&String(x.n).trim()===String(it.n).trim()&&nu(x.unidad)===nu(it.unidad));if(mn.length===1&&[...pal(mn[0].desc)].some(w=>pal(it.desc).has(w)))m=mn}
    if(!m||m.length!==1)m=byCant[rnum(it.rubro)+'|'+nu(it.unidad)+'|'+it.cant];
    if(!m||m.length!==1){let g=ES.doc.items.filter(x=>nz(x.desc)===nz(it.desc));if(g.length>1)g=g.filter(x=>Math.abs(x.cant-it.cant)<1e-6);if(g.length===1)m=g}
    M[key]=m&&m.length===1?m[0].id:undefined;
  }
  return M;
}
const ultHasta=()=>{const cs=(ES.doc.certs||[]).filter(c=>c.hasta);const h=cs.length?cs[cs.length-1].hasta:'';return [h,baseCobrada()?ES.doc.baseHasta||'':''].sort().pop()};
const desdeNuevo=corte=>{const h=ultHasta();let d=h?addD(h,1):((window.ASIS_OBRA&&window.ASIS_OBRA()||{}).inicio||corte);return d>corte?corte:d};
const finMes=d=>{const x=parse(d);return iso(new Date(x.getFullYear(),x.getMonth()+1,0))};
const MESES_P=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
const cierreDe=x=>x.hasta||x.desde||x.fecha||'';
/* certificados de contratistas cuyo período termina dentro del rango elegido */
function certsRango(desde,hasta){if(!desde||!hasta)return[];return ES.con.flatMap(c=>(c.certs||[]).filter(k=>{const f=cierreDe(k);return f&&f>=desde&&f<=hasta}).map(x=>{
  let m=0;for(const[k,v]of Object.entries(x.pres)){const it=c.items.find(i=>i.id===k);if(it)m+=v*it.pu}
  const pago=(c.des||[]).find(d=>d.cert===x.n);return{c,x,monto:m,pago}}))}
function semanasPendientes(){const h=ultHasta();const w=new Set();ES.con.forEach(c=>(c.certs||[]).forEach(x=>{const f=cierreDe(x);if(f&&f>h)w.add(f)}));return[...w].sort()}
function avanceDesde(lista){const M=mapa();const pres={},sin=[];
  for(const{c,x}of lista)for(const[k,v]of Object.entries(x.pres)){const it=c.items.find(i=>i.id===k);if(!it||(it.sec!=='ORIG'&&!(it.sec==='ADIC'&&M[c.id+'|'+k])))continue;const pid=M[c.id+'|'+k];
    if(pid)pres[pid]=(pres[pid]||0)+v;else if(pid!==null)sin.push({c,it,q:v})}
  return{pres,sin};
}

/* avance acumulado hasta el certificado n (incluye la base de la planilla) */
const baseCobrada=()=>!!(ES.doc.vinculos&&ES.doc.vinculos._base_cobrada==='si');
function acum(n){const a=baseCobrada()?{...(ES.doc.base||{})}:{};for(const c of ES.doc.certs||[]){if(c.n>n)continue;for(const[k,v]of Object.entries(c.pres))a[k]=(a[k]||0)+v}return a}
function totales(){
  const its=ES.doc.items;const mat=its.reduce((s,i)=>s+i.cant*i.mat*(ES.doc.indice||1),0),mo=its.reduce((s,i)=>s+i.cant*i.mo*(ES.doc.indice||1),0);
  const ult=(ES.doc.certs||[]).length?ES.doc.certs[ES.doc.certs.length-1].n:0;const ac=acum(ult);
  const av=its.reduce((s,i)=>s+(ac[i.id]||0)*precio(i),0);
  return{mat,mo,tot:mat+mo,ult,ac,av};
}
function porRubro(){
  const T=totales();const R={};
  for(const i of ES.doc.items){const k=rnum(i.rubro);const r=R[k]=R[k]||{k,nombre:i.rubro,mat:0,mo:0,tot:0,av:0,con:0,cert:0,quien:new Set()};
    r.mat+=i.cant*i.mat*(ES.doc.indice||1);r.mo+=i.cant*i.mo*(ES.doc.indice||1);r.tot+=i.cant*precio(i);r.av+=(T.ac[i.id]||0)*precio(i)}
  for(const c of ES.con){
    const ac={};for(const x of c.certs||[])for(const[k,v]of Object.entries(x.pres))ac[k]=(ac[k]||0)+v;
    for(const it of c.items||[]){if(!it.pu)continue;let k;if(it.sec==='ADIC'){const x=ES.doc.items.find(p=>p.adic&&p.adic.cid===c.id&&p.adic.iid===it.id);if(!x)continue;k=rnum(x.rubro)}else if(it.sec==='ORIG')k=rnum(it.rubro);else continue;if(!R[k])continue;R[k].con+=it.cant*it.pu;R[k].cert+=(ac[it.id]||0)*it.pu;R[k].quien.add(c.nombre.split(' (')[0])}
  }
  return Object.values(R).sort((a,b)=>Number(a.k)-Number(b.k));
}
function estado(r){
  if(r.con>r.tot+1)return['rojo','Contratado por encima del total del rubro'];
  if(r.con>r.mo+1)return['amarillo',r.con>r.mo*3?'Contratado muy por encima de la mano de obra presupuestada: revisá si la mano de obra quedó dentro de materiales':'Contratado por encima de la mano de obra presupuestada'];
  if(!r.con&&r.mo>0)return['gris','Sin contratar'];
  return['verde','Dentro de lo presupuestado'];
}
const dot=e=>e==='gris'?'<i class="dot" style="background:var(--line)"></i>':`<i class="dot ${e}"></i>`;
const barra=(f,rojo)=>`<div class="mini"><div class="track"><i class="${rojo?'rojo':''}" style="width:${Math.min(100,(f||0)*100)}%"></i></div><span class="pct">${pc(f||0)}</span></div>`;

function vResumen(){
  const T=totales();const rs=porRubro();const m2=Number(ES.doc.m2)||0,usd=Number(ES.doc.usd)||0;
  let tc=0,tmo=0,pend=0;rs.forEach(r=>{tc+=r.con;tmo+=r.mo;if(!r.con)pend+=r.mo});
  const al=[];
  rs.forEach(r=>{const[e,t]=estado(r);if(e==='rojo'||e==='amarillo')al.push([e,`<b>${esc(r.nombre)}</b><div class="sub">${t}. Mano de obra presupuestada ${gs(r.mo)} · contratada ${gs(r.con)} (${esc([...r.quien].join(', '))}) · diferencia ${gs(r.con-r.mo)} Gs.</div>`])});
  const pm=pendienteMonto();if(pm>1)al.unshift(['amarillo',`<b>Avance al cliente pendiente: ${gs(pm)} Gs</b><div class="sub">Es lo que ya certificaron los contratistas y todavía no se le certificó al cliente. Lo podés emitir cuando quieras en Avance al cliente.</div>`]);
  const sin=rs.filter(r=>!r.con&&r.mo>0);
  if(sin.length)al.push(['gris',`<b>${sin.length} rubros sin contratista</b><div class="sub">${sin.map(r=>esc(r.nombre)).join(' · ')}. Mano de obra presupuestada pendiente de contratar: ${gs(pend)} Gs.</div>`]);
  const igual=rs.filter(r=>r.con&&Math.abs(r.con-r.mo)<1);
  if(igual.length)al.push(['gris',`<b>${igual.length} rubros contratados exactamente al valor presupuestado</b><div class="sub">${igual.map(r=>esc(r.nombre)).join(' · ')}. No tienen holgura: cualquier adicional en estos rubros supera el presupuesto del cliente.</div>`]);
  return `
  <div class="bar between"><div><h2>Presupuesto de obra</h2><div class="sub">${esc(OBRA_P().obra)} · ${esc(OBRA_P().cliente)} · ${esc(OBRA_P().ubicacion)}</div></div><button class="btn primary" data-pact="pdfres">Descargar PDF</button></div>
  <div class="kpis">
    <div class="kpi"><small>Precio de la obra</small><b>${ml(T.tot)}</b><em>${m2?gs(T.tot/m2)+' Gs/m² · ':''}${usd?'USD '+gs(T.tot/usd):''}</em></div>
    <div class="kpi"><small>Materiales</small><b>${ml(T.mat)}</b><em>${pc(T.mat/T.tot)} del total</em></div>
    <div class="kpi"><small>Mano de obra</small><b>${ml(T.mo)}</b><em>${pc(T.mo/T.tot)} del total</em></div>
    <div class="kpi"><small>Mano de obra contratada</small><b>${ml(tc)}</b><em>${pc(tmo?tc/tmo:0)} de la presupuestada · faltan contratar ${ml(pend)}</em></div>
    <div class="kpi"><small>Avance certificado al cliente</small><b>${ml(T.av)}</b><em>${pc(T.av/T.tot)} de la obra</em></div>
  </div>
  <div class="panel p-controles"><div class="bar between" style="padding:12px 14px;border-bottom:1px solid var(--line)"><h3>Controles</h3><span class="sub">Presupuesto contra contratos de mano de obra</span></div>
    ${al.map(([n,h])=>`<div class="alerta">${dot(n)}<div>${h}</div></div>`).join('')||'<div class="alerta"><i class="dot verde"></i><div>Todo dentro de lo presupuestado.</div></div>'}</div>
  <div class="panel tw"><table>
    <thead><tr><th></th><th>Rubro</th><th class="n">Materiales</th><th class="n">Mano de obra</th><th class="n">Total rubro</th><th class="n">Incid.</th><th class="n">M.O. contratada</th><th class="n">Diferencia</th><th>Contratista</th><th>Avance cliente</th></tr></thead>
    <tbody>${rs.map(r=>{const[e,t]=estado(r);return `<tr title="${esc(t)}"><td>${dot(e)}</td><td>${esc(r.nombre)}</td><td class="n">${gs(r.mat)}</td><td class="n">${gs(r.mo)}</td><td class="n">${gs(r.tot)}</td><td class="n">${pc(r.tot/T.tot)}</td>
      <td class="n">${r.con?gs(r.con):'—'}</td><td class="n ${r.con>r.mo+1?'up':''}">${r.con?gs(r.con-r.mo):'—'}</td><td>${esc([...r.quien].join(', '))||'<span class="sub">sin contratar</span>'}</td><td>${barra(r.tot?r.av/r.tot:0)}</td></tr>`}).join('')}</tbody>
    <tfoot><tr><td></td><td>Total</td><td class="n">${gs(T.mat)}</td><td class="n">${gs(T.mo)}</td><td class="n">${gs(T.tot)}</td><td class="n">100%</td><td class="n">${gs(tc)}</td><td class="n">${gs(rs.reduce((s,r)=>s+(r.con?r.con-r.mo:0),0))}</td><td></td><td>${barra(T.av/T.tot)}</td></tr></tfoot>
  </table></div>
  <p class="sub">Diferencia = mano de obra contratada − presupuestada, solo en rubros con contrato. Verde: dentro; amarillo: por encima de la mano de obra presupuestada; rojo: por encima del total del rubro; gris: sin contratar.</p>`;
}

/* ---------- editar / agregar / eliminar un ítem: solo desde una ventana, con confirmación ---------- */
function usoItem(id){const d=ES.doc;let cert=0;(d.certs||[]).forEach(c=>{cert+=Number((c.pres||{})[id])||0});const base=Number((d.base||{})[id])||0;
  const links=Object.entries(d.vinculos||{}).filter(([k,v])=>v===id&&k!=='_base_cobrada').length;return{cert,base,links}}
function resIt(x,it){const ind=ES.doc.indice||1;const pu=((Number(x.mat)||0)+(Number(x.mo)||0))*ind,tot=pu*(Number(x.cant)||0),antes=it?it.cant*precio(it):0;
  return `<span>Precio unitario <b>${gs(pu)}</b>${ind!==1?` <small>(×${q2(ind)} índice)</small>`:''}</span><span>Total del ítem <b>${gs(tot)}</b></span>${it?`<span>Antes <b>${gs(antes)}</b> · diferencia <b class="${tot-antes>0?'w':''}">${tot-antes>=0?'+':''}${gs(tot-antes)}</b></span>`:''}`}
function vItemEd(){const e=ES.itEd;const it=e.id?ES.doc.items.find(x=>x.id===e.id):null;const nuevo=!it;const U=it?usoItem(it.id):{cert:0,base:0,links:0};
  const rubros=[...new Set(ES.doc.items.map(i=>i.rubro))];const sectores=[...new Set(ES.doc.items.map(i=>i.sector).filter(Boolean))];
  const antes=it?it.cant*precio(it):0;const bloq=U.cert>0||U.base>0;
  return `<div class="rs-ov" data-pact="it-cerrar"></div><div class="rs-win ancho" role="dialog" aria-modal="true" aria-label="${nuevo?'Agregar ítem':'Editar ítem'}">
  <div class="rs-wh"><b>${nuevo?'Agregar ítem al presupuesto':`Editar ítem ${esc(it.n)}`}</b><button type="button" class="rs-x" data-pact="it-cerrar" aria-label="Cerrar sin guardar">✕</button></div>
  <form class="rs-wc" id="it-f" autocomplete="off">
    ${!nuevo&&(U.cert||U.base||U.links)?`<div class="hint amarillo">Este ítem tiene ${[U.base?`avance anterior ${q2(U.base)} ${esc(it.unidad)}`:'',U.cert?`${q2(U.cert)} ${esc(it.unidad)} certificados al cliente`:'',U.links?`${U.links} ítem${U.links>1?'s':''} de contratistas vinculado${U.links>1?'s':''}`:''].filter(Boolean).join(' · ')}. Cambiar la cantidad o el precio recalcula esos avances.</div>`:''}
    <div class="form" style="padding:0">
      <label>N°<input type="text" name="n" value="${esc(e.n||'')}" placeholder="Ej.: 3.12"></label>
      <label class="wide">Rubro<input type="text" name="rubro" list="it-rubs" value="${esc(e.rubro||'')}" required></label>
      <label>Sector (opcional)<input type="text" name="sector" list="it-secs" value="${esc(e.sector||'')}"></label>
      <label class="wide">Descripción<textarea name="desc" rows="2" required>${esc(e.desc||'')}</textarea></label>
      <label>Unidad<input type="text" name="unidad" value="${esc(e.unidad||'')}" placeholder="m2, ml, Unid."></label>
      <label>Cantidad<input type="number" name="cant" step="0.0001" min="0" value="${e.cant??''}" required></label>
      <label>Costo material (unit.)<input type="number" name="mat" step="1" min="0" value="${e.mat??''}"></label>
      <label>Costo M.O. (unit.)<input type="number" name="mo" step="1" min="0" value="${e.mo??''}"></label>
    </div>
    <datalist id="it-rubs">${rubros.map(r=>`<option value="${esc(r)}">`).join('')}</datalist><datalist id="it-secs">${sectores.map(r=>`<option value="${esc(r)}">`).join('')}</datalist>
    <div class="it-res" id="it-res">${resIt(e,it)}</div>
    <div class="bar"><button class="btn primary">${nuevo?'Agregar ítem':'Guardar cambios'}</button><button type="button" class="btn ghost" data-pact="it-cerrar">Cancelar</button></div>
    ${nuevo?'':`<div class="it-del">${ES.itBorrar?(bloq?`<div class="hint rojo">No se puede eliminar: tiene ${U.base?'avance anterior':''}${U.base&&U.cert?' y ':''}${U.cert?'avance certificado al cliente':''}. Si ya no va, bajá su cantidad a lo ya avanzado o anulá antes esos certificados.</div><button type="button" class="btn ghost" data-pact="it-borrarno">Entendido</button>`
      :`<div class="hint rojo"><b>¿Eliminar "${esc(it.n)} ${esc(it.desc.slice(0,70))}"?</b> Se descuentan ${gs(antes)} del presupuesto${U.links?` y se desvinculan ${U.links} ítem${U.links>1?'s':''} de contratistas`:''}. No se puede deshacer.</div><div class="bar"><button type="button" class="btn" style="background:var(--bad);color:#fff" data-pact="it-borrarsi">Sí, eliminar el ítem</button><button type="button" class="btn ghost" data-pact="it-borrarno">No, volver</button></div>`)
      :`<button type="button" class="btn ghost it-delb" data-pact="it-borrar">Eliminar este ítem…</button>`}</div>`}
  </form></div>`}
function vDetalle(){
  const T=totales();const q=(ES.buscar||'').toLowerCase();const rows=[];let lastR=null,lastS=null;const sub={};
  for(const i of ES.doc.items){const k=i.rubro;sub[k]=sub[k]||{m:0,o:0,t:0};sub[k].m+=i.cant*i.mat*(ES.doc.indice||1);sub[k].o+=i.cant*i.mo*(ES.doc.indice||1);sub[k].t+=i.cant*precio(i)}
  for(const i of ES.doc.items){
    if(q&&!(i.desc+' '+i.n+' '+i.rubro).toLowerCase().includes(q))continue;
    if(i.rubro!==lastR){const s=sub[i.rubro];rows.push(`<tr class="rubro"><td colspan="6">${esc(i.rubro)}</td><td class="n">${gs(s.m)}</td><td class="n">${gs(s.o)}</td><td></td><td class="n">${gs(s.t)}</td></tr>`);lastR=i.rubro;lastS=null}
    if(i.sector&&i.sector!==lastS){rows.push(`<tr class="sector"><td></td><td colspan="9">${esc(i.sector)}</td></tr>`);lastS=i.sector}
    rows.push(`<tr ${window.CLI?'':`class="it-row" data-pact="it-abrir" data-id="${esc(i.id)}" title="Tocá para editar este ítem"`}><td class="num">${esc(i.n)}</td><td class="desc">${esc(i.desc)}</td><td>${esc(i.unidad)}</td><td class="n">${q2(i.cant)}</td><td class="n">${gs(i.mat)}</td><td class="n">${gs(i.mo)}</td><td class="n">${gs(i.cant*i.mat*(ES.doc.indice||1))}</td><td class="n">${gs(i.cant*i.mo*(ES.doc.indice||1))}</td><td class="n">${gs(precio(i))}</td><td class="n">${gs(i.cant*precio(i))}</td></tr>`);
  }
  const m2=Number(ES.doc.m2)||0,usd=Number(ES.doc.usd)||0;
  return `
  <div class="bar between"><div><h2>Presupuesto detallado</h2><div class="sub">${ES.doc.items.length} ítems · índice aplicado ${q2(ES.doc.indice||1)||'1'}</div></div><div class="bar">${window.CLI?'':'<button class="btn" data-pact="it-nuevo">+ Agregar ítem</button>'}<button class="btn imp-btn" data-pact="imp-abrir">Reemplazar desde Excel</button><button class="btn primary" data-pact="pdfdet">Descargar PDF</button></div></div>
  <input type="search" id="p-buscar" placeholder="Buscar ítem o rubro" value="${esc(ES.buscar)}">${window.CLI?'':'<p class="sub" style="margin:0">Para corregir o eliminar un ítem, tocá su fila: se abre una ventana y nada cambia hasta que confirmes.</p>'}
  <div class="panel tw"><table>
    <thead><tr><th>N°</th><th>Rubro</th><th>Unid.</th><th class="n">Cant.</th><th class="n">Costo material</th><th class="n">Costo M.O.</th><th class="n">Total material</th><th class="n">Total M.O.</th><th class="n">Precio unit.</th><th class="n">Precio total</th></tr></thead>
    <tbody>${rows.join('')||'<tr><td colspan="10" class="sub">Ningún ítem coincide.</td></tr>'}</tbody>
    <tfoot><tr><td></td><td>Total</td><td colspan="4"></td><td class="n">${gs(T.mat)}</td><td class="n">${gs(T.mo)}</td><td></td><td class="n">${gs(T.tot)}</td></tr>
      ${m2?`<tr><td></td><td>Costo por m² (${q2(m2)} m²)</td><td colspan="7"></td><td class="n">${gs(T.tot/m2)}</td></tr>`:''}
      ${usd?`<tr><td></td><td>Costo de obra en dólares (${gs(usd)} Gs/USD)</td><td colspan="7"></td><td class="n">USD ${gs(T.tot/usd)}</td></tr>`:''}</tfoot>
  </table></div>
  <form class="panel form" id="p-datos">
    <h3 style="grid-column:1/-1">Datos del presupuesto</h3>
    <label>Superficie a construir (m²)<input type="number" id="pd-m2" name="m2" step="0.01" value="${ES.doc.m2||''}"></label>
    <label>Cotización del dólar (Gs)<input type="number" id="pd-usd" name="usd" step="1" value="${ES.doc.usd||''}"></label>
    <label>Índice (1 = costo de obra)<input type="number" id="pd-ind" name="indice" step="0.01" value="${ES.doc.indice||1}"></label>
    <button class="btn">Guardar</button>
  </form>`;
}

/* lo ejecutado por los contratistas, acumulado hasta la fecha de corte, con tope del 100% por ítem */
function ejecutado(corte){
  const bh=ES.doc.baseHasta||'';
  const lista=ES.con.flatMap(c=>(c.certs||[]).filter(k=>{const f=cierreDe(k);if(!f||(bh&&f<=bh))return false;return !corte||(k.desde||f)<=corte}).map(x=>{
    let m=0;for(const[k,v]of Object.entries(x.pres||{})){const it=c.items.find(i=>i.id===k);if(it)m+=v*it.pu}
    return{c,x,monto:m,pago:(c.des||[]).find(d=>d.cert===x.n)}}));
  const{pres,sin}=avanceDesde(lista);const e={...(ES.doc.base||{})};for(const[k,v]of Object.entries(pres))e[k]=(e[k]||0)+v;
  const sobre=[];for(const i of ES.doc.items){if((e[i.id]||0)>i.cant+1e-9){sobre.push({i,q:e[i.id]});e[i.id]=i.cant}}
  return{e,sin,lista,sobre};
}
const tope=(i,ant)=>Math.max(0,i.cant-(ant[i.id]||0));
function sugerido(E,ant){const p={};for(const i of ES.doc.items){const v=Math.min((E.e[i.id]||0)-(ant[i.id]||0),tope(i,ant));if(v>1e-9)p[i.id]=Math.round(v*10000)/10000}return p}
function pendienteMonto(){const certs=ES.doc.certs||[];const ult=certs.length?certs[certs.length-1].n:0;const ant=acum(ult);const E=ejecutado(hoy);let m=0;for(const i of ES.doc.items)m+=Math.max(0,(E.e[i.id]||0)-(ant[i.id]||0))*precio(i);return m}

function vAvance(){
  const certs=ES.doc.certs||[];const ult=certs.length?certs[certs.length-1].n:0;
  if(window.CLI){if(!ult)return `<h2>Avance al cliente</h2><div class="panel" style="padding:16px">Todavía no hay certificados de avance emitidos para esta obra.</div>`;if(ES.cert==null||ES.cert>ult)ES.cert=ult}
  if(ES.cert==null)ES.cert=ult+1;
  const nuevo=ES.cert===ult+1;
  if(!ES.corte)ES.corte=hoy;
  const cv=nuevo?null:certs.find(x=>x.n===ES.cert);
  const ant=acum((nuevo?ult+1:ES.cert)-1);
  const E=nuevo?ejecutado(ES.corte):null;
  if(nuevo&&ES.cargado!==ES.corte){ES.borr=sugerido(E,ant);ES.cargado=ES.corte}
  const c=nuevo?{n:ult+1,pres:ES.borr,desde:desdeNuevo(ES.corte),hasta:ES.corte}:cv;
  const q=(ES.buscar||'').toLowerCase();
  let tP=0,tAc=0,tEj=0;const rows=[];let lastR=null;
  for(const i of ES.doc.items){
    const a=ant[i.id]||0,p=Number(c.pres[i.id]||0),ac=a+p,pu=precio(i);tP+=p*pu;tAc+=ac*pu;const ej=E?(E.e[i.id]||0):ac;tEj+=ej*pu;
    if(q&&!(i.desc+' '+i.n+' '+i.rubro).toLowerCase().includes(q))continue;
    if(!ac&&!p&&!(E&&ej))continue;
    if(i.rubro!==lastR){rows.push(`<tr class="rubro"><td colspan="${nuevo?12:11}">${esc(i.rubro)}</td></tr>`);lastR=i.rubro}
    const lleno=ac>=i.cant-1e-9;
    rows.push(`<tr class="${p?'has':''}"><td class="num">${esc(i.n)}</td><td class="desc">${esc(i.desc)}</td><td>${esc(i.unidad)}</td><td class="n">${q2(i.cant)}</td><td class="n">${gs(pu)}</td>
      ${nuevo?`<td class="n">${q2(ej)||'—'}</td>`:''}<td class="n">${q2(a)}</td>
      <td class="n pres">${nuevo?`<input type="text" inputmode="decimal" autocomplete="off" id="pp-${i.id}" data-pid="${i.id}" data-max="${tope(i,ant)}" value="${esc(ES.raw&&ES.raw[i.id]!=null?ES.raw[i.id]:q2(p))}" ${tope(i,ant)<=1e-9?'disabled title="Ítem al 100%"':''}>`:q2(p)}</td>
      <td class="n">${q2(ac)}</td><td class="n">${pc(i.cant?ac/i.cant:0)}${lleno?' ✓':''}</td><td class="n">${gs(p*pu)}</td><td class="n">${gs(ac*pu)}</td></tr>`);
  }
  const T=totales();
  const chips=certs.map(x=>`<button class="chip-p" data-pact="ver" data-n="${x.n}" aria-pressed="${x.n===ES.cert}">N°${x.n}</button>`).join('')+`<button class="chip-p" style="border-style:dashed" data-pact="ver" data-n="${ult+1}" aria-pressed="${nuevo}">+ Nuevo N°${ult+1}</button>`;
  const tAnt=tAc-tP;
  return `
  <div class="bar between"><div><h2>Avance al cliente · certificado N°${c.n}</h2><div class="sub">${esc(OBRA_P().cliente)} · ${nuevo?'al '+dm(c.hasta)+'/'+c.hasta.slice(0,4):`período ${dm(c.desde)}/${(c.desde||'').slice(0,4)} al ${dm(c.hasta)}/${(c.hasta||'').slice(0,4)}`}</div></div><div class="subnav-p">${chips}</div></div>
  ${nuevo?`<div class="panel" style="padding:14px;display:flex;flex-direction:column;gap:10px">
    <div class="bar"><label class="sub" style="display:flex;flex-direction:column;gap:4px">Ejecutado hasta el<input type="date" id="pp-corte" value="${ES.corte}"></label>
      <button type="button" class="btn ghost" data-pact="hoy">Hoy</button>
      <button type="button" class="btn" data-pact="traer">Volver a calcular desde contratistas</button></div>
    <div class="kpis">
      <div class="kpi"><small>Ejecutado en obra</small><b>${ml(tEj)}</b><em>acumulado al ${dm(ES.corte)}${Object.keys(ES.doc.base||{}).length?' · incluye tu planilla':''}</em></div>
      <div class="kpi"><small>Ya certificado al cliente</small><b>${ml(tAnt)}</b><em>${ult?'certificados N°1 a N°'+ult:'todavía ninguno'}${baseCobrada()?' + planilla':''}</em></div>
      <div class="kpi"><small>Este certificado</small><b>${ml(tP)}</b><em>${!tP&&ultHasta()?'nada nuevo: lo de los contratistas hasta el '+dm(ultHasta())+' ya está certificado':tP+1<tEj-tAnt?'menos de lo pendiente (lo editaste)':'todo lo pendiente de certificar'}</em></div>
    </div>
    ${Object.keys(ES.doc.base||{}).length&&(ES.doc.certs||[]).length&&!baseCobrada()?(()=>{let mb=0;for(const i of ES.doc.items)mb+=Math.min(i.cant,(ES.doc.base||{})[i.id]||0)*precio(i);return `<div class="alerta" style="border:1px solid var(--line);border-radius:8px"><i class="dot verde"></i><div><b>Tu planilla hasta el ${dm(ES.doc.baseHasta||'')} (${gs(mb)} Gs) ya entró en el certificado N°1</b><div class="sub">No se vuelve a cobrar: los certificados siguientes solo toman lo nuevo de los contratistas.</div></div></div>`})():''}
    ${Object.keys(ES.doc.base||{}).length&&!(ES.doc.certs||[]).length&&!baseCobrada()?(()=>{let mb=0;for(const i of ES.doc.items)mb+=Math.min(i.cant,(ES.doc.base||{})[i.id]||0)*precio(i);return `<div class="alerta" style="border:1px solid var(--line);border-radius:8px"><i class="dot verde"></i><div><b>Tu planilla hasta el ${dm(ES.doc.baseHasta||'')} (${gs(mb)} Gs) entra en este primer certificado</b><div class="sub">Después, cada certificado toma solo lo nuevo de los contratistas.</div></div></div>`})():''}
    <div class="sub">El certificado sale cuando quieras: toma todo lo que certificaron los contratistas hasta esa fecha y le resta lo que ya se le certificó al cliente, así nada se cobra dos veces. Ningún ítem pasa del 100% de su cantidad. Podés corregir a mano la columna <b>Presente</b>.</div>
    ${E.sobre.length?`<div class="hint amarillo">Los contratistas certificaron más que la cantidad del presupuesto en ${E.sobre.length} ítem${E.sobre.length>1?'s':''}; al cliente se le cobra hasta el 100%: ${E.sobre.map(x=>esc(x.i.n+' '+x.i.desc.slice(0,34))+' ('+q2(x.q)+' de '+q2(x.i.cant)+')').join(' · ')}.</div>`:''}
  </div>
  ${panelContratistas(E)}`:''}
  <input type="search" id="p-buscar" placeholder="Buscar ítem o rubro" value="${esc(ES.buscar)}">
  <div class="panel tw"><table>
    <thead><tr><th>N°</th><th>Rubro</th><th>Unid.</th><th class="n">Cant.</th><th class="n">Precio unit.</th>${nuevo?'<th class="n">Ejecutado</th>':''}<th class="n">Anterior</th><th class="n">Presente</th><th class="n">Acumulado</th><th class="n">% av.</th><th class="n">Monto presente</th><th class="n">Monto acumulado</th></tr></thead>
    <tbody>${rows.join('')||`<tr><td colspan="12" class="sub">${nuevo?'Todavía no hay avance de contratistas para certificar.':'Sin avance en este certificado.'}</td></tr>`}</tbody>
  </table></div>
  <div class="totales">
    <div><small>Monto de este certificado</small><b>${gs(tP)}</b></div>
    <div><small>Acumulado al cliente</small><b>${gs(tAc)}</b></div>
    <div><small>Avance de la obra</small><b>${pc(tAc/T.tot)}</b></div>
    ${selP()}
    ${nuevo?`<button class="btn" data-pact="pdfborr" data-n="${c.n}" ${tP?'':'disabled'}>PDF borrador</button><button class="btn primary" data-pact="emitir" ${tP?'':'disabled'}>Emitir certificado N°${c.n}</button>`:`<button class="btn primary" data-pact="pdfav" data-n="${c.n}">Descargar PDF</button>${c.n===ult?`<button class="btn ghost" data-pact="anular" data-n="${c.n}">${ES.anular===c.n?'¿Anular el N°'+c.n+'?':'Anular'}</button>`:''}`}
    <div class="letras">En letras: ${tP?letrasGs(tP)+' guaraníes':'—'}</div>
  </div>`;
}

const pal=t=>new Set(nz(t).split(' ').filter(w=>w.length>3));
function parecido(a,b){const A=pal(a.desc),B=pal(b.desc);let n=0;A.forEach(w=>{if(B.has(w))n++});if(nu(a.unidad)===nu(b.unidad))n+=1;if(Math.abs((+a.cant||0)-(+b.cant||0))<1e-6)n+=2;return n}
/* estado de cada contratista: hasta qué semana certificó y si eso ya pasó al cliente */
function estadoContr(){const bh=ES.doc.baseHasta||'';const h=[ultHasta(),bh].sort().pop();const C=ES.doc.certs||[];
  return ES.con.map(c=>{const cs=(c.certs||[]).filter(x=>cierreDe(x)).sort((a,b)=>cierreDe(a)<cierreDe(b)?-1:1);const u=cs[cs.length-1];const pend=cs.filter(x=>cierreDe(x)>h);
    const en=u?C.find(k=>k.hasta&&k.hasta>=cierreDe(u)):null;
    const est=!u?['am','Todavía no cargaste certificados de este contratista']:pend.length?['am',`${pend.length} semana${pend.length>1?'s':''} sin pasar al cliente`]:['ok',en?'Ya incluido en el certificado N°'+en.n:bh&&cierreDe(u)<=bh?'Dentro de tu planilla hasta el '+dm(bh):'Al día'];
    return `<li><span class="ct-n"><b>${esc(c.nombre.split(' (')[0])}</b><span class="sub">${esc((c.tipo||'').replace('Mano de obra · ',''))}${u?` · último N°${u.n}, semana ${u.desde?dm(u.desde)+'–':''}${dm(cierreDe(u))}`:''}</span></span><span class="ct-e ${est[0]}">${est[1]}</span></li>`}).join('')}
function panelContratistas(E){
  const sem=E.lista;const tot=sem.reduce((s,x)=>s+x.monto,0);const sin=E.sin;
  const its=ES.doc.items.filter(i=>sin.some(x=>rnum(x.it.rubro)===rnum(i.rubro)));
  return `<div class="panel ct-est"><div class="ct-h"><b>Contratistas vinculados a este avance</b><span class="sub">Cada certificado semanal que emitís a un contratista suma solo acá</span></div><ul>${estadoContr()}</ul></div>
  <div class="panel"><details><summary style="padding:12px 14px;cursor:pointer"><b>Certificados de contratistas considerados</b> <span class="sub">· ${sem.length} certificado${sem.length===1?'':'s'} · ${gs(tot)} Gs pagados a contratistas${ES.doc.baseHasta?' · desde el '+dm(addD(ES.doc.baseHasta,1)):''}</span></summary>
    ${sem.length?`<div class="tw"><table><thead><tr><th>Contratista</th><th>Certificado</th><th>Semana</th><th class="n">Monto</th><th>Pago</th></tr></thead><tbody>
      ${sem.map(x=>`<tr><td>${esc(x.c.nombre.split(' (')[0])} <span class="sub">${esc((x.c.tipo||'').replace('Mano de obra · ',''))}</span></td><td>N°${x.x.n}</td><td class="num">${x.x.desde?dm(x.x.desde)+' – ':''}${dm(cierreDe(x.x))}</td><td class="n">${gs(x.monto)}</td><td>${x.pago?'pagado el '+ddm(x.pago.fecha):'<span class="sub">pendiente</span>'}</td></tr>`).join('')}</tbody>
      <tfoot><tr><td>Total</td><td></td><td></td><td class="n">${gs(tot)}</td><td></td></tr></tfoot></table></div>`
    :`<p class="sub" style="padding:0 14px 12px">No hay certificados de contratistas hasta esta fecha.</p>`}</details>
    ${sin.length?`<div class="alerta"><i class="dot amarillo"></i><div><b>${sin.length} ítem${sin.length>1?'s':''} de contratistas sin vincular al presupuesto</b><div class="sub">Elegí a qué ítem del presupuesto corresponde cada uno. Queda guardado.</div>
      <div class="tw"><table><tbody>${sin.map(x=>`<tr><td>${esc(x.c.nombre.split(' (')[0])}</td><td class="desc">${esc(x.it.n+' '+x.it.desc)} <span class="sub">(${q2(x.q)} ${esc(x.it.unidad)})</span></td>
        <td><select data-vinc="${x.c.id}|${x.it.id}"><option value="">Elegir ítem…</option><option value="-">No suma avance al cliente</option>${(()=>{const L=its.map(i=>({i,p:parecido(x.it,i)+(rnum(i.rubro)===rnum(x.it.rubro)?1:0)+(nz(i.desc)===nz(x.it.desc)?5:0)})).sort((a,b)=>b.p-a.p);return L.map(({i,p},k)=>`<option value="${i.id}">${k===0&&p>=2?'Sugerido: ':''}${esc(i.n+' '+i.desc.slice(0,60))} (${esc(i.unidad)})</option>`).join('')})()}</select></td></tr>`).join('')}</tbody></table></div></div></div>`:''}
  </div>`;
}

/* ---------- PDF ---------- */
function pdfResumen(){
  if(!PDFK.ok())return;const T=totales();const rs=porRubro();const doc=PDFK.nuevo('landscape');const o=OBRA_P();
  let y=PDFK.titulo(doc,'RESUMEN DEL PRESUPUESTO DE OBRA',[['Obra:',o.obra],['Cliente:',o.cliente],['Ubicación:',o.ubicacion],['Fecha:',dm(hoy)+'/'+hoy.slice(0,4)]]);
  y=PDFK.tabla(doc,{startY:y,head:[['Rubro','Materiales','Mano de obra','Total rubro','Incid.','M.O. contratada','Diferencia','Contratista','Avance cliente']],
    body:rs.map(r=>[r.nombre,gs(r.mat),gs(r.mo),gs(r.tot),pc(r.tot/T.tot),r.con?gs(r.con):'—',r.con?gs(r.con-r.mo):'—',[...r.quien].join(', ')||'sin contratar',pc(r.tot?r.av/r.tot:0)]),
    foot:[['Total',gs(T.mat),gs(T.mo),gs(T.tot),'100%',gs(rs.reduce((s,r)=>s+r.con,0)),'','',pc(T.av/T.tot)]],styles:{fontSize:8},
    columnStyles:{1:{halign:'right'},2:{halign:'right'},3:{halign:'right'},4:{halign:'right'},5:{halign:'right'},6:{halign:'right'},8:{halign:'right'}}});
  const m2=Number(ES.doc.m2)||0,usd=Number(ES.doc.usd)||0;doc.setFont('times','normal');doc.setFontSize(9.5);
  doc.text(`Precio total: ${gs(T.tot)} Gs${m2?' · '+gs(T.tot/m2)+' Gs/m²':''}${usd?' · USD '+gs(T.tot/usd):''}. En letras: ${letrasGs(T.tot)} guaraníes.`,PDFK.ML,y+6);
  PDFK.firmas(doc,y+6,['Dirección de Obra\n'+MEMB().nombre]);
  PDFK.cerrar(doc,`Resumen_presupuesto_${o.obra}_${hoy}`);
}
function pdfDetalle(){
  if(!PDFK.ok())return;const T=totales();const doc=PDFK.nuevo('landscape');const o=OBRA_P();
  let y=PDFK.titulo(doc,'PRESUPUESTO DE OBRA: '+(o.obra||'').toUpperCase(),[['Dirección:',o.ubicacion],['Cliente:',o.cliente],['Superficie a construir:',ES.doc.m2?q2(ES.doc.m2)+' m²':''],['Profesional:',[MEMB().prof,MEMB().nombre].filter(Boolean).join(' · ')]]);
  const body=[];let lastR=null,lastS=null,s=null;const cierra=()=>{if(s)body.push([{content:'Subtotal',colSpan:6,styles:{halign:'right',fontStyle:'bold'}},{content:gs(s.m),styles:{halign:'right',fontStyle:'bold'}},{content:gs(s.o),styles:{halign:'right',fontStyle:'bold'}},'',{content:gs(s.t),styles:{halign:'right',fontStyle:'bold'}}])};
  for(const i of ES.doc.items){
    if(i.rubro!==lastR){cierra();s={m:0,o:0,t:0};body.push([{content:i.rubro,colSpan:10,styles:{fillColor:[238,238,238],fontStyle:'bold'}}]);lastR=i.rubro;lastS=null}
    if(i.sector&&i.sector!==lastS){body.push([{content:i.sector.toUpperCase(),colSpan:10,styles:{fontStyle:'italic'}}]);lastS=i.sector}
    const tm=i.cant*i.mat*(ES.doc.indice||1),to=i.cant*i.mo*(ES.doc.indice||1);s.m+=tm;s.o+=to;s.t+=i.cant*precio(i);
    body.push([i.n,i.desc,i.unidad,q2(i.cant),gs(i.mat),gs(i.mo),gs(tm),gs(to),gs(precio(i)),gs(i.cant*precio(i))]);
  }cierra();
  const m2=Number(ES.doc.m2)||0,usd=Number(ES.doc.usd)||0;
  const foot=[[{content:'TOTAL',colSpan:6},{content:gs(T.mat),styles:{halign:'right'}},{content:gs(T.mo),styles:{halign:'right'}},'',{content:gs(T.tot),styles:{halign:'right'}}]];
  if(m2)foot.push([{content:'COSTO POR M²',colSpan:9},{content:gs(T.tot/m2),styles:{halign:'right'}}]);
  if(usd)foot.push([{content:`COSTO DE OBRA EN DÓLARES (${gs(usd)} Gs/USD)`,colSpan:9},{content:'USD '+gs(T.tot/usd),styles:{halign:'right'}}]);
  y=PDFK.tabla(doc,{startY:y,head:[['N°','Rubros','Unid.','Cant.','Costo material','Costo M.O.','T. material','Total M.O.','Precio unit.','Precio total']],body,foot,
    styles:{fontSize:7.4,cellPadding:1},columnStyles:{0:{cellWidth:11},1:{cellWidth:88},2:{cellWidth:12},3:{halign:'right'},4:{halign:'right'},5:{halign:'right'},6:{halign:'right'},7:{halign:'right'},8:{halign:'right'},9:{halign:'right'}}});
  doc.setFont('times','normal');doc.setFontSize(9.5);doc.text('En letras: '+letrasGs(T.tot)+' guaraníes.',PDFK.ML,y+6);
  PDFK.firmas(doc,y+6,['Propietario\n'+(o.cliente||''),'Profesional\nArq. Hugo Gaona']);
  PDFK.cerrar(doc,`Presupuesto_${o.obra}_${hoy}`);
}
const modoP=()=>{const el=document.getElementById('pp-modo');const v=el?el.value:'ejec';try{localStorage.setItem('pdf_modo',v)}catch(e){}return v};
const modoG=()=>{try{return localStorage.getItem('pdf_modo')||'ejec'}catch(e){return 'ejec'}};
const selP=()=>`<select id="pp-modo" aria-label="Ítems del PDF"><option value="ejec" ${modoG()==='ejec'?'selected':''}>PDF: solo ítems ejecutados</option><option value="todos" ${modoG()==='todos'?'selected':''}>PDF: todos los ítems</option></select>`;
function pdfAvance(n,modo,borrador){
  if(!PDFK.ok())return;const c=borrador||(ES.doc.certs||[]).find(x=>x.n===n);if(!c)return;const ant=acum(n-1);const T=totales();const o=OBRA_P();const doc=PDFK.nuevo('landscape');
  let y=PDFK.titulo(doc,(borrador?'BORRADOR · ':'')+'CERTIFICADO DE AVANCE DE OBRA N°'+n,[['Obra:',o.obra],['Cliente:',o.cliente],['Dirección:',o.ubicacion],['Período:',c.desde?`${ddm(c.desde)}/${c.desde.slice(0,4)} al ${ddm(c.hasta)}/${c.hasta.slice(0,4)}`:'']]);
  const body=[];let lastR=null,tP=0,tA=0,tAc=0;
  for(const i of ES.doc.items){const a=ant[i.id]||0,p=Number(c.pres[i.id]||0),ac=a+p;if(modo==='ejec'&&!ac)continue;const pu=precio(i);tP+=p*pu;tA+=a*pu;tAc+=ac*pu;
    if(i.rubro!==lastR){body.push([{content:i.rubro,colSpan:11,styles:{fillColor:[238,238,238],fontStyle:'bold'}}]);lastR=i.rubro}
    body.push([i.n,i.desc,i.unidad,q2(i.cant),gs(pu),q2(a),p?q2(p):'',q2(ac),pc(i.cant?ac/i.cant:0),p?gs(p*pu):'',gs(ac*pu)])}
  y=PDFK.tabla(doc,{startY:y,head:[['N°','Rubro','Unid.','Cant.','Precio unit.','Anterior','Presente','Acumulado','% av.','Monto presente','Monto acumulado']],body:body.length?body:[[{content:'Sin avance.',colSpan:11}]],
    styles:{fontSize:7.4,cellPadding:1},columnStyles:{0:{cellWidth:11},1:{cellWidth:90},3:{halign:'right'},4:{halign:'right'},5:{halign:'right'},6:{halign:'right',fontStyle:'bold'},7:{halign:'right'},8:{halign:'right'},9:{halign:'right',fontStyle:'bold'},10:{halign:'right'}}});
  if(y>150){doc.addPage();y=PDFK.TOP}
  y=PDFK.tabla(doc,{startY:y+5,theme:'plain',tableWidth:120,margin:{left:297-PDFK.MR-120,right:PDFK.MR,top:PDFK.TOP},body:[['Certificado anterior acumulado',gs(tA)],['Monto de este certificado',gs(tP)],['Acumulado a la fecha',gs(tAc)],['Avance de la obra',pc(tAc/T.tot)]],styles:{fontSize:10,fontStyle:'bold'},columnStyles:{1:{halign:'right'}}});
  doc.setFont('times','normal');doc.setFontSize(9.5);doc.text('Monto de este certificado en letras: '+letrasGs(tP)+' guaraníes.',PDFK.ML,y+6);
  PDFK.firmas(doc,y+6,['Aprobación cliente\n'+(o.cliente||''),'Profesional '+MEMB().nombre+'\n'+(MEMB().prof||'')]);
  if(modo==='ejec'){doc.setFont('times','italic');doc.setFontSize(8);doc.text('Se muestran solo los ítems con avance ejecutado.',PDFK.ML,y+16)}
  if(borrador){const n2=doc.getNumberOfPages();for(let i=1;i<=n2;i++){doc.setPage(i);doc.setTextColor(228);doc.setFont('helvetica','bold');doc.setFontSize(60);doc.text('BORRADOR',148,120,{align:'center',angle:20});doc.setTextColor(0)}}
  PDFK.cerrar(doc,`${borrador?'Borrador_':''}Avance_cliente_${n}_${o.obra}_${c.desde||hoy}${modo==='ejec'?'_ejecutados':''}`);
}


/* ---------- importar presupuesto desde Excel ---------- */
const IM={};
const nrm=t=>String(t??'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/\s+/g,' ').trim();
const nnum=v=>{if(v==null||v==='')return null;if(typeof v==='number')return v;return window.numES?window.numES(v):Number(v)};
function hojasExcel(wb){return wb.SheetNames.map(n=>({n,rows:XLSX.utils.sheet_to_json(wb.Sheets[n],{header:1,raw:true,defval:null})}))}
function encabezado(rows){
  for(let i=0;i<Math.min(rows.length,40);i++){const r=rows[i]||[];const t=r.map(nrm);
    const c={};t.forEach((x,k)=>{if(!x)return;
      if(c.n==null&&/^(n[°ºo.]*|item|nro\.?|n°)$/.test(x))c.n=k;
      else if(c.desc==null&&/(rubro|descrip|detalle|concepto)/.test(x))c.desc=k;
      else if(c.un==null&&/^unid|^ud\.?$|^u\.?m/.test(x))c.un=k;
      else if(c.cant==null&&/^cant/.test(x))c.cant=k;
      else if(c.mat==null&&/costo ?mat|^material|c\.? ?mat|precio mat/.test(x)&&!/^t\.|total/.test(x))c.mat=k;
      else if(c.mo==null&&/(m\.? ?de ?obra|mano de obra|^m\.?o\.?$|costo m\.? ?o)/.test(x)&&!/^t\.|total/.test(x))c.mo=k;
      else if(c.pu==null&&/p[r]?ecio unit|p\.? ?unit|costo unit/.test(x)&&!/total/.test(x))c.pu=k;
      else if(c.ind==null&&/^indice/.test(x))c.ind=k;
      else if(c.acum==null&&/^acumulado/.test(x))c.acum=k;});
    if(c.desc!=null&&c.cant!=null&&(c.mat!=null||c.pu!=null)){
      if(c.acum==null)for(let j=i;j<Math.min(rows.length,i+8);j++){const k=(rows[j]||[]).findIndex(x=>/^acumulado/.test(nrm(x)));if(k>=0){c.acum=k;break}}
      return{fila:i,c}}}
  return null}
function leerHoja(h){
  const e=encabezado(h.rows);if(!e)return null;const c=e.c;const items=[];let rubro='',sector='',ind=null,num=0,txt=h.rows.slice(0,e.fila).flat().filter(Boolean).map(String).join(' ');
  const acums={};
  for(let i=e.fila+1;i<h.rows.length;i++){const r=h.rows[i]||[];const n=String(r[c.n]??'').trim(),d=String(r[c.desc]??'').trim();const cant=nnum(r[c.cant]);
    const low=nrm(n+' '+d);if(!n&&!d)continue;if(/^(sub ?total|total|precio total|costo total)/.test(nrm(n))||/^(sub ?total|total general|total)$/.test(nrm(d)))continue;
    if(!(cant>0)){if(n&&/^\d+$/.test(n)&&d){rubro=n+'. '+d.toUpperCase();sector=''}else if(d&&!n){sector=d}else if(n&&d&&!/\./.test(n)){rubro=n+'. '+d.toUpperCase();sector=''}continue}
    let mat=c.mat!=null?nnum(r[c.mat])||0:0,mo=c.mo!=null?nnum(r[c.mo])||0:0;
    if(c.mat==null&&c.mo==null&&c.pu!=null)mat=nnum(r[c.pu])||0;
    /* fila con N° entero (1, 2, 9…) y cantidad: es un rubro. Si tiene precio es un rubro de un solo ítem (ej.: "2 Replanteo 70 m2");
       si no tiene precio es el título de un rubro con su superficie (ej.: "9 Cubierta de techo 80,65 m2") y los ítems vienen abajo */
    let nIt=n;
    if(n&&/^\d+$/.test(n)&&d){rubro=n+'. '+d.toUpperCase();sector='';if(!(mat+mo))continue;nIt=n+'.1'}
    /* en planillas con un solo precio, las filas de "Mano de obra" van a mano de obra */
    if(c.mat==null&&c.mo==null&&/^mano de obra\b|^m\.? ?de ?o(bra)?\b/.test(nrm(d))){mo=mat;mat=0}
    if(c.ind!=null&&ind==null){const v=nnum(r[c.ind]);if(v>0)ind=v}
    const id='p'+(++num);items.push({id,rubro:rubro||'SIN RUBRO',sector,n:nIt,desc:d,unidad:String(r[c.un]??'').trim(),cant:Math.round(cant*10000)/10000,mat,mo});
    if(c.acum!=null){const a=nnum(r[c.acum]);if(a>0)acums[id]=Math.min(a,cant)}}
  const m2=(txt.match(/superficie a construir[^0-9]*([\d.,]*\d)/i)||[])[1];
  return{hoja:h.n,items,ind:ind||1,acums,m2:m2?window.numES(m2):null,cols:c}}
async function leerArchivo(file){
  if(!window.XLSX)return toast('No se pudo cargar el lector de Excel');
  try{const wb=XLSX.read(await file.arrayBuffer(),{type:'array'});IM.hojas=hojasExcel(wb);IM.nombre=file.name;
    const cand=IM.hojas.map(leerHoja);let k=cand.findIndex(x=>x&&x.items.length);if(k<0){IM.err='No encontré una tabla de presupuesto en este Excel. Tiene que tener columnas de Rubro o Descripción, Cantidad y Costo material / mano de obra o Precio unitario.';IM.res=null}
    else{IM.err=null;IM.hoja=k;IM.res=cand[k];IM.base=Object.keys(IM.res.acums).length>0}}
  catch(e){IM.err='No se pudo leer el archivo. Guardalo como .xlsx e intentá de nuevo.';IM.res=null}
  render()}
function vImportar(){const R=IM.res;const ind=R?R.ind:1;
  const tot=R?R.items.reduce((s,i)=>s+i.cant*(i.mat+i.mo)*ind,0):0;const rub=R?[...new Set(R.items.map(i=>i.rubro))]:[];
  const sinP=R?R.items.filter(i=>!(i.mat+i.mo)).length:0;const mb=R?R.items.reduce((s,i)=>s+(R.acums[i.id]||0)*(i.mat+i.mo)*ind,0):0;
  return `<div class="panel" style="padding:16px;display:flex;flex-direction:column;gap:12px">
    <div><h3>${ES.doc?'Reemplazar el presupuesto con un Excel':'Cargar el presupuesto desde Excel'}</h3>
    <p class="sub" style="margin:4px 0 0">Subí tu planilla de presupuesto (.xlsx). La app busca la tabla con las columnas <b>N°, Rubros, Unidad, Cantidad, Costo material, Costo M. de obra</b> (o Precio unitario) y arma rubros, sectores e ítems solos.</p></div>
    <label class="btn" style="align-self:flex-start;cursor:pointer">Elegir archivo Excel<input type="file" id="pi-file" accept=".xlsx,.xls,.xlsm" hidden></label>
    ${IM.err?`<div class="hint rojo">${esc(IM.err)}</div>`:''}
    ${R?`<div class="sub">Archivo <b>${esc(IM.nombre)}</b> · hoja <select id="pi-hoja">${IM.hojas.map((h,k)=>`<option value="${k}" ${k===IM.hoja?'selected':''}>${esc(h.n)}</option>`).join('')}</select></div>
      <div class="kpis"><div class="kpi"><small>Ítems</small><b>${R.items.length}</b><em>${rub.length} rubros</em></div><div class="kpi"><small>Total del presupuesto</small><b>${ml(tot)}</b><em>índice ${q2(ind)||1}</em></div>${R.m2?`<div class="kpi"><small>Superficie</small><b>${q2(R.m2)} m²</b><em>${gs(tot/R.m2)} Gs/m²</em></div>`:''}</div>
      ${sinP?`<div class="hint amarillo">${sinP} ítem${sinP>1?'s':''} sin precio (quedan en 0; los podés revisar después).</div>`:''}
      ${Object.keys(R.acums).length?`<label class="bar sub"><input type="checkbox" id="pi-base" ${IM.base?'checked':''}> Importar también el avance ya ejecutado (columna ACUMULADO: ${ml(mb)}) hasta el <input type="date" id="pi-bh" value="${IM.bh||hoy}"></label>`:''}
      <div class="tw" style="max-height:340px;overflow:auto;border:1px solid var(--line);border-radius:8px"><table><thead><tr><th>N°</th><th>Rubro / ítem</th><th>Unid.</th><th class="n">Cant.</th><th class="n">Material</th><th class="n">M. de obra</th><th class="n">Total</th></tr></thead><tbody>
        ${(()=>{let lr=null;return R.items.map(i=>{const h=i.rubro!==lr?`<tr class="rubro"><td colspan="7">${esc(i.rubro)}</td></tr>`:'';lr=i.rubro;return h+`<tr><td class="num">${esc(i.n)}</td><td class="desc">${i.sector?`<span class="sub">${esc(i.sector)} · </span>`:''}${esc(i.desc)}</td><td>${esc(i.unidad)}</td><td class="n">${q2(i.cant)}</td><td class="n">${gs(i.mat)}</td><td class="n">${gs(i.mo)}</td><td class="n">${gs(i.cant*(i.mat+i.mo)*ind)}</td></tr>`}).join('')})()}
      </tbody></table></div>
      <div class="bar"><button class="btn primary" data-pact="imp-guardar">${ES.doc?'Reemplazar presupuesto':'Guardar presupuesto'}</button>${ES.doc?'<button class="btn ghost" data-pact="imp-cancelar">Cancelar</button>':''}</div>`:''}
    ${ES.doc&&!R?'<div class="bar"><button class="btn ghost" data-pact="imp-cancelar">Cancelar</button></div>':''}
  </div>`}
async function guardarImport(){const R=IM.res;if(!R||!R.items.length)return;const o=window.ASIS_OBRA&&window.ASIS_OBRA();
  const base=IM.base?{...R.acums}:{};
  const doc={obra_id:o.id,items:R.items,base,certs:[],vinculos:{},baseHasta:IM.base?(IM.bh||hoy):'',m2:R.m2||(ES.doc&&ES.doc.m2)||0,usd:(ES.doc&&ES.doc.usd)||0,indice:R.ind||1};
  try{await window.PDB.save(doc)}catch(e){return toast('No se pudo guardar el presupuesto')}
  ES.doc=doc;ES.importar=false;Object.keys(IM).forEach(k=>delete IM[k]);ES.tab='detalle';render();toast(`Presupuesto cargado: ${doc.items.length} ítems`)}

const OBRA_P=()=>{const o=window.ASIS_OBRA&&window.ASIS_OBRA();return{obra:o?o.nombre:'',cliente:o?o.cliente||'':'',ubicacion:o?o.ubicacion||'':''}};
const TABS=[['resumen','Resumen'],['detalle','Presupuesto'],['avance','Avance al cliente'],['crono','Cronograma']];
function render(){
  const root=document.getElementById('pres-root');if(!root)return;
  const o=window.ASIS_OBRA&&window.ASIS_OBRA();const oid=o?o.id:null;
  if(oid!==ES.oid){root.innerHTML='<p class="sub">Cargando presupuesto…</p>';cargar(oid);return}
  if(ES.refrescar){ES.refrescar=false;if(window.CDB)window.CDB.list(oid).then(l=>{ES.con=l;render()}).catch(()=>{})}
  const foco=document.activeElement&&document.activeElement.id;
  const sub=`<div class="subnav-p">${TABS.map(([k,t])=>`<button class="chip-p" data-ptab="${k}" aria-pressed="${ES.tab===k}">${t}</button>`).join('')}</div>`;
  if(!ES.doc||ES.importar){if(window.CLI){root.innerHTML='<div class="panel" style="padding:16px">Esta obra todavía no tiene presupuesto cargado.</div>';return}root.innerHTML=(ES.doc?sub:'')+vImportar();return}
  if(window.PRES_IR!=null){ES.tab='avance';ES.cert=window.PRES_IR;window.PRES_IR=null}
  const V={resumen:vResumen,detalle:vDetalle,avance:vAvance,crono:()=>'<div id="crono-root"></div>'}[ES.tab]||vResumen;
  const cuerpo=V();const ban=ES.tab==='avance'&&window.APROB&&(ES.doc.certs||[]).some(x=>x.n===ES.cert)?window.APROB.banner('cert_cliente',String(ES.cert),infoCli(ES.cert)):'';
  root.innerHTML=sub+ban+cuerpo+(ES.tab==='detalle'&&ES.itEd?vItemEd():'');if(ES.tab==='crono'&&window.CRONO)window.CRONO.mount();
  if(foco){const el=document.getElementById(foco);if(el&&root.contains(el)){el.focus();if(el.type==='search'||el.type==='text'){const v=el.value;el.setSelectionRange(v.length,v.length)}}}
}
function infoCli(n){const c=(ES.doc.certs||[]).find(x=>x.n===n);if(!c)return null;const m=Object.entries(c.pres||{}).reduce((s,[k,v])=>{const i=ES.doc.items.find(x=>x.id===k);return s+(i?v*precio(i):0)},0);
  return{titulo:`Avance al cliente N°${n}`,detalle:c.desde?`Período ${c.desde.split('-').reverse().join('/')} al ${(c.hasta||'').split('-').reverse().join('/')}`:'',monto:m}}
function apbCli(n){const i=infoCli(n);if(i&&window.APROB)window.APROB.pedir(ES.oid,'cert_cliente',String(n),i.titulo,i.detalle,i.monto)}
window.PRES={mount:()=>{ES.refrescar=true;render()},invalidar:()=>{ES.oid=undefined}};
window.PRES.pdfCert=(doc,con,n)=>{const sd=ES.doc,sc=ES.con;ES.doc=doc;ES.con=con||[];try{pdfAvance(n,'ejec')}finally{ES.doc=sd;ES.con=sc}};
window.PRES_DOC=()=>ES.doc?{doc:ES.doc,con:ES.con||[],guardar}:null;
/* análisis para el resumen de obra (vista del cliente): avance físico, certificado y curva en el tiempo */
window.PRES.analizar=(doc,con)=>{const sd=ES.doc,sc=ES.con;ES.doc=doc;ES.con=con||[];
  try{const its=doc.items||[];const P=Object.fromEntries(its.map(i=>[i.id,precio(i)]));const tot=its.reduce((s,i)=>s+i.cant*P[i.id],0);
    const bh=doc.baseHasta||'';const M=mapa();
    const todos=ES.con.flatMap(c=>(c.certs||[]).map(x=>({c,x,f:cierreDe(x)}))).filter(z=>z.f);
    /* avance real (borrador, solo la dirección): lo hecho sin certificar entra como un avance más, a la fecha de la medición */
    for(const c of ES.con){const q=c.real&&c.real.cant;if(!q||!Object.keys(q).length)continue;const ac={};let fu='';
      for(const x of c.certs||[]){const f=cierreDe(x);if(f>fu)fu=f;for(const[k,v]of Object.entries(x.pres||{}))ac[k]=(ac[k]||0)+v}
      const pres={};for(const it of c.items||[]){const v=q[it.id];if(v==null||v==='')continue;const d=Math.min(Number(v)||0,it.cant)-(ac[it.id]||0);if(d>1e-9)pres[it.id]=d}
      if(!Object.keys(pres).length)continue;const f=[c.real.fecha||hoy,fu].sort().pop();todos.push({c,x:{pres,desde:f,hasta:f,real:true},f})}
    const lista=todos.filter(z=>!(bh&&z.f<=bh));
    const ejHasta=f=>{const antes=bh&&f<bh;const e=antes?{}:{...(doc.base||{})};for(const z of (antes?todos:lista)){if(z.f>f)continue;for(const[k,v]of Object.entries(z.x.pres||{})){const it=z.c.items.find(i=>i.id===k);if(!it||it.sec!=='ORIG')continue;const pid=M[z.c.id+'|'+k];if(pid)e[pid]=(e[pid]||0)+v}}
      for(const i of its)if((e[i.id]||0)>i.cant)e[i.id]=i.cant;return e};
    const certs=(doc.certs||[]).slice().sort((a,b)=>a.n-b.n);
    const ceHasta=f=>{const a=baseCobrada()?{...(doc.base||{})}:{};for(const c of certs){if(cierreDe(c)>f)continue;for(const[k,v]of Object.entries(c.pres||{}))a[k]=(a[k]||0)+v}return a};
    const val=m=>its.reduce((s,i)=>s+Math.min(m[i.id]||0,i.cant)*P[i.id],0);
    const hoyR=new Date().toISOString().slice(0,10);const E=ejHasta('9999'),C=ceHasta('9999');
    const fechas=[...new Set([...todos.map(z=>z.f),...certs.map(cierreDe).filter(Boolean),...(bh?[bh]:[])])].sort();
    const ini=(window.ASIS_OBRA&&window.ASIS_OBRA()||{}).inicio||'';const f0=[ini,fechas[0]].filter(Boolean).sort()[0]||bh||hoyR;
    const curva=[{f:f0,ej:val(ejHasta(f0)),ce:val(ceHasta(f0))},...fechas.filter(f=>f>f0).map(f=>({f,ej:val(ejHasta(f)),ce:val(ceHasta(f))}))];
    const R={};const rk=r=>rnum(r)||r;
    for(const i of its){const k=rk(i.rubro);const r=R[k]=R[k]||{k,nombre:i.rubro,tot:0,ej:0,ce:0,items:[]};const p=P[i.id];r.tot+=i.cant*p;r.ej+=Math.min(E[i.id]||0,i.cant)*p;r.ce+=Math.min(C[i.id]||0,i.cant)*p;
      r.items.push({id:i.id,n:i.n,desc:i.desc,sector:i.sector||'',unidad:i.unidad,cant:i.cant,precio:p,ej:Math.min(E[i.id]||0,i.cant),ce:Math.min(C[i.id]||0,i.cant)})}
    const rubros=Object.values(R).filter(r=>r.tot>0).sort((a,b)=>(Number(a.k)||0)-(Number(b.k)||0));
    {const EH=fechas.map(f=>({f,e:ejHasta(f)}));for(const r of rubros)r.serie=EH.map(({f,e})=>({f,v:r.items.reduce((s,it)=>s+Math.min(e[it.id]||0,it.cant)*it.precio,0)}))}
    /* lo que avanzó en el último período cerrado */
    let semana=null;if(fechas.length){const fU=fechas[fechas.length-1],fA=fechas.length>1?fechas[fechas.length-2]:f0;const eU=ejHasta(fU),eA=ejHasta(fA);
      const d=rubros.map(r=>{let v=0;for(const it of r.items)v+=(Math.min(eU[it.id]||0,it.cant)-Math.min(eA[it.id]||0,it.cant))*it.precio;return{nombre:r.nombre,k:r.k,v,pct:r.tot?v/r.tot:0}}).filter(x=>x.v>1).sort((a,b)=>b.v-a.v);
      const per=lista.filter(z=>z.f===fU).map(z=>z.x.desde).filter(Boolean).sort()[0]||fA;semana={desde:per,hasta:fU,rubros:d,total:d.reduce((s,x)=>s+x.v,0)}}
    const cl=certs.map(c=>({n:c.n,desde:c.desde||'',hasta:cierreDe(c),monto:Object.entries(c.pres||{}).reduce((s,[k,v])=>s+v*(P[k]||0),0)}));
    return{tot,ej:val(E),ce:val(C),curva,rubros,semana,certs:cl,base:baseCobrada()?val(doc.base||{}):0,m2:Number(doc.m2)||0}}
  finally{ES.doc=sd;ES.con=sc}};
const dentro=e=>{const r=document.getElementById('pres-root');return r&&r.contains(e.target)};
document.addEventListener('click',e=>{
  if(!dentro(e))return;const t=e.target.closest('[data-ptab],[data-pact]');if(!t)return;
  if(t.dataset.ptab){ES.tab=t.dataset.ptab;ES.buscar='';return render()}
  const a=t.dataset.pact;
  if(a==='it-abrir'){const it=ES.doc.items.find(x=>x.id===t.dataset.id);if(!it)return;ES.itEd={...it};ES.itBorrar=false;return render()}
  if(a==='it-nuevo'){const ult=ES.doc.items[ES.doc.items.length-1]||{};ES.itEd={id:null,n:'',rubro:ult.rubro||'',sector:'',desc:'',unidad:'',cant:'',mat:'',mo:''};ES.itBorrar=false;render();const f=document.querySelector('#it-f [name="desc"]');if(f)f.focus();return}
  if(a==='it-cerrar'){if(t.classList.contains('rs-ov')&&e.target!==t)return;ES.itEd=null;ES.itBorrar=false;return render()}
  if(a==='it-borrar'){leerIt();ES.itBorrar=true;return render()}
  if(a==='it-borrarno'){leerIt();ES.itBorrar=false;return render()}
  if(a==='it-borrarsi'){const id=ES.itEd.id;const U=usoItem(id);if(U.cert>0||U.base>0)return;const it=ES.doc.items.find(x=>x.id===id);
    ES.doc.items=ES.doc.items.filter(x=>x.id!==id);const V=ES.doc.vinculos||{};Object.keys(V).forEach(k=>{if(V[k]===id)delete V[k]});
    ES.itEd=null;ES.itBorrar=false;ES.cargado=null;ES.raw={};guardar();render();return toast(`Ítem ${it?it.n:''} eliminado`)}
  if(a==='ver'){ES.cert=+t.dataset.n;return render()}
  if(a==='hoy'){ES.corte=hoy;ES.cargado=null;ES.raw={};return render()}
  if(a==='basecob'){ES.doc.vinculos=ES.doc.vinculos||{};if(t.dataset.v==='si')ES.doc.vinculos._base_cobrada='si';else delete ES.doc.vinculos._base_cobrada;ES.cargado=null;ES.raw={};guardar();render();return toast(t.dataset.v==='si'?'La planilla cuenta como ya certificada':'La planilla se incluye en el próximo certificado')}
  if(a==='traer'){ES.cargado=null;ES.raw={};render();return toast('Recalculado desde los certificados de contratistas')}
  if(a==='anular'){const n=+t.dataset.n;if(ES.anular!==n){ES.anular=n;return render()}ES.doc.certs=(ES.doc.certs||[]).filter(x=>x.n!==n);if(window.APROB)window.APROB.quitar(ES.oid,'cert_cliente',String(n));ES.anular=null;ES.cert=null;ES.cargado=null;ES.raw={};guardar();render();return toast(`Certificado N°${n} anulado`)}
  if(a==='emitir'){const certs=ES.doc.certs=ES.doc.certs||[];const n=(certs.length?certs[certs.length-1].n:0)+1;const ant=acum(n-1);const pres={};
    for(const i of ES.doc.items){const v=Math.min(Number(ES.borr[i.id])||0,tope(i,ant));if(v>1e-9)pres[i.id]=v}
    const E=ejecutado(ES.corte);
    certs.push({n,fecha:hoy,desde:desdeNuevo(ES.corte),hasta:ES.corte,pres,contratistas:E.lista.map(x=>({id:x.c.id,nombre:x.c.nombre,n:x.x.n,monto:x.monto}))});ES.borr={};ES.raw={};ES.cargado=null;ES.raw={};ES.corte=null;ES.cert=n;guardar();apbCli(n);render();return toast(`Certificado de avance N°${n} emitido`)}
  if(a==='imp-abrir'){if((ES.doc.certs||[]).length)return toast('Esta obra ya tiene certificados de avance al cliente emitidos: anulalos antes de reemplazar el presupuesto');ES.importar=true;return render()}
  if(a==='imp-cancelar'){ES.importar=false;Object.keys(IM).forEach(k=>delete IM[k]);return render()}
  if(a==='imp-guardar')return guardarImport();
  if(a==='pdfres')return pdfResumen();
  if(a==='pdfdet')return pdfDetalle();
  if(a==='pdfav')return pdfAvance(+t.dataset.n,modoP());
  if(a==='pdfborr')return pdfAvance(+t.dataset.n,modoP(),{n:+t.dataset.n,pres:{...ES.borr},desde:desdeNuevo(ES.corte),hasta:ES.corte});
});
document.addEventListener('input',e=>{
  if(!dentro(e))return;const t=e.target;
  if(t.id==='p-buscar'){ES.buscar=t.value;return render()}
  if(t.dataset.pid){ES.raw=ES.raw||{};let v=window.numES(t.value);if(v==null)v=0;const mx=Number(t.dataset.max);if(v>mx+1e-9){v=mx;t.value=q2(mx);toast('Máximo 100% del ítem')}if(v<0){v=0;t.value=''}ES.raw[t.dataset.pid]=t.value;ES.borr[t.dataset.pid]=v;clearTimeout(ES.k);ES.k=setTimeout(render,500)}
});
document.addEventListener('change',e=>{
  if(!dentro(e))return;const t=e.target;
  if(t.id==='pi-file'&&t.files[0])return leerArchivo(t.files[0]);
  if(t.id==='pi-hoja'){const k=+t.value;const res=leerHoja(IM.hojas[k]);if(!res||!res.items.length){toast('En esa hoja no encontré la tabla del presupuesto');return render()}IM.hoja=k;IM.res=res;IM.base=Object.keys(res.acums).length>0;return render()}
  if(t.id==='pi-base'){IM.base=t.checked;return render()}
  if(t.id==='pi-bh'){IM.bh=t.value;return}
  if(t.id==='pp-corte'&&t.value){ES.corte=t.value;ES.cargado=null;ES.raw={};render()}
  if(t.dataset.vinc){ES.doc.vinculos=ES.doc.vinculos||{};if(t.value)ES.doc.vinculos[t.dataset.vinc]=t.value;else delete ES.doc.vinculos[t.dataset.vinc];guardar();
    ES.cargado=null;ES.raw={};render();toast('Vínculo guardado')}
});
function leerIt(){const f=document.getElementById('it-f');if(!f||!ES.itEd)return;const fd=Object.fromEntries(new FormData(f));Object.assign(ES.itEd,{n:fd.n,rubro:fd.rubro,sector:fd.sector,desc:fd.desc,unidad:fd.unidad,cant:fd.cant,mat:fd.mat,mo:fd.mo})}
document.addEventListener('input',e=>{const f=e.target.closest&&e.target.closest('#it-f');if(!f)return;leerIt();const x=ES.itEd;const it=x.id?ES.doc.items.find(y=>y.id===x.id):null;const el=document.getElementById('it-res');if(el)el.innerHTML=resIt(x,it)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&ES.itEd&&document.getElementById('it-f')){ES.itEd=null;ES.itBorrar=false;render()}});
document.addEventListener('submit',e=>{
  if(!dentro(e)||e.target.id==='cr-nf')return;e.preventDefault();e.stopImmediatePropagation();const f=e.target;const fd=Object.fromEntries(new FormData(f));
  if(f.id==='it-f'){leerIt();const x=ES.itEd;const desc=String(x.desc||'').trim(),rubro=String(x.rubro||'').trim();const cant=Number(x.cant);
    if(!desc||!rubro)return toast('Completá rubro y descripción');if(!(cant>=0)||String(x.cant).trim()==='')return toast('Revisá la cantidad');
    const v={n:String(x.n||'').trim(),rubro,sector:String(x.sector||'').trim(),desc,unidad:String(x.unidad||'').trim(),cant:Math.round(cant*10000)/10000,mat:Number(x.mat)||0,mo:Number(x.mo)||0};
    if(x.id){const i=ES.doc.items.findIndex(y=>y.id===x.id);ES.doc.items[i]={...ES.doc.items[i],...v};toast(`Ítem ${v.n} guardado`)}
    else{const id='p'+Date.now().toString(36);let k=-1;ES.doc.items.forEach((y,j)=>{if(y.rubro===rubro)k=j});const nv={id,...v};if(k>=0)ES.doc.items.splice(k+1,0,nv);else ES.doc.items.push(nv);toast(`Ítem agregado a ${rubro}`)}
    ES.itEd=null;ES.itBorrar=false;ES.cargado=null;ES.raw={};guardar();return render()}
  if(f.id==='p-datos'){ES.doc.m2=Number(fd.m2)||0;ES.doc.usd=Number(fd.usd)||0;ES.doc.indice=Number(fd.indice)||1;guardar();render();toast('Datos guardados')}
},true);
const cssIt=document.createElement('style');cssIt.textContent=`.ct-est{padding:12px 14px;display:flex;flex-direction:column;gap:8px}.ct-h{display:flex;flex-direction:column}.ct-est ul{list-style:none;margin:0;padding:0}.ct-est li{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;padding:8px 0;border-top:1px solid var(--line)}.ct-n{display:flex;flex-direction:column;min-width:0}.ct-e{font-size:12.5px;font-weight:600;padding:3px 10px;border-radius:99px;white-space:nowrap}.ct-e.ok{background:var(--ok-soft,#dcefe5);color:var(--ok)}.ct-e.am{background:var(--warn-soft,#fff4d6);color:var(--warn)}.it-row{cursor:pointer}.it-row:hover td{background:var(--chip)}
.it-res{display:flex;flex-wrap:wrap;gap:6px 18px;background:var(--chip);border-radius:10px;padding:10px 12px;font-size:14px}.it-res b{font-variant-numeric:tabular-nums}.it-res b.w{color:var(--warn)}
.it-del{border-top:1px solid var(--line);padding-top:12px;display:flex;flex-direction:column;gap:8px}.it-delb{align-self:flex-start;color:var(--bad)!important}
#it-f textarea{width:100%;padding:8px 10px;border:1px solid var(--line);border-radius:8px;background:var(--panel);color:var(--ink);font:inherit;resize:vertical;box-sizing:border-box}`;document.head.appendChild(cssIt);
})();

(function(){
/* ============ Módulo Planos (PDF por obra) ============ */
const CATS=['Arquitectura','Estructura','Instalación eléctrica','Instalación sanitaria','Detalles','Otros'];
const PL={oid:undefined,lista:[],cargando:false,cat:'Todas',subiendo:null,confirm:null,ver:null,doc:null,pag:1,zoom:1,edit:null};
const peso=b=>b>1048576?(b/1048576).toFixed(1).replace('.',',')+' MB':Math.max(1,Math.round(b/1024))+' KB';
const fch=s=>s?`${s.slice(8,10)}/${s.slice(5,7)}/${s.slice(0,4)}`:'';

async function cargar(oid){if(PL.cargando)return;PL.cargando=true;
  try{PL.lista=await window.PLB.list(oid)}catch(e){PL.lista=[];toast('No se pudieron leer los planos')}
  PL.oid=oid;PL.cargando=false;render();if(PL.abrirId){const p=PL.lista.find(x=>x.id===PL.abrirId);PL.abrirId=null;if(p)abrir(p)}}

/* ---------- visor con pdf.js ---------- */
let pdfjsListo=null;
function pdfjs(){
  if(pdfjsListo)return pdfjsListo;
  pdfjsListo=new Promise((ok,no)=>{
    if(window.pdfjsLib)return ok(window.pdfjsLib);
    const s=document.createElement('script');s.src='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js';
    s.onload=async()=>{const W='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';const G=window.pdfjsLib.GlobalWorkerOptions;
      try{const r=await fetch(W);if(!r.ok)throw 0;G.workerSrc=URL.createObjectURL(new Blob([await r.text()],{type:'text/javascript'}))}
      catch(e){try{G.workerSrc=URL.createObjectURL(new Blob(["importScripts('"+W+"')"],{type:'text/javascript'}))}catch(e2){G.workerSrc=W}}
      ok(window.pdfjsLib)};
    s.onerror=()=>{pdfjsListo=null;no(new Error('pdfjs'))};document.head.appendChild(s)});
  return pdfjsListo;
}
window.PDFJS=pdfjs;
async function abrir(p){
  PL.ver=p;PL.doc=null;PL.pag=1;PL.zoom=1;render();
  try{const lib=await pdfjs();const src=await window.PLB.fuente(p);
    PL.doc=await lib.getDocument(src).promise;render()}
  catch(e){toast('No se pudo abrir el plano');PL.ver=null;render()}
}
let tarea=null,turno=0;
async function dibujar(){
  const yo=++turno;
  if(tarea){try{tarea.cancel()}catch(e){}try{await tarea.promise}catch(e){}tarea=null}
  if(yo!==turno)return;
  const cv=document.getElementById('pl-canvas');const box=document.getElementById('pl-box');if(!cv||!PL.doc||!box)return;
  const page=await PL.doc.getPage(PL.pag);if(yo!==turno)return;
  const v1=page.getViewport({scale:1});const ancho=Math.max(260,box.clientWidth-10);const base=ancho/v1.width;
  const dpr=Math.min(window.devicePixelRatio||1,2);let esc2=base*PL.zoom*dpr;
  const lim=16e6/(v1.width*v1.height*esc2*esc2);if(lim<1)esc2*=Math.sqrt(lim);
  const vp=page.getViewport({scale:esc2});
  const off=document.createElement('canvas');off.width=Math.floor(vp.width);off.height=Math.floor(vp.height);
  tarea=page.render({canvasContext:off.getContext('2d'),viewport:vp});
  try{await tarea.promise}catch(e){return}finally{tarea=null}
  if(yo!==turno)return;
  const css=base*PL.zoom;cv.width=off.width;cv.height=off.height;cv.style.width=Math.floor(v1.width*css)+'px';cv.style.height=Math.floor(v1.height*css)+'px';
  cv.getContext('2d').drawImage(off,0,0);
  const lbl=document.getElementById('pl-pag');if(lbl)lbl.textContent=`${PL.pag} / ${PL.doc.numPages}`;
}

/* ---------- vistas ---------- */
function vLista(){
  const lista=PL.lista.filter(p=>PL.cat==='Todas'||p.categoria===PL.cat);
  const usados=['Todas',...CATS.filter(c=>PL.lista.some(p=>p.categoria===c))];
  const total=PL.lista.reduce((s,p)=>s+(Number(p.tamano)||0),0);
  return `
  <div class="bar between"><div><h2>Planos</h2><div class="sub">${esc(OB().nombre)} · ${PL.lista.length} archivo${PL.lista.length===1?'':'s'}${total?' · '+peso(total):''}</div></div></div>
  <form class="panel form" id="pl-subir">
    <h3 style="grid-column:1/-1">Subir planos</h3>
    <label class="wide">Archivos PDF<input type="file" id="pl-archivo" name="archivo" accept="application/pdf,.pdf" multiple required></label>
    <label>Categoría<select id="pl-cat" name="categoria">${CATS.map(c=>`<option>${c}</option>`).join('')}</select></label>
    <label>Revisión<input type="text" id="pl-rev" name="revision" placeholder="Ej.: Rev. 2"></label>
    <button class="btn primary" ${PL.subiendo?'disabled':''}>${PL.subiendo?'Subiendo '+PL.subiendo:'Subir'}</button>
    <div class="sub" style="grid-column:1/-1">Hasta 50 MB por archivo. El nombre del plano es el del archivo; lo podés cambiar después.</div>
  </form>
  ${PL.lista.length>1?`<div class="subnav-p">${usados.map(c=>`<button class="chip-p" data-lact="cat" data-c="${esc(c)}" aria-pressed="${PL.cat===c}">${esc(c)}</button>`).join('')}</div>`:''}
  <div class="panel tw"><table>
    <thead><tr><th>Plano</th><th>Categoría</th><th>Revisión</th><th>Subido</th><th class="n">Tamaño</th><th></th></tr></thead>
    <tbody>${lista.map(p=>PL.edit===p.id?`<tr><td colspan="6"><form class="form" id="pl-edit" data-id="${p.id}" style="padding:4px 0">
        <label class="wide">Nombre<input type="text" id="pe-nom" name="nombre" value="${esc(p.nombre)}" required></label>
        <label>Categoría<select id="pe-cat" name="categoria">${CATS.map(c=>`<option ${c===p.categoria?'selected':''}>${c}</option>`).join('')}</select></label>
        <label>Revisión<input type="text" id="pe-rev" name="revision" value="${esc(p.revision||'')}"></label>
        <div class="bar"><button class="btn primary">Guardar</button><button type="button" class="btn ghost" data-lact="noedit">Cancelar</button></div></form></td></tr>`
      :`<tr><td><button class="btn ghost" style="padding:4px 0;text-align:left" data-lact="ver" data-id="${p.id}"><b>${esc(p.nombre)}</b></button></td><td>${esc(p.categoria||'')}</td><td>${esc(p.revision||'')}</td><td class="num">${fch(p.creado)}</td><td class="n">${peso(Number(p.tamano)||0)}</td>
      <td><div class="bar" style="justify-content:flex-end;flex-wrap:nowrap">
        <button class="btn sm" data-lact="ver" data-id="${p.id}">Ver</button>
        <button class="btn sm" data-lact="bajar" data-id="${p.id}">Descargar</button>
        <button class="btn sm ghost" data-lact="editar" data-id="${p.id}">Editar</button>
        ${PL.confirm===p.id?`<button class="btn sm" style="color:var(--bad)" data-lact="borrar" data-id="${p.id}">¿Borrar?</button>`:`<button class="btn sm ghost" data-lact="conf" data-id="${p.id}" aria-label="Borrar plano">×</button>`}
      </div></td></tr>`).join('')||`<tr><td colspan="6" class="sub">${PL.lista.length?'No hay planos en esta categoría.':'Todavía no hay planos en esta obra. Subí el primero con el formulario de arriba.'}</td></tr>`}</tbody>
  </table></div>
  `;
}
function vVisor(){
  const p=PL.ver;
  return `<div class="panel" style="padding:10px;display:flex;flex-direction:column;gap:8px">
    <div class="bar between">
      <div class="bar"><button class="btn" data-lact="volver">← Planos</button><b>${esc(p.nombre)}</b>${p.revision?`<span class="sub">${esc(p.revision)}</span>`:''}</div>
      <div class="bar">
        <button class="btn sm" data-lact="prev" ${!PL.doc||PL.pag<=1?'disabled':''} aria-label="Página anterior">‹</button>
        <span class="num" id="pl-pag">${PL.doc?PL.pag+' / '+PL.doc.numPages:'…'}</span>
        <button class="btn sm" data-lact="next" ${!PL.doc||PL.pag>=PL.doc.numPages?'disabled':''} aria-label="Página siguiente">›</button>
        <button class="btn sm" data-lact="menos" aria-label="Alejar">−</button>
        <span class="num">${Math.round(PL.zoom*100)}%</span>
        <button class="btn sm" data-lact="mas" aria-label="Acercar">+</button>
        <button class="btn sm ghost" data-lact="ajustar">Ajustar</button>
        <button class="btn sm primary" data-lact="bajar" data-id="${p.id}">Descargar</button>
      </div>
    </div>
    <div id="pl-box" style="overflow:auto;max-height:calc(100vh - 230px);min-height:300px;background:var(--chip);border-radius:8px;padding:4px;touch-action:pan-x pan-y pinch-zoom">
      ${PL.doc?'<canvas id="pl-canvas" style="display:block;margin:0 auto;background:#fff"></canvas>':'<p class="sub" style="padding:20px">Abriendo plano…</p>'}
    </div>
  </div>`;
}
const OB=()=>{const o=window.ASIS_OBRA&&window.ASIS_OBRA();return{id:o?o.id:null,nombre:o?o.nombre:'Sin obra'}};
function render(){
  const root=document.getElementById('planos-root');if(!root)return;
  const oid=OB().id;
  if(!oid){root.innerHTML='<div class="panel" style="padding:16px">Creá una obra en Personal en obra → Ajustes para subir sus planos.</div>';return}
  if(oid!==PL.oid){root.innerHTML='<p class="sub">Cargando planos…</p>';PL.ver=null;PL.doc=null;cargar(oid);return}
  root.innerHTML=PL.ver?vVisor():vLista();
  if(PL.ver&&PL.doc)dibujar();
}
window.PLANOS={mount:render,abrirId:id=>{const p=PL.lista.find(x=>x.id===id);if(p&&PL.oid===(window.ASIS_OBRA&&window.ASIS_OBRA()||{}).id)abrir(p);else PL.abrirId=id}};
const dentro=e=>{const r=document.getElementById('planos-root');return r&&r.contains(e.target)};
async function bajar(p){
  try{toast('Descargando…');const blob=await window.PLB.descargar(p);
    await window.BAJAR((p.nombre||'plano').replace(/[\\/:*?"<>|]+/g,'_')+(p.revision?' '+p.revision:'')+'.pdf',blob)}
  catch(e){toast('No se pudo descargar el plano')}
}
document.addEventListener('click',async e=>{
  if(!dentro(e))return;const t=e.target.closest('[data-lact]');if(!t)return;const a=t.dataset.lact;const p=PL.lista.find(x=>x.id===t.dataset.id);
  if(a==='cat'){PL.cat=t.dataset.c;return render()}
  if(a==='ver'&&p)return abrir(p);
  if(a==='volver'){PL.ver=null;PL.doc=null;return render()}
  if(a==='prev'&&PL.pag>1){PL.pag--;return render()}
  if(a==='next'&&PL.doc&&PL.pag<PL.doc.numPages){PL.pag++;return render()}
  if(a==='mas'){PL.zoom=Math.min(6,PL.zoom*1.4);return render()}
  if(a==='menos'){PL.zoom=Math.max(0.4,PL.zoom/1.4);return render()}
  if(a==='ajustar'){PL.zoom=1;return render()}
  if(a==='bajar'){const q=p||PL.ver;if(q)return bajar(q);return}
  if(a==='editar'){PL.edit=t.dataset.id;return render()}
  if(a==='noedit'){PL.edit=null;return render()}
  if(a==='conf'){PL.confirm=t.dataset.id;return render()}
  if(a==='borrar'&&p){try{await window.PLB.remove(p);PL.lista=PL.lista.filter(x=>x.id!==p.id);PL.confirm=null;render();toast('Plano borrado')}catch(err){toast('No se pudo borrar')}return}
});
document.addEventListener('submit',async e=>{
  if(!dentro(e))return;e.preventDefault();e.stopImmediatePropagation();const f=e.target;
  if(f.id==='pl-subir'){
    const files=[...document.getElementById('pl-archivo').files];const cat=f.categoria.value,rev=f.revision.value.trim();
    const malos=files.filter(x=>!/\.pdf$/i.test(x.name)&&x.type!=='application/pdf');if(malos.length)return toast('Solo se pueden subir archivos PDF');
    const grandes=files.filter(x=>x.size>50*1048576);if(grandes.length)return toast(`${grandes[0].name} supera los 50 MB`);
    let n=0;for(const file of files){n++;PL.subiendo=`${n} de ${files.length}…`;render();
      try{const row=await window.PLB.upload(PL.oid,file,{nombre:file.name.replace(/\.pdf$/i,''),categoria:cat,revision:rev});PL.lista.unshift(row)}
      catch(err){toast('No se pudo subir '+file.name);console.error(err)}}
    PL.subiendo=null;render();toast(files.length>1?`${files.length} planos subidos`:'Plano subido');return}
  if(f.id==='pl-edit'){const p=PL.lista.find(x=>x.id===f.dataset.id);const cambios={nombre:f.nombre.value.trim(),categoria:f.categoria.value,revision:f.revision.value.trim()};
    try{await window.PLB.update(p,cambios);Object.assign(p,cambios);PL.edit=null;render();toast('Plano actualizado')}catch(err){toast('No se pudo guardar')}}
},true);
window.addEventListener('resize',()=>{clearTimeout(PL.rz);PL.rz=setTimeout(()=>{if(PL.ver&&PL.doc)dibujar()},250)});
})();

(function(){
/* ============ Módulo Materiales: pedidos + control de llegada a obra ============ */
const M={oid:undefined,lista:[],cargando:false,tab:'pedidos',vista:'lista',sel:null,form:null,filtro:'todos',q:'',abierto:{},confirm:false};
const hoyM=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const fch=s=>s?`${s.slice(8,10)}/${s.slice(5,7)}/${s.slice(0,4)}`:'';
const fdm=s=>s?`${s.slice(8,10)}/${s.slice(5,7)}`:'';
const fq=v=>{if(v==null||v==='')return '—';const[a,b]=String(Math.round(Number(v)*100)/100).split('.');return gs(+a)+(b?','+b:'')};
const num=v=>window.numES?window.numES(v):null;
const nid=()=>(crypto.randomUUID?crypto.randomUUID():'m'+Date.now().toString(36)+Math.random().toString(36).slice(2,7));
const OB=()=>window.ASIS_OBRA&&window.ASIS_OBRA()||null;
const total=p=>p.items.reduce((s,i)=>s+(Number(i.cant)||0)*(Number(i.precio)||0),0);

/* estado de cada ítem: ok (llegó todo) · parcial · pend */
function estItem(i){const r=i.rec;if(!r)return 'pend';
  if(!i.cant||r.cant==null||Number(r.cant)>=Number(i.cant))return 'ok';
  return Number(r.cant)>0?'parcial':'pend'}
function estPed(p){const e=p.items.map(estItem);if(!e.length)return 'pend';
  if(e.every(x=>x==='ok'))return 'ok';if(e.some(x=>x!=='pend'))return 'parcial';return 'pend'}
const EST={ok:['Completo','ok'],parcial:['Parcial','warn'],pend:['Pendiente','bad']};
const badge=e=>`<span class="m-badge ${EST[e][1]}">${EST[e][0]}</span>`;
const llegados=p=>p.items.filter(i=>estItem(i)==='ok').length;

function cantLetras(v){if(v==null||v==='')return '';v=Number(v);const e=Math.floor(v);const d=Math.round((v-e)*100);
  let s=e?letrasGs(e):'Cero';
  if(d)s+=' con '+(d%10===0?letrasGs(d/10).toLowerCase()+(d===10?' décimo':' décimos'):letrasGs(d).toLowerCase()+' centésimos');
  return s}

async function cargar(oid){if(M.cargando)return;M.cargando=true;
  try{M.lista=await window.MDB.list(oid)}catch(e){M.lista=[];toast('No se pudieron leer los pedidos')}
  M.oid=oid;M.cargando=false;M.vista='lista';M.sel=null;PV.lista=null;PV.edit=null;render()}
async function guardar(p){try{await window.MDB.save(p)}catch(e){toast('No se pudo guardar en la base. Revisá la conexión.')}}
const ordenados=()=>M.lista.slice().sort((a,b)=>(b.fecha||'').localeCompare(a.fecha||'')||(Number(b.numero)||0)-(Number(a.numero)||0));
const proximo=()=>M.lista.reduce((m,p)=>Math.max(m,Number(p.numero)||0),0)+1;

/* ---------- vistas ---------- */
const etqObra=o=>{if(!o)return '';const c=window.colorObra&&window.colorObra(o);return c?`<span class="m-etq" style="background:${c.hex}">${esc(o.nombre)}</span>`:esc(o.nombre)};
function vLista(){
  const L=ordenados();const cuenta={pend:0,parcial:0,ok:0};L.forEach(p=>cuenta[estPed(p)]++);
  const falt=L.reduce((s,p)=>s+p.items.filter(i=>estItem(i)!=='ok').length,0);
  const q=M.q.trim().toLowerCase();
  const vis=L.filter(p=>(M.filtro==='todos'||estPed(p)===M.filtro)&&(!q||String(p.numero).includes(q)||(p.ref||'').toLowerCase().includes(q)||(p.proveedor||'').toLowerCase().includes(q)||p.items.some(i=>(i.desc||'').toLowerCase().includes(q))));
  const F=[['todos','Todos',L.length],['pend','Pendientes',cuenta.pend],['parcial','Parciales',cuenta.parcial],['ok','Completos',cuenta.ok]];
  return `
  <div class="bar between"><div><h2>Pedidos de materiales</h2><div class="sub">${etqObra(OB())}</div></div>
    <button class="btn primary" data-mact="nuevo">+ Nuevo pedido</button></div>
  <div class="kpis">
    <div class="kpi"><small>Pedidos</small><b>${L.length}</b><em>${cuenta.ok} completos</em></div>
    <div class="kpi"><small>Esperando llegada</small><b>${cuenta.pend+cuenta.parcial}</b><em>${cuenta.parcial} con llegada parcial</em></div>
    <div class="kpi"><small>Materiales sin llegar</small><b>${falt}</b><em>${falt?'<button class="btn sm ghost" data-mtab="faltantes" style="padding:0">Ver faltantes →</button>':'todo llegó'}</em></div>
  </div>
  <div class="bar between">
    <div class="subnav-p">${F.map(([k,t,n])=>`<button class="chip-p" data-mact="filtro" data-f="${k}" aria-pressed="${M.filtro===k}">${t} <span class="num">${n}</span></button>`).join('')}</div>
    <input type="text" id="m-buscar" placeholder="Buscar N°, referencia o material" value="${esc(M.q)}" style="flex:1;max-width:320px">
  </div>
  <div class="m-lista">${vis.map(p=>{const e=estPed(p);const n=p.items.length,ok=llegados(p);const t=total(p);
    return `<div class="panel m-card" style="border-left:6px solid ${(window.colorObra&&window.colorObra(OB())||{}).hex||'var(--line)'}"><button class="m-abrir" data-mact="ver" data-id="${p.id}">
      <div class="m-n num">N° ${esc(p.numero)}</div>
      <div class="m-info"><b>${esc(p.ref||'Sin referencia')} ${p.borrador?'<span class="m-badge warn">Borrador</span>':window.APROB?window.APROB.chip('pedido',p.id):''}</b><span class="sub">${fch(p.fecha)}${p.proveedor?' · '+esc(p.proveedor):''} · ${n} ítem${n===1?'':'s'}${t?' · Gs '+gs(t):''}</span>
        <span class="m-prog" aria-label="${ok} de ${n} llegaron"><i style="width:${n?Math.round(ok/n*100):0}%"></i></span></div>
      <div class="m-est">${badge(e)}<span class="sub num">${ok}/${n}</span></div></button>
      <div class="m-acc"><span class="sub">Descargar:</span><button class="btn sm" data-mact="pdf-ped" data-id="${p.id}">PDF</button><button class="btn sm" data-mact="xls-ped" data-id="${p.id}">Excel</button><button class="btn sm m-wab" data-mact="wa-ped" data-id="${p.id}">WhatsApp</button></div></div>`}).join('')
    ||`<div class="panel sub" style="padding:16px">${L.length?'No hay pedidos con ese filtro.':'Todavía no hay pedidos en esta obra. Creá el primero con “+ Nuevo pedido”.'}</div>`}</div>`;
}

function filaChk(p,i,idx,conPedido){
  const e=estItem(i);const r=i.rec||{};const ab=M.abierto[i.id];
  const det=e==='ok'?`Llegó${i.cant&&r.cant!=null&&Number(r.cant)>Number(i.cant)?' '+fq(r.cant):''}${r.fecha?' el '+fdm(r.fecha):''}`:e==='parcial'?`Llegaron ${fq(r.cant)} de ${fq(i.cant)} · faltan ${fq(i.cant-r.cant)}${r.fecha?' · '+fdm(r.fecha):''}`:'Sin llegar';
  return `<div class="m-chk ${e}">
    <label class="m-box"><input type="checkbox" data-mchk="${p.id}" data-iid="${i.id}" ${e==='ok'?'checked':''} aria-label="Llegó ${esc(i.desc)}"><span></span></label>
    <div class="m-txt"><b>${esc(i.desc)}</b>
      <span class="sub">${conPedido?`N° ${esc(p.numero)} · ${esc(p.ref||'')} · `:''}<span class="num">${fq(i.cant)}</span> ${esc(i.ud||'')} · <span class="m-det ${e}">${det}</span>${r.obs?' · '+esc(r.obs):''}${(()=>{const dn=i.dest&&window.DEST_NOMBRE?window.DEST_NOMBRE(i.dest):'';return dn?' · <span class="m-dest">para '+esc(dn)+'</span>':''})()}</span></div>
    <button class="btn sm ghost" data-mact="abrir" data-iid="${i.id}" aria-expanded="${!!ab}">${ab?'Cerrar':'Parcial / nota'}</button>
    ${ab?`<div class="m-rec">
      <label>Cantidad que llegó<input type="text" inputmode="decimal" data-mrec="cant" data-pid="${p.id}" data-iid="${i.id}" value="${r.cant!=null?String(r.cant).replace('.',','):''}" placeholder="de ${fq(i.cant)}"></label>
      <label>Fecha de llegada<input type="date" data-mrec="fecha" data-pid="${p.id}" data-iid="${i.id}" value="${r.fecha||''}"></label>
      <label class="wide">Observación / por qué no llegó todo <span class="sub">(lo ve el cliente)</span><input type="text" data-mrec="obs" data-pid="${p.id}" data-iid="${i.id}" value="${esc(r.obs||'')}" placeholder="Ej.: el proveedor no tenía stock, llega el jueves"></label>
    </div>`:''}
  </div>`;
}

function vVer(){
  const p=M.lista.find(x=>x.id===M.sel);if(!p){M.vista='lista';return vLista()}
  const e=estPed(p);const n=p.items.length,ok=llegados(p);const t=total(p);
  return `
  <div class="bar between"><button class="btn" data-mact="volver">← Pedidos</button>
    <div class="bar">${window.CLI?'':`<button class="btn sm ${p.borrador?'':'ghost'}" data-mact="borr">${p.borrador?'Quitar borrador':'Borrador'}</button>`}<button class="btn sm ghost" data-mact="editar">Editar</button><button class="btn sm ghost" data-mact="duplicar">Duplicar</button>
      ${M.confirm?`<button class="btn sm" style="color:var(--bad)" data-mact="borrar">¿Borrar el pedido?</button>`:`<button class="btn sm ghost" data-mact="conf" aria-label="Borrar pedido">×</button>`}</div></div>
  ${p.borrador?`<div class="apb-ban warn"><span class="apb-ic">✎</span><div><b>Borrador</b><span class="sub">El cliente y la administración todavía no ven este pedido. Cuando esté listo tocá “Quitar borrador”.</span></div></div>`:window.APROB?window.APROB.banner('pedido',p.id,infoPed(p)):''}
  <div class="panel" style="padding:14px 16px;display:flex;flex-direction:column;gap:6px">
    <div class="bar between"><h2>Pedido N° ${esc(p.numero)}</h2>${badge(e)}</div>
    <div class="m-meta"><span><small>Fecha</small>${fch(p.fecha)}</span><span><small>Referencia</small>${esc(p.ref||'—')}</span>${p.proveedor?`<span><small>Proveedor elegido</small>${esc(p.proveedor)}</span>`:''}<span><small>Llegaron</small><b class="num">${ok} de ${n}</b></span>${t?`<span><small>Total</small><b class="num">Gs ${gs(t)}</b></span>`:''}</div>
    ${p.nota?`<div class="sub">${esc(p.nota)}</div>`:''}
    <div class="m-desc"><b>Descargar pedido</b><button class="btn primary" data-mact="pdf-ped">PDF</button><button class="btn primary" data-mact="xls-ped">Excel</button><button class="btn m-wab" data-mact="wa-ped">Enviar por WhatsApp</button><button class="btn" data-mact="pdf-rec">PDF recepción</button></div>
  </div>
  ${window.CLI?'':provResumen(p)}
  <div class="panel">
    <div class="bar between" style="padding:12px 14px;border-bottom:1px solid var(--line)"><div><h3>Control de llegada a obra</h3><span class="sub">Tildá cada material cuando llega. Si llegó una parte, cargá la cantidad en “Parcial / nota”.</span></div>
      ${e!=='ok'?`<button class="btn sm" data-mact="todo">Llegó todo</button>`:`<button class="btn sm ghost" data-mact="nada">Desmarcar todo</button>`}</div>
    <div class="m-chks">${p.items.map((i,k)=>filaChk(p,i,k,false)).join('')||'<p class="sub" style="padding:14px">El pedido no tiene materiales.</p>'}</div>
  </div>`;
}


/* ---------- proveedores: directorio + sugerencias ---------- */
const RUBROS=[
 ['Corralón (arena, cemento, ladrillo)',/arena|piedra|triturad|cemento|\bcal\b|cal hidrat|ladrillo|bloque|suelo|relleno|cascote/],
 ['Hormigón elaborado',/hormig[oó]n elaborado|hormigon elaborado|h ?2[0-9]{2}/],
 ['Hierros y alambres',/varilla|hierro|alambre|malla|estribo|separador/],
 ['Maderas',/tabla|alfaj|puntal|madera|tirante|encofrado|terciad/],
 ['Chapas y techos',/chapa|teja|canaleta|cumbrera/],
 ['Electricidad',/cable|electroducto|el[eé]ctric|interruptor|tomacorriente|aislador|prensa|t[eé]rmic|preensambl|pimenton/],
 ['Plomería y sanitarios',/ca[nñ]o.*(agua|media|1\/2)|codo|uni[oó]n|\bt de\b|canilla|llave de paso|tefl[oó]n|cisterna|sisterna|inodoro|pvc|ca[nñ]o negro de media/],
 ['Impermeabilizantes y pinturas',/asf[aá]lt|impermeab|negrolin|vedacit|murokall|hidr[oó]fu|pintura|aislapol|brocha|rodillo/],
 ['Ferretería y herramientas',/clavo|bisagra|candado|cadena|disco|tornillo|tanza|hilo|cinta|balde|pala|carretilla|herramient|portacandado/],
 ['Seguridad (EPP)',/zapat[oó]n|casco|chaleco|cahaleco|guante|botas|anteojo|arn[eé]s/],
 ['Alquiler de equipos',/alquiler|motobomba|retroexcavad|sapito|compactad|andamio|mezcladora|hormigonera/]
];
const RN=RUBROS.map(x=>x[0]);
const rubroDe=d=>{const t=String(d||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');for(const[n,re]of RUBROS){const re2=new RegExp(re.source.normalize('NFD').replace(/[̀-ͯ]/g,''));if(re2.test(t))return n}return 'Otros'};
const PV={lista:null,cargando:false,edit:null,rubro:'Todos',q:'',confirm:null};
async function cargarPV(){if(PV.cargando)return;PV.cargando=true;const oid=M.oid;try{PV.lista=await window.PVB.list(oid)}catch(e){PV.lista=[]}PV.oid=oid;PV.cargando=false;render()}
const telWA=t=>{let d=String(t||'').replace(/\D/g,'');if(!d)return'';if(d.startsWith('00'))d=d.slice(2);if(d.startsWith('0'))d='595'+d.slice(1);else if(!d.startsWith('595')&&d.length<=9)d='595'+d;return d};
const mapa=q=>'https://www.google.com/maps/search/'+encodeURIComponent(q+' cerca de '+((OB()||{}).ubicacion||'Encarnación, Itapúa'));
function textoPedido(p,items,pv){const o=OB()||{};const emp=window.MEMB?window.MEMB().nombre:'Avaroga Arquitectura S.A';
  return `Hola${pv&&pv.contacto?' '+pv.contacto:''}, le escribe ${emp}. Necesitamos cotización y disponibilidad de entrega para el pedido N° ${p.numero}${p.ref?' ('+p.ref+')':''}, obra ${o.nombre||''}${o.ubicacion?' – '+o.ubicacion:''}:\n\n`+
    items.map((i,k)=>`${k+1}. ${i.desc} – ${fq(i.cant)} ${i.ud||''}`).join('\n')+`\n\nMuchas gracias.`}
function contactos(pv,p,items){const wa=telWA(pv.whatsapp||pv.telefono);const txt=p?textoPedido(p,items,pv):'';
  return `${wa?`<a class="btn sm pv-wa" target="_blank" rel="noopener" href="https://wa.me/${wa}${txt?'?text='+encodeURIComponent(txt):''}">${p?'Enviar por WhatsApp':'WhatsApp'}</a>`:''}
    ${pv.telefono?`<a class="btn sm" href="tel:${esc(String(pv.telefono).replace(/[^\d+]/g,''))}">Llamar</a>`:''}
    ${pv.email?`<a class="btn sm" href="mailto:${esc(pv.email)}${p?`?subject=${encodeURIComponent('Pedido de materiales N° '+p.numero)}&body=${encodeURIComponent(txt)}`:''}">Email</a>`:''}
    ${pv.direccion?`<a class="btn sm ghost" target="_blank" rel="noopener" href="https://www.google.com/maps/search/${encodeURIComponent(pv.direccion)}">Ubicación</a>`:''}`}
function sugerencias4(p){
  const L=PV.lista||[];const rub={};p.items.forEach(i=>{const r=rubroDe(i.desc);(rub[r]=rub[r]||[]).push(i)});
  const usados={};M.lista.forEach(q=>{if(!q.proveedor||q.id===p.id)return;q.items.forEach(i=>{const k=(i.desc||'').trim().toLowerCase();(usados[k]=usados[k]||new Set()).add(q.proveedor.trim().toLowerCase())})});
  const res=L.map(pv=>{const rs=pv.rubros||[];const nom=(pv.nombre||'').trim().toLowerCase();
    const cubre=p.items.filter(i=>rs.includes(rubroDe(i.desc))||(usados[(i.desc||'').trim().toLowerCase()]||new Set()).has(nom));
    const hist=p.items.filter(i=>(usados[(i.desc||'').trim().toLowerCase()]||new Set()).has(nom)).length;
    return{pv,cubre,hist,score:cubre.length*10+hist*3+(pv.favorito?2:0)}}).filter(x=>x.cubre.length).sort((a,b)=>b.score-a.score);
  const sinProv=Object.keys(rub).filter(r=>!res.some(x=>(x.pv.rubros||[]).includes(r)));
  const enDir=new Set(L.map(x=>(x.nombre||'').trim().toLowerCase()));
  const viejos=[...new Set(M.lista.filter(q=>q.proveedor&&!enDir.has(q.proveedor.trim().toLowerCase())).map(q=>q.proveedor.trim()))];
  return{res,rub,sinProv,viejos}}
const snap=pv=>({id:pv.id,nombre:pv.nombre,contacto:pv.contacto||'',telefono:pv.telefono||pv.whatsapp||'',email:pv.email||'',obs:''});
const esSug=(p,id)=>(p.sugeridos||[]).some(x=>x.id===id);
function picker(ctx,L){
  if(PV.lista===null){cargarPV();return '<p class="sub">Cargando tu lista…</p>'}
  if(!PV.lista.length)return `<p class="sub" style="margin:4px 0">Tu lista de proveedores está vacía. <button type="button" class="btn sm" data-mact="pv-nuevo">+ Agregar proveedor</button></p>`;
  const q=(M.pq||'').trim().toLowerCase();const ids=new Set((L||[]).map(x=>x.id));
  const vis=PV.lista.filter(pv=>!q||[pv.nombre,pv.contacto,(pv.rubros||[]).join(' ')].some(v=>(v||'').toLowerCase().includes(q))).sort((a,b)=>(ids.has(b.id)?1:0)-(ids.has(a.id)?1:0)||(b.favorito?1:0)-(a.favorito?1:0)||a.nombre.localeCompare(b.nombre));
  return `<div class="pv-pick">
    <input type="text" id="pick-q" placeholder="Buscar en mi lista (nombre o rubro)" value="${esc(M.pq||'')}">
    <div class="pv-pick-l">${vis.map(pv=>`<label class="${ids.has(pv.id)?'on':''}"><input type="checkbox" data-mpick="${pv.id}" data-ctx="${ctx}" ${ids.has(pv.id)?'checked':''}>
      <span><b>${esc(pv.nombre)}</b>${pv.favorito?' ★':''}<small>${[pv.contacto,pv.telefono].filter(Boolean).map(esc).join(' · ')}${(pv.rubros||[]).length?' · '+(pv.rubros||[]).map(r=>esc(r.split(' (')[0])).join(', '):''}</small></span></label>`).join('')||'<span class="sub">Ninguno coincide.</span>'}</div>
    <span class="sub">${ids.size} seleccionado${ids.size===1?'':'s'}</span></div>`}
function vParaCliente(p){const L=p.sugeridos||[];
  return `<div class="pv-cli">
    <div class="bar between"><div><b>Proveedores sugeridos al cliente</b> <span class="sub">· salen abajo del pedido (PDF y Excel) para que el cliente elija</span></div>
      <div class="bar"><button class="btn sm ${M.elegir?'primary':''}" data-mact="sug-lista">${M.elegir?'Listo':'Elegir de mi lista'}</button><button class="btn sm ghost" data-mact="sug-otro">+ Agregar otro</button></div></div>
    ${M.elegir?picker('ver',p.sugeridos):''}
    ${M.sugOtro?`<form class="pv-otro" id="sug-f"><input type="text" name="nombre" placeholder="Proveedor" required><input type="text" name="contacto" placeholder="Contacto"><input type="text" name="telefono" placeholder="Teléfono"><input type="text" name="obs" placeholder="Precio / plazo / obs."><button class="btn sm primary">Agregar</button><button type="button" class="btn sm ghost" data-mact="sug-otro">Cancelar</button></form>`:''}
    ${L.length?`<ol class="pv-lista">${L.map((x,k)=>`<li><div class="pv-info"><div class="bar" style="gap:6px"><b>${esc(x.nombre)}</b>${p.proveedor&&p.proveedor.trim().toLowerCase()===x.nombre.trim().toLowerCase()?'<span class="m-badge ok">Elegido por el cliente</span>':''}</div><span class="sub">${[x.contacto,x.telefono,x.email].filter(Boolean).map(esc).join(' · ')||'sin contacto'}</span></div>
      <input type="text" data-sobs="${k}" value="${esc(x.obs||'')}" placeholder="Precio, plazo u observación para el cliente">
      <div class="pv-btns"><button class="btn sm ghost" data-mact="elegido" data-k="${k}">Eligió el cliente</button><button class="btn sm ghost" data-mact="sug-up" data-k="${k}" ${k?'':'disabled'} aria-label="Subir">↑</button><button class="btn sm ghost" data-mact="sug-quitar" data-k="${k}" aria-label="Quitar">×</button></div></li>`).join('')}</ol>`
      :'<p class="sub" style="margin:4px 0 0">Todavía no elegiste proveedores para sugerir. Tocá “Sugerir al cliente” en los de abajo o agregá otro.</p>'}
  </div>`}
function provResumen(p){const L=p.sugeridos||[];const ab=M.provAbierto===p.id;
  if(ab)document.body.classList.add('rs-modal');else document.body.classList.remove('rs-modal');
  return `<div class="panel pv-res"><div><b>Proveedores</b><div class="sub">${L.length?`Sugeridos al cliente: ${L.map(x=>esc(x.nombre)).join(', ')}`:'Todavía no sugeriste proveedores para este pedido'}</div></div>
    <button class="btn" data-mact="provver">${L.length?'Ver / cambiar proveedores':'Ver proveedores sugeridos'}</button></div>
  ${ab?`<div class="rs-ov" data-mact="provcerrar"></div><div class="rs-win ancho pv-win" role="dialog" aria-modal="true" aria-label="Proveedores"><div class="rs-wh"><b>Proveedores · Pedido N° ${esc(p.numero)}</b><button class="rs-x" data-mact="provcerrar" aria-label="Cerrar">✕</button></div><div class="rs-wc">${vSugeridos(p)}</div></div>`:''}`}
function vSugeridos(p){
  if(PV.lista===null){cargarPV();return '<div class="panel" style="padding:14px"><span class="sub">Buscando proveedores…</span></div>'}
  const{res,rub,sinProv,viejos}=sugerencias4(p);
  return `<div class="panel">
    <div class="bar between" style="padding:12px 14px;border-bottom:1px solid var(--line)"><div><h3>Proveedores sugeridos</h3><span class="sub">Según los materiales del pedido: ${Object.entries(rub).map(([r,i])=>esc(r)+' ('+i.length+')').join(' · ')}</span></div>
      <button class="btn sm" data-mtab="proveedores">Ver todos los proveedores</button></div>
    ${vParaCliente(p)}
    ${res.slice(0,6).map(({pv,cubre,hist})=>`<div class="pv-sug">
      <div class="pv-info"><div class="bar" style="gap:6px"><b>${esc(pv.nombre)}</b>${pv.favorito?'<span class="m-badge ok">Preferido</span>':''}${p.proveedor&&p.proveedor.trim().toLowerCase()===pv.nombre.trim().toLowerCase()?'<span class="m-badge warn">Elegido</span>':''}</div>
        <span class="sub">${pv.contacto?esc(pv.contacto)+' · ':''}${pv.telefono?esc(pv.telefono)+' · ':''}tiene ${cubre.length} de ${p.items.length} materiales${hist?' · ya le compraste '+hist:''}</span>
        <span class="sub pv-items">${cubre.slice(0,4).map(i=>esc(i.desc)).join(' · ')}${cubre.length>4?' · …':''}</span></div>
      <div class="pv-btns">${contactos(pv,p,cubre)}${esSug(p,pv.id)?`<button class="btn sm" data-mact="sug-quitarpv" data-pv="${pv.id}">✓ Sugerido</button>`:`<button class="btn sm primary" data-mact="sugerir" data-pv="${pv.id}">Sugerir al cliente</button>`}</div></div>`).join('')
      ||`<p class="sub" style="padding:12px 14px">Todavía no tenés proveedores cargados para estos materiales.</p>`}
    ${sinProv.length?`<div class="alerta"><i class="dot amarillo"></i><div><b>Sin proveedor en tu lista para:</b> ${sinProv.map(esc).join(', ')}
      <div class="bar" style="margin-top:6px">${sinProv.filter(r=>r!=='Otros').map(r=>`<a class="btn sm" target="_blank" rel="noopener" href="${mapa(r.split(' (')[0])}">Buscar ${esc(r.split(' (')[0].toLowerCase())} en el mapa</a>`).join('')}<button class="btn sm primary" data-mact="pv-nuevo" data-r="${esc(sinProv[0])}">+ Agregar proveedor</button></div></div></div>`:''}
    ${viejos.length?`<p class="sub" style="padding:0 14px 12px">Proveedores de pedidos anteriores sin contacto guardado: ${viejos.map(v=>`<button class="btn sm ghost" data-mact="pv-nuevo" data-n="${esc(v)}">${esc(v)} +</button>`).join(' ')}</p>`:''}
  </div>`}
function vProveedores(){
  if(PV.lista===null){cargarPV();return '<p class="sub">Cargando proveedores…</p>'}
  const q=PV.q.trim().toLowerCase();const usados=new Set(PV.lista.flatMap(x=>x.rubros||[]));
  const vis=PV.lista.filter(pv=>(PV.rubro==='Todos'||(pv.rubros||[]).includes(PV.rubro))&&(!q||[pv.nombre,pv.contacto,pv.telefono,pv.notas,(pv.rubros||[]).join(' ')].some(v=>(v||'').toLowerCase().includes(q))))
    .sort((a,b)=>(b.favorito?1:0)-(a.favorito?1:0)||a.nombre.localeCompare(b.nombre));
  const compras=nom=>M.lista.filter(p=>(p.proveedor||'').trim().toLowerCase()===nom.trim().toLowerCase()).length;
  return `
  <div class="bar between"><div><h2>Proveedores</h2><div class="sub">Proveedores y contactos de esta obra (cada obra tiene su propia lista).</div></div>
    <div class="bar"><input type="text" id="pv-q" placeholder="Buscar proveedor o material" value="${esc(PV.q)}" style="width:220px">${S.obras.length>1?`<select id="pv-copiar" aria-label="Copiar de otra obra"><option value="">Copiar de otra obra…</option>${S.obras.filter(o=>o.id!==M.oid).map(o=>`<option value="${o.id}">${esc(o.nombre)}</option>`).join('')}</select>`:''}<button class="btn primary" data-mact="pv-nuevo">+ Agregar proveedor</button></div></div>
  ${PV.edit?vPVForm():''}
  <div class="subnav-p">${['Todos',...RN.filter(r=>usados.has(r))].map(r=>`<button class="chip-p" data-mact="pv-rubro" data-r="${esc(r)}" aria-pressed="${PV.rubro===r}">${esc(r.split(' (')[0])}</button>`).join('')}</div>
  <div class="pv-grid">${vis.map(pv=>`<div class="panel pv-card">
    <div class="bar between"><b>${esc(pv.nombre)}</b>${pv.favorito?'<span class="m-badge ok">Preferido</span>':''}</div>
    <span class="sub">${[pv.contacto,pv.telefono,pv.email].filter(Boolean).map(esc).join(' · ')||'Sin datos de contacto'}</span>
    ${pv.direccion?`<span class="sub">${esc(pv.direccion)}</span>`:''}
    <div class="pv-chips">${(pv.rubros||[]).map(r=>`<span>${esc(r.split(' (')[0])}</span>`).join('')}</div>
    ${pv.notas?`<span class="sub" style="font-style:italic">${esc(pv.notas)}</span>`:''}
    <span class="sub">${compras(pv.nombre)?compras(pv.nombre)+' pedido'+(compras(pv.nombre)>1?'s':'')+' en esta obra':'Sin pedidos en esta obra'}</span>
    <div class="pv-btns">${contactos(pv,null,[])}<button class="btn sm ghost" data-mact="pv-editar" data-pv="${pv.id}">Editar</button>
      ${PV.confirm===pv.id?`<button class="btn sm" style="color:var(--bad)" data-mact="pv-borrar" data-pv="${pv.id}">¿Borrar?</button>`:`<button class="btn sm ghost" data-mact="pv-conf" data-pv="${pv.id}" aria-label="Borrar proveedor">×</button>`}</div>
  </div>`).join('')||`<div class="panel" style="padding:16px">${PV.lista.length?'Ningún proveedor coincide.':'Todavía no cargaste proveedores. Agregá los que ya usás, o buscá nuevos en el mapa:'}</div>`}</div>
  <div class="panel" style="padding:12px 14px"><b>Buscar proveedores nuevos cerca de la obra</b><div class="sub" style="margin:2px 0 8px">Abre Google Maps con negocios reales, teléfonos y opiniones. Cuando elijas uno, agregalo a tu lista.</div>
    <div class="bar">${RN.map(r=>`<a class="btn sm" target="_blank" rel="noopener" href="${mapa(r.split(' (')[0])}">${esc(r.split(' (')[0])}</a>`).join('')}</div></div>`;
}
function vPVForm(){const v=PV.edit;
  return `<form class="panel form" id="pv-f" autocomplete="off">
    <h3 style="grid-column:1/-1">${v.id?'Editar proveedor':'Nuevo proveedor'}</h3>
    <label class="wide">Nombre del negocio<input type="text" name="nombre" value="${esc(v.nombre||'')}" required></label>
    <label>Persona de contacto<input type="text" name="contacto" value="${esc(v.contacto||'')}"></label>
    <label>Teléfono<input type="text" inputmode="tel" name="telefono" value="${esc(v.telefono||'')}" placeholder="0985 123 456"></label>
    <label>WhatsApp (si es otro número)<input type="text" inputmode="tel" name="whatsapp" value="${esc(v.whatsapp||'')}"></label>
    <label>Email<input type="text" inputmode="email" name="email" value="${esc(v.email||'')}"></label>
    <label class="wide">Dirección<input type="text" name="direccion" value="${esc(v.direccion||'')}" placeholder="Calle, ciudad"></label>
    <fieldset class="pv-rub" style="grid-column:1/-1"><legend>¿Qué te vende?</legend>${RN.map(r=>`<label><input type="checkbox" name="rubros" value="${esc(r)}" ${(v.rubros||[]).includes(r)?'checked':''}> ${esc(r)}</label>`).join('')}</fieldset>
    <label class="wide">Notas<input type="text" name="notas" value="${esc(v.notas||'')}" placeholder="Ej.: entrega en obra sin costo, cuenta corriente 30 días"></label>
    <label class="chk" style="flex-direction:row;align-items:center;gap:6px"><input type="checkbox" name="favorito" ${v.favorito?'checked':''}> Preferido</label>
    <div class="bar" style="grid-column:1/-1"><button class="btn primary">Guardar proveedor</button><button type="button" class="btn ghost" data-mact="pv-cancelar">Cancelar</button></div>
  </form>`}

function vFaltantes(){
  const L=ordenados().filter(p=>p.items.some(i=>estItem(i)!=='ok'));
  const n=L.reduce((s,p)=>s+p.items.filter(i=>estItem(i)!=='ok').length,0);
  return `
  <div class="bar between"><div><h2>Materiales sin llegar</h2><div class="sub">${esc(OB().nombre)} · ${n} material${n===1?'':'es'} en ${L.length} pedido${L.length===1?'':'s'}</div></div>
    ${n?`<button class="btn" data-mact="pdf-falt">PDF faltantes</button>`:''}</div>
  ${L.map(p=>`<div class="panel">
    <div class="bar between" style="padding:10px 14px;border-bottom:1px solid var(--line)"><button class="btn ghost" style="padding:0;border:0;text-align:left" data-mact="ver" data-id="${p.id}"><b>N° ${esc(p.numero)} · ${esc(p.ref||'Sin referencia')}</b> <span class="sub">${fch(p.fecha)}</span></button>${badge(estPed(p))}</div>
    <div class="m-chks">${p.items.filter(i=>estItem(i)!=='ok').map(i=>filaChk(p,i,0,false)).join('')}</div></div>`).join('')
  ||'<div class="panel" style="padding:16px">Todo lo pedido llegó a obra. 👍</div>'}`;
}

/* ---------- títulos de rubros e ítems del presupuesto de la obra, para elegir la referencia ---------- */
const rubLimpio=r=>{let t=String(r||'').replace(/^\s*\d+[.)-]?\s*/,'').replace(/\(.*?\)/g,'').replace(/\s+/g,' ').trim();t=t.toLowerCase();return t.charAt(0).toUpperCase()+t.slice(1)};
function itCorto(desc,rub){let t=String(desc||'').replace(/\s+/g,' ').trim();t=t.split(/\.\s|\.$| - |;|: /)[0].replace(/\b(medidas|esp\.?|espesor|profundidad|profundiad)\b.*$/i,'').replace(/[\s,.-]+$/,'').trim();
  if(!t)return '';if(/^(de|para|con|en|sobre|bajo)\s/i.test(t))t=rub+' '+t.charAt(0).toLowerCase()+t.slice(1);t=t.charAt(0).toUpperCase()+t.slice(1);return t.length>60?t.slice(0,58).replace(/\s\S*$/,'')+'…':t}
function armarRubros(doc){const its=(doc&&doc.items)||[];const G=new Map();
  its.forEach(i=>{if(!i.rubro)return;const t=rubLimpio(i.rubro);if(!t)return;const g=G.get(t)||{t,its:new Set()};const c=itCorto(i.desc,t);if(c&&c.toLowerCase()!==t.toLowerCase())g.its.add(c);G.set(t,g)});
  return [...G.values()].map(g=>({t:g.t,its:[...g.its]}))}
async function cargarRubros(){const oid=M.oid;if(!window.PDB||!oid)return;try{const d=await window.PDB.get(oid);if(M.oid!==oid)return;M.rub=armarRubros(d);M.rubOid=oid}catch(e){M.rub=M.rub||[]}
  const el=document.getElementById('m-rubpick');if(el)el.outerHTML=vRubros();const dl=document.getElementById('m-refs');if(dl&&M.form)dl.innerHTML=[...new Set([...(M.rub||[]).flatMap(r=>[r.t,...r.its]),...M.lista.map(p=>(p.ref||'').trim())].filter(Boolean))].map(r=>`<option value="${esc(r)}">`).join('')}
function vRubros(){const R=M.rub||[];
  if(!R.length)return `<div id="m-rubpick" class="m-rubpick vacio"><span class="sub">${M.rubOid===M.oid?'Cuando cargues el presupuesto de la obra, acá vas a poder elegir sus rubros.':'Buscando rubros del presupuesto…'}</span></div>`;
  return `<details id="m-rubpick" class="m-rubpick"><summary>Elegir del presupuesto <span class="sub">· ${R.length} rubros</span></summary>
    <input type="search" id="m-rubq" placeholder="Buscar: zapatas, columnas, mampostería…" aria-label="Buscar rubro o ítem">
    <div class="m-rubs">${R.map(r=>`<details class="m-rub" data-txt="${esc((r.t+' '+r.its.join(' ')).toLowerCase())}"><summary><span>${esc(r.t)}</span>${r.its.length?`<small>${r.its.length}</small>`:''}</summary>
      <div class="m-rits"><button type="button" class="m-rb fuerte" data-mref="${esc(r.t)}">Usar “${esc(r.t)}”</button>${r.its.map(x=>`<button type="button" class="m-rb" data-mref="${esc(x)}" data-txt="${esc(x.toLowerCase())}">${esc(x)}</button>`).join('')}</div></details>`).join('')}</div></details>`}
function vForm(){
  const f=M.form;const hist=sugerencias();
  return `
  <div class="bar between"><button class="btn" data-mact="cancelar">← Cancelar</button><h2 style="flex:1">${f.id&&M.lista.some(x=>x.id===f.id)?'Editar pedido N° '+esc(f.numero):'Nuevo pedido'}</h2></div>
  <form class="panel" id="m-form" autocomplete="off">
    <div class="form">
      <label>N° de pedido<input type="text" inputmode="numeric" name="numero" value="${esc(f.numero)}" required></label>
      <label>Fecha<input type="date" name="fecha" value="${esc(f.fecha)}" required></label>
      <div class="wide m-refw"><label>Referencia (rubro / destino)<input type="text" name="ref" id="m-ref" value="${esc(f.ref)}" placeholder="Ej.: Hormigón armado, Zapatas, Vallado de obra" list="m-refs"></label>${vRubros()}</div>
      <label>Proveedor elegido por el cliente<input type="text" name="proveedor" value="${esc(f.proveedor||'')}" list="m-provs"></label>
      <label class="wide">Nota (opcional)<input type="text" name="nota" value="${esc(f.nota||'')}"></label>
    </div>
    <datalist id="m-refs">${[...new Set([...(M.rub||[]).flatMap(r=>[r.t,...r.its]),...M.lista.map(p=>(p.ref||'').trim())].filter(Boolean))].map(r=>`<option value="${esc(r)}">`).join('')}</datalist>
    <datalist id="m-provs">${[...new Set([...(PV.lista||[]).map(x=>x.nombre),...M.lista.map(p=>(p.proveedor||'').trim())].filter(Boolean))].map(r=>`<option value="${esc(r)}">`).join('')}</datalist>
    <datalist id="m-mats">${hist.map(h=>`<option value="${esc(h.desc)}">`).join('')}</datalist>
    <datalist id="m-uds">${[...new Set(['Unidad','Kg','m3','m2','ml','Metros','Bolsa','Paquete','Caja','Rollo','Litros',...hist.map(h=>h.ud)].filter(Boolean))].map(u=>`<option value="${esc(u)}">`).join('')}</datalist>
    <div class="m-items">
      <div class="m-it m-head"><span>Ítem</span><span>Descripción del bien</span><span>Ud. medida</span><span>Cantidad</span><span>P. unitario Gs</span><span></span></div>
      ${f.items.map((i,k)=>`<div class="m-it" data-k="${k}">
        <span class="num m-k">${k+1}</span>
        <input type="text" data-mf="desc" data-k="${k}" value="${esc(i.desc)}" list="m-mats" placeholder="Material" aria-label="Descripción ítem ${k+1}">
        <input type="text" data-mf="ud" data-k="${k}" value="${esc(i.ud)}" list="m-uds" placeholder="Unidad" aria-label="Unidad ítem ${k+1}">
        <input type="text" inputmode="decimal" data-mf="cant" data-k="${k}" value="${i.cant!=null?String(i.cant).replace('.',','):''}" placeholder="0" aria-label="Cantidad ítem ${k+1}">
        <input type="text" inputmode="numeric" data-mf="precio" data-k="${k}" value="${i.precio?gs(i.precio):''}" placeholder="opcional" aria-label="Precio ítem ${k+1}">
        <button type="button" class="btn sm ghost" data-mact="quitar" data-k="${k}" aria-label="Quitar ítem ${k+1}">×</button>
      </div>`).join('')}
    </div>
    <div class="pv-cli" style="border-top:1px solid var(--line);border-bottom:0"><b>Proveedores sugeridos al cliente <span class="sub" style="font-weight:400">(opcional · salen abajo del pedido)</span></b>${picker('form',f.sugeridos)}</div>
    <div class="bar between" style="padding:12px 14px;border-top:1px solid var(--line)">
      <button type="button" class="btn" data-mact="agregar">+ Agregar material</button>
      <span class="sub">Total: <b class="num" id="m-total">Gs ${gs(total(f))}</b></span>
      <div class="bar"><button class="btn" name="bajar" value="pdf">Guardar y bajar PDF</button><button class="btn" name="bajar" value="xls">Guardar y bajar Excel</button><button class="btn m-wab" name="bajar" value="wa">Guardar y enviar por WhatsApp</button><button class="btn primary" name="bajar" value="">Guardar pedido</button></div>
    </div>
  </form>`;
}
function sugerencias(){const m=new Map();ordenados().forEach(p=>p.items.forEach(i=>{const k=(i.desc||'').trim().toLowerCase();if(k&&!m.has(k))m.set(k,{desc:i.desc.trim(),ud:(i.ud||'').trim(),precio:i.precio||0})}));return[...m.values()].sort((a,b)=>a.desc.localeCompare(b.desc))}

function render(){
  const root=document.getElementById('ped-root');if(!root)return;
  if(M.vista!=='ver'){M.provAbierto=null;document.body.classList.remove('rs-modal')}
  const o=OB();const oid=o?o.id:null;
  if(!oid){root.innerHTML='<div class="panel" style="padding:16px">Creá una obra en Personal en obra → Ajustes para cargar sus pedidos.</div>';return}
  if(oid!==M.oid){root.innerHTML='<p class="sub">Cargando pedidos…</p>';cargar(oid);return}
  if(window.PED_IR){const id=window.PED_IR;window.PED_IR=null;if(M.lista.some(x=>x.id===id)){M.sel=id;M.vista='ver';M.tab='pedidos';M.confirm=false;M.abierto={}}}
  if(window.PED_NUEVO){const b=window.PED_NUEVO;window.PED_NUEVO=null;M.form=nuevoForm(b);M.form.id=b.id;M.vista='editar';M.tab='pedidos';setTimeout(cargarRubros)}
  const foco=document.activeElement;const fid=foco&&foco.id,fmf=foco&&foco.dataset&&foco.dataset.mf,fk=foco&&foco.dataset&&foco.dataset.k;
  const enForm=M.vista==='editar';
  const sub=enForm?'':`<div class="subnav-p no-print">${[['pedidos','Pedidos'],['faltantes','Faltantes'],['computo','Estimado vs pedido'],['proveedores','Proveedores']].map(([k,t])=>`<button class="chip-p" data-mtab="${k}" aria-pressed="${M.tab===k&&M.vista!=='ver'||(k==='pedidos'&&M.vista==='ver')}">${t}</button>`).join('')}</div>`;
  root.innerHTML=sub+(enForm?vForm():M.vista==='ver'?vVer():M.tab==='faltantes'?vFaltantes():M.tab==='proveedores'?vProveedores():M.tab==='computo'?'<div id="cmp-root"></div>':vLista());
  if(M.tab==='computo'&&!enForm&&M.vista!=='ver'&&window.COMPUTO)window.COMPUTO.mount();
  if(fid){const el=document.getElementById(fid);if(el&&root.contains(el)){el.focus();if(el.setSelectionRange&&el.type==='text')el.setSelectionRange(el.value.length,el.value.length)}}
  else if(fmf){const el=root.querySelector(`[data-mf="${fmf}"][data-k="${fk}"]`);if(el)el.focus()}
}
function infoPed(p){const t=total(p);return{titulo:`Pedido N° ${p.numero}${p.ref?' · '+p.ref:''}`,detalle:`${p.items.length} material${p.items.length===1?'':'es'}${p.fecha?' · '+p.fecha.split('-').reverse().join('/'):''}`,monto:t}}
function apbPed(p){const i=infoPed(p);window.APROB.pedir(M.oid,'pedido',p.id,i.titulo,i.detalle,i.monto)}
window.MATERIALES={mount:render};
window.MATERIALES_PEDIDOS=()=>M.lista;

/* ---------- PDF ---------- */
function encabezado(p){const o=OB()||{};return[['N°:',String(p.numero)],['Fecha:',fch(p.fecha)],['Obra:',o.nombre],['Ubicación:',o.ubicacion],['Ref.:',p.ref],['Proveedor:',p.proveedor]]}
/* ---------- enviar por WhatsApp sin descargar: compartir el PDF o mandar el pedido como texto ---------- */
const WA={p:null};
const puedeCompartir=()=>{try{return !!(navigator.canShare&&navigator.canShare({files:[new File(['x'],'x.pdf',{type:'application/pdf'})]}))}catch(e){return false}};
function textoSolicitud(p){const o=OB()||{};const emp=window.MEMB?window.MEMB().nombre:'';const conP=p.items.some(i=>Number(i.precio)>0);const tot=p.items.reduce((s,i)=>s+(Number(i.precio)||0)*(Number(i.cant)||0),0);
  return `*Pedido de materiales N° ${p.numero}*\nObra: ${o.nombre||''}${o.ubicacion?' – '+o.ubicacion:''}${p.ref?'\nReferencia: '+p.ref:''}\nFecha: ${fch(p.fecha)}\n\n`+
    p.items.map((i,k)=>`${k+1}. ${i.desc} – ${fq(i.cant)} ${i.ud||''}${conP&&i.precio?` (Gs ${gs(i.precio*i.cant)})`:''}`).join('\n')+(conP&&tot?`\n\n*Total: Gs ${gs(tot)}*`:'')+(p.nota?`\n\nNota: ${p.nota}`:'')+(emp?`\n\n${emp}`:'')}
function waNumeroDe(p){const v=(PV.lista||[]).find(x=>x.nombre&&x.nombre===p.proveedor);return v?(v.whatsapp||v.telefono||''):''}
function abrirWA(p){WA.p=p;WA.modo=null;pintarWA();if(PV.lista==null&&window.PVB)cargarPV()}
function waHref(){const n=telWA((document.getElementById('wa-num')||{}).value||'');const t=(document.getElementById('wa-txt')||{}).value||'';return `https://wa.me/${n}?text=${encodeURIComponent(t)}`}
function pintarWA(){let el=document.getElementById('wa-modal');if(!WA.p){if(el)el.remove();document.body.classList.remove('rs-modal');return}
  if(!el){el=document.createElement('div');el.id='wa-modal';document.body.appendChild(el)}
  const p=WA.p;const sh=puedeCompartir();const txt=textoSolicitud(p);const num=waNumeroDe(p);
  el.innerHTML=`<div class="rs-ov" data-wa="cerrar"></div><div class="rs-win" role="dialog" aria-modal="true" aria-label="Enviar por WhatsApp">
    <div class="rs-wh"><b>Enviar pedido N° ${esc(p.numero)} por WhatsApp</b><button class="rs-x" data-wa="cerrar" aria-label="Cerrar">✕</button></div>
    <div class="rs-wc wa-c">
      <button type="button" class="wa-op ${sh?'':'off'}" data-wa="pdf" ${sh?'':'aria-disabled="true"'}><span class="wa-ic">PDF</span><span><b>Compartir el PDF</b><small>${sh?'Se abre el menú de compartir: elegí WhatsApp y el contacto. El PDF va adjunto y no se guarda en tu equipo.':'Este navegador no permite adjuntar archivos al compartir. Desde el celular sí funciona; en la computadora probá con Chrome o Edge actualizados.'}</small></span></button>
      <div class="wa-op wa-txt"><span class="wa-ic">Aa</span><div><b>Enviar como mensaje</b><small>Se abre WhatsApp con el pedido escrito. Funciona en cualquier equipo.</small>
        <label>Número (opcional · si lo dejás vacío elegís el contacto en WhatsApp)<input type="text" id="wa-num" inputmode="tel" value="${esc(num)}" placeholder="Ej.: 0985 123 456"></label>
        <label>Mensaje<textarea id="wa-txt" rows="8">${esc(txt)}</textarea></label>
        <a class="btn primary wa-go" id="wa-go" href="https://wa.me/${telWA(num)}?text=${encodeURIComponent(txt)}" target="_blank" rel="noopener" data-wa="ir">Abrir WhatsApp</a></div></div>
    </div></div>`;document.body.classList.add('rs-modal');const x=el.querySelector('.rs-x');if(x)x.focus()}
async function compartirPDF(p){if(!window.PDFK||!window.PDFK.ok())return;let f=null;try{f=window.PDFK.archivo(()=>pdfPedido(p))}catch(e){f=null}
  if(!f)return toast('No se pudo armar el PDF');
  try{await navigator.share({files:[f],title:'Pedido N° '+p.numero,text:`Pedido de materiales N° ${p.numero}${p.ref?' · '+p.ref:''}`});WA.p=null;pintarWA();toast('Pedido compartido')}
  catch(e){if(e&&e.name==='AbortError')return;toast('No se pudo compartir el archivo: usá "Enviar como mensaje"')}}
document.addEventListener('click',e=>{const m=e.target.closest('#wa-modal');if(!m)return;const t=e.target.closest('[data-wa]');if(!t)return;const a=t.dataset.wa;
  if(a==='cerrar'){if(t.classList.contains('rs-ov')&&e.target!==t)return;WA.p=null;return pintarWA()}
  if(a==='pdf'){if(t.classList.contains('off'))return toast('Usá "Enviar como mensaje" en este equipo');return compartirPDF(WA.p)}
  if(a==='ir'){t.href=waHref();setTimeout(()=>{WA.p=null;pintarWA()},300)}});
document.addEventListener('input',e=>{if(e.target.id==='wa-num'||e.target.id==='wa-txt'){const g=document.getElementById('wa-go');if(g)g.href=waHref()}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&WA.p){WA.p=null;pintarWA()}});
function pdfPedido(p){
  if(!PDFK.ok())return;const doc=PDFK.nuevo('portrait');doc.__etq=OB();
  let y=PDFK.titulo(doc,'PEDIDO DE MATERIALES',encabezado(p));
  const conP=p.items.some(i=>Number(i.precio)>0);
  const head=['Ítem','Descripción del bien','Ud. medida','Cantidad','Cantidad en letras'].concat(conP?['P. unitario','P. total']:[]);
  const body=p.items.map((i,k)=>[k+1,i.desc,i.ud||'',fq(i.cant),cantLetras(i.cant)].concat(conP?[i.precio?gs(i.precio):'',i.precio&&i.cant?gs(i.precio*i.cant):'']:[]));
  const cs=conP?{0:{halign:'center',cellWidth:10},2:{cellWidth:20},3:{halign:'right',cellWidth:18},4:{cellWidth:38},5:{halign:'right',cellWidth:22},6:{halign:'right',cellWidth:24}}:{0:{halign:'center',cellWidth:12},2:{cellWidth:24},3:{halign:'right',cellWidth:22},4:{cellWidth:55}};
  y=PDFK.tabla(doc,{startY:y,head:[head],body:body.length?body:[[{content:'Sin materiales.',colSpan:head.length}]],foot:conP?[[{content:'TOTAL Gs',colSpan:6,styles:{halign:'right'}},{content:gs(total(p)),styles:{halign:'right'}}]]:undefined,columnStyles:cs});
  if(p.nota){doc.setFont('times','italic');doc.setFontSize(9.5);doc.text('Nota: '+p.nota,PDFK.ML,y+6,{maxWidth:180});y+=6}
  if((p.sugeridos||[]).length){if(y>260){doc.addPage();y=PDFK.TOP}
    doc.setFont('times','bold');doc.setFontSize(6.5);doc.setTextColor(110);doc.text('Proveedores sugeridos',PDFK.ML,y+6);const wT=doc.getTextWidth('Proveedores sugeridos ');
    doc.setFont('times','italic');doc.text('(sugerencia de la Dirección de Obra; el proveedor lo elige el cliente)',PDFK.ML+wT+0.5,y+6);doc.setTextColor(0);
    y=PDFK.tabla(doc,{startY:y+7,theme:'plain',tableWidth:140,head:[['N°','Proveedor','Contacto','Teléfono','Observación']],
      body:p.sugeridos.map((x,k)=>[k+1,x.nombre+(p.proveedor&&p.proveedor===x.nombre?' (elegido)':''),x.contacto||'',x.telefono||'',[x.obs,x.email].filter(Boolean).join(' · ')]),
      styles:{fontSize:6,cellPadding:0.4,textColor:110,lineWidth:0},headStyles:{fillColor:false,textColor:110,fontStyle:'bold',fontSize:6},
      columnStyles:{0:{cellWidth:6},1:{cellWidth:38},2:{cellWidth:30},3:{cellWidth:22}}});
    doc.setFont('times','normal');doc.setFontSize(6.5);doc.setTextColor(110);doc.text('Proveedor elegido por el cliente: '+(p.proveedor||'_______________________'),PDFK.ML,y+4);doc.setTextColor(0);y+=4}
  PDFK.firmas(doc,y+2,(p.sugeridos||[]).length?['Solicitado por\nDirección de Obra','Conformidad del cliente']:['Solicitado por\nDirección de Obra','Autorizado por']);
  PDFK.cerrar(doc,`Pedido_${p.numero}_${(p.ref||'').trim()}_${p.fecha}`);
}
function pdfRecepcion(p){
  if(!PDFK.ok())return;const doc=PDFK.nuevo('portrait');doc.__etq=OB();
  let y=PDFK.titulo(doc,'CONTROL DE RECEPCIÓN DE MATERIALES',encabezado(p).concat([['Estado:',EST[estPed(p)][0]+` (${llegados(p)} de ${p.items.length} ítems completos)`]]));
  const body=p.items.map((i,k)=>{const r=i.rec||{};const e=estItem(i);const rc=e==='pend'?0:(r.cant!=null?Number(r.cant):Number(i.cant)||0);const fl=i.cant?Math.max(0,Number(i.cant)-rc):0;
    return[k+1,i.desc,i.ud||'',fq(i.cant),e==='pend'?'—':(r.cant!=null||i.cant?fq(rc):'✓'),e==='ok'?'—':fq(fl),r.fecha?fch(r.fecha):'',(EST[e][0])+(r.obs?' · '+r.obs:'')]});
  y=PDFK.tabla(doc,{startY:y,head:[['Ítem','Descripción','Ud.','Pedido','Llegó','Falta','Fecha','Estado / observación']],body,
    columnStyles:{0:{halign:'center',cellWidth:9},2:{cellWidth:16},3:{halign:'right',cellWidth:15},4:{halign:'right',cellWidth:15},5:{halign:'right',cellWidth:14},6:{cellWidth:19},7:{cellWidth:38}},
    didParseCell:d=>{if(d.section==='body'&&d.column.index===7){const e=estItem(p.items[d.row.index]);if(e!=='ok')d.cell.styles.fontStyle='bold'}}});
  PDFK.firmas(doc,y+2,['Recibido en obra por','Dirección de Obra']);
  PDFK.cerrar(doc,`Recepcion_pedido_${p.numero}_${p.fecha}`);
}
function pdfFaltantes(){
  if(!PDFK.ok())return;const o=OB()||{};const doc=PDFK.nuevo('portrait');doc.__etq=OB();
  const L=ordenados().filter(p=>p.items.some(i=>estItem(i)!=='ok'));
  let y=PDFK.titulo(doc,'MATERIALES PEDIDOS SIN LLEGAR A OBRA',[['Obra:',o.nombre],['Ubicación:',o.ubicacion],['Al:',fch(hoyM())]]);
  const body=[];L.forEach(p=>{body.push([{content:`Pedido N° ${p.numero} · ${fch(p.fecha)} · ${p.ref||''}${p.proveedor?' · '+p.proveedor:''}`,colSpan:6,styles:{fontStyle:'bold',fillColor:[245,245,245]}}]);
    p.items.filter(i=>estItem(i)!=='ok').forEach(i=>{const r=i.rec||{};const rc=estItem(i)==='parcial'?Number(r.cant):0;body.push([i.desc,i.ud||'',fq(i.cant),rc?fq(rc):'—',i.cant?fq(i.cant-rc):'—',r.obs||''])})});
  y=PDFK.tabla(doc,{startY:y,head:[['Material','Ud.','Pedido','Llegó','Falta','Observación']],body,columnStyles:{1:{cellWidth:18},2:{halign:'right',cellWidth:17},3:{halign:'right',cellWidth:16},4:{halign:'right',cellWidth:16},5:{cellWidth:40}}});
  PDFK.cerrar(doc,`Materiales_sin_llegar_${o.nombre||''}_${hoyM()}`);
}

function xlsPedido(p){
  if(!window.XLSX)return toast('No se pudo cargar el generador de Excel');const o=OB()||{};
  const emp=window.MEMB?window.MEMB().nombre:'Avaroga Arquitectura S.A';
  const A=[[emp],[],['PEDIDO DE MATERIALES','','','','','N°',Number(p.numero)],['','','','','','Fecha',fch(p.fecha)],[],
    ['OBRA: '+(o.nombre||'')+(o.ubicacion?' - '+o.ubicacion:'')],[],['REF:',p.ref||''].concat(p.proveedor?['','','','Proveedor',p.proveedor]:[]),[],
    ['Ítem','Descripción del Bien','Ud. Medida','Cantidad','Cantidad en Letras','P. Unitario','P. Total']];
  p.items.forEach((i,k)=>A.push([k+1,i.desc,i.ud||'',i.cant==null?'':Number(i.cant),cantLetras(i.cant),Number(i.precio)||0,(Number(i.precio)||0)*(Number(i.cant)||0)]));
  A.push(['','TOTAL','','','','',total(p)]);
  if(p.nota)A.push([],['Nota: '+p.nota]);
  if((p.sugeridos||[]).length){A.push([],['PROVEEDORES SUGERIDOS (el proveedor lo elige el cliente)'],['N°','Proveedor','Contacto','Teléfono','Observación']);
    p.sugeridos.forEach((x,k)=>A.push([k+1,x.nombre+(p.proveedor&&p.proveedor===x.nombre?' (elegido)':''),x.contacto||'',x.telefono||'',[x.obs,x.email].filter(Boolean).join(' · ')]));
    A.push([],['','Proveedor elegido por el cliente: '+(p.proveedor||'')])}
  A.push([],[],['','Solicitado por: Dirección de Obra','','',(p.sugeridos||[]).length?'Conformidad del cliente':'Autorizado por']);
  const ws=XLSX.utils.aoa_to_sheet(A);ws['!cols']=[{wch:6},{wch:48},{wch:12},{wch:10},{wch:28},{wch:13},{wch:14}];
  const r0=10;for(let r=r0;r<r0+p.items.length+1;r++)['F','G'].forEach(c=>{const x=ws[c+(r+1)];if(x&&typeof x.v==='number')x.z='#,##0'});
  const wb=XLSX.utils.book_new();XLSX.utils.book_append_sheet(wb,ws,'Pedido '+p.numero);
  window.BAJAR_XLSX(wb,`Pedido_${p.numero}_${(p.ref||'').trim().replace(/[^\wáéíóúñÁÉÍÓÚÑ]+/g,'_')}_${p.fecha}.xlsx`);
}

/* ---------- eventos ---------- */
const dentro=e=>{const r=document.getElementById('ped-root');return r&&r.contains(e.target)};
const nuevoForm=base=>({id:nid(),obra_id:M.oid,numero:String(proximo()),fecha:hoyM(),ref:base?base.ref:'',proveedor:base?base.proveedor||'':'',nota:'',
  sugeridos:base&&base.sugeridos?JSON.parse(JSON.stringify(base.sugeridos)).map(x=>({...x,obs:''})):[],items:base?base.items.map(i=>({id:nid(),desc:i.desc,ud:i.ud,cant:i.cant,precio:i.precio||0})):[1,2,3].map(()=>({id:nid(),desc:'',ud:'',cant:null,precio:0}))});
function marcar(p,i,ok){if(ok){i.rec={cant:i.cant!=null?Number(i.cant):null,fecha:(i.rec&&i.rec.fecha)||hoyM(),obs:(i.rec&&i.rec.obs)||''}}else{if(i.rec&&i.rec.obs)i.rec={cant:0,fecha:'',obs:i.rec.obs};else delete i.rec}}
document.addEventListener('input',e=>{if(e.target.id!=='m-rubq')return;const q=e.target.value.trim().toLowerCase();
  document.querySelectorAll('#m-rubpick .m-rub').forEach(d=>{const hay=!q||d.dataset.txt.includes(q);d.hidden=!hay;d.open=!!q&&hay;d.querySelectorAll('.m-rb[data-txt]').forEach(b=>b.hidden=!!q&&!b.dataset.txt.includes(q)&&!d.querySelector('summary span').textContent.toLowerCase().includes(q))})});
document.addEventListener('click',async e=>{
  if(!dentro(e))return;
  const rb=e.target.closest('[data-mref]');if(rb){const i=document.getElementById('m-ref');if(i){i.value=rb.dataset.mref;i.dispatchEvent(new Event('input',{bubbles:true}))}const d=document.getElementById('m-rubpick');if(d)d.open=false;if(i)i.focus();toast('Referencia: '+rb.dataset.mref);return}
  const tb=e.target.closest('[data-mtab]');if(tb){if(tb.dataset.mtab==='computo'&&window.COMPUTO)window.COMPUTO.reset();M.tab=tb.dataset.mtab;M.vista='lista';M.confirm=false;render();return}
  const t=e.target.closest('[data-mact]');if(!t)return;const a=t.dataset.mact;const p=M.lista.find(x=>x.id===(t.dataset.id||M.sel));
  if(a==='pv-nuevo'){PV.edit={nombre:t.dataset.n||'',rubros:t.dataset.r&&t.dataset.r!=='Otros'?[t.dataset.r]:[]};if(M.vista==='ver'){M.vista='lista';M.tab='proveedores'}else M.tab='proveedores';render();window.scrollTo(0,0);return}
  if(a==='pv-editar'){PV.edit={...(PV.lista.find(x=>x.id===t.dataset.pv)||{})};render();window.scrollTo(0,0);return}
  if(a==='pv-cancelar'){PV.edit=null;return render()}
  if(a==='pv-rubro'){PV.rubro=t.dataset.r;return render()}
  if(a==='pv-conf'){PV.confirm=t.dataset.pv;return render()}
  if(a==='pv-borrar'){try{await window.PVB.del(t.dataset.pv);PV.lista=PV.lista.filter(x=>x.id!==t.dataset.pv);PV.confirm=null;render();toast('Proveedor borrado')}catch(err){toast('No se pudo borrar')}return}
  if(a==='sugerir'&&p){const pv=PV.lista.find(x=>x.id===t.dataset.pv);if(!pv)return;p.sugeridos=p.sugeridos||[];if(!esSug(p,pv.id))p.sugeridos.push(snap(pv));render();await guardar(p);return toast('Va en el pedido como sugerencia al cliente')}
  if(a==='sug-quitarpv'&&p){p.sugeridos=(p.sugeridos||[]).filter(x=>x.id!==t.dataset.pv);render();return guardar(p)}
  if(a==='sug-quitar'&&p){p.sugeridos.splice(+t.dataset.k,1);render();return guardar(p)}
  if(a==='sug-up'&&p){const k=+t.dataset.k;const L=p.sugeridos;[L[k-1],L[k]]=[L[k],L[k-1]];render();return guardar(p)}
  if(a==='sug-otro'){M.sugOtro=!M.sugOtro;return render()}
  if(a==='sug-lista'){M.elegir=!M.elegir;M.pq='';return render()}
  if(a==='elegido'&&p){const x=p.sugeridos[+t.dataset.k];p.proveedor=p.proveedor===x.nombre?'':x.nombre;render();await guardar(p);return toast(p.proveedor?'Proveedor elegido por el cliente: '+x.nombre:'Elección quitada')}
  if(a==='asignar'&&p){const pv=PV.lista.find(x=>x.id===t.dataset.pv);if(!pv)return;p.proveedor=pv.nombre;render();await guardar(p);return toast('Proveedor asignado al pedido')}
  if(a==='nuevo'){M.form=nuevoForm(null);M.vista='editar';render();cargarRubros();window.scrollTo(0,0);return}
  if(a==='filtro'){M.filtro=t.dataset.f;return render()}
  if(a==='provver'){M.provAbierto=M.sel;return render()}
  if(a==='provcerrar'){M.provAbierto=null;document.body.classList.remove('rs-modal');return render()}
  if(a==='ver'){M.provAbierto=null;M.sel=t.dataset.id;M.vista='ver';M.confirm=false;M.abierto={};render();window.scrollTo(0,0);return}
  if(a==='volver'){M.provAbierto=null;M.vista='lista';M.tab='pedidos';M.confirm=false;return render()}
  if(a==='abrir'){M.abierto[t.dataset.iid]=!M.abierto[t.dataset.iid];return render()}
  if(a==='editar'&&p){M.form=JSON.parse(JSON.stringify(p));M.form.numero=String(p.numero);M.vista='editar';render();return cargarRubros()}
  if(a==='duplicar'&&p){M.form=nuevoForm(p);M.vista='editar';render();cargarRubros();window.scrollTo(0,0);return toast('Copia lista: revisá cantidades y guardá')}
  if(a==='borr'&&p){p.borrador=!p.borrador;render();await guardar(p);return toast(p.borrador?'Pedido en borrador: el cliente no lo ve':'Pedido visible para el cliente')}
  if(a==='conf'){M.confirm=true;return render()}
  if(a==='borrar'&&p){try{await window.MDB.del(p.id);if(window.APROB)window.APROB.quitar(M.oid,'pedido',p.id);M.lista=M.lista.filter(x=>x.id!==p.id);M.vista='lista';M.confirm=false;render();toast('Pedido borrado')}catch(err){toast('No se pudo borrar')}return}
  if(a==='todo'&&p){p.items.forEach(i=>{if(estItem(i)!=='ok')marcar(p,i,true)});render();await guardar(p);return toast('Todo marcado como llegado')}
  if(a==='nada'&&p){p.items.forEach(i=>marcar(p,i,false));render();return guardar(p)}
  if(a==='pdf-ped'&&p)return pdfPedido(p);
  if(a==='wa-ped'&&p)return abrirWA(p);
  if(a==='pdf-rec'&&p)return pdfRecepcion(p);
  if(a==='xls-ped'&&p)return xlsPedido(p);
  if(a==='pdf-falt')return pdfFaltantes();
  if(a==='cancelar'){M.form=null;M.vista=M.sel&&M.lista.some(x=>x.id===M.sel)?'ver':'lista';return render()}
  if(a==='agregar'){M.form.items.push({id:nid(),desc:'',ud:'',cant:null,precio:0});render();const ins=document.querySelectorAll('[data-mf="desc"]');ins[ins.length-1]&&ins[ins.length-1].focus();return}
  if(a==='quitar'){M.form.items.splice(+t.dataset.k,1);return render()}
});
document.addEventListener('change',async e=>{
  if(!dentro(e))return;const t=e.target;
  if(t.id==='pv-copiar'&&t.value){const otra=t.value;let L=[];try{L=await window.PVB.list(otra)}catch(err){}const ya=new Set((PV.lista||[]).map(x=>(x.nombre||'').trim().toLowerCase()));let n=0;
    for(const v of L){if(ya.has((v.nombre||'').trim().toLowerCase()))continue;const c={...v,id:nid(),obra_id:M.oid};try{await window.PVB.save(c);PV.lista.push(c);n++}catch(err){}}
    render();return toast(n?`${n} proveedor${n>1?'es':''} copiado${n>1?'s':''} a esta obra`:'No había proveedores nuevos para copiar')}
  if(t.dataset.mpick){const pv=PV.lista.find(x=>x.id===t.dataset.mpick);if(!pv)return;
    const obj=t.dataset.ctx==='form'?M.form:M.lista.find(x=>x.id===M.sel);if(!obj)return;
    if(t.dataset.ctx==='form'){const fm=document.getElementById('m-form');if(fm){['numero','fecha','ref','proveedor','nota'].forEach(k=>{if(fm[k])obj[k]=fm[k].value})}}
    obj.sugeridos=obj.sugeridos||[];if(t.checked){if(!obj.sugeridos.some(x=>x.id===pv.id))obj.sugeridos.push(snap(pv))}else obj.sugeridos=obj.sugeridos.filter(x=>x.id!==pv.id);
    render();if(t.dataset.ctx==='ver')await guardar(obj);return}
  if(t.dataset.mchk){const p=M.lista.find(x=>x.id===t.dataset.mchk);const i=p&&p.items.find(x=>x.id===t.dataset.iid);if(!i)return;
    marcar(p,i,t.checked);render();await guardar(p);if(t.checked&&estPed(p)==='ok')toast(`Pedido N° ${p.numero} completo`);return}
  if(t.dataset.mrec){const p=M.lista.find(x=>x.id===t.dataset.pid);const i=p&&p.items.find(x=>x.id===t.dataset.iid);if(!i)return;
    const r=i.rec||{cant:0,fecha:'',obs:''};const k=t.dataset.mrec;
    if(k==='cant'){const v=num(t.value);r.cant=v==null?0:v;if(r.cant>0&&!r.fecha)r.fecha=hoyM()}else r[k]=t.value.trim();
    if(!r.cant&&!r.obs&&!r.fecha)delete i.rec;else i.rec=r;render();await guardar(p);return}
  if(t.dataset.mf==='desc'&&M.form){const k=+t.dataset.k;const it=M.form.items[k];const h=sugerencias().find(x=>x.desc.toLowerCase()===t.value.trim().toLowerCase());
    if(h){let cambio=false;if(!it.ud&&h.ud){it.ud=h.ud;cambio=true}if(!it.precio&&h.precio){it.precio=h.precio;cambio=true}if(cambio)render()}}
});
document.addEventListener('input',e=>{
  if(!dentro(e))return;const t=e.target;
  if(t.id==='m-buscar'){M.q=t.value;render();return}
  if(t.id==='pv-q'){PV.q=t.value;render();return}
  if(t.id==='pick-q'){M.pq=t.value;if(M.form){const fm=document.getElementById('m-form');if(fm)['numero','fecha','ref','proveedor','nota'].forEach(k=>{if(fm[k])M.form[k]=fm[k].value})}render();return}
  if(t.dataset.sobs!=null){const p=M.lista.find(x=>x.id===M.sel);if(!p)return;p.sugeridos[+t.dataset.sobs].obs=t.value;clearTimeout(M.ks);M.ks=setTimeout(()=>guardar(p),600);return}
  if(t.dataset.mf&&M.form){const it=M.form.items[+t.dataset.k];const k=t.dataset.mf;
    if(k==='cant')it.cant=num(t.value);else if(k==='precio')it.precio=num(t.value)||0;else it[k]=t.value;
    const el=document.getElementById('m-total');if(el)el.textContent='Gs '+gs(total(M.form));return}
});
document.addEventListener('submit',async e=>{
  if(!dentro(e))return;e.preventDefault();e.stopImmediatePropagation();const f=e.target;
  if(f.id==='pv-f'){const fd=new FormData(f);const v={...PV.edit,nombre:(fd.get('nombre')||'').trim(),contacto:(fd.get('contacto')||'').trim(),telefono:(fd.get('telefono')||'').trim(),whatsapp:(fd.get('whatsapp')||'').trim(),
      email:(fd.get('email')||'').trim(),direccion:(fd.get('direccion')||'').trim(),notas:(fd.get('notas')||'').trim(),rubros:fd.getAll('rubros'),favorito:!!fd.get('favorito')};
    if(!v.nombre)return toast('Poné el nombre del proveedor');if(!v.id)v.id=nid();v.obra_id=M.oid;
    try{await window.PVB.save(v)}catch(err){return toast('No se pudo guardar. ¿Ejecutaste el SQL 09 en Supabase?')}
    const i=PV.lista.findIndex(x=>x.id===v.id);if(i>=0)PV.lista[i]=v;else PV.lista.push(v);PV.edit=null;render();return toast('Proveedor guardado')}
  if(f.id==='sug-f'){const p=M.lista.find(x=>x.id===M.sel);if(!p)return;const fd=Object.fromEntries(new FormData(f));p.sugeridos=p.sugeridos||[];
    p.sugeridos.push({id:'x'+nid(),nombre:fd.nombre.trim(),contacto:fd.contacto.trim(),telefono:fd.telefono.trim(),email:'',obs:fd.obs.trim()});M.sugOtro=false;render();await guardar(p);return toast('Proveedor agregado a las sugerencias')}
  if(f.id!=='m-form')return;
  const quiere=e.submitter&&e.submitter.value||'';const F=M.form;F.numero=f.numero.value.trim();F.fecha=f.fecha.value;F.ref=f.ref.value.trim();F.proveedor=f.proveedor.value.trim();F.nota=f.nota.value.trim();
  F.items=F.items.filter(i=>(i.desc||'').trim()).map(i=>({...i,desc:i.desc.trim(),ud:(i.ud||'').trim()}));
  if(!F.items.length)return toast('Cargá al menos un material');
  if(F.items.some(i=>i.cant==null||i.cant<=0))return toast('Falta la cantidad de algún material');
  const n=Number(F.numero);if(!n)return toast('El N° de pedido tiene que ser un número');F.numero=n;
  if(M.lista.some(x=>x.id!==F.id&&Number(x.numero)===n))return toast(`Ya existe un pedido N° ${n}`);
  F.obra_id=M.oid;const i=M.lista.findIndex(x=>x.id===F.id);
  try{await window.MDB.save(F)}catch(err){return toast('No se pudo guardar en la base. Revisá la conexión.')}
  if(i>=0)M.lista[i]=F;else M.lista.push(F);M.sel=F.id;M.form=null;M.vista='ver';if(window.APROB&&(i<0||window.APROB.get('pedido',F.id)))apbPed(F);render();window.scrollTo(0,0);toast(i>=0?'Pedido actualizado':'Pedido guardado');
  if(quiere==='pdf')pdfPedido(F);else if(quiere==='xls')xlsPedido(F);else if(quiere==='wa')abrirWA(F);
},true);

document.addEventListener('keydown',e=>{if(e.key==='Escape'&&M.provAbierto&&document.getElementById('ped-root')){M.provAbierto=null;document.body.classList.remove('rs-modal');render()}});
const css=document.createElement('style');css.textContent=`
.pv-res{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:12px 16px;flex-wrap:wrap}
.pv-win .rs-wc>.panel{border:0;box-shadow:none;background:transparent}
#ped-root{display:flex;flex-direction:column;gap:14px}
#ped-root .btn.sm{padding:5px 10px;font-size:13px}
.m-lista{display:flex;flex-direction:column;gap:8px}
.m-card{display:flex;flex-direction:column;padding:0}
.m-etq{display:inline-block;color:#fff;font-weight:700;font-size:12.5px;padding:2px 10px;border-radius:99px;letter-spacing:.02em}
.m-card:hover{border-color:var(--muted)}
.m-abrir{display:grid;grid-template-columns:auto 1fr auto;gap:12px;align-items:center;padding:12px 14px 6px;text-align:left;width:100%;cursor:pointer;background:none;border:0}
.m-acc{display:flex;gap:6px;align-items:center;padding:0 14px 10px;flex-wrap:wrap}
.pv-pick{display:flex;flex-direction:column;gap:6px;margin-top:4px}
.pv-pick-l{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:6px;max-height:300px;overflow:auto}
.pv-pick-l label{display:flex;gap:8px;align-items:flex-start;padding:8px 10px;border:1px solid var(--line);border-radius:8px;background:var(--panel);cursor:pointer;text-transform:none;letter-spacing:0;font-size:14px;color:var(--ink)}
.pv-pick-l label.on{border-color:var(--ok);background:var(--ok-bg)}
.pv-pick-l input{margin-top:3px;width:18px;height:18px;flex:none}
.pv-pick-l span{display:flex;flex-direction:column;min-width:0}.pv-pick-l small{color:var(--muted);font-size:12px}
.pv-cli{padding:12px 14px;background:color-mix(in srgb,var(--accent) 9%,var(--panel));border-bottom:1px solid var(--line);display:flex;flex-direction:column;gap:6px}
.pv-lista{margin:4px 0 0;padding-left:20px;display:flex;flex-direction:column;gap:8px}
.pv-lista li{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.2fr) auto;gap:8px;align-items:center}
.pv-otro{display:flex;gap:6px;flex-wrap:wrap}.pv-otro input{flex:1 1 140px}
@media (max-width:760px){.pv-lista li{grid-template-columns:1fr}}
.pv-sug{display:grid;grid-template-columns:1fr auto;gap:10px;align-items:center;padding:10px 14px;border-top:1px solid var(--line)}
.pv-sug:first-of-type{border-top:0}
.pv-info{display:flex;flex-direction:column;gap:2px;min-width:0}
.pv-items{font-size:12.5px}
.pv-btns{display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end}
#ped-root a.btn{text-decoration:none;color:inherit;display:inline-block}
.pv-wa{background:#25d366!important;border-color:#25d366!important;color:#fff!important}
.pv-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:10px}
.pv-card{padding:12px 14px;display:flex;flex-direction:column;gap:5px}
.pv-card .pv-btns{justify-content:flex-start;margin-top:4px}
.pv-chips{display:flex;gap:4px;flex-wrap:wrap}.pv-chips span{font-size:11.5px;background:var(--chip);border-radius:99px;padding:2px 8px}
.pv-rub{border:1px solid var(--line);border-radius:8px;display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:4px 12px;padding:8px 12px}
.pv-rub legend{font-size:12px;color:var(--muted);text-transform:uppercase;letter-spacing:.05em;padding:0 4px}
.pv-rub label{flex-direction:row!important;align-items:center;gap:6px;text-transform:none!important;letter-spacing:0!important;font-size:14px!important;color:var(--ink)!important}
@media (max-width:760px){.pv-sug{grid-template-columns:1fr}.pv-btns{justify-content:flex-start}#pv-q{width:100%!important;flex:1 1 100%}}
.m-dest{color:var(--ok)}
.m-desc{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-top:6px;padding-top:10px;border-top:1px solid var(--line)}
.m-n{font-weight:700;font-size:15px;min-width:52px}
.m-info{display:flex;flex-direction:column;gap:3px;min-width:0}
.m-info b{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.m-est{display:flex;flex-direction:column;align-items:flex-end;gap:4px}
.m-prog{display:block;height:5px;background:var(--chip);border-radius:9px;overflow:hidden;max-width:260px;margin-top:2px}
.m-prog i{display:block;height:100%;background:var(--ok)}
.m-badge{font-size:11px;padding:2px 9px;border-radius:99px;text-transform:uppercase;letter-spacing:.05em;font-weight:700;white-space:nowrap}
.m-badge.ok{background:var(--ok-bg);color:var(--ok)}.m-badge.warn{background:var(--warn-bg);color:var(--warn)}.m-badge.bad{background:var(--bad-bg);color:var(--bad)}
.m-meta{display:flex;flex-wrap:wrap;gap:8px 24px}
.m-meta span{display:flex;flex-direction:column;font-size:15px}
.m-meta small{font-size:11px;color:var(--muted);text-transform:uppercase;letter-spacing:.06em}
.m-chks{display:flex;flex-direction:column}
.m-chk{display:grid;grid-template-columns:auto 1fr auto;gap:12px;align-items:center;padding:10px 14px;border-top:1px solid var(--line)}
.m-chks .m-chk:first-child{border-top:0}
.m-chk.ok .m-txt b{color:var(--muted);text-decoration:line-through;text-decoration-thickness:1px}
.m-txt{display:flex;flex-direction:column;gap:2px;min-width:0}
.m-det.ok{color:var(--ok);font-weight:600}.m-det.parcial{color:var(--warn);font-weight:600}.m-det.pend{color:var(--bad)}
.m-box{position:relative;display:block;width:30px;height:30px;cursor:pointer}
.m-box input{position:absolute;inset:0;opacity:0;margin:0;cursor:pointer}
.m-box span{position:absolute;inset:0;pointer-events:none;border:2px solid var(--muted);border-radius:7px;background:var(--panel)}
.m-chk.parcial .m-box span{border-color:var(--warn);background:var(--warn-bg)}
.m-box input:checked+span{background:var(--ok);border-color:var(--ok)}
.m-box input:checked+span::after{content:"";position:absolute;left:9px;top:3px;width:7px;height:15px;border:solid #fff;border-width:0 3px 3px 0;transform:rotate(45deg)}
.m-box input:focus-visible+span{outline:3px solid var(--accent);outline-offset:2px}
.m-rec{grid-column:2/-1;display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px}
.m-rec label{display:flex;flex-direction:column;gap:3px;font-size:12px;color:var(--muted)}
.m-rec .wide{grid-column:1/-1}
.m-items{display:flex;flex-direction:column;gap:6px;padding:0 14px 12px}
.m-it{display:grid;grid-template-columns:28px minmax(0,1fr) 110px 90px 120px 34px;gap:6px;align-items:center}
.m-head{font-size:11px;color:var(--muted);text-transform:uppercase;letter-spacing:.05em}
.m-k{text-align:center;color:var(--muted)}
@media (max-width:760px){
  .m-abrir{grid-template-columns:1fr auto}.m-n{grid-column:1/-1;min-width:0}
  #ped-root .kpis{grid-template-columns:repeat(3,1fr);gap:6px}#ped-root .kpi{padding:8px 10px}#ped-root .kpi small{font-size:10px;letter-spacing:.02em}#ped-root .kpi em{display:none}
  .m-head{display:none}
  .m-it{grid-template-columns:24px 1fr 1fr 34px;padding:8px 0;border-top:1px solid var(--line)}
  .m-it [data-mf="desc"]{grid-column:2/4}
  .m-it [data-mf="ud"]{grid-column:2/3}.m-it [data-mf="cant"]{grid-column:3/4}.m-it [data-mf="precio"]{grid-column:2/4}
  .m-it .m-k{grid-row:1}.m-it [data-mact="quitar"]{grid-row:1;grid-column:4}
  .m-chk{grid-template-columns:auto 1fr}.m-chk>.btn{grid-column:2;justify-self:start;padding:2px 0}
}
#ped-root .form .m-refw,.form .m-refw,.m-refw{display:flex;flex-direction:column;gap:6px;grid-column:1/-1;min-width:0}
.m-rubpick{border:1px solid var(--line);border-radius:10px;padding:6px 10px;background:var(--panel)}.m-rubpick.vacio{border-style:dashed;font-size:13px}
.m-rubpick>summary{cursor:pointer;font-weight:600;font-size:14px;padding:3px 0}
.m-rubpick[open]>summary{margin-bottom:8px}
.m-rubpick input[type=search]{width:100%;padding:7px 10px;border:1px solid var(--line);border-radius:8px;background:var(--panel);color:var(--ink);font:inherit;margin-bottom:8px;box-sizing:border-box}
.m-rubs{display:flex;flex-direction:column;gap:4px;max-height:340px;overflow:auto}
.m-rub{border-radius:8px;background:var(--chip)}.m-rub>summary{cursor:pointer;display:flex;justify-content:space-between;gap:8px;padding:7px 10px;font-weight:600;font-size:14px;list-style:none}
.m-rub>summary::-webkit-details-marker{display:none}.m-rub>summary small{background:var(--panel);border-radius:99px;padding:0 8px;font-size:12px;color:var(--muted)}
.m-rub[open]>summary{border-bottom:1px solid var(--line)}
.m-rits{display:flex;flex-wrap:wrap;gap:6px;padding:8px 10px}
.m-rb{border:1px solid var(--line);background:var(--panel);color:var(--ink);border-radius:99px;padding:5px 11px;font:500 13px inherit;cursor:pointer;text-align:left}
.m-rb:hover{border-color:var(--accent)}.m-rb.fuerte{background:var(--accent);border-color:var(--accent);color:var(--accent-ink);font-weight:700}
.rh{padding:12px 14px;display:flex;flex-direction:column;gap:8px}.rh label{max-width:320px}.rh-l{display:flex;flex-direction:column;gap:4px;font-size:13px;border-top:1px dashed var(--line);padding-top:8px}.rh-l .num{float:right}.rh-d{color:var(--ok)!important;font-weight:600}
.ad-cli{grid-column:1/-1;border:1px solid var(--line);border-radius:10px;padding:10px 12px;margin:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:10px;min-width:0}.ad-cli legend{font-weight:700;padding:0 6px}.ad-cli .wide{grid-column:1/-1}
.ad-chk{display:flex!important;flex-direction:row!important;align-items:center;gap:8px;text-transform:none!important;letter-spacing:0!important}.ad-chk input{width:auto!important}
.md-grp td{background:var(--chip,rgba(127,127,127,.12));font-weight:700;font-size:12.5px;text-transform:uppercase;letter-spacing:.04em;padding:8px 12px!important}
.m-wab{background:#1f8f4e!important;color:#fff!important;border-color:#1f8f4e!important}
.wa-c{gap:12px}
.wa-op{display:flex;gap:12px;align-items:flex-start;text-align:left;border:1px solid var(--line);border-radius:12px;padding:12px;background:var(--panel);color:var(--ink);font:inherit;width:100%}
button.wa-op{cursor:pointer}button.wa-op:hover{border-color:#1f8f4e}.wa-op.off{opacity:.6;cursor:not-allowed}
.wa-op b{display:block;font-size:15px}.wa-op small{display:block;color:var(--muted);font-size:13px;line-height:1.35}
.wa-ic{flex:none;width:38px;height:38px;border-radius:10px;background:#1f8f4e;color:#fff;display:grid;place-items:center;font-weight:800;font-size:12px}
.wa-txt>div{display:flex;flex-direction:column;gap:8px;flex:1;min-width:0}.wa-txt label{display:flex;flex-direction:column;gap:4px;font-size:12.5px;color:var(--muted)}
.wa-txt input,.wa-txt textarea{padding:8px 10px;border:1px solid var(--line);border-radius:8px;background:var(--panel);color:var(--ink);font:inherit;font-size:14px;width:100%;box-sizing:border-box}
.wa-txt textarea{resize:vertical;font-size:13.5px}.wa-go{align-self:flex-start;background:#1f8f4e!important;border-color:#1f8f4e!important;color:#fff!important;text-decoration:none}
`;document.head.appendChild(css);
})();

(function(){
/* ============ Inicio: todas las obras en una pantalla + respaldo ============ */
const TIPOS=['Residencial','Comercial','Interiorismo','Industrial','Institucional','Otro'];
const ESTADOS=[['activo','Activo'],['planificacion','Planificación'],['pausada','Pausada'],['terminada','Terminada']];
const I={q:'',edit:null,stats:{},cargando:false,filtro:'todas',ocupado:false,cli:false,usr:null,uedit:null};
const MODC=[['contratistas','Contratistas','certificados y pagos a contratistas'],['presupuesto','Presupuesto y avance','presupuesto y certificados de avance al cliente'],['planos','Planos','ver y descargar planos'],['materiales','Pedidos de materiales','pedidos y llegada a obra'],['personal','Personal en obra','asistencia, planilla, liquidación y OT · solo colaboradores'],['planificacion','Planificación','restricciones, look ahead, plan semanal y PPC · solo colaboradores'],['tareas','Tareas','pendientes de la obra · solo colaboradores']];
const MOD_CLI=['contratistas','presupuesto','planos','materiales'];
const ROLN={admin:'Administrador',equipo:'Colaborador',cliente:'Cliente',aprobador:'Administración'};
async function cargarUsr(){try{I.usr=await window.USR.list()}catch(e){I.usr=[];toast('No se pudieron leer los accesos. ¿Ejecutaste el SQL 11?')}render()}
function vClientes(){
  if(I.usr===null){cargarUsr();return '<div class="panel" style="padding:14px"><span class="sub">Cargando accesos…</span></div>'}
  const nube=window.USR.nube();const ob=id=>(S.obras.find(o=>o.id===id)||{}).nombre||'obra borrada';
  const cl=I.usr.filter(u=>u.rol==='cliente'||u.rol==='equipo'||u.rol==='aprobador').sort((a,b)=>(a.rol>b.rol?1:-1)),adm=I.usr.filter(u=>u.rol==='admin');const u=I.uedit;
  return `<div class="panel ini-cli">
    <div class="bar between"><div><h3>Accesos</h3><span class="sub"><b>Cliente:</b> solo ve las obras y secciones que elijas, sin modificar nada. <b>Administración del cliente:</b> ve lo mismo y además aprueba u observa los certificados y pedidos que le enviás. <b>Colaborador:</b> carga y edita solo en sus obras y secciones; no ve las demás ni da accesos. <b>Administrador:</b> vos, con control total.</span></div><button class="btn sm ghost" data-iact="clientes">Cerrar</button></div>
    ${nube?`<ol class="sub ini-pasos"><li>Creá su usuario en <b>Supabase → Authentication → Users → Add user</b> (correo y contraseña; marcá "Auto Confirm User").</li><li>Acá abajo escribí ese correo, elegí sus obras y qué secciones ve, y guardá.</li><li>Pasale al cliente la dirección de tu página, su correo y su contraseña.</li></ol>`
      :`<p class="sub" style="margin:0">En el modo prueba no se crean usuarios reales: guardá un acceso y usá <b>Vista previa</b> para ver exactamente lo que vería el cliente.</p>`}
    <div class="tw"><table><thead><tr><th>Usuario</th><th>Obras</th><th>Secciones</th><th></th></tr></thead><tbody>
      ${cl.map(x=>`<tr><td><b>${esc(x.nombre||'')}</b> <span class="ini-rol ${x.rol}">${ROLN[x.rol]||x.rol}</span><div class="sub">${esc(x.email||'')}</div></td><td>${(x.obras||[]).map(id=>esc(ob(id))).join('<br>')||'<span class="sub">ninguna</span>'}</td>
        <td>${(x.modulos||[]).map(m=>`<span class="ini-chip">${esc((MODC.find(c=>c[0]===m)||[0,m])[1])}</span>`).join(' ')}</td>
        <td><div class="bar" style="justify-content:flex-end">${x.rol==='cliente'||x.rol==='aprobador'?`<button class="btn sm" data-iact="prev" data-u="${x.user_id}">Vista previa</button>`:''}<button class="btn sm ghost" data-iact="uedit" data-u="${x.user_id}">Editar</button>
          ${I.uconf===x.user_id?`<button class="btn sm" style="color:var(--bad)" data-iact="uquitar" data-u="${x.user_id}">¿Quitar acceso?</button>`:`<button class="btn sm ghost" data-iact="uconf" data-u="${x.user_id}">Quitar</button>`}</div></td></tr>`).join('')
        ||'<tr><td colspan="4" class="sub">Todavía no diste acceso a nadie.</td></tr>'}
    </tbody></table></div>
    <form class="ini-uf" id="ini-uf" autocomplete="off">
      <h4>${u&&u.user_id?'Editar acceso':'Dar acceso'}</h4>
      <div class="form" style="padding:0">
        <label>Correo del usuario<input type="text" inputmode="email" name="email" value="${esc(u&&u.email||'')}" required placeholder="cliente@correo.com"></label>
        <label>Nombre<input type="text" name="nombre" value="${esc(u&&u.nombre||'')}" placeholder="Ej.: Vanguard S.A"></label>
        <label>Tipo de acceso<select name="rol"><option value="cliente" ${!u||u.rol==='cliente'?'selected':''}>Cliente (solo ve)</option><option value="aprobador" ${u&&u.rol==='aprobador'?'selected':''}>Administración del cliente (ve y aprueba)</option><option value="equipo" ${u&&u.rol==='equipo'?'selected':''}>Colaborador (carga y edita lo elegido)</option></select></label>
      </div>
      <fieldset><legend>Obras que ve</legend>${S.obras.map(o=>`<label><input type="checkbox" name="obras" value="${o.id}" ${u?((u.obras||[]).includes(o.id)?'checked':''):(o.id===S.obra?'checked':'')}> ${esc(o.nombre)}</label>`).join('')}</fieldset>
      <fieldset><legend>Secciones</legend>${MODC.map(([k,t,d])=>`<label><input type="checkbox" name="modulos" value="${k}" ${u?((u.modulos||[]).includes(k)?'checked':''):(['contratistas','presupuesto'].includes(k)?'checked':'')}> <span>${t}<small class="sub" style="display:block;font-size:12px">${d}</small></span></label>`).join('')}</fieldset>
      <div class="bar"><button class="btn primary">Guardar acceso</button><button type="button" class="btn" data-iact="prevform">Vista previa</button>${u?'<button type="button" class="btn ghost" data-iact="unuevo">Cancelar</button>':''}</div>
    </form>
    ${adm.length?`<p class="sub" style="margin:0">Administrador (control total, no se puede cambiar desde acá): ${adm.map(x=>esc(x.email||x.nombre||'')).join(', ')}.</p>`:''}
  </div>`}
function entrarPreview(v){window.CLI={mods:['obra',...(v.modulos||[]).filter(m=>m!=='obra'&&MOD_CLI.includes(m))],obras:v.obras||[],nombre:v.nombre||v.email||'',preview:true,aprobador:v.rol==='aprobador'};document.body.classList.add('modo-cliente');
  if(v.obras&&v.obras.length&&!v.obras.includes(S.obra))elegirObra(v.obras[0]);S.tab='inicio';I.cli=false;window.render();window.scrollTo(0,0)}
function salirPreview(){delete window.CLI;document.body.classList.remove('modo-cliente');S.tab='inicio';I.cli=true;window.render();window.scrollTo(0,0)}
const estadoDe=o=>o.estado||(o.activa===false?'terminada':'activo');
const nomEst=e=>(ESTADOS.find(x=>x[0]===e)||ESTADOS[0])[1];
const pct=v=>v==null?'—':Math.round(v)+'%';
const hoyI=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const limpio=t=>String(t||'obra').replace(/[^\wáéíóúñÁÉÍÓÚÑ]+/g,'_').replace(/^_|_$/g,'');

function avancePres(doc){if(!doc||!doc.items||!doc.items.length)return null;
  const a={...(doc.base||{})};for(const c of doc.certs||[])for(const[k,v]of Object.entries(c.pres||{}))a[k]=(a[k]||0)+v;
  let tot=0,ej=0;for(const i of doc.items){const p=(Number(i.mat)||0)+(Number(i.mo)||0);tot+=(Number(i.cant)||0)*p;ej+=Math.min(Number(i.cant)||0,a[i.id]||0)*p}
  return tot?ej/tot*100:null}

async function cargarStats(){if(I.cargando)return;I.cargando=true;
  await Promise.all(S.obras.map(async o=>{const st={};
    try{st.av=avancePres(window.PDB?await window.PDB.get(o.id):null)}catch(e){}
    try{const ps=window.MDB?await window.MDB.list(o.id):[];st.ped=ps.filter(p=>p.items.some(i=>{const r=i.rec;return !r||(i.cant&&r.cant!=null&&Number(r.cant)<Number(i.cant))})).length}catch(e){}
    if(!window.CLI&&window.TAREAS){const c=await window.TAREAS.contar(o.id);if(c){st.tar=c.pend;st.venc=c.venc}}
    I.stats[o.id]=st}));
  I.cargando=false;I.listo=true;render()}

const portada=o=>o.foto?`<img src="${o.foto}" alt="" loading="lazy">`
  :`<div class="ini-ph t-${TIPOS.indexOf(o.tipo||'Otro')}"><svg viewBox="0 0 120 70" aria-hidden="true"><path d="M8 62h104M18 62V30l22-12 22 12v32M62 62V38h40v24M28 40h8v8h-8zM44 40h8v8h-8zM28 52h8v10h-8zM70 46h8v6h-8zM86 46h8v6h-8z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg><b>${esc((o.nombre||'').split(/\s+/).slice(0,2).map(w=>w[0]||'').join('').toUpperCase())}</b></div>`;

const ICI={obra:'<rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/>',
 cargar:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0113 0"/><path d="M17 11l2 2 4-4"/>',
 contratistas:'<path d="M4 15a8 8 0 0116 0v2H4z"/><path d="M9 10V7a3 3 0 016 0v3M2 17h20"/>',
 materiales:'<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M12 12l8-4.5M12 12v9M12 12L4 7.5"/>',
 planos:'<path d="M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3z"/><path d="M9 3v15M15 6v15"/>',
 tareas:'<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8l1.5 1.5L12 7M8 14l1.5 1.5L12 13M14 8.5h3M14 14.5h3"/>',
 presupuesto:'<circle cx="12" cy="12" r="9"/><path d="M15 9.2c-.6-1-1.7-1.6-3-1.6-1.7 0-3 1-3 2.3s1.2 1.9 3 2.2 3 .9 3 2.3-1.3 2.3-3 2.3c-1.4 0-2.5-.6-3.1-1.7M12 6v1.6M12 16.7V18"/>'};
const ic=(k,t)=>`<svg viewBox="0 0 24 24" width="${t||18}" height="${t||18}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICI[k]||''}</svg>`;
const puede=t=>{const m=['cargar','planilla','liquidacion','lluvias','ot','personal'].includes(t)?'personal':t;if(m==='obra')return true;if(window.CLI)return window.CLI.mods.includes(m);if(window.COL)return window.COL.mods.includes(m);return true};
const ATAJOS=[['obra','Resumen'],['cargar','Personal'],['contratistas','Contratos'],['materiales','Pedidos'],['planos','Planos'],['tareas','Tareas']];
function anilloI(v){if(v==null)return '<span class="i2-ring vacio">—</span>';const r=17,c=2*Math.PI*r,a=Math.max(0,Math.min(100,v))/100;
  return `<span class="i2-ring"><svg viewBox="0 0 44 44" width="52" height="52"><circle cx="22" cy="22" r="${r}" fill="none" stroke="rgb(255 255 255/.25)" stroke-width="5"/><circle cx="22" cy="22" r="${r}" fill="none" stroke="var(--accent)" stroke-width="5" stroke-linecap="round" stroke-dasharray="${c*a} ${c}" transform="rotate(-90 22 22)"/></svg><b>${Math.round(v)}%</b></span>`}
function tarjeta(o){const e=estadoDe(o);const st=I.stats[o.id]||{};const av=st.av!=null?st.av:(o.avance!=null&&o.avance!==''?Number(o.avance):null);
  const pers=S.personal.filter(p=>p.obra_id===o.id&&p.activo!==false).length;const at=ATAJOS.filter(([t])=>puede(t)).slice(0,5);
  const chips=[!window.CLI&&puede('cargar')?`<span title="Personal activo">${ic('cargar',15)} ${pers}</span>`:'',st.ped&&puede('materiales')?`<span title="Pedidos por llegar">${ic('materiales',15)} ${st.ped} por llegar</span>`:'',st.venc&&puede('tareas')?`<span class="mal" title="Tareas vencidas">${ic('tareas',15)} ${st.venc} vencida${st.venc>1?'s':''}</span>`:st.tar&&puede('tareas')?`<span title="Tareas pendientes">${ic('tareas',15)} ${st.tar}</span>`:''].filter(Boolean).join('');
  return `<article class="i2-card${o.id===S.obra?' sel':''}">
    <button class="i2-cover ini-entrar" data-iact="entrar" data-id="${o.id}" aria-label="Entrar a ${esc(o.nombre)}">${portada(o)}
      <span class="i2-shade"></span><span class="ini-est e-${e}"><i></i>${nomEst(e)}</span>${o.id===S.obra?'<span class="i2-ult">Última abierta</span>':''}
      <span class="i2-tit"><b>${esc(o.nombre)}</b><span>${esc([o.cliente,o.ubicacion].filter(Boolean).join(' · ')||'Sin ubicación')}</span></span>${I.listo||av!=null?anilloI(av):''}</button>
    <div class="i2-body">${chips?`<div class="i2-chips">${chips}</div>`:''}
      <div class="i2-at">${at.map(([t,n])=>`<button class="i2-a" data-iact="ir" data-id="${o.id}" data-tab="${t}" title="${n}">${ic(t)}<span>${n}</span></button>`).join('')}</div></div>
    ${window.CLI||window.COL?'':`<details class="i2-mas"><summary aria-label="Más opciones">⋯</summary><div><button class="btn sm ghost" data-iact="editar" data-id="${o.id}">Editar obra</button><button class="btn sm ghost" data-iact="respaldo" data-id="${o.id}">Respaldo</button></div></details>`}
  </article>`}

/* ---------- empresa ejecutora (membrete) de la obra ---------- */
const EMPF=[['nombre','Nombre de la empresa','Ej.: Constructora del Sur S.A','wide'],['ruc','RUC',''],['prof','Profesional que firma','Ej.: Arq. Juan Pérez'],['tel','Teléfono',''],['email','Correo',''],['dir','Dirección','','wide'],['ciudad','Ciudad','Ej.: Encarnación, Paraguay']];
function empEdit(){if(I.empDe!==I.edit){I.empDe=I.edit;const L=window.EMPRESAS();const e=I.edit.empresa&&I.edit.empresa.nombre?I.edit.empresa:L[0];I.emp={...window.EMP_DEF,...e};I.empAbierto=false}return I.emp}
function iniciales(n){return String(n||'?').split(/\s+/).filter(w=>w.length>2||/^[A-Z]/.test(w)).slice(0,2).map(w=>w[0]).join('').toUpperCase()||'?'}
function vMemb(e){const lg=e.logo||(e.id==='avaroga'&&typeof AVAROGA_LOGO!=='undefined'?AVAROGA_LOGO:null);
  return `<div class="ini-memb" id="ini-memb"><div class="ini-mi">${lg?`<img src="${lg}" alt="">`:`<span>${esc(iniciales(e.nombre))}</span>`}<div><b>${esc(e.nombre||'Nombre de la empresa')}</b>${e.ruc?`<small>RUC ${esc(e.ruc)}</small>`:''}</div></div>
    <div class="ini-md">${[e.tel?'Tel: '+e.tel:'',e.dir,e.email,e.ciudad].filter(Boolean).map(t=>`<span>${esc(t)}</span>`).join('')||'<span>Teléfono · dirección · correo</span>'}</div></div>`}
function vEmpresa(){const e=empEdit();const L=window.EMPRESAS();const esta=L.some(x=>x.id===e.id);
  return `<fieldset class="ini-emp"><legend>Empresa que ejecuta la obra · membrete</legend>
    <div class="ini-et"><label>Empresa<select name="emp_sel" id="ini-esel">${L.map(x=>`<option value="${esc(x.id)}" ${x.id===e.id?'selected':''}>${esc(x.nombre)}</option>`).join('')}${esta?'':`<option value="${esc(e.id)}" selected>${esc(e.nombre||'Empresa nueva')}</option>`}<option value="__nueva">＋ Otra empresa…</option></select></label>
      <div><span class="sub">Así sale el encabezado de los PDF y planillas de esta obra</span>${vMemb(e)}</div></div>
    <details ${I.empAbierto||!e.nombre?'open':''} id="ini-edet"><summary>Datos y logo de ${esc(e.nombre||'la empresa')}</summary>
      <div class="ini-elogo">${e.logo||(e.id==='avaroga')?`<img src="${e.logo||AVAROGA_LOGO}" alt="Logo">`:'<span class="sub">Sin logo</span>'}<label class="btn sm">${e.logo||e.id==='avaroga'?'Cambiar logo':'Subir logo'}<input type="file" id="ini-elogo" accept="image/*" hidden></label>${e.logo?'<button type="button" class="btn sm ghost" data-iact="sinlogo">Quitar logo</button>':''}</div>
      <div class="form" style="padding:0">${EMPF.map(([k,t,ph,w])=>`<label class="${w||''}">${t}<input type="text" name="emp_${k}" value="${esc(e[k]||'')}" ${ph?`placeholder="${ph}"`:''} ${k==='nombre'?'required':''}></label>`).join('')}</div>
      <p class="sub" style="margin:0">Se guarda en tu lista de empresas para usarla en otras obras. Los cambios valen para esta obra; las demás obras mantienen su membrete hasta que las guardes.</p></details></fieldset>`}
function capturar(){const f=document.getElementById('ini-f');if(!f)return;const fd=Object.fromEntries(new FormData(f));
  ['nombre','cliente','ubicacion','tipo','estado','inicio','avance','color'].forEach(k=>{if(k in fd)I.edit[k]=fd[k]});
  if(I.emp)EMPF.forEach(([k])=>{if(('emp_'+k) in fd)I.emp[k]=fd['emp_'+k].trim()});const d=document.getElementById('ini-edet');if(d)I.empAbierto=d.open}
function achicarLogo(file){return new Promise((ok,no)=>{const img=new Image();const u=URL.createObjectURL(file);
  img.onload=()=>{const M=500;let w=img.naturalWidth,h=img.naturalHeight;const k=Math.min(1,M/Math.max(w,h));w=Math.round(w*k);h=Math.round(h*k);
    const c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(img,0,0,w,h);URL.revokeObjectURL(u);const png=c.toDataURL('image/png');ok(png.length>260000?(()=>{const c2=document.createElement('canvas');c2.width=w;c2.height=h;const g=c2.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,w,h);g.drawImage(img,0,0,w,h);return c2.toDataURL('image/jpeg',0.85)})():png)};
  img.onerror=()=>{URL.revokeObjectURL(u);no(new Error('img'))};img.src=u})}
function vForm(){const o=I.edit;const e=estadoDe(o);
  return `<form class="panel ini-form" id="ini-f">
    <div class="ini-fimg">${portada(o)}<label class="btn sm">${o.foto?'Cambiar foto':'Subir foto'}<input type="file" id="ini-foto" accept="image/*" hidden></label>${o.foto?'<button type="button" class="btn sm ghost" data-iact="sinfoto">Quitar foto</button>':''}</div>
    <div class="form" style="padding:0">
      <label class="wide">Nombre de la obra<input type="text" name="nombre" value="${esc(o.nombre||'')}" required placeholder="Ej.: Vivienda familia López"></label>
      <label>Cliente<input type="text" name="cliente" value="${esc(o.cliente||'')}"></label>
      <label>Ubicación<input type="text" name="ubicacion" value="${esc(o.ubicacion||'')}" placeholder="Ej.: Cambyretá, Itapúa"></label>
      <label>Tipo<select name="tipo">${TIPOS.map(t=>`<option ${t===(o.tipo||'')?'selected':''}>${t}</option>`).join('')}</select></label>
      <label>Modalidad<select name="modo"><option value="gerencia" ${o.modo!=='propia'?'selected':''}>Solo gerencia</option><option value="propia" ${o.modo==='propia'?'selected':''}>Obra propia</option></select></label>
      <label>Ganancia sobre adicionales % <span class="sub">obra propia · no lo ve el cliente</span><input type="number" name="margen" min="0" step="0.5" value="${I.margen??20}"></label>
      <label>Estado<select name="estado">${ESTADOS.map(([k,t])=>`<option value="${k}" ${k===e?'selected':''}>${t}</option>`).join('')}</select></label>
      <label>Inicio de obra<input type="date" name="inicio" value="${o.inicio||''}"></label>
      ${window.OBRA_COLORES?`<fieldset class="ini-col wide"><legend>Color de la obra <span class="sub">identifica sus pedidos impresos</span></legend><div class="ini-sw">${(()=>{const cur=(o.color&&o.color)||(window.colorObra(o.id?o:{...o,id:'__nueva'})||{}).k;return window.OBRA_COLORES.map(([k,h,n])=>`<label class="ini-swi"><input type="radio" name="color" value="${k}" ${cur===k?'checked':''}><span style="background:${h}" aria-hidden="true"></span>${n}</label>`).join('')})()}</div></fieldset>`:''}
      <label>Avance manual %<input type="number" name="avance" min="0" max="100" step="1" value="${o.avance??''}" placeholder="si no hay presupuesto"></label>
    </div>
    <p class="sub" style="margin:0">El avance se calcula solo con el presupuesto y el avance al cliente. El manual se usa solo en obras sin presupuesto cargado.</p>
    ${vEmpresa()}
    <div class="bar"><button class="btn primary">${o.id?'Guardar':'Crear obra'}</button><button type="button" class="btn ghost" data-iact="cancelar">Cancelar</button></div>
  </form>`}

function render(){
  const root=document.getElementById('ini-root');if(!root)return;
  if(!I.listo&&!I.cargando&&S.obras.length)cargarStats();
  if(I.modo==null){try{I.modo=localStorage.getItem('ini_modo')||'dia'}catch(e){I.modo='dia'}}
  if(I.modo==='dia'&&window.MIDIA&&window.MIDIA.activo()){
    root.innerHTML=`${window.CLI||window.COL?'':`<div class="md-tools"><details class="i2-mas i2-mas2"><summary class="btn">Más ▾</summary><div><button class="btn sm ghost" data-iact="clientes">Accesos de usuarios</button><button class="btn sm ghost" data-iact="respaldo-todo" ${I.ocupado?'disabled':''}>${I.ocupado?'Preparando…':'Respaldo de todas las obras'}</button><button class="btn sm ghost" data-iact="modo" data-m="clasico">Ver obras en tarjetas (inicio anterior)</button></div></details><button class="btn primary" data-iact="nueva">+ Nueva obra</button></div>`}
    ${I.cli&&!window.CLI?vClientes():''}${I.edit?vForm():''}${window.MIDIA.html()}
    <div class="md-clasico"><button data-iact="modo" data-m="clasico">Volver al inicio anterior</button></div>`;return}
  const q=I.q.trim().toLowerCase();
  const cuenta=e=>S.obras.filter(o=>estadoDe(o)===e).length;
  const F=[['todas','Todas',S.obras.length],...ESTADOS.map(([k,t])=>[k,t,cuenta(k)]).filter(x=>x[2])];
  const vis=S.obras.filter(o=>(!window.CLI||!window.CLI.preview||!(window.CLI.obras||[]).length||window.CLI.obras.includes(o.id))&&(I.filtro==='todas'||estadoDe(o)===I.filtro)&&(!q||[o.nombre,o.cliente,o.ubicacion,o.tipo].some(v=>(v||'').toLowerCase().includes(q))))
    .sort((a,b)=>ESTADOS.findIndex(x=>x[0]===estadoDe(a))-ESTADOS.findIndex(x=>x[0]===estadoDe(b)));
  const foco=document.activeElement&&document.activeElement.id;
  const h=new Date().getHours();const salu=h<12?'Buen día':h<19?'Buenas tardes':'Buenas noches';
  const quien=(window.CLI&&window.CLI.nombre)||(window.COL&&window.COL.nombre)||(S.email?S.email.split('@')[0]:'')||'';
  let fecha=new Date().toLocaleDateString('es-PY',{weekday:'long',day:'numeric',month:'long'});fecha=fecha.charAt(0).toUpperCase()+fecha.slice(1);
  const T=Object.values(I.stats).reduce((a,x)=>({ped:a.ped+(x.ped||0),venc:a.venc+(x.venc||0),tar:a.tar+(x.tar||0)}),{ped:0,venc:0,tar:0});
  const AP=window.APROB&&window.APROB.listaTodas?window.APROB.listaTodas():[];if(window.APROB&&!I.apCargado){I.apCargado=true;window.APROB.todas().then(()=>render())}
  const apr=!!(window.CLI&&window.CLI.aprobador);const pendAp=AP.filter(x=>x.estado==='pendiente').length,obsAp=AP.filter(x=>x.estado==='observado').length;
  const act=S.obras.filter(o=>estadoDe(o)==='activo').length;
  const K=[[act,'Obras en ejecución','filtro','activo'],apr?[pendAp,'Por aprobar','bx','',pendAp?'alerta':'']:(!window.CLI?[obsAp,'Observados por el cliente','bx','',obsAp?'alerta':'']:null),!window.CLI?[pendAp,'Esperando aprobación','bx','']:null,
    puede('materiales')?[T.ped,'Pedidos por llegar','',''] :null,!window.CLI&&puede('tareas')?[T.venc,'Tareas vencidas','','',T.venc?'alerta':'']:null].filter(Boolean);
  const aten=[];
  (apr?AP.filter(x=>x.estado==='pendiente'):window.CLI?[]:AP.filter(x=>x.estado==='observado')).slice(0,4).forEach(x=>{const o=S.obras.find(z=>z.id===x.obra_id);aten.push(`<button class="i2-at-it" data-bx="abrir"><span class="i2-dot ${x.estado}"></span><span><b>${esc(x.titulo)}</b><span class="sub">${esc(o?o.nombre:'')} · ${x.estado==='pendiente'?'espera tu aprobación':'observado: '+esc(x.comentario||'')}</span></span><span class="i2-go">›</span></button>`)});
  if(!window.CLI&&puede('tareas'))S.obras.filter(o=>(I.stats[o.id]||{}).venc).forEach(o=>aten.push(`<button class="i2-at-it" data-iact="ir" data-id="${o.id}" data-tab="tareas"><span class="i2-dot observado"></span><span><b>${I.stats[o.id].venc} tarea${I.stats[o.id].venc>1?'s':''} vencida${I.stats[o.id].venc>1?'s':''}</b><span class="sub">${esc(o.nombre)}</span></span><span class="i2-go">›</span></button>`));
  root.innerHTML=`
  <section class="i2-hero"><div><h2>${salu}${quien?', '+esc(quien):''}</h2><div class="sub">${esc(fecha)}</div></div>
    <input type="text" id="ini-q" placeholder="Buscar obra, cliente o ubicación…" value="${esc(I.q)}"></section>
  <div class="i2-kpis">${K.map(([n,t,acc,f,cl])=>`<button class="i2-k ${cl||''}" ${acc==='bx'?'data-bx="abrir"':acc==='filtro'?`data-iact="filtro" data-f="${f}"`:'disabled'}><b class="num">${I.listo||acc==='bx'||acc==='filtro'?n:'…'}</b><span>${t}</span></button>`).join('')}</div>
  ${aten.length?`<div class="panel i2-aten"><div class="i2-h"><b>Necesita tu atención</b><span class="sub">${aten.length}</span></div>${aten.slice(0,6).join('')}</div>`:''}
  ${I.cli&&!window.CLI?vClientes():''}
  ${I.edit?vForm():''}
  <div class="i2-bar"><div class="i2-bt"><h3>${window.CLI?'Tus obras':'Obras'}</h3>${S.obras.length>1?`<div class="subnav-p">${F.map(([k,t,n])=>`<button class="chip-p" data-iact="filtro" data-f="${k}" aria-pressed="${I.filtro===k}">${t} <span class="num">${n}</span></button>`).join('')}</div>`:''}</div>
    ${window.CLI||window.COL?'':`<div class="bar"><details class="i2-mas i2-mas2"><summary class="btn">Más ▾</summary><div><button class="btn sm ghost" data-iact="clientes">Accesos de usuarios</button><button class="btn sm ghost" data-iact="respaldo-todo" ${I.ocupado?'disabled':''}>${I.ocupado?'Preparando…':'Respaldo de todas las obras'}</button></div></details><button class="btn primary" data-iact="nueva">+ Nueva obra</button></div>`}</div>
  ${window.MIDIA&&window.MIDIA.activo()?`<div class="md-clasico" style="justify-content:flex-start"><button data-iact="modo" data-m="dia">Probar el nuevo inicio “Mi día”</button></div>`:''}
  <div class="i2-grid">${vis.map(tarjeta).join('')||`<div class="panel" style="padding:16px">${S.obras.length?'Ninguna obra coincide con la búsqueda.':'Todavía no hay obras. Creá la primera con “+ Nueva obra”.'}</div>`}</div>`;
  if(foco){const el=document.getElementById(foco);if(el&&root.contains(el)){el.focus();if(el.setSelectionRange&&el.type==='text')el.setSelectionRange(el.value.length,el.value.length)}}
}
window.INICIO={mount:render,refrescar:()=>{I.listo=false;I.stats={};if(window.MIDIA)window.MIDIA.recargar()}};
window.INICIO_STATS=()=>I.stats;

/* ---------- foto: se achica en el navegador antes de guardar ---------- */
function achicar(file){return new Promise((ok,no)=>{const img=new Image();const u=URL.createObjectURL(file);
  img.onload=()=>{const M=900;let w=img.naturalWidth,h=img.naturalHeight;const k=Math.min(1,M/Math.max(w,h));w=Math.round(w*k);h=Math.round(h*k);
    const c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(img,0,0,w,h);URL.revokeObjectURL(u);ok(c.toDataURL('image/jpeg',0.72))};
  img.onerror=()=>{URL.revokeObjectURL(u);no(new Error('img'))};img.src=u})}

/* ---------- respaldo ---------- */
async function juntar(o){
  const todo=async f=>{try{return await f()}catch(e){return null}};
  const per=S.personal.filter(p=>p.obra_id===o.id);const ids=new Set(per.map(p=>p.id));
  const asis=(await todo(()=>DB.asistencias('2000-01-01','2999-12-31'))||[]).filter(r=>r.obra_id===o.id||(!r.obra_id&&ids.has(r.personal_id)));
  const desc=(await todo(()=>DB.descuentos('2000-01-01','2999-12-31'))||[]).filter(r=>r.obra_id===o.id||(!r.obra_id&&ids.has(r.personal_id)));
  return{obra:o,personal:per,asistencia:asis,descuentos:desc,lluvias:await todo(()=>DB.lluvias(o.id))||[],
    contratistas:window.CDB?await todo(()=>window.CDB.list(o.id))||[]:[],presupuesto:window.PDB?await todo(()=>window.PDB.get(o.id)):null,
    pedidos:window.MDB?await todo(()=>window.MDB.list(o.id))||[]:[],planos:window.PLB?(await todo(()=>window.PLB.list(o.id))||[]).map(({blob,...m})=>m):[],
    proveedores:window.PVB?await todo(()=>window.PVB.list(o.id))||[]:[],
    ots:window.OTB?await todo(()=>window.OTB.list(o.id))||[]:[],ot_personas:window.OTB?await todo(()=>window.OTB.personas(o.id))||[]:[],
    tareas:window.TDB?await todo(()=>window.TDB.list(o.id))||[]:[],
    aprobaciones:window.APB?await todo(()=>window.APB.list(o.id))||[]:[],
    composiciones:window.CMB?await todo(()=>window.CMB.comps(o.id))||[]:[],materiales_estimados:window.CMB?await todo(()=>window.CMB.get(o.id)):null};
}
function hojas(wb,R,pref){
  const nom=n=>(pref?pref+' ':'')+n;const add=(n,A)=>{const ws=XLSX.utils.aoa_to_sheet(A);XLSX.utils.book_append_sheet(wb,ws,nom(n).slice(0,31))};
  const o=R.obra;const pn=Object.fromEntries(R.personal.map(p=>[p.id,p.nombre]));
  add('Obra',[['Obra',o.nombre],['Cliente',o.cliente||''],['Ubicación',o.ubicacion||''],['Tipo',o.tipo||''],['Estado',nomEst(estadoDe(o))],['Inicio',o.inicio||''],['Respaldo del',hoyI()],
    [],['Personal',R.personal.length],['Registros de asistencia',R.asistencia.length],['Días de lluvia',R.lluvias.length],['Contratistas',R.contratistas.length],['Pedidos de materiales',R.pedidos.length],['Planos (solo lista)',R.planos.length]]);
  add('Personal',[['N°','Nombre','Categoría','C.I.','Jornada Gs','Calce','Activo'],...R.personal.map(p=>[p.numero??'',p.nombre,p.categoria||'',p.ci||'',Number(p.jornada)||0,p.calce||'',p.activo===false?'No':'Sí'])]);
  add('Asistencia',[['Fecha','Nombre','Entrada mañana','Salida mañana','Entrada tarde','Salida tarde','Horas','Obs.'],...R.asistencia.slice().sort((a,b)=>a.fecha.localeCompare(b.fecha)).map(r=>[r.fecha,pn[r.personal_id]||'',r.ent_am||'',r.sal_am||'',r.ent_pm||'',r.sal_pm||'',Number(r.horas)||0,r.obs||''])]);
  add('Descuentos',[['Fecha','Nombre','Concepto','Monto Gs'],...R.descuentos.map(d=>[d.fecha,pn[d.personal_id]||'',d.concepto||'',Number(d.monto)||0])]);
  add('Lluvias',[['Fecha','Afectación','Horas perdidas','mm','Actividades','Observaciones'],...R.lluvias.map(r=>[r.fecha,r.afectacion,Number(r.horas)||0,r.mm??'',(r.actividades||[]).join(', '),r.observaciones||''])]);
  const C=[['Contratista','Tipo','Ítem','Descripción','Unidad','Cantidad','Precio unit.','Sección']];R.contratistas.forEach(c=>(c.items||[]).forEach(i=>C.push([c.nombre,c.tipo||'',i.n||'',i.desc||'',i.unidad||'',i.cant??'',i.pu??i.precio??'',i.sec||''])));add('Contratistas',C);
  const D=[['Contratista','Certificado','Fecha pago','Monto contrato','Monto adicionales']];R.contratistas.forEach(c=>(c.des||[]).forEach(d=>D.push([c.nombre,d.cert??'',d.fecha||'',Number(d.orig)||0,Number(d.adic)||0])));add('Desembolsos',D);
  if(R.presupuesto&&R.presupuesto.items){const P=R.presupuesto;const a={...(P.base||{})};(P.certs||[]).forEach(c=>Object.entries(c.pres||{}).forEach(([k,v])=>a[k]=(a[k]||0)+v));
    add('Presupuesto',[['Rubro','N°','Descripción','Unidad','Cantidad','Costo material','Costo mano de obra','Ejecutado'],...P.items.map(i=>[i.rubro||'',i.n||'',i.desc||'',i.unidad||'',i.cant??'',i.mat??'',i.mo??'',a[i.id]||0])])}
  const M=[['N° pedido','Fecha','Referencia','Proveedor','Material','Unidad','Cantidad','Precio unit.','Llegó','Fecha llegada','Observación']];
  R.pedidos.forEach(p=>(p.items||[]).forEach(i=>{const r=i.rec;M.push([p.numero,p.fecha,p.ref||'',p.proveedor||'',i.desc,i.ud||'',i.cant??'',Number(i.precio)||0,r?(r.cant==null?'Sí':r.cant):'No',r&&r.fecha||'',r&&r.obs||''])}));add('Pedidos',M);
  add('Planos',[['Nombre','Categoría','Revisión','Subido','Tamaño (bytes)'],...R.planos.map(p=>[p.nombre,p.categoria||'',p.revision||'',(p.creado||'').slice(0,10),Number(p.tamano)||0])]);
  if(R.proveedores&&R.proveedores.length)add('Proveedores',[['Nombre','Contacto','Teléfono','WhatsApp','Correo','Dirección','Rubros','Favorito','Notas'],...R.proveedores.map(v=>[v.nombre||'',v.contacto||'',v.telefono||'',v.whatsapp||'',v.email||'',v.direccion||'',(v.rubros||[]).join(', '),v.favorito?'Sí':'',v.notas||''])]);
  if(R.ots&&R.ots.length){const A=[['N° OT','Fecha','Desde','Hasta','Servicio','Contratista','Horario','Nombre','CI','Cargo','Obs']];R.ots.forEach(x=>{const d=x.datos||{};const P=d.personas&&d.personas.length?d.personas:[{}];P.forEach(p=>A.push([x.numero,x.fecha||'',d.desde||'',d.hasta||'',d.servicio||'',d.contratista||'',d.horario||'',p.nombre||'',p.ci||'',p.cargo||'',p.obs||'']))});add('OT',A)}
  if(R.ot_personas&&R.ot_personas.length)add('Personas OT',[['Nombre','CI','Cargo'],...R.ot_personas.map(p=>[p.nombre||'',p.ci||'',p.cargo||''])]);
  if(R.tareas&&R.tareas.length)add('Tareas',[['Tarea','Estado','Fecha','Prioridad','Responsable','Hecha el','Descripción','Fotos'],...R.tareas.map(t=>[t.titulo||'',t.hecha?'Hecha':t.estado==='curso'?'En curso':'Pendiente',t.fecha||'',t.prioridad||'',t.responsable||'',t.hecha_el||'',t.nota||'',(t.adjuntos||[]).length])]);
}
async function respaldo(lista){
  if(I.ocupado)return;I.ocupado=true;render();
  try{const R=[];for(const o of lista)R.push(await juntar(o));
    const nombre=lista.length===1?`Respaldo_${limpio(lista[0].nombre)}_${hoyI()}`:`Respaldo_todas_las_obras_${hoyI()}`;
    let accesos=[];try{accesos=window.USR?(await window.USR.list())||[]:[]}catch(e){}
    let proyectos=[];try{if(window.PRYB)proyectos=await window.PRYB.list()}catch(e){}
    const json={app:'Control de Obras',version:2,empresa:S.aj.empresa,fecha:new Date().toISOString(),ajustes:S.aj,accesos,obras:R,proyectos};
    if(window.XLSX){const wb=XLSX.utils.book_new();R.forEach((r,k)=>hojas(wb,r,R.length>1?String(k+1):''));await window.BAJAR_XLSX(wb,nombre+'.xlsx')}
    await window.BAJAR(nombre+'.json',new Blob([JSON.stringify(json,null,1)],{type:'application/json'}));
  }catch(e){console.error(e);toast('No se pudo preparar el respaldo')}
  I.ocupado=false;render();
}

/* ---------- eventos ---------- */
const dentro=e=>{const r=document.getElementById('ini-root');return r&&r.contains(e.target)};
document.addEventListener('click',async e=>{
  if(!dentro(e))return;const t=e.target.closest('[data-iact]');if(!t)return;const a=t.dataset.iact;const o=S.obras.find(x=>x.id===t.dataset.id);
  if(a==='entrar'&&o){elegirObra(o.id);S.tab='obra';S.edit=null;S.abierto=null;render();window.scrollTo(0,0);return refrescar()}
  if(a==='nueva'){I.edit={nombre:'',tipo:'Residencial',estado:'planificacion'};render();window.scrollTo(0,0);return}
  if(a==='editar'&&o){I.edit={...o};I.margen=null;if(window.OCFG)window.OCFG.get(o.id).then(c=>{I.margen=c?c.margen:20;const el=document.querySelector('#ini-f [name=margen]');if(el)el.value=I.margen}).catch(()=>{});render();window.scrollTo(0,0);return}
  if(a==='cancelar'){I.edit=null;return render()}
  if(a==='sinfoto'){capturar();I.edit.foto=null;return render()}
  if(a==='sinlogo'){capturar();if(I.emp)I.emp.logo=null;I.empAbierto=true;return render()}
  if(a==='filtro'){I.filtro=t.dataset.f;return render()}
  if(a==='modo'){const d=e.target.closest('details');if(d)d.open=false;I.modo=t.dataset.m;try{localStorage.setItem('ini_modo',I.modo)}catch(err){}if(I.modo==='dia'&&window.MIDIA)window.MIDIA.recargar();return render()}
  if(a==='ir'&&o){const d=e.target.closest('details');if(d)d.open=false;elegirObra(o.id);S.tab=t.dataset.tab;if(['cargar','planilla','liquidacion','lluvias','ot','personal'].includes(S.tab))S.lastP=S.tab;S.edit=null;S.abierto=null;window.render();window.scrollTo(0,0);return refrescar()}
  if(a==='respaldo'&&o)return respaldo([o]);
  if(a==='respaldo-todo')return respaldo(S.obras);
  if(a==='clientes'){I.cli=!I.cli;I.uedit=null;if(I.cli)I.usr=null;return render()}
  if(a==='uedit'){I.uedit={...(I.usr.find(x=>x.user_id===t.dataset.u)||{})};return render()}
  if(a==='unuevo'){I.uedit=null;return render()}
  if(a==='uconf'){I.uconf=t.dataset.u;return render()}
  if(a==='uquitar'){try{await window.USR.quitar(t.dataset.u);I.usr=I.usr.filter(x=>x.user_id!==t.dataset.u);I.uconf=null;render();toast('Acceso quitado')}catch(err){toast('No se pudo quitar el acceso')}return}
  if(a==='prev'){const u=I.usr.find(x=>x.user_id===t.dataset.u);if(u)entrarPreview(u);return}
  if(a==='prevform'){const fd=new FormData(document.getElementById('ini-uf'));const m=fd.getAll('modulos');if(!m.length)return toast('Elegí al menos una sección');entrarPreview({nombre:fd.get('nombre')||fd.get('email'),obras:fd.getAll('obras'),modulos:m,rol:fd.get('rol')});return}
});
document.addEventListener('click',e=>{const t=e.target.closest('[data-iact="salirprev"]');if(t)salirPreview()});
document.addEventListener('input',e=>{if(e.target.id==='ini-q'&&dentro(e)){I.q=e.target.value;render()}});
document.addEventListener('change',async e=>{if(!dentro(e))return;
  if(e.target.id==='ini-esel'){capturar();const v=e.target.value;if(v==='__nueva'){I.emp={...window.EMP_DEF,id:uid(),nombre:'',ruc:'',prof:'',tel:'',dir:'',email:'',ciudad:'',logo:null};I.empAbierto=true}
    else{const x=window.EMPRESAS().find(y=>y.id===v);if(x)I.emp={...window.EMP_DEF,...x}}render();if(v==='__nueva'){const n=document.querySelector('[name="emp_nombre"]');if(n)n.focus()}return}
  if(e.target.id==='ini-elogo'){const f=e.target.files[0];if(!f)return;capturar();try{I.emp.logo=await achicarLogo(f);I.empAbierto=true;render()}catch(err){toast('No se pudo leer el logo')}return}
});
document.addEventListener('input',e=>{const n=e.target.name||'';if(!n.startsWith('emp_')||!dentro(e)||!I.emp)return;I.emp[n.slice(4)]=e.target.value;const m=document.getElementById('ini-memb');if(m)m.outerHTML=vMemb(I.emp)});
document.addEventListener('change',async e=>{
  if(e.target.id!=='ini-foto'||!dentro(e))return;const f=e.target.files[0];if(!f)return;
  capturar();
  try{I.edit.foto=await achicar(f);render()}catch(err){toast('No se pudo leer la imagen')}
});
document.addEventListener('submit',async e=>{
  if(!dentro(e))return;e.preventDefault();e.stopImmediatePropagation();const f=e.target;
  if(f.id==='ini-uf'){const fd=new FormData(f);const v={email:(fd.get('email')||'').trim(),nombre:(fd.get('nombre')||'').trim(),rol:fd.get('rol'),obras:fd.getAll('obras'),modulos:fd.getAll('modulos')};
    if(!/^\S+@\S+\.\S+$/.test(v.email))return toast('Escribí un correo válido');if(v.rol!=='equipo')v.modulos=v.modulos.filter(m=>MOD_CLI.includes(m));if(!v.obras.length)return toast('Elegí al menos una obra');if(!v.modulos.length)return toast(v.rol!=='equipo'?'Elegí al menos una sección para el cliente (Personal y Tareas son solo para colaboradores)':'Elegí al menos una sección');
    try{await window.USR.asignar(v);I.uedit=null;I.usr=null;render();toast(v.rol==='equipo'?'Acceso del colaborador guardado':v.rol==='aprobador'?'Acceso de administración guardado':'Acceso del cliente guardado')}catch(err){toast(err&&err.message?err.message:'No se pudo guardar el acceso')}return}
  if(f.id!=='ini-f')return;
  const fd=Object.fromEntries(new FormData(f));
  const o={...I.edit,nombre:fd.nombre.trim(),cliente:fd.cliente.trim(),ubicacion:fd.ubicacion.trim(),tipo:fd.tipo,modo:fd.modo==='propia'?'propia':'gerencia',estado:fd.estado,inicio:fd.inicio||null,
    avance:fd.avance===''?null:Math.max(0,Math.min(100,Number(fd.avance))),activa:fd.estado!=='terminada',color:fd.color||I.edit.color||null};
  if(!o.nombre)return toast('Poné el nombre de la obra');
  if(I.emp){EMPF.forEach(([k])=>{if(('emp_'+k) in fd)I.emp[k]=String(fd['emp_'+k]).trim()});if(!I.emp.nombre)return toast('Poné el nombre de la empresa que ejecuta');
    const emp={id:I.emp.id||uid(),nombre:I.emp.nombre,ruc:I.emp.ruc||'',prof:I.emp.prof||'',tel:I.emp.tel||'',dir:I.emp.dir||'',email:I.emp.email||'',ciudad:I.emp.ciudad||'',logo:I.emp.logo||null};o.empresa=emp;
    const L=window.EMPRESAS().map(x=>({...x}));const k=L.findIndex(x=>x.id===emp.id);if(k>=0)L[k]=emp;else L.push(emp);
    const antes=JSON.stringify(S.aj.empresas||null);S.aj={...S.aj,empresas:L};if(emp.id==='avaroga')S.aj.empresa=emp.nombre;
    if(JSON.stringify(L)!==antes){try{await DB.saveAjustes(S.aj)}catch(err){}}}
  Object.keys(o).forEach(k=>{if(k.startsWith('emp_'))delete o[k]});
  const nueva=!o.id;
  try{const g=await DB.saveObra(o);if(o.modo==='propia'&&window.OCFG&&fd.margen!==''){try{await window.OCFG.save(g.id,Math.max(0,Number(fd.margen)||0))}catch(err){}}const i=S.obras.findIndex(x=>x.id===g.id);if(i>=0)S.obras[i]={...S.obras[i],...g};else S.obras.push(g);
    if(nueva&&!S.obra)elegirObra(g.id);I.edit=null;I.emp=null;I.empDe=null;render();toast(nueva?'Obra creada':'Obra guardada')}
  catch(err){toast('No se pudo guardar la obra. ¿Ejecutaste el SQL 08 en Supabase?')}
},true);

const css=document.createElement('style');css.textContent=`
.ini-emp{grid-column:1/-1;border:1px solid var(--line);border-radius:12px;padding:12px 14px 14px;margin:0;display:grid;gap:12px;min-width:0}
.ini-emp legend{font-weight:700;padding:0 6px;font-size:14px}
.ini-et{display:grid;grid-template-columns:minmax(200px,280px) 1fr;gap:14px;align-items:start}.ini-et>label{display:flex;flex-direction:column;gap:4px;font-size:13px;font-weight:600}
.ini-et>div{display:flex;flex-direction:column;gap:4px;min-width:0}
.ini-memb{display:flex;justify-content:space-between;align-items:flex-start;gap:12px;background:#fff;color:#111;border:1px solid #ddd;border-bottom:2px solid #222;border-radius:8px;padding:10px 12px;font-family:Helvetica,Arial,sans-serif}
.ini-mi{display:flex;flex-direction:column;gap:4px;min-width:0}.ini-mi img{height:34px;max-width:140px;object-fit:contain;align-self:flex-start}
.ini-mi>span{width:34px;height:34px;border-radius:6px;background:#222;color:#fff;display:grid;place-items:center;font-weight:700;font-size:13px}
.ini-mi b{font-size:13px;display:block}.ini-mi small{font-size:10.5px;color:#555}
.ini-md{display:flex;flex-direction:column;align-items:flex-end;text-align:right;font-size:10.5px;color:#333;line-height:1.35;min-width:0}.ini-md span{overflow-wrap:anywhere}
.ini-emp details>summary{cursor:pointer;font-weight:600;font-size:14px}.ini-emp details[open]>summary{margin-bottom:10px}
.ini-emp details>.form{margin-top:4px}
.ini-elogo{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:10px}.ini-elogo img{height:44px;max-width:180px;object-fit:contain;background:#fff;border:1px solid var(--line);border-radius:6px;padding:4px}.ini-elogo .btn{cursor:pointer}
@media (max-width:760px){.ini-et{grid-template-columns:1fr}.ini-memb{flex-direction:column}.ini-md{align-items:flex-start;text-align:left}}
.md-tools{display:flex;justify-content:flex-end;gap:8px;margin-bottom:-6px}
.i2-hero{display:flex;justify-content:space-between;align-items:flex-end;gap:16px;flex-wrap:wrap}
.i2-hero h2{font-size:32px}.i2-hero input{width:min(340px,100%);padding:10px 14px;border-radius:12px}
.i2-kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:12px}
.i2-k{display:flex;flex-direction:column;align-items:flex-start;gap:2px;background:var(--panel);border:1px solid var(--line);border-radius:14px;padding:14px 16px;text-align:left;cursor:pointer;color:inherit;transition:transform .15s,border-color .15s}
.i2-k:disabled{cursor:default}.i2-k:not(:disabled):hover{transform:translateY(-2px);border-color:var(--accent)}
.i2-k b{font-size:30px;line-height:1}.i2-k span{font-size:13px;color:var(--muted)}
.i2-k.alerta{border-color:var(--warn);background:color-mix(in srgb,var(--warn-bg) 60%,var(--panel))}.i2-k.alerta b{color:var(--warn)}
.i2-aten{padding:10px 12px;display:flex;flex-direction:column;gap:2px}
.i2-h{display:flex;gap:8px;align-items:center;padding:4px 6px 6px}.i2-h b{font-size:16px}
.i2-at-it{display:grid;grid-template-columns:auto 1fr auto;gap:12px;align-items:center;background:none;border:1px solid transparent;border-radius:10px;padding:8px;text-align:left;cursor:pointer;color:inherit}
.i2-at-it:hover{border-color:var(--accent)}.i2-at-it>span:nth-child(2){display:flex;flex-direction:column;min-width:0}.i2-at-it .sub{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.i2-dot{width:10px;height:10px;border-radius:99px;background:var(--warn)}.i2-dot.observado{background:var(--bad)}.i2-go{color:var(--muted)}
.i2-bar{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-top:6px}
.i2-bt{display:flex;align-items:center;gap:14px;flex-wrap:wrap}.i2-bt h3{margin:0;font-size:20px}
.i2-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:16px}
.i2-card{position:relative;background:var(--panel);border:1px solid var(--line);border-radius:18px;overflow:hidden;display:flex;flex-direction:column;transition:transform .15s,box-shadow .15s}
.i2-card:hover{transform:translateY(-3px);box-shadow:0 14px 30px rgb(0 0 0/.12)}.i2-card.sel{border-color:var(--accent)}
.i2-cover{position:relative;display:block;height:190px;border:0;padding:0;background:var(--chip);cursor:pointer;overflow:hidden;width:100%}
.i2-cover img,.i2-cover .ini-ph{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:transform .4s}
.i2-card:hover .i2-cover img{transform:scale(1.04)}
.i2-cover .ini-ph b{display:none}
.i2-shade{position:absolute;inset:0;background:linear-gradient(180deg,rgb(0 0 0/.05) 30%,rgb(0 0 0/.72))}
.i2-cover .ini-est{position:absolute;top:12px;left:12px}
.i2-ult{position:absolute;top:44px;left:12px;background:var(--accent);color:#1d2321;font-size:11px;font-weight:800;letter-spacing:.05em;text-transform:uppercase;border-radius:99px;padding:3px 9px}
.i2-tit{position:absolute;left:14px;right:76px;bottom:12px;display:flex;flex-direction:column;text-align:left;color:#fff}
.i2-tit b{font-family:var(--f-display);font-size:22px;line-height:1.05;text-transform:uppercase;text-shadow:0 1px 8px rgb(0 0 0/.5)}.i2-tit span{font-size:13px;opacity:.85;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.i2-ring{position:absolute;right:12px;bottom:10px;width:52px;height:52px;display:grid;place-items:center;color:#fff;background:rgb(0 0 0/.35);border-radius:99px}
.i2-ring svg{position:absolute;inset:0}.i2-ring b{font-size:12px;position:relative}.i2-ring.vacio{font-weight:700}
.i2-body{padding:12px 14px 14px;display:flex;flex-direction:column;gap:10px}
.i2-chips{display:flex;gap:6px;flex-wrap:wrap}.i2-chips span{display:inline-flex;align-items:center;gap:5px;font-size:12.5px;background:var(--chip);border-radius:99px;padding:3px 10px 3px 8px}.i2-chips .mal{background:var(--bad-bg);color:var(--bad);font-weight:700}
.i2-at{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px}
.i2-a{display:flex;flex-direction:column;align-items:center;gap:4px;background:var(--bg);border:1px solid var(--line);border-radius:12px;padding:8px 2px;cursor:pointer;color:inherit;font-size:11.5px;font-weight:600}
.i2-a:hover{border-color:var(--accent);background:color-mix(in srgb,var(--accent) 12%,var(--panel))}.i2-a span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;font-size:10.5px;letter-spacing:-.01em}
.i2-mas summary{list-style:none;cursor:pointer}.i2-mas summary::-webkit-details-marker{display:none}
.i2-card .i2-mas{position:absolute;top:10px;right:10px}
.i2-card .i2-mas summary{width:30px;height:30px;border-radius:99px;background:rgb(0 0 0/.45);color:#fff;display:grid;place-items:center;font-weight:800}
.i2-mas>div{position:absolute;right:0;top:calc(100% + 4px);background:var(--panel);border:1px solid var(--line);border-radius:10px;box-shadow:0 10px 24px rgb(0 0 0/.15);padding:6px;display:flex;flex-direction:column;gap:2px;min-width:190px;z-index:5}
.i2-mas2{position:relative}
@media (max-width:760px){.i2-hero h2{font-size:24px}.i2-kpis{grid-template-columns:1fr 1fr}.i2-k b{font-size:24px}.i2-at{grid-template-columns:repeat(5,minmax(0,1fr))}.i2-a span{font-size:10px}.i2-grid{grid-template-columns:1fr}}

#ini-root{display:flex;flex-direction:column;gap:14px}
#ini-root .btn.sm{padding:5px 10px;font-size:13px}
.ini-cli{padding:14px 16px;display:flex;flex-direction:column;gap:12px}
.ini-pasos{margin:0;padding-left:20px;display:flex;flex-direction:column;gap:2px}
.ini-rol{display:inline-block;font-size:10.5px;font-weight:700;text-transform:uppercase;letter-spacing:.04em;border-radius:99px;padding:2px 8px;margin-left:4px;background:var(--chip)}.ini-rol.equipo{background:color-mix(in srgb,var(--accent) 30%,transparent)}.ini-rol.cliente{background:var(--ok-bg);color:var(--ok)}.ini-rol.aprobador{background:var(--warn-bg);color:var(--warn)}
.ini-chip{display:inline-block;font-size:12px;background:var(--chip);border-radius:99px;padding:2px 8px;margin:1px 0}
.ini-uf{display:flex;flex-direction:column;gap:10px;border-top:1px solid var(--line);padding-top:12px}
.ini-uf h4{margin:0;font-family:var(--f-display);font-size:18px}
.ini-uf fieldset{border:1px solid var(--line);border-radius:8px;display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:4px 12px;padding:8px 12px;margin:0}
.ini-uf legend{font-size:12px;color:var(--muted);text-transform:uppercase;letter-spacing:.05em;padding:0 4px}
.ini-uf fieldset label{display:flex;gap:8px;align-items:flex-start;font-size:14px}.ini-uf fieldset input{margin-top:3px}
.ini-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:14px}
.ini-card{background:var(--panel);border:1px solid var(--line);border-radius:var(--r);overflow:hidden;display:flex;flex-direction:column;transition:border-color .15s,transform .15s}
.ini-card:hover{border-color:var(--muted);transform:translateY(-2px)}
.ini-card.sel{border-color:var(--accent);box-shadow:0 0 0 1px var(--accent)}
.ini-entrar{display:flex;flex-direction:column;text-align:left;background:none;border:0;padding:0;cursor:pointer;width:100%}
.ini-img{position:relative;aspect-ratio:16/10;background:var(--chip);overflow:hidden}
.ini-img img{width:100%;height:100%;object-fit:cover;display:block}
.ini-ph{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:4px;color:color-mix(in srgb,var(--ink) 55%,transparent);
  background:linear-gradient(135deg,color-mix(in srgb,var(--accent) 22%,var(--chip)),var(--chip))}
.ini-ph.t-1{background:linear-gradient(135deg,color-mix(in srgb,var(--ok) 25%,var(--chip)),var(--chip))}
.ini-ph.t-2{background:linear-gradient(135deg,color-mix(in srgb,var(--warn) 25%,var(--chip)),var(--chip))}
.ini-ph.t-3,.ini-ph.t-4{background:linear-gradient(135deg,color-mix(in srgb,var(--muted) 30%,var(--chip)),var(--chip))}
.ini-ph svg{width:48%;max-width:150px}
.ini-ph b{font-family:var(--f-display);font-size:20px;letter-spacing:.08em}
.ini-est{position:absolute;top:10px;left:10px;display:flex;align-items:center;gap:6px;font-size:12px;font-weight:600;padding:3px 9px;border-radius:6px;background:rgba(20,24,23,.78);color:#fff}
.ini-est i{width:7px;height:7px;border-radius:50%;background:#9aa3a0}
.ini-est.e-activo i{background:#3ddc97}.ini-est.e-pausada i{background:#f0b35a}.ini-est.e-terminada i{background:#7aa7ff}
.ini-actual{position:absolute;top:10px;right:10px;font-size:11px;font-weight:700;padding:3px 8px;border-radius:6px;background:var(--accent);color:var(--accent-ink);text-transform:uppercase;letter-spacing:.04em}
.ini-body{display:flex;flex-direction:column;gap:3px;padding:12px 14px 8px}
.ini-nom{font-size:16px}
.ini-av{display:grid;grid-template-columns:auto 1fr auto;gap:10px;align-items:center;margin-top:8px;font-size:13px;color:var(--muted)}
.ini-av b{color:var(--ink);font-size:13px}
.ini-bar{height:5px;background:var(--chip);border-radius:9px;overflow:hidden}
.ini-bar i{display:block;height:100%;background:var(--ok);border-radius:9px}
.ini-mini{font-size:12.5px;margin-top:4px}
.ini-acc{display:flex;gap:4px;justify-content:flex-end;padding:0 8px 8px;margin-top:auto}
.ini-form{display:grid;grid-template-columns:260px 1fr;gap:14px 18px;padding:14px;align-items:start}
.ini-form>.sub,.ini-form>.bar{grid-column:1/-1}
.ini-fimg{display:flex;flex-direction:column;gap:8px}
.ini-col{border:0;margin:0;padding:0;grid-column:1/-1}.ini-col legend{font-size:12.5px;color:var(--muted);text-transform:uppercase;letter-spacing:.05em;padding:0;margin-bottom:6px}.ini-col legend .sub{text-transform:none;letter-spacing:0}
.ini-sw{display:flex;flex-wrap:wrap;gap:8px}.ini-swi{display:flex!important;flex-direction:row!important;align-items:center;gap:6px;padding:6px 10px 6px 6px;border:1px solid var(--line);border-radius:99px;cursor:pointer;font-size:13px;text-transform:none!important;letter-spacing:0!important;color:var(--ink)!important;min-height:36px;box-sizing:border-box}
.ini-swi input{position:absolute;opacity:0;pointer-events:none}.ini-swi span{width:22px;height:22px;border-radius:99px;display:block}.ini-swi:has(input:checked){border-color:var(--ink);box-shadow:0 0 0 1px var(--ink)}.ini-swi:has(input:focus-visible){outline:2px solid var(--accent)}
.ini-fimg .ini-ph,.ini-fimg img{position:relative;inset:auto;aspect-ratio:16/10;width:100%;border-radius:8px;object-fit:cover}
.ini-fimg label.btn{text-align:center;cursor:pointer}
@media (max-width:760px){.ini-form{grid-template-columns:1fr}.ini-grid{grid-template-columns:1fr 1fr;gap:10px}.ini-nom{font-size:14.5px}.ini-body{padding:10px 10px 6px}.ini-av{grid-template-columns:1fr auto}.ini-av>span:first-child{grid-column:1/-1}#ini-q{width:100%!important;flex:1 1 100%}}
@media (max-width:420px){.ini-grid{grid-template-columns:1fr}}
`;document.head.appendChild(css);
})();

(function(){
/* ============ Tareas por obra: lista, tablero y calendario; cada tarea con descripción con formato y fotos ============ */
const T={oid:undefined,lista:[],cargando:false,verHechas:false,q:'',vista:'lista',abierta:null,editDesc:false,borrador:null,prev:false,guia:false,conf:null,menu:null,mes:null,fotoGrande:null,avisoSQL:false};
try{const v=localStorage.getItem('tareas_vista');if(['lista','tablero','calendario'].includes(v))T.vista=v}catch(e){}
const hoyT=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const sumD=(s,n)=>{const d=new Date(s+'T12:00:00');d.setDate(d.getDate()+n);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const DS=['dom','lun','mar','mié','jue','vie','sáb'];const MES=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
const fTxt=s=>{if(!s)return '';const h=hoyT();if(s===h)return 'hoy';if(s===sumD(h,1))return 'mañana';if(s===sumD(h,-1))return 'ayer';const d=new Date(s+'T12:00:00');return `${DS[d.getDay()]} ${s.slice(8,10)}/${s.slice(5,7)}`};
const PRI={alta:['Alta','bad'],media:['Media','warn'],baja:['Baja','ok']};
const EST={pendiente:'Pendiente',curso:'En curso',hecha:'Hecha'};
const nid=()=>(crypto.randomUUID?crypto.randomUUID():'t'+Date.now().toString(36)+Math.random().toString(36).slice(2,7));
const OB=()=>window.ASIS_OBRA&&window.ASIS_OBRA()||null;
const estado=t=>t.hecha?'hecha':(t.estado==='curso'?'curso':'pendiente');
const desc=t=>t.nota||'';
const fotos=t=>Array.isArray(t.adjuntos)?t.adjuntos:[];

async function cargar(oid){if(T.cargando)return;T.cargando=true;
  try{T.lista=await window.TDB.list(oid)}catch(e){T.lista=[];toast('No se pudieron leer las tareas. ¿Ejecutaste el SQL 12?')}
  T.oid=oid;T.cargando=false;render()}
async function guardar(t){try{const r=await window.TDB.save(t);if(r&&r.sinColumnas&&!T.avisoSQL){T.avisoSQL=true;toast('Para guardar "En curso" y las fotos ejecutá el SQL 17 en Supabase')}}catch(e){toast('No se pudo guardar la tarea. Revisá la conexión.')}}

/* ---------- texto con formato (markdown simple y seguro) ---------- */
const escT=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function enLinea(s){
  s=escT(s);
  s=s.replace(/`([^`]+)`/g,'<code>$1</code>');
  s=s.replace(/\[([^\]]+)\]\(((?:https?:\/\/|mailto:)[^\s)]+)\)/g,'<a href="$2" target="_blank" rel="noopener">$1</a>');
  s=s.replace(/(^|[\s(])((?:https?:\/\/)[^\s<]+[^\s<.,;:)])/g,'$1<a href="$2" target="_blank" rel="noopener">$2</a>');
  s=s.replace(/\*\*([^*]+)\*\*/g,'<b>$1</b>').replace(/(^|[^*])\*([^*\s][^*]*)\*/g,'$1<i>$2</i>').replace(/(^|\W)_([^_\s][^_]*)_(?=\W|$)/g,'$1<i>$2</i>').replace(/~~([^~]+)~~/g,'<s>$1</s>');
  return s}
function md(txt,interactivo){
  const L=String(txt||'').replace(/\r/g,'').split('\n');let h='',lista=null,tabla=null;
  const cerrar=()=>{if(lista){h+=lista==='ol'?'</ol>':'</ul>';lista=null}if(tabla){h+='</tbody></table></div>';tabla=null}};
  L.forEach((ln,i)=>{let m;
    if(/^\s*\|.*\|\s*$/.test(ln)){const cel=ln.trim().slice(1,-1).split('|').map(c=>c.trim());if(cel.every(c=>/^:?-{2,}:?$/.test(c)))return;
      if(!tabla){cerrar();tabla=true;h+='<div class="md-tw"><table><thead><tr>'+cel.map(c=>`<th>${enLinea(c)}</th>`).join('')+'</tr></thead><tbody>';return}
      h+='<tr>'+cel.map(c=>`<td>${enLinea(c)}</td>`).join('')+'</tr>';return}
    if((m=ln.match(/^\s*[-*] \[( |x|X)\] (.*)$/))){if(lista!=='chk'){cerrar();lista='chk';h+='<ul class="md-chk">'}
      const ok=m[1]!==' ';h+=`<li class="${ok?'ok':''}"><label><input type="checkbox" ${ok?'checked':''} ${interactivo?`data-tline="${i}"`:'disabled'}><span>${enLinea(m[2])}</span></label></li>`;return}
    if((m=ln.match(/^\s*[-*] (.*)$/))){if(lista!=='ul'){cerrar();lista='ul';h+='<ul>'}h+=`<li>${enLinea(m[1])}</li>`;return}
    if((m=ln.match(/^\s*\d+[.)] (.*)$/))){if(lista!=='ol'){cerrar();lista='ol';h+='<ol>'}h+=`<li>${enLinea(m[1])}</li>`;return}
    cerrar();
    if((m=ln.match(/^(#{1,3}) (.*)$/))){const n=m[1].length+2;h+=`<h${n}>${enLinea(m[2])}</h${n}>`;return}
    if(/^\s*(-{3,}|\*{3,})\s*$/.test(ln)){h+='<hr>';return}
    if((m=ln.match(/^> ?(.*)$/))){h+=`<blockquote>${enLinea(m[1])}</blockquote>`;return}
    if(!ln.trim()){h+='<div class="md-sp"></div>';return}
    h+=`<p>${enLinea(ln)}</p>`});
  cerrar();return h}
const chkProg=s=>{const a=(String(s||'').match(/^\s*[-*] \[( |x|X)\] /gm)||[]);return a.length?{n:a.length,ok:a.filter(x=>/\[(x|X)\]/.test(x)).length}:null};
const plano=s=>String(s||'').replace(/^#{1,3} /gm,'').replace(/^\s*[-*] \[( |x|X)\] /gm,'').replace(/^\s*[-*] /gm,'· ').replace(/\*\*|~~|`/g,'').replace(/\[([^\]]+)\]\([^)]+\)/g,'$1').replace(/\n+/g,' ').trim();

/* ---------- vistas ---------- */
function grupos(L){const h=hoyT(),sem=sumD(h,7);const G=[['vencidas','Vencidas',[]],['hoy','Hoy',[]],['semana','Próximos 7 días',[]],['luego','Más adelante',[]],['sin','Sin fecha',[]]];
  const g=k=>G.find(x=>x[0]===k)[2];
  L.forEach(t=>{if(!t.fecha)g('sin').push(t);else if(t.fecha<h)g('vencidas').push(t);else if(t.fecha===h)g('hoy').push(t);else if(t.fecha<=sem)g('semana').push(t);else g('luego').push(t)});
  const pr={alta:0,media:1,baja:2};G.forEach(x=>x[2].sort((a,b)=>(a.fecha||'9').localeCompare(b.fecha||'9')||(pr[a.prioridad]??1)-(pr[b.prioridad]??1)));return G}
function marcas(t){const p=chkProg(desc(t));const f=fotos(t).length;const d=desc(t).trim();
  return `${estado(t)==='curso'?'<span class="tk-est">En curso</span>':''}${d?'<span class="tk-ic" title="Tiene descripción">≡</span>':''}${p?`<span class="tk-ic ${p.ok===p.n?'ok':''}" title="Lista de control">☑ ${p.ok}/${p.n}</span>`:''}${f?`<span class="tk-ic" title="Fotos">📷 ${f}</span>`:''}`}
function meta(t){const venc=!t.hecha&&t.fecha&&t.fecha<hoyT();
  return [t.fecha?`<span class="tk-f ${venc?'venc':''}">${venc?'venció ':''}${fTxt(t.fecha)}</span>`:'',t.prioridad&&t.prioridad!=='media'?`<span class="tk-p ${PRI[t.prioridad][1]}">${PRI[t.prioridad][0]}</span>`:'',t.responsable?esc(t.responsable):'',t.hecha&&t.hecha_el?'hecha '+fTxt(t.hecha_el):''].filter(Boolean).join(' · ')}
function fila(t){const venc=!t.hecha&&t.fecha&&t.fecha<hoyT();const d=plano(desc(t));
  return `<div class="tk ${t.hecha?'hecha':''} ${venc?'venc':''}">
    <label class="m-box"><input type="checkbox" data-tchk="${t.id}" ${t.hecha?'checked':''} aria-label="Hecha: ${esc(t.titulo)}"><span></span></label>
    <button class="tk-txt" data-tact="abrir" data-id="${t.id}"><b>${esc(t.titulo)}</b>
      <span class="sub">${meta(t)} ${marcas(t)}</span>${d?`<span class="tk-d">${esc(d.slice(0,140))}</span>`:''}</button>
  </div>`}
function vLista(pend,hechas,q){const G=grupos(pend);
  return `${G.filter(x=>x[2].length).map(([k,n,L])=>`<div class="panel tk-g g-${k}"><div class="tk-h"><b>${n}</b><span class="sub">${L.length}</span></div>${L.map(fila).join('')}</div>`).join('')
    ||`<div class="panel" style="padding:16px">${T.lista.length?(q?'Ninguna tarea coincide.':'No hay tareas pendientes. 👍'):'Todavía no hay tareas. Escribí la primera arriba y tocá Agregar.'}</div>`}
  ${hechas.length?`<div class="panel tk-g"><button class="tk-h tk-tog" data-tact="hechas"><b>Hechas</b><span class="sub">${hechas.length} · ${T.verHechas?'ocultar':'ver'}</span></button>${T.verHechas?hechas.map(fila).join(''):''}</div>`:''}`}
function tarjeta(t){const d=plano(desc(t));const f=fotos(t);const e=estado(t);const otros=Object.keys(EST).filter(k=>k!==e);
  return `<div class="kb-card ${t.prioridad==='alta'?'alta':''} ${!t.hecha&&t.fecha&&t.fecha<hoyT()?'venc':''}" draggable="true" data-drag="${t.id}">
    ${f[0]?`<img class="kb-img" src="${f[0].src}" alt="">`:''}
    <button class="kb-t" data-tact="abrir" data-id="${t.id}"><b>${esc(t.titulo)}</b>${d?`<span class="tk-d">${esc(d.slice(0,90))}</span>`:''}</button>
    <div class="kb-m"><span class="sub">${meta(t)}</span><span>${marcas(t).replace('<span class="tk-est">En curso</span>','')}</span></div>
    <div class="kb-mv">${otros.map(k=>`<button class="chip-p" data-tact="mover" data-id="${t.id}" data-e="${k}">${k==='hecha'?'✓ Hecha':'→ '+EST[k]}</button>`).join('')}</div>
  </div>`}
function vTablero(L){const pr={alta:0,media:1,baja:2};const ord=(a,b)=>(a.fecha||'9').localeCompare(b.fecha||'9')||(pr[a.prioridad]??1)-(pr[b.prioridad]??1);
  const col=k=>L.filter(t=>estado(t)===k).sort(k==='hecha'?(a,b)=>(b.hecha_el||'').localeCompare(a.hecha_el||''):ord);
  return `<div class="kb">${Object.entries(EST).map(([k,n])=>{const C=col(k);const vis=k==='hecha'&&!T.verHechas?C.slice(0,6):C;
    return `<div class="kb-col k-${k}" data-drop="${k}"><div class="kb-h"><b>${n}</b><span class="sub">${C.length}</span></div>
      <div class="kb-l">${vis.map(tarjeta).join('')||'<p class="sub kb-v">Arrastrá tareas acá</p>'}${k==='hecha'&&C.length>6?`<button class="btn sm ghost" data-tact="hechas">${T.verHechas?'Mostrar menos':'Ver las '+C.length}</button>`:''}</div></div>`}).join('')}</div>
  <p class="sub">Arrastrá las tarjetas entre columnas o usá los botones de cada tarjeta. Tocá una tarjeta para ver su descripción.</p>`}
function vCalendario(L){
  const m=T.mes||hoyT().slice(0,7);const [y,mm]=m.split('-').map(Number);const ini=new Date(y,mm-1,1);const dow=(ini.getDay()+6)%7;
  const start=sumD(m+'-01',-dow);const h=hoyT();const porDia={};L.forEach(t=>{if(t.fecha)(porDia[t.fecha]=porDia[t.fecha]||[]).push(t)});
  const sinF=L.filter(t=>!t.fecha&&!t.hecha);let cel='';
  for(let i=0;i<42;i++){const d=sumD(start,i);const fuera=d.slice(0,7)!==m;if(i>=35&&fuera&&d.slice(0,7)>m)break;const ts=(porDia[d]||[]).sort((a,b)=>(a.hecha?1:0)-(b.hecha?1:0));
    cel+=`<div class="cal-d ${fuera?'fuera':''} ${d===h?'hoy':''}" data-tact="dia" data-d="${d}"><span class="cal-n">${+d.slice(8,10)}</span>
      ${ts.slice(0,4).map(t=>`<button class="cal-t ${t.hecha?'hecha':''} p-${t.prioridad||'media'} ${!t.hecha&&d<h?'venc':''}" data-tact="abrir" data-id="${t.id}" title="${esc(t.titulo)}">${esc(t.titulo)}</button>`).join('')}${ts.length>4?`<span class="sub cal-mas">+${ts.length-4} más</span>`:''}</div>`}
  const ant=sumD(m+'-01',-1).slice(0,7),sig=sumD(m+'-01',32).slice(0,7);
  return `<div class="panel cal"><div class="bar between cal-top"><button class="btn sm" data-tact="mes" data-m="${ant}">‹</button><b>${MES[mm-1]} ${y}</b><div class="bar"><button class="btn sm ghost" data-tact="mes" data-m="${h.slice(0,7)}">Hoy</button><button class="btn sm" data-tact="mes" data-m="${sig}">›</button></div></div>
    <div class="cal-g">${['lun','mar','mié','jue','vie','sáb','dom'].map(x=>`<div class="cal-w">${x}</div>`).join('')}${cel}</div></div>
  ${sinF.length?`<div class="panel tk-g"><div class="tk-h"><b>Sin fecha</b><span class="sub">${sinF.length}</span></div>${sinF.map(fila).join('')}</div>`:''}
  <p class="sub">Tocá un día vacío para cargar una tarea con esa fecha.</p>`}

/* ---------- detalle de la tarea ---------- */
const TB=[
  ['tt','Tt',[['h1','Título'],['h2','Subtítulo'],['p','Texto normal']]],
  ['b','<b>B</b>'],
  ['i','<i>I</i>',[['i','Cursiva'],['s','Tachado'],['code','Código']]],
  ['ul','☰',[['ul','Viñetas'],['ol','Lista numerada'],['chk','Lista de control']]],
  ['link','🔗'],['img','🖼'],
  ['mas','+',[['tabla','Tabla'],['hr','Separador'],['cita','Cita'],['hoy','Fecha de hoy']]]];
function editor(){const v=T.borrador??'';
  return `<div class="ed">
    <div class="ed-tb">${TB.map(([k,ic,sub])=>`<div class="ed-g"><button type="button" class="ed-b" data-ed="${sub?'menu':k}" data-k="${k}" title="${({tt:'Tamaño del texto',b:'Negrita (Ctrl+B)',i:'Cursiva (Ctrl+I)',ul:'Listas',link:'Enlace',img:'Agregar foto',mas:'Insertar'})[k]}">${ic}${sub?' <small>▾</small>':''}</button>
      ${sub&&T.menu===k?`<div class="ed-menu">${sub.map(([s,n])=>`<button type="button" data-ed="${s}">${n}</button>`).join('')}</div>`:''}</div>`).join('')}
      <span class="ed-sp"></span><button type="button" class="ed-b" data-ed="img" title="Adjuntar foto">📎</button><button type="button" class="ed-b ${T.prev?'on':''}" data-ed="prev" title="Vista previa">M↓</button><button type="button" class="ed-b ${T.guia?'on':''}" data-ed="guia" title="Guía de formato">?</button></div>
    ${T.prev?`<div class="ed-prev md">${md(v)||'<p class="sub">Nada para mostrar todavía.</p>'}</div>`:`<textarea id="tk-desc" rows="9" placeholder="Escribí la descripción: qué hay que hacer, medidas, a quién llamar…">${escT(v)}</textarea>`}
    ${T.guia?guia():''}
    <div class="bar between ed-pie"><div class="bar"><button type="button" class="btn primary" data-tact="gdesc">Guardar</button><button type="button" class="btn ghost" data-tact="cdesc">Cancelar</button></div><button type="button" class="btn sm" data-ed="guia">Guía de formato</button></div>
  </div>`}
function guia(){return `<div class="ed-guia"><table><tbody>
  <tr><td><code># Título</code></td><td>Título grande</td></tr><tr><td><code>## Subtítulo</code></td><td>Subtítulo</td></tr>
  <tr><td><code>**negrita**</code></td><td><b>negrita</b></td></tr><tr><td><code>*cursiva*</code></td><td><i>cursiva</i></td></tr><tr><td><code>~~tachado~~</code></td><td><s>tachado</s></td></tr>
  <tr><td><code>- elemento</code></td><td>Viñeta</td></tr><tr><td><code>1. elemento</code></td><td>Lista numerada</td></tr><tr><td><code>- [ ] por hacer</code></td><td>Casilla que se marca desde la tarea</td></tr>
  <tr><td><code>[texto](https://…)</code></td><td>Enlace</td></tr><tr><td><code>&gt; texto</code></td><td>Cita</td></tr><tr><td><code>---</code></td><td>Separador</td></tr>
  <tr><td><code>| A | B |</code></td><td>Tabla</td></tr></tbody></table><p class="sub">Atajos: Ctrl+B negrita · Ctrl+I cursiva · Ctrl+Enter guardar · Esc cancelar. En una lista, Enter sigue la lista.</p></div>`}
function detalle(){const t=T.lista.find(x=>x.id===T.abierta);if(!t)return '';const f=fotos(t);const d=desc(t);const e=estado(t);
  return `<div class="tk-ov" data-tact="cerrar"></div><aside class="tk-dr" role="dialog" aria-label="Tarea">
    <div class="tk-dr-h"><label class="m-box"><input type="checkbox" data-tchk="${t.id}" ${t.hecha?'checked':''} aria-label="Hecha"><span></span></label>
      <input type="text" id="tk-tit" value="${esc(t.titulo)}" aria-label="Título de la tarea"><button class="btn sm ghost" data-tact="cerrar" aria-label="Cerrar">✕</button></div>
    <div class="tk-dr-c">
      <div class="tk-props">
        <label>Estado<select data-tprop="estado">${Object.entries(EST).map(([k,n])=>`<option value="${k}" ${k===e?'selected':''}>${n}</option>`).join('')}</select></label>
        <label>Para el<input type="date" data-tprop="fecha" value="${t.fecha||''}"></label>
        <label>Prioridad<select data-tprop="prioridad">${Object.entries(PRI).map(([k,[n]])=>`<option value="${k}" ${k===(t.prioridad||'media')?'selected':''}>${n}</option>`).join('')}</select></label>
        <label>Responsable<input type="text" data-tprop="responsable" value="${esc(t.responsable||'')}" placeholder="opcional"></label>
      </div>
      <div class="tk-sec"><div class="bar between"><b class="tk-lab">≡ Descripción</b>${T.editDesc?'':`<button class="btn sm" data-tact="edesc">${d.trim()?'Editar':'Agregar'}</button>`}</div>
        ${T.editDesc?editor():d.trim()?`<div class="md tk-md" data-tact="edesc2">${md(d,true)}</div>`:`<button class="tk-vacio" data-tact="edesc">Agregá una descripción: detalle del trabajo, medidas, lista de control…</button>`}</div>
      <div class="tk-sec"><div class="bar between"><b class="tk-lab">📷 Fotos ${f.length?`<span class="sub">${f.length}</span>`:''}</b><label class="btn sm">Agregar foto<input type="file" id="tk-foto" accept="image/*" multiple hidden></label></div>
        ${f.length?`<div class="tk-fotos">${f.map((x,i)=>`<div class="tk-fo"><img src="${x.src}" alt="${esc(x.nombre||'foto')}" data-tact="verfoto" data-i="${i}"><button class="tk-fx" data-tact="quitafoto" data-i="${i}" aria-label="Quitar foto">✕</button></div>`).join('')}</div>`:'<p class="sub" style="margin:4px 0 0">Sin fotos. Podés sacar una con el celular.</p>'}</div>
    </div>
    <div class="tk-dr-p bar between"><span class="sub">${t.creado?'Creada '+fTxt(String(t.creado).slice(0,10)):''}</span>
      ${T.conf===t.id?`<button class="btn sm" style="color:var(--bad)" data-tact="borrar" data-id="${t.id}">¿Borrar la tarea?</button>`:`<button class="btn sm ghost" data-tact="conf" data-id="${t.id}">Borrar tarea</button>`}</div>
  </aside>
  ${T.fotoGrande!=null&&f[T.fotoGrande]?`<div class="tk-lb" data-tact="cerrarfoto"><img src="${f[T.fotoGrande].src}" alt=""></div>`:''}`}

function render(){
  const root=document.getElementById('tar-root');if(!root)return;
  const o=OB();const oid=o?o.id:null;
  if(!oid){root.innerHTML='<div class="panel" style="padding:16px">Elegí una obra.</div>';return}
  if(oid!==T.oid){root.innerHTML='<p class="sub">Cargando tareas…</p>';T.abierta=null;cargar(oid);return}
  const foco=document.activeElement&&document.activeElement.id;const ta=document.getElementById('tk-desc');const sel=ta?[ta.selectionStart,ta.selectionEnd,ta.scrollTop]:null;
  const q=T.q.trim().toLowerCase();const filt=t=>!q||[t.titulo,t.nota,t.responsable].some(v=>(v||'').toLowerCase().includes(q));
  const vis=T.lista.filter(filt);
  const pend=vis.filter(t=>!t.hecha),hechas=vis.filter(t=>t.hecha).sort((a,b)=>(b.hecha_el||'').localeCompare(a.hecha_el||''));
  const G=grupos(pend);const nv=G[0][2].length,nh=G[1][2].length,nc=pend.filter(t=>estado(t)==='curso').length;
  root.innerHTML=`
  <div class="bar between"><div><h2>Tareas</h2><div class="sub">${esc(o.nombre)} · ${pend.length} pendiente${pend.length===1?'':'s'}${nc?` · ${nc} en curso`:''}${nv?` · <b style="color:var(--bad)">${nv} vencida${nv>1?'s':''}</b>`:''}${nh?` · ${nh} para hoy`:''}</div></div>
    <div class="bar"><div class="tk-vistas" role="group" aria-label="Vista">${[['lista','☰ Lista'],['tablero','▥ Tablero'],['calendario','▦ Calendario']].map(([k,n])=>`<button class="chip-p" data-tact="vista" data-v="${k}" aria-pressed="${T.vista===k}">${n}</button>`).join('')}</div>
    <input type="text" id="tk-q" placeholder="Buscar tarea" value="${esc(T.q)}" style="width:160px">${T.lista.length?'<button class="btn" data-tact="pdf">PDF</button>':''}</div></div>
  <form class="panel tk-nueva" id="tk-nf" autocomplete="off">
    <input type="text" id="tk-titulo" name="titulo" placeholder="Nueva tarea… ej.: Relevamiento y dibujo de módulos de parque infantil" required>
    <input type="date" name="fecha" value="${T.ultFecha||''}" aria-label="Para el">
    <select name="prioridad" aria-label="Prioridad"><option value="media">Prioridad media</option><option value="alta">Alta</option><option value="baja">Baja</option></select>
    <div class="tk-rap"><button type="button" class="chip-p" data-tact="f" data-d="0">Hoy</button><button type="button" class="chip-p" data-tact="f" data-d="1">Mañana</button><button type="button" class="chip-p" data-tact="f" data-d="7">En 1 semana</button><button type="button" class="chip-p" data-tact="f" data-d="">Sin fecha</button><span class="sub">La descripción, la lista de control y las fotos se cargan tocando la tarea.</span></div>
    <button class="btn primary">Agregar</button>
  </form>
  ${T.vista==='tablero'?vTablero(vis):T.vista==='calendario'?vCalendario(vis):vLista(pend,hechas,q)}
  ${detalle()}`;
  if(foco){const el=document.getElementById(foco);if(el&&root.contains(el)){el.focus();if(el.id==='tk-desc'&&sel){el.setSelectionRange(sel[0],sel[1]);el.scrollTop=sel[2]}else if(el.type==='text'&&el.setSelectionRange)el.setSelectionRange(el.value.length,el.value.length)}}
}
window.TAREAS={md,mount:render,contar:async oid=>{try{const L=await window.TDB.list(oid);const h=hoyT();return{pend:L.filter(t=>!t.hecha).length,venc:L.filter(t=>!t.hecha&&t.fecha&&t.fecha<h).length}}catch(e){return null}}};

function pdf(){
  if(!PDFK.ok())return;const o=OB()||{};const doc=PDFK.nuevo('portrait');
  let y=PDFK.titulo(doc,'TAREAS PENDIENTES',[['Obra:',o.nombre],['Al:',hoyT().split('-').reverse().join('/')]]);
  const T2=window.pdfTxt||(x=>x);const body=[];grupos(T.lista.filter(t=>!t.hecha)).filter(x=>x[2].length).forEach(([k,n,L])=>{body.push([{content:n.toUpperCase(),colSpan:5,styles:{fontStyle:'bold',fillColor:[240,240,240]}}]);
    L.forEach(t=>{const d=plano(desc(t));const p=chkProg(desc(t));body.push(['',T2(t.titulo+(estado(t)==='curso'?' (en curso)':'')+(d?'\n'+d.slice(0,300):'')+(p?`\nLista de control: ${p.ok}/${p.n}`:'')),t.fecha?t.fecha.split('-').reverse().join('/'):'',PRI[t.prioridad||'media'][0],T2(t.responsable||'')])})});
  PDFK.tabla(doc,{startY:y,head:[['','Tarea','Fecha','Prioridad','Responsable']],body:body.length?body:[[{content:'Sin tareas pendientes.',colSpan:5}]],
    columnStyles:{0:{cellWidth:7},2:{cellWidth:22},3:{cellWidth:20},4:{cellWidth:32}},
    didDrawCell:d=>{if(d.section==='body'&&d.column.index===0&&d.row.raw.length===5){d.doc.setDrawColor(90);d.doc.rect(d.cell.x+1.6,d.cell.y+3,3.6,3.6)}}});
  PDFK.cerrar(doc,`Tareas_${o.nombre||''}_${hoyT()}`);
}

/* ---------- edición de la descripción ---------- */
function envolver(a,b,ph){const ta=document.getElementById('tk-desc');if(!ta)return;const s=ta.selectionStart,e=ta.selectionEnd;const v=ta.value;const sel=v.slice(s,e)||ph;
  ta.value=v.slice(0,s)+a+sel+b+v.slice(e);T.borrador=ta.value;ta.focus();ta.setSelectionRange(s+a.length,s+a.length+sel.length)}
function lineas(fn){const ta=document.getElementById('tk-desc');if(!ta)return;const v=ta.value;let s=ta.selectionStart,e=ta.selectionEnd;
  const a=v.lastIndexOf('\n',s-1)+1;let b=v.indexOf('\n',e);if(b<0)b=v.length;const blk=v.slice(a,b).split('\n').map(fn).join('\n');
  ta.value=v.slice(0,a)+blk+v.slice(b);T.borrador=ta.value;ta.focus();ta.setSelectionRange(a,a+blk.length)}
function insertar(txt){const ta=document.getElementById('tk-desc');if(!ta)return;const s=ta.selectionStart;const v=ta.value;const pre=s&&v[s-1]!=='\n'?'\n':'';
  ta.value=v.slice(0,s)+pre+txt+v.slice(ta.selectionEnd);T.borrador=ta.value;ta.focus();const p=s+pre.length+txt.length;ta.setSelectionRange(p,p)}
const sinMarca=l=>l.replace(/^(#{1,3} |\s*[-*] \[( |x|X)\] |\s*[-*] |\s*\d+[.)] |> )/,'');
function accionEd(k){
  if(k==='b')return envolver('**','**','negrita');
  if(k==='i')return envolver('*','*','cursiva');
  if(k==='s')return envolver('~~','~~','tachado');
  if(k==='code')return envolver('`','`','código');
  if(k==='h1')return lineas(l=>'# '+sinMarca(l));
  if(k==='h2')return lineas(l=>'## '+sinMarca(l));
  if(k==='p')return lineas(sinMarca);
  if(k==='ul')return lineas(l=>'- '+sinMarca(l));
  if(k==='chk')return lineas(l=>'- [ ] '+sinMarca(l));
  if(k==='ol'){let n=0;return lineas(l=>(++n)+'. '+sinMarca(l))}
  if(k==='cita')return lineas(l=>'> '+sinMarca(l));
  if(k==='hr')return insertar('---\n');
  if(k==='tabla')return insertar('| Ítem | Cantidad | Observación |\n| --- | --- | --- |\n|  |  |  |\n');
  if(k==='hoy')return insertar(hoyT().split('-').reverse().join('/')+' ');
  if(k==='link'){const ta=document.getElementById('tk-desc');if(!ta)return;const s=ta.selectionStart,e=ta.selectionEnd,v=ta.value,sel=v.slice(s,e);const url=/^https?:\/\//.test(sel);
    const txt=url?'texto':(sel||'texto'),u=url?sel:'https://';const ins='['+txt+']('+u+')';ta.value=v.slice(0,s)+ins+v.slice(e);T.borrador=ta.value;ta.focus();
    const a=url?s+1:s+txt.length+3,b=url?s+1+txt.length:s+txt.length+3+u.length;ta.setSelectionRange(a,b)}
}
async function comprimir(file){return new Promise(ok=>{const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const M=1280;let w=im.width,h=im.height;if(Math.max(w,h)>M){const k=M/Math.max(w,h);w=Math.round(w*k);h=Math.round(h*k)}
  const c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(im,0,0,w,h);ok(c.toDataURL('image/jpeg',0.72))};im.onerror=()=>ok(null);im.src=r.result};r.onerror=()=>ok(null);r.readAsDataURL(file)})}

const dentro=e=>{const r=document.getElementById('tar-root');return r&&r.contains(e.target)};
document.addEventListener('click',async e=>{
  if(!dentro(e))return;
  const eb=e.target.closest('[data-ed]');
  if(eb){e.preventDefault();const k=eb.dataset.ed;const ta=document.getElementById('tk-desc');if(ta)T.borrador=ta.value;
    if(k==='menu'){T.menu=T.menu===eb.dataset.k?null:eb.dataset.k;render();return}
    T.menu=null;
    if(k==='prev'){T.prev=!T.prev;render();return}
    if(k==='guia'){T.guia=!T.guia;render();return}
    if(k==='img'){const i=document.getElementById('tk-foto');if(i)i.click();return}
    if(T.prev){T.prev=false;render();const t2=document.getElementById('tk-desc');if(t2)t2.focus()}
    accionEd(k);render();return}
  if(T.menu&&!e.target.closest('.ed-menu')){T.menu=null;render()}
  const b=e.target.closest('[data-tact]');if(!b)return;const a=b.dataset.tact;const t=T.lista.find(x=>x.id===(b.dataset.id||T.abierta));
  if(a==='f'){const f=document.querySelector('#tk-nf [name=fecha]');T.ultFecha=b.dataset.d===''?'':sumD(hoyT(),+b.dataset.d);if(f)f.value=T.ultFecha;document.getElementById('tk-titulo').focus();return}
  if(a==='vista'){T.vista=b.dataset.v;try{localStorage.setItem('tareas_vista',T.vista)}catch(err){}return render()}
  if(a==='abrir'&&t){e.stopPropagation();T.abierta=t.id;T.editDesc=false;T.borrador=null;T.prev=false;T.guia=false;T.conf=null;T.fotoGrande=null;return render()}
  if(a==='cerrar'){if(T.editDesc&&(T.borrador??desc(t||{}))!==desc(t||{})&&!confirm('Hay cambios sin guardar en la descripción. ¿Cerrar igual?'))return;T.abierta=null;T.editDesc=false;return render()}
  if(a==='edesc'||(a==='edesc2'&&!e.target.closest('a,input,label'))){T.editDesc=true;T.borrador=desc(t);T.prev=false;render();const ta=document.getElementById('tk-desc');if(ta){ta.focus();ta.setSelectionRange(ta.value.length,ta.value.length)}return}
  if(a==='cdesc'){T.editDesc=false;T.borrador=null;T.guia=false;return render()}
  if(a==='gdesc'&&t){const ta=document.getElementById('tk-desc');if(ta)T.borrador=ta.value;t.nota=(T.borrador||'').replace(/\s+$/,'');T.editDesc=false;T.borrador=null;T.guia=false;render();await guardar(t);return toast('Descripción guardada')}
  if(a==='verfoto'){T.fotoGrande=+b.dataset.i;return render()}
  if(a==='cerrarfoto'){T.fotoGrande=null;return render()}
  if(a==='quitafoto'&&t){t.adjuntos=fotos(t).filter((x,i)=>i!==+b.dataset.i);render();await guardar(t);return toast('Foto quitada')}
  if(a==='mover'&&t){mover(t,b.dataset.e);return}
  if(a==='mes'){T.mes=b.dataset.m;return render()}
  if(a==='dia'&&!e.target.closest('[data-tact="abrir"]')){T.ultFecha=b.dataset.d;const f=document.querySelector('#tk-nf [name=fecha]');if(f)f.value=b.dataset.d;const i=document.getElementById('tk-titulo');if(i){i.focus();i.scrollIntoView({block:'center',behavior:'smooth'})}toast('Escribí la tarea para el '+fTxt(b.dataset.d));return}
  if(a==='conf'){T.conf=b.dataset.id;return render()}
  if(a==='borrar'&&t){try{await window.TDB.del(t.id);T.lista=T.lista.filter(x=>x.id!==t.id);T.abierta=null;render();toast('Tarea borrada')}catch(err){toast('No se pudo borrar')}return}
  if(a==='hechas'){T.verHechas=!T.verHechas;return render()}
  if(a==='pdf')return pdf();
});
async function mover(t,e){if(estado(t)===e)return;t.estado=e==='hecha'?(t.estado||'pendiente'):e;t.hecha=e==='hecha';t.hecha_el=t.hecha?hoyT():null;if(!t.hecha)t.estado=e;render();await guardar(t);toast(e==='hecha'?'Tarea hecha ✓':'Movida a '+EST[e])}
document.addEventListener('change',async e=>{
  if(!dentro(e))return;const c=e.target;
  if(c.dataset.tchk){const t=T.lista.find(x=>x.id===c.dataset.tchk);if(!t)return;t.hecha=c.checked;t.hecha_el=c.checked?hoyT():null;if(!c.checked&&t.estado==='hecha')t.estado='pendiente';render();await guardar(t);if(c.checked)toast('Tarea hecha ✓');return}
  if(c.dataset.tline!=null){const t=T.lista.find(x=>x.id===T.abierta);if(!t)return;const L=desc(t).split('\n');const i=+c.dataset.tline;
    L[i]=L[i].replace(/\[( |x|X)\]/,c.checked?'[x]':'[ ]');t.nota=L.join('\n');render();await guardar(t);return}
  if(c.dataset.tprop){const t=T.lista.find(x=>x.id===T.abierta);if(!t)return;const k=c.dataset.tprop;
    if(k==='estado'){mover(t,c.value);return}
    t[k]=k==='fecha'?(c.value||null):c.value.trim();render();await guardar(t);return}
  if(c.id==='tk-tit'){const t=T.lista.find(x=>x.id===T.abierta);if(!t||!c.value.trim())return;t.titulo=c.value.trim();render();await guardar(t);return}
  if(c.id==='tk-foto'&&c.files&&c.files.length){const t=T.lista.find(x=>x.id===T.abierta);if(!t)return;const ta=document.getElementById('tk-desc');if(ta)T.borrador=ta.value;
    const nuevas=[];for(const f of [...c.files].slice(0,8)){const src=await comprimir(f);if(src)nuevas.push({id:nid(),nombre:f.name,src,fecha:hoyT()})}
    if(!nuevas.length)return toast('No se pudo leer la imagen');t.adjuntos=[...fotos(t),...nuevas];c.value='';render();await guardar(t);toast(nuevas.length>1?nuevas.length+' fotos agregadas':'Foto agregada')}
});
document.addEventListener('input',e=>{if(!dentro(e))return;if(e.target.id==='tk-q'){T.q=e.target.value;render()}if(e.target.id==='tk-desc')T.borrador=e.target.value});
document.addEventListener('keydown',e=>{
  if(!document.getElementById('tar-root'))return;
  if(e.key==='Escape'&&T.abierta){if(T.fotoGrande!=null){T.fotoGrande=null;render();return}if(T.menu){T.menu=null;render();return}if(T.editDesc){T.editDesc=false;T.borrador=null;render();return}T.abierta=null;render();return}
  const ta=e.target;if(ta.id!=='tk-desc')return;
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='b'){e.preventDefault();T.borrador=ta.value;accionEd('b');return}
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='i'){e.preventDefault();T.borrador=ta.value;accionEd('i');return}
  if((e.ctrlKey||e.metaKey)&&e.key==='Enter'){e.preventDefault();document.querySelector('[data-tact="gdesc"]')?.click();return}
  if(e.key==='Enter'&&!e.shiftKey){const v=ta.value,s=ta.selectionStart;const a=v.lastIndexOf('\n',s-1)+1;const ln=v.slice(a,s);const m=ln.match(/^(\s*)([-*] \[( |x|X)\] |[-*] |(\d+)[.)] )(.*)$/);
    if(m){e.preventDefault();if(!m[5].trim()){ta.value=v.slice(0,a)+v.slice(s);ta.setSelectionRange(a,a)}else{const pre=m[1]+(m[4]?(+m[4]+1)+'. ':m[2].replace(/\[(x|X)\]/,'[ ]'));ta.value=v.slice(0,s)+'\n'+pre+v.slice(ta.selectionEnd);ta.setSelectionRange(s+1+pre.length,s+1+pre.length)}T.borrador=ta.value}}
});
document.addEventListener('mousedown',e=>{if(e.target.closest&&e.target.closest('#tar-root [data-ed]')&&document.getElementById('tk-desc'))e.preventDefault()});
/* arrastrar tarjetas en el tablero */
document.addEventListener('dragstart',e=>{const c=e.target.closest&&e.target.closest('[data-drag]');if(!c||!dentro(e))return;e.dataTransfer.setData('text/plain',c.dataset.drag);e.dataTransfer.effectAllowed='move';c.classList.add('arr')});
document.addEventListener('dragend',e=>{const c=e.target.closest&&e.target.closest('[data-drag]');if(c)c.classList.remove('arr');document.querySelectorAll('.kb-col.sobre').forEach(x=>x.classList.remove('sobre'))});
document.addEventListener('dragover',e=>{const col=e.target.closest&&e.target.closest('[data-drop]');if(!col||!dentro(e))return;e.preventDefault();document.querySelectorAll('.kb-col.sobre').forEach(x=>x!==col&&x.classList.remove('sobre'));col.classList.add('sobre')});
document.addEventListener('drop',e=>{const col=e.target.closest&&e.target.closest('[data-drop]');if(!col||!dentro(e))return;e.preventDefault();const t=T.lista.find(x=>x.id===e.dataTransfer.getData('text/plain'));if(t)mover(t,col.dataset.drop)});
document.addEventListener('submit',async e=>{
  if(!dentro(e))return;e.preventDefault();e.stopImmediatePropagation();const f=e.target;const fd=Object.fromEntries(new FormData(f));
  if(f.id==='tk-nf'){const titulo=(fd.titulo||'').trim();if(!titulo)return;
    const t={id:nid(),obra_id:T.oid,titulo,fecha:fd.fecha||null,prioridad:fd.prioridad||'media',responsable:'',nota:'',estado:'pendiente',adjuntos:[],hecha:false,hecha_el:null,creado:new Date().toISOString()};
    T.lista.push(t);T.ultFecha=fd.fecha||'';render();const i=document.getElementById('tk-titulo');if(i)i.focus();await guardar(t);return}
},true);

const css=document.createElement('style');css.textContent=`
#tar-root{display:flex;flex-direction:column;gap:12px}
#tar-root .btn.sm{padding:5px 10px;font-size:13px}
.tk-vistas{display:flex;gap:4px}.tk-vistas .chip-p{padding:5px 12px;font-size:13px}
.tk-vistas .chip-p[aria-pressed="true"]{background:var(--ink);color:var(--bg);border-color:var(--ink)}
.tk-nueva{display:grid;grid-template-columns:1fr 150px 150px auto;gap:8px;padding:12px;align-items:center}
.tk-nueva .tk-rap{grid-column:1/-1;display:flex;gap:6px;flex-wrap:wrap;order:5;align-items:center}
.tk-nueva .tk-rap .sub{font-size:12px;margin-left:4px}
.tk-nueva .chip-p{padding:3px 11px;font-size:13px}
.tk-g{overflow:hidden}
.tk-h{display:flex;justify-content:space-between;align-items:center;padding:9px 14px;border-bottom:1px solid var(--line);background:var(--chip);width:100%;border-left:0;border-right:0;border-top:0;text-align:left}
.tk-tog{cursor:pointer;border-bottom:0}
.g-vencidas .tk-h{background:var(--bad-bg);color:var(--bad)}
.g-hoy .tk-h{background:var(--warn-bg);color:var(--warn)}
.tk{display:grid;grid-template-columns:auto 1fr;gap:12px;align-items:center;padding:9px 14px;border-top:1px solid var(--line)}
.tk-h+.tk{border-top:0}
.tk-txt{display:flex;flex-direction:column;gap:2px;text-align:left;background:none;border:0;padding:0;cursor:pointer;min-width:0;color:inherit}
.tk-txt:hover b{text-decoration:underline;text-decoration-color:var(--line)}
.tk-d{font-size:13px;color:var(--muted);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:100%}
.tk.hecha .tk-txt b{text-decoration:line-through;color:var(--muted);font-weight:500}
.tk-f.venc{color:var(--bad);font-weight:600}
.tk-p.bad{color:var(--bad);font-weight:600}.tk-p.ok{color:var(--ok)}
.tk-ic{display:inline-block;font-size:12px;color:var(--muted);margin-left:6px}.tk-ic.ok{color:var(--ok)}
.tk-est{display:inline-block;font-size:11px;font-weight:700;letter-spacing:.03em;text-transform:uppercase;background:color-mix(in srgb,var(--accent) 30%,transparent);color:var(--ink);border-radius:4px;padding:0 6px;margin-left:6px}
/* tablero */
.kb{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;align-items:start}
.kb-col{background:var(--chip);border-radius:12px;padding:8px;min-height:160px;border:2px dashed transparent;transition:border-color .15s}
.kb-col.sobre{border-color:var(--accent)}
.kb-h{display:flex;justify-content:space-between;align-items:center;padding:4px 6px 8px}
.k-curso .kb-h b{color:var(--warn)}.k-hecha .kb-h b{color:var(--ok)}
.kb-l{display:flex;flex-direction:column;gap:8px}
.kb-v{text-align:center;padding:18px 0;margin:0}
.kb-card{background:var(--panel);border:1px solid var(--line);border-radius:10px;padding:10px;display:flex;flex-direction:column;gap:6px;cursor:grab;box-shadow:0 1px 2px rgb(0 0 0/.05)}
.kb-card.alta{border-left:4px solid var(--bad)}.kb-card.venc .tk-f{color:var(--bad);font-weight:600}
.kb-card.arr{opacity:.45}
.k-hecha .kb-card .kb-t b{text-decoration:line-through;color:var(--muted);font-weight:500}
.kb-img{width:100%;height:110px;object-fit:cover;border-radius:6px}
.kb-t{background:none;border:0;padding:0;text-align:left;display:flex;flex-direction:column;gap:3px;cursor:pointer;color:inherit}
.kb-t .tk-d{white-space:normal}
.kb-m{display:flex;justify-content:space-between;gap:6px;flex-wrap:wrap;font-size:12px}
.kb-mv{display:flex;gap:4px;flex-wrap:wrap}.kb-mv .chip-p{padding:2px 9px;font-size:12px;font-weight:600}
/* calendario */
.cal{overflow:hidden}.cal-top{padding:10px 12px;border-bottom:1px solid var(--line)}.cal-top b{text-transform:capitalize;font-size:17px}
.cal-g{display:grid;grid-template-columns:repeat(7,minmax(0,1fr))}
.cal-w{font-size:11px;text-transform:uppercase;letter-spacing:.06em;color:var(--muted);padding:6px 8px;border-bottom:1px solid var(--line)}
.cal-d{min-height:96px;border-right:1px solid var(--line);border-bottom:1px solid var(--line);padding:4px;display:flex;flex-direction:column;gap:3px;cursor:pointer;min-width:0}
.cal-d:nth-child(7n){border-right:0}.cal-d.fuera{background:color-mix(in srgb,var(--chip) 60%,transparent)}.cal-d.fuera .cal-n{opacity:.45}
.cal-n{font-size:12px;font-weight:600;padding:1px 4px;align-self:flex-start;border-radius:99px}
.cal-d.hoy .cal-n{background:var(--accent);color:var(--accent-ink)}
.cal-t{font-size:12px;text-align:left;border:0;border-left:3px solid var(--warn);background:var(--chip);border-radius:4px;padding:2px 5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;cursor:pointer;color:inherit;max-width:100%}
.cal-t.p-alta{border-left-color:var(--bad)}.cal-t.p-baja{border-left-color:var(--ok)}
.cal-t.hecha{text-decoration:line-through;opacity:.55}.cal-t.venc{background:var(--bad-bg)}
.cal-mas{font-size:11px;padding-left:4px}
/* panel de detalle */
.tk-ov{position:fixed;inset:0;background:rgb(0 0 0/.35);z-index:60}
.tk-dr{position:fixed;top:0;right:0;bottom:0;width:min(620px,100%);background:var(--panel);z-index:61;display:flex;flex-direction:column;box-shadow:-8px 0 24px rgb(0 0 0/.18)}
body:has(.tk-dr){overflow:hidden}
.tk-dr-h{display:grid;grid-template-columns:auto 1fr auto;gap:10px;align-items:center;padding:12px 14px;border-bottom:1px solid var(--line)}
#tk-tit{font-size:19px;font-weight:700;border:1px solid transparent;background:transparent;border-radius:6px;padding:4px 6px;width:100%}
#tk-tit:hover,#tk-tit:focus{border-color:var(--line);background:var(--bg)}
.tk-dr-c{flex:1;overflow:auto;padding:14px;display:flex;flex-direction:column;gap:16px}
.tk-props{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}
.tk-props label{display:flex;flex-direction:column;gap:3px;font-size:12px;color:var(--muted)}
.tk-props select,.tk-props input{width:100%}
.tk-sec{display:flex;flex-direction:column;gap:8px}
.tk-lab{font-size:15px}
.tk-vacio{border:1px dashed var(--line);background:none;border-radius:8px;padding:16px;text-align:left;color:var(--muted);cursor:pointer}
.tk-md{border:1px solid transparent;border-radius:8px;padding:4px 6px;margin:-4px -6px;cursor:text}.tk-md:hover{border-color:var(--line)}
.tk-dr-p{padding:10px 14px;border-top:1px solid var(--line)}
.tk-fotos{display:grid;grid-template-columns:repeat(auto-fill,minmax(110px,1fr));gap:8px}
.tk-fo{position:relative}.tk-fo img{width:100%;aspect-ratio:1;object-fit:cover;border-radius:8px;cursor:zoom-in;display:block}
.tk-fx{position:absolute;top:4px;right:4px;background:rgb(0 0 0/.6);color:#fff;border:0;border-radius:99px;width:24px;height:24px;font-size:12px;cursor:pointer}
.tk-lb{position:fixed;inset:0;background:rgb(0 0 0/.85);z-index:70;display:flex;align-items:center;justify-content:center;padding:16px;cursor:zoom-out}.tk-lb img{max-width:100%;max-height:100%;border-radius:6px}
/* editor */
.ed{border:1.5px solid var(--accent);border-radius:10px;overflow:visible;background:var(--panel)}
.ed-tb{display:flex;align-items:center;gap:2px;padding:6px 8px;border-bottom:1px solid var(--line);flex-wrap:wrap;background:var(--bg);border-radius:9px 9px 0 0}
.ed-g{position:relative}
.ed-b{background:none;border:0;border-radius:6px;padding:5px 8px;font-size:15px;cursor:pointer;color:var(--ink);min-width:32px}
.ed-b small{font-size:10px;opacity:.6}.ed-b:hover,.ed-b.on{background:var(--chip)}
.ed-sp{flex:1}
.ed-menu{position:absolute;top:100%;left:0;z-index:5;background:var(--panel);border:1px solid var(--line);border-radius:8px;box-shadow:0 8px 20px rgb(0 0 0/.15);display:flex;flex-direction:column;min-width:160px;padding:4px}
.ed-menu button{background:none;border:0;text-align:left;padding:7px 10px;border-radius:6px;cursor:pointer;color:var(--ink)}.ed-menu button:hover{background:var(--chip)}
#tk-desc{display:block;width:100%;border:0;padding:12px;min-height:200px;resize:vertical;font-family:var(--f-body,inherit);font-size:15px;line-height:1.5;background:var(--panel);color:var(--ink)}
#tk-desc:focus{outline:none}
.ed-prev{padding:12px;min-height:200px}
.ed-pie{padding:8px;border-top:1px solid var(--line)}
.ed-guia{padding:10px 12px;border-top:1px solid var(--line);background:var(--bg);font-size:13px}.ed-guia table{border-collapse:collapse;width:100%}.ed-guia td{padding:3px 8px 3px 0;vertical-align:top}.ed-guia code{font-size:12px}
/* texto con formato */
.md{font-size:15px;line-height:1.5;overflow-wrap:anywhere}
.md p{margin:0 0 4px}.md .md-sp{height:8px}
.md h3{font-size:20px;margin:6px 0 4px;font-family:var(--f-display,inherit);text-transform:none}.md h4{font-size:17px;margin:6px 0 4px}.md h5{font-size:15px;margin:6px 0 4px}
.md ul,.md ol{margin:2px 0 6px;padding-left:22px}.md li{margin:1px 0}
.md ul.md-chk{list-style:none;padding-left:2px}.md-chk label{display:flex;gap:8px;align-items:flex-start;cursor:pointer}.md-chk input{margin-top:4px;width:16px;height:16px;accent-color:var(--ok)}.md-chk li.ok span{text-decoration:line-through;color:var(--muted)}
.md blockquote{margin:4px 0;padding:4px 10px;border-left:3px solid var(--accent);color:var(--muted)}
.md hr{border:0;border-top:1px solid var(--line);margin:10px 0}
.md code{font-family:var(--f-num,monospace);font-size:13px;background:var(--chip);padding:1px 4px;border-radius:4px}
.md a{color:inherit;text-decoration:underline;text-decoration-color:var(--accent);text-underline-offset:2px}
.md-tw{overflow:auto;margin:4px 0 8px}.md table{border-collapse:collapse;font-size:14px}.md th,.md td{border:1px solid var(--line);padding:4px 8px;text-align:left}.md th{background:var(--chip)}
@media (max-width:900px){.kb{grid-template-columns:1fr}.kb-col{min-height:0}}
@media (max-width:760px){.tk-nueva{grid-template-columns:1fr 1fr}.tk-nueva #tk-titulo{grid-column:1/-1}.tk-nueva .btn.primary{grid-column:1/-1}#tk-q{width:100%!important;flex:1 1 100%}
  .tk-vistas{flex:1 1 100%}.tk-vistas .chip-p{flex:1}
  .tk-props{grid-template-columns:1fr 1fr}.tk-dr{width:100%}
  .cal-d{min-height:64px;padding:2px}.cal-t{font-size:10px;padding:1px 3px}.cal-w{padding:4px 2px;text-align:center}}
`;document.head.appendChild(css);
})();

(function(){
/* ============ Caja de obra: lo que entra (desembolsos del cliente) y lo que sale (compras y pagos a contratistas) ============ */
const CAT=[['materiales','Materiales'],['herramientas','Herramientas y equipos'],['fletes','Fletes y transporte'],['mano','Mano de obra extra'],['servicios','Servicios'],['contratistas','Pago a contratistas'],['otros','Otros']];
const CATN=Object.fromEntries(CAT);
const UNI=['unid','m3','m2','ml','kg','bolsa','barra','litro','gl','viaje','carga'];
const MEDIOS=['Transferencia','Efectivo','Cheque','Depósito'];
const VER=[['todo','Todo'],['gastos','Compras'],['contr','Contratistas'],['desem','Desembolsos del cliente']];
const G={oid:undefined,lista:[],des:[],con:[],cargando:false,form:null,mes:'todos',cat:'todas',ver:'todo',q:'',del:null,guardando:false,err:null};
try{const v=localStorage.getItem('caja_ver');if(VER.some(x=>x[0]===v))G.ver=v}catch(e){}
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const hoyG=()=>{const d=new Date();return new Date(d.getTime()-d.getTimezoneOffset()*6e4).toISOString().slice(0,10)};
const mil=n=>Math.round(Number(n)||0).toLocaleString('es-PY');
const num=v=>{if(v==null||v==='')return null;const s=String(v).trim().replace(/\s/g,'');const t=/,\d{1,2}$/.test(s)||(s.includes(',')&&!s.includes('.'))?s.replace(/\./g,'').replace(',','.'):s.replace(/\.(?=\d{3}(\D|$))/g,'').replace(/,/g,'');const n=Number(t);return isFinite(n)?n:null};
const q2=v=>v==null?'':String(Math.round(v*100)/100).replace('.',',');
const MES=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
const fch=s=>s?s.slice(8,10)+'/'+s.slice(5,7)+'/'+s.slice(2,4):'';
const mesDe=s=>(s||'').slice(0,7);const mesTxt=m=>m?MES[+m.slice(5,7)-1]+' '+m.slice(0,4):'';
const aviso=m=>window.toast?window.toast(m):null;
const OB=()=>window.ASIS_OBRA&&window.ASIS_OBRA();
const suma=L=>L.reduce((s,g)=>s+(Number(g.total)||0),0);

async function cargar(oid){G.oid=oid;G.cargando=true;pintar();
  const[a,b,c]=await Promise.allSettled([window.GDB.list(oid),window.GDB.des.list(oid),window.CDB?window.CDB.list(oid):Promise.resolve([])]);if(G.oid!==oid)return;
  G.lista=a.status==='fulfilled'?a.value:[];G.des=b.status==='fulfilled'?b.value:[];G.con=c.status==='fulfilled'?c.value:[];
  if(a.status==='rejected')G.err='No se pudieron cargar las compras: '+(a.reason&&a.reason.message||a.reason);else if(b.status==='rejected')G.err='No se pudieron cargar los desembolsos: '+(b.reason&&b.reason.message||b.reason);
  G.cargando=false;pintar()}

/* todas las filas de la caja con un mismo formato */
function filas(){const R=[];
  G.lista.forEach(g=>R.push({k:'gasto',id:g.id,fecha:g.fecha,item:g.item,sub:CATN[g.categoria]||g.categoria,cat:g.categoria,quien:g.proveedor,doc:g.factura,cant:g.cantidad,uni:g.unidad,pu:g.precio,total:Number(g.total)||0,nota:g.notas,comp:g.comprobante}));
  G.con.forEach(c=>(c.des||[]).forEach(d=>{const t=Number(d.total)||0;if(!t)return;R.push({k:'contr',id:c.id+':'+d.cert,fecha:d.fecha,item:`Pago del certificado N°${d.cert}`,sub:(c.tipo||'Contratista').replace('Mano de obra · ','Contratista · '),quien:c.nombre,doc:'',total:t,nota:d.adic?`incluye adicionales ${mil(d.adic)}`:''})}));
  G.des.forEach(d=>R.push({k:'desem',id:d.id,fecha:d.fecha,item:d.concepto||'Desembolso del cliente',sub:'Desembolso del cliente'+(d.medio?' · '+d.medio:''),quien:(OB()||{}).cliente||'Cliente',doc:d.recibo,total:Number(d.monto)||0,nota:d.notas,comp:d.comprobante}));
  return R}
function filtradas(){const q=G.q.trim().toLowerCase();return filas().filter(r=>(G.ver==='todo'||(G.ver==='gastos'&&r.k==='gasto')||(G.ver==='contr'&&r.k==='contr')||(G.ver==='desem'&&r.k==='desem'))&&(G.mes==='todos'||mesDe(r.fecha)===G.mes)&&(G.cat==='todas'||r.k!=='gasto'||r.cat===G.cat)&&(!q||[r.item,r.quien,r.doc,r.nota].join(' ').toLowerCase().includes(q)))
  .sort((a,b)=>a.fecha<b.fecha?1:a.fecha>b.fecha?-1:0)}

function vFormGasto(){const f=G.form;const items=[...new Set(G.lista.map(g=>g.item).filter(Boolean))].slice(0,80);const provs=[...new Set(G.lista.map(g=>g.proveedor).filter(Boolean))];
  const t=f.total!=null&&f.total!==''?f.total:(num(f.cantidad)!=null&&num(f.precio)!=null?num(f.cantidad)*num(f.precio):'');
  return `<form class="panel gs-f" id="gs-form" autocomplete="off"><div class="gs-fh"><b>${f.id?'Editar compra':'Nueva compra'}</b><button type="button" class="rs-x" data-gs="cerrar" aria-label="Cerrar">✕</button></div>
   <div class="gs-g">
    <label class="gs-w2">Ítem / qué se compró<input id="gs-item" list="gs-li" value="${esc(f.item||'')}" placeholder="Ej.: arena lavada, ladrillo común, cemento" required></label>
    <label>Fecha<input type="date" id="gs-fecha" value="${esc(f.fecha||hoyG())}" max="${hoyG()}"></label>
    <label>Tipo de gasto<select id="gs-cat">${CAT.map(([k,v])=>`<option value="${k}" ${k===(f.categoria||'materiales')?'selected':''}>${v}</option>`).join('')}</select></label>
    <label>Proveedor<input id="gs-prov" list="gs-lp" value="${esc(f.proveedor||'')}" placeholder="Ej.: Ferretería Itapúa"></label>
    <label>N° de factura<input id="gs-fac" value="${esc(f.factura||'')}" placeholder="001-001-0001234"></label>
    <label>Cantidad<input id="gs-cant" value="${esc(q2(num(f.cantidad)))}" inputmode="decimal" placeholder="6"></label>
    <label>Unidad<input id="gs-uni" list="gs-lu" value="${esc(f.unidad||'')}" placeholder="m3"></label>
    <label>Precio unitario (Gs)<input id="gs-pu" value="${f.precio!=null&&f.precio!==''?mil(num(f.precio)):''}" inputmode="numeric" placeholder="180.000"></label>
    <label>Total (Gs)<input id="gs-tot" value="${t!==''?mil(t):''}" inputmode="numeric" placeholder="se calcula solo"></label>
    <label class="gs-w2">Nota (opcional)<input id="gs-nota" value="${esc(f.notas||'')}" placeholder="Ej.: para contrapiso del bloque 2"></label>
    ${vComp(f,'Foto o PDF de la factura (opcional)')}
   </div>
   <datalist id="gs-li">${items.map(x=>`<option value="${esc(x)}">`).join('')}</datalist><datalist id="gs-lp">${provs.map(x=>`<option value="${esc(x)}">`).join('')}</datalist><datalist id="gs-lu">${UNI.map(x=>`<option value="${x}">`).join('')}</datalist>
   <div class="bar"><button class="btn primary" data-gs="guardar" ${G.guardando?'disabled':''}>${G.guardando?'Guardando…':f.id?'Guardar cambios':'Guardar compra'}</button>${f.id?'':'<button class="btn ghost" data-gs="guardarotro" '+(G.guardando?'disabled':'')+'>Guardar y cargar otra</button>'}<button type="button" class="btn ghost" data-gs="cerrar">Cancelar</button></div></form>`}
function vFormDes(){const f=G.form;
  return `<form class="panel gs-f des" id="gs-form" autocomplete="off"><div class="gs-fh"><b>${f.id?'Editar desembolso del cliente':'Desembolso del cliente'}</b><button type="button" class="rs-x" data-gs="cerrar" aria-label="Cerrar">✕</button></div>
   <div class="gs-g">
    <label>Fecha<input type="date" id="gd-fecha" value="${esc(f.fecha||hoyG())}" max="${hoyG()}"></label>
    <label>Monto (Gs)<input id="gd-monto" value="${f.monto!=null&&f.monto!==''?mil(num(f.monto)):''}" inputmode="numeric" placeholder="50.000.000" required></label>
    <label class="gs-w2">Concepto<input id="gd-conc" list="gd-lc" value="${esc(f.concepto||'')}" placeholder="Ej.: anticipo, pago del certificado N°1"></label>
    <label>Medio<select id="gd-medio">${MEDIOS.map(m=>`<option ${m===(f.medio||'Transferencia')?'selected':''}>${m}</option>`).join('')}</select></label>
    <label>N° de recibo o comprobante<input id="gd-rec" value="${esc(f.recibo||'')}" placeholder="Ej.: recibo 0045"></label>
    <label class="gs-w2">Nota (opcional)<input id="gd-nota" value="${esc(f.notas||'')}"></label>
    ${vComp(f,'Comprobante de la transferencia (opcional)')}
   </div><datalist id="gd-lc"><option value="Anticipo"><option value="Pago del certificado N°1"><option value="Pago del certificado N°2"><option value="Pago de adicionales"></datalist>
   <div class="bar"><button class="btn primary" data-gs="guardar" ${G.guardando?'disabled':''}>${G.guardando?'Guardando…':f.id?'Guardar cambios':'Guardar desembolso'}</button><button type="button" class="btn ghost" data-gs="cerrar">Cancelar</button></div></form>`}
function vComp(f,txt){return `<div class="gs-w2 gs-cp">${f.comprobante?`<span>Comprobante cargado</span><button type="button" class="btn sm ghost" data-gs="vercomp" data-path="${esc(f.comprobante)}">Ver</button><button type="button" class="btn sm ghost" data-gs="quitacomp">Quitar</button>`:f.archivo?`<span>${esc(f.archivo.name)}</span><button type="button" class="btn sm ghost" data-gs="quitacomp">Quitar</button>`:`<label class="btn sm gs-up">${txt}<input type="file" id="gs-file" accept="image/*,application/pdf"></label>`}</div>`}

function vista(){const o=OB();if(!o)return '<div class="panel" style="padding:16px">Elegí una obra.</div>';
  const F=filas();const L=filtradas();const ent=suma(F.filter(r=>r.k==='desem')),com=suma(F.filter(r=>r.k==='gasto')),con=suma(F.filter(r=>r.k==='contr'));const sal=ent-com-con;
  const meses=[...new Set(F.map(r=>mesDe(r.fecha)).filter(Boolean))].sort().reverse();
  const porCat=CAT.map(([k,v])=>[v,suma(G.lista.filter(g=>g.categoria===k))+(k==='contratistas'?con:0)]).filter(x=>x[1]>0).sort((a,b)=>b[1]-a[1]);const mx=porCat.length?porCat[0][1]:1;
  const signo=r=>r.k==='desem'?'+':'−';
  return `<div class="gs">
   <div class="gs-hd"><div><h2 style="margin:0">Caja de obra</h2><span class="sub">${esc(o.nombre)} · lo que entra y lo que sale · solo lo ve la dirección</span></div>
    <div class="bar" style="margin:0"><button class="btn primary" data-gs="nuevo">+ Compra</button><button class="btn" data-gs="nuevodes">+ Desembolso del cliente</button>${F.length?'<button class="btn ghost" data-gs="excel">Excel</button><button class="btn ghost" data-gs="pdf">PDF</button>':''}</div></div>
   ${G.err?`<div class="fo-err" role="alert"><b>Algo falló</b><span>${esc(G.err)}</span><button type="button" class="btn sm ghost" data-gs="okerr">Entendido</button></div>`:''}
   ${G.form?(G.form.k==='desem'?vFormDes():vFormGasto()):''}
   <div class="gs-k">
     <div class="panel"><span class="sub">Entró del cliente</span><b class="num o">Gs ${mil(ent)}</b><span class="sub">${G.des.length} desembolso${G.des.length===1?'':'s'}</span></div>
     <div class="panel"><span class="sub">Compras</span><b class="num">Gs ${mil(com)}</b><span class="sub">${G.lista.length} compra${G.lista.length===1?'':'s'}</span></div>
     <div class="panel"><span class="sub">Pagado a contratistas</span><b class="num">Gs ${mil(con)}</b><span class="sub">desde Contratistas</span></div>
     <div class="panel gs-sal ${sal<0?'neg':''}"><span class="sub">${sal<0?'Pusiste de más':'Saldo en caja'}</span><b class="num">Gs ${mil(Math.abs(sal))}</b><span class="sub">${sal<0?'salió más de lo que entró':'entró menos lo que salió'}</span></div>
   </div>
   ${porCat.length?`<div class="panel gs-cats"><span class="sub">En qué se gastó</span>${porCat.map(([v,m])=>`<div class="gs-cr"><span>${v}</span><i><em style="width:${m/mx*100}%"></em></i><b class="num">${mil(m)}</b></div>`).join('')}</div>`:''}
   ${F.length?`<div class="gs-seg" role="group" aria-label="Qué ver">${VER.map(([k,v])=>`<button type="button" data-gs="ver" data-v="${k}" aria-pressed="${G.ver===k}">${v}</button>`).join('')}</div>
    <div class="gs-fl"><label class="gs-lb">Mes<select id="gs-mes"><option value="todos">Todos</option>${meses.map(m=>`<option value="${m}" ${G.mes===m?'selected':''}>${mesTxt(m)}</option>`).join('')}</select></label>
     ${G.ver==='todo'||G.ver==='gastos'?`<label class="gs-lb">Tipo de compra<select id="gs-fcat"><option value="todas">Todos</option>${CAT.map(([k,v])=>`<option value="${k}" ${G.cat===k?'selected':''}>${v}</option>`).join('')}</select></label>`:''}
     <label class="gs-lb gs-qw">Buscar<input type="search" id="gs-q" value="${esc(G.q)}" placeholder="ítem, proveedor, factura o recibo"></label></div>`:''}
   ${G.cargando&&!F.length?'<p class="sub">Cargando…</p>':!F.length?`<div class="panel" style="padding:18px;display:flex;flex-direction:column;gap:8px;align-items:flex-start"><b>Todavía no hay movimientos en esta obra</b><span class="sub">Cargá cada compra (ítem, fecha, proveedor, factura y precio) y cada desembolso que te hace el cliente. Los pagos a contratistas aparecen solos desde Contratistas.</span><div class="bar" style="margin:0"><button class="btn primary" data-gs="nuevo">+ Primera compra</button><button class="btn" data-gs="nuevodes">+ Desembolso del cliente</button></div></div>`:
   `<div class="panel gs-tw"><table class="gs-t"><thead><tr><th>Fecha</th><th>Concepto</th><th>Proveedor / quién</th><th>Factura / recibo</th><th class="n">Cant. × P. unit.</th><th class="n">Monto</th><th></th></tr></thead><tbody>
     ${L.map(r=>`<tr class="gs-${r.k}"><td class="nw">${fch(r.fecha)}</td><td><b>${esc(r.item)}</b><span class="sub gs-c">${esc(r.sub)}${r.nota?' · '+esc(r.nota):''}</span></td><td>${esc(r.quien||'')}</td><td class="nw">${esc(r.doc||'')}${r.comp?` <button type="button" class="lnk" data-gs="vercomp" data-path="${esc(r.comp)}" aria-label="Ver comprobante">ver</button>`:''}</td>
       <td class="n nw">${r.cant!=null?q2(Number(r.cant))+' '+esc(r.uni||'')+(r.pu!=null?' × '+mil(r.pu):''):''}</td><td class="n nw gs-m"><b>${signo(r)} ${mil(r.total)}</b></td>
       <td class="nw gs-ac">${r.k==='contr'?'<button class="btn sm ghost" data-tab="contratistas">Ver</button>':G.del===r.id?`<button class="btn sm" style="background:var(--bad);color:#fff" data-gs="delsi" data-k="${r.k}" data-id="${r.id}">Borrar</button><button class="btn sm ghost" data-gs="delno">No</button>`:`<button class="btn sm ghost" data-gs="editar" data-k="${r.k}" data-id="${r.id}">Editar</button><button class="pry-q" data-gs="del" data-id="${r.id}" aria-label="Borrar">✕</button>`}</td></tr>`).join('')||'<tr><td colspan="7" class="sub">Nada con ese filtro.</td></tr>'}</tbody>
     <tfoot>${(()=>{const e=suma(L.filter(r=>r.k==='desem')),s=suma(L.filter(r=>r.k!=='desem'));return (e&&s?`<tr><td colspan="5">Entró</td><td class="n nw">+ ${mil(e)}</td><td></td></tr><tr><td colspan="5">Salió</td><td class="n nw">− ${mil(s)}</td><td></td></tr>`:'')+`<tr><td colspan="5"><b>${e&&s?'Saldo':e?'Total entrado':'Total salido'}</b> · ${L.length} movimiento${L.length===1?'':'s'}</td><td class="n nw"><b>${e&&s?(e-s<0?'− ':'')+mil(Math.abs(e-s)):mil(e||s)}</b></td><td></td></tr>`})()}</tfoot></table></div>`}
  </div>`}

function pintar(){const r=document.getElementById('gas-root');if(!r)return;const a=document.activeElement;const id=a&&a.id;const pos=a&&a.selectionStart;r.innerHTML=vista();
  if(id){const e=document.getElementById(id);if(e){e.focus();try{if(pos!=null)e.setSelectionRange(pos,pos)}catch(x){}}}}
const val=id=>{const e=document.getElementById(id);return e?e.value.trim():''};
function leerForm(){const f=G.form;if(f.k==='desem')Object.assign(f,{fecha:val('gd-fecha')||hoyG(),monto:num(val('gd-monto')),concepto:val('gd-conc'),medio:val('gd-medio'),recibo:val('gd-rec'),notas:val('gd-nota')});
  else Object.assign(f,{item:val('gs-item'),fecha:val('gs-fecha')||hoyG(),categoria:val('gs-cat')||'materiales',proveedor:val('gs-prov'),factura:val('gs-fac'),cantidad:num(val('gs-cant')),unidad:val('gs-uni'),precio:num(val('gs-pu')),total:num(val('gs-tot')),notas:val('gs-nota')});return f}
async function subirComp(f){if(!f.archivo)return f.comprobante||null;const p=`${G.oid}/${Date.now().toString(36)}-${String(f.archivo.name||'comprobante').normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^\w.\-]+/g,'_').slice(-60)}`;await window.GDB.subir(p,f.archivo);return p}
const msgErr=e=>/row-level|policy|403/i.test(e.message||'')?'Tu usuario no puede cargar movimientos en esta obra.':/relation|exist/i.test(e.message||'')?'Falta activar la tabla en Supabase.':'No se pudo guardar: '+(e.message||e);
async function guardar(otro){const f=leerForm();
  if(f.k==='desem'){if(!f.monto)return aviso('Poné el monto que pagó el cliente');G.guardando=true;pintar();
    try{const comp=await subirComp(f);const row={id:f.id,obra_id:G.oid,fecha:f.fecha,monto:Math.round(f.monto),concepto:f.concepto||null,medio:f.medio||null,recibo:f.recibo||null,notas:f.notas||null,comprobante:comp};
      const g=await window.GDB.des.save(row);const i=G.des.findIndex(x=>x.id===g.id);if(i>=0)G.des[i]=g;else G.des.push(g);aviso(f.id?'Desembolso actualizado':'Desembolso guardado');G.form=null}
    catch(e){G.err=msgErr(e)}G.guardando=false;return pintar()}
  if(!f.item)return aviso('Escribí qué se compró');
  let tot=f.total;if(tot==null&&f.cantidad!=null&&f.precio!=null)tot=f.cantidad*f.precio;if(tot==null)return aviso('Poné el total o la cantidad y el precio');
  if(f.precio==null&&f.cantidad)f.precio=tot/f.cantidad;
  G.guardando=true;pintar();
  try{const comp=await subirComp(f);
    const row={id:f.id,obra_id:G.oid,fecha:f.fecha,item:f.item,categoria:f.categoria,proveedor:f.proveedor||null,factura:f.factura||null,cantidad:f.cantidad,unidad:f.unidad||null,precio:f.precio!=null?Math.round(f.precio*100)/100:null,total:Math.round(tot),notas:f.notas||null,comprobante:comp};
    const g=await window.GDB.save(row);const i=G.lista.findIndex(x=>x.id===g.id);if(i>=0)G.lista[i]=g;else G.lista.push(g);
    aviso(f.id?'Compra actualizada':'Compra guardada');G.form=otro?{k:'gasto',fecha:f.fecha,categoria:f.categoria,proveedor:f.proveedor,factura:f.factura}:null}
  catch(e){G.err=msgErr(e)}
  G.guardando=false;pintar();if(G.form){const x=document.getElementById('gs-item');x&&x.focus()}}

/* ---------- exportar ---------- */
const filaX=r=>[r.fecha,r.k==='desem'?'Entrada':'Salida',r.item,r.sub,r.quien||'',r.doc||'',r.cant!=null?Number(r.cant):'',r.uni||'',r.pu!=null?Number(r.pu):'',r.k==='desem'?r.total:-r.total,r.nota||''];
async function excel(){await window.LIBS.cargar();const L=filtradas().slice().reverse();const o=OB();
  const rows=[['Fecha','Movimiento','Concepto','Tipo','Proveedor / quién','Factura / recibo','Cantidad','Unidad','Precio unit. (Gs)','Monto (Gs)','Nota']].concat(L.map(filaX));
  const e=suma(L.filter(r=>r.k==='desem')),s=suma(L.filter(r=>r.k!=='desem'));rows.push([]);rows.push(['','','','','','','','','Entró',e]);rows.push(['','','','','','','','','Salió',-s]);rows.push(['','','','','','','','','Saldo',e-s]);
  const ws=XLSX.utils.aoa_to_sheet(rows);ws['!cols']=[{wch:11},{wch:10},{wch:36},{wch:24},{wch:24},{wch:18},{wch:9},{wch:8},{wch:15},{wch:15},{wch:30}];
  const wb=XLSX.utils.book_new();XLSX.utils.book_append_sheet(wb,ws,'Caja de obra');XLSX.writeFile(wb,['Caja de obra',o?o.nombre:'',G.mes==='todos'?'':mesTxt(G.mes)].filter(Boolean).join(' ')+'.xlsx')}
async function pdf(){await window.LIBS.cargar();const K=window.PDFK;if(!K.ok())return;const L=filtradas().slice().reverse();const o=OB()||{};
  const doc=K.nuevo('landscape');doc.__etq=o;const e=suma(L.filter(r=>r.k==='desem')),s=suma(L.filter(r=>r.k!=='desem'));
  const y=K.titulo(doc,'CAJA DE OBRA',[['Obra:',o.nombre||''],['Cliente:',o.cliente||''],['Período:',G.mes==='todos'?'todos los meses':mesTxt(G.mes)],['Muestra:',VER.find(v=>v[0]===G.ver)[1]],['Emitido:',fch(hoyG())]]);
  K.tabla(doc,{startY:y,head:[['Fecha','Concepto','Proveedor / quién','Factura / recibo','Cantidad','P. unitario','Entra','Sale']],
    body:L.map(r=>[fch(r.fecha),r.item+(r.nota?' ('+r.nota+')':'')+'\n'+r.sub,r.quien||'',r.doc||'',r.cant!=null?q2(Number(r.cant))+' '+(r.uni||''):'',r.pu!=null?mil(r.pu):'',r.k==='desem'?mil(r.total):'',r.k==='desem'?'':mil(r.total)]),
    foot:[[{content:'TOTALES',colSpan:6,styles:{halign:'right'}},mil(e),mil(s)],[{content:'SALDO (entró menos salió)',colSpan:6,styles:{halign:'right'}},{content:(e-s<0?'− ':'')+mil(Math.abs(e-s)),colSpan:2,styles:{halign:'center'}}]],
    columnStyles:{0:{cellWidth:17},4:{halign:'right',cellWidth:22},5:{halign:'right',cellWidth:22},6:{halign:'right',cellWidth:26},7:{halign:'right',cellWidth:26}}});
  K.cerrar(doc,`Caja de obra ${o.nombre||''}`)}

document.addEventListener('click',async e=>{const t=e.target.closest('[data-gs]');if(!t||!document.getElementById('gas-root'))return;const a=t.dataset.gs;
  if(a==='nuevo'){G.form={k:'gasto',fecha:hoyG(),categoria:'materiales'};G.err=null;pintar();const x=document.getElementById('gs-item');x&&x.focus();return}
  if(a==='nuevodes'){G.form={k:'desem',fecha:hoyG(),medio:'Transferencia'};G.err=null;pintar();const x=document.getElementById('gd-monto');x&&x.focus();return}
  if(a==='ver'){G.ver=t.dataset.v;try{localStorage.setItem('caja_ver',G.ver)}catch(x){}return pintar()}
  if(a==='cerrar'){G.form=null;return pintar()}
  if(a==='okerr'){G.err=null;return pintar()}
  if(a==='guardar'||a==='guardarotro'){e.preventDefault();return guardar(a==='guardarotro')}
  if(a==='editar'){const k=t.dataset.k;const g=(k==='desem'?G.des:G.lista).find(x=>x.id===t.dataset.id);if(!g)return;G.form={...g,k};pintar();document.getElementById('gs-form').scrollIntoView({block:'start',behavior:'smooth'});return}
  if(a==='del'){G.del=t.dataset.id;return pintar()}
  if(a==='delno'){G.del=null;return pintar()}
  if(a==='delsi'){const k=t.dataset.k;const L=k==='desem'?G.des:G.lista;const g=L.find(x=>x.id===t.dataset.id);G.del=null;if(!g)return pintar();
    try{await (k==='desem'?window.GDB.des.del(g.id):window.GDB.del(g.id));if(g.comprobante)try{await window.GDB.borrarArch(g.comprobante)}catch(x){}
      if(k==='desem')G.des=G.des.filter(x=>x.id!==g.id);else G.lista=G.lista.filter(x=>x.id!==g.id);aviso('Borrado')}catch(x){G.err='No se pudo borrar'}return pintar()}
  if(a==='quitacomp'){if(G.form){leerForm();G.form.archivo=null;G.form.comprobante=null}return pintar()}
  if(a==='vercomp'){const w=window.open('','_blank');try{let u=await window.GDB.url(t.dataset.path);if(u&&u.startsWith('data:')){const b=await (await fetch(u)).blob();u=URL.createObjectURL(b)}if(w)w.location=u}catch(x){if(w)w.close();aviso('No se pudo abrir el comprobante')}return}
  if(a==='excel'){try{await excel()}catch(x){aviso('No se pudo armar el Excel')}return}
  if(a==='pdf'){try{await pdf()}catch(x){console.error(x);aviso('No se pudo armar el PDF')}return}
});
document.addEventListener('change',e=>{const t=e.target;if(!document.getElementById('gas-root'))return;
  if(t.id==='gs-file'){const f=t.files&&t.files[0];if(!f)return;if(f.size>10*1048576){aviso('El archivo pesa más de 10 MB');t.value='';return}leerForm();G.form.archivo=f;return pintar()}
  if(t.id==='gs-mes'){G.mes=t.value;return pintar()}
  if(t.id==='gs-fcat'){G.cat=t.value;return pintar()}});
document.addEventListener('input',e=>{const t=e.target;if(!document.getElementById('gas-root'))return;
  if(t.id==='gs-q'){G.q=t.value;return pintar()}
  if(t.id==='gs-cant'||t.id==='gs-pu'){const c=num(val('gs-cant')),p=num(val('gs-pu'));const tt=document.getElementById('gs-tot');if(tt&&c!=null&&p!=null)tt.value=mil(c*p)}});
document.addEventListener('submit',e=>{if(e.target.id==='gs-form'){e.preventDefault();guardar(false)}},true);

window.GASTOS={mount(){const o=OB();if(!o)return pintar();if(G.oid!==o.id){G.form=null;G.mes='todos';G.cat='todas';G.q='';G.lista=[];G.des=[];G.con=[];cargar(o.id)}else{pintar();cargar(o.id)}}};

const css=document.createElement('style');css.textContent=`
.gs{display:flex;flex-direction:column;gap:14px}.gs-hd{display:flex;justify-content:space-between;align-items:flex-end;gap:12px;flex-wrap:wrap}
.gs-k{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}.gs-k>.panel{padding:12px 14px;display:flex;flex-direction:column;gap:2px;min-width:0}.gs-k b{font-family:var(--f-display);font-size:26px;line-height:1.1}.gs-k b.o{color:var(--ok)}
.gs-sal{border:2px solid var(--ok)}.gs-sal b{color:var(--ok)}.gs-sal.neg{border-color:var(--bad)}.gs-sal.neg b{color:var(--bad)}
@media (max-width:860px){.gs-k{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}.gs-k b{font-size:21px}}
.gs-cats{padding:12px 14px;display:flex;flex-direction:column;gap:6px}.gs-cr{display:grid;grid-template-columns:minmax(0,10rem) minmax(0,1fr) auto;gap:8px;align-items:center;font-size:13.5px}.gs-cr i{height:8px;border-radius:99px;background:var(--line);overflow:hidden}.gs-cr em{display:block;height:100%;background:var(--accent,#f2b705);border-radius:99px}
.gs-seg{display:flex;gap:6px;flex-wrap:wrap}.gs-seg button{border:1px solid var(--line);background:var(--panel);color:var(--ink);border-radius:99px;padding:0 14px;min-height:38px;font:inherit;font-size:14px;font-weight:600;cursor:pointer}.gs-seg button[aria-pressed=true]{background:var(--ink);color:var(--panel);border-color:var(--ink)}
.gs-fl{display:flex;gap:10px;flex-wrap:wrap;align-items:flex-end}.gs-qw{flex:1;min-width:180px}.gs-qw input{width:100%}
.gs-lb{display:flex;flex-direction:column;gap:3px;font-size:12px;font-weight:600;color:var(--muted);text-transform:uppercase;letter-spacing:.03em}.gs-lb select,.gs-lb input{font:inherit;font-size:15px;text-transform:none;letter-spacing:0;font-weight:400;color:var(--ink);background:var(--panel);border:1px solid var(--line);border-radius:9px;padding:8px 10px;min-height:40px}
.gs-f{padding:14px;display:flex;flex-direction:column;gap:10px;border:2px solid var(--accent,#f2b705)}.gs-f.des{border-color:var(--ok)}.gs-fh{display:flex;justify-content:space-between;align-items:center}.gs-fh b{font-size:16px}
.gs-g{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}.gs-w2{grid-column:span 2}
@media (max-width:760px){.gs-g{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}}
.gs-g label{display:flex;flex-direction:column;gap:3px;font-size:12px;font-weight:600;color:var(--muted);text-transform:uppercase;letter-spacing:.03em}
.gs-g input,.gs-g select{font:inherit;font-size:15px;text-transform:none;letter-spacing:0;font-weight:400;color:var(--ink);background:var(--panel);border:1px solid var(--line);border-radius:9px;padding:9px 10px;min-width:0}
.gs-cp{display:flex;gap:8px;align-items:center;flex-wrap:wrap;font-size:14px}.gs-up{position:relative;overflow:hidden;cursor:pointer}.gs-up input{position:absolute;inset:0;opacity:0;cursor:pointer;font-size:0}
.gs-tw{overflow-x:auto;padding:0}.gs-t{width:100%;border-collapse:collapse;font-size:14px}.gs-t th{font-size:11.5px;text-transform:uppercase;letter-spacing:.04em;color:var(--muted);text-align:left;padding:9px 10px;border-bottom:2px solid var(--line);white-space:nowrap}
.gs-t td{padding:8px 10px;border-bottom:1px solid var(--line);vertical-align:top}.gs-t .n{text-align:right}.gs-t .nw{white-space:nowrap}.gs-t tfoot td{border-bottom:0;font-weight:600;padding-top:8px}
.gs-desem .gs-m b{color:var(--ok)}.gs-contr td:first-child{box-shadow:inset 3px 0 0 var(--line)}
.gs-c{display:block;font-size:12.5px}.gs-ac{display:flex;gap:4px;justify-content:flex-end}
@media (max-width:640px){.gs-t thead{display:none}.gs-t,.gs-t tbody,.gs-t tr,.gs-t td{display:block}.gs-t tbody tr{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:2px 10px;padding:10px 12px;border-bottom:1px solid var(--line)}
 .gs-t td{border:0;padding:0;min-width:0}.gs-t td:nth-child(1){grid-row:1;grid-column:1;color:var(--muted);font-size:13px}.gs-t td:nth-child(2){grid-row:1;grid-column:2;white-space:normal;overflow-wrap:anywhere}.gs-t td:nth-child(6){grid-row:1;grid-column:3}
 .gs-t td:nth-child(3),.gs-t td:nth-child(4),.gs-t td:nth-child(5){grid-column:2;font-size:13px;color:var(--muted);text-align:left!important;white-space:normal}.gs-t td:nth-child(3):empty,.gs-t td:nth-child(4):empty,.gs-t td:nth-child(5):empty{display:none}.gs-t td:nth-child(7){grid-column:3;grid-row:2 / span 3;align-self:end}
 .gs-contr td:first-child{box-shadow:none}.gs-t tfoot tr{display:flex;justify-content:space-between;padding:6px 12px}.gs-t tfoot td:last-child{display:none}}`;
document.head.appendChild(css);
})();

(function(){
/* ============ Resumen de obra: lo que el cliente necesita ver de un vistazo; el detalle se abre en ventanas ============ */
const RS={oid:undefined,cargando:false,D:null,ver:null,arg:null,soloAv:true,serie:'ej'};
const pctN=x=>isFinite(x)?Math.round(x*1000)/10:0;
const pct=x=>(isFinite(x)?(Math.round(x*1000)/10):0).toString().replace('.',',')+'%';
const mil=n=>{const a=Math.abs(n||0);if(a<1e6)return gs(a);const[e,d]=(a/1e6).toFixed(1).split('.');return gs(Number(e))+','+d+' M'};
const fdm=s=>s?`${s.slice(8,10)}/${s.slice(5,7)}`:'';
const fdma=s=>s?`${s.slice(8,10)}/${s.slice(5,7)}/${s.slice(0,4)}`:'';
const DSR=['dom','lun','mar','mié','jue','vie','sáb'];const fdia=s=>s?`${DSR[new Date(s+'T12:00:00').getDay()]} ${fdm(s)}`:'';
const MESR=['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'];
const hoyR=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const dias=(a,b)=>Math.round((new Date(b+'T12:00:00')-new Date(a+'T12:00:00'))/864e5);
const ve=m=>window.COL?window.COL.mods.includes(m):!window.CLI||window.CLI.mods.includes(m);
const q2r=x=>String(Math.round((x||0)*100)/100).replace('.',',');
const sinNum=r=>String(r||'').replace(/^\d+\.\s*/,'');
const cap=s=>{s=sinNum(s).toLowerCase();return s.charAt(0).toUpperCase()+s.slice(1)};

async function cargar(o){if(RS.cargando)return;RS.cargando=true;
  const t=async f=>{try{return await f()}catch(e){return null}};
  const [doc,con,ped,pla]=await Promise.all([ve('presupuesto')||ve('contratistas')?t(()=>window.PDB.get(o.id)):null,ve('contratistas')||!window.CLI?t(()=>window.CDB.list(o.id)):[],ve('materiales')?t(()=>window.MDB.list(o.id)):[],ve('planos')&&window.PLB?t(()=>window.PLB.list(o.id)):[]]);
  let A=null;try{if(doc&&doc.items&&doc.items.length&&window.PRES&&window.PRES.analizar)A=window.PRES.analizar(doc,con||[])}catch(e){console.error(e)}
  /* sin acceso a los certificados de contratistas: el avance visible es lo certificado al cliente */
  if(A&&!(con||[]).some(c=>(c.certs||[]).length)){A.ej=Math.max(A.ej,A.ce);A.curva.forEach(p=>p.ej=Math.max(p.ej,p.ce));A.rubros.forEach(r=>{r.ej=Math.max(r.ej,r.ce);r.items.forEach(i=>i.ej=Math.max(i.ej,i.ce))})}
  RS.D={obra:o,doc,con:con||[],ped:ped||[],pla:pla||[],A};RS.oid=o.id;RS.cargando=false;render()}

/* ---------- gráficos ---------- */
function anillo(f1,f2,tam){const r1=44,r2=33,c1=2*Math.PI*r1,c2=2*Math.PI*r2;const a=Math.max(0,Math.min(1,f1||0)),b=Math.max(0,Math.min(1,f2||0));
  return `<svg viewBox="0 0 110 110" width="${tam}" height="${tam}" class="rs-ring" role="img" aria-label="Avance de obra ${pct(a)}">
    <circle cx="55" cy="55" r="${r1}" class="tr"/><circle cx="55" cy="55" r="${r1}" class="a1" stroke-dasharray="${c1*a} ${c1}" transform="rotate(-90 55 55)"/>
    ${f2!=null?`<circle cx="55" cy="55" r="${r2}" class="tr t2"/><circle cx="55" cy="55" r="${r2}" class="a2" stroke-dasharray="${c2*b} ${c2}" transform="rotate(-90 55 55)"/>`:''}
    <text x="55" y="${f2!=null?58:60}" text-anchor="middle" class="rv">${Math.round(a*100)}<tspan class="rp">%</tspan></text></svg>`}
/* cronograma de la obra (si está cargado): línea estimada y situación */
function planCrono(A){const d=RS.D&&RS.D.doc;const C=d&&d.cronograma;if(!A||!C||!window.CRONO||!window.CRONO.hay(C))return null;const s=window.CRONO.situacion(A,C);return{f:f=>window.CRONO.planFecha(A,C,f),ini:s.ini,fin:s.fin}}
/* tarjeta de inicio: cómo va la obra según el cronograma (lo primero que ve el cliente) */
function cronoCard(A){const d=RS.D&&RS.D.doc;const C=d&&d.cronograma;if(!C||!window.CRONO||!window.CRONO.hay(C))return '';const s=window.CRONO.situacion(A,C);const t=A.tot||1;
  const est=Math.abs(s.atr)<=7?'ok':s.atr>0?'mal':'bien';const pp=Math.min(1,s.plan/t),pr=Math.min(1,s.ej/t);
  const tit=est==='ok'?'La obra va en tiempo':est==='mal'?`La obra va ${s.atr} días atrasada`:`La obra va ${-s.atr} días adelantada`;
  const nn=window.CRONO.nn;const ll=s.perd>0?(est!=='mal'&&s.atrO>7?`Contando ${nn(s.perd)} días perdidos por lluvia (sin la lluvia figurarían ${s.atrO} días de atraso)`:est==='mal'?`Además de ${nn(s.perd)} días perdidos por lluvia`:`Contando ${nn(s.perd)} días perdidos por lluvia`):'';
  const mm=n=>'Gs '+mil(n);
  let tit2=tit;let c2=`<span class="rs-cr2"><span class="rs-crb"><span>Debería ir</span><span class="rs-crt"><i class="p" style="width:${pp*100}%"></i></span><b>${pct(pp)}</b></span>
      <span class="rs-crb"><span>Va</span><span class="rs-crt"><i class="r" style="width:${pr*100}%"></i></span><b>${pct(pr)}</b></span></span>`;
  if(s.metodo==='rubros'){const R=s.rr;const L=R.atr.length?R.atr.slice(0,3):s.rub.filter(x=>x.est==='ok'||x.est==='bien').sort((a,b)=>b.deb-a.deb).slice(0,3);
    if(est==='ok'&&R.atr.length)tit2=`En tiempo · ${R.atr.length} rubro${R.atr.length>1?'s':''} atrasado${R.atr.length>1?'s':''}`;
    c2=L.length?`<span class="rs-cr2"><span class="sub">${R.atr.length?'Rubros más atrasados':'Rubros en marcha'}</span>${L.map(x=>`<span class="rs-crb rs-crr" title="Debería ir ${pct(x.deb)} · va ${pct(x.real)}"><span>${esc(x.nombre)}</span><span class="rs-crt"><i class="r" style="width:${Math.min(1,x.real)*100}%"></i><i class="m" style="left:${Math.min(1,x.deb)*100}%"></i></span><b class="${x.est==='mal'?'neg':''}">${x.est==='mal'?x.atr+' d':x.est==='bien'?'+'+(-x.atr)+' d':'al día'}</b></span>`).join('')}</span>`:`<span class="rs-cr2"><span class="sub">Todavía no hay rubros en marcha</span></span>`}
  return `<button class="panel rs-cron ${est}" data-rver="curva" aria-label="Ver cronograma y curva de avance">
    <span class="rs-cr1"><span class="rs-crd" aria-hidden="true"></span><span><span class="sub">Según el cronograma de obra</span><b>${tit2}</b><small>${s.finProy&&s.finProy!==(s.perd>0?s.finAj:s.fin)?`Fin estimado al ritmo actual ${fdma(s.finProy)} · plan ${fdma(s.fin)}`:`Fin previsto ${fdma(s.perd>0?s.finAj:s.fin)}${s.perd>0?' (corrido por lluvia)':''}`}</small>${ll?`<small class="rs-crll">${ll}</small>`:''}</span></span>
    ${c2}
    <span class="rs-cr3"><span class="sub">En ${s.mes.nombre}</span><span>Previsto <b>${mm(s.mes.plan)}</b></span><span>Ejecutado <b>${mm(s.mes.ej)}</b></span></span>
    <span class="rs-go">Ver curva ›</span></button><div class="rs-crx rs-crx1"><section class="panel rs-crxp"><div class="rs-crxh"><b>Próximas 3 semanas</b></div>${window.CRONO.vProx(A,C,4)}</section></div>`}
function sitCrono(A){const d=RS.D&&RS.D.doc;const C=d&&d.cronograma;if(!A||!C||!window.CRONO||!window.CRONO.hay(C))return '';const s=window.CRONO.situacion(A,C);const t=A.tot||1;
  const cl=Math.abs(s.atr)<=7?'ok':s.atr>0?'mal':'ok';const nn=window.CRONO.nn;return `<p class="rs-sit ${cl}"><b>${Math.abs(s.atr)<=7?'En tiempo según el cronograma'+(s.metodo==='rubros'&&s.rr.atr.length?` (${s.rr.atr.length} rubro${s.rr.atr.length>1?'s':''} atrasado${s.rr.atr.length>1?'s':''})`:''):s.atr>0?`${s.atr} días de atraso según el cronograma`:`${-s.atr} días adelantado según el cronograma`}</b> · ${s.metodo==='rubros'?`promedio de los rubros en marcha${s.rr.atr.length?' · el que más: '+esc(s.rr.atr[0].nombre)+' ('+s.rr.atr[0].atr+' días)':''}`:`hoy deberías llevar ${pct(s.plan/t)} y llevás ${pct(s.ej/t)}`}${s.perd>0?` · descontados ${nn(s.perd)} días de lluvia${cl!=='mal'&&s.atrO>7?` (sin la lluvia serían ${s.atrO} días de atraso)`:''}`:''}</p>`}
function curvaSVG(C,tot,big,pl){
  if(!C||C.length<2||!tot)return `<div class="rs-vacio">Todavía no hay certificados para dibujar la evolución.</div>`;
  const W=big?720:520,H=big?300:190,L=34,Rr=12,T=12,B=26;const hoyS=new Date().toISOString().slice(0,10);
  const t0=Math.min(new Date(C[0].f).getTime(),pl?new Date(pl.ini).getTime():Infinity),t1=Math.max(new Date(C[C.length-1].f).getTime(),t0+864e5,pl?new Date(big?pl.fin:hoyS).getTime():0);
  const PS=[];if(pl){for(let k=0;k<=60;k++){const f=new Date(t0+(t1-t0)*k/60).toISOString().slice(0,10);PS.push({f,v:pl.f(f)})}}
  const X=f=>L+(new Date(f).getTime()-t0)/(t1-t0)*(W-L-Rr),Y=v=>T+(1-Math.min(1,v/tot))*(H-T-B);
  const maxP=Math.max(...C.map(p=>Math.max(p.ej,p.ce)),...PS.map(p=>p.v))/tot;const paso=[0.01,0.02,0.05,0.1,0.2,0.25].find(x=>x*4>=maxP*1.08)||0.25;const top=Math.min(1,paso*Math.max(1,Math.ceil(maxP*1.08/paso)));const Yp=v=>T+(1-Math.min(top,v/tot)/top)*(H-T-B);
  const linea=k=>C.map((p,i)=>`${i?'L':'M'}${X(p.f).toFixed(1)},${Yp(p[k]).toFixed(1)}`).join(' ');
  const area=k=>linea(k)+` L${X(C[C.length-1].f).toFixed(1)},${H-B} L${X(C[0].f).toFixed(1)},${H-B} Z`;
  const ticks=[];for(let v=0;v<=top+1e-9;v+=paso)ticks.push(v/top*top);const meses=[];{const d=new Date(C[0].f+'T12:00:00');d.setDate(1);d.setMonth(d.getMonth()+1);while(d.getTime()<=t1){meses.push(d.toISOString().slice(0,10));d.setMonth(d.getMonth()+1)}}
  const xt=(meses.length>=2?meses:[new Date(t0).toISOString().slice(0,10),new Date(t1).toISOString().slice(0,10)]);
  return `<svg viewBox="0 0 ${W} ${H}" class="rs-curva" data-curva='${JSON.stringify(C.map(p=>[p.f,p.ej/tot,p.ce/tot]))}' data-geo="${L},${Rr},${T},${B},${t0},${t1},${top},${W},${H}" role="img" aria-label="Evolución del avance de obra">
    ${ticks.map(v=>`<line x1="${L}" x2="${W-Rr}" y1="${Yp(v*tot)}" y2="${Yp(v*tot)}" class="gr"/><text x="${L-6}" y="${Yp(v*tot)+4}" text-anchor="end" class="ax">${Math.round(v*100)}%</text>`).join('')}
    ${xt.map((f,i)=>`<text x="${X(f)}" y="${H-8}" text-anchor="${meses.length>=2?'middle':i?'end':'start'}" class="ax">${meses.length>=2?MESR[+f.slice(5,7)-1]:fdm(f)}</text>`).join('')}
    <path d="${area('ej')}" class="ar"/>${PS.length?`<path d="${PS.map((p,i)=>`${i?'L':'M'}${X(p.f).toFixed(1)},${Yp(p.v).toFixed(1)}`).join(' ')}" class="l3"/>`:''}<path d="${linea('ce')}" class="l2"/><path d="${linea('ej')}" class="l1"/>
    ${pl&&!big?'':pl?`<line x1="${X(hoyS)}" x2="${X(hoyS)}" y1="${T}" y2="${H-B}" class="hy"/>`:''}
    ${C.map(p=>`<circle cx="${X(p.f).toFixed(1)}" cy="${Yp(p.ej).toFixed(1)}" r="${big?3.5:2.8}" class="p1"/>`).join('')}
    <line class="gu" x1="0" x2="0" y1="${T}" y2="${H-B}" style="display:none"/><circle class="gp" r="5" style="display:none"/>
  </svg><div class="rs-tt" style="display:none"></div>`}
function barraR(r,tot){const fe=r.tot?r.ej/r.tot:0,fc=r.tot?r.ce/r.tot:0;
  return `<button class="rs-rb" data-rver="rubro" data-k="${esc(r.k)}"><span class="rs-rn">${esc(cap(r.nombre))}</span>
    <span class="rs-tr"><i style="width:${Math.min(100,fe*100)}%"></i>${fc>0.001?`<b style="left:${Math.min(100,fc*100)}%" title="Certificado ${pct(fc)}"></b>`:''}</span><span class="rs-rp">${pct(fe)}</span></button>`}

/* ---------- ventanas ---------- */
function ventana(){if(!RS.ver)return '';const D=RS.D,A=D.A;let t='',h='',ancho=false;
  if(RS.ver==='ayuda'){t='Cómo leer esta pantalla';h=`<div class="rs-ay">
    <div><span class="rs-sw a1"></span><div><b>Avance de obra</b><p>Lo que ya está hecho en la obra, medido por los certificados semanales de cada contratista y valorizado con el presupuesto. Es el número grande.</p></div></div>
    ${ve('presupuesto')?`<div><span class="rs-sw a2"></span><div><b>Certificado al cliente</b><p>Lo que ya se le facturó al cliente como avance. Puede ir un poco por detrás del avance de obra hasta que se emite el próximo certificado.</p></div></div>`:''}
    <div><span class="rs-sw a3"></span><div><b>Barras por rubro</b><p>Cada rubro del presupuesto (excavación, mampostería, techo…). La barra llena es lo hecho; la marca vertical es lo certificado. Tocá un rubro para ver ítem por ítem.</p></div></div>
    <div><span class="rs-sw a4">↗</span><div><b>Evolución</b><p>Cómo fue creciendo el avance semana a semana. Pasá el dedo o el mouse por la curva para ver cada fecha.</p></div></div>
    <p class="sub">Todo lo que ves es de solo lectura y se actualiza cada vez que se carga un certificado.</p></div>`}
  else if(RS.ver==='curva'&&A){t='Evolución de la obra';ancho=true;const C=A.curva;
    const pl=planCrono(A);h=`<div class="rs-leg"><span><i class="k1"></i>Avance de obra</span>${ve('presupuesto')?'<span><i class="k2"></i>Certificado al cliente</span>':''}${pl?'<span><i class="k3"></i>Cronograma</span>':''}</div>${sitCrono(A)}<div class="rs-chart big">${curvaSVG(C,A.tot,true,pl)}</div>
    <div class="tw"><table><thead><tr><th>Semana al</th><th class="n">Avance de obra</th><th class="n">En la semana</th>${ve('presupuesto')?'<th class="n">Certificado</th>':''}</tr></thead><tbody>
    ${C.slice().reverse().map((p,i,a)=>{const prev=a[i+1];return `<tr><td>${fdia(p.f)}</td><td class="n">${pct(p.ej/A.tot)}</td><td class="n">${prev?'+'+pct((p.ej-prev.ej)/A.tot):'—'}</td>${ve('presupuesto')?`<td class="n">${pct(p.ce/A.tot)}</td>`:''}</tr>`}).join('')}</tbody></table></div>`}
  else if(RS.ver==='avance'&&A){const C=RS.D.doc&&RS.D.doc.cronograma;if(!C||!window.CRONO||!window.CRONO.hay(C)){RS.ver='rubros';return ventana()}
    t='Avance de obra';ancho=true;const CR=window.CRONO;const s=CR.situacion(A,C);const tt=A.tot||1;const est=Math.abs(s.atr)<=7?'ok':s.atr>0?'mal':'bien';
    const RL=s.rub||CR.porRubro(A,C);const ord={mal:0,ok:1,bien:2,term:3,nada:4,excl:5};const vis=RL.filter(x=>x.est!=='excl').sort((a,b)=>ord[a.est]-ord[b.est]||(a.est==='mal'?b.atr-a.atr:a.pi-b.pi));
    const chip=x=>x.est==='mal'?['mal',`${x.atr} días atrasado`]:x.est==='ok'?['ok','En tiempo']:x.est==='bien'?['ok',`${-x.atr} días adelantado`]:x.est==='nada'?['nada','Todavía no empieza']:x.atr>7?['mal','Terminado tarde']:['ok','Terminado'];
    const nAtr=vis.filter(x=>x.est==='mal').length,nMar=vis.filter(x=>['mal','ok','bien'].includes(x.est)).length,nTer=vis.filter(x=>x.est==='term').length;
    const N=CR.notasDe(C);const nn=CR.nn;
    h=`<div class="av-top ${est}"><div class="av-est"><span class="sub">Según el cronograma</span><b>${est==='ok'?'La obra va en tiempo':est==='mal'?`Va ${s.atr} días atrasada`:`Va ${-s.atr} días adelantada`}</b>
        <span class="sub">Fin estimado <b>${fdma(s.finProy||s.fin)}</b> · plan ${fdma(s.fin)}${s.perd>0?` · ${nn(s.perd)} días de lluvia descontados`:''}</span></div>
      <div class="av-bars"><span class="rs-crb"><span>Debería ir</span><span class="rs-crt"><i class="p" style="width:${Math.min(1,s.plan/tt)*100}%"></i></span><b>${pct(Math.min(1,s.plan/tt))}</b></span>
        <span class="rs-crb"><span>Va</span><span class="rs-crt"><i class="r" style="width:${Math.min(1,s.ej/tt)*100}%"></i></span><b>${pct(Math.min(1,s.ej/tt))}</b></span></div></div>
      <div class="av-kpi"><div><b>${nMar}</b><span>rubros en marcha</span></div><div class="${nAtr?'mal':''}"><b>${nAtr}</b><span>atrasados</span></div><div><b>${nTer}</b><span>terminados</span></div><div><b>${vis.length-nMar-nTer}</b><span>por empezar</span></div></div>
      <div class="rs-leg"><span><i class="k1"></i>Avance de obra</span><span><i class="k3"></i>Cronograma</span></div><div class="rs-chart big">${curvaSVG(A.curva,A.tot,true,planCrono(A))}</div>
      <h4 class="av-h">Rubro por rubro <span class="sub">tocá uno para ver sus ítems</span></h4>
      <div class="av-rl">${(()=>{const fila=x=>{const c=chip(x);return `<button class="av-r" data-rver="rubro" data-k="${esc(x.k)}"><span class="av-rn">${esc(cap(x.nombre))}</span><span class="rs-crt" title="Debería ir ${pct(x.deb)} · va ${pct(x.real)}"><i class="r" style="width:${Math.min(1,x.real)*100}%"></i>${x.deb>0?`<i class="m" style="left:${Math.min(1,x.deb)*100}%"></i>`:''}</span><span class="av-rp">${pct(x.real)}</span><span class="cr-st ${c[0]}">${c[1]}</span></button>`};const ya=vis.filter(x=>x.est!=='nada'),pe=vis.filter(x=>x.est==='nada');
        return ya.map(fila).join('')+(pe.length?`<details class="av-pe"><summary>${pe.length} rubro${pe.length>1?'s':''} todavía no empieza${pe.length>1?'n':''} <span class="sub">· ver</span></summary>${pe.map(fila).join('')}</details>`:'')})()}</div>
      <p class="sub" style="margin:4px 0 0">Barra = lo hecho · rayita = dónde debería estar hoy según el cronograma.</p>
      <section><h4 class="av-h">Próximas 3 semanas</h4>${CR.vProx(A,C)}</section>
      <div class="bar" style="margin-top:6px"><button class="btn sm" data-rver="curva">Semana a semana</button><button class="btn sm ghost" data-rver="rubros">Avance por rubro (solo %)</button></div>`}
  else if(RS.ver==='diario'){const C=RS.D.doc&&RS.D.doc.cronograma;const N=window.CRONO?window.CRONO.notasDe(C):[];t='Diario de obra';ancho=true;
    h=`<p class="sub" style="margin-top:0"><button class="lnk" data-rver="avance">‹ Volver al avance</button></p><div class="av-dia">${N.map(n=>window.CRONO.vNota(n,false)).join('')||'<p class="sub">Todavía no hay notas de obra.</p>'}</div>`}
  else if(RS.ver==='rubros'&&A){t='Avance por rubro';ancho=true;
    h=`<p class="sub" style="margin-top:0">Tocá un rubro para ver el detalle de sus ítems. ${ve('presupuesto')?'La marca vertical es lo certificado al cliente.':''}</p><div class="rs-rl">${A.rubros.map(r=>barraR(r,A.tot)).join('')}</div>`}
  else if(RS.ver==='rubro'&&A){const r=A.rubros.find(x=>x.k===RS.arg);if(!r){RS.ver=null;return ''}ancho=true;t=cap(r.nombre);
    const its=r.items.filter(i=>!RS.soloAv||i.ej>0);let ls=null;
    const hcr=RS.D.doc&&RS.D.doc.cronograma&&window.CRONO&&window.CRONO.hay(RS.D.doc.cronograma);
    h=`${hcr?'<p class="sub" style="margin:0 0 8px"><button class="lnk" data-rver="avance">‹ Volver al avance de obra</button></p>':''}<div class="rs-rh">${anillo(r.tot?r.ej/r.tot:0,ve('presupuesto')?(r.tot?r.ce/r.tot:0):null,92)}<div><div class="sub">Rubro ${esc(r.k)} · ${r.items.length} ítems</div><b class="rs-big">${pct(r.tot?r.ej/r.tot:0)} hecho</b>
      ${ve('presupuesto')?`<div class="sub">Certificado ${pct(r.tot?r.ce/r.tot:0)} · ${mil(r.tot)} Gs en el presupuesto (${pct(A.tot?r.tot/A.tot:0)} de la obra)</div>`:''}</div></div>
      <label class="rs-chk"><input type="checkbox" data-rsolo ${RS.soloAv?'checked':''}> Mostrar solo ítems con avance</label>
      <div class="rs-its">${its.map(i=>{const f=i.cant?i.ej/i.cant:0;const s=i.sector&&i.sector!==ls?`<div class="rs-sec">${esc(i.sector)}</div>`:'';ls=i.sector||ls;
        return `${s}<div class="rs-it"><div class="rs-itt"><span class="num">${esc(i.n)}</span> ${esc(i.desc)}</div><div class="rs-itb"><span class="rs-tr sm ${f>=1?'ok':''}"><i style="width:${Math.min(100,f*100)}%"></i></span><span class="sub">${f>=1?'Terminado':`${q2r(i.ej)} de ${q2r(i.cant)} ${esc(i.unidad)}`}</span><b>${pct(f)}</b></div></div>`}).join('')||'<p class="sub">Este rubro todavía no tiene avance.</p>'}</div>`}
  else if(RS.ver==='semana'&&A&&A.semana){const s=A.semana;t=`Lo que avanzó del ${fdia(s.desde)} al ${fdia(s.hasta)}`;
    h=s.rubros.length?`<p class="sub" style="margin-top:0">En ese período la obra avanzó <b>${pct(s.total/A.tot)}</b> en total. Por rubro (cuánto avanzó cada rubro sobre su propio total):</p>
      <div class="rs-rl">${s.rubros.map(x=>`<button class="rs-rb" data-rver="rubro" data-k="${esc(x.k)}"><span class="rs-rn">${esc(cap(x.nombre))}</span><span class="rs-tr"><i style="width:${Math.min(100,x.pct*100)}%"></i></span><span class="rs-rp">+${pct(x.pct)}</span></button>`).join('')}</div>`:'<p>En el último período no hubo avance medido.</p>'}
  else if(RS.ver==='pagos'&&A){t='Certificados al cliente';const c=A.certs;let ac=A.base;
    h=`<div class="rs-kv"><div><small>Presupuesto</small><b>${mil(A.tot)}</b></div><div><small>Certificado</small><b>${mil(A.ce)}</b></div><div><small>Saldo</small><b>${mil(A.tot-A.ce)}</b></div></div>
    <div class="rs-stack"><i style="width:${A.tot?A.ce/A.tot*100:0}%"></i></div>
    <div class="tw"><table><thead><tr><th>N°</th><th>Período</th><th class="n">Monto</th><th class="n">Acumulado</th></tr></thead><tbody>
    ${A.base?`<tr><td>—</td><td>Avance anterior a la app</td><td class="n">${gs(A.base)}</td><td class="n">${gs(A.base)}</td></tr>`:''}
    ${c.map(x=>{ac+=x.monto;return `<tr class="rs-trc" data-rver="cert" data-k="${x.n}"><td class="num">${x.n}</td><td><button type="button" class="rs-lk" data-rver="cert" data-k="${x.n}">${x.desde?fdma(x.desde)+' al ':''}${fdma(x.hasta)} <span aria-hidden="true">›</span></button></td><td class="n">${gs(x.monto)}</td><td class="n">${gs(ac)} <span class="sub">${pct(A.tot?ac/A.tot:0)}</span></td></tr>`}).join('')||'<tr><td colspan="4" class="sub">Todavía no se emitió ningún certificado.</td></tr>'}</tbody></table></div>
    <p class="sub">Tocá un certificado para ver qué se certificó y bajar su PDF.</p>`}
  else if(RS.ver==='cert'&&A&&D.doc){const n=Number(RS.arg);const x=A.certs.find(y=>y.n===n);const cd=(D.doc.certs||[]).find(y=>y.n===n);
    if(!x||!cd){RS.ver='pagos';return ventana()}
    t=`Certificado N°${n}`;let ac=A.base;for(const y of A.certs){ac+=y.monto;if(y.n===n)break}
    const pu=i=>((Number(i.mat)||0)+(Number(i.mo)||0))*(D.doc.indice||1);const G=[];let lr=null;
    for(const i of D.doc.items||[]){const q=Number((cd.pres||{})[i.id]||0);if(!q)continue;if(i.rubro!==lr){G.push({r:i.rubro,its:[],tot:0});lr=i.rubro}const g=G[G.length-1];const m=q*pu(i);g.its.push({i,q,m});g.tot+=m}
    const q2=v=>(Math.round(v*100)/100).toString().replace('.',',');
    h=`<p class="sub" style="margin-top:0"><button class="lnk" data-rver="pagos">‹ Volver a los certificados</button></p>
    <div class="rs-kv"><div><small>Período</small><b style="font-size:15px">${x.desde?fdma(x.desde)+' al ':''}${fdma(x.hasta)}</b></div><div><small>Monto de este certificado</small><b>${mil(x.monto)}</b></div><div><small>Acumulado</small><b>${mil(ac)} <span class="sub" style="font-size:13px">${pct(A.tot?ac/A.tot:0)}</span></b></div></div>
    <div class="bar"><button type="button" class="btn primary" data-rpdf="${n}">Descargar PDF del certificado</button></div>
    ${G.length?G.map(g=>`<section class="rs-cg"><div class="rs-cgh"><b>${esc(cap(g.r))}</b><span class="num">${gs(g.tot)}</span></div><ul class="rs-cl">${g.its.map(({i,q,m})=>`<li><span>${esc(i.desc||'')}</span><span class="rs-clq"><span class="sub">${q2(q)} ${esc(i.unidad||'')}</span><b class="num">${gs(m)}</b></span></li>`).join('')}</ul></section>`).join(''):'<p class="sub">Este certificado no tiene ítems cargados.</p>'}`}
  else if(RS.ver==='planos'){t='Planos';const L=D.pla.slice().sort((a,b)=>(b.creado||'').localeCompare(a.creado||''));const cats=[...new Set(L.map(p=>p.categoria||'Otros'))];
    h=L.length?cats.map(c=>`<div class="rs-sec">${esc(c)}</div>${L.filter(p=>(p.categoria||'Otros')===c).map(p=>`<button class="rs-row" data-rplano="${p.id}"><span class="rs-ico">PDF</span><span><b>${esc(p.nombre)}</b><span class="sub">${p.revision?'Rev. '+esc(p.revision)+' · ':''}subido ${fdma((p.creado||'').slice(0,10))}</span></span><span class="rs-go">Abrir ›</span></button>`).join('')}`).join(''):'<p>Todavía no hay planos cargados.</p>'}
  else if(RS.ver==='materiales'){t='Pedidos de materiales';const P=D.ped.slice().sort((a,b)=>(b.fecha||'').localeCompare(a.fecha||'')||(b.numero||0)-(a.numero||0));
    h=P.length?P.map(p=>{const e=estPed(p);return `<details class="rs-ped"><summary><span class="rs-est ${e[0]}">${e[1]}</span><span><b>Pedido N° ${esc(p.numero)}</b> <span class="sub">${fdma(p.fecha)}${p.ref?' · '+esc(p.ref):''}</span></span><span class="sub">${(p.items||[]).length} ítems</span></summary>
      <ul>${(p.items||[]).map(i=>{const r=i.rec||null;const q=v=>String(Math.round((Number(v)||0)*100)/100).replace('.',',');
        const e=!r?'pend':(!i.cant||r.cant==null||Number(r.cant)>=Number(i.cant))?'ok':Number(r.cant)>0?'par':'pend';
        const lle=!r?0:r.cant==null?Number(i.cant)||0:Number(r.cant)||0;const fal=Math.max(0,(Number(i.cant)||0)-lle);const ud=esc(i.ud||'');
        const est=e==='ok'?`<span class="rs-pq ok">Llegó ${q(lle)} ${ud}${r&&r.fecha?' · '+fdma(r.fecha):''}</span>`:e==='par'?`<span class="rs-pq par">Llegaron ${q(lle)} de ${q(i.cant)} ${ud} · faltan ${q(fal)}${r&&r.fecha?' · '+fdma(r.fecha):''}</span>`:`<span class="rs-pq pend">${r?'No llegó':'Todavía no llegó'} · ${q(i.cant)} ${ud} pedidos</span>`;
        return `<li class="rs-pi ${e}"><span class="rs-pm" aria-hidden="true">${e==='ok'?'✓':e==='par'?'!':'○'}</span><span class="rs-pd"><span>${esc(i.desc)}</span>${est}${r&&r.obs&&e!=='ok'?`<span class="rs-pw"><b>Motivo:</b> ${esc(r.obs)}</span>`:r&&r.obs?`<span class="rs-pw">${esc(r.obs)}</span>`:''}</span></li>`}).join('')}</ul></details>`}).join(''):'<p>Todavía no hay pedidos.</p>'}
  else if(RS.ver==='novedades'){t='Novedades';const N=novedades();h=N.length?N.map(x=>`<button class="rs-nv" data-rver="${x.v}"><span class="rs-ni">${x.ic}</span><span><b>${esc(x.t)}</b><span class="sub">${fdia(x.f)}${x.s?' · '+esc(x.s):''}</span></span><span class="rs-go">›</span></button>`).join(''):'<p>Todavía no hay novedades.</p>'}
  else if(RS.ver==='contratistas'){t='Contratistas';h=D.con.length?D.con.map(c=>{const r=resC(c);return `<div class="rs-con">${anillo(r.f,null,64)}<div><b>${esc(c.nombre)}</b><div class="sub">${esc(c.tipo||'')}</div><div class="sub">${r.n} certificado${r.n===1?'':'s'}${r.ult?' · último al '+fdma(r.ult):''}</div></div></div>`}).join(''):'<p>No hay contratistas cargados.</p>'}
  if(!t)return '';
  return `<div class="rs-ov" data-rcerrar></div><div class="rs-win ${ancho?'ancho':''}" role="dialog" aria-modal="true" aria-label="${esc(t)}"><div class="rs-wh"><b>${esc(t)}</b><button class="rs-x" data-rcerrar aria-label="Cerrar">✕</button></div><div class="rs-wc">${h}</div></div>`}
function estPed(p){const its=p.items||[];if(!its.length)return['pend','Vacío'];const ok=its.filter(i=>i.rec&&(i.rec.cant==null||Number(i.rec.cant)>=Number(i.cant))).length;
  return ok===its.length?['ok','Llegó todo']:ok||its.some(i=>i.rec&&Number(i.rec.cant)>0)?['par','Llegó parte']:['pend','En camino']}
function resC(c){const I=Object.fromEntries((c.items||[]).map(i=>[i.id,i]));const tot=(c.items||[]).filter(i=>i.sec==='ORIG').reduce((s,i)=>s+i.cant*i.pu,0);let ce=0;
  (c.certs||[]).forEach(x=>Object.entries(x.pres||{}).forEach(([k,v])=>{const i=I[k];if(i&&i.sec==='ORIG')ce+=v*i.pu}));const cs=c.certs||[];
  return{f:tot?ce/tot:0,n:cs.length,ult:cs.length?(cs[cs.length-1].hasta||cs[cs.length-1].fecha||''):''}}

/* ---------- accesos: una tarjeta por sección, con ícono y un dato vivo ---------- */
const ICO={
 avance:'<path d="M5 20V10M12 20V4M19 20v-7"/><path d="M3 20h18"/>',
 presupuesto:'<circle cx="12" cy="12" r="9"/><path d="M15 9.2c-.6-1-1.7-1.6-3-1.6-1.7 0-3 1-3 2.3s1.2 1.9 3 2.2 3 .9 3 2.3-1.3 2.3-3 2.3c-1.4 0-2.5-.6-3.1-1.7M12 6v1.6M12 16.7V18"/>',
 certificados:'<path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4M10 12h5M10 16h5"/>',
 planos:'<path d="M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3z"/><path d="M9 3v15M15 6v15"/>',
 materiales:'<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M12 12l8-4.5M12 12v9M12 12L4 7.5"/>',
 contratistas:'<path d="M4 15a8 8 0 0116 0v2H4z"/><path d="M9 10V7a3 3 0 016 0v3M2 17h20"/>',
 novedades:'<path d="M6 16V11a6 6 0 0112 0v5l2 2H4z"/><path d="M10 20a2 2 0 004 0"/>',
 personal:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0113 0"/><circle cx="17.5" cy="9" r="2.5"/><path d="M16 14.5a5 5 0 016 5"/>',
 tareas:'<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8l1.5 1.5L12 7M8 14l1.5 1.5L12 13M14 8.5h3M14 14.5h3"/>',
 gastos:'<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6M9 16h3"/>',
 aprob:'<path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
 ot:'<path d="M9 4h6v3H9z"/><path d="M7 5H5v16h14V5h-2"/><path d="M8.5 13l2.5 2.5 4.5-5"/>'};
const icono=k=>`<svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICO[k]||''}</svg>`;
function accesos(){const D=RS.D,A=D.A;const L=[];const ap=window.APROB?window.APROB.resumen(D.obra.id):null;
  if(ap&&ap.total&&(!window.CLI||window.CLI.aprobador))L.push(['aprob',window.CLI?'Por aprobar':'Aprobaciones del cliente',window.CLI?'Certificados y pedidos que esperan tu verificación.':'Lo que el cliente aprobó, observó o tiene pendiente.',window.CLI?(ap.pend?`${ap.pend} pendiente${ap.pend>1?'s':''}`:'Todo al día'):`${ap.pend} esperando · ${ap.obs} observado${ap.obs===1?'':'s'}`,{apb:1},window.CLI?ap.pend:ap.obs]);const pe=D.ped.map(estPed);const enC=pe.filter(x=>x[0]!=='ok').length;const N=novedades();
  if(A){const C=RS.D.doc&&RS.D.doc.cronograma;const hc=C&&window.CRONO&&window.CRONO.hay(C);let dato=`${pct(A.tot?A.ej/A.tot:0)} hecho`;
    if(hc){const s=window.CRONO.situacion(A,C);dato+=Math.abs(s.atr)<=7?' · en tiempo':s.atr>0?` · ${s.atr} d de atraso`:` · ${-s.atr} d adelantada`}
    L.push(['avance','Avance de obra',hc?'Cómo vamos contra el cronograma, rubro por rubro.':'Etapas, rubros y estado general de la obra.',dato,{ver:hc?'avance':'rubros'}])}
  if(ve('presupuesto')&&A)L.push(['presupuesto','Presupuesto','Montos por rubro, materiales y mano de obra.',`${mil(A.tot)} Gs`,{tab:'presupuesto'}]);
  if(ve('presupuesto')&&A)L.push(['certificados','Certificados','Lo certificado, lo pagado y el saldo de la obra.',`${A.certs.length} emitido${A.certs.length===1?'':'s'} · ${pct(A.tot?A.ce/A.tot:0)}`,{ver:'pagos'}]);
  if(ve('planos'))L.push(['planos','Planos','Arquitectura, estructura e instalaciones para ver o descargar.',D.pla.length?`${D.pla.length} plano${D.pla.length===1?'':'s'}`:'Sin planos aún',{tab:'planos'}]);
  if(ve('materiales'))L.push(['materiales','Compras y materiales','Pedidos, lo que llegó y lo que falta en obra.',D.ped.length?`${D.ped.length} pedidos · ${enC?enC+' en camino':'todo recibido'}`:'Sin pedidos aún',{tab:'materiales'}]);
  if(ve('contratistas'))L.push(['contratistas','Contratistas','Quién trabaja en la obra y cuánto lleva cada uno.',D.con.length?`${D.con.length} contratista${D.con.length===1?'':'s'}`:'Sin contratistas',{tab:'contratistas'}]);
  if(!window.CLI){if(ve('personal'))L.push(['personal','Personal en obra','Asistencia diaria, planilla y liquidación semanal.','Cargar asistencia',{tab:S.lastP||'cargar'}]);
    if(!window.CLI&&!window.COL)L.push(['gastos','Caja de obra','Desembolsos del cliente, compras y pagos a contratistas.','Ver la caja',{tab:'gastos'}]);
    if(ve('tareas'))L.push(['tareas','Tareas','Pendientes de la obra en lista, tablero o calendario.','Ver pendientes',{tab:'tareas'}]);
    if(ve('personal'))L.push(['ot','Órdenes de trabajo','OT para el ingreso de personal al shopping.','Nueva OT',{tab:'ot'}])}
  L.push(['novedades','Novedades','Todo lo último que pasó en la obra, en orden.',N.length?`Última: ${fdia(N[0].f)}`:'Sin novedades',{ver:'novedades'}]);
  return `<div class="rs-acc">${L.map(([k,t,d,v,go,alerta])=>`<button class="rs-ac ${alerta?'alerta':''}" ${go.apb?'data-apbopen':go.tab?`data-rtab="${go.tab}"`:`data-rver="${go.ver}"`}>${alerta?`<span class="rs-badge">${alerta}</span>`:''}<span class="rs-ai">${icono(k)}</span><b class="rs-at">${t}</b><span class="rs-ad">${d}</span><span class="rs-av">${esc(v)}</span></button>`).join('')}</div>`}

/* ---------- pantalla ---------- */
function novedades(){const D=RS.D,A=D.A,N=[];
  if(A&&ve('presupuesto'))A.certs.forEach(c=>N.push({f:c.hasta,ic:'＄',t:`Certificado N° ${c.n} al cliente`,s:`${gs(c.monto)} Gs`,v:'pagos'}));
  if(A&&A.curva.length>1){const C=A.curva;for(let i=Math.max(1,C.length-4);i<C.length;i++){const d=(C[i].ej-C[i-1].ej)/A.tot;if(d>0.0005)N.push({f:C[i].f,ic:'▲',t:`La obra avanzó ${pct(d)}`,s:`semana al ${fdia(C[i].f)}`,v:i===C.length-1&&A.semana?'semana':'curva'})}}
  D.pla.forEach(p=>N.push({f:(p.creado||'').slice(0,10),ic:'▤',t:`Plano: ${p.nombre}`,s:p.categoria||'',v:'planos'}));
  D.ped.forEach(p=>{const r=(p.items||[]).map(i=>i.rec&&i.rec.fecha).filter(Boolean).sort().pop();if(r)N.push({f:r,ic:'▣',t:`Llegaron materiales del pedido N° ${p.numero}`,s:p.ref||'',v:'materiales'})});
  return N.filter(x=>x.f).sort((a,b)=>b.f.localeCompare(a.f))}
function render(){
  const root=document.getElementById('rs-root');if(!root)return;
  const o=window.ASIS_OBRA&&window.ASIS_OBRA();if(!o){root.innerHTML='<div class="panel" style="padding:16px">Elegí una obra.</div>';return}
  if(o.id!==RS.oid||RS.refrescar){RS.refrescar=false;if(!RS.D||RS.D.obra.id!==o.id)root.innerHTML='<p class="sub">Preparando el resumen de la obra…</p>';cargar(o);return}
  const D=RS.D,A=D.A;const h=hoyR();const fe=A&&A.tot?A.ej/A.tot:0,fc=A&&A.tot?A.ce/A.tot:0;
  const sem=o.inicio&&o.inicio<=h?Math.floor(dias(o.inicio,h)/7)+1:null;const N=novedades();
  const tiles=[
    ve('presupuesto')&&A?['pagos','＄','Certificado al cliente',`${mil(A.ce)} <small>de ${mil(A.tot)}</small>`,`${A.certs.length} certificado${A.certs.length===1?'':'s'} · saldo ${mil(A.tot-A.ce)}`]:null,
    ve('planos')?['planos','▤','Planos',`${D.pla.length}`,D.pla.length?'Tocá para abrirlos':'Sin planos todavía']:null,
    ve('materiales')?['materiales','▣','Materiales',`${D.ped.length} <small>pedidos</small>`,(()=>{const c=D.ped.map(estPed);const ec=c.filter(x=>x[0]!=='ok').length;return ec?`${ec} en camino o incompletos`:'Todo recibido'})()]:null,
    ve('contratistas')&&D.con.length?['contratistas','◍','Contratistas',`${D.con.length}`,D.con.map(c=>c.nombre.split(' ')[0]).slice(0,3).join(', ')]:null].filter(Boolean);
  const top=A?A.rubros.slice().sort((a,b)=>b.tot-a.tot).slice(0,6).sort((a,b)=>(Number(a.k)||0)-(Number(b.k)||0)):[];
  root.innerHTML=`
  <section class="rs-hero" ${o.foto?`style="--rs-foto:url('${o.foto}')"`:''}>
    <div class="rs-hi">
      <div class="rs-ht"><span class="rs-chip">${esc(({activo:'En ejecución',planificacion:'En planificación',pausada:'Pausada',terminada:'Terminada'})[o.estado]||'En ejecución')}</span>
        <h2>${esc(o.nombre)}</h2><div class="rs-hs">${[o.cliente,o.ubicacion].filter(Boolean).map(esc).join(' · ')}</div>
        <div class="rs-hs">${sem?`Semana ${sem} de obra · inicio ${fdma(o.inicio)}`:o.inicio?`Inicio previsto ${fdma(o.inicio)}`:''}</div>
        <div class="rs-hb"><button class="rs-help" data-rver="ayuda">? Cómo leer esta pantalla</button>${window.CLI?'':`<label class="rs-help">📷 ${o.foto?'Cambiar foto':'Poner foto de la obra'}<input type="file" id="rs-foto" accept="image/*" hidden></label>${o.foto?'<button class="rs-help" data-rsinfoto>Quitar</button>':''}`}</div></div>
      ${A?`<button class="rs-hr" data-rver="rubros" aria-label="Ver avance por rubro">${anillo(fe,ve('presupuesto')?fc:null,148)}<span class="rs-hl"><b>Avance de obra</b>${ve('presupuesto')?`<span><i class="k2"></i>Certificado ${pct(fc)}</span>`:''}</span></button>`:''}
    </div>
  </section>
  ${A?cronoCard(A):''}
  ${window.FOTOS?window.FOTOS.html():''}
  ${accesos()}
  ${A&&A.semana&&A.semana.rubros.length?`<button class="panel rs-sem" data-rver="semana"><span class="rs-semt"><b>Último período</b><span class="sub">${fdia(A.semana.desde)} al ${fdia(A.semana.hasta)}</span></span>
    <span class="rs-semc"><span class="rs-up">+${pct(A.semana.total/A.tot)}</span>${A.semana.rubros.slice(0,3).map(x=>`<span class="rs-pill">${esc(cap(x.nombre))} <b>+${pct(x.pct)}</b></span>`).join('')}${A.semana.rubros.length>3?`<span class="sub">y ${A.semana.rubros.length-3} más</span>`:''}</span><span class="rs-go">Ver ›</span></button>`:''}
  ${A?`<div class="rs-grid">
    <div class="panel rs-card"><div class="rs-ch"><b>Evolución de la obra</b><button class="btn sm" data-rver="curva">Ampliar</button></div>
      <div class="rs-leg"><span><i class="k1"></i>Avance de obra</span>${ve('presupuesto')?'<span><i class="k2"></i>Certificado</span>':''}${planCrono(A)?'<span><i class="k3"></i>Cronograma</span>':''}</div>${sitCrono(A)}<div class="rs-chart">${curvaSVG(A.curva,A.tot,false,planCrono(A))}</div></div>
    <div class="panel rs-card"><div class="rs-ch"><b>Avance por rubro</b><button class="btn sm" data-rver="rubros">Ver los ${A.rubros.length}</button></div>
      <p class="sub rs-cs">Los ${top.length} rubros de mayor peso en la obra. Tocá uno para ver el detalle.</p><div class="rs-rl">${top.map(r=>barraR(r,A.tot)).join('')}</div></div>
  </div>`:`<div class="panel" style="padding:16px">${window.CLI?'El avance de la obra se va a mostrar acá cuando se cargue el presupuesto.':'Cargá el presupuesto de la obra para ver el avance en este resumen.'}</div>`}
  ${N.length?`<div class="panel rs-nov"><div class="rs-ch"><b>Novedades</b>${N.length>5?`<button class="btn sm ghost" data-rmas>${RS.todas?'Ver menos':'Ver todas ('+N.length+')'}</button>`:''}</div>
    ${(RS.todas?N:N.slice(0,5)).map(x=>`<button class="rs-nv" data-rver="${x.v}"><span class="rs-ni">${x.ic}</span><span><b>${esc(x.t)}</b><span class="sub">${fdia(x.f)}${x.s?' · '+esc(x.s):''}</span></span><span class="rs-go">›</span></button>`).join('')}</div>`:''}
  ${ventana()}`;
  if(window.FOTOS)window.FOTOS.montar();
  document.body.classList.toggle('rs-modal',!!RS.ver);
}
window.RESUMEN={mount:()=>{RS.refrescar=!RS.ver;render()}};

/* ---------- eventos ---------- */
const dentro=e=>{const r=document.getElementById('rs-root');return r&&r.contains(e.target)};
let ultimoFoco=null;
document.addEventListener('click',e=>{if(!dentro(e))return;
  const v=e.target.closest('[data-rver]');if(v){if(!RS.ver)ultimoFoco=v;RS.ver=v.dataset.rver;RS.arg=v.dataset.k||null;render();const w=document.querySelector('.rs-win .rs-x');if(w)w.focus();return}
  const pb=e.target.closest('[data-rpdf]');if(pb){if(window.PRES&&window.PRES.pdfCert&&RS.D&&RS.D.doc)window.PRES.pdfCert(RS.D.doc,RS.D.con,Number(pb.dataset.rpdf));return}
  if(e.target.closest('[data-rcerrar]')){RS.ver=null;render();if(ultimoFoco&&document.body.contains(ultimoFoco))ultimoFoco.focus();return}
  if(e.target.closest('[data-rsinfoto]')){fotoObra(null);return}
  if(e.target.closest('[data-rmas]')){RS.todas=!RS.todas;return render()}
  const tb=e.target.closest('[data-rtab]');if(tb){RS.ver=null;document.body.classList.remove('rs-modal');S.tab=tb.dataset.rtab;window.render();window.scrollTo(0,0);return}
  const pl=e.target.closest('[data-rplano]');if(pl){RS.ver=null;document.body.classList.remove('rs-modal');S.tab='planos';window.render();window.scrollTo(0,0);if(window.PLANOS&&window.PLANOS.abrirId)window.PLANOS.abrirId(pl.dataset.rplano);return}
});
async function fotoObra(src){const o=RS.D.obra;try{const g=await DB.saveObra({...o,foto:src});const nuevo={...o,...(g||{}),foto:src};const i=S.obras.findIndex(x=>x.id===o.id);if(i>=0)S.obras[i]={...S.obras[i],foto:src};RS.D.obra=nuevo;render();toast(src?'Foto de la obra guardada':'Foto quitada')}catch(err){toast('No se pudo guardar la foto')}}
function achicarR(file){return new Promise((ok,no)=>{const img=new Image();const u=URL.createObjectURL(file);img.onload=()=>{const M=1600;let w=img.naturalWidth,h=img.naturalHeight;const k=Math.min(1,M/Math.max(w,h));w=Math.round(w*k);h=Math.round(h*k);
  const c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(img,0,0,w,h);URL.revokeObjectURL(u);ok(c.toDataURL('image/jpeg',0.75))};img.onerror=()=>{URL.revokeObjectURL(u);no(new Error('img'))};img.src=u})}
document.addEventListener('change',async e=>{if(!dentro(e))return;if(e.target.id==='rs-foto'&&e.target.files[0]){try{toast('Subiendo foto…');await fotoObra(await achicarR(e.target.files[0]))}catch(err){toast('No se pudo leer la imagen')}return}if(e.target.matches('[data-rsolo]')){RS.soloAv=e.target.checked;render()}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&RS.ver&&document.getElementById('rs-root')){RS.ver=null;render()}});
/* tooltip de la curva */
function tip(e){const svg=e.target.closest&&e.target.closest('.rs-curva');if(!svg)return;const box=svg.getBoundingClientRect();const[L,Rr,T,B,t0,t1,top,W,H]=svg.dataset.geo.split(',').map(Number);
  const C=JSON.parse(svg.dataset.curva);const x=(e.clientX-box.left)/box.width*W;const t=t0+(x-L)/(W-L-Rr)*(t1-t0);
  let k=0,dm=Infinity;C.forEach((p,i)=>{const d=Math.abs(new Date(p[0]).getTime()-t);if(d<dm){dm=d;k=i}});const p=C[k];
  const px=L+(new Date(p[0]).getTime()-t0)/(t1-t0)*(W-L-Rr),py=T+(1-Math.min(top,p[1])/top)*(H-T-B);
  const gu=svg.querySelector('.gu'),gp=svg.querySelector('.gp');gu.setAttribute('x1',px);gu.setAttribute('x2',px);gu.style.display='';gp.setAttribute('cx',px);gp.setAttribute('cy',py);gp.style.display='';
  const tt=svg.parentElement.querySelector('.rs-tt');tt.style.display='';tt.innerHTML=`<b>${fdia(p[0])}</b><span><i class="k1"></i>Avance ${pct(p[1])}</span>${ve('presupuesto')?`<span><i class="k2"></i>Certificado ${pct(p[2])}</span>`:''}`;
  const lx=px/W*box.width;tt.style.left=Math.max(4,Math.min(box.width-tt.offsetWidth-4,lx-tt.offsetWidth/2))+'px';tt.style.top=Math.max(0,py/H*box.height-tt.offsetHeight-10)+'px'}
document.addEventListener('pointermove',tip);document.addEventListener('pointerdown',tip);
document.addEventListener('pointerleave',e=>{},true);
document.addEventListener('pointerout',e=>{const svg=e.target.closest&&e.target.closest('.rs-curva');if(!svg||svg.contains(e.relatedTarget))return;svg.querySelector('.gu').style.display='none';svg.querySelector('.gp').style.display='none';const tt=svg.parentElement.querySelector('.rs-tt');if(tt)tt.style.display='none'});

const css=document.createElement('style');css.textContent=`
#rs-root{display:flex;flex-direction:column;gap:14px;--k1:var(--ch-ej,var(--accent));--k2:var(--ch-ce,var(--ink))}
.rs-hero{position:relative;border-radius:16px;overflow:hidden;background:var(--ink);color:var(--bg);background-image:linear-gradient(100deg,rgb(16 20 19/.9) 0%,rgb(16 20 19/.7) 38%,rgb(16 20 19/.25) 75%,rgb(16 20 19/.45) 100%),var(--rs-foto,none);background-size:cover;background-position:center;min-height:250px;display:flex;align-items:center}
.rs-hi{width:100%}
.rs-hb{display:flex;gap:8px;flex-wrap:wrap}
.rs-hb label.rs-help{display:inline-block}
.rs-ht h2,.rs-hs{text-shadow:0 1px 8px rgb(0 0 0/.5)}
.rs-hi{display:flex;justify-content:space-between;align-items:center;gap:20px;padding:24px 26px;flex-wrap:wrap}
.rs-ht h2{color:#fff;font-size:34px;margin:6px 0 4px;line-height:1.05}
.rs-hs{color:rgb(255 255 255/.75);font-size:14px}
.rs-chip{display:inline-block;background:var(--accent);color:#1d2321;font-weight:700;font-size:12px;letter-spacing:.05em;text-transform:uppercase;border-radius:99px;padding:3px 10px}
.rs-help{margin-top:14px;background:rgb(255 255 255/.12);color:#fff;border:1px solid rgb(255 255 255/.25);border-radius:99px;padding:6px 14px;font-size:13px;cursor:pointer}
.rs-help:hover{background:rgb(255 255 255/.2)}
.rs-hr{display:flex;align-items:center;gap:14px;background:rgb(16 20 19/.6);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);border:1px solid rgb(255 255 255/.12);border-radius:20px;color:#fff;cursor:pointer;padding:14px 18px 14px 14px;text-align:left}
.rs-hr .tr{stroke:rgb(255 255 255/.18)}
.rs-hl{display:flex;flex-direction:column;gap:6px;font-size:14px}.rs-hl b{font-size:16px}.rs-hl span{color:rgb(255 255 255/.8);display:flex;align-items:center;gap:6px}
.rs-ring .tr{fill:none;stroke:rgb(127 127 127/.25);stroke-width:9}.rs-ring .t2{stroke-width:7}
.rs-ring .a1{fill:none;stroke:var(--k1);stroke-width:9;stroke-linecap:round;transition:stroke-dasharray .6s}
.rs-ring .a2{fill:none;stroke:var(--k2);stroke-width:7;stroke-linecap:round}
.rs-ring .rv{font-family:var(--f-num,monospace);font-size:26px;font-weight:700;fill:currentColor}.rs-ring .rp{font-size:14px}
.k3{display:inline-block;width:14px;height:0;border-top:2px dashed var(--ch-pl,var(--muted));vertical-align:middle}
.rs-curva .l3{fill:none;stroke:var(--ch-pl,var(--muted));stroke-width:2;stroke-dasharray:6 4}.rs-curva .hy{stroke:var(--bad);stroke-width:1.2;stroke-dasharray:3 3}
.rs-sit{margin:0 0 4px;font-size:13px;color:var(--muted)}.rs-sit.mal b{color:var(--bad)}.rs-sit.ok b{color:var(--ok)}
.rs-cron{display:grid;grid-template-columns:minmax(220px,1.2fr) minmax(220px,1.4fr) auto auto;gap:18px;align-items:center;padding:16px 18px;text-align:left;width:100%;cursor:pointer;color:var(--ink);font:inherit;border-left:6px solid var(--line)}
.rs-cron.mal{border-left-color:var(--bad)}.rs-cron.ok,.rs-cron.bien{border-left-color:var(--ok)}
.rs-cr1{display:flex;gap:12px;align-items:center;min-width:0}.rs-cr1>span:last-child{display:flex;flex-direction:column;gap:2px;min-width:0}
.rs-cr1 b{font-family:var(--f-display);font-size:26px;line-height:1.05;text-transform:uppercase;letter-spacing:.01em}.rs-cr1 small{color:var(--muted);font-size:13px}.rs-cr1 small.rs-crll{color:#3b82c4;font-weight:600}
.rs-cron.mal .rs-cr1 b{color:var(--bad)}.rs-cron.ok .rs-cr1 b,.rs-cron.bien .rs-cr1 b{color:var(--ok)}
.rs-crd{flex:none;width:16px;height:16px;border-radius:99px;background:var(--muted);box-shadow:0 0 0 5px color-mix(in srgb,currentColor 0%,transparent)}
.rs-cron.mal .rs-crd{background:var(--bad);box-shadow:0 0 0 5px var(--bad-bg)}.rs-cron.ok .rs-crd,.rs-cron.bien .rs-crd{background:var(--ok);box-shadow:0 0 0 5px var(--ok-bg)}
.rs-cr2{display:flex;flex-direction:column;gap:8px;min-width:0}
.rs-crb{display:grid;grid-template-columns:72px 1fr 56px;gap:8px;align-items:center;font-size:13.5px}.rs-crb b{text-align:right;font-variant-numeric:tabular-nums}
.av-top{display:grid;grid-template-columns:1.2fr 1fr;gap:16px;align-items:center;padding:14px 16px;border-radius:14px;border-left:6px solid var(--line);background:color-mix(in srgb,var(--chip) 55%,transparent)}
.av-top.mal{border-left-color:var(--bad)}.av-top.ok,.av-top.bien{border-left-color:var(--ok)}.av-est{display:flex;flex-direction:column;gap:3px}.av-est>b{font-family:var(--f-display);font-size:26px;line-height:1.05;text-transform:uppercase}
.av-top.mal .av-est>b{color:var(--bad)}.av-top.ok .av-est>b,.av-top.bien .av-est>b{color:var(--ok)}.av-bars{display:flex;flex-direction:column;gap:8px}
.av-kpi{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:12px 0}.av-kpi>div{border:1px solid var(--line);border-radius:12px;padding:10px 12px;display:flex;flex-direction:column}.av-kpi b{font-family:var(--f-display);font-size:26px;line-height:1}.av-kpi span{font-size:12.5px;color:var(--muted)}.av-kpi .mal b{color:var(--bad)}
.av-h{margin:16px 0 8px;display:flex;align-items:center;gap:10px;justify-content:space-between}.av-h .sub{font-weight:400;font-size:12.5px}
.av-rl{display:flex;flex-direction:column}.av-r{display:grid;grid-template-columns:minmax(120px,1.3fr) 2fr 52px 150px;gap:10px;align-items:center;padding:9px 4px;border:0;border-bottom:1px solid var(--line);background:none;color:inherit;font:inherit;text-align:left;cursor:pointer}
.av-r:hover{background:color-mix(in srgb,var(--ink) 4%,transparent)}.av-rn{font-weight:600;font-size:14px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.av-rp{text-align:right;font-variant-numeric:tabular-nums;font-weight:700;font-size:13.5px}.av-r .cr-st{justify-self:start;white-space:nowrap}
.av-pe summary{cursor:pointer;padding:11px 4px;font-weight:600;font-size:14px;color:var(--muted)}
.av-dos{display:grid;grid-template-columns:1fr 1.3fr;gap:18px}.av-dia{display:flex;flex-direction:column;gap:14px}
@media (max-width:760px){.av-top{grid-template-columns:1fr}.av-kpi{grid-template-columns:repeat(2,1fr)}.av-r{grid-template-columns:1fr 52px;grid-template-areas:"n p" "t t" "s s";gap:5px 10px}.av-rn{grid-area:n}.av-rp{grid-area:p}.av-r .rs-crt{grid-area:t}.av-r .cr-st{grid-area:s}.av-dos{grid-template-columns:1fr}}
.rs-crx.rs-crx1{grid-template-columns:1fr}
.rs-crx{display:grid;grid-template-columns:1fr 1.3fr;gap:12px;margin-top:12px}@media (max-width:860px){.rs-crx{grid-template-columns:1fr}}.rs-crxp{padding:14px 16px;display:flex;flex-direction:column;gap:8px}.rs-crxh{display:flex;justify-content:space-between;align-items:center;gap:8px}
.rs-crt{height:10px;border-radius:99px;background:var(--chip);overflow:hidden;position:relative}
.rs-crt .m{position:absolute;top:0;bottom:0;width:2px;border-radius:0;background:var(--ink);opacity:.7}
.rs-crr{grid-template-columns:minmax(90px,130px) 1fr 52px}.rs-crr>span:first-child{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.rs-crb b.neg{color:var(--bad)}.rs-crt i{display:block;height:100%;border-radius:99px}.rs-crt .p{background:color-mix(in srgb,var(--muted) 55%,transparent)}.rs-crt .r{background:var(--k1,var(--accent))}
.rs-cr3{display:flex;flex-direction:column;gap:2px;font-size:13.5px;white-space:nowrap}
@media (max-width:900px){.rs-cron{grid-template-columns:1fr;gap:12px}.rs-cron .rs-go{justify-self:start}.rs-cr3{flex-direction:row;flex-wrap:wrap;gap:4px 14px;white-space:normal}}
.k1,.k2{display:inline-block;width:10px;height:10px;border-radius:3px;background:var(--k1)}.k2{background:var(--k2)}
.rs-hero .k2{background:var(--k2)}
.rs-sem{display:grid;grid-template-columns:auto 1fr auto;gap:16px;align-items:center;padding:14px 16px;text-align:left;cursor:pointer;width:100%;border:1px solid var(--line);color:inherit}
.rs-sem:hover,.rs-tile:hover,.rs-nv:hover,.rs-rb:hover,.rs-row:hover{border-color:var(--accent)}
.rs-semt{display:flex;flex-direction:column}
.rs-semc{display:flex;gap:8px;flex-wrap:wrap;align-items:center}
.rs-up{font-family:var(--f-num,monospace);font-weight:700;font-size:20px;color:var(--ok)}
.rs-pill{background:var(--chip);border-radius:99px;padding:4px 10px;font-size:13px}.rs-pill b{color:var(--ok)}
.rs-go{color:var(--muted);font-weight:600;white-space:nowrap}
.rs-grid{display:grid;grid-template-columns:1.25fr 1fr;gap:14px}
.rs-card{padding:14px 16px;display:flex;flex-direction:column;gap:8px;min-width:0}
.rs-ch{display:flex;justify-content:space-between;align-items:center;gap:8px}.rs-ch b{font-size:16px}
.rs-cs{margin:0;font-size:13px}
.rs-leg{display:flex;gap:14px;font-size:12px;color:var(--muted)}.rs-leg span{display:flex;align-items:center;gap:6px}
.rs-chart{position:relative}.rs-curva{width:100%;height:auto;display:block;touch-action:pan-y}
.rs-curva .gr{stroke:var(--line);stroke-width:1}.rs-curva .ax{font-size:11px;fill:var(--muted);font-family:var(--f-body,inherit)}
.rs-curva .ar{fill:color-mix(in srgb,var(--k1) 22%,transparent)}.rs-curva .l1{fill:none;stroke:var(--k1);stroke-width:2.5;stroke-linejoin:round;stroke-linecap:round}
.rs-curva .l2{fill:none;stroke:var(--k2);stroke-width:2;stroke-linejoin:round;stroke-linecap:round}.rs-curva .p1{fill:var(--panel);stroke:var(--k1);stroke-width:2}
.rs-curva .gu{stroke:var(--muted);stroke-dasharray:3 3}.rs-curva .gp{fill:var(--k1);stroke:var(--panel);stroke-width:2}
.rs-tt{position:absolute;pointer-events:none;background:var(--ink);color:var(--bg);border-radius:8px;padding:6px 10px;font-size:12px;display:flex;flex-direction:column;gap:2px;white-space:nowrap;box-shadow:0 4px 12px rgb(0 0 0/.2)}
.rs-tt span{display:flex;align-items:center;gap:6px}.rs-tt .k2{background:var(--k2)}
.rs-vacio{padding:30px 10px;text-align:center;color:var(--muted);font-size:14px}
.rs-rl{display:flex;flex-direction:column;gap:2px}
.rs-rb{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1.4fr) 58px;gap:10px;align-items:center;background:none;border:1px solid transparent;border-radius:8px;padding:7px 8px;cursor:pointer;text-align:left;color:inherit;width:100%}
.rs-rn{font-size:14px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.rs-rp{font-family:var(--f-num,monospace);font-size:13px;font-weight:600;text-align:right}
.rs-tr{position:relative;height:12px;border-radius:99px;background:var(--chip);display:block;overflow:visible}
.rs-tr i{position:absolute;left:0;top:0;bottom:0;border-radius:99px;background:var(--k1);display:block}
.rs-tr b{position:absolute;top:-3px;bottom:-3px;width:3px;margin-left:-1.5px;background:var(--k2);border-radius:2px;opacity:.75}
.rs-tr.sm{height:8px}.rs-tr.ok i{background:var(--ok)}
.rs-acc{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px}
.rs-ac{display:flex;flex-direction:column;align-items:flex-start;gap:6px;text-align:left;background:var(--panel);border:1px solid var(--line);border-radius:18px;padding:20px 18px 16px;cursor:pointer;color:inherit;min-height:200px;transition:transform .15s,box-shadow .15s,border-color .15s}
.rs-ac{position:relative}.rs-ac.alerta{border-color:var(--warn);box-shadow:0 0 0 3px color-mix(in srgb,var(--warn) 18%,transparent)}
.rs-badge{position:absolute;top:12px;right:12px;background:var(--bad);color:#fff;font-weight:800;font-size:13px;min-width:24px;height:24px;border-radius:99px;display:grid;place-items:center;padding:0 7px}
.rs-ac:hover{transform:translateY(-3px);box-shadow:0 10px 24px rgb(0 0 0/.08);border-color:var(--accent)}
.rs-ai{width:58px;height:58px;border-radius:16px;background:color-mix(in srgb,var(--accent) 20%,transparent);color:color-mix(in srgb,var(--accent) 70%,var(--ink));display:grid;place-items:center;margin-bottom:10px}
.rs-at{font-family:var(--f-display,inherit);font-size:22px;line-height:1.05;font-weight:700;color:var(--ink)}
.rs-ad{font-size:14px;color:var(--muted);line-height:1.35;flex:1}
.rs-av{margin-top:6px;font-size:13px;font-weight:700;background:var(--chip);border-radius:99px;padding:4px 10px}
@media (max-width:1000px){.rs-acc{grid-template-columns:repeat(3,minmax(0,1fr))}}
@media (max-width:760px){.rs-acc{grid-template-columns:1fr 1fr;gap:10px}.rs-ac{min-height:0;padding:14px;border-radius:14px}.rs-ai{width:46px;height:46px;border-radius:12px;margin-bottom:4px}.rs-ai svg{width:24px;height:24px}.rs-at{font-size:18px}.rs-ad{font-size:12.5px}}
.rs-tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:12px}
.rs-tile{display:flex;flex-direction:column;gap:2px;padding:14px 16px;text-align:left;cursor:pointer;border:1px solid var(--line);color:inherit;min-width:0}
.rs-ti{font-size:18px;width:34px;height:34px;border-radius:10px;background:color-mix(in srgb,var(--accent) 22%,transparent);display:grid;place-items:center;margin-bottom:6px}
.rs-tn{font-size:13px;color:var(--muted);font-weight:600}.rs-tv{font-family:var(--f-num,monospace);font-size:22px}.rs-tv small{font-size:13px;color:var(--muted);font-family:var(--f-body,inherit);font-weight:500}
.rs-nov{padding:12px 14px;display:flex;flex-direction:column;gap:2px}
.rs-nv{display:grid;grid-template-columns:34px 1fr auto;gap:10px;align-items:center;background:none;border:1px solid transparent;border-radius:8px;padding:7px 6px;text-align:left;cursor:pointer;color:inherit}
.rs-nv>span:nth-child(2){display:flex;flex-direction:column;min-width:0}.rs-nv b{font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.rs-ni{width:30px;height:30px;border-radius:99px;background:var(--chip);display:grid;place-items:center;font-size:14px}
/* ventana flotante */
.rs-ov{position:fixed;inset:0;background:rgb(0 0 0/.45);z-index:80;animation:rsf .15s}
.rs-win{position:fixed;z-index:81;left:50%;top:50%;transform:translate(-50%,-50%);width:min(560px,calc(100% - 24px));max-height:calc(100% - 40px);background:var(--panel);border-radius:16px;box-shadow:0 20px 50px rgb(0 0 0/.3);display:flex;flex-direction:column;animation:rsw .18s}
.rs-win.ancho{width:min(860px,calc(100% - 24px))}
@keyframes rsf{from{opacity:0}}@keyframes rsw{from{opacity:0;transform:translate(-50%,-46%)}}
body.rs-modal{overflow:hidden}
.rs-wh{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:14px 18px;border-bottom:1px solid var(--line)}.rs-wh b{font-size:18px}
.rs-x{background:var(--chip);border:0;border-radius:99px;width:32px;height:32px;cursor:pointer;color:var(--ink);flex:none}
.rs-wc{overflow:auto;padding:16px 18px;display:flex;flex-direction:column;gap:12px}
.rs-wc .tw table{font-size:14px}
.rs-ay{display:flex;flex-direction:column;gap:14px}.rs-ay>div{display:grid;grid-template-columns:28px 1fr;gap:12px}.rs-ay p{margin:2px 0 0;color:var(--muted);font-size:14px}
.rs-sw{width:22px;height:22px;border-radius:6px;margin-top:2px;display:grid;place-items:center;font-size:13px}.rs-sw.a1{background:var(--k1)}.rs-sw.a2{background:var(--k2);opacity:.75}.rs-sw.a3{background:linear-gradient(90deg,var(--k1) 60%,var(--chip) 60%)}.rs-sw.a4{background:var(--chip)}
.rs-rh{display:flex;gap:16px;align-items:center}.rs-big{font-size:24px;font-family:var(--f-num,monospace)}
.rs-chk{display:flex;gap:8px;align-items:center;font-size:14px}
.rs-its{display:flex;flex-direction:column}
.rs-sec{font-size:12px;text-transform:uppercase;letter-spacing:.06em;color:var(--muted);padding:10px 0 4px;font-weight:600}
.rs-it{padding:8px 0;border-top:1px solid var(--line);display:flex;flex-direction:column;gap:5px}
.rs-itt{font-size:14px}.rs-itt .num{color:var(--muted);font-size:12px;margin-right:4px}
.rs-itb{display:grid;grid-template-columns:1fr auto 58px;gap:10px;align-items:center}.rs-itb b{font-family:var(--f-num,monospace);font-size:13px;text-align:right}.rs-itb .sub{font-size:12px}
.rs-kv{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}.rs-kv div{background:var(--chip);border-radius:10px;padding:10px 12px;display:flex;flex-direction:column}.rs-kv small{color:var(--muted);font-size:12px}.rs-kv b{font-family:var(--f-num,monospace);font-size:18px}
.rs-stack{height:12px;border-radius:99px;background:var(--chip);overflow:hidden}.rs-stack i{display:block;height:100%;background:var(--k1)}
.rs-row{display:grid;grid-template-columns:40px 1fr auto;gap:10px;align-items:center;background:none;border:1px solid var(--line);border-radius:10px;padding:8px 10px;text-align:left;cursor:pointer;color:inherit;margin-bottom:6px;width:100%}
.rs-row>span:nth-child(2){display:flex;flex-direction:column;min-width:0}
.rs-ico{width:36px;height:36px;border-radius:8px;background:var(--bad-bg);color:var(--bad);font-size:11px;font-weight:700;display:grid;place-items:center}
.rs-ped{border:1px solid var(--line);border-radius:10px;padding:0 12px}.rs-ped summary{display:grid;grid-template-columns:auto 1fr auto;gap:10px;align-items:center;padding:10px 0;cursor:pointer;list-style:none}
.rs-ped summary::-webkit-details-marker{display:none}
.rs-ped ul{list-style:none;margin:0 0 10px;padding:8px 0 0;border-top:1px solid var(--line);display:flex;flex-direction:column;gap:4px;font-size:14px}.rs-ped li.ok>span:first-child{color:var(--ok);font-weight:700}
.rs-pi{display:grid;grid-template-columns:18px 1fr;gap:8px;align-items:start;padding:5px 0}.rs-pm{font-weight:700;color:var(--muted)}.rs-pi.ok .rs-pm{color:var(--ok)}.rs-pi.par .rs-pm{color:#b98300}
.rs-pd{display:flex;flex-direction:column;gap:2px}.rs-pq{font-size:12.5px;color:var(--muted)}.rs-pq.ok{color:var(--ok)}.rs-pq.par{color:#b98300;font-weight:600}
.rs-pw{font-size:12.5px;color:var(--ink);background:color-mix(in srgb,var(--muted) 14%,transparent);border-radius:6px;padding:3px 8px;align-self:flex-start}
.rs-est{font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.04em;border-radius:99px;padding:3px 9px;white-space:nowrap}.rs-est.ok{background:var(--ok-bg);color:var(--ok)}.rs-est.par{background:var(--warn-bg);color:var(--warn)}.rs-est.pend{background:var(--chip);color:var(--muted)}
.rs-con{display:flex;gap:14px;align-items:center;padding:8px 0;border-top:1px solid var(--line)}.rs-con:first-child{border-top:0}
.rs-con .rs-ring .rv{font-size:28px}
@media (max-width:900px){.rs-grid{grid-template-columns:1fr}}
@media (max-width:760px){.rs-hi{padding:18px;flex-direction:column;align-items:flex-start}.rs-ht h2{font-size:26px}.rs-hr{align-self:center}
  .rs-sem{grid-template-columns:1fr;gap:8px}.rs-go{display:none}.rs-nv .rs-go{display:inline}
  .rs-rb{grid-template-columns:minmax(0,1fr) 54px;row-gap:4px}.rs-rb .rs-tr{grid-column:1/-1;grid-row:2}
  .rs-tiles{grid-template-columns:1fr 1fr}.rs-tv{font-size:18px}
  .rs-win,.rs-win.ancho{top:auto;bottom:0;left:0;right:0;transform:none;width:100%;max-height:88%;border-radius:16px 16px 0 0;animation:rsb .2s}
  @keyframes rsb{from{transform:translateY(30%);opacity:0}}
  .rs-kv{grid-template-columns:1fr}.rs-rh{flex-direction:column;align-items:flex-start}}
.rs-trc{cursor:pointer}.rs-trc:hover td{background:var(--chip)}.rs-lk{all:unset;cursor:pointer;color:var(--ink);text-decoration:underline;text-underline-offset:3px}.rs-lk:focus-visible{outline:2px solid var(--accent);border-radius:3px}.rs-cg{display:flex;flex-direction:column;gap:4px;margin-top:10px}.rs-cgh{display:flex;justify-content:space-between;gap:10px;font-size:14.5px;padding-bottom:4px;border-bottom:2px solid var(--line)}.rs-cl{list-style:none;margin:0;padding:0}.rs-cl li{display:flex;justify-content:space-between;gap:12px;padding:7px 0;border-bottom:1px solid var(--line);font-size:14px}.rs-cl li>span:first-child{min-width:0}.rs-clq{display:flex;flex-direction:column;align-items:flex-end;flex:none;text-align:right}
`;document.head.appendChild(css);
})();

(function(){
/* ============ Aprobaciones del cliente: certificados y pedidos que el cliente verifica ============ */
const AP={cache:{},cargando:{},vistos:{},abierto:false,obs:null,ocupado:false,sinTabla:false};
const TIPOS={cert_contratista:['Certificados de contratistas','contratistas'],cert_cliente:['Avances al cliente','presupuesto'],pedido:['Pedidos de materiales','materiales']};
const OBA=()=>window.ASIS_OBRA&&window.ASIS_OBRA()||null;
const veA=t=>!window.CLI||window.CLI.mods.includes(TIPOS[t][1]);
const APR=()=>!!(window.CLI&&window.CLI.aprobador);
const fdA=s=>s?String(s).slice(8,10)+'/'+String(s).slice(5,7):'';
const kk=(t,r)=>t+'|'+r;
try{AP.vistos=JSON.parse(sessionStorage.getItem('apb_vistos')||'{}')}catch(e){}
async function cargar(oid,forzar){if(!oid||!window.APB)return[];const c=AP.cache[oid];if(c&&!forzar&&Date.now()-c.t<45000)return c.l;if(AP.cargando[oid])return c?c.l:[];AP.cargando[oid]=true;
  try{const l=await window.APB.list(oid);AP.cache[oid]={t:Date.now(),l:l||[]}}catch(e){AP.cache[oid]={t:Date.now(),l:[]};if(!AP.sinTabla){AP.sinTabla=true;console.warn('aprobaciones',e)}}
  AP.cargando[oid]=false;return AP.cache[oid].l}
const lista=oid=>(AP.cache[oid]&&AP.cache[oid].l||[]).filter(x=>veA(x.tipo));
const get=(oid,t,r)=>lista(oid).find(x=>x.tipo===t&&x.ref===String(r))||null;
function poner(oid,row){const c=AP.cache[oid]=AP.cache[oid]||{t:Date.now(),l:[]};const i=c.l.findIndex(x=>x.tipo===row.tipo&&x.ref===row.ref);if(i>=0)c.l[i]=row;else c.l.push(row)}
async function pedir(oid,tipo,ref,titulo,detalle,monto){if(!oid||!window.APB||window.CLI)return;const row={obra_id:oid,tipo,ref:String(ref),titulo,detalle:detalle||'',monto:monto||0,estado:'pendiente',comentario:null,solicitado:new Date().toISOString(),resuelto:null,resuelto_por:null};
  try{const g=await window.APB.pedir(row);poner(oid,g||row);if(window.render)window.render()}catch(e){if(!AP.avisado){AP.avisado=true;toast('Para pedir aprobaciones al cliente ejecutá el SQL 18 en Supabase')}}}
async function quitar(oid,tipo,ref){if(!oid||!window.APB||window.CLI)return;try{await window.APB.quitar(oid,tipo,String(ref))}catch(e){}const c=AP.cache[oid];if(c)c.l=c.l.filter(x=>!(x.tipo===tipo&&x.ref===String(ref)))}
async function resolver(id,estado,comentario){const oid=(OBA()||{}).id;const x=lista(oid).find(r=>r.id===id)||AP.todas.find(r=>r.id===id);if(!x)return;
  if(estado==='observado'&&!(comentario||'').trim())return toast('Escribí qué hay que revisar');
  AP.ocupado=true;pintar();
  try{const g=await window.APB.resolver(id,estado,comentario||'');const nv=g||{estado,comentario,resuelto:new Date().toISOString()};Object.assign(x,nv);[...Object.values(AP.cache).flatMap(c=>c.l),...AP.todas].forEach(r=>{if(r.id===id&&r!==x)Object.assign(r,nv)});AP.bx.obs=null;pintarBx();toast(estado==='aprobado'?'Aprobado ✓':'Observación enviada')}
  catch(e){toast('No se pudo guardar: '+(e&&e.message||'revisá la conexión'))}
  AP.ocupado=false;AP.obs=null;pintar();if(window.render)window.render()}

/* ---------- textos ---------- */
const nombreEst={pendiente:'Pendiente',aprobado:'Aprobado',observado:'Observado'};
function chip(tipo,ref){const o=OBA();if(!o)return '';const x=get(o.id,tipo,ref);if(!x)return '';
  return `<span class="apb-chip ${x.estado}">${x.estado==='pendiente'?(APR()?'Por aprobar':window.CLI?'En revisión':'Esperando al cliente'):nombreEst[x.estado]}</span>`}
function banner(tipo,ref,info){const o=OBA();if(!o||!window.APB)return '';const x=get(o.id,tipo,ref);if(info)AP['i_'+kk(tipo,ref)]=info;
  if(!x){if(window.CLI||!info||AP.sinTabla)return '';return `<div class="apb-ban gris"><div><b>Sin pedido de aprobación</b><span class="sub">La administración del cliente todavía no tiene esto para aprobar.</span></div><button class="btn sm" data-apb="pedir" data-t="${tipo}" data-r="${esc(String(ref))}">Pedir aprobación</button></div>`}
  if(x.estado==='aprobado')return `<div class="apb-ban ok"><span class="apb-ic">✓</span><div><b>Aprobado${x.resuelto_por?' por '+esc(x.resuelto_por):''}</b><span class="sub">${x.resuelto?'el '+fdA(x.resuelto):''}${x.comentario?' · “'+esc(x.comentario)+'”':''}</span></div>${window.CLI?'':`<button class="btn sm ghost" data-apb="pedir" data-t="${tipo}" data-r="${esc(x.ref)}">Volver a pedir</button>`}</div>`;
  if(x.estado==='observado')return `<div class="apb-ban bad"><span class="apb-ic">!</span><div><b>Observado${x.resuelto_por?' por '+esc(x.resuelto_por):''}${x.resuelto?' el '+fdA(x.resuelto):''}</b><span>“${esc(x.comentario||'')}”</span></div>${window.CLI?(APR()?`<button class="btn sm" data-apb="aprobar" data-id="${x.id}">Aprobar igual</button>`:''):`<button class="btn sm" data-apb="pedir" data-t="${tipo}" data-r="${esc(x.ref)}">Ya lo corregí · volver a enviar</button>`}</div>`;
  if(window.CLI&&!APR())return `<div class="apb-ban warn"><span class="apb-ic">…</span><div><b>En revisión por la administración</b><span class="sub">Enviado el ${fdA(x.solicitado)}.</span></div></div>`;
  if(window.CLI)return `<div class="apb-ban warn"><span class="apb-ic">?</span><div><b>Pendiente de tu verificación</b><span class="sub">Revisalo y aprobalo, o dejá una observación para que lo corrijamos.</span>
    ${AP.obs===x.id?`<textarea class="apb-ta" id="apb-ta" rows="2" placeholder="¿Qué hay que revisar?"></textarea>`:''}</div>
    <div class="apb-bt">${AP.obs===x.id?`<button class="btn sm" data-apb="cancelobs">Cancelar</button><button class="btn sm primary" data-apb="enviarobs" data-id="${x.id}">Enviar observación</button>`:`<button class="btn sm" data-apb="observar" data-id="${x.id}">Observar</button><button class="btn sm primary" data-apb="aprobar" data-id="${x.id}">✓ Aprobar</button>`}</div></div>`;
  return `<div class="apb-ban warn"><span class="apb-ic">…</span><div><b>Enviado a la administración del cliente</b><span class="sub">Desde el ${fdA(x.solicitado)}. Cuando lo apruebe u observe lo vas a ver acá.</span></div></div>`}
function resumen(oid){const L=lista(oid);return{pend:L.filter(x=>x.estado==='pendiente').length,obs:L.filter(x=>x.estado==='observado').length,ok:L.filter(x=>x.estado==='aprobado').length,total:L.length}}

/* ---------- ventana de pendientes ---------- */
function item(x){const cli=APR();
  return `<div class="apb-it ${x.estado}">
    <div class="apb-ih"><span class="apb-chip ${x.estado}">${x.estado==='pendiente'?(cli?'Por aprobar':'Esperando'):nombreEst[x.estado]}</span><b>${esc(x.titulo||'')}</b>${x.monto?`<span class="num apb-m">${gs(x.monto)} Gs</span>`:''}</div>
    <div class="sub">${esc(x.detalle||'')}${x.solicitado?' · enviado el '+fdA(x.solicitado):''}</div>
    ${x.estado==='observado'?`<div class="apb-com">“${esc(x.comentario||'')}”${x.resuelto_por?' — '+esc(x.resuelto_por):''}</div>`:''}
    ${AP.obs===x.id?`<textarea class="apb-ta" id="apb-ta" rows="2" placeholder="¿Qué hay que revisar?"></textarea>`:''}
    <div class="apb-bt"><button class="btn sm ghost" data-apb="ver" data-id="${x.id}">Ver ${x.tipo==='pedido'?'pedido':'certificado'} ›</button>
      ${cli&&x.estado==='pendiente'?(AP.obs===x.id?`<button class="btn sm" data-apb="cancelobs">Cancelar</button><button class="btn sm primary" data-apb="enviarobs" data-id="${x.id}" ${AP.ocupado?'disabled':''}>Enviar observación</button>`:`<button class="btn sm" data-apb="observar" data-id="${x.id}">Observar</button><button class="btn sm primary" data-apb="aprobar" data-id="${x.id}" ${AP.ocupado?'disabled':''}>✓ Aprobar</button>`):''}
      ${!cli&&x.estado==='observado'?`<button class="btn sm" data-apb="pedir" data-t="${x.tipo}" data-r="${esc(x.ref)}">Volver a enviar</button>`:''}</div></div>`}
function pintar(){let el=document.getElementById('apb-pop');if(!AP.abierto){if(el)el.remove();document.body.classList.remove('apb-modal');return}
  const o=OBA();if(!o){AP.abierto=false;return pintar()}
  const L=lista(o.id);const cli=APR();const mostrar=cli?L.filter(x=>x.estado!=='aprobado'):L.filter(x=>x.estado!=='aprobado');
  const grupos=Object.keys(TIPOS).map(t=>[t,mostrar.filter(x=>x.tipo===t).sort((a,b)=>(b.solicitado||'').localeCompare(a.solicitado||''))]).filter(g=>g[1].length);
  const pend=L.filter(x=>x.estado==='pendiente').length,obs=L.filter(x=>x.estado==='observado').length;
  const tit=cli?(pend?`Tenés ${pend} pendiente${pend>1?'s':''} por revisar`:'No tenés pendientes'):window.CLI?'En revisión por la administración':`Aprobaciones del cliente`;
  if(!el){el=document.createElement('div');el.id='apb-pop';document.body.appendChild(el)}
  el.innerHTML=`<div class="rs-ov" data-apb="cerrar"></div><div class="rs-win ancho apb-win" role="dialog" aria-modal="true" aria-label="${esc(tit)}">
    <div class="rs-wh"><b>${esc(tit)}</b><button class="rs-x" data-apb="cerrar" aria-label="Cerrar">✕</button></div>
    <div class="rs-wc">${cli?`<p class="sub" style="margin:0">${esc(o.nombre)} · Revisá cada uno: si está bien tocá <b>Aprobar</b>; si algo no coincide tocá <b>Observar</b> y contanos qué.</p>`:`<p class="sub" style="margin:0">${pend} esperando a la administración del cliente · ${obs} observado${obs===1?'':'s'}. Los aprobados se ven en cada certificado o pedido.</p>`}
      ${grupos.map(([t,xs])=>`<div class="apb-g"><div class="rs-sec">${TIPOS[t][0]}</div>${xs.map(item).join('')}</div>`).join('')||'<p>Todo al día. 👍</p>'}</div>
    <div class="apb-pie"><button class="btn" data-apb="cerrar">${cli&&pend?'Ver más tarde':'Cerrar'}</button></div></div>`;
  document.body.classList.add('apb-modal');const ta=document.getElementById('apb-ta');if(ta)ta.focus()}
async function check(){campana();cargarTodas();const o=OBA();if(!o||!window.APB||S.tab==='inicio')return;const antes=JSON.stringify(lista(o.id).map(x=>x.id+x.estado));await cargar(o.id);
  const L=lista(o.id);const r=resumen(o.id);const clave=o.id+(window.CLI?'c':'e');
  if(!AP.abierto&&!AP.vistos[clave]&&((APR()&&r.pend)||(!window.CLI&&r.obs))){AP.vistos[clave]=1;try{sessionStorage.setItem('apb_vistos',JSON.stringify(AP.vistos))}catch(e){}AP.abierto=true;pintar()}
  if(JSON.stringify(L.map(x=>x.id+x.estado))!==antes&&window.render&&!AP.abierto)window.render()}
function ir(x){AP.abierto=false;pintar();AP.bx.abierto=false;pintarBx();const o=OBA();if(x.obra_id&&(!o||o.id!==x.obra_id)&&typeof elegirObra==='function'){elegirObra(x.obra_id);if(typeof refrescar==='function')setTimeout(refrescar,0)}
  if(x.tipo==='cert_contratista'){const[c,n]=x.ref.split(':');window.CERT_IR={cid:c,n:+n};S.tab='contratistas'}
  else if(x.tipo==='cert_cliente'){window.PRES_IR=+x.ref;S.tab='presupuesto'}
  else{window.PED_IR=x.ref;S.tab='materiales'}
  window.render();window.scrollTo(0,0)}
document.addEventListener('click',async e=>{const b=e.target.closest('[data-apb],[data-apbopen]');if(!b)return;
  if(b.hasAttribute('data-apbopen')){e.preventDefault();const o=OBA();if(o)await cargar(o.id,true);AP.abierto=true;pintar();return}
  const a=b.dataset.apb,o=OBA();const x=o&&lista(o.id).find(r=>r.id===b.dataset.id);
  if(a==='cerrar'){AP.abierto=false;AP.obs=null;pintar();return}
  if(a==='ver'&&x)return ir(x);
  if(a==='aprobar'&&x)return resolver(x.id,'aprobado','');
  if(a==='observar'&&x){AP.obs=x.id;pintar();if(window.render)window.render();setTimeout(()=>{const t=document.getElementById('apb-ta');if(t)t.focus()},30);return}
  if(a==='cancelobs'){AP.obs=null;pintar();if(window.render)window.render();return}
  if(a==='enviarobs'&&x){const t=document.getElementById('apb-ta');return resolver(x.id,'observado',t?t.value:'')}
  if(a==='pedir'&&o){const k=kk(b.dataset.t,b.dataset.r);const prev=get(o.id,b.dataset.t,b.dataset.r);const info=AP['i_'+k]||(prev?{titulo:prev.titulo,detalle:prev.detalle,monto:prev.monto}:null);if(!info)return;
    await pedir(o.id,b.dataset.t,b.dataset.r,info.titulo,info.detalle,info.monto);toast('Enviado a la administración del cliente');pintar();if(window.render)window.render();return}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&AP.abierto){AP.abierto=false;AP.obs=null;pintar()}});
/* ---------- bandeja de notificaciones: todas las obras, siempre a mano ---------- */
AP.todas=[];AP.bx={abierto:false,filtro:null,obs:null,t:0};
const yo=()=>APR()?'aprobador':window.CLI?'cliente':'equipo';
const kVisto=()=>'apb_visto_'+(S.email||'');
const visto=()=>{try{return localStorage.getItem(kVisto())||''}catch(e){return ''}};
async function cargarTodas(forzar){if(!window.APB||!window.APB.todas||yo()==='cliente')return AP.todas;if(!forzar&&Date.now()-AP.bx.t<30000)return AP.todas;AP.bx.t=Date.now();
  const antes=new Set(AP.todas.map(x=>x.id+x.estado));const primera=!AP.bx.cargada;
  try{AP.todas=(await window.APB.todas())||[];AP.bx.cargada=true}catch(e){return AP.todas}
  const nuevos=primera?[]:AP.todas.filter(x=>!antes.has(x.id+x.estado)&&(yo()==='aprobador'?x.estado==='pendiente':x.estado!=='pendiente'));
  nuevos.forEach(x=>{const t=yo()==='aprobador'?`Nuevo para aprobar: ${x.titulo}`:`${x.estado==='aprobado'?'Aprobado':'Observado'}: ${x.titulo}`;toast(t);
    try{if(window.Notification&&Notification.permission==='granted')new Notification('Control de Obras',{body:t+(nombreObra(x.obra_id)?' · '+nombreObra(x.obra_id):''),tag:x.id})}catch(e){}});
  campana();if(AP.bx.abierto)pintarBx();return AP.todas}
const nombreObra=id=>((S.obras||[]).find(o=>o.id===id)||{}).nombre||'';
function contar(){const L=AP.todas;if(yo()==='aprobador')return L.filter(x=>x.estado==='pendiente').length;if(yo()==='cliente')return 0;const v=visto();return L.filter(x=>x.estado!=='pendiente'&&(x.resuelto||'')>v).length+(window.LPS_AV||[]).length+(window.VIE_AV||[]).length}
function campana(){if(yo()==='cliente'||!window.APB)return;const h=document.querySelector('header.top');if(!h)return;let b=h.querySelector('.apb-bell');
  if(!b){b=document.createElement('button');b.className='apb-bell';b.type='button';b.setAttribute('data-bx','abrir');const br=h.querySelector('.brand');(br||h.firstChild).after?br.after(b):h.prepend(b)}
  const n=contar();b.innerHTML=`<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 16V11a6 6 0 0112 0v5l2 2H4z"/><path d="M10 20a2 2 0 004 0"/></svg><span class="apb-bl">${yo()==='aprobador'?'Por aprobar':'Notificaciones'}</span>${n?`<b class="apb-bn">${n>99?'99+':n}</b>`:''}`;
  b.setAttribute('aria-label',(yo()==='aprobador'?'Por aprobar':'Notificaciones')+(n?`: ${n} nuevas`:''));b.classList.toggle('hay',!!n)}
function pintarBx(){let el=document.getElementById('apb-bx');if(!AP.bx.abierto){if(el)el.remove();document.body.classList.remove('apb-modal');return}
  const ap=yo()==='aprobador';const F=ap?[['pend','Pendientes'],['hechos','Resueltos'],['todo','Todo']]:[['resp','Respuestas'],['pend','Esperando'],['todo','Todo']];
  if(!AP.bx.filtro)AP.bx.filtro=F[0][0];const v=AP.bx.v0||'';
  const L=AP.todas.filter(x=>AP.bx.filtro==='todo'||(AP.bx.filtro==='pend'?x.estado==='pendiente':x.estado!=='pendiente')).sort((a,b)=>((b.resuelto||b.solicitado||'')).localeCompare(a.resuelto||a.solicitado||''));
  const cuenta=k=>AP.todas.filter(x=>k==='todo'||(k==='pend'?x.estado==='pendiente':x.estado!=='pendiente')).length;
  const fila=x=>{const nuevo=!ap&&x.estado!=='pendiente'&&(x.resuelto||'')>v;const TP={cert_contratista:'Certificado de contratista',cert_cliente:'Avance al cliente',pedido:'Pedido de materiales'}[x.tipo];
    return `<div class="bx-it ${x.estado} ${nuevo?'nuevo':''}">
      <div class="bx-top"><span class="apb-chip ${x.estado}">${x.estado==='pendiente'?(ap?'Por aprobar':'Esperando'):nombreEst[x.estado]}</span><span class="sub">${esc(nombreObra(x.obra_id))} · ${TP}</span><span class="sub bx-f">${fdA(x.resuelto||x.solicitado)}</span></div>
      <div><b>${esc(x.titulo||'')}</b>${x.monto?` <span class="num" style="white-space:nowrap">· ${gs(x.monto)} Gs</span>`:''}</div>
      ${x.detalle?`<div class="sub">${esc(x.detalle)}</div>`:''}
      ${x.estado==='observado'?`<div class="apb-com">“${esc(x.comentario||'')}”${x.resuelto_por?' — '+esc(x.resuelto_por):''}</div>`:x.estado==='aprobado'&&x.resuelto_por?`<div class="sub">Aprobado por ${esc(x.resuelto_por)}</div>`:''}
      ${AP.bx.obs===x.id?`<textarea class="apb-ta" id="bx-ta" rows="2" placeholder="¿Qué hay que revisar?"></textarea>`:''}
      <div class="apb-bt"><button class="btn sm ghost" data-bx="ver" data-id="${x.id}">Ver ›</button>
        ${ap&&x.estado==='pendiente'?(AP.bx.obs===x.id?`<button class="btn sm" data-bx="cancelobs">Cancelar</button><button class="btn sm primary" data-bx="enviarobs" data-id="${x.id}">Enviar observación</button>`:`<button class="btn sm" data-bx="observar" data-id="${x.id}">Observar</button><button class="btn sm primary" data-bx="aprobar" data-id="${x.id}">✓ Aprobar</button>`):''}</div></div>`};
  if(!el){el=document.createElement('div');el.id='apb-bx';document.body.appendChild(el)}
  const notif=window.Notification&&Notification.permission==='default';
  el.innerHTML=`<div class="rs-ov" data-bx="cerrar"></div><aside class="bx-dr" role="dialog" aria-modal="true" aria-label="Bandeja">
    <div class="rs-wh"><b>${ap?'Bandeja de aprobación':'Notificaciones'}</b><button class="rs-x" data-bx="cerrar" aria-label="Cerrar">✕</button></div>
    <div class="bx-f2">${F.map(([k,n])=>`<button class="chip-p" data-bx="filtro" data-f="${k}" aria-pressed="${AP.bx.filtro===k}">${n} <span class="sub">${cuenta(k)}</span></button>`).join('')}</div>
    ${!ap&&(window.LPS_AV||[]).length?`<div class="bx-lps"><b>Para planificar con tiempo</b>${window.LPS_AV.slice(0,8).map(x=>`<button class="bx-lpi ${x.g}" data-bx="lps" data-oid="${x.oid}" data-lps="${(x.go&&x.go.lps)||''}" data-s="${(x.go&&x.go.s)||''}"><span>${esc(x.t)}</span><span class="sub">${esc(x.obra||'')} · ${esc(x.d||'')}</span></button>`).join('')}</div>`:''}
    ${!ap&&(window.VIE_AV||[]).length?`<div class="bx-lps"><b>Rutina del viernes</b>${window.VIE_AV.slice(0,12).map((x,k)=>`<div class="bx-vie"><button class="bx-lpi ${x.g}" data-bx="vie" data-k="${k}"><span>${esc(x.t)}</span><span class="sub">${esc(x.obra||'')} · ${esc(x.d||'')}</span></button><button class="btn sm" data-bx="viehecho" data-k="${k}" aria-label="Marcar hecho">✓</button></div>`).join('')}</div>`:''}
    ${notif?`<button class="bx-act" data-bx="permiso">🔔 Avisarme en este dispositivo cuando llegue algo nuevo</button>`:''}
    <div class="bx-l">${L.map(fila).join('')||`<p class="sub" style="text-align:center;padding:30px 0">${AP.bx.filtro==='pend'?(ap?'No tenés nada pendiente de aprobar. 👍':'Nada esperando respuesta.'):'Sin novedades.'}</p>`}</div>
    <p class="sub bx-pie">${ap?'Acá llega todo lo que la oficina te envía para aprobar, de todas tus obras.':'Acá ves las respuestas de la administración del cliente: aprobados y observados.'} Se actualiza solo cada minuto.</p></aside>`;
  document.body.classList.add('apb-modal');const ta=document.getElementById('bx-ta');if(ta)ta.focus()}
document.addEventListener('click',async e=>{const b=e.target.closest('[data-bx]');if(!b)return;const a=b.dataset.bx;const x=AP.todas.find(r=>r.id===b.dataset.id);
  if(a==='abrir'){AP.bx.v0=visto();AP.bx.abierto=true;AP.bx.filtro=null;pintarBx();await cargarTodas(true);pintarBx();if(yo()!=='aprobador'){try{localStorage.setItem(kVisto(),new Date().toISOString())}catch(err){}campana()}return}
  if(a==='cerrar'){AP.bx.abierto=false;AP.bx.obs=null;pintarBx();campana();return}
  if(a==='vie'){const v=(window.VIE_AV||[])[+b.dataset.k];if(!v)return;AP.bx.abierto=false;pintarBx();if(typeof elegirObra==='function')elegirObra(v.oid);S.tab=v.go.tab;window.render();window.scrollTo(0,0);return}
  if(a==='viehecho'){const v=(window.VIE_AV||[])[+b.dataset.k];if(!v)return;try{await window.RUT.marcar(v.oid,v.rut.sem,v.rut.k,true)}catch(err){return toast('No se pudo guardar')}window.VIE_AV=window.VIE_AV.filter(i=>i!==v);if(window.MIDIA)window.MIDIA.recargar();toast('Hecho ✓');campana();return pintarBx()}
  if(a==='lps'){AP.bx.abierto=false;pintarBx();if(typeof elegirObra==='function')elegirObra(b.dataset.oid);window.LPS_IR={lps:b.dataset.lps||'prep',s:+b.dataset.s||null};S.tab='planificacion';window.render();window.scrollTo(0,0);return}
  if(a==='filtro'){AP.bx.filtro=b.dataset.f;return pintarBx()}
  if(a==='ver'&&x)return ir(x);
  if(a==='aprobar'&&x){await resolver(x.id,'aprobado','');campana();return}
  if(a==='observar'&&x){AP.bx.obs=x.id;return pintarBx()}
  if(a==='cancelobs'){AP.bx.obs=null;return pintarBx()}
  if(a==='enviarobs'&&x){const t=document.getElementById('bx-ta');if(!(t&&t.value.trim()))return toast('Escribí qué hay que revisar');await resolver(x.id,'observado',t.value);campana();return}
  if(a==='permiso'){try{const r=await Notification.requestPermission();toast(r==='granted'?'Listo: te vamos a avisar mientras tengas la app abierta':'No se activaron los avisos')}catch(err){}pintarBx()}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&AP.bx.abierto){AP.bx.abierto=false;pintarBx()}});
setInterval(()=>{if(document.querySelector('header.top'))cargarTodas(true)},60000);
window.APROB={campanaLps:()=>campana(),todas:()=>cargarTodas(),listaTodas:()=>AP.todas,campana,get:(t,r)=>{const o=OBA();return o?get(o.id,t,r):null},pedir,quitar,banner,chip,resumen:oid=>resumen(oid),check,abrir:()=>{AP.abierto=true;pintar()}};

const css=document.createElement('style');css.textContent=`
body.apb-modal{overflow:hidden}
.apb-win{z-index:91}#apb-pop .rs-ov{z-index:90}
.apb-pie{padding:10px 18px;border-top:1px solid var(--line);display:flex;justify-content:flex-end}
.apb-g{display:flex;flex-direction:column;gap:8px}
.apb-it{border:1px solid var(--line);border-radius:12px;padding:12px 14px;display:flex;flex-direction:column;gap:6px;background:var(--panel)}
.apb-it.pendiente{border-left:4px solid var(--warn)}.apb-it.observado{border-left:4px solid var(--bad)}.apb-it.aprobado{border-left:4px solid var(--ok)}
.apb-ih{display:flex;gap:10px;align-items:center;flex-wrap:wrap}.apb-ih b{flex:1;min-width:160px}.apb-m{font-weight:700}
.apb-bt{display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end}
.apb-com{background:var(--bad-bg);color:var(--bad);border-radius:8px;padding:6px 10px;font-size:14px}
.apb-ta{width:100%;border:1px solid var(--line);border-radius:8px;padding:8px 10px;font:inherit;resize:vertical;background:var(--panel);color:var(--ink);margin-top:6px}
.apb-chip{display:inline-block;font-size:11px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;border-radius:99px;padding:3px 9px;white-space:nowrap}
.apb-chip.pendiente{background:var(--warn-bg);color:var(--warn)}.apb-chip.aprobado{background:var(--ok-bg);color:var(--ok)}.apb-chip.observado{background:var(--bad-bg);color:var(--bad)}
.apb-bell{position:relative;display:flex;align-items:center;gap:8px;background:rgb(255 255 255/.08);color:var(--bg);border:1px solid rgb(255 255 255/.14);border-radius:10px;padding:7px 10px;cursor:pointer;font-family:var(--f-body);font-size:14px}
.apb-bell:hover{background:rgb(255 255 255/.14)}.apb-bell.hay{border-color:var(--accent)}
.apb-bn{background:var(--bad);color:#fff;border-radius:99px;min-width:20px;height:20px;padding:0 6px;font-size:12px;display:grid;place-items:center;margin-left:auto}
#apb-bx .rs-ov{z-index:92}
.bx-dr{position:fixed;top:0;right:0;bottom:0;width:min(480px,100%);background:var(--bg);z-index:93;display:flex;flex-direction:column;box-shadow:-8px 0 24px rgb(0 0 0/.2)}
.bx-dr .rs-wh{background:var(--panel)}
.bx-f2{display:flex;gap:6px;padding:10px 14px;background:var(--panel);border-bottom:1px solid var(--line);flex-wrap:wrap}.bx-f2 .chip-p{padding:4px 12px;font-size:13px}
.bx-f2 .chip-p[aria-pressed="true"]{background:var(--ink);color:var(--bg);border-color:var(--ink)}.bx-f2 .chip-p[aria-pressed="true"] .sub{color:inherit;opacity:.7}
.bx-act{margin:10px 14px 0;background:var(--warn-bg);color:var(--warn);border:0;border-radius:10px;padding:9px 12px;text-align:left;cursor:pointer;font-weight:600}
.bx-l{flex:1;overflow:auto;padding:12px 14px;display:flex;flex-direction:column;gap:10px}
.bx-it{background:var(--panel);border:1px solid var(--line);border-radius:12px;padding:12px;display:flex;flex-direction:column;gap:5px}
.bx-it.pendiente{border-left:4px solid var(--warn)}.bx-it.observado{border-left:4px solid var(--bad)}.bx-it.aprobado{border-left:4px solid var(--ok)}
.bx-it.nuevo{box-shadow:0 0 0 2px color-mix(in srgb,var(--accent) 60%,transparent)}
.bx-top{display:flex;gap:8px;align-items:center;flex-wrap:wrap;font-size:12px}.bx-f{margin-left:auto}
.bx-pie{padding:8px 14px 14px;margin:0;font-size:12px}
@media (max-width:899px){.apb-bell{position:absolute;top:10px;right:12px;padding:7px}.apb-bell .apb-bl{display:none}.apb-bn{position:absolute;top:-6px;right:-6px;margin:0}header.top{padding-right:64px}}
.apb-ban{display:grid;grid-template-columns:auto 1fr auto;gap:12px;align-items:center;border-radius:12px;padding:12px 14px;border:1px solid var(--line)}
.apb-ban>div:nth-child(2){display:flex;flex-direction:column;gap:2px;min-width:0}
.apb-ban.gris{grid-template-columns:1fr auto;background:var(--panel)}.apb-ban.gris>div:first-child{display:flex;flex-direction:column}
.apb-ban.ok{background:var(--ok-bg);border-color:transparent}.apb-ban.ok b{color:var(--ok)}
.apb-ban.bad{background:var(--bad-bg);border-color:transparent}.apb-ban.bad b{color:var(--bad)}
.apb-ban.warn{background:var(--warn-bg);border-color:transparent}.apb-ban.warn b{color:var(--warn)}
.apb-ic{width:32px;height:32px;border-radius:99px;display:grid;place-items:center;font-weight:800;background:var(--panel)}
.apb-ban.ok .apb-ic{color:var(--ok)}.apb-ban.bad .apb-ic{color:var(--bad)}.apb-ban.warn .apb-ic{color:var(--warn)}
@media (max-width:760px){.apb-ban{grid-template-columns:auto 1fr}.apb-ban>.apb-bt,.apb-ban>button{grid-column:1/-1;justify-self:stretch}.apb-ban.gris{grid-template-columns:1fr}.apb-bt{justify-content:stretch}.apb-bt .btn{flex:1}}
`;document.head.appendChild(css);
})();

(function(){
const dotO=oid=>{const o=(S.obras||[]).find(x=>x.id===oid);const c=o&&window.colorObra&&window.colorObra(o);return c?`<i class="md-dot" style="background:${c.hex}" aria-hidden="true"></i>`:''};
/* ============ Inicio "Mi día": bandeja única, semana y bitácora, y cartera de obras ============ */
const MD={vista:'dia',filtro:'Todo',datos:null,cargando:false,t:0,ord:'av',dir:-1};
try{const v=localStorage.getItem('md_vista');if(v==='obras')MD.vista='obras'}catch(e){}
const favs=()=>{try{return JSON.parse(localStorage.getItem('md_favs')||'[]')}catch(e){return[]}};
const hoyD=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const sumar=(s,n)=>{const d=new Date(s+'T12:00:00');d.setDate(d.getDate()+n);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const DS=['dom','lun','mar','mié','jue','vie','sáb'];const fd=s=>s?`${DS[new Date(s+'T12:00:00').getDay()]} ${s.slice(8,10)}/${s.slice(5,7)}`:'';
const M=n=>{const a=Math.abs(n||0);return a>=1e6?(a/1e6).toFixed(1).replace('.',',')+' M':gs(a)};
const puedeD=m=>{if(window.CLI)return window.CLI.mods.includes(m);if(window.COL)return window.COL.mods.includes(m);return true};
const corto=n=>String(n||'').split(' (')[0];
const est=o=>o.estado||(o.activa===false?'terminada':'activo');

async function cargar(){if(MD.cargando)return;MD.cargando=true;const h=hoyD();const items=[],eventos=[],bit=[],cart={};
  const t=async f=>{try{return await f()}catch(e){return null}};
  if(window.APROB)await t(()=>window.APROB.todas());
  const AP=window.APROB&&window.APROB.listaTodas?window.APROB.listaTodas():[];
  const apr=!!(window.CLI&&window.CLI.aprobador);
  const dow=new Date(h+'T12:00:00').getDay();const lun=sumar(h,dow===0?-6:1-dow);const vie=sumar(lun,4),sab=sumar(lun,5);
  const back=(dow+2)%7;const vref=sumar(h,-back);const RH=(!window.CLI&&!window.COL&&window.RUT)?await t(()=>window.RUT.list(vref)):null;
  await Promise.all(S.obras.filter(o=>est(o)!=='terminada').map(async o=>{const on=corto(o.nombre);const C=cart[o.id]={o,v:0,s:0,cert:0,pres:0,prox:null};
    const pr=(puedeD('presupuesto')||puedeD('contratistas'))&&window.PDB?await t(()=>window.PDB.get(o.id)):null;
    if(pr&&pr.items){const ix=pr.indice||1;const P=Object.fromEntries(pr.items.map(i=>[i.id,((+i.mat||0)+(+i.mo||0))*ix]));C.pres=pr.items.reduce((s,i)=>s+(+i.cant||0)*P[i.id],0);
      const a=pr.vinculos&&pr.vinculos._base_cobrada==='si'?{...(pr.base||{})}:{};(pr.certs||[]).forEach(c=>Object.entries(c.pres||{}).forEach(([k,v])=>a[k]=(a[k]||0)+v));C.cert=Object.entries(a).reduce((s,[k,v])=>s+v*(P[k]||0),0)}
    if(o.inicio&&o.inicio>=lun&&o.inicio<=sab)eventos.push({f:o.inicio,c:'ini',t:`Inicio de obra: ${on}`});
    if(!window.CLI&&puedeD('contratistas')&&window.CDB){const cs=await t(()=>window.CDB.list(o.id))||[];let hayCon=false;
      cs.forEach(c=>{const cert=c.certs||[];if((c.items||[]).length)hayCon=true;
        cert.forEach(x=>{const m=Object.entries(x.pres||{}).reduce((s,[k,q])=>{const it=(c.items||[]).find(i=>i.id===k);return s+(it?q*it.pu:0)},0);const pago=(c.des||[]).find(d=>d.cert===x.n);const fp=x.hasta?sumar(x.hasta,1):(x.fecha||h);
          if(!pago&&m>0){items.push({g:fp<h?'v':fp<=sumar(h,7)?'s':'l',tipo:'Pagos',obra:on,oid:o.id,t:`Pago a ${corto(c.nombre)} · certificado N°${x.n} · ${gs(m)} Gs`,d:fp<h?`Correspondía el ${fd(fp)}`:fp===h?'Hoy':`Se paga el ${fd(fp)}`,a:'Registrar pago',go:{cert:{cid:c.id,n:x.n}},f:fp});
            if(fp>=lun&&fp<=sab)eventos.push({f:fp,c:'pago',t:`Pago ${corto(c.nombre).split(' ')[0]} · ${M(m)}`})}
          if(x.fecha||x.hasta)bit.push({f:x.fecha||x.hasta,obra:on,oid:o.id,t:`Certificado N°${x.n} de ${corto(c.nombre)}`,s:`${gs(m)} Gs${pago?' · pagado':''}`,go:{cert:{cid:c.id,n:x.n}}})});
        const ult=cert.length?cert[cert.length-1]:null;if((c.items||[]).length&&(!ult||(ult.hasta||'')<vref))C.certPend=(C.certPend||0)+1;
        if(est(o)==='activo'&&(c.items||[]).length&&(!ult||(ult.hasta||'')<vie)&&dow>=4)items.push({g:'s',tipo:'Certificados',obra:on,oid:o.id,t:`Cerrar certificado de la semana · ${corto(c.nombre)}`,d:`Período al ${fd(vie)}`,a:'Emitir',go:{cert:{cid:c.id,n:(ult?ult.n:0)+1}},f:vie})});
      C.hayCon=hayCon;if(hayCon&&est(o)==='activo')eventos.push({f:vie,c:'cert',t:`Cierre de certificados · ${on}`})}
    if(puedeD('materiales')&&window.MDB){const ps=await t(()=>window.MDB.list(o.id))||[];
      ps.forEach(p=>{const its=p.items||[];const ok=its.filter(i=>i.rec&&(i.rec.cant==null||+i.rec.cant>=+i.cant)).length;
        if(!window.CLI&&its.length&&ok<its.length){const dias=p.fecha?Math.round((new Date(h)-new Date(p.fecha))/864e5):0;items.push({g:dias>10?'v':'s',tipo:'Pedidos',obra:on,oid:o.id,t:`Pedido N° ${p.numero}${p.ref?' · '+p.ref:''} · ${ok} de ${its.length} llegaron`,d:p.fecha?`Pedido el ${fd(p.fecha)}${dias>10?` · hace ${dias} días`:''}`:'',a:'Marcar llegada',go:{ped:p.id},f:p.fecha||''})}
        const r=its.map(i=>i.rec&&i.rec.fecha).filter(Boolean).sort().pop();if(r)bit.push({f:r,obra:on,oid:o.id,t:`Llegaron materiales del pedido N° ${p.numero}`,s:p.ref||'',go:{ped:p.id}})})}
    if(!window.CLI&&puedeD('tareas')&&window.TDB){const ts=await t(()=>window.TDB.list(o.id))||[];
      ts.forEach(x=>{if(!x.hecha){const g=x.fecha?(x.fecha<h?'v':x.fecha<=sumar(h,7)?'s':'l'):'l';items.push({g,tipo:'Tareas',obra:on,oid:o.id,t:x.titulo,d:x.fecha?(x.fecha<h?`Venció el ${fd(x.fecha)}`:x.fecha===h?'Hoy':fd(x.fecha)):'Sin fecha',a:'Marcar hecha',tarea:x,f:x.fecha||'9'});
          if(x.fecha&&x.fecha>=lun&&x.fecha<=sab)eventos.push({f:x.fecha,c:'',t:x.titulo})}
        else if(x.hecha_el){const fo=(x.adjuntos||[])[0];bit.push({f:x.hecha_el,obra:on,oid:o.id,t:x.titulo,s:'Tarea terminada',img:fo&&fo.src,go:{tab:'tareas'}})}
        if(!x.hecha&&(x.adjuntos||[]).length)bit.push({f:(x.adjuntos[x.adjuntos.length-1].fecha)||'',obra:on,oid:o.id,t:x.titulo,s:'Foto agregada',img:x.adjuntos[x.adjuntos.length-1].src,go:{tab:'tareas'}})})}
    if(!window.CLI&&puedeD('planificacion')&&window.LPS){const av=await t(()=>window.LPS.avisos(o.id,pr&&pr.items?pr:null));if(av){av.items.forEach(x=>items.push({...x,obra:on,oid:o.id}));av.eventos.forEach(ev=>{if(ev.f>=lun&&ev.f<=sab)eventos.push(ev)})}}
  }));
  AP.forEach(x=>{const o=S.obras.find(z=>z.id===x.obra_id);const on=o?corto(o.nombre):'';
    if(apr&&x.estado==='pendiente')items.push({g:'s',tipo:'Aprobaciones',obra:on,oid:x.obra_id,t:x.titulo+(x.monto?` · ${gs(x.monto)} Gs`:''),d:`Espera tu aprobación desde el ${fd((x.solicitado||'').slice(0,10))}`,a:'Revisar',bx:1,f:''});
    if(!window.CLI&&x.estado==='observado')items.push({g:'s',tipo:'Aprobaciones',obra:on,oid:x.obra_id,t:`${x.titulo} · observado`,d:`“${x.comentario||''}” — ${x.resuelto_por||'cliente'}`,a:'Corregir',bx:1,f:''});
    if(!window.CLI&&x.estado==='pendiente')items.push({g:'l',tipo:'Aprobaciones',obra:on,oid:x.obra_id,t:`${x.titulo} · esperando aprobación`,d:`Enviado el ${fd((x.solicitado||'').slice(0,10))}`,a:'Ver',bx:1,f:''});
    if(x.estado!=='pendiente'&&x.resuelto)bit.push({f:x.resuelto.slice(0,10),obra:on,oid:x.obra_id,t:`${x.titulo}: ${x.estado}`,s:x.resuelto_por?'por '+x.resuelto_por:'',bx:1})});
  items.forEach(i=>{const C=cart[i.oid];if(!C)return;if(i.g==='v')C.v++;else if(i.g==='s')C.s++;if(i.f&&i.f!=='9'&&i.f>=h&&(!C.prox||i.f<C.prox.f))C.prox={f:i.f,t:i.tipo==='Pagos'?'Pago':i.tipo==='Certificados'?'Cierre de certificado':i.tipo==='Tareas'?'Tarea':i.tipo}});
  Object.values(cart).forEach(C=>{if(!C.prox&&C.o.inicio&&C.o.inicio>=h)C.prox={f:C.o.inicio,t:'Inicio de obra'}});
  if(RH){const venc=back>2;
    const RT=[['cert','Preparar certificados de contratistas',{tab:'contratistas'}],['inf','Informe de avance semanal',{tab:'obra'}],['pla','Planilla de personal',{tab:'planilla'}]];
    Object.values(cart).filter(C=>est(C.o)==='activo').forEach(C=>{const on=corto(C.o.nombre);
      RT.forEach(([k,tt,go])=>{if(RH.some(r=>r.obra_id===C.o.id&&r.tipo===k))return;
        if(k==='cert'&&C.hayCon!==undefined&&(!C.hayCon||!C.certPend))return;
        items.push({g:venc?'v':'s',tipo:'Viernes',obra:on,oid:C.o.id,t:tt,d:(venc?`Era para el viernes ${fd(vref)}`:back===0?'Hoy es viernes':`Del viernes ${fd(vref)}`)+(k==='cert'&&C.certPend?` · ${C.certPend} contratista${C.certPend>1?'s':''} sin cerrar`:''),a:'Hecho ✓',go,f:vref,rut:{k,sem:vref}})})})}
  window.VIE_AV=items.filter(i=>i.tipo==='Viernes');
  if(back===0&&window.VIE_AV.length){try{const kN='vie_notif';if(localStorage.getItem(kN)!==h&&window.Notification&&Notification.permission==='granted'){const no=new Set(window.VIE_AV.map(i=>i.oid)).size;new Notification('Control de Obras',{body:`Es viernes: certificados de contratistas, informe de avance y planilla de personal · ${no} obra${no>1?'s':''}`,tag:'viernes-'+h});localStorage.setItem(kN,h)}}catch(e){}}
  const ordG={v:0,s:1,l:2};items.sort((a,b)=>ordG[a.g]-ordG[b.g]||(a.f||'9').localeCompare(b.f||'9'));
  window.LPS_AV=items.filter(i=>i.tipo==='Planificación'&&(i.g==='v'||i.g==='s'));if(window.APROB&&window.APROB.campanaLps)window.APROB.campanaLps();
  MD.datos={items,eventos,bit:bit.filter(b=>b.f).sort((a,b)=>b.f.localeCompare(a.f)).slice(0,6),cart,lun,h};MD.cargando=false;MD.t=Date.now();if(window.INICIO)window.INICIO.mount()}

function ir(go,oid){if(oid&&typeof elegirObra==='function')elegirObra(oid);
  if(go.cert){window.CERT_IR=go.cert;S.tab='contratistas'}else if(go.ped){window.PED_IR=go.ped;S.tab='materiales'}else if(go.tab){S.tab=go.tab;if(go.lps)window.LPS_IR=go}else S.tab='obra';
  window.render();window.scrollTo(0,0);if(typeof refrescar==='function')refrescar()}

function html(){const D=MD.datos;if(!D){if(!MD.cargando)cargar();return `<div class="md-load"><div class="sub">Preparando tu día…</div></div>`}
  if(Date.now()-MD.t>90000&&!MD.cargando)cargar();
  const quien=(window.CLI&&window.CLI.nombre)||(window.COL&&window.COL.nombre)||(S.email?S.email.split('@')[0]:'');
  let fecha=new Date().toLocaleDateString('es-PY',{weekday:'long',day:'numeric',month:'long'});fecha=fecha.charAt(0).toUpperCase()+fecha.slice(1);
  const TIP=['Todo',...['Viernes','Pagos','Certificados','Aprobaciones','Pedidos','Planificación','Tareas'].filter(k=>D.items.some(i=>i.tipo===k))];if(!TIP.includes(MD.filtro))MD.filtro='Todo';
  const vis=D.items.filter(i=>MD.filtro==='Todo'||i.tipo===MD.filtro);
  const G=[['v','Vencido'],['s','Esta semana'],['l','Más adelante / sin fecha']];
  const band=G.map(([g,n])=>{const L=vis.filter(i=>i.g===g);if(!L.length)return '';const ab=(MD.verMas||{})[g];const L2=ab?L:L.slice(0,g==='l'?4:6);
    return `<div class="md-gr ${g}">${n} · ${L.length}</div>`+L2.map(i=>{const k=D.items.indexOf(i);return `<div class="md-it ${g}"><span class="md-st"></span><button class="md-tx" data-md="ir" data-k="${k}"><b>${esc(i.t)}</b><span class="sub"><span class="md-tag">${dotO(i.oid)}${esc(i.obra)}</span>${esc(i.d)}</span></button><button class="md-act ${i.tipo==='Pagos'&&i.g!=='l'?'pri':''}" data-md="act" data-k="${k}">${i.a}</button></div>`}).join('')+(L.length>L2.length||ab?`<button class="md-mas" data-md="mas" data-g="${g}">${ab?'Ver menos':'Ver los '+(L.length-L2.length)+' restantes'}</button>`:'')}).join('');
  const dias=[0,1,2,3,4,5].map(n=>sumar(D.lun,n));
  const sem=dias.map(f=>{const ev=D.eventos.filter(e=>e.f===f);return `<div class="md-dia ${f===D.h?'hoy':''} ${f<D.h?'pas':''}"><h4><span>${DS[new Date(f+'T12:00:00').getDay()]}</span><span>${f.slice(8,10)}</span></h4>${ev.slice(0,4).map(e=>`<span class="md-ev ${e.c}" title="${esc(e.t)}">${esc(e.t)}</span>`).join('')}${ev.length>4?`<span class="sub">+${ev.length-4}</span>`:''}</div>`}).join('');
  const bit=D.bit.map((b,k)=>`<button class="md-post" data-md="bit" data-k="${k}">${b.img?`<img src="${b.img}" alt="">`:`<span class="md-th">${b.bx?'✓':b.go&&b.go.ped?'▣':'▤'}</span>`}<span><b>${esc(b.t)}</b><span class="sub"><span class="md-tag">${dotO(b.oid)}${esc(b.obra)}</span>${fd(b.f)}${b.s?' · '+esc(b.s):''}</span></span></button>`).join('')||'<p class="sub" style="padding:0 16px 14px">Todavía no hay movimientos.</p>';
  const fv=favs();const C=Object.values(D.cart).sort((a,b)=>(fv.includes(b.o.id)?1:0)-(fv.includes(a.o.id)?1:0)||cmp(a,b));
  const filaO=c=>{const st=(window.INICIO_STATS&&window.INICIO_STATS()[c.o.id])||{};const av=st.av!=null?st.av:(c.o.avance!=null&&c.o.avance!==''?+c.o.avance:null);
    return `<tr data-md="obra" data-id="${c.o.id}"><td><button class="md-star ${fv.includes(c.o.id)?'on':''}" data-md="fav" data-id="${c.o.id}" aria-label="Fijar obra">${fv.includes(c.o.id)?'★':'☆'}</button></td>
      <td><div class="md-obra">${c.o.foto?`<img src="${c.o.foto}" alt="">`:`<span class="md-av">${esc(c.o.nombre.split(' ').map(w=>w[0]).slice(0,2).join('').toUpperCase())}</span>`}<span><b>${esc(c.o.nombre)}</b><span class="sub">${esc(c.o.cliente||c.o.ubicacion||'')}</span></span></div></td>
      <td><span class="md-est e-${est(c.o)}">${({activo:'En ejecución',planificacion:'Planificación',pausada:'Pausada'})[est(c.o)]||est(c.o)}</span></td>
      <td><div class="md-bar"><span class="md-tr"><i style="width:${av==null?0:Math.max(1,Math.min(100,av))}%"></i></span><span class="num">${av==null?'—':String(Math.round(av*10)/10).replace('.',',')+'%'}</span></div></td>
      <td class="n num">${c.cert?M(c.cert):'—'}</td><td class="n num">${c.pres?M(c.pres):'—'}</td>
      <td><span class="md-pend">${c.v?`<span class="r">${c.v} vencido${c.v>1?'s':''}</span>`:''}${c.s?`<span class="y">${c.s} esta semana</span>`:''}${!c.v&&!c.s?'<span class="sub">Al día</span>':''}</span></td>
      <td>${c.prox?`${esc(c.prox.t)} · ${fd(c.prox.f)}`:'<span class="sub">—</span>'}</td></tr>`};
  const grp=(t,L)=>L.length?`<tr class="md-grp"><td colspan="8">${t} <span class="sub">${L.length}</span></td></tr>`+L.map(filaO).join(''):'';
  const tabla=grp('Obras propias',C.filter(c=>c.o.modo==='propia'))+grp('Solo gerencia',C.filter(c=>c.o.modo!=='propia'));
  return `
  <div class="md-head"><div><div class="sub">${esc(fecha)}${quien?' · '+esc(quien):''}</div><h2>${MD.vista==='dia'?'Mi día':'Cartera de obras'}</h2></div>
    <div class="md-seg" role="group" aria-label="Vista"><button data-md="vista" data-v="dia" aria-pressed="${MD.vista==='dia'}">Mi día</button><button data-md="vista" data-v="obras" aria-pressed="${MD.vista==='obras'}">Cartera de obras</button></div></div>
  ${MD.vista==='dia'?`<section class="md-cols">
    <div class="panel md-band"><div class="md-ph"><h3>Mi bandeja</h3><span class="sub">Lo que espera una acción tuya, de todas las obras</span></div>
      ${TIP.length>1?`<div class="md-chips">${TIP.map(k=>`<button data-md="filtro" data-f="${k}" aria-pressed="${MD.filtro===k}">${k}<span>${k==='Todo'?D.items.length:D.items.filter(i=>i.tipo===k).length}</span></button>`).join('')}</div>`:''}
      ${band||`<p class="md-vacio">Todo al día. 👍</p>`}</div>
    <div class="md-der"><div class="panel"><div class="md-ph"><h3>Esta semana</h3><span class="sub">Cierre viernes · pago sábado</span></div><div class="md-sem">${sem}</div></div>
      <div class="panel"><div class="md-ph"><h3>Bitácora</h3><span class="sub">Lo último que pasó en obra</span></div><div class="md-feed">${bit}</div></div></div></section>`
  :`<section class="panel"><div class="md-ph"><h3>Todas las obras</h3><span class="sub">Tocá una columna para ordenar · ☆ para fijar arriba · tocá la fila para entrar</span></div>
    <div class="tw"><table class="md-tab"><thead><tr><th></th><th><button data-md="ord" data-o="nombre">Obra</button></th><th>Estado</th><th><button data-md="ord" data-o="av">Avance</button></th><th class="n"><button data-md="ord" data-o="cert">Certificado</button></th><th class="n"><button data-md="ord" data-o="pres">Presupuesto</button></th><th><button data-md="ord" data-o="pend">Pendientes</button></th><th><button data-md="ord" data-o="prox">Próximo</button></th></tr></thead><tbody>${tabla}</tbody></table></div></section>`}`}
function cmp(a,b){const st=window.INICIO_STATS?window.INICIO_STATS():{};const v=c=>MD.ord==='nombre'?c.o.nombre.toLowerCase():MD.ord==='av'?((st[c.o.id]||{}).av||0):MD.ord==='pend'?c.v*100+c.s:MD.ord==='prox'?(c.prox?c.prox.f:'9'):(c[MD.ord]||0);const x=v(a),y=v(b);return (x>y?1:x<y?-1:0)*(MD.dir===-1?-1:1)}

document.addEventListener('click',async e=>{const b=e.target.closest('[data-md]');if(!b||!document.getElementById('ini-root'))return;const a=b.dataset.md;const D=MD.datos;
  if(a==='vista'){MD.vista=b.dataset.v;try{localStorage.setItem('md_vista',MD.vista)}catch(err){}return window.INICIO.mount()}
  if(a==='filtro'){MD.filtro=b.dataset.f;return window.INICIO.mount()}
  if(a==='mas'){MD.verMas=MD.verMas||{};MD.verMas[b.dataset.g]=!MD.verMas[b.dataset.g];return window.INICIO.mount()}
  if(a==='fav'){e.stopPropagation();const f=favs();const i=f.indexOf(b.dataset.id);if(i>=0)f.splice(i,1);else f.push(b.dataset.id);try{localStorage.setItem('md_favs',JSON.stringify(f))}catch(err){}return window.INICIO.mount()}
  if(a==='ord'){const o=b.dataset.o;MD.dir=MD.ord===o?-MD.dir:-1;MD.ord=o;return window.INICIO.mount()}
  if(a==='obra'){if(e.target.closest('[data-md="fav"]'))return;return ir({},b.dataset.id)}
  if(a==='bit'&&D){const x=D.bit[+b.dataset.k];if(!x)return;if(x.bx){const bb=document.createElement('button');bb.setAttribute('data-bx','abrir');document.body.appendChild(bb);bb.click();bb.remove();return}return ir(x.go||{},x.oid)}
  if((a==='ir'||a==='act')&&D){const x=D.items[+b.dataset.k];if(!x)return;
    if(x.bx){const bb=document.createElement('button');bb.setAttribute('data-bx','abrir');document.body.appendChild(bb);bb.click();bb.remove();return}
    if(x.rut&&a==='act'){try{await window.RUT.marcar(x.oid,x.rut.sem,x.rut.k,true)}catch(err){return toast('No se pudo guardar. Revisá la conexión.')}toast('Hecho ✓');D.items.splice(D.items.indexOf(x),1);window.VIE_AV=(window.VIE_AV||[]).filter(i=>i!==x);if(window.APROB)window.APROB.campana();return window.INICIO.mount()}
    if(x.tarea&&a==='act'){x.tarea.hecha=true;x.tarea.hecha_el=hoyD();try{await window.TDB.save(x.tarea)}catch(err){return toast('No se pudo guardar la tarea')}toast('Tarea hecha ✓');D.items.splice(D.items.indexOf(x),1);return window.INICIO.mount()}
    if(x.tarea)return ir({tab:'tareas'},x.oid);
    return ir(x.go||{},x.oid)}});
window.MIDIA={html,recargar:()=>{MD.datos=null;MD.t=0},activo:()=>!window.CLI||window.CLI.aprobador};

const css=document.createElement('style');css.textContent=`
.md-dot{display:inline-block;width:8px;height:8px;border-radius:99px;margin-right:5px;vertical-align:middle}
.md-load{padding:60px 0;text-align:center}
.md-head{display:flex;justify-content:space-between;align-items:flex-end;gap:14px;flex-wrap:wrap}.md-head h2{font-size:34px;line-height:1}
.md-seg{display:inline-flex;background:var(--chip);border-radius:12px;padding:3px;gap:2px}
.md-seg button{border:0;background:none;padding:7px 14px;border-radius:9px;font-weight:600;font-size:14px;cursor:pointer;color:inherit}
.md-seg button[aria-pressed="true"]{background:var(--panel);box-shadow:0 1px 3px rgb(0 0 0/.12)}
.md-cols{display:grid;grid-template-columns:minmax(0,1.6fr) minmax(0,1fr);gap:18px;align-items:start}
.md-der{display:flex;flex-direction:column;gap:18px;min-width:0}
#ini-root .panel{border-radius:16px}
.md-ph{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:14px 16px 10px;flex-wrap:wrap}.md-ph h3{margin:0;font-family:var(--f-display);font-size:21px;text-transform:uppercase;letter-spacing:.03em}
.md-chips{display:flex;gap:6px;flex-wrap:wrap;padding:0 16px 10px}
.md-chips button{border:1px solid var(--line);background:var(--panel);border-radius:99px;padding:4px 11px;font-size:13px;font-weight:600;cursor:pointer;color:inherit}
.md-chips button span{opacity:.6;margin-left:4px}.md-chips button[aria-pressed="true"]{background:var(--ink);color:var(--bg);border-color:var(--ink)}
.md-gr{padding:8px 16px 2px;font-size:12px;text-transform:uppercase;letter-spacing:.07em;font-weight:700}.md-gr.v{color:var(--bad)}.md-gr.s{color:var(--warn)}.md-gr.l{color:var(--muted)}
.md-it{display:grid;grid-template-columns:4px 1fr auto;gap:12px;align-items:center;padding:9px 16px;border-top:1px solid var(--line)}
.md-st{align-self:stretch;border-radius:4px;background:var(--line)}.md-it.v .md-st{background:var(--bad)}.md-it.s .md-st{background:var(--warn)}
.md-tx{display:flex;flex-direction:column;min-width:0;text-align:left;background:none;border:0;padding:0;cursor:pointer;color:inherit}.md-tx b{font-weight:600}.md-tx:hover b{text-decoration:underline;text-decoration-color:var(--line)}
.md-tag{display:inline-block;font-size:11px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;border-radius:6px;padding:1px 6px;margin-right:6px;background:var(--chip);color:var(--muted)}
.md-act{border:1px solid var(--line);background:var(--panel);border-radius:9px;padding:6px 11px;font-size:13px;font-weight:700;white-space:nowrap;cursor:pointer;color:inherit}
.md-act:hover{border-color:var(--accent)}.md-act.pri{background:var(--accent);border-color:var(--accent);color:var(--accent-ink)}
.md-mas{display:block;margin:6px 16px 12px;background:none;border:0;color:var(--muted);font-weight:600;cursor:pointer}
.md-vacio{padding:24px 16px;color:var(--muted)}
.md-sem{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:6px;padding:2px 16px 16px}
.md-dia{border:1px solid var(--line);border-radius:12px;padding:8px 6px;min-height:112px;display:flex;flex-direction:column;gap:5px;min-width:0}
.md-dia.hoy{border-color:var(--accent);box-shadow:inset 0 0 0 1px var(--accent)}.md-dia.pas{opacity:.6}
.md-dia h4{margin:0;font-size:12px;text-transform:uppercase;letter-spacing:.06em;color:var(--muted);display:flex;justify-content:space-between}
.md-ev{font-size:11.5px;line-height:1.25;border-radius:6px;padding:4px 5px;background:var(--chip);overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}
.md-ev.pago{background:var(--ok-bg);color:var(--ok);font-weight:600}.md-ev.cert{background:var(--warn-bg);color:var(--warn);font-weight:600}.md-ev.ini{background:color-mix(in srgb,var(--accent) 22%,transparent);font-weight:600}
.md-feed{display:flex;flex-direction:column}
.md-post{display:grid;grid-template-columns:64px 1fr;gap:12px;align-items:center;padding:9px 16px;border:0;border-top:1px solid var(--line);background:none;text-align:left;cursor:pointer;color:inherit}
.md-post:hover{background:color-mix(in srgb,var(--accent) 6%,var(--panel))}
.md-post img,.md-th{width:64px;height:50px;border-radius:8px;object-fit:cover;background:var(--chip);display:grid;place-items:center;color:var(--muted);font-size:18px}
.md-post>span:last-child{display:flex;flex-direction:column;min-width:0}.md-post b{font-weight:600}
.md-tab{width:100%;border-collapse:collapse;font-size:14px;min-width:780px}
.md-tab th{font-size:11px;text-transform:uppercase;letter-spacing:.07em;color:var(--muted);text-align:left;padding:10px 12px;border-bottom:1px solid var(--line);white-space:nowrap}
.md-tab th button{border:0;background:none;padding:0;font:inherit;color:inherit;text-transform:inherit;letter-spacing:inherit;cursor:pointer}
.md-tab td{padding:10px 12px;border-bottom:1px solid var(--line);vertical-align:middle}.md-tab .n{text-align:right}
.md-tab tbody tr{cursor:pointer}.md-tab tbody tr:hover td{background:color-mix(in srgb,var(--accent) 7%,var(--panel))}
.md-obra{display:flex;align-items:center;gap:10px}.md-obra img,.md-av{width:40px;height:40px;border-radius:10px;object-fit:cover;flex:none}
.md-av{background:var(--ink);color:var(--accent);display:grid;place-items:center;font-family:var(--f-display);font-weight:700}.md-obra b{display:block}
.md-est{font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.04em;border-radius:99px;padding:3px 9px;white-space:nowrap;background:var(--chip)}.md-est.e-activo{background:var(--ok-bg);color:var(--ok)}
.md-bar{display:flex;align-items:center;gap:8px;min-width:140px}.md-tr{flex:1;height:8px;border-radius:99px;background:var(--chip);position:relative;overflow:hidden}.md-tr i{position:absolute;inset:0 auto 0 0;background:var(--accent);border-radius:99px}
.md-pend{display:inline-flex;gap:4px;flex-wrap:wrap}.md-pend span{font-size:11.5px;font-weight:700;border-radius:99px;padding:2px 8px}.md-pend .r{background:var(--bad-bg);color:var(--bad)}.md-pend .y{background:var(--warn-bg);color:var(--warn)}
.md-star{border:0;background:none;font-size:18px;color:var(--muted);cursor:pointer}.md-star.on{color:var(--accent)}
.md-clasico{display:flex;justify-content:flex-end}.md-clasico button{background:none;border:0;color:var(--muted);font-size:13px;text-decoration:underline;cursor:pointer}
@media (max-width:1050px){.md-cols{grid-template-columns:1fr}}
@media (max-width:760px){.md-head h2{font-size:26px}.md-sem{grid-template-columns:repeat(3,minmax(0,1fr))}.md-it{grid-template-columns:4px 1fr}.md-act{grid-column:2;justify-self:start}}
`;document.head.appendChild(css);
})();

(function(){
/* ============ Dropbox: fotos del diario de obra (y archivos) guardados en el Dropbox del director ============ */
const KEY_DEF='6qsku5m91k10ias';
const LS={get:k=>{try{return localStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{v==null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){}}};
const appKey=()=>(KEY_DEF&&!/^__/.test(KEY_DEF)?KEY_DEF:'')||LS.get('dbx_key')||'';
const redir=()=>location.origin+location.pathname.replace(/index\.html$/,'');
const nube=()=>!!(window.USR&&window.USR.nube&&window.USR.nube());
const tok=()=>{try{return JSON.parse(LS.get('dbx_tok')||'null')}catch(e){return null}};
const b64u=buf=>btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const azar=n=>{const a=new Uint8Array(n);crypto.getRandomValues(a);return b64u(a.buffer).slice(0,n)};
/* Dropbox-API-Arg solo acepta ASCII: los acentos van como \uXXXX */
const argH=o=>JSON.stringify(o).replace(/[\u007f-￿]/g,c=>'\\u'+('000'+c.charCodeAt(0).toString(16)).slice(-4));

async function conectar(){
  if(!appKey()){const k=prompt('Pegá el "App key" de tu app de Dropbox (lo ves en dropbox.com/developers/apps → tu app → Settings):');if(!k)return;LS.set('dbx_key',k.trim())}
  const ver=azar(64);const ch=b64u(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(ver)));const st=azar(16);
  try{sessionStorage.setItem('dbx_pkce',JSON.stringify({ver,st,vuelta:location.hash||''}))}catch(e){}
  location.href='https://www.dropbox.com/oauth2/authorize?'+new URLSearchParams({client_id:appKey(),response_type:'code',code_challenge:ch,code_challenge_method:'S256',token_access_type:'offline',redirect_uri:redir(),state:st});
}
async function token(body){const r=await fetch('https://api.dropboxapi.com/oauth2/token',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams(body)});
  const j=await r.json().catch(()=>({}));if(!r.ok)throw new Error(j.error_description||j.error||'Dropbox no respondió');return j}
/* vuelta de la autorización: ?code=...&state=... */
async function volver(){const q=new URLSearchParams(location.search);const code=q.get('code'),st=q.get('state');if(!code||!st)return;
  let P=null;try{P=JSON.parse(sessionStorage.getItem('dbx_pkce')||'null')}catch(e){}
  if(!P||P.st!==st)return;
  history.replaceState(null,'',redir()+(P.vuelta||''));try{sessionStorage.removeItem('dbx_pkce')}catch(e){}
  try{const j=await token({code,grant_type:'authorization_code',code_verifier:P.ver,client_id:appKey(),redirect_uri:redir()});
    LS.set('dbx_tok',JSON.stringify({a:j.access_token,r:j.refresh_token,e:Date.now()+(j.expires_in-60)*1000}));
    const c=await api('users/get_current_account',null).catch(()=>null);if(c)LS.set('dbx_cta',c.name&&c.name.display_name||c.email||'');
    aviso('Dropbox conectado'+(c?' · '+(c.name&&c.name.display_name||''):''))}
  catch(e){aviso('No se pudo conectar Dropbox: '+e.message)}}
async function acceso(){const t=tok();if(!t)throw new Error('Dropbox no está conectado en este dispositivo');
  if(t.a&&Date.now()<t.e)return t.a;
  const j=await token({grant_type:'refresh_token',refresh_token:t.r,client_id:appKey()});t.a=j.access_token;t.e=Date.now()+(j.expires_in-60)*1000;LS.set('dbx_tok',JSON.stringify(t));return t.a}
async function api(ruta,body){const a=await acceso();const r=await fetch('https://api.dropboxapi.com/2/'+ruta,{method:'POST',headers:{Authorization:'Bearer '+a,...(body!=null?{'Content-Type':'application/json'}:{})},body:body!=null?JSON.stringify(body):null});
  const j=await r.json().catch(()=>({}));if(!r.ok){const e=new Error(j.error_summary||('Error '+r.status));e.dbx=j;throw e}return j}
/* enlaces de fotos: se guarda el enlace normal de Dropbox y se muestra con el servidor de contenido directo */
const limpiaQ=u=>{try{const x=new URL(u);x.searchParams.delete('dl');x.searchParams.delete('raw');return x}catch(e){return null}};
const crudo=u=>{const x=limpiaQ(u);if(!x)return u;x.searchParams.set('dl','0');return x.toString()};
const src=u=>{if(!u||/^data:/.test(u))return u;const x=limpiaQ(u);if(!x||!/(^|\.)dropbox\.com$/.test(x.hostname))return u;x.hostname='dl.dropboxusercontent.com';return x.toString()};
const alt=u=>{const x=limpiaQ(u);if(!x||!/dropbox/.test(x.hostname))return '';x.hostname='www.dropbox.com';x.searchParams.set('raw','1');return x.toString()};
const ver=u=>{const x=limpiaQ(u);if(!x||!/dropbox/.test(x.hostname))return u;x.hostname='www.dropbox.com';x.searchParams.set('dl','0');return x.toString()};
async function enlace(path){try{const j=await api('sharing/create_shared_link_with_settings',{path,settings:{requested_visibility:'public'}});return crudo(j.url)}
  catch(e){const L=await api('sharing/list_shared_links',{path,direct_only:true});if(L.links&&L.links[0])return crudo(L.links[0].url);throw e}}
async function subir(blob,path){const a=await acceso();
  const r=await fetch('https://content.dropboxapi.com/2/files/upload',{method:'POST',headers:{Authorization:'Bearer '+a,'Content-Type':'application/octet-stream','Dropbox-API-Arg':argH({path,mode:'add',autorename:true,mute:true})},body:blob});
  const j=await r.json().catch(()=>({}));if(!r.ok)throw new Error(j.error_summary||('No se pudo subir ('+r.status+')'));
  return{path:j.path_display,url:await enlace(j.path_lower)}}
/* achica la foto antes de subir: ahorra espacio y datos del celular */
async function achicar(file,max,q){max=max||1600;q=q||0.8;
  let im=null;try{im=await createImageBitmap(file,{imageOrientation:'from-image'})}catch(e){try{im=await createImageBitmap(file)}catch(e2){im=null}}
  if(!im){try{im=await new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=URL.createObjectURL(file)})}catch(e){return file}}
  try{const w=im.width||im.naturalWidth,h=im.height||im.naturalHeight;const k=Math.min(1,max/Math.max(w,h));const c=document.createElement('canvas');c.width=Math.round(w*k);c.height=Math.round(h*k);
    c.getContext('2d').drawImage(im,0,0,c.width,c.height);const b=await new Promise(ok=>c.toBlob(ok,'image/jpeg',q));return b&&b.size<file.size?b:(b||file)}catch(e){return file}}
const aDataURL=b=>new Promise(ok=>{const r=new FileReader();r.onload=()=>ok(r.result);r.readAsDataURL(b)});
const limpio=s=>String(s||'Obra').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^\w .-]+/g,'').replace(/\s+/g,' ').trim().slice(0,60)||'Obra';
/* sube las fotos de una nota: en la web real van a Dropbox; en la demo quedan en este navegador */
async function subirFotos(files,obra,fecha,progreso){const out=[];let i=0;
  for(const f of files){i++;progreso&&progreso(i,files.length);
    if(!nube()){const b=await achicar(f,900,0.72);out.push({url:await aDataURL(b),nombre:f.name,demo:true});continue}
    const b=await achicar(f);const hh=new Date().toTimeString().slice(0,8).replace(/:/g,'');
    const r=await subir(b,`/${limpio(obra)}/Diario de obra/${fecha}/${fecha}_${hh}_${i}.jpg`);out.push({url:r.url,path:r.path,nombre:f.name})}
  return out}
async function borrar(path){try{await api('files/delete_v2',{path})}catch(e){}}
function desconectar(){const t=tok();LS.set('dbx_tok',null);LS.set('dbx_cta',null);if(t&&t.a)fetch('https://api.dropboxapi.com/2/auth/token/revoke',{method:'POST',headers:{Authorization:'Bearer '+t.a}}).catch(()=>{})}
const aviso=m=>{if(typeof toast==='function')toast(m);else console.log(m)};
window.DBX={src,alt,ver,nube,conectado:()=>!nube()||!!tok(),cuenta:()=>LS.get('dbx_cta')||'',conectar,desconectar,subirFotos,subir,borrar,appKey};

/* si una foto no carga por el servidor directo, prueba el enlace común; si tampoco, deja un enlace para abrirla en Dropbox */
document.addEventListener('error',e=>{const i=e.target;if(!i||i.tagName!=='IMG'||!i.dataset.dbx)return;
  if(i.dataset.paso!=='2'&&i.dataset.alt){i.dataset.paso='2';i.src=i.dataset.alt;return}
  const a=document.createElement('a');a.href=i.dataset.dbx;a.target='_blank';a.rel='noopener';a.className='fv-ko';a.textContent='Ver en Dropbox';const b=i.closest('button');(b||i).replaceWith(a)},true);
/* visor de fotos (sirve para el diario en el inicio y en el cronograma) */
document.addEventListener('click',e=>{const t=e.target.closest('[data-fotov]');if(!t)return;e.preventDefault();e.stopPropagation();
  const g=t.closest('[data-fotog]');const L=g?[...g.querySelectorAll('[data-fotov]')].map(x=>x.dataset.fotov):[t.dataset.fotov];let i=Math.max(0,L.indexOf(t.dataset.fotov));
  const ov=document.createElement('div');ov.className='fv-ov';const pinta=()=>{ov.innerHTML=`<img src="${src(L[i])}" data-dbx="${ver(L[i])}" data-alt="${alt(L[i])}" alt="Foto de obra"><button class="fv-x" aria-label="Cerrar">✕</button>${L.length>1?`<button class="fv-p" aria-label="Anterior">‹</button><button class="fv-n" aria-label="Siguiente">›</button><span class="fv-c">${i+1} / ${L.length}</span>`:''}`};pinta();
  ov.addEventListener('click',ev=>{if(ev.target.closest('.fv-p')){i=(i-1+L.length)%L.length;return pinta()}if(ev.target.closest('.fv-n')){i=(i+1)%L.length;return pinta()}if(ev.target.tagName!=='IMG')ov.remove()});
  const k=ev=>{if(!document.body.contains(ov))return document.removeEventListener('keydown',k);if(ev.key==='Escape')ov.remove();if(ev.key==='ArrowRight'){i=(i+1)%L.length;pinta()}if(ev.key==='ArrowLeft'){i=(i-1+L.length)%L.length;pinta()}};document.addEventListener('keydown',k);
  document.body.appendChild(ov)},true);
const css=document.createElement('style');css.textContent=`
.fv-ko{display:flex;align-items:center;justify-content:center;aspect-ratio:1;border:1px dashed var(--line);border-radius:8px;font-size:12px;text-align:center;padding:4px;color:inherit}
.fv-ov{position:fixed;inset:0;z-index:200;background:rgb(0 0 0/.88);display:flex;align-items:center;justify-content:center;padding:16px}
.fv-ov img{max-width:100%;max-height:100%;object-fit:contain;border-radius:6px}
.fv-ov button{position:absolute;background:rgb(255 255 255/.14);color:#fff;border:0;border-radius:99px;width:44px;height:44px;font-size:24px;cursor:pointer}
.fv-x{top:14px;right:14px}.fv-p{left:12px;top:50%;transform:translateY(-50%)}.fv-n{right:12px;top:50%;transform:translateY(-50%)}
.fv-c{position:absolute;bottom:16px;left:50%;transform:translateX(-50%);color:#fff;font-size:13px;background:rgb(0 0 0/.4);padding:3px 10px;border-radius:99px}`;
document.head.appendChild(css);
volver();
})();

(function(){
/* ============ Cronograma de obra: plan por rubro vs avance real (pagos semanales) y desembolso mes a mes ============ */
const CR={edit:false,imp:null,borr:false,dur:32};
const MES=['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'];
/* fecha 'aaaa-mm-dd' → n° de día. Se memoriza: los cálculos del cronograma la llaman miles de veces */
const DNC=new Map();const dn=s=>{let v=DNC.get(s);if(v!==undefined)return v;const[a,b,c]=String(s).slice(0,10).split('-').map(Number);v=Date.UTC(a,b-1,c)/864e5;if(DNC.size>5000)DNC.clear();DNC.set(s,v);return v};
const nd=n=>new Date(n*864e5).toISOString().slice(0,10);
const hoyN=()=>{const d=new Date();return Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5};
const fdm=s=>{if(!s)return '';const[a,b,c]=s.split('-');return `${c}/${b}/${a.slice(2)}`};
const mesTxt=s=>{const[a,b]=s.split('-');return MES[+b-1]+' '+a.slice(2)};
const M=n=>{const a=Math.abs(n);return a>=1e9?(n/1e9).toFixed(2).replace('.',',')+' mil M':a>=1e6?(n/1e6).toFixed(1).replace('.',',')+' M':gs(n)};
const pct=x=>(Math.round(x*1000)/10).toString().replace('.',',')+'%';
const nrm=t=>String(t??'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/^\s*\d+[.)-]?\s*/,'').replace(/\(.*?\)/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const rnum=t=>{const m=String(t||'').match(/^\s*(\d+)/);return m?m[1]:''};

function ctx(){const P=window.PRES_DOC&&window.PRES_DOC();if(!P||!P.doc)return null;const A=window.PRES.analizar(P.doc,P.con);return{...P,A,C:P.doc.cronograma||null}}
/* fracción del tramo cumplida al día x (lineal por días) */
const frac=(t,x)=>{const d=dn(t.d),h=dn(t.h);if(x<d)return 0;if(x>=h)return 1;return (x-d+1)/(h-d+1)};
function planAl(A,C,x,soloK){let s=0;for(const r of A.rubros){if(soloK!=null&&String(r.k)!==String(soloK))continue;const c=C&&C.rubros[r.k];if(!c)continue;for(const t of c.tramos)s+=r.tot*t.p*frac(t,x)}return s}
function realAl(A,x,campo){let v=0;for(const p of A.curva){if(dn(p.f)<=x)v=p[campo];else break}return v}
function rango(A,C){const L=[];for(const r of A.rubros){const c=C&&C.rubros[r.k];if(c)for(const t of c.tramos){L.push(dn(t.d),dn(t.h))}}
  A.curva.forEach(p=>L.push(dn(p.f)));if(C&&C.inicio)L.push(dn(C.inicio));L.push(hoyN());return{a:Math.min(...L),b:Math.max(...L)}}
/* lluvia: días de obra perdidos (libro de lluvias) corren el cronograma */
const nn=v=>String(Math.round((v||0)*10)/10).replace('.',',');
function lluvias(C){let L=[];try{L=(window.ASIS_LLUVIAS&&window.ASIS_LLUVIAS())||[]}catch(e){}const d0=C&&C.inicio?dn(C.inicio):-1e9;
  return L.filter(r=>r&&r.f&&dn(r.f)>=d0).map(r=>({n:dn(r.f),p:Number(r.p)||0,f:r.f,af:r.af})).sort((a,b)=>a.n-b.n)}
function perdAl(LL,x){let s=0;for(const r of LL){if(r.n<=x)s+=r.p;else break}return s}
const planAj=(A,C,LL)=>x=>planAl(A,C,x-perdAl(LL,x));
function atraso(A,C,P,H,ej){if(ej<P(H)){let x=H;while(x>dn('2000-01-01')&&P(x)>ej)x--;return H-x}let x=H;const R=rango(A,C);while(x<R.b+400&&P(x)<ej)x++;return -(x-H)}
/* ---------- atraso por rubro (avance físico, sin plata) ---------- */
const metodo=C=>C&&C.metodo==='plata'?'plata':'rubros';
function porRubro(A,C,LL,H){H=H??hoyN();const xa=H-perdAl(LL,H);const man=C.real||{};const EX=C.excl||{},IX=C.itExcl||{};
  return A.rubros.filter(r=>r.tot>0&&C.rubros[r.k]&&(C.rubros[r.k].tramos||[]).length).map(r=>{
    const T=C.rubros[r.k].tramos;const pT=T.reduce((s,t)=>s+t.p,0)||1;const pd=x=>T.reduce((s,t)=>s+t.p*frac(t,x),0)/pT;
    const pi=Math.min(...T.map(t=>dn(t.d))),pf=Math.max(...T.map(t=>dn(t.h)));
    const its=(r.items||[]).filter(i=>!IX[i.id]);const nx=(r.items||[]).length-its.length;
    const tot2=nx?its.reduce((s,i)=>s+i.cant*i.precio,0):r.tot,ej2=nx?its.reduce((s,i)=>s+i.ej*i.precio,0):r.ej;
    const real=tot2>0?Math.min(1,ej2/tot2):0,deb=pd(xa);const se=(r.serie||[]).filter(p=>dn(p.f)<=H);const m=man[r.k]||{};
    const ri=m.ini||(se.find(p=>p.v>0)||{}).f||null;
    const rf=m.fin||(tot2>0&&real>=0.999?((se.find(p=>p.v>=tot2*0.999)||{}).f||nd(H)):null);
    let piA=pi;while(piA<pi+400&&piA-perdAl(LL,piA)<pi)piA++;const difI=ri?Math.round(dn(ri)-piA):null;
    const RI=r.items||[];const conT=T.length===RI.length&&RI.length>1;
    const det=RI.map((it,i)=>{const t=conT?T[i]:null;const rl=it.cant>0?Math.min(1,it.ej/it.cant):0;const o={id:it.id,n:it.n,desc:it.desc,unidad:it.unidad,cant:it.cant,ej:it.ej,real:rl,excl:!!IX[it.id]};
      if(!t)return o;const a=dn(t.d),b=dn(t.h);let aA=a;while(aA<a+400&&aA-perdAl(LL,aA)<a)aA++;const db=frac(t,xa);let at=0,es;
      if(o.excl)es='excl';else if(rl>=0.999)es='term';else if(rl<=0&&db<=0)es='nada';else{let y=a-1;if(rl>0)while(y<b+400&&frac(t,y)<rl-1e-9)y++;at=Math.round(xa-y);es=at>7?'mal':at<-7?'bien':'ok'}
      return{...o,pi:a,pf:b,piA:aA,deb:db,atr:at,est:es}});
    let atr=0,est;
    if(EX[r.k]||tot2<=0){est='excl'}
    else if(rf){atr=Math.round(dn(rf)-(pf+perdAl(LL,dn(rf))));est='term'}
    else if(real<=0&&deb<=0){est='nada'}
    else{let y=pi-1;if(real>0)while(y<pf+400&&pd(y)<real-1e-9)y++;atr=Math.round(xa-y);est=atr>7?'mal':atr<-7?'bien':'ok'}
    return{k:r.k,nombre:String(r.nombre).replace(/^\d+[.)]?\s*/,''),tot:r.tot,real,deb,pi,pf,piA,difI,det,conT,ri,rf,atr,est,man:!!(m.ini||m.fin),nx,items:r.items||[]}})}
function vDet(x){const sitI=d=>d.est==='mal'?['mal',`${d.atr} días atrasado`]:d.est==='ok'?['ok','En tiempo']:d.est==='bien'?['bien',`${-d.atr} días adelantado`]:d.est==='term'?['ok','Terminado']:d.est==='nada'?['nada','Todavía no le toca']:d.est==='excl'?['nada','No se cuenta']:['nada','—'];
  const ord={mal:0,ok:1,bien:2,term:3,nada:4,excl:5};const L=x.det.slice().sort((a,b)=>x.conT?(ord[a.est]-ord[b.est]||(a.est==='mal'?b.atr-a.atr:a.pi-b.pi)):0);
  return L.map(d=>{const st=sitI(d);return `<tr class="cr-ir"><td class="rn"><span class="sub">${esc(d.n||'')}</span> ${esc(d.desc||'')}</td><td class="num rp" data-l="Plan">${d.pi!=null?`Inicio <b>${fdm(nd(d.pi))}</b> → ${fdm(nd(d.pf))}${d.piA>d.pi?`<div class="sub">con la lluvia: ${fdm(nd(d.piA))}</div>`:''}`:'<span class="sub">sin fecha propia</span>'}</td>
    <td class="num rr" data-l="Hecho">${String(Math.round(d.ej*100)/100).replace('.',',')} de ${String(d.cant).replace('.',',')} ${esc(d.unidad||'')}</td><td class="n rd" data-l="Debería">${d.deb!=null?pct(d.deb):'—'}</td><td class="n rv" data-l="Va"><b>${pct(d.real)}</b></td><td class="rs">${d.est?`<span class="cr-st ${st[0]}">${st[1]}</span>`:''}</td>${window.CLI?'':'<td class="rb"></td>'}</tr>`}).join('')+(x.conT?'':`<tr class="cr-ir"><td colspan="7" class="sub">El cronograma de este rubro no tiene fechas por ítem: se muestra solo cuánto va de cada uno.</td></tr>`)}
function resRub(L){const act=L.filter(x=>x.est==='mal'||x.est==='ok'||x.est==='bien');const w=x=>x.pf-x.pi+1;const sw=act.reduce((s,x)=>s+w(x),0);
  const prom=act.length?Math.round(act.reduce((s,x)=>s+x.atr,0)/act.length):0;const atr=L.filter(x=>x.est==='mal').sort((a,b)=>b.atr-a.atr);
  return{prom,act:act.length,atr,term:L.filter(x=>x.est==='term').length,tot:L.filter(x=>x.est!=='excl').length,excl:L.filter(x=>x.est==='excl').length}}
/* ---------- próximas semanas, notas de obra y fin proyectado ---------- */
const DSEM=['dom','lun','mar','mié','jue','vie','sáb'];const fds=n=>DSEM[new Date(n*864e5).getUTCDay()]+' '+fdm(nd(n)).slice(0,5);
function proximas(A,C,dias){dias=dias||21;const H=hoyN();const sh=Math.round(perdAl(lluvias(C),H));const EX=C.excl||{};const L=[];
  for(const r of A.rubros){const c=C.rubros[r.k];if(!c||!(c.tramos||[]).length||EX[r.k])continue;const pi=Math.min(...c.tramos.map(t=>dn(t.d)))+sh,pf=Math.max(...c.tramos.map(t=>dn(t.h)))+sh;
    const nom=String(r.nombre).replace(/^\d+[.)]?\s*/,'');const real=r.tot?r.ej/r.tot:0;
    if(pi>H&&pi<=H+dias&&real<=0)L.push({n:pi,t:'arranca',nom});if(pf>=H&&pf<=H+dias&&real<0.999)L.push({n:pf,t:'termina',nom,real})}
  return L.sort((a,b)=>a.n-b.n)}
const notasDe=C=>{const o=window.ASIS_OBRA&&window.ASIS_OBRA();const L=o&&window.DIARIO&&window.DIARIO.lista(o.id);
  if(L)return L.map(n=>({id:n.id,f:n.fecha,hecho:n.hecho,freno:n.freno,sigue:n.sigue,c:n.creado||''})).sort((a,b)=>a.f<b.f?1:a.f>b.f?-1:a.c<b.c?1:-1);
  if(o&&window.DIARIO)window.DIARIO.asegurar(o.id,()=>{if(document.getElementById('crono-root'))mount()});
  return ((C&&C.notas)||[]).slice().sort((a,b)=>a.f<b.f?1:a.f>b.f?-1:(b.id||0)-(a.id||0))};
function vProx(A,C,max){const L=proximas(A,C);const v=max?L.slice(0,max):L;
  return v.length?`<ul class="cr-px">${v.map(x=>`<li><span class="cr-pxd">${fds(x.n)}</span><span class="cr-pxt ${x.t}">${x.t==='arranca'?'Arranca':'Termina'}</span><span class="cr-pxn">${esc(x.nom)}${x.t==='termina'&&x.real!=null?` <span class="sub">(va ${pct(x.real)})</span>`:''}</span></li>`).join('')}${max&&L.length>max?`<li class="sub">y ${L.length-max} más</li>`:''}</ul>`:'<p class="sub" style="margin:0">Ningún rubro arranca ni termina en las próximas 3 semanas.</p>'}
function vNota(n,ed){return `<article class="cr-nt"><div class="cr-nth"><b>${fds(dn(n.f))}</b>${ed?`<span class="cr-nta"><button class="btn sm ghost" data-cr="nota-ed" data-id="${n.id}">Editar</button><button class="btn sm ghost" data-cr="nota-del" data-id="${n.id}" ${CR.notaDel===n.id?'style="color:var(--bad)"':''}>${CR.notaDel===n.id?'¿Borrar? Tocá otra vez':'Borrar'}</button></span>`:''}</div>
  ${n.hecho?`<p><span class="cr-ntl">Se hizo</span>${esc(n.hecho)}</p>`:''}${n.freno?`<p><span class="cr-ntl fr">Frenó</span>${esc(n.freno)}</p>`:''}${n.sigue?`<p><span class="cr-ntl sg">Sigue</span>${esc(n.sigue)}</p>`:''}</article>`}
function dbxLinea(){const D=window.DBX;if(!D)return '';const ok=D.conectado();
  return ok?`<label class="btn sm" style="cursor:pointer;align-self:flex-start">+ Agregar fotos<input type="file" id="cr-nfotos" accept="image/*" multiple hidden></label><span class="sub">${D.nube()?`Se guardan en tu Dropbox${D.cuenta()?' ('+esc(D.cuenta())+')':''} · <button type="button" class="lnk" data-cr="dbx-off">desconectar</button>`:'En la demo las fotos quedan en este navegador; en tu web van a tu Dropbox.'}</span>`
   :`<span class="sub">Para subir fotos, conectá tu Dropbox en este dispositivo (una sola vez).</span><button type="button" class="btn sm" data-cr="dbx-on" style="align-self:flex-start">Conectar Dropbox</button>`}
function vNotas(C){if(window.DIARIO){const N=notasDe(C);const vis=CR.notasAb?N:N.slice(0,3);
    return `${window.CLI?'':'<p class="sub" style="margin:0">El diario ahora se escribe en el inicio de la obra, en <b>Día a día</b>, al lado de las fotos de cada día. <button type="button" class="lnk" data-tab="obra">Ir a escribir</button></p>'}${vis.map(n=>vNota(n,false)).join('')||'<p class="sub" style="margin:0">Todavía no hay notas de obra.</p>'}${N.length>3?`<button class="btn sm ghost" data-cr="notas-ab" style="align-self:flex-start">${CR.notasAb?'Ver solo las últimas':`Ver las ${N.length} notas`}</button>`:''}`}
  const N=notasDe(C);const ed=!window.CLI;const e=CR.notaEd?N.find(x=>x.id===CR.notaEd)||{}:null;const ab=CR.notasAb;const vis=ab?N:N.slice(0,3);
  const form=ed?`<form class="cr-nf" id="cr-nf">${e?`<b>Editando la nota del ${fdm(e.f)}</b>`:'<b>Nota de hoy</b>'}
    <label>Fecha<input type="date" name="f" value="${e?e.f:nd(hoyN())}" required></label>
    <label>Qué se hizo<textarea name="hecho" rows="2" placeholder="Ej.: se terminó el encadenado inferior de los locales 1 a 3">${esc(e&&e.hecho||'')}</textarea></label>
    <label>Qué frenó <span class="sub">(opcional)</span><textarea name="freno" rows="2" placeholder="Ej.: 2 días de lluvia, demora del hierro">${esc(e&&e.freno||'')}</textarea></label>
    <label>Qué sigue<textarea name="sigue" rows="2" placeholder="Ej.: mampostería de elevación y columnas">${esc(e&&e.sigue||'')}</textarea></label>
    <div class="bar"><button class="btn primary" id="cr-nfb">${e?'Guardar cambios':'Publicar nota'}</button>${e?'<button type="button" class="btn ghost" data-cr="nota-cancel">Cancelar</button>':''}</div></form>`:'';
  return `${form}${vis.map(n=>vNota(n,ed)).join('')||(ed?'':'<p class="sub" style="margin:0">Todavía no hay notas de obra.</p>')}${N.length>3?`<button class="btn sm ghost" data-cr="notas-ab" style="align-self:flex-start">${ab?'Ver solo las últimas':`Ver las ${N.length} notas`}</button>`:''}`}
const planificado=C=>C&&Object.values(C.rubros||{}).some(r=>r.tramos&&r.tramos.length);

/* ---------- vista ---------- */
function html(){const X=ctx();if(!X)return '<p class="sub">Cargá primero el presupuesto de la obra.</p>';const{A,C}=X;
  if(!planificado(C)&&window.CLI)return '<div class="panel" style="padding:16px">Esta obra todavía no tiene cronograma cargado.</div>';
  if(!planificado(C)||CR.edit)return vEditor(X);
  const H=hoyN();const LL=lluvias(C);const PA=planAj(A,C,LL);const perd=perdAl(LL,H);const nll=LL.filter(r=>r.n<=H).length;
  const plan=PA(H),planO=planAl(A,C,H),ej=realAl(A,H,'ej'),ce=realAl(A,H,'ce');const tot=A.tot||1;
  const atr=atraso(A,C,PA,H,ej),atrO=perd>0?atraso(A,C,x=>planAl(A,C,x),H,ej):atr;
  const est=Math.abs(atr)<=7?'ok':atr>0?'mal':'bien';const porLl=perd>0&&atrO>7&&est!=='mal';
  const semP=`<div class="cr-sem ${est}"><div><span class="sub">Hoy deberías llevar</span><b>${pct(plan/tot)}</b><small>${perd>0?`descontando ${nn(perd)} día${perd===1?'':'s'} de lluvia · sin lluvia ${pct(planO/tot)}`:`Gs ${M(plan)} según cronograma`}</small></div>
     <div><span class="sub">Llevás ejecutado</span><b>${pct(ej/tot)}</b><small>Gs ${M(ej)} · pagos semanales a contratistas</small></div>
     <div><span class="sub">Certificado al cliente</span><b>${pct(ce/tot)}</b><small>Gs ${M(ce)}</small></div>
     <div class="cr-est"><span class="sub">Situación</span><b>${est==='ok'?'En tiempo':est==='mal'?`${atr} días de atraso`:`${-atr} días adelantado`}</b><small>${porLl?`sin la lluvia figurarían ${atrO} días de atraso: se explican por los ${nn(perd)} días perdidos`:est==='ok'?'dentro de una semana del plan':est==='mal'?`${perd>0?`además de ${nn(perd)} días de lluvia · `:''}faltan Gs ${M(plan-ej)} para estar al día`:`Gs ${M(ej-plan)} por encima del plan`}</small></div></div>`;
  const MR=metodo(C)==='rubros';const RL=MR?porRubro(A,C,LL,H):[];const RR=resRub(RL);const RR0=MR&&perd>0?resRub(porRubro(A,C,[],H)):RR;
  const estR=Math.abs(RR.prom)<=7?'ok':RR.prom>0?'mal':'bien';
  const tg=window.CLI?'':`<div class="cr-met"><span class="sub">Medir el atraso por</span><span class="pry-seg cr-seg"><button data-cr="metodo" data-v="rubros" aria-pressed="${MR}">Avance de cada rubro</button><button data-cr="metodo" data-v="plata" aria-pressed="${!MR}">Plata (Gs)</button></span></div>`;
  const semR=`<div class="cr-sem ${estR}">
     <div><span class="sub">Rubros en marcha</span><b>${RR.act}</b><small>de ${RR.tot} con fechas · ${RR.term} terminado${RR.term===1?'':'s'}${RR.excl?` · ${RR.excl} sin contar`:''}</small></div>
     <div><span class="sub">Rubros atrasados</span><b>${RR.atr.length}</b><small>${RR.atr.length?'el que más: '+esc(RR.atr[0].nombre)+' ('+RR.atr[0].atr+' días)':'ninguno con más de una semana'}</small></div>
     <div><span class="sub">Lluvia descontada</span><b>${nn(perd)} días</b><small>${nll?nll+' día'+(nll>1?'s':'')+' con lluvia en el libro':'sin lluvias anotadas'}</small></div>
     <div class="cr-est"><span class="sub">Situación de la obra</span><b>${estR==='ok'?'En tiempo':estR==='mal'?`${RR.prom} días de atraso`:`${-RR.prom} días adelantada`}</b><small>${perd>0&&RR0.prom>7&&estR!=='mal'?`sin la lluvia figurarían ${RR0.prom} días de atraso`:RR.act?'promedio de los rubros en marcha':'todavía no hay rubros en marcha'}</small></div></div>`;
  const ordE={mal:0,ok:1,bien:2,term:3,nada:4,excl:5};
  const filasR=RL.slice().sort((a,b)=>ordE[a.est]-ordE[b.est]||(a.est==='mal'?b.atr-a.atr:a.pi-b.pi)).map(x=>{
    const sit=x.est==='mal'?['mal',`${x.atr} días atrasado`]:x.est==='ok'?['ok','En tiempo']:x.est==='bien'?['bien',`${-x.atr} días adelantado`]:x.est==='nada'?['nada','Todavía no le toca']:x.est==='excl'?['nada','No se cuenta']:x.atr>7?['mal',`Terminó ${x.atr} días tarde`]:x.atr<-7?['bien',`Terminó ${-x.atr} días antes`]:['ok','Terminó a tiempo'];
    return `<tr class="${x.est==='excl'?'cr-rx':''}"><td class="rn"><b>${esc(x.nombre)}</b>${x.det&&x.det.length>1?`<div><button type="button" class="lnk cr-dbtn" data-cr="rdet" data-k="${esc(String(x.k))}" aria-expanded="${CR.det===String(x.k)}">${CR.det===String(x.k)?'Ocultar ítems':'Ver los '+x.det.length+' ítems'}</button></div>`:''}${x.nx&&x.est!=='excl'?`<div class="sub">${x.nx} ítem${x.nx>1?'s':''} no se ejecuta${x.nx>1?'n':''}</div>`:''}</td><td class="num rp" data-l="Plan">Inicio <b>${fdm(nd(x.pi))}</b> → ${fdm(nd(x.pf))}${x.piA>x.pi?`<div class="sub">con la lluvia: inicio ${fdm(nd(x.piA))}</div>`:''}</td><td class="num rr" data-l="Real">${x.ri?`Inicio <b>${fdm(x.ri)}</b> → ${x.rf?fdm(x.rf):'…'}`:x.deb>0?'<b class="cr-tarde">Todavía no empezó</b>':'—'}${x.man?' <span class="sub" title="Fechas cargadas a mano">✎</span>':''}${x.difI!=null&&Math.abs(x.difI)>3?`<div class="sub ${x.difI>0?'cr-tarde':''}">${x.difI>0?'arrancó '+x.difI+' días tarde':'arrancó '+(-x.difI)+' días antes'}</div>`:x.difI!=null?'<div class="sub">arrancó a tiempo</div>':!x.ri&&x.deb>0&&!window.CLI?'':''}</td><td class="n rd" data-l="Debería">${pct(x.deb)}</td><td class="n rv" data-l="Va"><b>${pct(x.real)}</b></td><td class="rs"><span class="cr-st ${sit[0]}">${sit[1]}</span></td>${window.CLI?'':`<td class="rb"><button class="btn sm ghost" data-cr="rreal" data-k="${esc(String(x.k))}">Ajustar</button></td>`}</tr>${CR.det===String(x.k)?vDet(x):''}`}).join('');
  const secR=`<section class="panel cr-box"><div class="cr-bh"><h3>Atraso por rubro</h3><span class="sub">Avance físico de cada rubro (cantidades certificadas a contratistas) contra sus semanas del cronograma${perd>0?' · corrido por la lluvia':''}</span></div>
     <div class="tw"><table class="cr-tm cr-rt"><thead><tr><th>Rubro</th><th>Plan</th><th>Real</th><th class="n">Debería</th><th class="n">Va</th><th>Situación</th>${window.CLI?'':'<th></th>'}</tr></thead><tbody>${filasR||'<tr><td colspan="7" class="sub">Ningún rubro tiene fechas en el cronograma.</td></tr>'}</tbody></table></div></section>${vRReal(RL,C)}`;
  return `<div class="cr">
   <div class="cr-head"><div><h2>Cronograma</h2><span class="sub">${C.origen==='excel'?'Importado de '+esc(C.archivo||'Excel'):'Armado en la app'} · ${fdm(nd(rango(A,C).a))} al ${fdm(nd(Math.max(...A.rubros.flatMap(r=>(C.rubros[r.k]?.tramos||[]).map(t=>dn(t.h))))))}</span></div>
     ${window.CLI?'':`<div class="bar"><button class="btn" data-cr="editar">Editar fechas</button><label class="btn" style="cursor:pointer">Importar Excel<input type="file" id="cr-file" accept=".xlsx,.xls,.xlsm" hidden></label></div>`}</div>
   ${tg}${MR?semR:semP}
   ${(()=>{const S=situacion(A,C);return `<div class="cr-fin"><span>Fin según el plan <b>${fdm(S.fin)}</b></span>${S.perd>0?`<span>con la lluvia <b>${fdm(S.finAj)}</b></span>`:''}<span class="cr-fp ${S.atr>7?'mal':'ok'}">Al ritmo actual <b>${fdm(S.finProy)}</b></span><span class="sub">${S.atr>7?`se suman los ${S.atr} días de atraso actuales`:'si se mantiene el ritmo, se cumple el plan'}</span></div>`})()}
   ${nll?`<div class="cr-ll"><b>Lluvia:</b> ${nll} día${nll>1?'s':''} anotado${nll>1?'s':''} en el libro de lluvias desde el inicio, <b>${nn(perd)} jornada${perd===1?'':'s'} perdida${perd===1?'':'s'}</b>. El cronograma se corre ese tiempo para comparar el avance real.</div>`:''}
   ${vProject(A,C,LL,H)}
   ${MR?secR:''}
   <div class="cr-dos"><section class="panel cr-box"><div class="cr-bh"><h3>Próximas 3 semanas</h3><span class="sub">según el cronograma${perd>0?', corrido por la lluvia':''}</span></div>${vProx(A,C)}</section>
     <section class="panel cr-box"><div class="cr-bh"><h3>Diario de obra</h3><span class="sub">${window.CLI?'del director de obra':'el cliente las ve en el inicio de la obra'}</span></div>${vNotas(C)}</section></div>
   <section class="panel cr-box"><div class="cr-bh"><h3>Curva de avance</h3><span class="cr-ley">${perd>0?'<i class="lo"></i>Original sin lluvia':''}<i class="lp"></i>Cronograma${perd>0?' con lluvia':' estimado'} <i class="le"></i>Ejecutado <i class="lc"></i>Certificado al cliente</span></div>${curvaSVG(A,C)}</section>
   <section class="panel cr-box"><div class="cr-bh"><h3>Desembolso mes a mes</h3>${C.semanas?`<span class="pry-seg cr-seg"><button data-cr="mes" data-v="obra" aria-pressed="${CR.mes!=='cal'}">Mes de obra (4 sem.)</button><button data-cr="mes" data-v="cal" aria-pressed="${CR.mes==='cal'}">Mes calendario</button></span>`:''}<span class="cr-ley"><i class="lb"></i>Estimado <i class="le"></i>Ejecutado</span></div>${meses(A,C)}</section>
   ${C.semanas?semanas(A,C):''}
  </div>`}

function vRReal(RL,C){if(!CR.rEd||window.CLI)return '';const x=RL.find(z=>String(z.k)===String(CR.rEd));if(!x)return '';const m=(C.real||{})[x.k]||{};const EX=C.excl||{},IX=C.itExcl||{};
  return `<div class="rs-ov" data-cr="rcerrar"></div><div class="rs-win ancho" role="dialog" aria-modal="true" aria-label="Ajustar rubro"><div class="rs-wh"><b>Ajustar · ${esc(x.nombre)}</b><button type="button" class="rs-x" data-cr="rcerrar" aria-label="Cerrar">✕</button></div>
   <div class="rs-wc">
   <label class="cr-chk"><input type="checkbox" id="cr-rx" ${EX[x.k]?'checked':''}><span><b>No contar este rubro en el atraso</b><span class="sub">Para rubros que todavía no se usan o no se van a ejecutar. Lo volvés a activar cuando quieras.</span></span></label>
   <h4 style="margin:14px 0 4px">Ítems que se ejecutan</h4><p class="sub" style="margin:0 0 6px">Destildá los que no se van a hacer: el % del rubro se calcula solo con los que quedan.</p>
   <div class="cr-its">${x.items.map(i=>`<label class="cr-chk sm"><input type="checkbox" data-crit="${esc(i.id)}" ${IX[i.id]?'':'checked'}><span><span>${esc(i.n||'')} ${esc(i.desc)}</span><span class="sub">${gs(i.cant*i.precio)} Gs${i.ej>0?' · '+pct(i.ej/(i.cant||1))+' hecho':''}</span></span></label>`).join('')}</div>
   <h4 style="margin:14px 0 4px">Fechas reales</h4><p class="sub" style="margin:0 0 6px">Se toman solas: empieza con el primer certificado de contratista que incluye este rubro y termina cuando llega al 100%. Corregilas si no coinciden con la obra.</p>
   <div class="form" style="padding:0"><label>Empezó el<input type="date" id="cr-ri" value="${m.ini||x.ri||''}"></label><label>Terminó el<input type="date" id="cr-rf" value="${m.fin||(x.rf&&!m.fin?x.rf:'')}"></label></div>
   <p class="sub">Plan: ${fdm(nd(x.pi))} → ${fdm(nd(x.pf))}${x.est!=='excl'?' · avance '+pct(x.real):''}</p>
   <div class="bar"><button type="button" class="btn primary" data-cr="rguardar">Guardar</button>${x.man?'<button type="button" class="btn ghost" data-cr="rauto">Fechas automáticas</button>':''}<button type="button" class="btn ghost" data-cr="rcerrar">Cancelar</button></div></div></div>`}
function curvaSVG(A,C){const R=rango(A,C);const W=760,H=260,pl=58,pr=14,pt=14,pb=34;const tot=A.tot||1;
  const xs=x=>pl+(x-R.a)/((R.b-R.a)||1)*(W-pl-pr),ys=v=>pt+(1-v/tot)*(H-pt-pb);
  const pasos=[];for(let x=R.a;x<=R.b;x+=Math.max(1,Math.round((R.b-R.a)/120)))pasos.push(x);pasos.push(R.b);
  const LL=lluvias(C);const PA=planAj(A,C,LL);const conLl=LL.some(r=>r.p>0);
  const lp=pasos.map((x,i)=>`${i?'L':'M'}${xs(x).toFixed(1)},${ys(PA(x)).toFixed(1)}`).join('');
  const lo=conLl?pasos.map((x,i)=>`${i?'L':'M'}${xs(x).toFixed(1)},${ys(planAl(A,C,x)).toFixed(1)}`).join(''):'';
  const llm=LL.filter(r=>r.p>0&&r.n>=R.a&&r.n<=R.b).map(r=>`<rect x="${(xs(r.n)-1.5).toFixed(1)}" y="${H-pb-7}" width="3" height="7" class="cr-llm"><title>${fdm(r.f)}: lluvia, ${nn(r.p)} jornada perdida</title></rect>`).join('');
  const H0=hoyN();const pts=k=>{const L=A.curva.filter(p=>dn(p.f)<=H0);if(!L.length)return '';let d='';L.forEach((p,i)=>{d+=`${i?'L':'M'}${xs(dn(p.f)).toFixed(1)},${ys(p[k]).toFixed(1)}`});return d};
  const ticksY=[0,.25,.5,.75,1].map(f=>`<line x1="${pl}" x2="${W-pr}" y1="${ys(f*tot)}" y2="${ys(f*tot)}" class="cr-g"/><text x="${pl-6}" y="${ys(f*tot)+4}" text-anchor="end" class="cr-t">${Math.round(f*100)}%</text>`).join('');
  const meses=[];{const d=new Date(R.a*864e5);d.setUTCDate(1);while(d.getTime()/864e5<=R.b){const n=d.getTime()/864e5;if(n>=R.a)meses.push(n);d.setUTCMonth(d.getUTCMonth()+1)}}
  const ticksX=meses.map(n=>`<line x1="${xs(n)}" x2="${xs(n)}" y1="${pt}" y2="${H-pb}" class="cr-g"/><text x="${xs(n)+3}" y="${H-pb+16}" class="cr-t">${mesTxt(nd(n))}</text>`).join('');
  const hx=xs(Math.min(Math.max(H0,R.a),R.b));
  return `<div class="cr-svgw"><svg viewBox="0 0 ${W} ${H}" class="cr-svg" role="img" aria-label="Curva de avance: estimado contra ejecutado">${ticksY}${ticksX}
    <line x1="${hx}" x2="${hx}" y1="${pt}" y2="${H-pb}" class="cr-hoy"/><text x="${hx+4}" y="${pt+10}" class="cr-t cr-th">hoy</text>
    ${lo?`<path d="${lo}" class="cr-lo"/>`:''}<path d="${lp}" class="cr-lp"/>${llm}<path d="${pts('ce')}" class="cr-lc"/><path d="${pts('ej')}" class="cr-le"/>
    ${A.curva.filter(p=>dn(p.f)<=H0).map(p=>`<circle cx="${xs(dn(p.f))}" cy="${ys(p.ej)}" r="3" class="cr-pe"><title>${fdm(p.f)}: ejecutado ${pct(p.ej/tot)} · estimado ${pct(PA(dn(p.f))/tot)}</title></circle>`).join('')}</svg></div>`}

function meses(A,C){const R=rango(A,C);const H0=hoyN();const L=[];const d=new Date(R.a*864e5);d.setUTCDate(1);const obra=C.semanas&&CR.mes!=='cal';
  const B=[];if(obra){const d0=dn(C.inicio);for(let i=0;d0+28*i<=R.b;i++)B.push([d0+28*i,d0+28*(i+1)-1,'Mes '+(i+1)])}else{while(d.getTime()/864e5<=R.b){const a=d.getTime()/864e5;const e=new Date(d);e.setUTCMonth(e.getUTCMonth()+1);B.push([a,e.getTime()/864e5-1,null]);d.setUTCMonth(d.getUTCMonth()+1)}}
  for(const [a,b,nomb] of B){
    const pA=planAl(A,C,a-1),pB=planAl(A,C,b),eA=realAl(A,a-1,'ej'),eB=realAl(A,Math.min(b,H0),'ej'),cA=realAl(A,a-1,'ce'),cB=realAl(A,Math.min(b,H0),'ce');
    L.push({k:nd(a).slice(0,7),nom:nomb,sub:nomb?`${fdm(nd(a)).slice(0,5)}–${fdm(nd(b)).slice(0,5)}`:'',plan:pB-pA,ej:a>H0?null:eB-eA,ce:a>H0?null:cB-cA,pAc:pB,eAc:a>H0?null:eB,fut:a>H0,act:a<=H0&&H0<=b})}
  const mx=Math.max(1,...L.map(x=>Math.max(x.plan,x.ej||0)));
  return `<div class="cr-bars" role="img" aria-label="Desembolso estimado y ejecutado por mes">${L.map(x=>`<div class="cr-bm ${x.act?'act':''}"><div class="cr-bb"><i class="bp" style="height:${x.plan/mx*100}%" title="Estimado Gs ${gs(x.plan)}"></i><i class="be" style="height:${(x.ej||0)/mx*100}%" title="Ejecutado Gs ${gs(x.ej||0)}"></i></div><span>${x.nom||mesTxt(x.k)}</span></div>`).join('')}</div>
   <div class="tw"><table class="cr-tm"><thead><tr><th>Mes</th><th class="n">Estimado</th><th class="n">Ejecutado</th><th class="n">Diferencia</th><th class="n">Certificado al cliente</th><th class="n">Acumulado estimado</th><th class="n">Acumulado ejecutado</th></tr></thead><tbody>
   ${L.map(x=>{const df=x.ej==null?null:x.ej-x.plan;return `<tr class="${x.fut?'fut':''}"><td>${x.nom?`${x.nom} <span class="sub">${x.sub}</span>`:mesTxt(x.k)}${x.act?' <span class="cr-chip">en curso</span>':''}</td><td class="n">${gs(x.plan)}</td><td class="n">${x.ej==null?'—':gs(x.ej)}</td><td class="n ${df==null?'':df<-1?'neg':'pos'}">${df==null?'—':(df>0?'+':'')+gs(df)}</td><td class="n">${x.ce==null?'—':gs(x.ce)}</td><td class="n">${gs(x.pAc)}</td><td class="n">${x.eAc==null?'—':gs(x.eAc)}</td></tr>`}).join('')}
   </tbody></table></div>`}

function semanas(A,C){const d0=dn(C.inicio);const H0=hoyN();const n=Math.max(C.sem||0,Math.ceil((rango(A,C).b-d0+1)/7));const tot=A.tot||1;const L=[];
  for(let w=1;w<=n;w++){const a=d0+7*(w-1),b=a+6;const pA=planAl(A,C,a-1),pB=planAl(A,C,b);const fut=a>H0;const eB=fut?null:realAl(A,Math.min(b,H0),'ej'),eA=realAl(A,a-1,'ej');
    const dv=eB==null?null:(eB-pB)/tot;L.push({w,a,ps:pB-pA,pa:pB,es:eB==null?null:eB-eA,ea:eB,dv,fut,act:a<=H0&&H0<=b,mes:Math.floor((w-1)/4)+1})}
  const act=L.find(x=>x.act)||L.filter(x=>!x.fut).pop();const ab=CR.semAb;const vis=ab?L:L.filter(x=>act&&x.w>=act.w-3&&x.w<=act.w+2);
  return `<section class="panel cr-box"><div class="cr-bh"><h3>Semana a semana</h3><span class="sub">${act?`Semana ${act.w} de ${n} · desvío acumulado <b class="${act.dv<-0.005?'neg':'pos'}">${act.dv==null?'—':(act.dv>0?'+':'')+pct(act.dv)}</b>`:''}</span></div>
   <div class="tw"><table class="cr-tm"><thead><tr><th>Sem.</th><th>Desde</th><th class="n">Previsto semanal</th><th class="n">Previsto acum.</th><th class="n">Ejecutado semanal</th><th class="n">Ejecutado acum.</th><th class="n">Desvío acum.</th><th>Estado</th></tr></thead><tbody>
   ${vis.map(x=>`<tr class="${x.fut?'fut':''}"><td>${x.w} <span class="sub">M${x.mes}</span>${x.act?' <span class="cr-chip">esta semana</span>':''}</td><td>${fdm(nd(x.a))}</td><td class="n">${gs(x.ps)}</td><td class="n">${gs(x.pa)} <span class="sub">${pct(x.pa/tot)}</span></td><td class="n">${x.es==null?'—':gs(x.es)}</td><td class="n">${x.ea==null?'—':gs(x.ea)+' <span class="sub">'+pct(x.ea/tot)+'</span>'}</td><td class="n ${x.dv==null?'':x.dv<-0.005?'neg':'pos'}">${x.dv==null?'—':(x.dv>0?'+':'')+pct(x.dv)}</td><td>${x.fut?'<span class="sub">Por venir</span>':x.dv<-0.02?'<span class="cr-st mal">Atrasado</span>':x.dv>0.02?'<span class="cr-st bien">Adelantado</span>':'<span class="cr-st ok">En tiempo</span>'}</td></tr>`).join('')}
   </tbody></table></div><button class="btn sm ghost" data-cr="semab" style="align-self:flex-start">${ab?'Ver solo las semanas cercanas':`Ver las ${n} semanas`}</button></section>`}
function gantt(A,C){const R=rango(A,C);const H0=hoyN();const xp=x=>(x-R.a)/((R.b-R.a)||1)*100;
  return `<div class="cr-gt">${A.rubros.map(r=>{const c=C.rubros[r.k];const T=c?c.tramos:[];const real=r.tot?r.ej/r.tot:0;const esp=r.tot?planAl(A,C,H0,r.k)/r.tot:0;
    const d=T.length?Math.min(...T.map(t=>dn(t.d))):null,h=T.length?Math.max(...T.map(t=>dn(t.h))):null;
    const st=!T.length?['sf','Sin fechas']:real>=0.999?['ok','Terminado']:esp-real>0.1?['mal','Atrasado']:real-esp>0.1?['bien','Adelantado']:esp>0&&real>0?['ok','En tiempo']:esp>0?['mal','Sin empezar']:['nada','Todavía no'];
    return `<div class="cr-gr"><div class="cr-gn"><b>${esc(String(r.nombre).replace(/^\d+[.)]?\s*/,''))}</b><span class="sub">${d!=null?`${fdm(nd(d))} → ${fdm(nd(h))}`:'sin fechas'} · real ${pct(real)} / plan hoy ${pct(esp)}</span></div>
      <div class="cr-gl">${T.map(t=>`<i class="cr-gb" style="left:${xp(dn(t.d))}%;width:${Math.max(.6,xp(dn(t.h)+1)-xp(dn(t.d)))}%"></i>`).join('')}${d!=null?`<i class="cr-gf" style="left:${xp(d)}%;width:${Math.max(0,(xp(h+1)-xp(d))*real)}%"></i>`:''}<i class="cr-gh" style="left:${xp(H0)}%"></i></div>
      <span class="cr-st ${st[0]}">${st[1]}</span></div>`}).join('')}</div>`}

/* ---------- diagrama de Gantt tipo Project ---------- */
function vProject(A,C,LL,H){const RL=porRubro(A,C,LL,H).slice().sort((a,b)=>(Number(a.k)||0)-(Number(b.k)||0));if(!RL.length)return '';
  const zoom=CR.pjZ||'sem';const pd=zoom==='mes'?2.4:zoom==='dia'?14:6;
  let a=Math.min(...RL.map(x=>x.pi)),b=Math.max(...RL.map(x=>x.pf),H);
  const wd=n=>new Date(n*864e5).getUTCDay();a-=((wd(a)+6)%7)+7;b+=14;const W=Math.round((b-a+1)*pd);const X=n=>Math.round((n-a)*pd);
  const ab=CR.pjAb||(CR.pjAb=new Set());const todo=RL.every(x=>ab.has(String(x.k)));
  const ns=x=>String(x).replace('.',',');const pc=f=>Math.round((f||0)*100)+'%';
  const col=e=>e==='mal'?'mal':e==='term'?'term':e==='ok'||e==='bien'?'ok':'nada';
  const sit=d=>d.est==='mal'?`${d.atr} días atrasado`:d.est==='bien'?`${-d.atr} días adelantado`:d.est==='ok'?'En tiempo':d.est==='term'?'Terminado':d.est==='excl'?'No se cuenta':'Todavía no le toca';
  /* encabezado: meses y semanas */
  let mh='',wh='';for(let d=a;d<=b;){const s=nd(d);const y=+s.slice(0,4),m=+s.slice(5,7);const fin=Math.min(b+1,Date.UTC(m===12?y+1:y,m===12?0:m,1)/864e5);
    mh+=`<div class="pj-m" style="left:${X(d)}px;width:${X(fin)-X(d)}px">${W>0&&(fin-d)*pd>34?MES[m-1]+' '+String(y).slice(2):''}</div>`;d=fin}
  for(let d=a;d<=b;d+=7)wh+=`<div class="pj-w" style="left:${X(d)}px;width:${7*pd}px">${zoom==='mes'?'':nd(d).slice(8,10)}</div>`;
  if(zoom==='dia')for(let d=a;d<=b;d++){const w=wd(d);if(w===0||w===6)wh+=`<i class="pj-fs" style="left:${X(d)}px;width:${pd}px"></i>`}
  const barra=(d,h,f,c,tit,res)=>`<div class="pj-b ${c}${res?' res':''}" style="left:${X(d)}px;width:${Math.max(4,X(h+1)-X(d))}px" title="${esc(tit)}"><i style="width:${Math.min(100,Math.round((f||0)*100))}%"></i></div>`;
  let filas='',n=0;
  for(const x of RL){const k=String(x.k);const op=ab.has(k);const T=(C.rubros[x.k]||{}).tramos||[];n++;
    const tit=`${x.nombre} · ${fdm(nd(x.pi))} → ${fdm(nd(x.pf))} · va ${pc(x.real)} · debería ${pc(x.deb)} · ${sit(x)}`;
    const segs=!x.conT&&T.length>1?T.map(t=>`<i class="pj-sg" style="left:${X(dn(t.d))}px;width:${Math.max(3,X(dn(t.h)+1)-X(dn(t.d)))}px"></i>`).join(''):'';
    filas+=`<div class="pj-r pj-rr${op?' ab':''}"><div class="pj-l"><button class="pj-tg" data-cr="pjab" data-k="${esc(k)}" aria-expanded="${op}" aria-label="${op?'Cerrar':'Abrir'} ${esc(x.nombre)}">${x.det.length>1?(op?'▾':'▸'):''}</button><span class="pj-nm"><span class="sub">${esc(k)}</span> <b>${esc(x.nombre)}</b></span><span class="pj-f">${fdm(nd(x.pi))}</span><span class="pj-f">${fdm(nd(x.pf))}</span><span class="pj-p ${col(x.est)}">${pc(x.real)}</span></div>
      <div class="pj-t" style="width:${W}px">${segs}${barra(x.pi,x.pf,x.real,col(x.est),tit,true)}</div></div>`;
    if(op&&x.det.length>1)for(const d of x.det){n++;const tt=d.pi!=null?`${d.n||''} ${d.desc} · ${fdm(nd(d.pi))} → ${fdm(nd(d.pf))} · ${ns(Math.round(d.ej*100)/100)} de ${ns(d.cant)} ${d.unidad||''} · ${sit(d)}`:'';
      filas+=`<div class="pj-r pj-ri${d.excl?' ex':''}"><div class="pj-l"><span class="pj-tg"></span><span class="pj-nm" title="${esc((d.n||'')+' '+(d.desc||''))}"><span class="sub">${esc(d.n||'')}</span> ${esc(d.desc||'')}</span><span class="pj-f">${d.pi!=null?fdm(nd(d.pi)):''}</span><span class="pj-f">${d.pf!=null?fdm(nd(d.pf)):''}</span><span class="pj-p ${col(d.est)}">${pc(d.real)}</span></div>
        <div class="pj-t" style="width:${W}px">${d.pi!=null?barra(d.pi,d.pf,d.real,col(d.est),tt):''}</div></div>`}}
  const llv=LL.filter(r=>r.n>=a&&r.n<=b&&r.p>0).map(r=>`<i class="pj-ll" style="left:${X(r.n)}px;width:${Math.max(2,pd)}px" title="Lluvia ${fdm(r.f)}"></i>`).join('');
  return `<section class="panel cr-box pj-box"><div class="cr-bh"><h3>Diagrama del cronograma</h3>
     <span class="pj-bar"><span class="pry-seg cr-seg"><button data-cr="pjz" data-v="dia" aria-pressed="${zoom==='dia'}">Días</button><button data-cr="pjz" data-v="sem" aria-pressed="${zoom==='sem'}">Semanas</button><button data-cr="pjz" data-v="mes" aria-pressed="${zoom==='mes'}">Meses</button></span>
     <button class="btn sm ghost" data-cr="pjtodo" data-v="${todo?'0':'1'}">${todo?'Cerrar todo':'Abrir todos los ítems'}</button><button class="btn sm ghost" data-cr="pjhoy">Ir a hoy</button></span></div>
   <div class="pj-ley"><span><i class="pj-k ok"></i>En tiempo</span><span><i class="pj-k mal"></i>Atrasado</span><span><i class="pj-k term"></i>Terminado</span><span><i class="pj-k nada"></i>Todavía no le toca</span><span><i class="pj-k fill"></i>Parte oscura = lo hecho</span><span><i class="pj-k hoy"></i>Hoy</span>${llv?'<span><i class="pj-k ll"></i>Lluvia</span>':''}</div>
   <div class="pj" id="pj-sc"><div class="pj-in" style="--pjw:${W}px;--pjd:${pd}px">
     <div class="pj-r pj-hd"><div class="pj-l"><span class="pj-tg"></span><span class="pj-nm">Rubro / ítem</span><span class="pj-f">Inicio</span><span class="pj-f">Fin</span><span class="pj-p">Va</span></div><div class="pj-t pj-th" style="width:${W}px"><div class="pj-mr">${mh}</div><div class="pj-wr">${wh}</div></div></div>
     <div class="pj-bd">${filas}<div class="pj-ov">${llv}<i class="pj-hoy" style="left:${X(H)}px"><span>Hoy</span></i></div></div>
   </div></div></section>`}
function pjScroll(hoy){const el=document.getElementById('pj-sc');if(!el)return;const h=el.querySelector('.pj-hoy');if(!h)return;
  if(hoy||CR.pjX==null){const L=el.querySelector('.pj-l');const vis=el.clientWidth-(L?L.offsetWidth:0);el.scrollLeft=Math.max(0,h.offsetLeft-vis*0.3)}else el.scrollLeft=CR.pjX;
  el.onscroll=()=>{CR.pjX=el.scrollLeft}}
/* ---------- edición manual y borrador ---------- */
function vEditor(X){const{A,C}=X;const ini=(C&&C.inicio)||((window.ASIS_OBRA&&window.ASIS_OBRA()||{}).inicio)||nd(hoyN());const tiene=planificado(C);
  return `<div class="cr"><div class="cr-head"><div><h2>${tiene?'Editar fechas del cronograma':'Cargá tu cronograma'}</h2><span class="sub">Con el cronograma comparás lo que deberías llevar con lo que ejecutás cada semana, y el desembolso estimado con el real mes a mes.</span></div>
    ${tiene?'<div class="bar"><button class="btn primary" data-cr="listo">Listo</button></div>':''}</div>
   ${tiene?'':`<div class="cr-opc"><label class="panel cr-op" style="cursor:pointer"><b>Importar mi Excel de cronograma</b><span class="sub">Tu planilla con los ítems y el monto de cada mes en columnas con la fecha de cierre (ej.: "Cierre Primer Mes 01/09/2026").</span><span class="btn">Elegir archivo<input type="file" id="cr-file" accept=".xlsx,.xls,.xlsm" hidden></span></label>
     <div class="panel cr-op"><b>Armar un borrador y ajustarlo</b><span class="sub">Ordena los rubros del presupuesto uno tras otro con superposición. Después corregís las fechas de cada rubro.</span>
       <div class="cr-bf"><label>Inicio de obra<input type="date" id="cr-ini" value="${ini}"></label><label>Duración (semanas)<input type="number" id="cr-dur" min="4" max="200" value="${CR.dur}"></label><button class="btn primary" data-cr="borrador">Armar borrador</button></div></div></div>`}
   ${CR.imp?`<div class="hint ${CR.imp.err?'rojo':''}">${esc(CR.imp.msg)}</div>`:''}
   <section class="panel cr-box"><div class="cr-bh"><h3>Fechas por rubro</h3><span class="sub">Inicio y fin de cada rubro. El monto se reparte parejo entre esas fechas.</span></div>
   <div class="tw"><table class="cr-te"><thead><tr><th>Rubro</th><th class="n">Monto</th><th>Inicio</th><th>Fin</th><th></th></tr></thead><tbody>
   ${A.rubros.map(r=>{const c=C&&C.rubros[r.k];const T=c?c.tramos:[];const d=T.length?nd(Math.min(...T.map(t=>dn(t.d)))):'',h=T.length?nd(Math.max(...T.map(t=>dn(t.h)))):'';
     const RI=r.items||[];const conI=T.length>1&&T.length===RI.length;const ab=CR.edet===String(r.k);
     const sub=T.length>1?`<div class="sub">${conI?`${T.length} ítems con fechas propias`:`${T.length} tramos del Excel`} · si cambiás el inicio o fin del rubro, se reparte parejo</div><button class="lnk cr-dbtn" data-cr="edet" data-k="${esc(String(r.k))}">${ab?'Ocultar ítems':conI?`Ver fechas de los ${T.length} ítems`:`Ver los ${T.length} tramos`}</button>`:'';
     const det=ab&&T.length>1?T.map((t,i)=>{const it=conI?RI[i]:null;return `<tr class="cr-ir"><td class="rn">${it?`<span class="sub">${esc(it.n||'')}</span> ${esc(it.desc||'')}`:`Tramo ${i+1}`}</td><td class="n">${it?gs(it.cant*it.precio):''}</td><td><input type="date" data-cti="${esc(String(r.k))}|${i}" value="${t.d}"></td><td><input type="date" data-cth="${esc(String(r.k))}|${i}" value="${t.h}"></td><td></td></tr>`}).join(''):'';
     return `<tr><td>${esc(r.nombre)}${sub}</td><td class="n">${gs(r.tot)}</td><td><input type="date" data-crd="${esc(String(r.k))}" value="${d}"></td><td><input type="date" data-crh="${esc(String(r.k))}" value="${h}"></td><td>${T.length?`<button class="pry-q" data-cr="quitar" data-k="${esc(String(r.k))}" aria-label="Quitar fechas">✕</button>`:''}</td></tr>${det}`}).join('')}
   </tbody></table></div></section>
   ${tiene?`<div class="bar" style="justify-content:space-between"><label class="btn" style="cursor:pointer">Importar Excel<input type="file" id="cr-file" accept=".xlsx,.xls,.xlsm" hidden></label>${CR.borr?`<span>¿Borrar todo el cronograma?</span><button class="btn" style="background:var(--bad);color:#fff" data-cr="borrarsi">Sí, borrar</button><button class="btn ghost" data-cr="borrarno">Cancelar</button>`:`<button class="btn ghost" data-cr="borrar">Borrar cronograma</button>`}</div>`:''}</div>`}
function borrador(A,ini,sem){const D=sem*7;const n=A.rubros.length;const R={};const d0=dn(ini);
  A.rubros.forEach((r,i)=>{const s=Math.round(d0+(i/n)*D*0.78);const len=Math.max(14,Math.round(D*0.28));const h=Math.min(d0+D-1,s+len-1);R[r.k]={tramos:[{d:nd(s),h:nd(Math.max(s,h)),p:1}]}});
  return{inicio:ini,origen:'manual',rubros:R}}

/* ---------- importar el Excel de cronograma ---------- */
const fechaDe=t=>{const m=String(t||'').match(/(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{2,4})/);if(!m)return null;const a=m[3].length===2?'20'+m[3]:m[3];return `${a}-${m[2].padStart(2,'0')}-${m[1].padStart(2,'0')}`};
/* formato detallado: cada ítem con Monto, Sem.Ini y Sem.Fin (semanas desde la fecha de inicio) */
function leerSemanas(wb,A){let H=null;
  for(const nom of wb.SheetNames){const rows=XLSX.utils.sheet_to_json(wb.Sheets[nom],{header:1,raw:true,defval:null});
    for(let i=0;i<Math.min(rows.length,30);i++){const r=(rows[i]||[]).map(v=>nrm(v));const ci=r.findIndex(v=>/^sem ?ini/.test(v)),cf=r.findIndex(v=>/^sem ?fin/.test(v)),cm=r.findIndex(v=>/^monto|^parcial|^precio total/.test(v)),cit=r.findIndex(v=>/^item$|^n$/.test(v));
      if(ci>=0&&cf>=0&&cm>=0){H={nom,rows,fila:i,ci,cf,cm,cit:cit>=0?cit:1};break}}if(H)break}
  if(!H)return null;
  /* fecha de inicio: celda "Fecha Inicio de Obra" en cualquier hoja */
  let ini=null;for(const nom of wb.SheetNames){const rows=XLSX.utils.sheet_to_json(wb.Sheets[nom],{header:1,raw:true,defval:null});
    for(const r of rows){const k=(r||[]).findIndex(v=>/fecha\s*(de\s*)?inicio/i.test(String(v||'')));if(k<0)continue;for(let j=k+1;j<r.length;j++){const v=r[j];if(typeof v==='number'&&v>40000&&v<60000){ini=nd(v-25569);break}const f=fechaDe(v);if(f){ini=f;break}}if(ini)break}if(ini)break}
  if(!ini)ini=((window.ASIS_OBRA&&window.ASIS_OBRA()||{}).inicio)||null;if(!ini)return{err:'Encontré las semanas de cada ítem pero no la fecha de inicio de obra. Poné la fecha de inicio en la obra y volvé a importar.'};
  const sum={};let rub=null;const d0=dn(ini);let semMax=0;
  for(let i=H.fila+1;i<H.rows.length;i++){const r=H.rows[i]||[];const txt=r.map(v=>String(v??'')).join(' ');if(/total general/i.test(txt))break;
    const h0=String(r[0]??'').trim();const mh=h0.match(/^(\d+)[.)]\s*\D/);if(mh&&!(typeof r[H.cm]==='number')){rub={n:mh[1],d:h0};continue}
    const it=String(r[H.cit]??'').trim();const m=Number(r[H.cm]),a=Number(r[H.ci]),b=Number(r[H.cf]);if(!(m>0&&a>0&&b>=a))continue;
    const n=(it.match(/^(\d+)\./)||[])[1]||(rub&&rub.n);if(!n)continue;const k=n;sum[k]=sum[k]||{n,d:rub&&rub.n===n?rub.d:'',tot:0,its:[]};sum[k].tot+=m;sum[k].its.push({m,a,b});semMax=Math.max(semMax,b)}
  const out={};let ok=0,no=[];
  for(const s of Object.values(sum)){const r=A.rubros.find(x=>String(x.k)===s.n)||A.rubros.find(x=>nrm(x.nombre)===nrm(s.d));if(!r){no.push(s.d||('Rubro '+s.n));continue}
    out[r.k]={tramos:s.its.map(t=>({d:nd(d0+7*(t.a-1)),h:nd(d0+7*t.b-1),p:t.m/s.tot}))};ok++}
  return{C:{inicio:ini,origen:'excel',archivo:'',semanas:true,sem:semMax,rubros:out},hoja:H.nom,ok,no,per:semMax,unidad:'semanas'}}
function leerCrono(wb,A){const S=leerSemanas(wb,A);if(S)return S;let mejor=null;
  for(const nom of wb.SheetNames){const rows=XLSX.utils.sheet_to_json(wb.Sheets[nom],{header:1,raw:true,defval:null});
    for(let i=0;i<Math.min(rows.length,40);i++){const r=rows[i]||[];const fc=[];r.forEach((v,k)=>{if(typeof v==='number'&&v>40000&&v<60000){fc.push({k,f:nd(v-25569)})}else{const f=fechaDe(v);if(f)fc.push({k,f})}});
      const cDesc=r.findIndex(v=>/rubro|descrip|detalle/i.test(String(v||'')));const cN=r.findIndex(v=>/^\s*(n[°º.o]*|item)\s*$/i.test(String(v||'')));
      if(fc.length>=2&&cDesc>=0){const cand={nom,rows,fila:i,fc,cDesc,cN:cN>=0?cN:cDesc-1};if(!mejor||fc.length>mejor.fc.length)mejor=cand;break}}}
  if(!mejor)return{err:'No encontré columnas con fechas de cierre (ej.: "Cierre Primer Mes 01/09/2026") en ese Excel.'};
  const{rows,fila,cDesc,cN}=mejor;const fc=mejor.fc.slice().sort((a,b)=>a.f<b.f?-1:1);
  let fin=rows.length;for(let i=fila+1;i<rows.length;i++){const d=String((rows[i]||[])[cDesc]??'')+' '+String((rows[i]||[])[cN]??'');if(/total de rubros|total general|total de la obra/i.test(d)){fin=i;break}}
  const tieneMonto=c=>rows.slice(fila+1,fin).some(r=>typeof (r||[])[c.k]==='number'&&r[c.k]>0);
  let ini=null;const per=[];fc.forEach((c,i)=>{if(i===0&&!tieneMonto(c))ini=c.f;else per.push(c)});
  if(!ini)ini=nd(dn(per[0].f)-30);
  const sum={};let rub=null;
  for(let i=fila+1;i<fin;i++){const r=rows[i]||[];const n=String(r[cN]??'').trim(),d=String(r[cDesc]??'').trim();if(!d)continue;if(/^(sub ?)?total/i.test(d)||/^(sub ?)?total/i.test(n))continue;
    if(/^\d+$/.test(n))rub={n,d};if(!rub)continue;const k=rub.n+'|'+nrm(rub.d);
    per.forEach((c,j)=>{const v=r[c.k];if(typeof v==='number'&&v>0){sum[k]=sum[k]||{n:rub.n,d:rub.d,v:per.map(()=>0)};sum[k].v[j]+=v}})}
  const out={};let ok=0,no=[];
  for(const s of Object.values(sum)){const r=A.rubros.find(x=>String(x.k)===s.n&&nrm(x.nombre)===nrm(s.d))||A.rubros.find(x=>nrm(x.nombre)===nrm(s.d))||A.rubros.find(x=>String(x.k)===s.n);
    if(!r){no.push(s.d);continue}const T=s.v.reduce((a,b)=>a+b,0);if(!T)continue;
    out[r.k]={tramos:s.v.map((v,j)=>v>0?{d:j===0?ini:nd(dn(per[j-1].f)+1),h:per[j].f,p:v/T}:null).filter(Boolean)};ok++}
  return{C:{inicio:ini,origen:'excel',archivo:'',rubros:out},hoja:mejor.nom,ok,no,per:per.length}}

/* ---------- eventos ---------- */
function guardar(X,C){X.doc.cronograma=C;X.guardar();}
function mount(){const el=document.getElementById('crono-root');if(el){el.innerHTML=html();try{pjScroll()}catch(e){}}}
document.addEventListener('click',e=>{const t=e.target.closest('[data-cr]');if(!t||!document.getElementById('crono-root'))return;const X=ctx();if(!X)return;const a=t.dataset.cr;
  if(a==='mes'){CR.mes=t.dataset.v;return mount()}
  if(a==='metodo'){const C=JSON.parse(JSON.stringify(X.C));C.metodo=t.dataset.v;guardar(X,C);toast(t.dataset.v==='plata'?'El atraso se mide por plata':'El atraso se mide por el avance de cada rubro');return mount()}
  if(a==='rdet'){CR.det=CR.det===t.dataset.k?null:t.dataset.k;return mount()}
  if(a==='pjab'){const ab=CR.pjAb||(CR.pjAb=new Set());const k=t.dataset.k;ab.has(k)?ab.delete(k):ab.add(k);return mount()}
  if(a==='pjtodo'){CR.pjAb=new Set(t.dataset.v==='1'?porRubro(X.A,X.C,lluvias(X.C),hoyN()).map(x=>String(x.k)):[]);return mount()}
  if(a==='pjz'){CR.pjZ=t.dataset.v;CR.pjX=null;return mount()}
  if(a==='pjhoy'){return pjScroll(true)}
  if(a==='edet'){CR.edet=CR.edet===t.dataset.k?null:t.dataset.k;return mount()}
  if(a==='rreal'){CR.rEd=t.dataset.k;return mount()}
  if(a==='notas-ab'){CR.notasAb=!CR.notasAb;return mount()}
  if(a==='dbx-on'){return window.DBX&&window.DBX.conectar()}
  if(a==='dbx-off'){window.DBX&&window.DBX.desconectar();toast('Dropbox desconectado en este dispositivo');return mount()}
  if(a==='nota-fq'){const C=JSON.parse(JSON.stringify(X.C));const o=(C.notas||[]).find(x=>x.id===CR.notaEd);if(!o)return;const f=(o.fotos||[]).splice(+t.dataset.i,1)[0];if(f&&f.path&&window.DBX)window.DBX.borrar(f.path);guardar(X,C);toast('Foto quitada');return mount()}
  if(a==='nota-ed'){CR.notaEd=+t.dataset.id;CR.notaDel=null;mount();const f=document.getElementById('cr-nf');f&&f.scrollIntoView({block:'center'});return}
  if(a==='nota-cancel'){CR.notaEd=null;CR.fpend=[];return mount()}
  if(a==='nota-del'){const id=+t.dataset.id;if(CR.notaDel!==id){CR.notaDel=id;return mount()}const C=JSON.parse(JSON.stringify(X.C));C.notas=(C.notas||[]).filter(n=>n.id!==id);CR.notaDel=null;guardar(X,C);toast('Nota borrada');return mount()}
  if(a==='rcerrar'){CR.rEd=null;return mount()}
  if(a==='rauto'){const C=JSON.parse(JSON.stringify(X.C));if(C.real)delete C.real[CR.rEd];guardar(X,C);CR.rEd=null;toast('Fechas automáticas');return mount()}
  if(a==='rguardar'){const vi=document.getElementById('cr-ri').value,vf=document.getElementById('cr-rf').value;if(vi&&vf&&vf<vi)return toast('El fin tiene que ser después del inicio');
    const C=JSON.parse(JSON.stringify(X.C));C.real=C.real||{};const ex=document.getElementById('cr-rx').checked;const auto=(()=>{const RL=porRubro(X.A,{...X.C,real:{}},[]);return(RL.find(z=>String(z.k)===String(CR.rEd))||{})})();
    if((vi&&vi!==auto.ri)||vf)C.real[CR.rEd]={ini:vi&&vi!==auto.ri?vi:null,fin:vf&&vf!==auto.rf?vf:null};else delete C.real[CR.rEd];if(C.real[CR.rEd]&&!C.real[CR.rEd].ini&&!C.real[CR.rEd].fin)delete C.real[CR.rEd];
    C.excl=C.excl||{};if(ex)C.excl[CR.rEd]=true;else delete C.excl[CR.rEd];
    C.itExcl=C.itExcl||{};document.querySelectorAll('[data-crit]').forEach(b=>{if(b.checked)delete C.itExcl[b.dataset.crit];else C.itExcl[b.dataset.crit]=true});
    guardar(X,C);CR.rEd=null;toast(ex?'Rubro sin contar en el atraso':'Rubro ajustado');return mount()}
  if(a==='semab'){CR.semAb=!CR.semAb;return mount()}
  if(a==='editar'){CR.edit=true;CR.imp=null;return mount()}
  if(a==='listo'){CR.edit=false;CR.imp=null;return mount()}
  if(a==='borrador'){const ini=document.getElementById('cr-ini').value;const w=Math.max(4,Number(document.getElementById('cr-dur').value)||32);CR.dur=w;if(!ini)return toast('Poné la fecha de inicio');
    guardar(X,borrador(X.A,ini,w));CR.edit=true;CR.imp={msg:'Borrador armado: revisá las fechas de cada rubro y tocá "Listo".'};toast('Borrador armado');return mount()}
  if(a==='quitar'){const C=JSON.parse(JSON.stringify(X.C||{rubros:{}}));delete C.rubros[t.dataset.k];guardar(X,C);return mount()}
  if(a==='borrar'){CR.borr=true;return mount()}
  if(a==='borrarno'){CR.borr=false;return mount()}
  if(a==='borrarsi'){CR.borr=false;CR.edit=false;guardar(X,null);toast('Cronograma borrado');return mount()}});
CR.fpend=[];
function pintaPend(){const el=document.getElementById('cr-fprev');if(!el)return;el.innerHTML=CR.fpend.map((f,i)=>`<span class="cr-fq"><img src="${f.u}" alt=""><button type="button" data-fpq="${i}" aria-label="Quitar foto">✕</button></span>`).join('')}
document.addEventListener('change',e=>{if(e.target.id!=='cr-nfotos')return;const fs=[...(e.target.files||[])];e.target.value='';CR.fpend.push(...fs.map(f=>({f,u:URL.createObjectURL(f)})));pintaPend()});
document.addEventListener('click',e=>{const b=e.target.closest('[data-fpq]');if(!b)return;e.preventDefault();CR.fpend.splice(+b.dataset.fpq,1);pintaPend()});
document.addEventListener('submit',async e=>{if(e.target.id!=='cr-nf')return;e.preventDefault();const X=ctx();if(!X||!X.C)return;const fd=Object.fromEntries(new FormData(e.target));
  const n={f:fd.f,hecho:(fd.hecho||'').trim(),freno:(fd.freno||'').trim(),sigue:(fd.sigue||'').trim()};if(!n.hecho&&!n.freno&&!n.sigue&&!CR.fpend.length)return toast('Escribí al menos una línea o agregá fotos');
  let nuevas=[];if(CR.fpend.length){const btn=document.getElementById('cr-nfb');if(btn)btn.disabled=true;
    try{const o=window.ASIS_OBRA&&window.ASIS_OBRA();nuevas=await window.DBX.subirFotos(CR.fpend.map(x=>x.f),o&&o.nombre,n.f,(i,t)=>{if(btn)btn.textContent=`Subiendo foto ${i} de ${t}…`})}
    catch(err){if(btn){btn.disabled=false;btn.textContent='Reintentar'}return toast('No se pudieron subir las fotos: '+err.message)}}
  const X2=ctx()||X;const C=JSON.parse(JSON.stringify(X2.C));C.notas=C.notas||[];
  if(CR.notaEd){const o=C.notas.find(x=>x.id===CR.notaEd);if(o){Object.assign(o,n);o.fotos=(o.fotos||[]).concat(nuevas)}}else C.notas.push({id:Date.now(),...n,fotos:nuevas});
  const ed=!!CR.notaEd;CR.notaEd=null;CR.fpend=[];guardar(X2,C);toast((ed?'Nota actualizada':'Nota publicada')+(nuevas.length?` con ${nuevas.length} foto${nuevas.length>1?'s':''}`:''));mount()});
document.addEventListener('change',async e=>{if(!document.getElementById('crono-root'))return;const t=e.target;
  if(t.dataset.cti!=null||t.dataset.cth!=null){const X=ctx();if(!X||!X.C)return;const[k,i]=(t.dataset.cti??t.dataset.cth).split('|');const C=JSON.parse(JSON.stringify(X.C));const tr=C.rubros[k]&&C.rubros[k].tramos[+i];if(!tr)return;
    const row=t.closest('tr');const d=row.querySelector('[data-cti]').value,h=row.querySelector('[data-cth]').value;
    if(d&&h){if(h<d)return toast('El fin tiene que ser después del inicio');tr.d=d;tr.h=h;guardar(X,C);toast('Fechas del ítem guardadas');mount()}return}
  if(t.dataset.crd!=null||t.dataset.crh!=null){const X=ctx();if(!X)return;const k=t.dataset.crd??t.dataset.crh;const C=JSON.parse(JSON.stringify(X.C||{inicio:null,origen:'manual',rubros:{}}));
    const row=t.closest('tr');const d=row.querySelector('[data-crd]').value,h=row.querySelector('[data-crh]').value;
    if(d&&h){if(h<d)return toast('El fin tiene que ser después del inicio');C.rubros[k]={tramos:[{d,h,p:1}]};C.origen=C.origen==='excel'?'excel':'manual';guardar(X,C);toast('Fechas guardadas')}return}
  if(t.id==='cr-file'){const f=t.files&&t.files[0];t.value='';if(!f)return;const X=ctx();if(!X)return;if(!window.XLSX)return toast('No se pudo cargar el lector de Excel');
    try{const wb=XLSX.read(await f.arrayBuffer(),{type:'array'});const R=leerCrono(wb,X.A);
      if(R.err){CR.imp={err:true,msg:R.err};return mount()}
      R.C.archivo=f.name;guardar(X,R.C);CR.edit=false;CR.imp=null;mount();
      toast(`Cronograma importado: ${R.ok} rubros en ${R.per} ${R.unidad||'meses'}${R.no.length?` · ${R.no.length} sin coincidencia`:''}`);
      if(R.no.length)setTimeout(()=>toast('Sin coincidencia en el presupuesto: '+R.no.slice(0,4).join(', ')),2600)}
    catch(err){CR.imp={err:true,msg:'No se pudo leer el archivo. Guardalo como .xlsx e intentá de nuevo.'};mount()}}});
/* para el Resumen: valor planificado a una fecha, rango del plan y situación de hoy */
/* situacion se pide varias veces por pantalla (tarjeta, resumen, avance): se recuerda mientras no cambien los datos */
const SITC=new WeakMap();
function situacion(A,C){if(!A||!C)return sit0(A,C);let L='';try{L=JSON.stringify(lluvias(C).map(r=>[r.n,r.p]))}catch(e){}
  const k=hoyN()+'|'+L+'|'+JSON.stringify([C.metodo,C.excl,C.itExcl,C.real]);const m=SITC.get(A);if(m&&m.C===C&&m.k===k)return m.r;
  const r=sit0(A,C);SITC.set(A,{C,k,r});return r}
function sit0(A,C){if(!planificado(C))return null;const H=hoyN();const LL=lluvias(C);const PA=planAj(A,C,LL);const perd=perdAl(LL,H);
  const plan=PA(H),planO=planAl(A,C,H),ej=realAl(A,H,'ej');const atr=atraso(A,C,PA,H,ej),atrO=perd>0?atraso(A,C,x=>planAl(A,C,x),H,ej):atr;
  const T=Object.values(C.rubros).flatMap(r=>r.tramos||[]);const d=new Date(H*864e5);let m0=Date.UTC(d.getUTCFullYear(),d.getUTCMonth(),1)/864e5,mn=MES[d.getUTCMonth()];if(C.semanas&&C.inicio){const d0=dn(C.inicio);const k=Math.max(0,Math.floor((H-d0)/28));m0=d0+28*k;mn='el mes '+(k+1)+' de obra'}
  const fin=Math.max(...T.map(t=>dn(t.h)));
  let RR=null;if(metodo(C)==='rubros'){const RL=porRubro(A,C,LL,H);RR=resRub(RL);const RR0=perd>0?resRub(porRubro(A,C,[],H)):RR;
    return{metodo:'rubros',rub:RL,rr:RR,plan,planO,ej,atr:RR.prom,atrO:RR0.prom,perd,nll:LL.filter(r=>r.n<=H).length,ini:nd(Math.min(...T.map(t=>dn(t.d)))),fin:nd(fin),finAj:nd(fin+Math.round(perd)),finProy:nd(fin+Math.round(perd)+Math.max(0,RR?RR.prom:atr)),mes:{plan:plan-PA(m0-1),ej:ej-realAl(A,m0-1,'ej'),nombre:mn}}}
  return{metodo:'plata',plan,planO,ej,atr,atrO,perd,nll:LL.filter(r=>r.n<=H).length,ini:nd(Math.min(...T.map(t=>dn(t.d)))),fin:nd(fin),finAj:nd(fin+Math.round(perd)),finProy:nd(fin+Math.round(perd)+Math.max(0,RR?RR.prom:atr)),mes:{plan:plan-PA(m0-1),ej:ej-realAl(A,m0-1,'ej'),nombre:mn}}}
window.CRONO={porRubro:(A,C)=>porRubro(A,C,lluvias(C)),resRub,vProx,notasDe,vNota,fds,mount,html,leerCrono,planAl,borrador,situacion,planFecha:(A,C,f)=>planAj(A,C,lluvias(C))(dn(f)),nn,hay:planificado};

const css=document.createElement('style');css.textContent=`
.cr{display:flex;flex-direction:column;gap:14px}
.cr-head{display:flex;justify-content:space-between;align-items:flex-end;gap:12px;flex-wrap:wrap}.cr-head h2{margin:0}
.cr-sem{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}
.cr-sem>div{background:var(--panel);border:1px solid var(--line);border-radius:14px;padding:12px 14px;display:flex;flex-direction:column;gap:1px;min-width:0}
.cr-sem b{font-family:var(--f-display);font-size:28px;line-height:1.05}.cr-sem small{color:var(--muted);font-size:12.5px}
.cr-sem.mal .cr-est{background:var(--bad-bg);border-color:transparent}.cr-sem.mal .cr-est b{color:var(--bad)}
.cr-sem.ok .cr-est{background:var(--ok-bg);border-color:transparent}.cr-sem.ok .cr-est b{color:var(--ok)}
.cr-sem.bien .cr-est{background:var(--ok-bg);border-color:transparent}.cr-sem.bien .cr-est b{color:var(--ok)}
.cr-box{padding:14px;display:flex;flex-direction:column;gap:10px;min-width:0}
.cr-bh{display:flex;justify-content:space-between;align-items:baseline;gap:10px;flex-wrap:wrap}.cr-bh h3{margin:0}
.cr-ley{display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-size:12.5px;color:var(--muted)}.cr-ley i{display:inline-block;width:16px;height:4px;border-radius:2px;margin-left:8px}
.cr-ley .lo{background:repeating-linear-gradient(90deg,color-mix(in srgb,var(--muted) 45%,transparent) 0 2px,transparent 2px 5px)}.cr-lo{fill:none;stroke:color-mix(in srgb,var(--muted) 55%,transparent);stroke-width:1.5;stroke-dasharray:2 4}.cr-llm{fill:#3b82c4}
.cr-chk{display:flex;gap:10px;align-items:flex-start;padding:8px 10px;border:1px solid var(--line);border-radius:10px;cursor:pointer}.cr-chk input{margin-top:3px;width:18px;height:18px;flex:none}.cr-chk>span{display:flex;flex-direction:column;gap:2px}
.cr-chk.sm{border:0;border-bottom:1px solid var(--line);border-radius:0;padding:7px 2px}.cr-its{max-height:260px;overflow:auto;border:1px solid var(--line);border-radius:10px;padding:0 10px}
.cr-rx td{opacity:.55}
.cr-dos{display:grid;grid-template-columns:1fr 1.3fr;gap:14px;align-items:start}@media (max-width:860px){.cr-dos{grid-template-columns:1fr}}
.cr-px{list-style:none;margin:0;padding:0;display:flex;flex-direction:column}.cr-px li{display:grid;grid-template-columns:78px 74px 1fr;gap:8px;align-items:baseline;padding:8px 0;border-bottom:1px solid var(--line);font-size:14px}.cr-px li:last-child{border-bottom:0}
.cr-pxd{font-variant-numeric:tabular-nums;color:var(--muted);font-size:13px}.cr-pxt{font-size:12px;font-weight:700;border-radius:99px;padding:2px 8px;text-align:center}.cr-pxt.arranca{background:color-mix(in srgb,#3b82c4 15%,transparent);color:#2f6fbf}.cr-pxt.termina{background:var(--ok-bg);color:var(--ok)}
.cr-nf{display:flex;flex-direction:column;gap:8px;padding:12px;border:1px dashed var(--line);border-radius:12px}.cr-nf label{display:flex;flex-direction:column;gap:3px;font-size:12.5px;color:var(--muted);text-transform:uppercase;letter-spacing:.04em}
.cr-nf textarea,.cr-nf input{font:inherit;font-size:14.5px;text-transform:none;letter-spacing:0;color:var(--ink);background:transparent;border:1px solid var(--line);border-radius:9px;padding:8px 10px}
.cr-nt{border-left:3px solid var(--line);padding:4px 0 4px 12px;display:flex;flex-direction:column;gap:4px}.cr-nt p{margin:0;font-size:14.5px;line-height:1.4}.cr-nth{display:flex;justify-content:space-between;align-items:center;gap:8px}.cr-nta{display:flex;gap:4px}
.cr-ntl{display:inline-block;min-width:62px;font-size:11.5px;font-weight:700;text-transform:uppercase;letter-spacing:.04em;color:var(--ok);margin-right:6px}.cr-ntl.fr{color:var(--bad)}.cr-ntl.sg{color:#2f6fbf}
.cr-fin{display:flex;flex-wrap:wrap;gap:6px 18px;align-items:baseline;font-size:14px;padding:2px 2px}.cr-fin b{font-variant-numeric:tabular-nums}.cr-fp.mal b{color:var(--bad)}.cr-fp.ok b{color:var(--ok)}
.cr-nf label.btn{flex-direction:row;text-transform:none;letter-spacing:0;font-size:14px;color:var(--ink)}
.cr-fl{display:flex;flex-direction:column;gap:6px}.cr-flt{font-size:12.5px;color:var(--muted);text-transform:uppercase;letter-spacing:.04em}
.cr-ft{display:grid;grid-template-columns:repeat(auto-fill,minmax(84px,1fr));gap:6px}.cr-ft:empty{display:none}.cr-ft>button{padding:0;border:0;background:none;cursor:zoom-in;border-radius:8px;overflow:hidden;aspect-ratio:1}.cr-ft img{width:100%;height:100%;object-fit:cover;display:block}
.cr-fq{position:relative;aspect-ratio:1;border-radius:8px;overflow:hidden}.cr-fq button{position:absolute;top:3px;right:3px;width:24px;height:24px;border-radius:99px;border:0;background:rgb(0 0 0/.6);color:#fff;font-size:12px;cursor:pointer}
.lnk{background:none;border:0;padding:0;color:inherit;text-decoration:underline;cursor:pointer;font:inherit}
.cr-met{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
.cr-rt td{vertical-align:middle}.cr-ir td{background:var(--chip);font-size:13px}@media (max-width:760px){.cr-rt tr.cr-ir{background:var(--chip);border-radius:10px;margin:6px 0 6px 12px;padding:10px 12px!important}.cr-rt tr.cr-ir td{background:none!important;padding-left:0!important}}.cr-ir td.rn{padding-left:22px!important}.cr-dbtn{font-size:12.5px;margin-top:3px}.cr-tarde{color:var(--bad,#c0392b)}.cr-rt td.rn{white-space:normal!important;min-width:150px;max-width:260px}.cr-rt td:first-child b{font-size:13.5px}.cr-rt td.num{white-space:nowrap;font-size:13px}.cr-rt .cr-st{white-space:nowrap;display:inline-block}.cr-st.nada{color:var(--muted)}
@media (max-width:760px){.cr-rt thead{display:none}.cr-rt,.cr-rt tbody{display:block}
.cr-rt tr{display:grid;grid-template-columns:1fr auto;grid-template-areas:"n s" "p p" "r r" "d d" "b b";gap:3px 10px;padding:11px 2px;border-bottom:1px solid var(--line)}
.cr-rt td{display:block;padding:0!important;border:0!important;text-align:left!important}.cr-rt td.rn{grid-area:n;max-width:none;min-width:0}.cr-rt td.rs{grid-area:s;align-self:start}
.cr-rt td.rp{grid-area:p}.cr-rt td.rr{grid-area:r}.cr-rt td.rd,.cr-rt td.rv{display:inline}.cr-rt tr>td.rd{grid-area:d}.cr-rt td.rv{grid-area:d;justify-self:end}.cr-rt td.rb{grid-area:b}
.cr-rt td[data-l]::before{content:attr(data-l) " ";color:var(--muted);font-family:var(--f-body,inherit);font-size:12px}}
.cr-ll{background:color-mix(in srgb,#3b82c4 13%,var(--panel));border:1px solid color-mix(in srgb,#3b82c4 30%,transparent);border-radius:12px;padding:10px 14px;font-size:14px}
.cr-ley .lp{background:repeating-linear-gradient(90deg,var(--ch-pl) 0 4px,transparent 4px 7px)}.cr-ley .lb{background:color-mix(in srgb,var(--muted) 45%,transparent);height:10px;width:10px;border-radius:3px}.cr-ley .le{background:var(--ch-ej)}.cr-ley .lc{background:var(--ch-ce)}
.cr-svgw{overflow-x:auto}.cr-svg{width:100%;min-width:520px;height:auto;display:block}
.cr-g{stroke:var(--line);stroke-width:1}.cr-t{fill:var(--muted);font-size:11px;font-family:inherit}.cr-th{fill:var(--bad)}
.cr-hoy{stroke:var(--bad);stroke-width:1.5;stroke-dasharray:3 3}
.cr-lp{fill:none;stroke:var(--ch-pl);stroke-width:2;stroke-dasharray:6 4}.cr-le{fill:none;stroke:var(--ch-ej);stroke-width:2.5;stroke-linejoin:round;stroke-linecap:round}.cr-lc{fill:none;stroke:var(--ch-ce);stroke-width:2;stroke-linejoin:round;stroke-linecap:round}
.cr-pe{fill:var(--panel);stroke:var(--ch-ej);stroke-width:2}
.cr-bars{display:flex;gap:6px;align-items:flex-end;height:150px;overflow-x:auto;padding-bottom:2px}
.cr-bm{flex:1 0 42px;display:flex;flex-direction:column;align-items:center;gap:4px;height:100%}.cr-bm span{font-size:11px;color:var(--muted);white-space:nowrap}.cr-bm.act span{color:var(--ink);font-weight:700}
.cr-bb{flex:1;width:100%;display:flex;align-items:flex-end;justify-content:center;gap:3px;border-bottom:1px solid var(--line)}
.cr-bb i{display:block;width:40%;max-width:18px;border-radius:4px 4px 0 0;min-height:1px}.cr-bb .bp{background:color-mix(in srgb,var(--muted) 45%,transparent)}.cr-bb .be{background:var(--ch-ej)}
.cr-tm td.neg{color:var(--bad)}.cr-tm td.pos{color:var(--ok)}.cr-tm tr.fut td{color:var(--muted)}
.cr-seg{font-size:12px}.cr-seg button{padding:5px 10px;font-size:12.5px}
.cr-chip{background:var(--accent);color:var(--accent-ink);border-radius:99px;padding:0 7px;font-size:11px;font-weight:700}
.pj-bar{display:flex;gap:8px;flex-wrap:wrap;align-items:center}
.pj-ley{display:flex;flex-wrap:wrap;gap:6px 14px;font-size:12.5px;color:var(--muted);margin:2px 0 10px}
.pj-k{display:inline-block;width:14px;height:10px;border-radius:3px;margin-right:5px;vertical-align:middle}
.pj-k.ok{background:var(--ok)}.pj-k.mal{background:var(--bad)}.pj-k.term{background:#7a9a86}.pj-k.nada{background:#6b8fb8}
.pj-k.fill{background:linear-gradient(90deg,var(--ink) 50%,color-mix(in srgb,var(--ink) 25%,transparent) 50%)}.pj-k.hoy{width:3px;background:var(--bad)}.pj-k.ll{background:rgba(59,130,196,.3)}
.pj{overflow:auto;max-height:72vh;border:1px solid var(--line);border-radius:10px;overscroll-behavior:contain}
.pj-in{width:max-content;min-width:100%;--pjl:460px}
.pj-r{display:flex;height:34px;border-bottom:1px solid var(--line)}
.pj-l{position:sticky;left:0;z-index:3;flex:none;width:var(--pjl);box-sizing:border-box;display:grid;grid-template-columns:20px minmax(0,1fr) 64px 64px 42px;align-items:center;gap:6px;padding:0 8px;background:var(--panel);border-right:1px solid var(--line);font-size:13px}
.pj-nm{overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
.pj-f{font-variant-numeric:tabular-nums;font-size:12px;color:var(--muted)}
.pj-p{text-align:right;font-weight:700;font-size:12.5px;font-variant-numeric:tabular-nums}.pj-p.mal{color:var(--bad)}
.pj-tg{background:none;border:0;cursor:pointer;color:var(--ink);font-size:13px;padding:0;width:20px;height:100%}
.pj-t{position:relative;flex:none;background-image:repeating-linear-gradient(to right,color-mix(in srgb,var(--line) 70%,transparent) 0 1px,transparent 1px calc(var(--pjd)*7))}
.pj-hd{position:sticky;top:0;z-index:4;height:44px}.pj-hd .pj-l{z-index:5;font-size:11px;text-transform:uppercase;color:var(--muted);letter-spacing:.04em}
.pj-th{background:var(--panel)!important}.pj-mr,.pj-wr{position:relative;height:22px;overflow:hidden}
.pj-m{position:absolute;top:0;height:22px;border-left:1px solid var(--line);padding-left:6px;font-size:12px;font-weight:700;line-height:22px;text-transform:capitalize;box-sizing:border-box;white-space:nowrap}
.pj-w{position:absolute;top:0;height:22px;border-left:1px solid var(--line);font-size:11px;color:var(--muted);padding-left:3px;line-height:22px;box-sizing:border-box}
.pj-fs{position:absolute;top:0;height:22px;background:var(--chip)}
.pj-rr .pj-l{background:color-mix(in srgb,var(--chip) 70%,var(--panel))}.pj-rr{background:color-mix(in srgb,var(--chip) 35%,transparent)}
.pj-ri .pj-nm{padding-left:8px;font-size:12.5px}.pj-ri.ex .pj-nm,.pj-ri.ex .pj-p,.pj-ri.ex .pj-b{opacity:.5}

.pj-b{position:absolute;top:9px;height:16px;border-radius:4px;overflow:hidden;box-sizing:border-box;background:color-mix(in srgb,var(--c) 28%,transparent);border:1px solid var(--c)}
.pj-b i{display:block;height:100%;background:var(--c)}
.pj-b.ok{--c:var(--ok)}.pj-b.mal{--c:var(--bad)}.pj-b.term{--c:#7a9a86}.pj-b.nada{--c:#6b8fb8}
.pj-b.res{top:10px;height:14px;border-width:2px;border-radius:2px}
.pj-sg{position:absolute;top:27px;height:3px;border-radius:2px;background:var(--muted);opacity:.55}
.pj-bd{position:relative}
.pj-ov{position:absolute;top:0;bottom:0;left:var(--pjl);width:var(--pjw);pointer-events:none;z-index:2}
.pj-hoy{position:absolute;top:0;bottom:0;width:2px;background:var(--bad)}.pj-hoy span{position:absolute;top:2px;left:4px;font-size:10px;color:var(--bad);font-weight:700;font-style:normal}
.pj-ll{position:absolute;top:0;bottom:0;background:rgba(59,130,196,.14)}
@media (max-width:760px){.pj-in{--pjl:200px}.pj-l{grid-template-columns:16px minmax(0,1fr) 38px;gap:4px;padding:0 6px}.pj-l .pj-f{display:none}.pj{max-height:65vh}}
.cr-gt{display:flex;flex-direction:column;gap:2px}
.cr-gr{display:grid;grid-template-columns:minmax(180px,260px) 1fr 96px;gap:10px;align-items:center;padding:6px 0;border-bottom:1px solid var(--line)}
.cr-gn{display:flex;flex-direction:column;min-width:0}.cr-gn b{font-size:13.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cr-gn .sub{font-size:11.5px}
.cr-gl{position:relative;height:18px;background:var(--chip);border-radius:6px;overflow:hidden}
.cr-gb{position:absolute;top:3px;bottom:3px;background:color-mix(in srgb,var(--muted) 40%,transparent);border-radius:4px}
.cr-gf{position:absolute;top:3px;bottom:3px;background:var(--ok);border-radius:4px}
.cr-gh{position:absolute;top:0;bottom:0;width:2px;background:var(--bad)}
.cr-st{font-size:12px;font-weight:700;border-radius:99px;padding:2px 8px;text-align:center;background:var(--chip)}
.cr-st.mal{background:var(--bad-bg);color:var(--bad)}.cr-st.ok,.cr-st.bien{background:var(--ok-bg);color:var(--ok)}.cr-st.sf{background:var(--warn-bg);color:var(--warn)}
.cr-opc{display:grid;grid-template-columns:1fr 1fr;gap:12px}.cr-op{padding:14px;display:flex;flex-direction:column;gap:8px}.cr-op .btn{align-self:flex-start}
.cr-bf{display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end}.cr-bf label{display:flex;flex-direction:column;gap:4px;font-size:12px;color:var(--muted)}
.cr-bf input,.cr-te input{padding:6px 8px;border:1px solid var(--line);border-radius:8px;background:var(--panel);color:var(--ink);font:inherit}.cr-te td:first-child{white-space:normal;min-width:200px}.cr-te .cr-ir input{font-size:13px;padding:4px 6px}
@media (max-width:760px){.cr-te thead{display:none}.cr-te,.cr-te tbody{display:block}.cr-te tr{display:grid;grid-template-columns:1fr 1fr auto;gap:6px 8px;padding:10px 0;border-bottom:1px solid var(--line)}.cr-te td{padding:0!important;border:0!important;min-width:0!important}.cr-te td:first-child{grid-column:1/-1}.cr-te td.n{grid-column:1/-1;text-align:left}.cr-te input{width:100%;min-width:0;box-sizing:border-box}
.cr-te tr.cr-ir{background:var(--chip);border-radius:10px;margin:6px 0 6px 12px;padding:10px 12px;border:0}.cr-te tr.cr-ir td{background:none!important}.cr-te tr.cr-ir td.n{font-size:12.5px;color:var(--muted)}}
@media (max-width:899px){.cr-sem{grid-template-columns:1fr 1fr}.cr-opc{grid-template-columns:1fr}.cr-gr{grid-template-columns:1fr 84px}.cr-gl{grid-column:1/-1;grid-row:2}}
`;document.head.appendChild(css);
})();

(function(){
/* ============ Fotos de obra: avance día a día que ve el cliente ============
   Web real: Supabase Storage, bucket privado "fotos", ruta <obra>/<fecha>/<id>.jpg (+ _t.jpg miniatura).
   Cada cliente solo ve las fotos de su obra (reglas en la base). Demo: quedan en este navegador. */
const FO={oid:null,lista:[],notas:[],notasOk:false,dia:null,edN:null,delN:null,cargando:false,url:{},ver:null,limite:40,borrar:null,sub:null};
const hoyF=()=>{const d=new Date();return new Date(d.getTime()-d.getTimezoneOffset()*6e4).toISOString().slice(0,10)};
const DS=['domingo','lunes','martes','miércoles','jueves','viernes','sábado'];
const fdia=f=>{const d=new Date(f+'T12:00:00');const h=hoyF();const ay=new Date(Date.now()-864e5);const ays=new Date(ay.getTime()-ay.getTimezoneOffset()*6e4).toISOString().slice(0,10);
  const t=(f===h?'Hoy · ':f===ays?'Ayer · ':'')+DS[d.getDay()]+' '+f.slice(8,10)+'/'+f.slice(5,7);return t.charAt(0).toUpperCase()+t.slice(1)};
const nube=()=>typeof NUBE!=='undefined'&&NUBE&&typeof SB!=='undefined'&&SB;
const uidF=()=>crypto.randomUUID?crypto.randomUUID():String(Date.now())+Math.random().toString(36).slice(2,8);
const esc2=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const aviso=m=>{try{toast(m)}catch(e){}};

/* achica en el celular antes de subir: foto ~1600 px y miniatura ~400 px */
async function achicar(file,max,q){try{return await achicar0(file,max,q)}catch(e){
  /* si el navegador no puede abrir la foto (p. ej. HEIC), se sube tal cual cuando es JPG/PNG/WEBP liviana */
  if(/^image\/(jpeg|png|webp)$/.test(file.type)&&file.size<=3e6)return{b:file,w:0,h:0};
  throw new Error(/heic|heif/i.test(file.type+file.name)?'La foto está en formato HEIC. En la cámara del celular elegí formato JPG (o “Más compatible”) y volvé a intentar.':'El navegador no pudo abrir la foto '+(file.name||''))}}
async function achicar0(file,max,q){let im=null;try{im=await createImageBitmap(file,{imageOrientation:'from-image'})}catch(e){try{im=await createImageBitmap(file)}catch(e2){}}
  if(!im){im=await new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=()=>no(new Error('No se pudo leer la foto'));i.src=URL.createObjectURL(file)})}
  const w=im.width||im.naturalWidth,h=im.height||im.naturalHeight;const k=Math.min(1,max/Math.max(w,h));const c=document.createElement('canvas');c.width=Math.round(w*k);c.height=Math.round(h*k);
  if(!c.width||!c.height)throw new Error('foto vacía');c.getContext('2d').drawImage(im,0,0,c.width,c.height);try{im.close&&im.close()}catch(e){}
  const b=await new Promise(ok=>c.toBlob(ok,'image/jpeg',q));if(!b)throw new Error('No se pudo comprimir la foto');return{b,w:c.width,h:c.height}}
/* fotos HEIC (Samsung con "ahorro de espacio", iPhone): el navegador no las abre, se pasan a JPG en el celular, como hace WhatsApp */
let heicP=null;
const cargarHeic=()=>heicP||(heicP=new Promise((ok,no)=>{if(window.heic2any)return ok(window.heic2any);const sc=document.createElement('script');sc.src='https://cdn.jsdelivr.net/npm/heic2any@0.0.4/dist/heic2any.min.js';
  sc.onload=()=>window.heic2any?ok(window.heic2any):no(new Error('conversor'));sc.onerror=()=>{heicP=null;sc.remove();no(new Error('No se pudo cargar el conversor de fotos HEIC. Revisá la conexión y probá de nuevo.'))};document.head.appendChild(sc)}));
async function esHeic(f){if(/hei[cf]/i.test(f.type||'')||/\.hei[cf]$/i.test(f.name||''))return true;if(/^image\/(jpeg|png|webp|gif)$/.test(f.type||''))return false;
  try{const b=new Uint8Array(await f.slice(0,16).arrayBuffer());const t=String.fromCharCode(...b.slice(4,12));return t.slice(0,4)==='ftyp'&&/^(heic|heix|hevc|hevx|heim|heis|hevm|hevs|mif1|msf1)$/.test(t.slice(4))}catch(e){return false}}
async function aJpeg(f){const h=await cargarHeic();let b=await h({blob:f,toType:'image/jpeg',quality:0.88});if(Array.isArray(b))b=b[0];
  return new File([b],String(f.name||'foto').replace(/\.[a-z0-9]+$/i,'')+'.jpg',{type:'image/jpeg',lastModified:f.lastModified||Date.now()})}
const aURL=b=>new Promise(ok=>{const r=new FileReader();r.onload=()=>ok(r.result);r.readAsDataURL(b)});

/* ---------- datos ---------- */
const demoGet=()=>{try{return JSON.parse(localStorage.getItem('fotos_demo')||'[]')}catch(e){return[]}};
const demoSet=L=>{try{localStorage.setItem('fotos_demo',JSON.stringify(L))}catch(e){aviso('En la demo no entran más fotos en este navegador')}};
async function listar(oid){if(!nube())return demoGet().filter(f=>f.obra_id===oid).sort((a,b)=>b.fecha.localeCompare(a.fecha)||b.creado.localeCompare(a.creado));
  const{data,error}=await SB.from('fotos').select('*').eq('obra_id',oid).order('fecha',{ascending:false}).order('creado',{ascending:false}).limit(500);
  if(error){if(/fotos/.test(error.message||''))return[];throw error}return data||[]}
async function firmar(paths){const falta=paths.filter(p=>p&&!FO.url[p]);if(!falta.length||!nube())return;
  for(let i=0;i<falta.length;i+=100){const{data,error}=await SB.storage.from('fotos').createSignedUrls(falta.slice(i,i+100),3600*6);if(!error)(data||[]).forEach(x=>{if(x.signedUrl)FO.url[x.path]=x.signedUrl})}}
const src=(f,full)=>nube()?FO.url[full?f.path:f.thumb]||'':(full?f.full:f.th);
const plazo=(pr,ms,m)=>Promise.race([pr,new Promise((_,no)=>setTimeout(()=>no(new Error(m)),ms))]);
async function subir(oid,files,fecha,nota,prog){if(nube()){const{data}=await SB.auth.getSession();if(!data||!data.session)throw new Error('Tu sesión se cerró. Volvé a entrar y probá de nuevo.')}const hechos=[];let i=0;
  for(const file of files){i++;prog&&prog(i,files.length);
    const g=await achicar(file,1600,0.8),t=await achicar(file,420,0.7);const id=uidF();const base=`${oid}/${fecha}/${id}`;
    if(!nube()){const L=demoGet();const r={id,obra_id:oid,fecha,nota:nota||null,path:base+'.jpg',thumb:base+'_t.jpg',w:g.w,h:g.h,tam:g.b.size,creado:new Date().toISOString(),full:await aURL(await achicar(file,900,0.7).then(x=>x.b)),th:await aURL(t.b)};L.push(r);demoSet(L);hechos.push(r);continue}
    const T='La conexión está muy lenta: no terminó de subir. Probá con menos fotos o con wifi.';
    let r=await plazo(SB.storage.from('fotos').upload(base+'.jpg',g.b,{contentType:'image/jpeg',upsert:false}),90e3,T);if(r.error)throw r.error;
    r=await SB.storage.from('fotos').upload(base+'_t.jpg',t.b,{contentType:'image/jpeg',upsert:false});if(r.error){await SB.storage.from('fotos').remove([base+'.jpg']);throw r.error}
    const row={id,obra_id:oid,fecha,nota:nota||null,path:base+'.jpg',thumb:base+'_t.jpg',w:g.w,h:g.h,tam:g.b.size,autor:(window.USR&&window.USR.email&&window.USR.email())||null};
    const q=await SB.from('fotos').insert(row).select().single();if(q.error){await SB.storage.from('fotos').remove([row.path,row.thumb]);throw q.error}hechos.push(q.data)}
  return hechos}
async function borrar(f){if(!nube()){demoSet(demoGet().filter(x=>x.id!==f.id));return}
  await SB.storage.from('fotos').remove([f.path,f.thumb]);const{error}=await SB.from('fotos').delete().eq('id',f.id);if(error)throw error}

/* ---------- diario de obra (una o más notas por día) ---------- */
const dGet=()=>{try{return JSON.parse(localStorage.getItem('diario_demo')||'null')}catch(e){return null}};
const dSet=L=>{try{localStorage.setItem('diario_demo',JSON.stringify(L))}catch(e){}};
const diasAtras=n=>{const d=new Date(Date.now()-n*864e5);return new Date(d.getTime()-d.getTimezoneOffset()*6e4).toISOString().slice(0,10)};
async function listarN(oid){if(!nube()){let L=dGet();if(!L)L=[];if(!L.some(n=>n.obra_id===oid)&&!(L.sembradas||[]).includes(oid)){
      L.push({id:uidF(),obra_id:oid,fecha:diasAtras(1),hecho:'Se terminó el encadenado inferior del bloque 1 y se arrancó con la mampostería de elevación.',freno:'',sigue:'Columnas del bloque 1 y encofrado de la viga de fachada.',creado:new Date().toISOString()},
        {id:uidF(),obra_id:oid,fecha:diasAtras(3),hecho:'Desencofrado del bloque 2 y replanteo de la mampostería de aislación.',freno:'Lluvia al mediodía: se paró 3 horas.',sigue:'Carga del contrapiso.',creado:new Date().toISOString()});dSet(L)}
    return L.filter(n=>n.obra_id===oid)}
  const{data,error}=await SB.from('diario').select('*').eq('obra_id',oid).order('fecha',{ascending:false}).order('creado',{ascending:true}).limit(1000);
  if(error){if(/diario/.test(error.message||''))return[];throw error}return data||[]}
async function guardarN(oid,fecha,v,id){const row={hecho:v.hecho||null,freno:v.freno||null,sigue:v.sigue||null,fecha};
  if(!nube()){const L=dGet()||[];let r=id&&L.find(n=>n.id===id);if(r)Object.assign(r,row);else{r={id:uidF(),obra_id:oid,creado:new Date().toISOString(),...row};L.push(r)}dSet(L);return r}
  const q=id?await SB.from('diario').update({...row,actualizado:new Date().toISOString()}).eq('id',id).select().single()
    :await SB.from('diario').insert({...row,obra_id:oid,autor:(window.USR&&window.USR.email&&window.USR.email())||null}).select().single();
  if(q.error)throw q.error;return q.data}
async function borrarN(id){if(!nube()){dSet((dGet()||[]).filter(n=>n.id!==id));return}const{error}=await SB.from('diario').delete().eq('id',id);if(error)throw error}

/* ---------- vistas ---------- */
const porDia=L=>{const m=new Map();L.forEach(f=>{if(!m.has(f.fecha))m.set(f.fecha,[]);m.get(f.fecha).push(f)});return[...m.entries()]};
const puedeSubir=()=>!window.CLI;
const DSC=['dom','lun','mar','mié','jue','vie','sáb'];
/* lluvias cargadas en el libro de lluvias de esta obra */
function lluvias(){const x=window.ASIS_LLUV_REG&&window.ASIS_LLUV_REG();return x&&x.oid===FO.oid?x.L:[]}
const lluviaDe=d=>lluvias().find(r=>r.fecha===d);
const num1=v=>String(Math.round(Number(v)*10)/10).replace('.',',');
function vLluvia(r){if(!r)return '';const t=r.afectacion==='total'?'Obra parada por lluvia: no se trabajó':r.afectacion==='parcial'?`Lluvia: se perdieron ${num1(r.horas||0)} h de trabajo`:'Llovió, sin afectar los trabajos';
  const acts=(r.actividades||[]).filter(Boolean);
  return `<div class="fo-ll ${esc2(r.afectacion||'')}"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 15a4 4 0 1 1 .9-7.9A5 5 0 0 1 17.5 9 3.5 3.5 0 0 1 17 16H7z"/><path d="M8 19l-1 2M12 19l-1 2M16 19l-1 2"/></svg>
    <div><b>${t}${r.mm?` · ${num1(r.mm)} mm`:''}</b>${acts.length?`<p>Trabajos afectados: ${acts.map(esc2).join(', ')}</p>`:''}${r.observaciones?`<p>${esc2(r.observaciones)}</p>`:''}
    ${puedeSubir()?'<button type="button" class="lnk" data-tab="lluvias">Ver en el libro de lluvias</button>':''}</div></div>`}
function dias(){const s=new Set([...FO.lista.map(f=>f.fecha),...FO.notas.map(n=>n.fecha),...lluvias().map(r=>r.fecha)]);if(puedeSubir()){s.add(hoyF());if(FO.dia&&FO.dia<=hoyF())s.add(FO.dia)}return[...s].sort().reverse()}
const fotosDe=d=>FO.lista.filter(f=>f.fecha===d);
const notasDia=d=>FO.notas.filter(n=>n.fecha===d).sort((a,b)=>(a.creado||'')<(b.creado||'')?-1:1);
function grilla(fs,max,borr){const v=max?fs.slice(0,max):fs;
  return `<div class="fo-g" data-fotog>${v.map(f=>`<span class="fo-c">${borr?`<button type="button" class="fo-x" data-fo="del" data-id="${f.id}" aria-label="Borrar foto">${FO.borrar===f.id?'¿Borrar?':'✕'}</button>`:''}<button type="button" class="fo-t" data-fotov="${esc2(src(f,true)||src(f))}" data-fo-full="${esc2(f.path)}" aria-label="Ver foto del ${esc2(f.fecha)}"><img src="${esc2(src(f))}" alt="" loading="lazy"></button></span>`).join('')}${max&&fs.length>max?`<button type="button" class="fo-mas" data-fo="ver" aria-label="Ver todas las fotos">+${fs.length-max}</button>`:''}</div>`}
function leyendas(fs){const n=[...new Set(fs.map(f=>f.nota).filter(Boolean))];return n.length?`<p class="fo-n">${n.map(esc2).join(' · ')}</p>`:''}
function vNotaTxt(n){return `${n.hecho?`<p><span class="fo-l">Se hizo</span>${esc2(n.hecho)}</p>`:''}${n.freno?`<p><span class="fo-l fr">Frenó</span>${esc2(n.freno)}</p>`:''}${n.sigue?`<p><span class="fo-l sg">Sigue</span>${esc2(n.sigue)}</p>`:''}`}
function vNotaDia(d){const N=notasDia(d);const ed=puedeSubir();const ll=lluviaDe(d);const pre=ll&&ll.afectacion!=='sin'?{freno:'Lluvia'+(ll.observaciones?': '+ll.observaciones:'')}:{};
  const e=FO.edN!=null?(FO.edN==='nueva'?pre:N.find(n=>n.id===FO.edN)):(!N.length&&ed&&!(ll&&ll.afectacion==='total')?pre:null);
  if(e)return `<form class="fo-nf" id="fo-nf"><label>Qué se hizo<textarea id="fo-h" rows="3" placeholder="Ej.: se terminó el encadenado inferior de los locales 1 a 3">${esc2(e.hecho||'')}</textarea></label>
    <label>Qué frenó <span>(opcional)</span><textarea id="fo-fr" rows="2" placeholder="Ej.: lluvia al mediodía, demora del hierro">${esc2(e.freno||'')}</textarea></label>
    <label>Qué sigue<textarea id="fo-sg" rows="2" placeholder="Ej.: mampostería de elevación y columnas">${esc2(e.sigue||'')}</textarea></label>
    <div class="bar"><button class="btn primary" data-fo="nguardar" ${FO.guardando?'disabled':''}>${FO.guardando?'Guardando…':e.id?'Guardar cambios':'Publicar nota del día'}</button>${FO.edN!=null?'<button type="button" class="btn ghost" data-fo="ncancel">Cancelar</button>':''}</div></form>`;
  if(!N.length)return ll&&ll.afectacion==='total'?(ed?'<button type="button" class="btn sm ghost" data-fo="nnueva" style="align-self:flex-start">+ Agregar una nota igual</button>':''):'<p class="sub" style="margin:0">Sin nota escrita este día.</p>';
  return N.map(n=>`<article class="fo-nt">${vNotaTxt(n)}${ed?`<div class="fo-nta"><button type="button" class="btn sm ghost" data-fo="ned" data-id="${n.id}">Editar</button><button type="button" class="btn sm ghost" data-fo="ndel" data-id="${n.id}" ${FO.delN===n.id?'style="color:var(--bad)"':''}>${FO.delN===n.id?'¿Borrar? Tocá otra vez':'Borrar'}</button></div>`:''}</article>`).join('')
    +(ed?'<button type="button" class="btn sm ghost" data-fo="nnueva" style="align-self:flex-start">+ Otra nota este día</button>':'')}
function vCard(){const D=dias();if(!FO.dia||!D.includes(FO.dia))FO.dia=D[0]||hoyF();const d=FO.dia;const i=D.indexOf(d);const fs=fotosDe(d);const sube=puedeSubir();
  /* la dirección avanza día por día de calendario (así puede cargar un día que quedó vacío); el cliente salta entre días con novedades */
  const ant=sube?sum(d,-1):D[i+1]||'',sig=sube?(d<hoyF()?sum(d,1):''):(i>0?D[i-1]:'');
  const btnF=sube?`<label class="btn sm primary fo-up">+ Fotos<input type="file" id="fo-file" class="fo-in" accept="image/*" multiple></label><label class="btn sm fo-up fo-cam" aria-label="Sacar una foto ahora">Cámara<input type="file" id="fo-cam" class="fo-in" accept="image/*" capture="environment"></label>`:'';
  return `<section class="panel fo-card"><div class="fo-h"><div><b>Día a día</b><span class="sub">${sube?'Diario y fotos de la obra · el cliente lo ve':'Lo que se hizo en tu obra, con fotos'}</span></div>${D.length>1?'<button class="btn sm ghost" data-fo="ver">Más días</button>':''}</div>
    ${FO.cargando&&!D.length?'<p class="sub" style="margin:0">Cargando…</p>':`
    <div class="fo-nav"><button type="button" class="fo-ar" data-fo="dia" data-d="${ant}" ${ant?'':'disabled'} aria-label="Día anterior">‹</button>
      <div class="fo-dh">${sube?`<label class="fo-dp"><b>${fdia(d)}</b><span class="fo-dpi" aria-hidden="true">▾</span><input type="date" id="fo-dsel" value="${d}" max="${hoyF()}" aria-label="Elegir otro día"></label>`:`<b>${fdia(d)}</b>`}<span class="sub">${fs.length?fs.length+' foto'+(fs.length>1?'s':''):'sin fotos'}${notasDia(d).length?' · con nota':''}${lluviaDe(d)?' · lluvia':''}</span></div>
      <button type="button" class="fo-ar" data-fo="dia" data-d="${sig}" ${sig?'':'disabled'} aria-label="Día siguiente">›</button></div>
    <div class="fo-dd"><div class="fo-col fo-cn"><span class="fo-ct">Diario</span>${vLluvia(lluviaDe(d))}${vNotaDia(d)}</div>
      <div class="fo-col fo-cf"><div class="fo-ct2"><span class="fo-ct">Fotos</span><span class="fo-ha">${btnF}</span></div>${fs.length?leyendas(fs)+grilla(fs,9,sube):`<p class="sub" style="margin:0">${sube?'Todavía no subiste fotos de este día.':'Sin fotos este día.'}</p>`}${FO.prep?`<p class="fo-prep" role="status">${esc2(FO.prep)}</p>`:''}${vSub()}</div></div>`}
    ${FO.err?`<div class="fo-err" role="alert"><b>No se pudo guardar</b><span>${esc2(FO.err)}</span><button type="button" class="btn sm ghost" data-fo="okerr">Entendido</button></div>`:''}</section>`}
function vSub(){if(!FO.sub)return '';const s=FO.sub;
  return `<div class="fo-sub"><div class="fo-g">${s.prev.map((u,i)=>`<span class="fo-c"><img src="${u}" alt=""><button type="button" class="fo-x" data-fo="qp" data-i="${i}" aria-label="Quitar">✕</button></span>`).join('')}</div>
    <div class="fo-sf"><label>Fecha<input type="date" id="fo-fecha" value="${s.fecha}" max="${hoyF()}"></label><label class="fo-wide">Qué se ve (opcional)<input type="text" id="fo-nota" value="${esc2(s.nota||'')}" placeholder="Ej.: hormigonado de vigas del bloque 2" maxlength="160"></label></div>
    <div class="bar"><button class="btn primary" data-fo="subir" ${s.subiendo?'disabled':''}>${s.subiendo?esc2(s.subiendo):`Subir ${s.files.length} foto${s.files.length>1?'s':''}`}</button><button class="btn ghost" data-fo="cancelar" ${s.subiendo?'disabled':''}>Cancelar</button></div></div>`}
const lunes=d=>{const x=new Date(d+'T12:00:00');x.setDate(x.getDate()-((x.getDay()+6)%7));return x.toISOString().slice(0,10)};
const sum=(d,n)=>{const x=new Date(d+'T12:00:00');x.setDate(x.getDate()+n);return x.toISOString().slice(0,10)};
const dm2=d=>d.slice(8,10)+'/'+d.slice(5,7);
function vGaleria(){const D=dias().filter(x=>fotosDe(x).length||notasDia(x).length||lluviaDe(x));const W=new Map();D.forEach(d=>{const k=lunes(d);if(!W.has(k))W.set(k,[]);W.get(k).push(d)});
  const sem=[...W.entries()];const vis=sem.slice(0,FO.limite);
  const fila=d=>{const fs=fotosDe(d),N=notasDia(d),ll=lluviaDe(d);const txt=N.map(n=>n.hecho||n.freno||n.sigue).filter(Boolean)[0]||'';
    return `<button type="button" class="fo-wr" data-fo="ir" data-d="${d}"><span class="fo-wd"><b>${fdia(d).replace(/^(Hoy|Ayer) · /,'$1 · ')}</b>${ll?`<span class="fo-wl ${esc2(ll.afectacion||'')}">${ll.afectacion==='total'?'Obra parada por lluvia':ll.afectacion==='parcial'?'Lluvia · '+num1(ll.horas||0)+' h perdidas':'Llovió sin afectar'}</span>`:''}</span>
      ${txt?`<span class="fo-wt">${esc2(txt)}</span>`:''}${fs.length?`<span class="fo-wf">${fs.slice(0,4).map(f=>`<img src="${esc2(src(f))}" alt="" loading="lazy">`).join('')}${fs.length>4?`<i>+${fs.length-4}</i>`:''}</span>`:''}</button>`};
  return `<div class="rs-ov" data-fo="cerrar"></div><div class="rs-win ancho fo-win" role="dialog" aria-modal="true" aria-label="Día a día por semana"><div class="rs-wh"><b>Día a día por semana</b><button class="rs-x" data-fo="cerrar" aria-label="Cerrar">✕</button></div>
   <div class="rs-wc">${vis.map(([k,ds])=>{const nf=ds.reduce((a,d)=>a+fotosDe(d).length,0),nl=ds.filter(d=>lluviaDe(d)&&lluviaDe(d).afectacion!=='sin').length,nn=ds.filter(d=>notasDia(d).length).length;
     return `<section class="fo-wk"><div class="fo-wh"><b>Semana del ${dm2(k)} al ${dm2(sum(k,6))}</b><span class="sub">${[nn?nn+' día'+(nn>1?'s':'')+' con nota':'',nf?nf+' foto'+(nf>1?'s':''):'',nl?nl+' con lluvia':''].filter(Boolean).join(' · ')}</span></div>${ds.map(fila).join('')}</section>`}).join('')||'<p class="sub">Todavía no hay nada cargado.</p>'}
   ${sem.length>vis.length?'<button class="btn" data-fo="masdias" style="align-self:center">Ver semanas anteriores</button>':''}</div></div>`}

/* ---------- montaje: la tarjeta va en el inicio de la obra (debajo del cronograma) ---------- */
function pintar(){const el=document.getElementById('fo-root');if(el){const ch=el.querySelector('.fo-chs');const sx=ch?ch.scrollLeft:0;el.innerHTML=vCard();const c2=el.querySelector('.fo-chs');if(c2){c2.scrollLeft=sx;const on=c2.querySelector('[aria-pressed="true"]');if(on&&(on.offsetLeft<c2.scrollLeft||on.offsetLeft+on.offsetWidth>c2.scrollLeft+c2.clientWidth))c2.scrollLeft=on.offsetLeft-12}}
  let g=document.getElementById('fo-gal');if(FO.ver){if(!g){g=document.createElement('div');g.id='fo-gal';document.body.appendChild(g)}g.innerHTML=vGaleria()}else if(g)g.remove();
  (FO.avisar||[]).forEach(f=>{try{f()}catch(e){}})}
async function cargar(oid,forzar){if(FO.oid===oid&&!forzar&&!FO.cargando){pintar();return}
  if(FO.oid!==oid){FO.dia=null;FO.edN=null;FO.sub=null;FO.notasOk=false}
  FO.oid=oid;FO.cargando=true;if(!forzar){FO.lista=[];FO.notas=[]}pintar();
  try{const[L,N]=await Promise.all([listar(oid),listarN(oid).catch(()=>[])]);if(FO.oid!==oid)return;FO.lista=L;FO.notas=N;FO.notasOk=true;FO.fallo=null;await firmar(L.slice(0,60).flatMap(f=>[f.thumb,f.path]))}catch(e){FO.fallo=oid;aviso('No se pudo cargar el día a día')}
  FO.cargando=false;pintar()}
window.FOTOS={html:()=>'<div id="fo-root"></div>',montar:()=>{const o=window.ASIS_OBRA&&window.ASIS_OBRA();if(!o)return;setTimeout(()=>cargar(o.id),0)},cargar};
/* el cronograma y la ventana de avance leen el mismo diario */
window.DIARIO={lista:oid=>FO.oid===oid&&FO.notasOk?FO.notas:null,asegurar:(oid,cb)=>{if(FO.oid===oid&&(FO.notasOk||FO.cargando||FO.fallo===oid))return;FO.avisar=[cb];cargar(oid)}};

document.addEventListener('change',async e=>{const t=e.target;if(!t||(t.id!=='fo-file'&&t.id!=='fo-cam'))return;
  try{const todos=[...(t.files||[])];
    /* algunos celulares mandan la foto sin tipo ni extensión: se acepta y se revisa al achicarla */
    let fs=todos.filter(f=>/^image\//.test(f.type)||!f.type||f.type==='application/octet-stream'||/\.(jpe?g|png|heic|heif|webp)$/i.test(f.name));t.value='';
    if(!fs.length){if(todos.length)aviso('Eso no parece una foto');return}
    const hz=await Promise.all(fs.map(esHeic));const nh=hz.filter(Boolean).length;
    if(nh){FO.err=null;const out=[];let k=0;
      for(let i=0;i<fs.length;i++){if(!hz[i]){out.push(fs[i]);continue}k++;FO.prep=`Preparando foto ${k} de ${nh}…`;pintar();
        try{out.push(await aJpeg(fs[i]))}catch(err){FO.prep=null;FO.err=err&&/conversor|conexión/.test(err.message||'')?err.message:'No se pudo convertir una de las fotos ('+(fs[i].name||'foto')+').';pintar();return}}
      FO.prep=null;fs=out}
    FO.err=null;const prev=FO.sub?FO.sub.prev:[],files=FO.sub?FO.sub.files:[];
    FO.sub={files:files.concat(fs),prev:prev.concat(fs.map(f=>URL.createObjectURL(f))),fecha:FO.sub?FO.sub.fecha:(FO.dia||hoyF()),nota:FO.sub?FO.sub.nota:''};pintar();
    const el=document.querySelector('#fo-root .fo-sub');el&&el.scrollIntoView({block:'nearest',behavior:'smooth'})}
  catch(err){FO.err='No se pudo leer la foto: '+(err.message||err);pintar()}});
document.addEventListener('click',e=>{if(e.target.id==='fo-dsel'){try{e.target.showPicker()}catch(err){}}});
document.addEventListener('change',e=>{if(e.target.id!=='fo-dsel'||!e.target.value)return;const v=e.target.value>hoyF()?hoyF():e.target.value;FO.dia=v;FO.edN=null;FO.delN=null;pintar()});
document.addEventListener('input',e=>{if(!FO.sub)return;if(e.target.id==='fo-nota')FO.sub.nota=e.target.value;if(e.target.id==='fo-fecha')FO.sub.fecha=e.target.value});
const msgErr=err=>{const m=String(err&&(err.message||err.error||err)||'error');return /row-level|policy|Unauthorized|403/i.test(m)?'Tu usuario no tiene permiso en esta obra.':/exceeded|too large|413|size/i.test(m)?'La foto es demasiado pesada.':/fetch|network|Failed/i.test(m)?'Sin conexión con el servidor. Revisá internet y probá de nuevo.':m};
document.addEventListener('click',async e=>{
  const t=e.target.closest('[data-fo]');if(!t)return;const a=t.dataset.fo;
  if(a==='dia'){if(!t.dataset.d)return;FO.dia=t.dataset.d;FO.edN=null;FO.delN=null;FO.borrar=null;return pintar()}
  if(a==='ir'){FO.dia=t.dataset.d;FO.ver=false;FO.edN=null;await firmar(fotosDe(FO.dia).flatMap(f=>[f.thumb,f.path]));pintar();const c=document.querySelector('#fo-root .fo-card');c&&c.scrollIntoView({block:'start',behavior:'smooth'});return}
  if(a==='ver'){FO.ver=true;FO.limite=4;await firmar(FO.lista.slice(0,60).flatMap(f=>[f.thumb,f.path]));return pintar()}
  if(a==='cerrar'){FO.ver=false;FO.borrar=null;return pintar()}
  if(a==='masdias'){FO.limite+=4;await firmar(FO.lista.slice(0,200).flatMap(f=>[f.thumb]));return pintar()}
  if(a==='cancelar'){FO.sub=null;return pintar()}
  if(a==='qp'){const i=+t.dataset.i;FO.sub.files.splice(i,1);FO.sub.prev.splice(i,1);if(!FO.sub.files.length)FO.sub=null;return pintar()}
  if(a==='subir'){const s=FO.sub;if(!s||s.subiendo)return;const n=document.getElementById('fo-nota'),f=document.getElementById('fo-fecha');s.nota=n?n.value.trim():'';s.fecha=(f&&f.value)||hoyF();
    try{s.subiendo='Preparando…';pintar();const L=await subir(FO.oid,s.files,s.fecha,s.nota,(i,k)=>{s.subiendo=`Subiendo ${i} de ${k}…`;pintar()});
      FO.sub=null;FO.dia=s.fecha;aviso(`${L.length} foto${L.length>1?'s':''} subida${L.length>1?'s':''}`);await cargar(FO.oid,true)}
    catch(err){s.subiendo=null;console.error('fotos',err);FO.err=msgErr(err);pintar()}return}
  if(a==='okerr'){FO.err=null;return pintar()}
  if(a==='ned'){FO.edN=t.dataset.id;FO.delN=null;pintar();const x=document.getElementById('fo-h');x&&x.focus();return}
  if(a==='nnueva'){FO.edN='nueva';pintar();const x=document.getElementById('fo-h');x&&x.focus();return}
  if(a==='ncancel'){FO.edN=null;return pintar()}
  if(a==='nguardar'){e.preventDefault();if(FO.guardando)return;const v={hecho:(document.getElementById('fo-h')||{}).value||'',freno:(document.getElementById('fo-fr')||{}).value||'',sigue:(document.getElementById('fo-sg')||{}).value||''};
    Object.keys(v).forEach(k=>v[k]=v[k].trim());if(!v.hecho&&!v.freno&&!v.sigue)return aviso('Escribí al menos una línea');
    const id=FO.edN&&FO.edN!=='nueva'?FO.edN:null;FO.guardando=true;pintar();
    try{const r=await guardarN(FO.oid,FO.dia,v,id);if(id)FO.notas=FO.notas.map(n=>n.id===id?r:n);else FO.notas.push(r);FO.edN=null;aviso(id?'Nota actualizada':'Nota publicada')}
    catch(err){FO.err=msgErr(err)}FO.guardando=false;return pintar()}
  if(a==='ndel'){const id=t.dataset.id;if(FO.delN!==id){FO.delN=id;return pintar()}try{await borrarN(id);FO.notas=FO.notas.filter(n=>n.id!==id);FO.delN=null;aviso('Nota borrada')}catch(err){FO.err=msgErr(err)}return pintar()}
  if(a==='del'){const id=t.dataset.id;if(FO.borrar!==id){FO.borrar=id;return pintar()}const f=FO.lista.find(x=>x.id===id);if(!f)return;
    try{await borrar(f);FO.lista=FO.lista.filter(x=>x.id!==id);FO.borrar=null;aviso('Foto borrada');pintar()}catch(err){aviso('No se pudo borrar')}}
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&FO.ver&&!document.querySelector('.fv-ov')){FO.ver=false;pintar()}
  if(!FO.ver&&(e.key==='ArrowLeft'||e.key==='ArrowRight')&&document.activeElement&&document.activeElement.closest&&document.activeElement.closest('.fo-nav,.fo-chs')){const D=dias();const i=D.indexOf(FO.dia);const j=e.key==='ArrowLeft'?i+1:i-1;if(D[j]){FO.dia=D[j];FO.edN=null;pintar();const b=document.querySelector(`.fo-ch[data-d="${D[j]}"]`);b&&b.focus()}}});

const css=document.createElement('style');css.textContent=`
.fo-card{padding:14px 16px;display:flex;flex-direction:column;gap:10px}
.fo-h{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap}.fo-h>div:first-child{display:flex;flex-direction:column}.fo-h b{font-size:16px}.fo-ha{display:flex;gap:6px;align-items:center}
.fo-up{cursor:pointer;position:relative;overflow:hidden}.fo-in{position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer;font-size:0}@media(hover:hover) and (pointer:fine){.fo-cam{display:none}}
.fo-err{display:flex;flex-direction:column;gap:6px;padding:10px 12px;border-radius:10px;background:var(--bad-soft,#fde8e4);color:var(--ink);border:1px solid var(--bad,#c0392b)}.fo-err .btn{align-self:flex-start}
.fo-nav{display:grid;grid-template-columns:44px minmax(0,1fr) 44px;align-items:center;gap:8px}
.fo-ar{height:44px;border-radius:12px;border:1px solid var(--line);background:var(--panel);color:var(--ink);font:700 22px/1 inherit;cursor:pointer}.fo-ar[disabled]{opacity:.3;cursor:default}
.fo-dh{display:flex;flex-direction:column;align-items:center;text-align:center}.fo-dp{position:relative;display:inline-flex;align-items:center;gap:6px;cursor:pointer;padding:2px 10px;border-radius:9px;border:1px dashed var(--line)}.fo-dp:hover{border-color:var(--ink)}.fo-dpi{font-size:12px;color:var(--muted)}.fo-dp input{position:absolute;inset:0;opacity:0;cursor:pointer;width:100%;font-size:16px}.fo-dp:focus-within{outline:2px solid var(--accent,#f2b705);outline-offset:2px}.fo-dh b{font-size:17px}
.fo-chs{display:flex;gap:6px;overflow-x:auto;padding:2px 2px 6px;scrollbar-width:thin;scroll-snap-type:x proximity}
.fo-ch{flex:none;scroll-snap-align:start;min-width:56px;padding:6px 8px;border-radius:12px;border:1px solid var(--line);background:var(--panel);color:var(--ink);font:inherit;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:1px}
.fo-ch span{font-size:11.5px;color:var(--muted);text-transform:capitalize}.fo-ch b{font-size:14px}.fo-ch i{display:flex;gap:3px;height:6px}.fo-ch em{width:6px;height:6px;border-radius:99px;display:block}.fo-ch em.n{background:var(--ok,#1f7a5a)}.fo-ch em.f{background:var(--accent,#f2b705)}.fo-ch em.l{background:var(--ll,#1f5f96)}
.fo-ll{display:flex;gap:10px;align-items:flex-start;padding:10px 12px;border-radius:10px;background:var(--ll-soft,#d6e5f2);color:var(--ink);font-size:14px}.fo-ll svg{flex:none;color:var(--ll,#1f5f96);margin-top:1px}.fo-ll>div{display:flex;flex-direction:column;gap:3px;min-width:0}.fo-ll p{margin:0;font-size:13.5px}.fo-ll .lnk{align-self:flex-start;font-size:13px}
.fo-ll.total{background:var(--ll,#1f5f96);color:var(--ll-ink,#fff)}.fo-ll.total svg{color:inherit}.fo-ll.total .lnk{color:inherit}
.fo-ch[aria-pressed="true"]{background:var(--ink);color:var(--panel);border-color:var(--ink)}.fo-ch[aria-pressed="true"] span{color:inherit;opacity:.8}
.fo-dd{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.2fr);gap:14px;align-items:start}
@media (max-width:760px){.fo-dd{grid-template-columns:minmax(0,1fr)}}
.fo-col{display:flex;flex-direction:column;gap:8px;min-width:0}.fo-ct{font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:.05em;color:var(--muted)}.fo-ct2{display:flex;justify-content:space-between;align-items:center;gap:8px;min-height:32px}
.fo-cn{background:var(--chip);border-radius:12px;padding:12px}
.fo-nt{display:flex;flex-direction:column;gap:4px}.fo-nt+.fo-nt{border-top:1px solid var(--line);padding-top:8px}.fo-nt p,.fo-dia .fo-nt p{margin:0;font-size:14.5px;line-height:1.4}
.fo-l{display:inline-block;min-width:62px;font-size:11.5px;font-weight:700;text-transform:uppercase;letter-spacing:.04em;color:var(--ok,#1f7a5a);margin-right:6px}.fo-l.fr{color:var(--bad,#c0392b)}.fo-l.sg{color:var(--muted)}
.fo-nta{display:flex;gap:6px}
.fo-nf{display:flex;flex-direction:column;gap:8px}.fo-nf label{display:flex;flex-direction:column;gap:3px;font-size:12px;font-weight:600;color:var(--muted);text-transform:uppercase;letter-spacing:.04em}.fo-nf label span{text-transform:none;font-weight:400}
.fo-nf textarea{font:inherit;font-size:15px;color:var(--ink);background:var(--panel);border:1px solid var(--line);border-radius:9px;padding:8px 10px;resize:vertical;text-transform:none;letter-spacing:0}
.fo-dia{display:flex;flex-direction:column;gap:6px}.fo-dt{font-weight:700;font-size:14px}.fo-n{margin:0;font-size:13.5px;color:var(--muted)}
.fo-g{display:grid;grid-template-columns:repeat(auto-fill,minmax(92px,1fr));gap:6px}
.fo-c{position:relative;aspect-ratio:1;border-radius:10px;overflow:hidden;background:color-mix(in srgb,var(--muted) 18%,transparent)}
.fo-c img{width:100%;height:100%;object-fit:cover;display:block}
.fo-t{padding:0;border:0;background:none;width:100%;height:100%;cursor:zoom-in;display:block}
.fo-x{position:absolute;top:4px;right:4px;z-index:1;min-width:26px;height:26px;padding:0 7px;border-radius:99px;border:0;background:rgb(0 0 0/.62);color:#fff;font-size:12px;font-weight:700;cursor:pointer}
.fo-mas{aspect-ratio:1;border-radius:10px;border:1px solid var(--line);background:var(--panel);font:700 18px/1 inherit;color:var(--ink);cursor:pointer}
.fo-prep{margin:0;padding:10px 12px;border-radius:10px;background:var(--chip);font-weight:600;font-size:14px}
.fo-sub{border:1px dashed var(--line);border-radius:12px;padding:12px;display:flex;flex-direction:column;gap:10px}
.fo-sf{display:grid;grid-template-columns:150px 1fr;gap:10px}.fo-sf label{display:flex;flex-direction:column;gap:4px;font-size:12px;color:var(--muted);text-transform:uppercase;letter-spacing:.04em}
.fo-sf input{font:inherit;font-size:15px;text-transform:none;letter-spacing:0;color:var(--ink);background:transparent;border:1px solid var(--line);border-radius:9px;padding:9px 10px}
@media (max-width:560px){.fo-sf{grid-template-columns:1fr}}
.fo-win .rs-wc{display:flex;flex-direction:column;gap:18px}
.fo-wk{display:flex;flex-direction:column}.fo-wh{display:flex;justify-content:space-between;flex-wrap:wrap;gap:4px 10px;align-items:baseline;padding-bottom:6px;border-bottom:2px solid var(--line)}.fo-wh b{font-size:15px}
.fo-wr{all:unset;box-sizing:border-box;cursor:pointer;display:flex;flex-direction:column;gap:5px;padding:10px 4px;border-bottom:1px solid var(--line);width:100%}.fo-wr:hover{background:var(--chip)}.fo-wr:focus-visible{outline:2px solid var(--accent,#f2b705);border-radius:6px}
.fo-wd{display:flex;flex-wrap:wrap;gap:6px 10px;align-items:center}.fo-wd b{font-size:14.5px}.fo-wl{font-size:12px;font-weight:600;padding:2px 9px;border-radius:99px;background:var(--ll-soft,#d6e5f2);color:var(--ink)}.fo-wl.total{background:var(--ll,#1f5f96);color:var(--ll-ink,#fff)}
.fo-wt{font-size:14px;color:var(--muted);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.fo-wf{display:flex;gap:4px;align-items:center}.fo-wf img{width:52px;height:52px;object-fit:cover;border-radius:7px;display:block}.fo-wf i{font-style:normal;font-size:13px;font-weight:700;color:var(--muted);padding-left:4px}`;
document.head.appendChild(css);
})();

(function(){
/* ============ Lector de presupuestos (PDF o Excel): detecta ítems, montos, total, moneda y datos del cliente ============ */
const RX_DESC=/descrip|concepto|detalle|rubro|trabajo|servicio|designaci|actividad/i;
const RX_AMT=/total|importe|monto|subtotal|parcial|precio\s*final|valor/i;
const RX_PU=/unit|p\.?\s*u\.?$|precio\s*unit/i;
const RX_CANT=/^cant|cantidad/i;
const RX_N=/^(it(e|é)m|n[°º.o]?|nro\.?|#)$/i;
const RX_TOT=/^\s*(monto\s+)?total(es)?\b|total\s+(general|gs|presupuesto|del\s+presupuesto|a\s+pagar|honorarios|obra)|^importe\s+total/i;
const RX_SUB=/sub\s*-?\s*total/i;
const RX_IVA=/^\s*i\.?v\.?a\.?\b/i;
const limpia=s=>String(s??'').replace(/\s+/g,' ').trim();

/* número en formato paraguayo/latino o inglés: 8.000.000 · 4.500,50 · US$ 4,500.00 · Gs. 1.200.000 */
function aNum(v){if(typeof v==='number')return isFinite(v)?v:null;let s=limpia(v);if(!s||/%/.test(s)||/\d{1,2}\/\d{1,2}\/\d{2,4}/.test(s))return null;
  s=s.replace(/(gs|g|us\$|u\$s|usd|\$|₲|guaran\w*|d[oó]lares?)\.?/ig,'').replace(/\s/g,'');const neg=/^\(.*\)$|^-/.test(s);s=s.replace(/[()\-+]/g,'');
  if(!/^\d[\d.,]*$/.test(s))return null;let n;
  if(s.includes('.')&&s.includes(',')){n=s.lastIndexOf(',')>s.lastIndexOf('.')?Number(s.replace(/\./g,'').replace(',','.')):Number(s.replace(/,/g,''))}
  else if(s.includes('.')){n=/^\d{1,3}(\.\d{3})+$/.test(s)?Number(s.replace(/\./g,'')):Number(s)}
  else if(s.includes(',')){n=/^\d{1,3}(,\d{3})+$/.test(s)?Number(s.replace(/,/g,'')):Number(s.replace(',','.'))}
  else n=Number(s);return isFinite(n)?(neg?-n:n):null}
const esN=t=>/^\d{1,3}(\.\d{1,3}){0,3}\.?$/.test(limpia(t))&&!/^\d{1,3}\.\d{3}$/.test(limpia(t));
const esTexto=t=>{const s=limpia(t);return s.length>1&&aNum(s)==null&&/[a-záéíóúñ]/i.test(s)};

/* ---------- lectura de cada formato a "filas de celdas con posición" ---------- */
async function filasExcel(buf){const wb=XLSX.read(buf,{type:'array'});let mejor=null;
  for(const nom of wb.SheetNames){const A=XLSX.utils.sheet_to_json(wb.Sheets[nom],{header:1,raw:true,defval:''});
    const F=A.map(r=>r.map((v,i)=>({t:v instanceof Date?'':(typeof v==='number'?v:limpia(v)),x:i*100})).filter(c=>c.t!==''&&c.t!=null)).filter(r=>r.length);
    const score=F.filter(r=>r.some(c=>typeof c.t==='number'&&c.t>=1000)&&r.some(c=>esTexto(c.t))).length;
    if(!mejor||score>mejor.score)mejor={score,F,hoja:nom}}
  return{filas:mejor?mejor.F:[],hoja:mejor&&mejor.hoja,hojas:wb.SheetNames.length}}
async function filasPdf(buf){const lib=await window.PDFJS();const pdf=await lib.getDocument({data:buf}).promise;const F=[];let txt=0;
  for(let pg=1;pg<=Math.min(pdf.numPages,30);pg++){const page=await pdf.getPage(pg);const tc=await page.getTextContent();
    const its=tc.items.filter(i=>limpia(i.str)).map(i=>({s:i.str,x:i.transform[4],y:i.transform[5],w:i.width||0,h:Math.abs(i.transform[3])||8}));txt+=its.length;
    its.sort((a,b)=>b.y-a.y||a.x-b.x);const L=[];
    for(const it of its){const l=L.find(l=>Math.abs(l.y-it.y)<=Math.max(2,it.h*0.4));if(l)l.its.push(it);else L.push({y:it.y,its:[it]})}
    L.sort((a,b)=>b.y-a.y);
    for(const l of L){l.its.sort((a,b)=>a.x-b.x);const C=[];
      for(const it of l.its){const c=C[C.length-1];const gap=c?it.x-(c.x2):1e9;if(c&&gap<Math.max(3.2,it.h*0.55))
        {c.t+=(gap>0.8?' ':'')+it.s;c.x2=it.x+it.w}else C.push({t:it.s,x:it.x,x2:it.x+it.w})}
      F.push(C.map(c=>({t:limpia(c.t),x:(c.x+c.x2)/2,xd:c.x2})).filter(c=>c.t))}}
  return{filas:F,paginas:pdf.numPages,sinTexto:txt<5}}

/* ---------- interpretación ---------- */
function interpretar(F,todoTexto){
  const R={items:[],rubros:[],total:null,moneda:'Gs',meta:{},avisos:[]};
  const usd=(todoTexto.match(/us\$|u\$s|usd|d[oó]lar/ig)||[]).length,gsn=(todoTexto.match(/\bgs\.?|guaran/ig)||[]).length;R.moneda=usd>gsn?'USD':'Gs';
  /* datos sueltos: cliente, fecha, forma de pago, obra */
  const valorDe=(r,i)=>{const c=r[i];const m=String(c.t).split(/:\s*/);if(m.length>1&&limpia(m.slice(1).join(':')))return limpia(m.slice(1).join(':'));const n=r[i+1];return n?limpia(n.t):''};
  F.forEach(r=>r.forEach((c,i)=>{const t=String(c.t);
    if(!R.meta.cliente&&/^(cliente|propietario|comitente|señor(a)?|sr\.?|sra\.?)\s*:?/i.test(t)){const v=valorDe(r,i);if(v&&v.length<80)R.meta.cliente=v}
    if(!R.meta.obra&&/^(obra|proyecto)\s*:/i.test(t)){const v=valorDe(r,i);if(v&&v.length<100)R.meta.obra=v}
    if(!R.meta.forma&&/forma\s+de\s+pago|condiciones\s+de\s+pago/i.test(t)){const v=valorDe(r,i);if(v&&v.length>3)R.meta.forma=v.slice(0,200)}
    if(!R.meta.fecha){const m=t.match(/\b(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{2,4})\b/);if(m&&/fecha|encarnaci|asunci|,/i.test(r.map(x=>x.t).join(' '))){const a=m[3].length===2?'20'+m[3]:m[3];if(+m[2]<=12&&+m[1]<=31)R.meta.fecha=`${a}-${String(m[2]).padStart(2,'0')}-${String(m[1]).padStart(2,'0')}`}}}));
  /* encabezado de la tabla */
  let H=null;
  for(let k=0;k<F.length&&!H;k++){const r=F[k];const d=r.find(c=>typeof c.t==='string'&&RX_DESC.test(c.t)&&c.t.length<40);
    const am=r.filter(c=>typeof c.t==='string'&&RX_AMT.test(c.t)&&!RX_PU.test(c.t)&&c.t.length<40);
    if(d&&am.length){const a=am.find(c=>/total/i.test(c.t))||am[am.length-1];H={fila:k,desc:d.x,amt:a.x,
      n:(r.find(c=>typeof c.t==='string'&&RX_N.test(c.t))||{}).x,pu:(r.find(c=>typeof c.t==='string'&&RX_PU.test(c.t))||{}).x,cant:(r.find(c=>typeof c.t==='string'&&RX_CANT.test(c.t))||{}).x}}}
  const desde=H?H.fila+1:0;
  const cerca=(r,x,tol)=>{let b=null,bd=1e9;for(const c of r){const d=Math.abs(c.x-x);if(d<bd){bd=d;b=c}}return b&&bd<=tol?b:null};
  const tol=F.some(r=>r.some(c=>c.x%100))?60:49;
  let rubro=null;const crudo=[];
  for(let k=desde;k<F.length;k++){const r=F[k];if(!r.length)continue;
    const linea=r.map(c=>c.t).join(' ');
    /* monto de la fila */
    let amt=null;
    if(H){const c=cerca(r,H.amt,tol);amt=c?aNum(c.t):null;if(amt==null){const nums=r.filter(c=>aNum(c.t)!=null&&c.x>H.desc);const ult=nums[nums.length-1];if(ult&&Math.abs(ult.x-H.amt)<tol*2.5)amt=aNum(ult.t)}}
    else{const nums=r.filter(c=>aNum(c.t)!=null&&!esN(c.t));if(nums.length)amt=aNum(nums[nums.length-1].t)}
    /* número de ítem y descripción */
    let n='';const c0=r[0];if(c0&&esN(c0.t)&&(!H||H.n==null||Math.abs(c0.x-H.n)<tol*1.5||c0.x<H.desc))n=limpia(c0.t).replace(/\.$/,'');
    let desc='';if(H){const c=cerca(r,H.desc,tol*3);if(c&&esTexto(c.t))desc=c.t}
    if(!desc){const T=r.filter(c=>esTexto(c.t));T.sort((a,b)=>String(b.t).length-String(a.t).length);desc=T[0]?T[0].t:''}
    desc=limpia(String(desc).replace(/^\d+(\.\d+)*\.?\s+/,''));
    if(!n){const m=limpia(linea).match(/^(\d{1,3}(\.\d{1,3}){0,3})\.?\s+[a-záéíóúñ]/i);if(m)n=m[1]}
    if(RX_SUB.test(linea)){if(amt)crudo.push({tipo:'sub',amt,rubro});continue}
    if(RX_IVA.test(desc)||RX_IVA.test(linea)&&!desc){if(amt)crudo.push({tipo:'iva',desc:desc||'IVA',amt});continue}
    if(RX_TOT.test(desc)||RX_TOT.test(linea)&&(!desc||RX_TOT.test(desc))){if(amt)R.total=Math.max(R.total||0,amt);continue}
    if(!desc||desc.length<2)continue;
    if(/^(cliente|obra|proyecto|fecha|forma de pago|condiciones de pago|validez|ruc|tel[eé]fono|direcci[oó]n|correo|e-?mail)\s*:/i.test(desc)||/^(atentamente|firma|sin otro particular)/i.test(desc))continue;
    const entero=n&&!n.includes('.');
    if((amt==null||amt===0)&&(entero||(!n&&desc===desc.toUpperCase()&&desc.length>3&&/[A-Z]/.test(desc)))){rubro={n,desc};continue}
    if(amt==null||amt<=0)continue;
    crudo.push({tipo:'item',n,desc,amt,rubro:rubro?rubro.desc:'',entero})}
  /* ítems con número entero que además tienen hijos (1 → 1.1, 1.2): son subtotales de rubro */
  const its=crudo.filter(x=>x.tipo==='item');
  its.forEach(x=>{if(x.entero&&its.some(y=>y.n&&y.n.startsWith(x.n+'.')))x.esRubro=true});
  its.forEach(x=>{if(!x.esRubro&&x.n&&x.n.includes('.')){const pr=x.n.split('.')[0];const rb=its.find(y=>y.esRubro&&y.n===pr);if(rb)x.rubro=rb.desc}});
  let det=its.filter(x=>!x.esRubro);
  const ivas=crudo.filter(x=>x.tipo==='iva');
  const suma=A=>A.reduce((s,x)=>s+x.amt,0);
  /* si sigue sumando de más contra el TOTAL del archivo, sacar filas que repiten la suma de las anteriores (subtotales sin rótulo) */
  if(R.total&&suma(det)>R.total*1.02){const D=[];let acc=0;for(const x of det){if(acc>0&&Math.abs(x.amt-acc)<=Math.max(1,acc*0.001)&&!x.n.includes('.')){acc=0;continue}D.push(x);acc+=x.amt}if(Math.abs(suma(D)-R.total)<Math.abs(suma(det)-R.total))det=D}
  R.items=det.map(x=>({concepto:(x.n&&x.n.includes('.')?x.n+' ':'')+x.desc,monto:x.amt,rubro:x.rubro}));
  if(ivas.length&&R.total&&Math.abs(suma(det)+suma(ivas)-R.total)<Math.abs(suma(det)-R.total))ivas.forEach(v=>R.items.push({concepto:v.desc.length<20?'IVA':v.desc,monto:v.amt,rubro:''}));
  /* agrupado por rubro */
  const G=new Map();R.items.forEach(i=>{const k=i.rubro||'Otros';G.set(k,(G.get(k)||0)+i.monto)});
  R.rubros=[...G].map(([concepto,monto])=>({concepto,monto}));
  R.suma=R.items.reduce((s,i)=>s+i.monto,0);
  if(!R.items.length)R.avisos.push('No encontré una tabla de ítems con montos.');
  else if(R.total&&Math.abs(R.suma-R.total)>Math.max(1,R.total*0.005))R.avisos.push(`La suma de los ítems da ${R.suma.toLocaleString('es-PY')} y el total del archivo dice ${R.total.toLocaleString('es-PY')}. Revisá los ítems marcados.`);
  return R}

async function leer(file){const buf=await file.arrayBuffer();const nom=file.name||'';const pdf=/\.pdf$/i.test(nom)||file.type==='application/pdf';
  if(!pdf&&!window.XLSX)throw new Error('No se pudo cargar el lector de Excel');
  const L=pdf?await filasPdf(buf.slice(0)):await filasExcel(buf);
  if(pdf&&L.sinTexto)return{items:[],rubros:[],avisos:['El PDF parece escaneado (es una imagen): no tiene texto para leer. Quedó guardado y podés cargar los ítems a mano.'],meta:{},moneda:'Gs',total:null,suma:0,escaneado:true};
  const R=interpretar(L.filas,L.filas.map(r=>r.map(c=>c.t).join(' ')).join('\n'));R.origen=pdf?`PDF · ${L.paginas} pág.`:`Excel · hoja ${L.hoja}`;return R}
window.LEERPRES={leer,aNum,interpretar};
})();

(function(){
/* ============ Proyectos: cartera de pedidos de clientes, presupuestos, cobros y colaboraciones ============ */
const LS=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}};
const P={lista:null,cargando:false,vista:LS('pry_vista')||'clientes',filtro:'todos',q:'',colab:false,abierto:null,edit:null,nuevo:null,t:null,estadoG:'',borrar:false,err:null};
const ESTADOS=[
  ['presupuestar','Por presupuestar','Pedido recibido · presupuesto en preparación o esperando respuesta'],
  ['aprobado','Aprobado · en curso','Presupuesto aprobado · se está trabajando'],
  ['pausa','En pausa','Frenado por el cliente o a la espera de algo'],
  ['terminado','Terminado','Proyecto entregado'],
  ['rechazado','No aprobado','El cliente no siguió']];
const TIPOS=['Anteproyecto','Proyecto ejecutivo','Proyecto + dirección de obra','Dirección de obra','Interiorismo','Regularización / aprobación municipal','Relevamiento','Otro'];
const ES=k=>ESTADOS.find(e=>e[0]===k)||ESTADOS[0];
const nid=()=>(crypto.randomUUID?crypto.randomUUID():Date.now().toString(36)+Math.random().toString(36).slice(2));
const hoyP=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const num=s=>{if(typeof s==='number')return s;const t=String(s||'').replace(/[^\d,.-]/g,'');if(!t)return 0;return Number(t.replace(/\./g,'').replace(',','.'))||0};
const usd=n=>(Math.round((n||0)*100)/100).toLocaleString('es-PY',{minimumFractionDigits:0,maximumFractionDigits:2});
const plata=(n,m)=>m==='USD'?'US$ '+usd(n):'Gs '+gs(n);
const corto=(n,m)=>{if(m==='USD')return 'US$ '+usd(n);const a=Math.abs(n);return a>=1e9?'Gs '+(n/1e9).toFixed(1).replace('.',',')+' mil M':a>=1e6?'Gs '+(n/1e6).toFixed(a>=1e8?0:1).replace('.',',')+' M':'Gs '+gs(n)};
const fch=s=>{if(!s)return '';const[a,b,c]=String(s).slice(0,10).split('-');return `${c}/${b}/${a}`};
const dias=s=>s?Math.round((new Date(hoyP())-new Date(String(s).slice(0,10)))/864e5):null;
const hace=s=>{const d=dias(s);return d==null?'':d<=0?'hoy':d===1?'ayer':d<31?`hace ${d} días`:d<365?`hace ${Math.round(d/30)} ${Math.round(d/30)===1?'mes':'meses'}`:`hace ${Math.round(d/365)} año${Math.round(d/365)>1?'s':''}`};
/* colaboración: colegas del proyecto + reparto por ítem (it.rep = {yo:%, idColega:%}). Convierte los formatos viejos. */
function normColab(p){const c=p.colab||{si:false};if(!Array.isArray(c.colegas)){const L=[];if(c.si||c.colega)L.push({id:nid(),nombre:c.colega||'',pct:Math.max(0,100-(c.mio==null?50:num(c.mio))),nota:c.nota||'',transf:c.transf||[]});p.colab={si:!!c.si,colegas:L}}
  p.items=p.items||[];
  if(!p.repV){const G=p.colab.si?p.colab.colegas:[];const sum=G.reduce((s,g)=>s+Math.max(0,num(g.pct)),0);
    p.items.forEach(it=>{if(!it.rep){const r={};G.forEach(g=>{const q=num(g.pct);if(q>0)r[g.id]=q});const yo=Math.max(0,100-sum);if(yo>0||!Object.keys(r).length)r.yo=yo||100;it.rep=r}});p.repV=2}
  p.items.forEach(it=>{if(!it.id)it.id=nid();if(!it.rep||!Object.keys(it.rep).length)it.rep={yo:100}});p.docs=p.docs||[];
  p.colab.si=p.colab.colegas.length>0;return p}
const colegas=p=>normColab(p).colab.colegas;
const nombres=p=>colegas(p).map(g=>g.nombre||'colega').join(', ');
const PCOL=['#2f6fbf','#8a4fbf','#c0504d','#b87800','#3c8d93','#6d4c41'];
const colorDe=(p,id)=>id==='yo'?'#1f7a5a':PCOL[Math.max(0,colegas(p).findIndex(g=>g.id===id))%PCOL.length];
const corta=n=>{const w=String(n||'').trim().split(/\s+/);return w.length>2?w.slice(0,2).join(' '):w.join(' ')||'Colega'};
const ini=n=>String(n||'?').replace(/^(arq|ing|lic|dr|dra)\.?\s+/i,'').split(/\s+/).filter(Boolean).slice(0,2).map(w=>w[0]).join('').toUpperCase()||'?';
function repDe(it,ids){const r=it.rep||{yo:100};const L=Object.entries(r).filter(([k,v])=>num(v)>0&&(k==='yo'||ids.has(k)));const s=L.reduce((a,[,v])=>a+num(v),0);if(!s)return{yo:1};const o={};L.forEach(([k,v])=>o[k]=num(v)/s);return o}
/* cobros por etapa: un cobro puede ir a una etapa; los que no, se reparten entre lo que falta cobrar de cada etapa */
function cobItems(p){const its=p.items||[];const asg={};let libre=0;const idx=new Set(its.map(i=>i.id));
  (p.pagos||[]).forEach(x=>{const v=num(x.monto);if(x.etapa&&idx.has(x.etapa))asg[x.etapa]=(asg[x.etapa]||0)+v;else libre+=v});
  const rem=its.map(it=>Math.max(0,num(it.monto)-(asg[it.id]||0)));const sr=rem.reduce((a,b)=>a+b,0);
  return its.map((it,i)=>Math.min(num(it.monto),(asg[it.id]||0)+(sr?Math.min(libre,sr)*rem[i]/sr:0)))}
function cuentas(p){normColab(p);const total=(p.items||[]).reduce((s,i)=>s+num(i.monto),0);const cobrado=(p.pagos||[]).reduce((s,x)=>s+num(x.monto),0);
  const falta=Math.max(0,total-cobrado);const pct=total?Math.min(100,Math.round(cobrado/total*100)):0;const G=p.colab.colegas;const ids=new Set(G.map(g=>g.id));
  const parts={yo:0},cobr={yo:0};G.forEach(g=>{parts[g.id]=0;cobr[g.id]=0});const ci=cobItems(p);
  p.items.forEach((it,i)=>{const r=repDe(it,ids);Object.entries(r).forEach(([k,v])=>{parts[k]+=num(it.monto)*v;cobr[k]+=ci[i]*v})});
  const f=total?Math.min(1,cobrado/total):0;
  const cg=G.map(g=>{const parte=parts[g.id]||0,cob=cobr[g.id]||0,tr=(g.transf||[]).reduce((s,x)=>s+num(x.monto),0);
    return{g,pct:total?Math.round(parte/total*100):0,parte,cobrado:cob,falta:Math.max(0,parte-cob),transferido:tr,debo:Math.max(0,cob-tr),demas:Math.max(0,tr-cob)}});
  const S=k=>cg.reduce((s,x)=>s+x[k],0);const miParte=parts.yo,miCobrado=cobr.yo;
  return{total,cobrado,falta,pct,f,parts,ci,mio:total?Math.round(miParte/total*100):100,miParte,miCobrado,miFalta:Math.max(0,miParte-miCobrado),col:G.length>0,cg,
    colTotal:S('parte'),colCobrado:S('cobrado'),colFalta:S('falta'),transferido:S('transferido'),debo:S('debo'),demas:S('demas')}}
const permitido=()=>!window.CLI&&!window.COL;

/* ---------- datos ---------- */
async function cargar(forzar){if(P.cargando||(!forzar&&P.lista))return;P.cargando=true;P.err=null;
  try{P.lista=((await window.PRYB.list())||[]).map(p=>normColab(p.estado==='enviado'?{...p,estado:'presupuestar'}:p))}catch(e){P.lista=P.lista||[];P.err=e&&e.message||'error'}P.cargando=false;mount()}
async function guardar(p,silencio){p.actualizado=new Date().toISOString();try{await window.PRYB.save(JSON.parse(JSON.stringify(p)));const i=P.lista.findIndex(x=>x.id===p.id);if(i>=0)P.lista[i]=JSON.parse(JSON.stringify(p));else P.lista.unshift(JSON.parse(JSON.stringify(p)));
    P.estadoG='Guardado';if(!silencio)toast('Proyecto guardado')}catch(e){P.estadoG='No se pudo guardar';toast(/proyectos/i.test(e&&e.message||'')?'Falta pegar el SQL 23 de Proyectos en Supabase':'No se pudo guardar el proyecto')}
  const g=document.getElementById('pry-g');if(g)g.textContent=P.estadoG}
function autoguardar(){P.estadoG='Guardando…';const g=document.getElementById('pry-g');if(g)g.textContent=P.estadoG;clearTimeout(P.t);P.t=setTimeout(()=>{if(P.edit)guardar(P.edit,true)},700)}

/* ---------- vista general ---------- */
const ACTIVOS=['aprobado','terminado','pausa'];
function filtrados(){const q=P.q.trim().toLowerCase();return(P.lista||[]).filter(p=>(P.filtro==='todos'||p.estado===P.filtro)&&(!P.colab||colegas(p).length)&&
  (!q||[p.nombre,p.cliente,p.tipo,p.pedido,nombres(p)].join(' ').toLowerCase().includes(q)))}
/* las tres respuestas de arriba: me deben, es mío, debo pasar */
function resumen(){const L=(P.lista||[]).filter(p=>ACTIVOS.includes(p.estado));const Z=()=>({parte:0,cob:0,falta:0,debo:0,cli:0});const R={Gs:Z(),USD:Z()};
  L.forEach(p=>{const c=cuentas(p);const r=R[p.moneda==='USD'?'USD':'Gs'];r.parte+=c.miParte;r.cob+=c.miCobrado;r.falta+=c.miFalta;r.debo+=c.debo;r.cli+=c.falta});
  const v=(k,cl)=>`<b class="num ${cl||''}">${corto(R.Gs[k],'Gs')}</b>${R.USD[k]?`<small class="num">+ ${corto(R.USD[k],'USD')}</small>`:''}`;
  const pc=R.Gs.parte?Math.round(R.Gs.cob/R.Gs.parte*100):0;
  return `<div class="panel pry-mio"><div class="pry-mh"><b>Lo tuyo</b><span class="sub">en ${L.length} trabajo${L.length===1?'':'s'} aprobado${L.length===1?'':'s'}, ya sin la parte de colegas</span></div>
    <div class="pry-m3"><div><span class="sub">Te toca en total</span>${v('parte')}</div><div><span class="sub">Ya cobraste</span>${v('cob','o')}</div><div><span class="sub">Te falta cobrar</span>${v('falta','w')}</div></div>
    <div class="pry-bar"><i style="width:${pc}%"></i></div>
    ${R.Gs.debo>0.5||R.USD.debo>0.5?`<div class="pry-alert"><b>Ojo:</b> de lo que ya cobraste, <b>${corto(R.Gs.debo,'Gs')}${R.USD.debo?' + '+corto(R.USD.debo,'USD'):''}</b> no es tuyo: es de colegas y todavía no se lo pasaste.</div>`:''}
    <p class="sub" style="margin:0">Los clientes todavía deben ${corto(R.Gs.cli,'Gs')}${R.USD.cli?' + '+corto(R.USD.cli,'USD'):''} en total (tuyo y de colegas).</p></div>`}
/* ---------- reparto de un proyecto: cuánto es de cada uno, en una tabla simple ---------- */
function reparto(p,c,m){if(!c.total)return '';const G=colegas(p);
  const filas=[{id:'yo',n:'Vos',toca:c.miParte,cob:c.miCobrado,falta:c.miFalta,pas:null,debo:0}].concat(c.cg.map(x=>({id:x.g.id,n:corta(x.g.nombre),toca:x.parte,cob:x.cobrado,falta:x.falta,pas:x.transferido,debo:x.debo})));
  const seg=filas.filter(f=>f.toca>0).map(f=>`<i style="width:${f.toca/c.total*100}%;background:${colorDe(p,f.id)}" title="${esc(f.n)}"></i>`).join('');
  return `<div class="pmx-rep"><div class="pry-rh"><div><span class="sub">Tu parte</span><b class="num">${corto(c.miParte,m)}</b><span class="sub" style="font-size:12px">${c.mio}% de ${corto(c.total,m)}</span></div>
      <div><span class="sub">Ya cobraste</span><b class="num o">${corto(c.miCobrado,m)}</b></div><div><span class="sub">Te falta cobrar</span><b class="num w">${corto(c.miFalta,m)}</b></div></div>
    ${G.length?`<div class="pry-seg2">${seg}</div>
    <table class="pry-rt2"><thead><tr><th>Quién</th><th>Le toca</th><th>Ya cobrado</th><th>Falta</th></tr></thead><tbody>${filas.map(f=>`<tr><td><span class="pry-dt" style="background:${colorDe(p,f.id)}"></span>${esc(f.n)}</td><td class="num">${corto(f.toca,m)}</td><td class="num">${corto(f.cob,m)}</td><td class="num">${corto(f.falta,m)}</td></tr>`).join('')}</tbody></table>
    ${c.debo>0.5?`<div class="pry-alert">Tenés en mano <b>${corto(c.debo,m)}</b> que son de ${esc(c.cg.filter(x=>x.debo>0.5).map(x=>corta(x.g.nombre)+' ('+corto(x.debo,m)+')').join(' y '))}. Cuando se los pases, registralo en la pestaña <b>Colegas</b>.</div>`:''}
    <p class="sub" style="margin:0;font-size:12.5px">Cada pago del cliente se reparte en la misma proporción que el presupuesto.</p>`:''}</div>`}
function chipEstado(e){return `<span class="pry-es e-${e}">${ES(e)[1]}</span>`}
function barra(c,m){return `<div class="pry-bar" title="Cobrado ${c.pct}%"><i style="width:${c.pct}%"></i></div><div class="pry-bl"><span>Cobrado ${corto(c.cobrado,m)}</span><span>${c.falta?'Falta '+corto(c.falta,m):'Todo cobrado'}</span></div>`}
function frase(p,c){const m=p.moneda;
  if(p.estado==='rechazado')return 'El cliente no siguió con el proyecto.';
  if(p.estado==='presupuestar')return p.envio?`Le mandaste un presupuesto de ${corto(c.total,m)} ${hace(p.envio)}. Esperando respuesta.`:c.total?`Presupuesto de ${corto(c.total,m)} listo. Falta enviarlo.`:`Pedido ${hace(p.fecha)}. Falta preparar el presupuesto.`;
  if(!c.total)return 'Aprobado sin presupuesto cargado. Cargá los ítems para seguir los cobros.';
  if(!c.col)return c.falta?`Te falta cobrar <span class="w">${corto(c.falta,m)}</span> de ${corto(c.total,m)} · todo es tuyo.`:`Cobrado completo: ${corto(c.total,m)}.`;
  return `Lo tuyo: <b>${corto(c.miParte,m)}</b> de ${corto(c.total,m)} · ${c.miFalta>0.5?`te falta cobrar <span class="w">${corto(c.miFalta,m)}</span>`:'ya lo cobraste todo'}`+(c.debo>0.5?` · <span class="w">tenés que pasar ${corto(c.debo,m)} a ${esc(nombres(p))}</span>`:` · con ${esc(nombres(p))}`)+'.'}
const nomCol=p=>{const G=colegas(p);return G.length?'con '+G.map(g=>corta(g.nombre)).join(' y '):'solo vos'};
function filaP(p){const c=cuentas(p);const m=p.moneda;const act=ACTIVOS.includes(p.estado)&&c.total;const nd=(p.docs||[]).length;
  return `<button type="button" class="pmx-pr" data-pa="abrir" data-id="${esc(p.id)}"><span class="pmx-l1"><b>${esc(p.nombre||'Sin nombre')}</b>${chipEstado(p.estado)}</span>
    ${act?`<span class="pry-bar"><i style="width:${c.pct}%"></i></span><span class="pmx-l2"><span>${c.miFalta>0.5?`Tuyo por cobrar <b class="w num">${corto(c.miFalta,m)}</b>`:'<span class="o">Lo tuyo ya está cobrado</span>'}</span><span>${esc(nomCol(p))}</span></span>
      ${c.debo>0.5?`<span class="pmx-l2"><span class="w">Tenés que pasar ${corto(c.debo,m)} a colegas</span></span>`:''}`:`<span class="pmx-l2"><span>${frase(p,c)}</span></span>`}
    ${nd?`<span class="pmx-l2 sub"><span>${nd} archivo${nd>1?'s':''}</span></span>`:''}</button>`}
function porCliente(L){if(!L.length)return `<div class="panel pry-vacio2">No hay proyectos con ese filtro.</div>`;
  const G=new Map();L.forEach(p=>{const n=(p.cliente||'Sin cliente').trim()||'Sin cliente';const k=n.toLowerCase();if(!G.has(k))G.set(k,{n,ps:[],Gs:0,USD:0});const g=G.get(k);g.ps.push(p);
    if(ACTIVOS.includes(p.estado)){const c=cuentas(p);g[p.moneda==='USD'?'USD':'Gs']+=c.miFalta}});
  const L2=[...G.values()].sort((a,b)=>(b.Gs-a.Gs)||(b.USD-a.USD)||a.n.localeCompare(b.n));
  return `<div class="pmx-cls">${L2.map(g=>`<section class="panel pmx-cl"><header><div><b>${esc(g.n)}</b><span class="sub">${g.ps.length} proyecto${g.ps.length>1?'s':''}</span></div>${g.ps.length>1&&(g.Gs>0.5||g.USD>0.5)?`<div class="pmx-ct"><span class="sub">Tuyo por cobrar</span><b class="w num">${[g.Gs>0.5?corto(g.Gs,'Gs'):'',g.USD>0.5?corto(g.USD,'USD'):''].filter(Boolean).join(' + ')}</b></div>`:''}</header>
    ${g.ps.map(filaP).join('')}</section>`).join('')}</div>`}
function cartera(L){if(!L.length)return `<div class="panel pry-vacio2">No hay proyectos con ese filtro.</div>`;
  return `<div class="pry-rows">${L.map(p=>{const c=cuentas(p);const m=p.moneda;const act=ACTIVOS.includes(p.estado)&&c.total;
    return `<button type="button" class="pry-row" data-pa="abrir" data-id="${esc(p.id)}"><div class="pry-rt"><b>${esc(p.nombre||'Sin nombre')}</b>${chipEstado(p.estado)}<p class="pry-say">${frase(p,c)}</p><span class="sub">${esc(p.cliente||'')}${p.tipo?' · '+esc(p.tipo):''}</span></div>
      <div class="pry-rm">${act?`<span>Cobrado ${c.pct}%</span><div class="pry-bar"><i style="width:${c.pct}%"></i></div>`:'<span>Sin cobros todavía</span><div class="pry-bar"></div>'}<span>${c.col&&c.total?`${c.mio}% es tuyo`:c.total?'100% tuyo':''}</span></div></button>`}).join('')}</div>`}
function tarjeta(p){const c=cuentas(p);let pie='';
  if(p.estado==='presupuestar')pie=p.envio?`<span class="pry-env">Presupuesto enviado ${hace(p.envio)}${c.total?' · '+corto(c.total,p.moneda):''}</span>`:`<span class="sub">Pedido ${hace(p.fecha)} · falta presupuestar</span>`;
  else if(['aprobado','terminado'].includes(p.estado)&&c.total)pie=barra(c,p.moneda);
  else if(c.total)pie=`<span class="sub">${corto(c.total,p.moneda)}</span>`;
  return `<button class="pry-card" data-pa="abrir" data-id="${esc(p.id)}"><b>${esc(p.nombre||'Sin nombre')}</b><span class="sub">${esc(p.cliente||'')}${p.tipo?' · '+esc(p.tipo):''}</span>
    ${c.col?`<span class="pry-col">Con ${esc(nombres(p))}</span>`:''}${pie}</button>`}
function tablero(L){const cols=ESTADOS.filter(([k])=>k!=='rechazado'||L.some(p=>p.estado==='rechazado'));
  return `<div class="pry-tab">${cols.map(([k,t,d])=>{const C=L.filter(p=>(p.estado||'presupuestar')===k);return `<section class="pry-colm e-${k}"><header><b>${t}</b><span>${C.length}</span></header><p class="sub">${d}</p>
    <div class="pry-cards">${C.map(tarjeta).join('')||'<div class="pry-vacio">—</div>'}</div></section>`}).join('')}</div>`}
/* ---------- cuentas con colegas: una tarjeta por colega, con lo que le debés hoy ---------- */
function flujo(toca,cob,pas,m){return `<div class="pry-flow"><div><span class="sub">Le toca</span><b>${corto(toca,m)}</b></div><span aria-hidden="true">→</span><div><span class="sub">El cliente ya pagó de su parte</span><b>${corto(cob,m)}</b></div><span aria-hidden="true">→</span><div><span class="sub">Ya le pasaste</span><b>${corto(pas,m)}</b></div></div>`}
function deboTxt(debo,demas){return debo>0.5?'Le debés hoy':demas>0.5?'Le adelantaste':'Estás al día'}
function cuentasGlob(T){const V=T.filter(p=>ACTIVOS.includes(p.estado)||cuentas(p).cobrado>0);const G=new Map();
  V.forEach(p=>{const c=cuentas(p);const m=p.moneda==='USD'?'USD':'Gs';c.cg.forEach(x=>{const k=(x.g.nombre||'Colega sin nombre').trim().toLowerCase()+'|'+m;
    const g=G.get(k)||{nombre:(x.g.nombre||'Colega sin nombre').trim(),m,toca:0,cob:0,pas:0,debo:0,demas:0,falta:0,ps:[]};g.toca+=x.parte;g.cob+=x.cobrado;g.pas+=x.transferido;g.debo+=x.debo;g.demas+=x.demas;g.falta+=x.falta;g.ps.push({p,x});G.set(k,g)})});
  const cards=[...G.values()].sort((a,b)=>b.debo-a.debo);
  return `${cards.length?`<div class="pry-acc">${cards.map(g=>`<div class="panel pry-accc"><div class="pry-who"><span class="pry-dot" style="background:${PCOL[0]}">${esc(ini(g.nombre))}</span><b>${esc(g.nombre)}</b><span class="sub">${g.ps.length} trabajo${g.ps.length===1?'':'s'}</span></div>
      <div><span class="sub">${deboTxt(g.debo,g.demas)}</span><div class="pry-bignum ${g.debo>0.5?'w':'o'}">${plata(g.debo||g.demas,g.m)}</div></div>
      ${flujo(g.toca,g.cob,g.pas,g.m)}<p class="sub" style="margin:0">Todavía falta que los clientes paguen ${corto(g.falta,g.m)} de su parte.</p>
      <ul class="pry-pl">${g.ps.map(({p,x})=>`<li><button type="button" data-pa="abrir" data-id="${esc(p.id)}" data-paso="cuentas"><span>${esc(p.nombre)}</span><b class="${x.debo>0.5?'w':''}">${x.debo>0.5?'le debés '+corto(x.debo,g.m):x.demas>0.5?'adelantado '+corto(x.demas,g.m):'al día'}</b></button></li>`).join('')}</ul></div>`).join('')}</div>`
    :`<div class="panel pry-vacio2"><b>No tenés trabajos compartidos.</b><p class="sub">En la ficha de un proyecto, en "Presupuesto y reparto", agregá a tus colegas y marcá qué ítems hace cada uno.</p></div>`}`}
function html(){
  if(!permitido())return `<div class="panel" style="padding:20px">Esta sección es solo para la dirección.</div>`;
  if(!P.lista){cargar();return `<p class="sub">Cargando proyectos…</p>`}
  if(['lista','cartera'].includes(P.vista))P.vista='clientes';if(P.vista==='cobros')P.vista='cuentas';if(!['clientes','tablero','cuentas'].includes(P.vista))P.vista='clientes';
  const L=filtrados().sort((a,b)=>(b.actualizado||b.fecha||'')>(a.actualizado||a.fecha||'')?1:-1);const T=P.lista||[];
  const cuenta=k=>T.filter(p=>p.estado===k).length;
  return `<section class="pry">
  <div class="pry-head"><div><div class="sub">Pedidos de clientes · presupuestos · cobros</div><h2>Proyectos</h2></div>
    <div class="pry-hb"><div class="pry-seg" role="group" aria-label="Vista"><button data-pa="vista" data-v="clientes" aria-pressed="${P.vista==='clientes'}">Por cliente</button><button data-pa="vista" data-v="tablero" aria-pressed="${P.vista==='tablero'}">Por estado</button><button data-pa="vista" data-v="cuentas" aria-pressed="${P.vista==='cuentas'}">Colegas</button></div>
    <button class="btn primary" data-pa="nuevo">+ Nuevo proyecto</button></div></div>
  ${P.err?`<div class="panel pry-aviso">No se pudieron leer los proyectos. Si es la primera vez, pegá el archivo <b>23_proyectos.sql</b> en Supabase (SQL Editor → Run).</div>`:''}
  ${T.length?resumen():''}
  ${T.length&&P.vista!=='cuentas'?`<div class="pry-bar2"><input type="search" id="pry-q" placeholder="Buscar cliente, proyecto o colega…" value="${esc(P.q)}">
    <div class="pry-chips"><button class="chip-p" data-pa="filtro" data-f="todos" aria-pressed="${P.filtro==='todos'}">Todos ${T.length}</button>${P.vista==='clientes'?ESTADOS.filter(([k])=>cuenta(k)).map(([k,t])=>`<button class="chip-p" data-pa="filtro" data-f="${k}" aria-pressed="${P.filtro===k}">${t} ${cuenta(k)}</button>`).join(''):''}
    <button class="chip-p" data-pa="colab" aria-pressed="${P.colab}">Con colegas ${T.filter(p=>colegas(p).length).length}</button></div></div>`:''}
  ${T.length?(P.vista==='cuentas'?cuentasGlob(T):P.vista==='tablero'?tablero(L):porCliente(L)):`<div class="panel pry-vacio2"><b>Todavía no cargaste proyectos.</b><p class="sub">Cargá cada pedido de un cliente: qué te pidió, el presupuesto que le pasaste, en qué estado está y lo que ya te pagó.</p><button class="btn primary" data-pa="nuevo">+ Cargar el primero</button></div>`}
  </section>${P.nuevo?vNuevo():''}${P.edit?vDetalle():''}`}

/* ---------- alta rápida ---------- */
function vNuevo(){const n=P.nuevo;return `<div class="rs-ov" data-pa="cerrar"></div><div class="rs-win pry-win" role="dialog" aria-modal="true" aria-label="Nuevo proyecto">
  <div class="rs-wh"><b>Nuevo proyecto</b><button class="rs-x" data-pa="cerrar" aria-label="Cerrar">✕</button></div>
  <form class="rs-wc" id="pry-nf"><div class="form" style="padding:0">
    <label class="wide">Cliente<input name="cliente" required value="${esc(n.cliente||'')}" placeholder="Ej.: Gerardo Arévalos"></label>
    <label class="wide">Nombre del proyecto<input name="nombre" required value="${esc(n.nombre||'')}" placeholder="Ej.: Vivienda unifamiliar Arévalos"></label>
    <label>Tipo<select name="tipo">${TIPOS.map(t=>`<option>${t}</option>`).join('')}</select></label>
    <label>Fecha del pedido<input type="date" name="fecha" value="${hoyP()}"></label>
    <label class="wide">¿Qué te pidió?<textarea name="pedido" rows="7" placeholder="Ej.: casa de 2 dormitorios en terreno de 12x30, quiere quincho y piscina"></textarea></label>
    <label class="wide">Colegas que participan (opcional)<input name="colegas" placeholder="Ej.: Arq. Laura Giménez, Ing. Pablo Sosa"><span class="sub" style="font-size:12.5px;text-transform:none;letter-spacing:0;font-weight:400">Separalos con coma. Después marcás qué ítems hace cada uno.</span></label>
  </div><div class="bar"><button class="btn primary">Crear proyecto</button><button type="button" class="btn ghost" data-pa="cerrar">Cancelar</button></div></form></div>`}

/* ---------- ficha del proyecto: estado arriba y pasos en pestañas ---------- */
const PASOS=[['resumen','Resumen'],['presupuesto','Etapas y presupuesto'],['cobros','Cobros'],['archivos','Archivos'],['cuentas','Equipo'],['pedido','Pedido y notas']];
function vDetalle(){const p=P.edit;const c=cuentas(p);const m=p.moneda||'Gs';const paso=PASOS.some(x=>x[0]===P.paso)?P.paso:'resumen';
  const pe=ESTADOS.findIndex(e=>e[0]===p.estado);
  const badge={archivos:(p.docs||[]).length||'',presupuesto:c.total?corto(c.total,m):'',cobros:c.total&&ACTIVOS.includes(p.estado)?c.pct+'%':'',cuentas:c.debo>0.5?'debés '+corto(c.debo,m):''};
  return `<div class="rs-ov" data-pa="cerrar"></div><div class="rs-win ancho pry-win" role="dialog" aria-modal="true" aria-label="${esc(p.nombre)}">
  <div class="rs-wh"><div style="min-width:0"><b>${esc(p.nombre||'Proyecto')}</b><div class="sub">${esc(p.cliente||'')} · <span id="pry-g">${esc(P.estadoG||'Los cambios se guardan solos')}</span></div></div><button class="rs-x" data-pa="cerrar" aria-label="Cerrar">✕</button></div>
  <div class="pry-top"><div class="pry-steps" role="group" aria-label="Estado">${ESTADOS.map(([k,t],i)=>`<button type="button" data-pa="estado" data-e="${k}" class="e-${k} ${p.estado===k?'on':''} ${i<pe&&pe<3&&i<2?'hecho':''}" aria-pressed="${p.estado===k}">${t}</button>`).join('')}</div>
    ${c.total?`<div class="pmx-k3"><div><span class="sub">Tu parte${c.col?' · '+c.mio+'%':''}</span><b class="num">${corto(c.miParte,m)}</b></div><div><span class="sub">Cobraste</span><b class="num o">${corto(c.miCobrado,m)}</b></div><div><span class="sub">Te falta</span><b class="num w">${corto(c.miFalta,m)}</b></div></div>`:`<p class="pry-say" style="margin:0">${frase(p,c)}</p>`}</div>
  <div class="pry-pasos" role="tablist" aria-label="Pasos del proyecto">${PASOS.map(([k,t],i)=>`<button type="button" role="tab" data-pa="paso" data-p="${k}" aria-selected="${paso===k}">${t}${badge[k]?`<small class="${k==='cuentas'?'w':''}">${badge[k]}</small>`:''}</button>`).join('')}</div>
  <div class="rs-wc" id="pry-wc">${paso==='resumen'?vResumen(p,c,m):paso==='pedido'?vPedido(p)+vHist(p):paso==='cobros'?vCobros(p,c,m):paso==='cuentas'?vCuentas(p,c,m):paso==='archivos'?vDocs(p):vPres(p,c,m)}</div></div>`}
/* ---------- "¿Qué te pidió?": se lee ordenado (párrafos, listas, casillas) y se edita en grande ---------- */
function vPidio(p){const txt=p.pedido||'';const ed=P.pidEd||!txt.trim();const md=window.TAREAS&&window.TAREAS.md;
  return `<section class="pry-sec pry-pid"><div class="pry-sh"><h3>¿Qué te pidió?</h3>${ed?(txt.trim()?'<button type="button" class="btn sm primary" data-pa="pidlisto">Listo</button>':''):'<button type="button" class="btn sm" data-pa="pided">Editar</button>'}</div>
   ${ed?`<div class="pry-pbar" role="toolbar" aria-label="Formato"><button type="button" data-pa="pidfmt" data-f="tit">Título</button><button type="button" data-pa="pidfmt" data-f="li">• Lista</button><button type="button" data-pa="pidfmt" data-f="num">1. Lista numerada</button><button type="button" data-pa="pidfmt" data-f="chk">☐ Casilla</button><span class="sub">Cada renglón es un punto. Las casillas se pueden tildar después.</span></div>
     <textarea id="pry-pid" data-pf="pedido" rows="14" placeholder="Ej.:
## Programa
- 3 dormitorios, uno en suite
- Quincho con parrilla y piscina
## Pendientes
- [ ] Pedir plano de mensura
- [ ] Confirmar presupuesto de estructura">${esc(txt)}</textarea>`
   :`<div class="md pry-pidv" title="Tocá Editar para cambiarlo">${md?md(txt,true):esc(txt).replace(/\n/g,'<br>')}</div>`}</section>`}
function vPedido(p){return `<section class="pry-sec"><h3>Pedido del cliente</h3><div class="form" style="padding:0">
     <label>Cliente<input type="text" data-pf="cliente" value="${esc(p.cliente||'')}"></label>
     <label>Teléfono / contacto<input type="text" data-pf="contacto" value="${esc(p.contacto||'')}" placeholder="Ej.: 0985 123 456"></label>
     <label class="wide">Nombre del proyecto<input type="text" data-pf="nombre" value="${esc(p.nombre||'')}"></label>
     <label>Tipo<select data-pf="tipo">${TIPOS.map(t=>`<option ${t===p.tipo?'selected':''}>${t}</option>`).join('')}</select></label>
     <label>Fecha del pedido<input type="date" data-pf="fecha" value="${esc(p.fecha||'')}"></label></div></section>
   ${vPidio(p)}
   <div class="pry-del">${P.borrar?`<span>¿Eliminar este proyecto y sus cobros? No se puede deshacer.</span><button type="button" class="btn sm" style="background:var(--bad);color:#fff" data-pa="borrarsi">Sí, eliminar</button><button type="button" class="btn sm ghost" data-pa="borrarno">Cancelar</button>`:`<button type="button" class="btn sm ghost" data-pa="borrar">Eliminar proyecto</button>`}</div>`}
function vPres(p,c,m){const E=window.EMPRESAS?window.EMPRESAS():[];const G=colegas(p);const gente=[{id:'yo',nombre:'Yo'},...G];
  const items=(p.items||[]).filter((it,i)=>P.verItems||(p.items.length<=14)||i<10);
  return `<section class="pry-sec"><div class="pry-sh"><h3>Quiénes trabajan</h3><span class="sub">Agregá a tus colegas y después marcá qué ítems hace cada uno</span></div>
     <div class="pry-team">${gente.map(x=>`<span class="pry-pc"><span class="pry-dot" style="background:${colorDe(p,x.id)}">${x.id==='yo'?'Yo':esc(ini(x.nombre))}</span>${x.id==='yo'?'Yo':esc(x.nombre||'Colega sin nombre')}</span>`).join('')}
       <span class="pry-addc"><input type="text" id="pry-ncol" placeholder="Nombre del colega (ej.: Arq. Laura Giménez)" aria-label="Nombre del colega"><button type="button" class="btn sm" data-pa="colnuevo">+ Agregar colega</button></span></div></section>
   <section class="pry-sec"><div class="pry-sh"><h3>Presupuesto que le pasaste</h3><div class="pry-sha"><label class="pry-mini">Moneda<select data-pf="moneda" data-re="1"><option ${m==='Gs'?'selected':''}>Gs</option><option ${m==='USD'?'selected':''} value="USD">US$</option></select></label>
       <label class="btn sm primary pry-up">Subir PDF o Excel<input type="file" id="pry-arch" accept=".pdf,.xlsx,.xls,.xlsm,.csv,application/pdf" hidden></label>
       <button type="button" class="btn sm" data-pa="pdfpres" ${c.total?'':'disabled'}>PDF presupuesto</button></div></div>
     ${vArchivos(p)}${vImp(p)}
     <div class="pry-fb ${G.length?'con':''}"><div class="pry-items">${G.length?vAyudaRep(p,gente):''}
       ${items.map((it,i)=>vItem(p,it,i,m,gente)).join('')}
       ${(p.items||[]).length>14?`<button type="button" class="btn sm ghost" data-pa="veritems">${P.verItems?'Mostrar menos':'Ver los '+p.items.length+' ítems'}</button>`:''}
       <button type="button" class="btn sm ghost" data-pa="item">+ Agregar ítem</button>
       <div class="pry-tot"><span>Total del presupuesto</span><b id="pry-total">${plata(c.total,m)}</b></div></div>
       ${G.length?`<aside class="pry-side" aria-label="Cuánto le toca a cada uno"><h4>A cada uno le toca</h4>${gente.map(x=>{const v=c.parts[x.id]||0;return `<div class="pry-tr"><span class="pry-dot" style="background:${colorDe(p,x.id)}">${x.id==='yo'?'Yo':esc(ini(x.nombre))}</span><span>${x.id==='yo'?'Yo':esc(x.nombre||'Colega')}<br><span class="sub">${c.total?Math.round(v/c.total*100):0}% del total</span></span><b class="num">${plata(v,m)}</b></div>`}).join('')}
         <div class="pry-repb" aria-hidden="true">${gente.map(x=>(c.parts[x.id]||0)>0?`<i style="flex:${c.parts[x.id]};background:${colorDe(p,x.id)}"></i>`:'').join('')}</div>
         <p class="sub" style="margin:0;font-size:12.5px">Cuando el cliente paga, cada uno cobra en la misma proporción.</p></aside>`:''}</div>
     <div class="form" style="padding:0">
       <label>Fecha en que lo enviaste<input type="date" data-pf="envio" value="${esc(p.envio||'')}"></label>
       <label>Membrete del PDF<select data-pf="empresa_id">${E.map(x=>`<option value="${esc(x.id)}" ${x.id===(p.empresa_id||E[0]&&E[0].id)?'selected':''}>${esc(x.nombre)}</option>`).join('')}</select></label>
       <label class="wide">Forma de pago acordada<input type="text" data-pf="forma_pago" value="${esc(p.forma_pago||'')}" placeholder="Ej.: 40% al aprobar, 30% al entregar planos, 30% final"></label>
       <label class="wide">Enlace al presupuesto enviado (Drive, WhatsApp, correo)<span class="pry-ln"><input type="text" data-pf="enlace" value="${esc(p.enlace||'')}" placeholder="https://…">${/^https?:\/\//.test(p.enlace||'')?`<a class="btn sm" href="${esc(p.enlace)}" target="_blank" rel="noopener">Abrir</a>`:''}</span></label></div></section>`}
function vResumen(p,c,m){const G=colegas(p);const ids=new Set(G.map(g=>g.id));const gente=[{id:'yo',nombre:'Vos'},...G];
  const nm=id=>id==='yo'?'Vos':corta((G.find(g=>g.id===id)||{}).nombre);
  const its=(p.items||[]).map((it,i)=>({it,i,cob:c.ci[i]||0})).filter(x=>num(x.it.monto)||x.it.concepto);
  let h='';
  if(!its.length)h+=`<section class="pry-sec"><h3>Etapas del trabajo</h3><p class="sub" style="margin:0">Todavía no cargaste el presupuesto. Poné cada etapa (anteproyecto, proyecto ejecutivo, dirección de obra…) con su monto y quién la hace.</p><button type="button" class="btn sm primary" data-pa="paso" data-p="presupuesto" style="align-self:flex-start">Cargar etapas</button></section>`;
  else{const vis=P.verEt||its.length<=8?its:its.slice(0,6);
    h+=`<section class="pry-sec"><div class="pry-sh"><h3>Etapas del trabajo</h3><span class="sub">Total ${plata(c.total,m)}</span></div><div class="pmx-ets">${vis.map(({it,i,cob})=>{const mo=num(it.monto);const ok=mo>0&&cob>=mo-0.5;const r=repDe(it,ids);
      return `<div class="pmx-et"><span class="pmx-ic ${ok?'ok':cob>0.5?'pa':''}" aria-hidden="true">${ok?'<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5 9-10"/></svg>':''}</span>
        <div class="pmx-en"><b>${esc(it.concepto||'Sin nombre')}</b><span class="pmx-who">${Object.keys(r).map(k=>`<span><i style="background:${colorDe(p,k)}"></i>${esc(nm(k))}${Object.keys(r).length>1?' '+Math.round(r[k]*100)+'%':''}</span>`).join('')}<button type="button" class="pmx-ent" data-pa="etok" data-i="${i}" aria-pressed="${!!it.entregado}">${it.entregado?'✓ Entregado '+fch(it.entregado).slice(0,5):'Marcar entregado'}</button></span></div>
        <div class="pmx-em"><b class="num">${corto(mo,m)}</b><span class="${ok?'o':cob>0.5?'w':'sub'}">${ok?'Cobrado':cob>0.5?'Cobrado '+corto(cob,m):'Sin cobrar'}</span></div></div>`}).join('')}</div>
      ${its.length>vis.length||P.verEt&&its.length>8?`<button type="button" class="btn sm ghost" data-pa="veret">${P.verEt?'Ver menos':'Ver las '+its.length+' etapas'}</button>`:''}</section>`}
  if(c.debo>0.5)h+=`<div class="pmx-al"><span>De lo que cobraste, ${c.cg.filter(x=>x.debo>0.5).map(x=>`<b>${corto(x.debo,m)} son de ${esc(corta(x.g.nombre))}</b>`).join(' y ')}.</span><button type="button" class="btn sm" data-pa="paso" data-p="cuentas">Registrar que se los pasé</button></div>`;
  if(G.length&&c.total){const filas=[{id:'yo',n:'Vos',toca:c.miParte,cob:c.miCobrado,falta:c.miFalta}].concat(c.cg.map(x=>({id:x.g.id,n:corta(x.g.nombre),toca:x.parte,cob:x.cobrado,falta:x.falta})));
    h+=`<section class="pry-sec"><h3>Cuánto le toca a cada uno</h3><div class="pry-seg2">${filas.filter(f=>f.toca>0).map(f=>`<i style="width:${f.toca/c.total*100}%;background:${colorDe(p,f.id)}"></i>`).join('')}</div>
      <table class="pry-rt2"><thead><tr><th>Quién</th><th>Le toca</th><th>Cobrado</th><th>Falta</th></tr></thead><tbody>${filas.map(f=>`<tr><td><span class="pry-dt" style="background:${colorDe(p,f.id)}"></span>${esc(f.n)}</td><td class="num">${corto(f.toca,m)}</td><td class="num">${corto(f.cob,m)}</td><td class="num">${corto(f.falta,m)}</td></tr>`).join('')}</tbody></table></section>`}
  if(p.forma_pago)h+=`<p class="sub" style="margin:0">Forma de pago acordada: ${esc(p.forma_pago)}</p>`;
  const D=(p.docs||[]).slice().sort((a,b)=>(b.fecha||'')>(a.fecha||'')?1:-1).slice(0,3);
  h+=`<section class="pry-sec"><div class="pry-sh"><h3>Archivos</h3><button type="button" class="btn sm ghost" data-pa="paso" data-p="archivos">${(p.docs||[]).length?'Ver todos ('+p.docs.length+')':'Subir archivos'}</button></div>${D.length?`<div class="pmx-dl">${D.map(vDoc).join('')}</div>`:'<p class="sub" style="margin:0">Todavía no hay archivos: documentos del cliente, planos entregados, contratos…</p>'}</section>`;
  return h}
const CATS=[['cliente','Lo que entregó el cliente'],['entregado','Lo que entregamos'],['interno','Del equipo · interno']];
const extDe=n=>{const e=(String(n||'').match(/\.([a-z0-9]{1,5})$/i)||[])[1]||'';return e.toUpperCase()};
const tipoDoc=d=>{const e=extDe(d.nombre);return /^(JPE?G|PNG|WEBP|HEIC|GIF)$/.test(e)?['img','FOTO']:e==='PDF'?['pdf','PDF']:/^(XLSX?|XLSM|CSV)$/.test(e)?['xls','XLS']:/^(DOCX?|ODT|RTF|TXT)$/.test(e)?['doc','DOC']:/^(DWG|DXF|SKP|RVT|IFC)$/.test(e)?['cad',e]:['otro',e||'ARCH']};
function vDoc(d){const[k,l]=tipoDoc(d);return `<div class="pmx-doc"><span class="pmx-di ${k}">${esc(l)}</span><button type="button" class="pmx-dn" data-pa="docver" data-id="${esc(d.id)}"><b>${esc(d.nombre)}</b><span class="sub">${fch(d.fecha).slice(0,5)}${d.tam?' · '+kb(d.tam):''}${d.autor?' · '+esc(d.autor):''}</span></button>
  ${P.docDel===d.id?`<button type="button" class="btn sm" style="background:var(--bad);color:#fff" data-pa="docdelsi" data-id="${esc(d.id)}">Borrar</button><button type="button" class="btn sm ghost" data-pa="docdelno">No</button>`:`<button type="button" class="btn sm ghost" data-pa="docbaja" data-id="${esc(d.id)}" aria-label="Descargar ${esc(d.nombre)}">Bajar</button><button type="button" class="pry-q" data-pa="docdel" data-id="${esc(d.id)}" aria-label="Borrar ${esc(d.nombre)}">✕</button>`}</div>`}
function vDocs(p){const D=p.docs||[];const cat=P.docCat||'cliente';
  return `<section class="pry-sec pmx-up"><div class="pmx-upr"><label class="pry-mini">Es…<select id="pry-dcat">${CATS.map(([k,t])=>`<option value="${k}" ${k===cat?'selected':''}>${t}</option>`).join('')}</select></label>
      <label class="btn primary pmx-ub">${P.subiendo?esc(P.subiendo):'Subir archivos o fotos'}<input type="file" id="pry-doc" multiple ${P.subiendo?'disabled':''}></label></div>
    <p class="sub" style="margin:0;font-size:12.5px">PDF, planos (DWG), Excel, Word, fotos… hasta 25 MB cada uno. Solo los ve la dirección.</p></section>
   ${CATS.map(([k,t])=>{const L=D.filter(d=>(d.cat||'cliente')===k).sort((a,b)=>(b.fecha||'')>(a.fecha||'')?1:-1);return `<section class="pry-sec"><div class="pry-sh"><h3>${t}</h3><span class="sub">${L.length||''}</span></div>${L.length?`<div class="pmx-dl">${L.map(vDoc).join('')}</div>`:'<p class="sub" style="margin:0">Nada todavía.</p>'}</section>`}).join('')}`}
async function subirDocs(p,files){const cat=P.docCat||'cliente';let ok=0;
  for(const f of files){if(f.size>25*1048576){toast(f.name+': pesa más de 25 MB');continue}
    P.subiendo=`Subiendo ${ok+1} de ${files.length}…`;mount();const id=nid();const limpio=String(f.name||'archivo').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^\w.\-]+/g,'_').slice(-80);
    const path=`${p.id}/${id}-${limpio}`;
    try{await window.PRYB.doc.subir(path,f);p.docs=p.docs||[];p.docs.push({id,cat,nombre:f.name,tipo:f.type||'',tam:f.size,path,fecha:new Date().toISOString().slice(0,10),autor:(window.USR&&window.USR.email&&window.USR.email())||''});ok++}
    catch(e){const m=String(e&&e.message||e);toast(/bucket|not found/i.test(m)?'Falta activar el archivo de proyectos en Supabase':/row-level|policy|403/i.test(m)?'Tu usuario no puede subir archivos acá':/payload|large|413|size/i.test(m)?f.name+' es demasiado pesado':'No se pudo subir '+f.name+': '+m)}}
  P.subiendo=null;if(ok){nota(p,`${ok} archivo${ok>1?'s':''} subido${ok>1?'s':''} (${CATS.find(c=>c[0]===cat)[1].toLowerCase()})`);await guardar(p,true);toast(ok===1?'Archivo subido':ok+' archivos subidos')}mount()}
function nomP(x){return x.id==='yo'?'Yo':corta(x.nombre)}
function quienHizo(p,it,gente){const ids=new Set(colegas(p).map(g=>g.id));const r=repDe(it,ids);const L=gente.filter(x=>r[x.id]>0);
  if(L.length===1)return L[0].id==='yo'?'Lo hiciste vos':`Lo hizo ${esc(nomP(L[0]))}`;
  const igual=L.every(x=>Math.abs(r[x.id]-1/L.length)<0.005);const nm=L.map(x=>esc(nomP(x)));const lista=nm.slice(0,-1).join(', ')+' y '+nm[nm.length-1];
  return igual?`Lo hicieron ${lista} · ${L.length===2?'mitad cada uno':'partes iguales'}`:'Lo hicieron '+L.map(x=>`${esc(nomP(x))} ${Math.round(r[x.id]*100)}%`).join(' · ')}
function vAyudaRep(p,gente){const ids=new Set(colegas(p).map(g=>g.id));const its=(p.items||[]).filter(it=>num(it.monto)||it.concepto);
  const firma=it=>JSON.stringify(Object.entries(repDe(it,ids)).map(([k,v])=>[k,Math.round(v*100)]).sort());
  const viejo=its.length>1&&its.every(it=>firma(it)===firma(its[0]))&&Object.keys(repDe(its[0],ids)).length>1;
  return `<div class="pry-ayr"><p class="sub" style="margin:0">En cada ítem tocá el nombre de quien lo hizo. Si lo hicieron entre varios, marcá a todos y se reparte en partes iguales. Tocá un nombre marcado para sacarlo. Con <b>%</b> ponés otro porcentaje.</p>
    ${viejo?`<p class="pry-warn" style="margin:0">Todos los ítems tienen el mismo reparto general que usabas antes (${esc(quienHizo(p,its[0],gente).replace(/^Lo hicieron /,''))}). Marcá quién hizo cada uno, o empezá de cero.</p>`:''}
    <div class="pry-ayb"><button type="button" class="btn sm ghost" data-pa="todoyo">Marcar todos los ítems como hechos por mí</button></div></div>`}
function vItem(p,it,i,m,gente){const ids=new Set(colegas(p).map(g=>g.id));const r=repDe(it,ids);const raw=it.rep||{};const suma=gente.reduce((s,x)=>s+num(raw[x.id]||0),0);
  return `<div class="pry-it2"><div class="pry-it"><input type="text" data-pi="${i}" data-f="concepto" value="${esc(it.concepto||'')}" placeholder="Concepto (ej.: Lámina de implantación, Anteproyecto, Dirección de obra)" aria-label="Concepto"><input type="text" data-pi="${i}" data-f="monto" inputmode="decimal" class="num" value="${it.monto?(m==='USD'?usd(num(it.monto)):gs(num(it.monto))):''}" placeholder="Monto" aria-label="Monto"><button type="button" class="pry-q" data-pa="quitarit" data-i="${i}" aria-label="Quitar ítem">✕</button></div>
    ${gente.length>1?`<div class="pry-chp" role="group" aria-label="Quién hizo este ítem"><span class="pry-lh">Lo hizo:</span>${gente.map(x=>{const on=r[x.id]>0;return `<button type="button" data-pa="rep" data-i="${i}" data-p="${esc(x.id)}" aria-pressed="${on}" style="--c:${colorDe(p,x.id)}"><span class="pry-dot" style="background:${colorDe(p,x.id)}">${x.id==='yo'?'Yo':esc(ini(x.nombre))}</span>${esc(nomP(x))}${on?'<span class="pry-ok2" aria-hidden="true">✓</span>':''}</button>`}).join('')}<button type="button" class="pry-pbtn" data-pa="reppct" data-i="${i}" aria-pressed="${P.pctOpen===i}" title="Poner porcentajes distintos">%</button></div>
      ${P.pctOpen===i?`<div class="pry-chp">${gente.map(x=>`<label class="pry-pin">${esc(nomP(x))}<input type="number" min="0" max="100" id="rp-${i}-${esc(x.id)}" data-rp="${i}" data-p="${esc(x.id)}" value="${Math.round(num(raw[x.id]||0)*100)/100||''}">%</label>`).join('')}${Math.round(suma)!==100?`<span class="pry-wtxt">Suman ${Math.round(suma)}%: se reparte en esa proporción</span>`:''}</div>`:''}
      <div class="pry-qh"><div class="pry-split" aria-hidden="true">${gente.map(x=>r[x.id]?`<i style="flex:${r[x.id]};background:${colorDe(p,x.id)}"></i>`:'').join('')}</div><span>${quienHizo(p,it,gente)}${num(it.monto)?'':' · falta el monto'}</span></div>`:''}</div>`}
function vCobros(p,c,m){return `<section class="pry-sec"><div class="pry-sh"><h3>Cobros del cliente</h3><button type="button" class="btn sm" data-pa="pdfcta" ${c.total||c.cobrado?'':'disabled'}>PDF estado de cuenta</button></div>
     <div class="pry-res"><div><span class="sub">Presupuesto</span><b>${plata(c.total,m)}</b></div><div><span class="sub">Ya cobrado</span><b class="ok">${plata(c.cobrado,m)}</b></div><div><span class="sub">Falta cobrar</span><b class="${c.falta?'warn':''}">${plata(c.falta,m)}</b></div></div>
     ${c.total?`<div class="pry-bar big"><i style="width:${c.pct}%"></i></div><div class="pry-bl"><span>${c.pct}% cobrado</span><span>${(p.pagos||[]).length} pago${(p.pagos||[]).length===1?'':'s'}</span></div>`:''}
     ${c.col&&c.cobrado?`<p class="sub" style="margin:0">De lo cobrado: vos ${plata(c.miCobrado,m)}${c.cg.map(x=>` · ${esc(corta(x.g.nombre))} ${plata(x.cobrado,m)}`).join('')}.</p>`:''}
     ${(p.pagos||[]).length?`<div class="tw"><table class="pry-pg"><thead><tr><th>Fecha</th><th>Concepto</th><th>Medio</th><th class="num">Monto</th><th class="num">Saldo</th><th></th></tr></thead><tbody>
       ${(()=>{let s=c.total;return (p.pagos||[]).slice().sort((a,b)=>a.fecha>b.fecha?1:-1).map(x=>{s-=num(x.monto);return `<tr><td>${fch(x.fecha)}</td><td>${esc(x.concepto||'')}${x.etapa&&(p.items||[]).find(i=>i.id===x.etapa)?`<br><span class="sub">${esc((p.items.find(i=>i.id===x.etapa).concepto||'etapa'))}</span>`:''}</td><td class="sub">${esc(x.medio||'')}</td><td class="num">${plata(num(x.monto),m)}</td><td class="num sub">${plata(Math.max(0,s),m)}</td><td><button type="button" class="pry-q" data-pa="quitarpago" data-id="${esc(x.id)}" aria-label="Quitar pago">✕</button></td></tr>`}).join('')})()}</tbody></table></div>`:'<p class="sub" style="margin:0">Todavía no registraste cobros.</p>'}
     <div class="pry-np"><input type="date" id="pry-pf" value="${hoyP()}" aria-label="Fecha del cobro"><input type="text" id="pry-pc" placeholder="Concepto (ej.: Anticipo 40%)" aria-label="Concepto">${(p.items||[]).filter(i=>num(i.monto)).length>1?`<select id="pry-pe" aria-label="Corresponde a"><option value="">Todo el trabajo (se reparte)</option>${(p.items||[]).filter(i=>num(i.monto)).map(i=>`<option value="${esc(i.id)}">${esc((i.concepto||'Etapa').slice(0,40))}</option>`).join('')}</select>`:''}<select id="pry-pm" aria-label="Medio"><option>Transferencia</option><option>Efectivo</option><option>Cheque</option><option>Otro</option></select><input type="text" id="pry-pv" inputmode="decimal" class="num" placeholder="Monto" aria-label="Monto"><button type="button" class="btn primary sm" data-pa="pago">Registrar cobro</button></div></section>`}
function vCuentas(p,c,m){const G=colegas(p);
  if(!G.length)return `<section class="pry-sec"><h3>Este proyecto es solo tuyo</h3><p class="sub" style="margin:0">Si trabajás con colegas, agregalos acá o en "Presupuesto y reparto" y marcá qué ítems hace cada uno.</p>
    <span class="pry-addc"><input type="text" id="pry-ncol" placeholder="Nombre del colega" aria-label="Nombre del colega"><button type="button" class="btn sm" data-pa="colnuevo">+ Agregar colega</button></span></section>`;
  return `<div class="pry-acc">${c.cg.map((x,k)=>{const g=x.g;const nm=g.nombre||'Colega '+(k+1);
    return `<section class="pry-sec pry-accc" style="--cg:${colorDe(p,g.id)}"><div class="pry-who"><span class="pry-dot" style="background:${colorDe(p,g.id)}">${esc(ini(nm))}</span><input type="text" class="pry-nm" data-pg="${k}" data-f="nombre" value="${esc(g.nombre||'')}" placeholder="Nombre del colega" aria-label="Nombre del colega"><span class="sub">${x.pct}% del presupuesto</span></div>
      <div><span class="sub">${deboTxt(x.debo,x.demas)}</span><div class="pry-bignum ${x.debo>0.5?'w':'o'}">${plata(x.debo||x.demas,m)}</div></div>
      ${flujo(x.parte,x.cobrado,x.transferido,m)}
      <p class="sub" style="margin:0">Todavía falta que el cliente pague ${corto(x.falta,m)} de su parte.${x.parte?'':' No tiene ítems asignados: marcalo en "Presupuesto y reparto".'}</p>
      <div class="pry-pay">${x.debo>0.5?`<button type="button" class="btn primary" data-pa="pagarya" data-k="${k}">Registrar que le pasé ${corto(x.debo,m)}</button>`:''}<button type="button" class="btn sm ghost" data-pa="otromonto" data-k="${k}" aria-expanded="${P.otro===k}">Otro monto</button></div>
      ${P.otro===k?`<div class="pry-np pry-nt3"><input type="date" id="pry-tf-${k}" value="${hoyP()}" aria-label="Fecha"><input type="text" id="pry-tn-${k}" placeholder="Detalle (ej.: su parte del anticipo)" aria-label="Detalle"><input type="text" id="pry-tv-${k}" inputmode="decimal" class="num" placeholder="Monto" aria-label="Monto"><button type="button" class="btn sm primary" data-pa="transf" data-k="${k}">Registrar</button></div>`:''}
      ${(g.transf||[]).length?`<ul class="pry-log">${(g.transf||[]).slice().sort((a,b)=>a.fecha>b.fecha?1:-1).map(t=>`<li><span>${fch(t.fecha)}${t.nota?' · '+esc(t.nota):''}</span><b class="num">${plata(num(t.monto),m)}</b><button type="button" class="pry-q" data-pa="quitartr" data-k="${k}" data-id="${esc(t.id)}" aria-label="Quitar">✕</button></li>`).join('')}</ul>`:''}
      <div class="pry-cgq">${P.quitarCol===k?`<span>¿Quitar a ${esc(nm)}? Sus ítems pasan a ser tuyos${(g.transf||[]).length?' y se borran sus pagos':''}.</span><button type="button" class="btn sm" style="background:var(--bad);color:#fff" data-pa="colquitarsi" data-k="${k}">Sí, quitar</button><button type="button" class="btn sm ghost" data-pa="colquitarno">Cancelar</button>`:`<button type="button" class="btn sm ghost" data-pa="colquitar" data-k="${k}">Quitar del proyecto</button>`}</div></section>`}).join('')}</div>`}
function vHist(p){return `<section class="pry-sec"><h3>Notas e historial</h3>
     <div class="pry-nn"><input type="text" id="pry-nt" placeholder="Agregar una nota (ej.: pidió cambiar la fachada, reunión el jueves)"><button type="button" class="btn sm" data-pa="nota">Agregar</button></div>
     <ul class="pry-hist">${(p.notas||[]).slice().reverse().map(n=>`<li><span class="sub">${fch(n.fecha)}</span> ${esc(n.t)}</li>`).join('')||'<li class="sub">Sin notas todavía.</li>'}</ul></section>`}

/* ---------- archivo del presupuesto: guardar, ver y leer ---------- */
const kb=n=>n>1048576?(n/1048576).toFixed(1).replace('.',',')+' MB':Math.max(1,Math.round(n/1024))+' KB';
function vArchivos(p){const A=p.archivos||[];if(!A.length)return '';
  return `<div class="pry-archs">${A.map(a=>`<div class="pry-arch"><span class="pry-ai">${/pdf/i.test(a.tipo||a.nombre)?'PDF':'XLS'}</span><div><b>${esc(a.nombre)}</b><span class="sub">${kb(a.tam||0)} · subido ${fch(a.fecha)}</span></div>
    <button type="button" class="btn sm ghost" data-pa="archver" data-id="${esc(a.id)}">${/pdf/i.test(a.tipo||a.nombre)?'Ver':'Descargar'}</button><button type="button" class="btn sm ghost" data-pa="archleer" data-id="${esc(a.id)}">Leer de nuevo</button><button type="button" class="pry-q" data-pa="archquitar" data-id="${esc(a.id)}" aria-label="Quitar archivo">✕</button></div>`).join('')}</div>`}
function listaImp(){const I=P.imp;if(!I||!I.R)return[];return I.modo==='rubro'?I.R.rubros:I.R.items}
function vImp(p){const I=P.imp;if(!I)return '';
  if(I.leyendo)return `<div class="pry-imp"><b>Leyendo “${esc(I.nombre)}”…</b><span class="sub">Buscando ítems, montos y el total</span></div>`;
  const R=I.R;const m=R.moneda;const L=listaImp();const sel=I.sel;const tot=L.reduce((s,x,i)=>s+(sel[i]?x.monto:0),0);
  const ok=R.total&&Math.abs(R.suma-R.total)<=Math.max(1,R.total*0.005);const hayRub=R.rubros.length>1&&R.items.length>R.rubros.length;
  const n=(p.items||[]).filter(x=>x.concepto||num(x.monto)).length;
  return `<div class="pry-imp"><div class="pry-imph"><div><b>Leí “${esc(I.nombre)}”</b><span class="sub">${esc(R.origen||'')} · ${R.items.length} ítem${R.items.length===1?'':'s'}${hayRub?` en ${R.rubros.length} rubros`:''}</span></div><button type="button" class="rs-x" data-pa="impno" aria-label="Descartar">✕</button></div>
    ${R.items.length?`<div class="pry-ich">${ok?`<span class="pry-ok">✓ La suma coincide con el total del archivo: ${plata(R.total,m)}</span>`:R.total?'':`<span class="sub">El archivo no tiene una fila de TOTAL para comparar · suma ${plata(R.suma,m)}</span>`}
      ${R.avisos.map(a=>`<span class="pry-warn">${esc(a)}</span>`).join('')}
      <span class="pry-tag">Moneda: ${m==='USD'?'US$':'Gs'}</span>${R.meta.cliente?`<span class="pry-tag">Cliente: ${esc(R.meta.cliente)}</span>`:''}${R.meta.fecha?`<span class="pry-tag">Fecha: ${fch(R.meta.fecha)}</span>`:''}${R.meta.forma?`<span class="pry-tag">Forma de pago: ${esc(R.meta.forma)}</span>`:''}</div>
    ${hayRub?`<div class="pry-seg" role="group" aria-label="Cómo cargar"><button type="button" data-pa="impmodo" data-m="rubro" aria-pressed="${I.modo==='rubro'}">Un ítem por rubro (${R.rubros.length})</button><button type="button" data-pa="impmodo" data-m="detalle" aria-pressed="${I.modo==='detalle'}">Todo el detalle (${R.items.length})</button></div>`:''}
    <div class="pry-il">${L.map((x,i)=>`<label class="pry-ir ${sel[i]?'':'off'}"><input type="checkbox" data-pa="impsel" data-i="${i}" ${sel[i]?'checked':''}><span>${esc(x.concepto)}</span><b>${plata(x.monto,m)}</b></label>`).join('')}</div>
    <div class="pry-if"><span>Seleccionado: <b>${plata(tot,m)}</b></span><div class="bar"><button type="button" class="btn primary sm" data-pa="impsi" data-m="reemplazar">${n?(n===1?'Reemplazar el ítem actual':`Reemplazar los ${n} ítems actuales`):'Cargar estos ítems'}</button>${n?`<button type="button" class="btn sm" data-pa="impsi" data-m="sumar">Sumar a los actuales</button>`:''}<button type="button" class="btn sm ghost" data-pa="impno">Descartar</button></div></div>`
    :`<p class="sub" style="margin:0">${esc(R.avisos[0]||'No encontré ítems con montos.')} El archivo quedó guardado en el proyecto.</p><div class="bar"><button type="button" class="btn sm ghost" data-pa="impno">Cerrar</button></div>`}</div>`}
async function leerArchivo(p,file,guardarlo){if(!window.LEERPRES)return toast('No se pudo cargar el lector');
  if(file.size>8*1048576)return toast('El archivo pesa más de 8 MB. Probá exportarlo de nuevo o comprimirlo.');
  P.imp={leyendo:true,nombre:file.name};mount();
  if(guardarlo){try{const data=await new Promise((ok,no)=>{const fr=new FileReader();fr.onload=()=>ok(fr.result);fr.onerror=no;fr.readAsDataURL(file)});
      const a={id:nid(),nombre:file.name,tipo:file.type||(/\.pdf$/i.test(file.name)?'application/pdf':'application/vnd.ms-excel'),tam:file.size,fecha:hoyP()};
      await window.PRYB.arch.save({...a,proyecto_id:p.id,data});p.archivos=p.archivos||[];p.archivos.push(a);nota(p,'Archivo del presupuesto subido: '+file.name);await guardar(p,true)}
    catch(e){toast(/proyecto_archivos/i.test(e&&e.message||'')?'Para guardar el archivo falta pegar el SQL 23 en Supabase':'No se pudo guardar el archivo, pero igual lo leo')}}
  try{const R=await window.LEERPRES.leer(file);const modo=R.rubros.length>1&&R.items.length>14?'rubro':'detalle';P.imp={nombre:file.name,R,modo,sel:(modo==='rubro'?R.rubros:R.items).map(()=>true)}}
  catch(e){P.imp={nombre:file.name,R:{items:[],rubros:[],avisos:['No pude leer el archivo ('+(e&&e.message||'formato no reconocido')+').'],meta:{},moneda:'Gs',suma:0}}}
  mount();const el=document.querySelector('.pry-imp');if(el)el.scrollIntoView({block:'nearest',behavior:'smooth'})}
function aplicarImp(p,modo){const I=P.imp;const L=listaImp().filter((x,i)=>I.sel[i]);if(!L.length)return toast('No hay ítems seleccionados');
  const nuevos=L.map(x=>({id:nid(),concepto:x.concepto,monto:Math.round(x.monto*100)/100,rep:{yo:100}}));
  p.items=modo==='sumar'?[...(p.items||[]).filter(x=>x.concepto||num(x.monto)),...nuevos]:nuevos;
  p.moneda=I.R.moneda||p.moneda;const M=I.R.meta||{};if(!p.envio&&M.fecha)p.envio=M.fecha;if(!p.forma_pago&&M.forma)p.forma_pago=M.forma;
  nota(p,`Presupuesto cargado desde “${I.nombre}”: ${nuevos.length} ítem${nuevos.length===1?'':'s'} · ${plata(nuevos.reduce((s,x)=>s+x.monto,0),p.moneda)}`);P.imp=null;P.verItems=false}
function dataAFile(a,data){const [h,b]=data.split(',');const bin=atob(b);const u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);return new File([u],a.nombre,{type:(h.match(/data:([^;]+)/)||[])[1]||a.tipo||''})}

/* ---------- PDFs ---------- */
function conMembrete(p,f){const E=window.EMPRESAS?window.EMPRESAS():[];const e=E.find(x=>x.id===p.empresa_id)||E[0];
  const prev=window.MEMB_OVR;window.MEMB_OVR=e&&window.MEMB?window.MEMB({empresa:e}):null;try{f(window.MEMB_OVR||(window.MEMB?window.MEMB(null):{nombre:''}))}finally{window.MEMB_OVR=prev}}
function pdfPres(p){if(!window.PDFK||!PDFK.ok())return;const c=cuentas(p);const m=p.moneda||'Gs';
  conMembrete(p,mb=>{const doc=PDFK.nuevo();let y=PDFK.titulo(doc,'PRESUPUESTO DE HONORARIOS PROFESIONALES',[['Proyecto:',p.nombre],['Cliente:',p.cliente],['Tipo de trabajo:',p.tipo],['Fecha:',fch(p.envio||hoyP())]]);
    if(p.pedido){doc.setFont('times','normal');doc.setFontSize(10);const t=doc.splitTextToSize('Alcance: '+p.pedido,182);doc.text(t,14,y);y+=t.length*4.6+3}
    y=PDFK.tabla(doc,{startY:y,head:[['N°','Concepto','Monto']],body:(p.items||[]).map((it,i)=>[i+1,it.concepto||'',plata(num(it.monto),m)]),foot:[['','TOTAL',plata(c.total,m)]],
      columnStyles:{0:{cellWidth:12,halign:'center'},2:{cellWidth:48,halign:'right'}}});
    if(p.forma_pago){doc.setFont('times','bold');doc.setFontSize(10);doc.text('Forma de pago:',14,y+8);doc.setFont('times','normal');const t=doc.splitTextToSize(p.forma_pago,150);doc.text(t,14+doc.getTextWidth('Forma de pago: '),y+8);y+=8+t.length*4.6}
    PDFK.firmas(doc,y+4,['Profesional\n'+(mb.prof||'')+'\n'+mb.nombre,'Conformidad del cliente\n'+(p.cliente||'')]);
    PDFK.cerrar(doc,'Presupuesto '+(p.nombre||'proyecto'))})}
function pdfCta(p){if(!window.PDFK||!PDFK.ok())return;const c=cuentas(p);const m=p.moneda||'Gs';
  conMembrete(p,mb=>{const doc=PDFK.nuevo();let y=PDFK.titulo(doc,'ESTADO DE CUENTA · CONTROL DE DESEMBOLSOS',[['Proyecto:',p.nombre],['Cliente:',p.cliente],['Presupuesto aprobado:',plata(c.total,m)],['Fecha:',fch(hoyP())]]);
    let s=c.total;const body=(p.pagos||[]).slice().sort((a,b)=>a.fecha>b.fecha?1:-1).map((x,i)=>{s-=num(x.monto);return[i+1,fch(x.fecha),x.concepto||'',x.medio||'',plata(num(x.monto),m),plata(Math.max(0,s),m)]});
    y=PDFK.tabla(doc,{startY:y,head:[['N°','Fecha','Concepto','Medio','Monto','Saldo']],body:body.length?body:[['','','Sin cobros registrados','','','']],foot:[['','','TOTAL COBRADO','',plata(c.cobrado,m),plata(c.falta,m)]],
      columnStyles:{0:{cellWidth:10,halign:'center'},1:{cellWidth:22},4:{halign:'right',cellWidth:34},5:{halign:'right',cellWidth:34}}});
    doc.setFont('times','bold');doc.setFontSize(10.5);doc.text(`Cobrado: ${plata(c.cobrado,m)} (${c.pct}%)   ·   Saldo pendiente: ${plata(c.falta,m)}`,14,y+8);
    PDFK.firmas(doc,y+10,['Profesional\n'+(mb.prof||'')+'\n'+mb.nombre,'Cliente\n'+(p.cliente||'')]);
    PDFK.cerrar(doc,'Estado de cuenta '+(p.nombre||'proyecto'))})}

/* ---------- montaje y eventos ---------- */
function mount(){const root=document.getElementById('pry-root');if(!root)return;const wc=document.getElementById('pry-wc');const sc=wc?wc.scrollTop:0;
  const f=document.activeElement&&document.activeElement.id;root.innerHTML=html();const w2=document.getElementById('pry-wc');if(w2)w2.scrollTop=sc;
  if(f==='pry-q'){const q=document.getElementById('pry-q');if(q){q.focus();q.setSelectionRange(q.value.length,q.value.length)}}
  document.body.classList.toggle('rs-modal',!!(P.edit||P.nuevo))}
const dentro=e=>{const r=document.getElementById('pry-root');return r&&r.contains(e.target)};
function nota(p,t){p.notas=p.notas||[];p.notas.push({id:nid(),fecha:hoyP(),t})}
document.addEventListener('click',async e=>{if(!dentro(e))return;const t=e.target.closest('[data-pa]');if(!t)return;const a=t.dataset.pa;const p=P.edit;
  if(a==='vista'){P.vista=t.dataset.v;LS('pry_vista',P.vista);if(P.vista!=='clientes')P.filtro='todos';return mount()}
  if(a==='filtro'){P.filtro=t.dataset.f;if(P.filtro!=='todos')P.vista='clientes';return mount()}
  if(a==='colab'){P.colab=!P.colab;return mount()}
  if(a==='nuevo'){P.nuevo={};return mount()}
  if(a==='abrir'){const x=(P.lista||[]).find(y=>y.id===t.dataset.id);if(x){P.edit=normColab(JSON.parse(JSON.stringify(x)));P.pidEd=false;P.paso=t.dataset.paso||'resumen';P.verEt=false;P.docDel=null;P.pctOpen=-1;P.otro=null;P.quitarCol=null;P.estadoG='';P.borrar=false;P.imp=null;P.verItems=false}return mount()}
  if(a==='cerrar'){if(t.classList.contains('rs-ov')&&e.target!==t)return;if(P.edit&&P.t){clearTimeout(P.t);P.t=null;await guardar(P.edit,true)}P.edit=null;P.nuevo=null;return mount()}
  if(!p)return;
  if(a==='estado'){const ne=t.dataset.e;if(ne===p.estado)return;nota(p,`Estado: ${ES(p.estado)[1]} → ${ES(ne)[1]}`);p.estado=ne;if(ne==='aprobado'&&!p.aprobado)p.aprobado=hoyP();
    await guardar(p,true);toast('Estado: '+ES(ne)[1]);return mount()}
  if(a==='paso'){P.paso=t.dataset.p;P.pctOpen=-1;P.otro=null;P.quitarCol=null;mount();const w=document.getElementById('pry-wc');if(w)w.scrollTop=0;return}
  if(a==='item'){p.items=p.items||[];p.items.push({id:nid(),concepto:'',monto:0,rep:{yo:100}});mount();const L=document.querySelectorAll('[data-f="concepto"]');if(L.length)L[L.length-1].focus();return}
  if(a==='quitarit'){p.items.splice(+t.dataset.i,1);autoguardar();return mount()}
  if(a==='pago'){const v=num(document.getElementById('pry-pv').value);if(!v)return toast('Escribí el monto cobrado');
    const x={id:nid(),fecha:document.getElementById('pry-pf').value||hoyP(),concepto:document.getElementById('pry-pc').value.trim()||'Pago',medio:document.getElementById('pry-pm').value,monto:v};const pe=document.getElementById('pry-pe');if(pe&&pe.value)x.etapa=pe.value;
    p.pagos=p.pagos||[];p.pagos.push(x);nota(p,`Cobro registrado: ${plata(v,p.moneda)}${x.concepto?' · '+x.concepto:''}`);await guardar(p,true);toast('Cobro registrado');return mount()}
  if(a==='colnuevo'){const inp=document.getElementById('pry-ncol');const v=(inp&&inp.value||'').trim();if(!v){if(inp)inp.focus();return toast('Escribí el nombre del colega')}
    p.colab.colegas.push({id:nid(),nombre:v,transf:[]});p.colab.si=true;nota(p,'Colega agregado: '+v);await guardar(p,true);toast(v+' agregado · marcá qué ítems hace');return mount()}
  if(a==='rep'){const it=p.items[+t.dataset.i];if(!it)return;const ids=new Set(colegas(p).map(g=>g.id));let on=Object.keys(repDe(it,ids));const k=t.dataset.p;
    on=on.includes(k)?on.filter(x=>x!==k):[...on,k];if(!on.length)on=[k];it.rep={};on.forEach(x=>it.rep[x]=Math.round(10000/on.length)/100);autoguardar();return mount()}
  if(a==='todoyo'){p.items.forEach(it=>it.rep={yo:100});nota(p,'Reparto reiniciado: todos los ítems a mi nombre');autoguardar();toast('Listo: ahora marcá qué ítems hicieron tus colegas');return mount()}
  if(a==='reppct'){P.pctOpen=P.pctOpen===+t.dataset.i?-1:+t.dataset.i;return mount()}
  if(a==='pagarya'){const k=+t.dataset.k;const x=cuentas(p).cg[k];if(!x||x.debo<=0)return;x.g.transf=x.g.transf||[];const v=p.moneda==='USD'?Math.round(x.debo*100)/100:Math.round(x.debo);
    x.g.transf.push({id:nid(),fecha:hoyP(),nota:'Su parte de lo cobrado',monto:v});nota(p,`Le pasaste a ${x.g.nombre||'colega'} ${plata(v,p.moneda)}`);await guardar(p,true);toast('Pago a '+(x.g.nombre||'colega')+' registrado');return mount()}
  if(a==='otromonto'){P.otro=P.otro===+t.dataset.k?null:+t.dataset.k;mount();const el=document.getElementById('pry-tv-'+t.dataset.k);if(el)el.focus();return}
  if(a==='transf'){const k=+t.dataset.k;const g=colegas(p)[k];if(!g)return;const v=num(document.getElementById('pry-tv-'+k).value);if(!v)return toast('Escribí el monto que le pasaste');g.transf=g.transf||[];
    const x={id:nid(),fecha:document.getElementById('pry-tf-'+k).value||hoyP(),nota:document.getElementById('pry-tn-'+k).value.trim(),monto:v};g.transf.push(x);P.otro=null;
    nota(p,`Le pasaste a ${g.nombre||'colega'} ${plata(v,p.moneda)}${x.nota?' · '+x.nota:''}`);await guardar(p,true);toast('Pago registrado');return mount()}
  if(a==='quitartr'){const g=colegas(p)[+t.dataset.k];if(g)g.transf=(g.transf||[]).filter(x=>x.id!==t.dataset.id);await guardar(p,true);return mount()}
  if(a==='colquitar'){P.quitarCol=+t.dataset.k;return mount()}
  if(a==='colquitarno'){P.quitarCol=null;return mount()}
  if(a==='colquitarsi'){const g=p.colab.colegas.splice(+t.dataset.k,1)[0];P.quitarCol=null;if(g){p.items.forEach(it=>{if(it.rep){delete it.rep[g.id];if(!Object.values(it.rep).some(v=>num(v)>0))it.rep={yo:100}}});nota(p,`Colega quitado: ${g.nombre||'sin nombre'}`)}p.colab.si=p.colab.colegas.length>0;await guardar(p,true);return mount()}
  if(a==='quitarpago'){p.pagos=(p.pagos||[]).filter(x=>x.id!==t.dataset.id);await guardar(p,true);return mount()}
  if(a==='pided'){P.pidEd=true;mount();const t=document.getElementById('pry-pid');if(t){t.focus();t.setSelectionRange(t.value.length,t.value.length)}return}
  if(a==='pidlisto'){P.pidEd=false;if(P.t){clearTimeout(P.t);P.t=null;await guardar(p,true)}return mount()}
  if(a==='pidfmt'){const ta=document.getElementById('pry-pid');if(!ta)return;const v=ta.value,i0=v.lastIndexOf('\n',ta.selectionStart-1)+1;const pre={tit:'## ',li:'- ',num:'1. ',chk:'- [ ] '}[t.dataset.f];
    ta.value=v.slice(0,i0)+pre+v.slice(i0);ta.focus();const k=ta.selectionStart+pre.length;ta.setSelectionRange(k,k);p.pedido=ta.value;autoguardar();return}
  if(a==='nota'){const i=document.getElementById('pry-nt');const v=i.value.trim();if(!v)return;nota(p,v);await guardar(p,true);return mount()}
  if(a==='veritems'){P.verItems=!P.verItems;return mount()}
  if(a==='veret'){P.verEt=!P.verEt;return mount()}
  if(a==='etok'){const it=p.items[+t.dataset.i];if(!it)return;it.entregado=it.entregado?null:hoyP();if(it.entregado)nota(p,'Etapa entregada: '+(it.concepto||''));await guardar(p,true);return mount()}
  if(a==='docver'||a==='docbaja'){const d=(p.docs||[]).find(x=>x.id===t.dataset.id);if(!d)return;const ver=a==='docver'&&/pdf|image/i.test(d.tipo+d.nombre);const w=ver?window.open('','_blank'):null;
    try{let u=await window.PRYB.doc.url(d.path,ver?null:d.nombre);if(!u)throw new Error('no está');
      if(u.startsWith('data:')){const b=await (await fetch(u)).blob();u=URL.createObjectURL(b);setTimeout(()=>URL.revokeObjectURL(u),60000)}
      if(w)w.location=u;else{const l=document.createElement('a');l.href=u;l.download=d.nombre;l.target='_blank';l.rel='noopener';document.body.appendChild(l);l.click();l.remove()}}
    catch(err){if(w)w.close();toast('No se pudo abrir el archivo')}return}
  if(a==='docdel'){P.docDel=t.dataset.id;return mount()}
  if(a==='docdelno'){P.docDel=null;return mount()}
  if(a==='docdelsi'){const d=(p.docs||[]).find(x=>x.id===t.dataset.id);P.docDel=null;if(!d)return mount();try{await window.PRYB.doc.borrar(d.path)}catch(err){}p.docs=p.docs.filter(x=>x.id!==d.id);nota(p,'Archivo borrado: '+d.nombre);await guardar(p,true);toast('Archivo borrado');return mount()}
  if(a==='impno'){P.imp=null;return mount()}
  if(a==='impmodo'){P.imp.modo=t.dataset.m;P.imp.sel=listaImp().map(()=>true);return mount()}
  if(a==='impsel'){P.imp.sel[+t.dataset.i]=t.checked;return mount()}
  if(a==='impsi'){aplicarImp(p,t.dataset.m);await guardar(p,true);toast('Ítems del presupuesto cargados');return mount()}
  if(a==='archver'||a==='archleer'){const A=(p.archivos||[]).find(x=>x.id===t.dataset.id);if(!A)return;const w=a==='archver'&&/pdf/i.test(A.tipo||A.nombre)?window.open('','_blank'):null;
    let data;try{data=await window.PRYB.arch.get(A.id)}catch(err){data=null}if(!data){if(w)w.close();return toast('No encontré el archivo guardado')}
    const f=dataAFile(A,data);if(a==='archleer')return leerArchivo(p,f,false);
    const url=URL.createObjectURL(f);if(w){w.location=url}else{const l=document.createElement('a');l.href=url;l.download=A.nombre;document.body.appendChild(l);l.click();l.remove()}setTimeout(()=>URL.revokeObjectURL(url),60000);return}
  if(a==='archquitar'){const A=(p.archivos||[]).find(x=>x.id===t.dataset.id);if(!A)return;try{await window.PRYB.arch.del(A.id)}catch(err){}p.archivos=p.archivos.filter(x=>x.id!==A.id);await guardar(p,true);toast('Archivo quitado');return mount()}
  if(a==='pdfpres')return pdfPres(p);
  if(a==='pdfcta')return pdfCta(p);
  if(a==='borrar'){P.borrar=true;return mount()}
  if(a==='borrarno'){P.borrar=false;return mount()}
  if(a==='borrarsi'){try{for(const A of p.archivos||[]){try{await window.PRYB.arch.del(A.id)}catch(err){}}for(const d of p.docs||[]){try{await window.PRYB.doc.borrar(d.path)}catch(err){}}await window.PRYB.del(p.id);P.lista=P.lista.filter(x=>x.id!==p.id);P.edit=null;P.borrar=false;toast('Proyecto eliminado')}catch(err){toast('No se pudo eliminar')}return mount()}
});
document.addEventListener('input',e=>{if(!dentro(e))return;const t=e.target;
  if(t.id==='pry-q'){P.q=t.value;return mount()}
  const p=P.edit;if(!p)return;
  if(t.dataset.pf){p[t.dataset.pf]=t.value;autoguardar();if(t.dataset.re)mount();return}
  if(t.dataset.pi!=null){const it=p.items[+t.dataset.pi];if(!it)return;it[t.dataset.f]=t.dataset.f==='monto'?num(t.value):t.value;
    if(t.dataset.f==='monto'){const el=document.getElementById('pry-total');if(el)el.textContent=plata(cuentas(p).total,p.moneda)}autoguardar();return}
  if(t.dataset.pg!=null){const g=colegas(p)[+t.dataset.pg];if(!g)return;g[t.dataset.f]=t.value;autoguardar();return}
});
document.addEventListener('change',e=>{if(!dentro(e))return;const t=e.target;const p=P.edit;if(!p)return;
  if(t.dataset.tline!=null&&t.closest('.pry-pidv')){const L=String(p.pedido||'').split('\n');const i=+t.dataset.tline;if(L[i]!=null){L[i]=L[i].replace(/\[( |x|X)\]/,t.checked?'[x]':'[ ]');p.pedido=L.join('\n');autoguardar();mount()}return}
  if(t.id==='pry-arch'){const f=t.files&&t.files[0];t.value='';if(f)leerArchivo(p,f,true);return}
  if(t.id==='pry-dcat'){P.docCat=t.value;return}
  if(t.id==='pry-doc'){const fs=[...(t.files||[])];t.value='';if(fs.length)subirDocs(p,fs);return}
  if(t.dataset.rp!=null){const it=p.items[+t.dataset.rp];if(!it)return;it.rep=it.rep||{};const v=Math.max(0,Math.min(100,num(t.value)));if(v)it.rep[t.dataset.p]=v;else delete it.rep[t.dataset.p];if(!Object.keys(it.rep).length)it.rep={yo:100};autoguardar();return mount()}
  if(t.dataset.re){mount()}
  if(t.dataset.pi!=null&&t.dataset.f==='monto'){t.value=num(t.value)?(p.moneda==='USD'?usd(num(t.value)):gs(num(t.value))):''}
});
document.addEventListener('keydown',e=>{if(!dentro(e))return;
  if(e.key==='Escape'&&(P.edit||P.nuevo)){const x=document.querySelector('#pry-root .rs-x');if(x)x.click()}
  if(e.key==='Enter'&&e.target.id==='pry-ncol'){e.preventDefault();const b=document.querySelector('[data-pa="colnuevo"]');if(b)b.click()}
  if(e.key==='Enter'&&e.target.id==='pry-pid'&&!e.shiftKey){const ta=e.target;const v=ta.value,i0=v.lastIndexOf('\n',ta.selectionStart-1)+1;const ln=v.slice(i0,ta.selectionStart);const m=ln.match(/^(\s*(?:[-*] \[[ xX]\] |[-*] |(\d+)[.)] ))/);
    if(m){e.preventDefault();if(ln.trim()===m[1].trim()){ta.value=v.slice(0,i0)+v.slice(ta.selectionStart);ta.setSelectionRange(i0,i0)}else{let pre=m[1].replace('[x]','[ ]').replace('[X]','[ ]');if(m[2])pre=pre.replace(m[2],String(+m[2]+1));const k=ta.selectionStart;ta.value=v.slice(0,k)+'\n'+pre+v.slice(k);ta.setSelectionRange(k+1+pre.length,k+1+pre.length)}if(P.edit){P.edit.pedido=ta.value;autoguardar()}}}
  if(e.key==='Enter'&&e.target.id==='pry-nt'){e.preventDefault();const b=document.querySelector('[data-pa="nota"]');if(b)b.click()}
  if(e.key==='Enter'&&/^pry-tv-\d+$/.test(e.target.id)){e.preventDefault();const b=document.querySelector(`[data-pa="transf"][data-k="${e.target.id.slice(7)}"]`);if(b)b.click()}
  if(e.key==='Enter'&&e.target.id==='pry-pv'){e.preventDefault();const b=document.querySelector('[data-pa="pago"]');if(b)b.click()}});
document.addEventListener('submit',async e=>{if(e.target.id!=='pry-nf')return;e.preventDefault();e.stopImmediatePropagation();const fd=Object.fromEntries(new FormData(e.target));
  if(!fd.cliente.trim()||!fd.nombre.trim())return toast('Completá cliente y nombre');
  const p={id:nid(),nombre:fd.nombre.trim(),cliente:fd.cliente.trim(),tipo:fd.tipo,fecha:fd.fecha||hoyP(),pedido:fd.pedido.trim(),estado:'presupuestar',moneda:'Gs',items:[],pagos:[],
    colab:{si:false,colegas:String(fd.colegas||'').split(',').map(x=>x.trim()).filter(Boolean).map(n=>({id:nid(),nombre:n,transf:[]}))},repV:2,notas:[{id:nid(),fecha:hoyP(),t:'Pedido recibido'}],creado:new Date().toISOString()};
  normColab(p);await guardar(p,true);P.nuevo=null;P.edit=JSON.parse(JSON.stringify(p));P.paso='presupuesto';P.docDel=null;P.pctOpen=-1;P.estadoG='Guardado';mount();toast('Proyecto creado · ahora cargá el presupuesto')},true);

window.PROY={mount,recargar:()=>{P.lista=null}};

const css=document.createElement('style');css.textContent=`
.pry{display:flex;flex-direction:column;gap:14px}
.pry-head{display:flex;justify-content:space-between;align-items:flex-end;gap:12px;flex-wrap:wrap}.pry-head h2{margin:0;font-size:34px}
.pry-hb{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.pry-seg{display:inline-flex;background:var(--chip);border-radius:10px;padding:3px}.pry-seg button{border:0;background:none;padding:7px 14px;border-radius:8px;font-weight:600;cursor:pointer;color:var(--ink);font-family:inherit;font-size:14px}
.pry-seg button[aria-pressed="true"]{background:var(--panel);box-shadow:0 1px 3px rgb(0 0 0/.12)}
.pry-k{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}
.pry-kt{display:flex;flex-direction:column;gap:2px;text-align:left;background:var(--panel);border:1px solid var(--line);border-radius:14px;padding:12px 14px;cursor:pointer;color:var(--ink);font-family:inherit}
.pry-kt b{font-size:24px;font-family:var(--f-display);letter-spacing:.01em}.pry-kt small{color:var(--muted);font-size:12.5px}.pry-kt.on{border-color:var(--accent);box-shadow:0 0 0 2px var(--accent) inset}
.pry-bar2{display:flex;gap:10px;align-items:center;flex-wrap:wrap}.pry-bar2 input[type=search]{flex:1 1 260px;max-width:380px;padding:9px 12px;border:1px solid var(--line);border-radius:10px;background:var(--panel);color:var(--ink);font:inherit}
.pry-chips{display:flex;gap:6px;flex-wrap:wrap}
.pry-tab{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px;align-items:start}
.pry-colm{background:var(--chip);border-radius:14px;padding:10px;display:flex;flex-direction:column;gap:6px;min-width:0}
.pry-colm header{display:flex;justify-content:space-between;align-items:center;gap:6px;padding:2px 4px 0}.pry-colm header b{font-size:14.5px}.pry-colm header span{background:var(--panel);border-radius:99px;padding:1px 9px;font-size:13px;font-weight:700}
.pry-colm>p{margin:0 4px 4px;font-size:12.5px}
.pry-colm{border-top:4px solid var(--line)}.pry-colm.e-presupuestar{border-top-color:#d08a00}.pry-colm.e-enviado{border-top-color:#2f6fbf}.pry-colm.e-aprobado{border-top-color:var(--ok)}.pry-colm.e-pausa{border-top-color:#8a8f8d}.pry-colm.e-terminado{border-top-color:#1d2321}.pry-colm.e-rechazado{border-top-color:var(--bad)}
.pry-cards{display:flex;flex-direction:column;gap:8px}
.pry-card{display:flex;flex-direction:column;gap:4px;text-align:left;background:var(--panel);border:1px solid var(--line);border-radius:12px;padding:10px 12px;cursor:pointer;color:var(--ink);font-family:inherit;font-size:14px;width:100%}
.pry-card:hover{border-color:var(--accent)}.pry-card>b{font-size:15px;line-height:1.25}
.pry-col{align-self:flex-start;background:#e6ecf7;color:#234f8c;border-radius:99px;padding:1px 9px;font-size:12px;font-weight:600}
.pry-vacio{color:var(--muted);text-align:center;padding:6px}.pry-vacio2{padding:26px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:8px}
.pry-aviso{padding:12px 14px;border-left:4px solid var(--warn);background:var(--warn-bg)}
.pry-bar{height:7px;border-radius:99px;background:var(--chip);overflow:hidden;margin-top:2px}.pry-bar i{display:block;height:100%;background:var(--ok);border-radius:99px}.pry-bar.big{height:12px}
.pry-card .pry-bar{background:color-mix(in srgb,var(--chip) 70%,var(--line))}
.pry-bl{display:flex;justify-content:space-between;gap:8px;font-size:12px;color:var(--muted)}
.pry-tl tbody tr{cursor:pointer}.pry-tl tbody tr:hover{background:var(--chip)}.pry-tl td{vertical-align:top}
.pry-es{display:inline-block;border-radius:99px;padding:2px 10px;font-size:12.5px;font-weight:700;white-space:nowrap;background:var(--chip)}
.pry-es.e-presupuestar{background:var(--warn-bg);color:var(--warn)}.pry-es.e-enviado{background:#e3ecf8;color:#2f5f9e}.pry-es.e-aprobado{background:var(--ok-bg);color:var(--ok)}.pry-es.e-rechazado{background:var(--bad-bg);color:var(--bad)}.pry-es.e-terminado{background:var(--ink);color:var(--panel)}
.pry-win .rs-wc{gap:14px}
.pry-win textarea,#pry-nf textarea{width:100%;padding:9px 10px;border:1px solid var(--line);border-radius:8px;background:var(--panel);color:var(--ink);font:inherit;resize:vertical;box-sizing:border-box}
@media (max-width:760px){header.top nav.tabs.nav-raiz button,header.top nav.tabs.nav-raiz button:first-child{flex:1 1 0;font-size:14px}}
.pry-steps{display:flex;gap:6px;flex-wrap:wrap}
.pry-steps button{border:1px solid var(--line);background:var(--panel);color:var(--ink);border-radius:99px;padding:7px 13px;font-weight:600;cursor:pointer;font-family:inherit;font-size:13.5px}
.pry-steps button.hecho{background:var(--chip)}.pry-steps button.on{border-color:transparent;color:#fff;background:#1d2321}
.pry-steps button.on.e-presupuestar{background:#b87800}.pry-steps button.on.e-enviado{background:#2f6fbf}.pry-steps button.on.e-aprobado{background:var(--ok)}.pry-steps button.on.e-pausa{background:#6d7471}.pry-steps button.on.e-rechazado{background:var(--bad)}
.pry-sec{border:1px solid var(--line);border-radius:14px;padding:12px 14px;display:flex;flex-direction:column;gap:10px}
.pry-sec h3{margin:0;font-size:16px}.pry-sh{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap}.pry-sha{display:flex;gap:8px;align-items:center}
.pry-mini{display:flex;align-items:center;gap:6px;font-size:13px}.pry-mini select{padding:5px 8px}
.pry-items{display:flex;flex-direction:column;gap:6px}.pry-it{display:grid;grid-template-columns:1fr 170px 34px;gap:6px}
.pry-it input,.pry-np input,.pry-np select,.pry-nn input,.pry-ln input{padding:8px 10px;border:1px solid var(--line);border-radius:8px;background:var(--panel);color:var(--ink);font:inherit;min-width:0}
.pry-it input.num,.pry-np input.num{text-align:right}
.pry-q{border:0;background:var(--chip);border-radius:8px;cursor:pointer;color:var(--muted);min-width:30px;min-height:30px}
.pry-items .btn{align-self:flex-start}
.pry-tot{display:flex;justify-content:space-between;align-items:center;border-top:2px solid var(--ink);padding-top:8px;font-weight:600}.pry-tot b{font-size:20px}
.pry-ln{display:flex;gap:6px}.pry-ln input{flex:1}
.pry-res,.pry-rep{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.pry-rep{grid-template-columns:1fr 1fr}
.pry-res>div,.pry-rep>div{background:var(--chip);border-radius:10px;padding:8px 10px;display:flex;flex-direction:column;gap:1px;min-width:0}.pry-res b,.pry-rep b{font-size:17px}.pry-rep small{color:var(--muted)}
.pry-res b.ok{color:var(--ok)}.pry-res b.warn{color:var(--warn)}
.pry-np{display:grid;grid-template-columns:150px 1fr 140px 150px auto;gap:6px;align-items:center}
.pry-nn{display:flex;gap:6px}.pry-nn input{flex:1}
.pry-hist{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:5px;max-height:220px;overflow:auto}.pry-hist li{font-size:14px;border-bottom:1px dashed var(--line);padding-bottom:4px}
.pry-chk{display:flex!important;flex-direction:row!important;align-items:center;gap:8px;font-weight:600;text-transform:none!important;letter-spacing:0!important}
.pry-up{cursor:pointer}
.pry-archs{display:flex;flex-direction:column;gap:6px}
.pry-arch{display:grid;grid-template-columns:auto 1fr auto auto auto;gap:8px;align-items:center;background:var(--chip);border-radius:10px;padding:7px 10px}
.pry-arch>div{display:flex;flex-direction:column;min-width:0}.pry-arch b{font-size:14px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.pry-arch .sub{font-size:12px}
.pry-ai{background:var(--bad);color:#fff;border-radius:6px;font-size:10.5px;font-weight:800;padding:5px 6px;letter-spacing:.04em}
.pry-imp{border:2px solid var(--accent);border-radius:12px;padding:12px;display:flex;flex-direction:column;gap:10px;background:color-mix(in srgb,var(--accent) 6%,var(--panel))}
.pry-imph{display:flex;justify-content:space-between;gap:10px;align-items:flex-start}.pry-imph>div{display:flex;flex-direction:column}
.pry-ich{display:flex;flex-wrap:wrap;gap:6px;align-items:center}
.pry-ok{color:var(--ok);font-weight:700;font-size:13.5px;width:100%}.pry-warn{color:var(--warn);background:var(--warn-bg);border-radius:8px;padding:6px 9px;font-size:13.5px;width:100%}
.pry-tag{background:var(--chip);border-radius:99px;padding:3px 10px;font-size:12.5px}
.pry-il{display:flex;flex-direction:column;max-height:300px;overflow:auto;border:1px solid var(--line);border-radius:10px;background:var(--panel)}
.pry-ir{display:grid!important;grid-template-columns:22px 1fr auto;gap:8px;align-items:center;padding:7px 10px;border-bottom:1px solid var(--line);font-size:14px;cursor:pointer;text-transform:none!important;letter-spacing:0!important;font-weight:400!important}
.pry-ir:last-child{border-bottom:0}.pry-ir b{white-space:nowrap;font-variant-numeric:tabular-nums}.pry-ir.off{opacity:.45}
.pry-if{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap}.pry-if .bar{margin:0}
@media (max-width:560px){.pry-arch{grid-template-columns:auto 1fr auto auto}.pry-arch .btn:nth-of-type(2){display:none}.pry-sha{flex-wrap:wrap;justify-content:flex-end}}
.pry-env{color:#2f5f9e;font-size:13px;font-weight:600}
.pry-k{grid-template-columns:repeat(3,1fr)}
.pry-trh{display:flex;flex-direction:column;margin-top:6px}.pry-trh h4{margin:0;font-size:15px}
.pry-res4{grid-template-columns:repeat(4,1fr)}.pry-nt3{grid-template-columns:150px 1fr 150px auto}
.pry-cob{display:flex;flex-direction:column;gap:12px}.pry-cob+.pry-cob{margin-top:22px}.pry-cm{margin:0;font-size:18px}
.pry-ct{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}.pry-ctt{background:var(--panel);border:1px solid var(--line);border-radius:14px;padding:12px 14px;display:flex;flex-direction:column}.pry-ctt b{font-size:24px;font-family:var(--f-display)}
.pry-cob .ok{color:var(--ok)}.pry-cob .warn{color:var(--warn)}
.pry-c2{display:grid;grid-template-columns:1fr 1fr;gap:12px}.pry-cp{padding:14px}.pry-cp h3{margin:0 0 8px;font-size:16px}
.pry-cp dl{display:grid;grid-template-columns:1fr auto;gap:6px 12px;margin:0}.pry-cp dt{color:var(--muted)}.pry-cp dd{margin:0;text-align:right;font-weight:700;font-variant-numeric:tabular-nums}.pry-cp dd.ok{color:var(--ok)}.pry-cp dd.warn{color:var(--warn)}
.pry-tl tr.sin{cursor:default}.pry-tl tr.sin:hover{background:none}
.pry-res b.warn,.pry-res4 b.warn{color:var(--warn)}
@media (max-width:899px){.pry-res4{grid-template-columns:1fr 1fr}.pry-nt3{grid-template-columns:1fr 1fr}.pry-c2{grid-template-columns:1fr}}
@media (max-width:560px){.pry-res.pry-res4{grid-template-columns:1fr 1fr}.pry-res4 b{font-size:15px}.pry-k{grid-template-columns:1fr 1fr 1fr;gap:6px}.pry-kt{padding:9px}.pry-kt b{font-size:20px}.pry-kt small{display:none}.pry-ct{grid-template-columns:1fr}}
.pry-repb{display:flex;height:12px;border-radius:99px;overflow:hidden;gap:2px;background:var(--chip)}.pry-repb i{display:block;min-width:4px}
.pry-repl{display:flex;flex-wrap:wrap;gap:6px 16px;font-size:13.5px}.pry-repl>span{display:inline-flex;align-items:center;gap:6px}.pry-repl i{width:10px;height:10px;border-radius:3px;display:inline-block}
.pry-cg{border:1px solid var(--line);border-left:4px solid var(--cg);border-radius:12px;padding:10px 12px;display:flex;flex-direction:column;gap:9px}
.pry-cgh{display:flex;gap:10px;align-items:flex-start}.pry-cgn{flex:none;width:26px;height:26px;border-radius:99px;background:var(--cg);color:#fff;display:grid;place-items:center;font-weight:800;font-size:13px;margin-top:22px}
.pry-cgq{display:flex;gap:8px;align-items:center;flex-wrap:wrap;justify-content:flex-end}.pry-cgadd{align-self:flex-start}
.pmx-cls{display:flex;flex-direction:column;gap:12px}.pmx-cl{padding:6px 14px 4px;display:flex;flex-direction:column}
.pmx-cl>header{display:flex;justify-content:space-between;gap:10px;align-items:flex-start;padding:8px 0}.pmx-cl>header>div{display:flex;flex-direction:column;min-width:0}.pmx-cl>header b{font-size:17px}
.pmx-ct{text-align:right;flex:none}.pmx-ct b{font-family:var(--f-display);font-size:20px;display:block}
.pmx-pr{all:unset;box-sizing:border-box;cursor:pointer;display:flex;flex-direction:column;gap:5px;padding:11px 0;border-top:1px solid var(--line);width:100%}.pmx-pr:hover b{text-decoration:underline}.pmx-pr:focus-visible{outline:2px solid var(--accent,#f2b705);outline-offset:2px;border-radius:6px}
.pmx-l1{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap}.pmx-l1 b{font-size:15px;font-weight:600}
.pmx-l2{display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;font-size:13.5px;color:var(--muted)}.pmx-l2 .w{color:var(--warn)}.pmx-l2 .o{color:var(--ok)}
.pmx-k3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}.pmx-k3>div{display:flex;flex-direction:column;min-width:0}.pmx-k3 b{font-family:var(--f-display);font-size:24px;line-height:1.1}.pmx-k3 b.o{color:var(--ok)}.pmx-k3 b.w{color:var(--warn)}
.pmx-ets{display:flex;flex-direction:column}.pmx-et{display:grid;grid-template-columns:26px minmax(0,1fr) auto;gap:10px;align-items:start;padding:10px 0;border-top:1px solid var(--line)}.pmx-et:first-child{border-top:0}
.pmx-ic{width:24px;height:24px;border-radius:99px;border:3px solid var(--line);box-sizing:border-box;display:flex;align-items:center;justify-content:center;margin-top:1px}.pmx-ic.pa{border-color:var(--accent,#f2b705)}.pmx-ic.ok{background:var(--ok);border-color:var(--ok)}
.pmx-en{display:flex;flex-direction:column;gap:3px;min-width:0}.pmx-en>b{font-size:15px;font-weight:600}.pmx-who{display:flex;flex-wrap:wrap;gap:4px 10px;align-items:center;font-size:13px;color:var(--muted)}.pmx-who>span{display:inline-flex;align-items:center;gap:5px}.pmx-who i{width:9px;height:9px;border-radius:99px;display:inline-block}
.pmx-ent{border:1px solid var(--line);background:transparent;color:var(--muted);border-radius:99px;font:inherit;font-size:12px;padding:2px 9px;cursor:pointer;min-height:26px}.pmx-ent[aria-pressed=true]{background:var(--ok-soft,#dcefe5);color:var(--ok);border-color:transparent;font-weight:600}
.pmx-em{display:flex;flex-direction:column;align-items:flex-end;text-align:right;font-size:13px}.pmx-em b{font-size:15px}.pmx-em .o{color:var(--ok);font-weight:600}.pmx-em .w{color:var(--warn);font-weight:600}
.pmx-al{display:flex;flex-direction:column;gap:8px;align-items:flex-start;background:var(--warn-soft,#fff4d6);border-radius:12px;padding:12px 14px;font-size:14px}
.pmx-up{gap:8px}.pmx-upr{display:flex;flex-wrap:wrap;gap:10px;align-items:flex-end}.pmx-ub{position:relative;overflow:hidden;cursor:pointer}.pmx-ub input{position:absolute;inset:0;opacity:0;cursor:pointer;font-size:0}
.pmx-dl{display:flex;flex-direction:column}.pmx-doc{display:flex;align-items:center;gap:10px;padding:8px 0;border-top:1px solid var(--line)}.pmx-doc:first-child{border-top:0}
.pmx-di{width:38px;height:38px;flex:none;border-radius:8px;font-size:10.5px;font-weight:700;display:flex;align-items:center;justify-content:center;background:var(--chip);color:var(--ink)}.pmx-di.pdf{background:#fde4df;color:#a33a26}.pmx-di.img{background:#dde9f7;color:#2f5f9f}.pmx-di.xls{background:#dcefe5;color:#1f6a4e}.pmx-di.doc{background:#e3e8f6;color:#30478f}.pmx-di.cad{background:#f3e6d0;color:#7a5410}
.pmx-dn{all:unset;cursor:pointer;flex:1;min-width:0;display:flex;flex-direction:column}.pmx-dn b{font-weight:600;font-size:14.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.pmx-dn:hover b{text-decoration:underline}.pmx-dn:focus-visible{outline:2px solid var(--accent,#f2b705);border-radius:4px}
@media (prefers-color-scheme:dark){:root:not([data-theme=light]) .pmx-di.pdf{background:#4a2620;color:#ffb4a6}:root:not([data-theme=light]) .pmx-di.img{background:#1f3550;color:#a9c8f0}:root:not([data-theme=light]) .pmx-di.xls{background:#173a2d;color:#8fdcb8}:root:not([data-theme=light]) .pmx-di.doc{background:#262f52;color:#b3c2f2}:root:not([data-theme=light]) .pmx-di.cad{background:#3d2f15;color:#f0cd8a}}
@media (max-width:560px){.pmx-k3 b{font-size:20px}.pmx-ct b{font-size:17px}}
.pry-mio{padding:14px 16px;display:flex;flex-direction:column;gap:8px}.pry-mh{display:flex;flex-wrap:wrap;gap:4px 10px;align-items:baseline}.pry-mh b{font-size:17px}
.pry-m3,.pry-rh{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}.pry-m3>div,.pry-rh>div{display:flex;flex-direction:column;min-width:0}
.pry-m3 b{font-family:var(--f-display);font-size:28px;line-height:1.05}.pry-m3 small{color:var(--muted);font-size:12px}.pry-m3 b.o,.pry-rh b.o{color:var(--ok)}.pry-m3 b.w,.pry-rh b.w{color:var(--warn)}
.pry-alert{background:var(--warn-soft,#fff4d6);border-left:4px solid var(--warn);border-radius:8px;padding:8px 10px;font-size:13.5px}
.pmx-rep{display:flex;flex-direction:column;gap:8px;margin-top:4px}.pry-rh b{font-family:var(--f-display);font-size:22px;line-height:1.1}.pry-rh>div:first-child b{font-size:26px}
.pry-seg2{display:flex;gap:2px;height:10px;border-radius:99px;overflow:hidden;background:var(--line)}.pry-seg2 i{display:block;height:100%}
.pry-rt2{width:100%;border-collapse:collapse;font-size:13.5px}.pry-rt2 th{text-align:right;font-size:11.5px;color:var(--muted);font-weight:600;text-transform:uppercase;letter-spacing:.03em;padding:2px 4px}.pry-rt2 th:first-child,.pry-rt2 td:first-child{text-align:left}.pry-rt2 td{text-align:right;padding:5px 4px;border-top:1px solid var(--line);white-space:nowrap}.pry-rt2 tr:first-child td{font-weight:700}
.pry-dt{display:inline-block;width:9px;height:9px;border-radius:99px;margin-right:6px;vertical-align:middle}
@media (max-width:560px){.pry-m3 b{font-size:21px}.pry-rh b,.pry-rh>div:first-child b{font-size:19px}.pry-rt2{font-size:12.5px}}
.pry-r3{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
.pry-r3>div{background:var(--panel);border:1px solid var(--line);border-radius:14px;padding:12px 16px;display:flex;flex-direction:column;gap:1px;min-width:0}
.pry-r3 b{font-family:var(--f-display);font-size:30px;line-height:1.05}.pry-r3 small{color:var(--muted);font-size:12.5px}.pry-r3 .w b{color:var(--warn)}.pry-r3 .o b{color:var(--ok)}
.pry-rows{display:flex;flex-direction:column;background:var(--panel);border:1px solid var(--line);border-radius:14px;overflow:hidden}
.pry-row{display:grid;grid-template-columns:1fr 220px;gap:16px;align-items:center;padding:13px 16px;border:0;border-bottom:1px solid var(--line);background:none;color:var(--ink);font:inherit;text-align:left;cursor:pointer;width:100%}
.pry-row:last-child{border-bottom:0}.pry-row:hover{background:var(--chip)}
.pry-rt{min-width:0}.pry-rt>b{font-size:16px;margin-right:6px}.pry-rt .pry-es{vertical-align:2px}
.pry-say{margin:3px 0 1px;font-weight:600;font-size:14.5px}.pry-say .w,.w{color:var(--warn)}.o{color:var(--ok)}
.pry-rm{display:flex;flex-direction:column;gap:4px;font-size:12.5px;color:var(--muted)}
.pry-top,.pry-pasos{flex:none}
.pry-top{padding:10px 18px;border-bottom:1px solid var(--line);display:flex;flex-direction:column;gap:6px}
.pry-pasos{display:flex;overflow-x:auto;border-bottom:1px solid var(--line);padding:0 10px;scrollbar-width:thin}
.pry-pasos button{border:0;background:none;color:var(--muted);font:600 14px var(--f-body,inherit);padding:10px 10px;white-space:nowrap;cursor:pointer;border-bottom:3px solid transparent;display:inline-flex;align-items:center;gap:6px}
.pry-pasos button i{font-style:normal;display:inline-grid;place-items:center;width:20px;height:20px;border-radius:99px;background:var(--chip);font-size:12px}
.pry-pasos button[aria-selected="true"]{color:var(--ink);border-bottom-color:var(--accent)}.pry-pasos button[aria-selected="true"] i{background:var(--accent);color:var(--accent-ink)}
.pry-pasos small{background:var(--chip);border-radius:99px;padding:0 7px;font-size:11.5px;color:var(--ink)}.pry-pasos small.w{background:var(--warn-bg);color:var(--warn)}
.pry-team{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.pry-pc{display:inline-flex;align-items:center;gap:6px;background:var(--chip);border-radius:99px;padding:3px 11px 3px 4px;font-weight:600;font-size:13.5px}
.pry-dot{flex:none;width:20px;height:20px;border-radius:99px;display:inline-grid;place-items:center;color:var(--panel);font-size:10px;font-weight:800;letter-spacing:0}
.pry-addc{display:inline-flex;gap:6px;flex:1 1 280px;min-width:0}.pry-addc input{flex:1;min-width:0;padding:7px 10px;border:1px solid var(--line);border-radius:8px;background:var(--panel);color:var(--ink);font:inherit}
.pry-fb{display:flex;flex-direction:column;gap:10px}.pry-fb.con{display:grid;grid-template-columns:1fr 270px;gap:14px;align-items:start}
.pry-it2{border:1px solid var(--line);border-radius:12px;padding:8px 10px;display:flex;flex-direction:column;gap:7px}
.pry-fb:not(.con) .pry-it2{border:0;padding:0}
.pry-chp{display:flex;flex-wrap:wrap;gap:6px;align-items:center}
.pry-chp button{border:1.5px solid var(--line);background:var(--panel);color:var(--ink);border-radius:99px;padding:3px 10px 3px 3px;font:600 13px var(--f-body,inherit);cursor:pointer;display:inline-flex;align-items:center;gap:6px}
.pry-chp button[aria-pressed="true"]{border-color:var(--c,var(--ink));background:var(--c,var(--ink));color:#fff}
.pry-chp button[aria-pressed="true"] .pry-dot{background:rgb(255 255 255/.25)!important;color:#fff}
.pry-chp button[aria-pressed="false"]{border-style:dashed;color:var(--muted)}.pry-chp button[aria-pressed="false"] .pry-dot{opacity:.4}
.pry-chp .pry-pbtn[aria-pressed="true"]{background:var(--ink);border-color:var(--ink);color:var(--panel)}
.pry-lh{font-size:12.5px;font-weight:700;color:var(--muted);text-transform:uppercase;letter-spacing:.04em;margin-right:2px}
.pry-ok2{font-weight:800;margin-left:1px}
.pry-qh{display:flex;flex-direction:column;gap:4px}.pry-qh>span{font-size:13px;color:var(--muted)}
.pry-ayr{display:flex;flex-direction:column;gap:8px}.pry-ayb{display:flex;gap:8px;flex-wrap:wrap}
.pry-chp .pry-pbtn{padding:3px 11px}.pry-pct{font-size:12px;color:var(--muted)}
.pry-pin{display:inline-flex!important;flex-direction:row!important;align-items:center;gap:4px;font-size:13px;text-transform:none!important;letter-spacing:0!important}.pry-pin input{width:64px;padding:4px 6px;border:1px solid var(--line);border-radius:8px;background:var(--panel);color:var(--ink);font:inherit}
.pry-wtxt{color:var(--warn);font-size:12.5px}
.pry-split{height:5px;border-radius:99px;overflow:hidden;display:flex;background:var(--chip)}.pry-split i,.pry-repb i{display:block}
.pry-side{position:sticky;top:0;background:color-mix(in srgb,var(--chip) 50%,var(--panel));border-radius:12px;padding:12px;display:flex;flex-direction:column;gap:9px}
.pry-side h4{margin:0;font-size:15px}.pry-tr{display:grid;grid-template-columns:auto 1fr auto;gap:8px;align-items:center;font-size:14px}.pry-tr .sub{font-size:12px}
.pry-acc{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:12px}
.pry-accc{display:flex;flex-direction:column;gap:10px;padding:14px 16px;min-width:0}
.pry-who{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.pry-who b{font-size:15.5px}
.pry-nm{flex:1 1 160px;min-width:0;border:1px solid transparent;border-radius:8px;padding:4px 6px;font:700 15.5px var(--f-body,inherit);background:transparent;color:var(--ink)}.pry-nm:hover,.pry-nm:focus{border-color:var(--line);background:var(--panel)}
.pry-bignum{font-family:var(--f-display);font-size:32px;line-height:1;font-variant-numeric:tabular-nums}.pry-bignum.w{color:var(--warn)}.pry-bignum.o{color:var(--ok)}
.pry-flow{display:grid;grid-template-columns:1fr auto 1fr auto 1fr;gap:6px;align-items:center;text-align:center}
.pry-flow>div{background:var(--chip);border-radius:10px;padding:7px 6px;display:flex;flex-direction:column;min-width:0}.pry-flow>div .sub{font-size:12px;line-height:1.25}.pry-flow b{font-size:15px;font-variant-numeric:tabular-nums}.pry-flow>span{color:var(--muted)}
.pry-pay{display:flex;gap:8px;flex-wrap:wrap;align-items:center}
.pry-log,.pry-pl{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:4px;font-size:13.5px}
.pry-log li{display:grid;grid-template-columns:1fr auto auto;gap:8px;align-items:center;border-bottom:1px dashed var(--line);padding-bottom:4px}
.pry-pl button{width:100%;display:flex;justify-content:space-between;gap:10px;border:0;background:var(--chip);border-radius:8px;padding:7px 10px;cursor:pointer;color:var(--ink);font:inherit;text-align:left}.pry-pl button:hover{outline:1px solid var(--line)}
@media (max-width:899px){.pry-fb.con{grid-template-columns:1fr}.pry-side{position:static}.pry-row{grid-template-columns:1fr}}
@media (max-width:560px){.pry-top .pry-steps button{padding:5px 10px;font-size:12.5px}.pry-top .pry-say{font-size:13.5px}.pry-r3{grid-template-columns:1fr;gap:6px}.pry-r3>div{flex-direction:row;flex-wrap:wrap;align-items:baseline;column-gap:8px}.pry-r3 b{font-size:24px}.pry-r3 small{width:100%}
  .pry-flow{grid-template-columns:1fr;}.pry-flow>span{transform:rotate(90deg)}.pry-top{padding:8px 14px}}
.pry-pid textarea{width:100%;min-height:320px;padding:12px 14px;border:1px solid var(--line);border-radius:10px;background:var(--panel);color:var(--ink);font:inherit;font-size:15px;line-height:1.55;resize:vertical;box-sizing:border-box}
.pry-pbar{display:flex;flex-wrap:wrap;gap:6px;align-items:center}.pry-pbar button{border:1px solid var(--line);background:var(--panel);color:var(--ink);border-radius:8px;padding:5px 10px;font:600 13px inherit;cursor:pointer}.pry-pbar button:hover{border-color:var(--accent)}.pry-pbar .sub{font-size:12.5px}
.pry-pidv{font-size:15.5px;line-height:1.6;background:color-mix(in srgb,var(--chip) 45%,var(--panel));border-radius:10px;padding:14px 18px;max-width:75ch}
.pry-pidv ul,.pry-pidv ol{margin:4px 0 8px;padding-left:22px}.pry-pidv li{margin:2px 0}.pry-pidv .md-chk{list-style:none;padding-left:2px}.pry-pidv .md-chk label{display:flex;gap:8px;align-items:flex-start;cursor:pointer}.pry-pidv .md-chk li.ok span{text-decoration:line-through;color:var(--muted)}
.pry-del{display:flex;gap:8px;align-items:center;flex-wrap:wrap;justify-content:flex-end}
@media (max-width:899px){.pry-k{grid-template-columns:1fr 1fr}.pry-np{grid-template-columns:1fr 1fr}.pry-np .btn{grid-column:1/-1}}
@media (max-width:560px){.pry-it{grid-template-columns:1fr 120px 30px}.pry-res{grid-template-columns:1fr}.pry-head h2{font-size:28px}.pry-tab{grid-template-columns:1fr}}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]) .pry-col{background:#1e2c42;color:#9cc0f0}:root:not([data-theme="light"]) .pry-es.e-enviado{background:#1e2c42;color:#9cc0f0}}
:root[data-theme="dark"] .pry-col,:root[data-theme="dark"] .pry-es.e-enviado{background:#1e2c42;color:#9cc0f0}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]) .pry-env{color:#9cc0f0}}:root[data-theme="dark"] .pry-env{color:#9cc0f0}
`;document.head.appendChild(css);
})();

(function(){
/* ============ Menú lateral (pantallas anchas): navegación, sub-secciones y avisos a la izquierda ============ */
const ICS={
 inicio:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/>',
 obra:'<rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/>',
 personal:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0113 0"/><circle cx="17.5" cy="9" r="2.5"/><path d="M16 14.5a5 5 0 016 5"/>',
 contratistas:'<path d="M4 15a8 8 0 0116 0v2H4z"/><path d="M9 10V7a3 3 0 016 0v3M2 17h20"/>',
 presupuesto:'<circle cx="12" cy="12" r="9"/><path d="M15 9.2c-.6-1-1.7-1.6-3-1.6-1.7 0-3 1-3 2.3s1.2 1.9 3 2.2 3 .9 3 2.3-1.3 2.3-3 2.3c-1.4 0-2.5-.6-3.1-1.7M12 6v1.6M12 16.7V18"/>',
 planos:'<path d="M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3z"/><path d="M9 3v15M15 6v15"/>',
 materiales:'<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M12 12l8-4.5M12 12v9M12 12L4 7.5"/>',
 proyectos:'<path d="M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><path d="M8 13h8M8 16.5h5"/>',
 tareas:'<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8l1.5 1.5L12 7M8 14l1.5 1.5L12 13M14 8.5h3M14 14.5h3"/>',
 gastos:'<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6M9 16h3"/>',
 planificacion:'<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M3 9h18M8 2v4M16 2v4M7 13h4M7 17h7M15 13l1.5 1.5L19 12"/>'};
const svg=k=>`<svg class="side-ic" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICS[k]||''}</svg>`;
const SUBS='main > .subnav-p, #cert-root > .subnav > .subnav-p, #pres-root > .subnav-p, #ped-root > .subnav-p, #lps-root > .subnav-p';
const ancho=()=>window.matchMedia('(min-width:900px)').matches;
const claveDe=b=>{const t=b.dataset.tab||'';if(t==='inicio')return 'inicio';if(t==='obra')return 'obra';if(t==='proyectos')return 'proyectos';if(['contratistas','presupuesto','planos','materiales','tareas','gastos','planificacion'].includes(t))return t;return 'personal'};
let pend=false;
function armar(){pend=false;const nav=document.querySelector('header.top nav.tabs');if(!nav)return;
  nav.querySelectorAll('button[data-tab]').forEach(b=>{if(!b.querySelector('.side-ic'))b.insertAdjacentHTML('afterbegin',svg(claveDe(b)))});
  const ini=nav.querySelector('button[data-tab="inicio"] .nl');if(ini){if(!ini.dataset.orig)ini.dataset.orig=ini.textContent;ini.textContent=ancho()?'Todas las obras':ini.dataset.orig}
  nav.querySelectorAll('.side-sub').forEach(x=>x.remove());
  if(!ancho())return;
  const act=nav.querySelector('button[aria-current="true"]');const orig=document.querySelector(SUBS);if(!act||!orig)return;
  const bs=[...orig.querySelectorAll('button.chip-p')];if(!bs.length)return;
  const box=document.createElement('div');box.className='side-sub';
  box.innerHTML=bs.map((b,i)=>`<button type="button" data-side="${i}" class="${b.dataset.lvl?'lvl'+b.dataset.lvl:''}" aria-current="${b.getAttribute('aria-pressed')==='true'}">${b.textContent.trim()}</button>`).join('');
  act.after(box)}
function pedir(){if(pend)return;pend=true;requestAnimationFrame(armar)}
window.LATERAL=pedir;
document.addEventListener('click',e=>{const b=e.target.closest('.side-sub [data-side]');if(!b)return;e.preventDefault();const orig=document.querySelector(SUBS);if(!orig)return;
  const t=[...orig.querySelectorAll('button.chip-p')][+b.dataset.side];if(t){t.click();window.scrollTo(0,0)}});
const obs=new MutationObserver(m=>{if(m.some(r=>!(r.target.closest&&r.target.closest('header.top'))))pedir()});
function vigilar(){const app=document.getElementById('app');if(app){obs.observe(app,{childList:true,subtree:true,attributes:true,attributeFilter:['aria-pressed']});pedir()}else setTimeout(vigilar,200)}
vigilar();window.addEventListener('resize',pedir);

const css=document.createElement('style');css.textContent=`
.side-ic{flex:none;opacity:.9;display:none}
@media (max-width:899px){#cert-root .subnav-p .solo-lateral{display:none}}
@media screen and (min-width:900px){
  .side-ic{display:block}
  body{padding-left:236px}
  header.top{position:fixed;top:0;left:0;bottom:0;width:236px;flex-direction:column;align-items:stretch;justify-content:flex-start;flex-wrap:nowrap;gap:18px;padding:20px 14px 130px;overflow-y:auto;z-index:40;border-right:1px solid rgb(255 255 255/.06)}
  header.top .brand b{font-size:21px}
  header.top .obra-sel{width:100%;margin-top:10px;padding:7px 8px}
  header.top nav.tabs{position:static;flex-direction:column;gap:2px;background:none;padding:0}
  header.top nav.tabs button{display:flex;align-items:center;gap:10px;width:100%;text-align:left;padding:9px 12px!important;font-size:15px!important;border-radius:10px;letter-spacing:.03em;flex:none!important}
  header.top nav.tabs button .ns{display:none!important}header.top nav.tabs button .nl{display:inline!important}
  header.top nav.tabs button:hover{opacity:1;background:rgb(255 255 255/.07)}
  header.top nav.tabs button[aria-current="true"]:hover{background:var(--accent)}
  .side-sub{display:flex;flex-direction:column;gap:1px;margin:4px 0 8px 22px;padding-left:12px;border-left:2px solid rgb(255 255 255/.12)}
  header.top nav.tabs .side-sub button{background:none;border:0;color:var(--bg);opacity:.65;text-align:left;padding:6px 10px!important;border-radius:8px;font-size:14px!important;cursor:pointer;font-family:var(--f-body);text-transform:none;letter-spacing:0;font-weight:500}
  header.top nav.tabs .side-sub button:hover{opacity:1;background:rgb(255 255 255/.07)}
  header.top nav.tabs .side-sub button[aria-current="true"]{opacity:1;color:var(--accent);font-weight:700;background:rgb(255 255 255/.07)}
  header.top .sesion{margin-top:auto;flex-direction:column;align-items:stretch;gap:6px;margin-left:0}
  header.top .sesion .sub{display:block!important;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  body>#app>.demo,#app .demo,#app .cli-banner{position:fixed;left:0;bottom:0;width:236px;z-index:41;text-align:left;justify-content:flex-start;font-size:12px;padding:10px 14px;line-height:1.35;flex-wrap:wrap}
  header.top nav.tabs .side-sub button.lvl1{font-weight:600;opacity:.85;margin-top:2px}
  header.top nav.tabs .side-sub button.lvl1[aria-current="true"]{color:var(--bg);background:rgb(255 255 255/.1)}
  header.top nav.tabs .side-sub button.lvl2{margin-left:14px;font-size:13.5px!important;border-left:2px solid rgb(255 255 255/.12);border-radius:0 8px 8px 0}
  header.top nav.tabs .side-sub button.lvl2[aria-current="true"]{border-left-color:var(--accent)}
  main > .subnav-p, #cert-root > .subnav > .subnav-p, #pres-root > .subnav-p, #ped-root > .subnav-p{display:none!important}
  #cert-root > .subnav{display:none!important}
  main{padding-top:20px}
}
@media print{body{padding-left:0!important}}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]) header.top{--bg:#e8ecea;--ink:#0f1312;background:#0f1312;color:#e8ecea}
  :root:not([data-theme="light"]) header.top .obra-sel option{color:#e8ecea;background:#1d2321}}
:root[data-theme="dark"] header.top{--bg:#e8ecea;--ink:#0f1312;background:#0f1312;color:#e8ecea}
`;document.head.appendChild(css);
})();

(function(){
/* ============ Cómputo de materiales: estimado (presupuesto × composiciones) vs pedido ============ */
const K={qj:'',soloSinJ:false,abiertoI:null,oid:undefined,cargando:false,pres:null,dat:null,comps:null,vista:'mat',abierto:null,q:'',filtro:'todos',cedit:null,soloSin:false};
const nz=t=>String(t??'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9/,.ø ]+/g,' ').replace(/\s+/g,' ').trim();
const q2=x=>{if(x==null||!isFinite(x))return '—';const r=Math.round(x*100)/100;const[a,b]=String(r).split('.');return gs(+a)+(b?','+b:'')};
const nud=u=>{u=nz(u).replace(/\.$/,'');if(/^(un|und|unid|unidad|unidades|u)$/.test(u))return 'un';if(/^(kg|kgs|kilo|kilos)$/.test(u))return 'kg';if(/^(m3|mts3)$/.test(u))return 'm3';if(/^(m2|mts2)$/.test(u))return 'm2';if(/^(ml|m|metro|metros|mts)$/.test(u))return 'ml';if(/^(lt|lts|litro|litros|l)$/.test(u))return 'lt';if(/^(tn|ton|tonelada)/.test(u))return 'tn';if(/^(bolsa|bolsas)$/.test(u))return 'bolsa';if(/^(gl|global)$/.test(u))return 'gl';return u||'un'};
/* nombres canónicos: agrupan lo que la composición y los pedidos llaman distinto */
const CANON=[
 [/cemento/,'Cemento','kg'],[/^cal\b|cal hidrat|cal tritur|cal viva/,'Cal','kg'],[/arena/,'Arena lavada','m3'],
 [/triturad/,'Piedra triturada',null],[/piedra bruta|pieda bruta|piedra br/,'Piedra bruta','m3'],
 [/hormigon elab|h ?210|h ?180|h ?250/,'Hormigón elaborado','m3'],[/ladrillo.*(12 ?x ?18|8 ?x ?18|hueco)/,'Ladrillo hueco','un'],[/ladrillo/,'Ladrillo común','un'],
 [/varilla/,'Varilla',null],[/alambre/,'Alambre de atar','kg'],[/clavo/,'Clavos','kg'],[/negrolin|asfalt/,'Negrolin / asfáltico','lt'],
 [/hidrofug|ceresita|betocem/,'Hidrófugo','lt'],[/membrana/,'Membrana',null],[/porcelanato|azulejo|ceramic/,'Porcelanato / cerámico','m2'],
 [/mezcla adhesiva|adhesivo/,'Mezcla adhesiva','kg'],[/pastina/,'Pastina','kg'],[/chapa/,'Chapa',null],[/puntal/,'Puntales','un'],[/liston|alfaj/,'Alfajías / listones','un'],
 [/malla/,'Malla',null],[/tejuel/,'Tejuelitas','un'],[/terciad/,'Madera terciada','un']];
function canon(desc,ud){const t=nz(desc);for(const[re,n,u]of CANON)if(re.test(t))return{nombre:n,ud:(ud&&String(ud).trim())?nud(ud):(u||'un')};return{nombre:String(desc).trim().replace(/\s+/g,' '),ud:nud(ud)}}
const clave=c=>nz(c.nombre)+'|'+c.ud;

/* ---------- sugerencia automática de composición por ítem ---------- */
const STOP=new Set('de del la el los las con para y en a al por sin o e un una cm m mts h tipo segun incluye obra obras trabajo trabajos general medida medidas sector'.split(' '));
const raiz=w=>w.replace(/(es|s)$/,'');
const toks=t=>nz(t).replace(/[^a-z ]/g,' ').split(' ').filter(w=>w.length>2&&!STOP.has(w)).map(raiz);
const CLAVES=['mamposteria','muro','zapata','viga','encadenado','columna','losa','escalera','tabique','revoque','azotada','contrapiso','carpeta','piso','zocalo','revestimiento','aislacion','cimiento','vallado','replanteo','obrador','cartel','techo','puerta','sello','envarillado','nivelacion','mocheta','porcelanato','ceramico','hueco','panderete'];
/* multiplicador según unidades: ml × sección, unidades × volumen, m² × espesor */
const dnum=x=>{const v=window.numES(x);return v==null?null:v};
function medidas(desc){const t=String(desc).toLowerCase().replace(/,/g,'.');
  const m=t.match(/(\d+(?:\.\d+)?)\s*m?\s*x\s*(\d+(?:\.\d+)?)(?:\s*m?\s*x\s*(\d+(?:\.\d+)?))?/);
  const p=t.match(/prof\w*\.?\s*(\d+(?:\.\d+)?)/);const e=t.match(/esp\w*\.?\s*(\d+(?:\.\d+)?)\s*(cm)?/);
  const aM=v=>v>3?v/100:v;
  return{a:m?aM(+m[1]):null,b:m?aM(+m[2]):null,c:m&&m[3]?aM(+m[3]):(p?aM(+p[1]):null),esp:e?(+e[1]>=1?+e[1]/100:+e[1]):null}}
function factorAuto(it,c){const ui=nud(it.unidad),uc=c.ud;
  if(uc==='gl')return{f:(ui==='gl'||ui==='un')?it.cant:1,nota:''};
  if(ui===uc)return{f:it.cant,nota:''};
  if(ui==='gl'&&it.cant===1&&uc!=='m3')return{f:null,nota:'el ítem es global: poné cuántos '+uc+' son'};
  const d=medidas(it.desc);
  if(uc==='m3'&&ui==='ml'&&d.a&&d.b)return{f:it.cant*d.a*d.b,nota:`${q2(it.cant)} ml × ${q2(d.a)} × ${q2(d.b)} m`};
  if(uc==='m3'&&ui==='un'&&d.a&&d.b&&d.c)return{f:it.cant*d.a*d.b*d.c,nota:`${q2(it.cant)} × ${q2(d.a)} × ${q2(d.b)} × ${q2(d.c)} m`};
  if(uc==='m3'&&ui==='m2'&&d.esp)return{f:it.cant*d.esp,nota:`${q2(it.cant)} m² × ${q2(d.esp)} m de espesor`};
  return{f:null,nota:`el ítem va en ${ui} y la composición en ${uc}: poné el multiplicador`}}
const NOMAT=/excavac|perfilad|relleno|compactac|limpieza|acarreo|alquiler|traslado|drenaje|tramafix|aislapol|pintura|desmonte|demolic|replanteo y|cartel/;
function sugerir(it,comps){if(NOMAT.test(nz(it.rubro+' '+it.desc))&&!/^(obrador|replanteo|vallado|cartel)/.test(nz(it.desc)))return null;const td=new Set(toks(it.desc));const ti=new Set([...td,...toks(it.rubro)]);let mejor=null,ms=0;const ui=nud(it.unidad);
  for(const c of comps){const tc=toks(c.nombre+' '+c.rubro);if(!tc.length)continue;let inter=0,clave=false;
    if(c.ud==='gl'&&ui!=='gl'&&ui!=='un')continue;
    tc.forEach(w=>{if(ti.has(w)){inter++;if(td.has(w)&&CLAVES.some(k=>raiz(k)===w))clave=true}});
    const s=inter/Math.sqrt(tc.length*Math.max(ti.size,1))+(clave?0.25:0);if(clave&&s>ms&&factorAuto(it,c).f!=null){ms=s;mejor=c}}
  return ms>=0.45?mejor:null}

async function cargar(oid){if(K.cargando)return;K.cargando=true;
  try{[K.pres,K.dat,K.comps]=await Promise.all([window.PDB.get(oid),window.CMB.get(oid),window.CMB.comps(oid)])}catch(e){toast('No se pudo leer el cómputo. ¿Ejecutaste el SQL 13?');K.pres=K.pres||null;K.dat=K.dat||{};K.comps=K.comps||[]}
  K.dat=Object.assign({asign:{},factor:{},manual:{},alias:{},conv:{}},K.dat||{});K.oid=oid;K.cargando=false;render()}
const guardar=()=>{if(K.dat)window.CMB.save(K.oid,K.dat).catch(()=>toast('No se pudo guardar el cómputo'))};
const compDe=id=>K.comps.find(c=>c.id===id);
function asignacion(it){const a=K.dat.asign[it.id];if(a==='-')return{c:null,auto:false,no:true};if(a)return{c:compDe(a)||null,auto:false};const s=sugerir(it,K.comps);return{c:s,auto:!!s}}

/* ---------- cálculo ---------- */
function calcular(pedidos){
  const M={};const add=(c,q,orig)=>{const k=clave(c);const m=M[k]=M[k]||{k,nombre:c.nombre,ud:c.ud,est:0,ped:0,de:[],pe:[],sinConv:[]};if(orig.est){m.est+=q;m.de.push(orig)}else{m.ped+=q;m.pe.push(orig)}};
  let conC=0,tot=0;const sinF=[];
  for(const it of (K.pres&&K.pres.items)||[]){if(!(it.cant>0))continue;tot++;const{c}=asignacion(it);if(!c)continue;conC++;
    const f=K.dat.factor[it.id]!=null?K.dat.factor[it.id]:factorAuto(it,c).f;if(f==null){sinF.push(it);conC--;continue}
    for(const m of c.mats){const cc=canon(m.mat,m.ud);add(cc,f*m.cant,{est:true,it,c,q:f*m.cant})}}
  Object.entries(K.dat.manual).forEach(([k,v])=>{if(M[k])M[k].manual=v});
  const sinV=[];
  for(const p of pedidos)for(const i of p.items||[]){if(!(i.cant>0))continue;const ak=nz(i.desc)+'|'+nud(i.ud);const al=K.dat.alias[ak];
    if(al==='-')continue;
    let k=al,c=null;if(!k){c=canon(i.desc,i.ud);k=clave(c);if(!M[k]){const alt=Object.values(M).find(m=>nz(m.nombre)===nz(c.nombre));if(alt)k=alt.k}}
    const m=M[k];if(!m){sinV.push({p,i,ak});continue}
    const uP=nud(i.ud);let f=1;if(uP!==m.ud){const cv=K.dat.conv[ak];if(cv!=null)f=cv;else{const kg=String(i.desc).match(/(\d+(?:[.,]\d+)?)\s*kg/i);
      f=m.ud==='kg'&&kg?window.numES(kg[1]):m.ud==='kg'&&/cemento/i.test(i.desc)&&/un|bolsa/.test(uP)?50:null}}
    if(f==null){m.sinConv.push({p,i,ak});continue}
    add({nombre:m.nombre,ud:m.ud},i.cant*f,{est:false,p,i,f,ak})}
  return{M:Object.values(M).sort((a,b)=>a.nombre.localeCompare(b.nombre)),sinV,conC,tot,sinF}}

/* ---------- vistas ---------- */
function vMateriales(R){
  const q=K.q.trim().toLowerCase();
  const est=m=>m.manual!=null?m.manual:m.est;
  const L=R.M.filter(m=>(!q||m.nombre.toLowerCase().includes(q))&&(K.filtro==='todos'||(K.filtro==='pasado'?m.ped>est(m)+1e-9&&est(m)>0:K.filtro==='pend'?m.ped<est(m)-1e-9:true)));
  const pasados=R.M.filter(m=>est(m)>0&&m.ped>est(m)*1.0001).length;
  return `
  <div class="kpis">
    <div class="kpi"><small>Ítems del presupuesto con composición</small><b>${R.conC} de ${R.tot}</b><em>${R.sinF.length?`<b style="color:var(--warn)">${R.sinF.length} sin multiplicador</b> · `:''}${R.tot-R.conC?`<button class="btn sm ghost" data-kact="vista" data-v="items" style="padding:0">asignar los que faltan →</button>`:'todos asignados'}</em></div>
    <div class="kpi"><small>Materiales estimados</small><b>${R.M.filter(m=>est(m)>0).length}</b><em>para toda la obra</em></div>
    <div class="kpi"><small>Pedidos por encima de lo estimado</small><b style="${pasados?'color:var(--bad)':''}">${pasados}</b><em>${R.sinV.length?R.sinV.length+' renglones de pedidos sin vincular':'todo vinculado'}</em></div>
  </div>
  <div class="bar between"><div class="subnav-p">${[['todos','Todos'],['pend','Falta pedir'],['pasado','Pedido de más']].map(([k,t])=>`<button class="chip-p" data-kact="filtro" data-f="${k}" aria-pressed="${K.filtro===k}">${t}</button>`).join('')}</div>
    <div class="bar"><input type="text" id="k-q" placeholder="Buscar material" value="${esc(K.q)}" style="width:180px"><button class="btn" data-kact="pdf">PDF</button></div></div>
  <div class="panel tw"><table class="k-tab"><thead><tr><th>Material</th><th>Ud.</th><th class="n">Estimado</th><th class="n">Pedido</th><th class="n">Saldo</th><th style="width:22%">Avance del pedido</th></tr></thead><tbody>
    ${L.map(m=>{const e=est(m),s=e-m.ped,pc=e>0?m.ped/e:null;const ab=K.abierto===m.k;
      return `<tr class="k-row ${pc!=null&&pc>1.0001?'k-over':''}" data-kact="abrir" data-k="${esc(m.k)}"><td><b>${esc(m.nombre)}</b>${m.manual!=null?' <span class="sub">(ajustado)</span>':''}${m.sinConv.length?' <span class="k-warn">falta conversión</span>':''}</td><td>${esc(m.ud)}</td>
        <td class="n">${e?q2(e):'—'}</td><td class="n">${m.ped?q2(m.ped):'—'}</td><td class="n ${s<0?'k-neg':''}">${e?q2(s):'—'}</td>
        <td>${pc==null?'<span class="sub">no estimado</span>':`<div class="k-bar"><i style="width:${Math.min(100,pc*100)}%" class="${pc>1.0001?'r':pc>0.9?'a':''}"></i></div><span class="sub num">${Math.round(pc*100)}%</span>`}</td></tr>
      ${ab?`<tr class="k-det"><td colspan="6">${detalle(m)}</td></tr>`:''}`}).join('')||`<tr><td colspan="6" class="sub">${R.M.length?'Ningún material coincide.':'Asigná composiciones a los ítems del presupuesto para calcular los materiales.'}</td></tr>`}
  </tbody></table></div>
  ${R.sinV.length?`<div class="panel"><div class="bar between" style="padding:10px 14px;border-bottom:1px solid var(--line)"><div><b>Renglones de pedidos sin vincular</b> <span class="sub">· elegí a qué material estimado corresponden, o "No cuenta" (alquileres, EPP, herramientas)</span></div></div>
    <div class="tw"><table><tbody>${R.sinV.slice(0,80).map(x=>`<tr><td class="num">N° ${esc(x.p.numero)}</td><td>${esc(x.i.desc)}</td><td class="n">${q2(x.i.cant)} ${esc(x.i.ud||'')}</td>
      <td><select data-kalias="${esc(x.ak)}"><option value="">Elegir material…</option><option value="-">No cuenta</option>${R.M.filter(m=>m.est>0).map(m=>`<option value="${esc(m.k)}">${esc(m.nombre)} (${esc(m.ud)})</option>`).join('')}</select></td></tr>`).join('')}</tbody></table></div>
    ${R.sinV.length>80?`<p class="sub" style="padding:0 14px 10px">y ${R.sinV.length-80} más…</p>`:''}</div>`:''}
  <p class="sub">Estimado = cantidad de cada ítem del presupuesto × materiales por unidad de su composición. Es aproximado: revisá las composiciones en la pestaña <b>Composiciones</b> y ajustá a mano cualquier material tocando su fila.</p>`}
function detalle(m){const e=m.manual!=null?m.manual:m.est;
  return `<div class="k-d">
    <div><b>De dónde sale el estimado</b>${m.de.length?`<ul>${m.de.slice(0,30).map(d=>`<li>${esc(d.it.n)} ${esc(d.it.desc.slice(0,60))} <span class="sub">· ${esc(d.c.nombre)}</span> → <b>${q2(d.q)} ${esc(m.ud)}</b></li>`).join('')}${m.de.length>30?'<li class="sub">…</li>':''}</ul>`:'<p class="sub">Sin ítems del presupuesto.</p>'}
      <label class="sub k-man">Ajustar estimado a mano <input type="text" inputmode="decimal" data-kman="${esc(m.k)}" value="${m.manual!=null?q2(m.manual):''}" placeholder="${q2(m.est)}"> ${esc(m.ud)} ${m.manual!=null?`<button class="btn sm ghost" data-kact="sinman" data-k="${esc(m.k)}">Volver al calculado</button>`:''}</label></div>
    <div><b>Pedidos que lo descuentan</b>${m.pe.length?`<ul>${m.pe.map(x=>`<li>N° ${esc(x.p.numero)} · ${esc(x.i.desc)} · ${q2(x.i.cant)} ${esc(x.i.ud||'')}${x.f!==1?` × ${q2(x.f)} = <b>${q2(x.i.cant*x.f)} ${esc(m.ud)}</b>`:''} <button class="btn sm ghost" data-kact="desvincular" data-a="${esc(x.ak)}" title="No contar este renglón">×</button></li>`).join('')}</ul>`:'<p class="sub">Todavía no se pidió.</p>'}
      ${m.sinConv.map(x=>`<label class="sub k-man">N° ${esc(x.p.numero)} · ${esc(x.i.desc)} (${q2(x.i.cant)} ${esc(x.i.ud)}): 1 ${esc(x.i.ud)} = <input type="text" inputmode="decimal" data-kconv="${esc(x.ak)}" placeholder="?"> ${esc(m.ud)}</label>`).join('')}
    </div></div>`}

/* ---------- justificar pedidos: cada renglón va a un ítem del presupuesto ---------- */
const itemsP=()=>((K.pres&&K.pres.items)||[]);
const itemDe=id=>itemsP().find(i=>i.id===id);
const nomItem=it=>it?`${it.n} ${it.desc}`:'';
function sugDestino(texto){const tt=new Set(toks(texto));if(!tt.size)return null;let mejor=null,ms=0;
  for(const it of itemsP()){const ti=toks(it.desc);if(!ti.length)continue;let inter=0;ti.forEach(w=>{if(tt.has(w))inter++});
    const s=inter/Math.sqrt(ti.length*tt.size);if(inter&&s>ms){ms=s;mejor=it}}
  return ms>=0.3?mejor:null}
const optItems=sel=>{let lr=null,h='';for(const it of itemsP()){if(it.rubro!==lr){if(lr!==null)h+='</optgroup>';h+=`<optgroup label="${esc(it.rubro)}">`;lr=it.rubro}
  h+=`<option value="${it.id}" ${it.id===sel?'selected':''}>${esc((it.n+' '+it.desc).slice(0,80))}</option>`}return h+(lr!==null?'</optgroup>':'')};
function vJustificar(){
  const P=(window.MATERIALES_PEDIDOS?window.MATERIALES_PEDIDOS():[]).slice().sort((a,b)=>(b.fecha||'').localeCompare(a.fecha||'')||(b.numero||0)-(a.numero||0));
  const tot=P.reduce((s,p)=>s+p.items.length,0),just=P.reduce((s,p)=>s+p.items.filter(i=>i.dest).length,0);
  const q=K.qj.trim().toLowerCase();
  const vis=P.filter(p=>(!K.soloSinJ||p.items.some(i=>!i.dest))&&(!q||String(p.numero).includes(q)||(p.ref||'').toLowerCase().includes(q)||p.items.some(i=>(i.desc||'').toLowerCase().includes(q))));
  return `<p class="sub" style="margin:0">Indicá para qué ítem del presupuesto fue cada pedido (por ejemplo: puntales y chapas → <b>Vallado perimetral</b>; tablas → <b>Encofrado de columnas</b>). Así cada ítem muestra lo que se estimó y lo que se pidió para él, aunque la madera de encofrado no esté en la composición.</p>
  <div class="kpis"><div class="kpi"><small>Renglones justificados</small><b>${just} de ${tot}</b><em>${tot-just?(tot-just)+' sin destino':'todo justificado'}</em></div></div>
  <div class="bar between"><label class="bar sub"><input type="checkbox" id="k-solosinj" ${K.soloSinJ?'checked':''}> Solo pedidos con renglones sin destino</label><input type="text" id="k-qj" placeholder="Buscar pedido o material" value="${esc(K.qj)}" style="width:220px"></div>
  ${vis.map(p=>{const sug=sugDestino(p.ref||'');const comun=p.items.length&&p.items.every(i=>i.dest&&i.dest===p.items[0].dest)?p.items[0].dest:'';
    return `<div class="panel k-jp"><div class="k-jh"><div><b>N° ${esc(p.numero)} · ${esc(p.ref||'Sin referencia')}</b> <span class="sub">${esc((p.fecha||'').split('-').reverse().join('/'))}</span></div>
      <label class="sub k-jall">Todo el pedido para: <select data-kjall="${p.id}"><option value="">— elegir ítem —</option>${sug&&!comun?`<option value="${sug.id}">★ Sugerido: ${esc(nomItem(sug).slice(0,70))}</option>`:''}<option value="-" ${comun==='-'?'selected':''}>Obra en general (sin ítem)</option>${optItems(comun)}</select></label></div>
      <table class="k-jt"><tbody>${p.items.map(i=>{const it=itemDe(i.dest);return `<tr class="${i.dest?'':'k-sinj'}"><td>${esc(i.desc)}</td><td class="n">${q2(i.cant)} ${esc(i.ud||'')}</td>
        <td><select data-kjp="${p.id}" data-kji="${i.id}"><option value="">Sin destino</option><option value="-" ${i.dest==='-'?'selected':''}>Obra en general</option>${optItems(i.dest)}</select></td></tr>`}).join('')}</tbody></table></div>`}).join('')||'<div class="panel" style="padding:16px">No hay pedidos para mostrar.</div>'}`}
function vPorItem(pedidos){
  const est={},ped={};
  for(const it of itemsP()){if(!(it.cant>0))continue;const{c}=asignacion(it);if(!c)continue;const f=K.dat.factor[it.id]!=null?K.dat.factor[it.id]:factorAuto(it,c).f;if(f==null)continue;
    for(const m of c.mats){const cc=canon(m.mat,m.ud);const k=clave(cc);(est[it.id]=est[it.id]||{})[k]=(est[it.id][k]||{nombre:cc.nombre,ud:cc.ud,q:0});est[it.id][k].q+=f*m.cant}}
  for(const p of pedidos)for(const i of p.items||[]){if(!i.dest||i.dest==='-')continue;(ped[i.dest]=ped[i.dest]||[]).push({p,i})}
  const ids=itemsP().filter(it=>est[it.id]||ped[it.id]);
  const gen=pedidos.flatMap(p=>(p.items||[]).filter(i=>i.dest==='-').map(i=>({p,i})));
  return `<p class="sub" style="margin:0">Por cada ítem del presupuesto: materiales estimados y los pedidos que justificaste para él (en <b>Justificar pedidos</b>).</p>
  ${ids.map(it=>{const E=est[it.id]||{},J=ped[it.id]||[];const ab=K.abiertoI===it.id;
    const usados=new Set();const filas=Object.entries(E).map(([k,e])=>{const js=J.filter(x=>{const cc=canon(x.i.desc,x.i.ud);return nz(cc.nombre)===nz(e.nombre)});js.forEach(x=>usados.add(x));
      let pq=0,sinc=false;js.forEach(x=>{const u=nud(x.i.ud);if(u===e.ud)pq+=x.i.cant;else{const cv=K.dat.conv[nz(x.i.desc)+'|'+u];const kg=String(x.i.desc).match(/(\d+(?:[.,]\d+)?)\s*kg/i);const f=cv!=null?cv:(e.ud==='kg'&&kg?window.numES(kg[1]):e.ud==='kg'&&/cemento/i.test(x.i.desc)?50:null);if(f==null)sinc=true;else pq+=x.i.cant*f}});
      return `<tr><td>${esc(e.nombre)}</td><td>${esc(e.ud)}</td><td class="n">${q2(e.q)}</td><td class="n">${pq?q2(pq):'—'}${sinc?' <span class="k-warn">conv.</span>':''}</td><td class="n ${e.q-pq<0?'k-neg':''}">${q2(e.q-pq)}</td></tr>`}).join('');
    const otros=J.filter(x=>!usados.has(x));
    return `<div class="panel k-pi"><button class="k-pih" data-kact="abrirI" data-id="${it.id}"><span><b>${esc(it.n)} ${esc(it.desc)}</b><span class="sub"> · ${q2(it.cant)} ${esc(it.unidad)}</span></span><span class="sub">${Object.keys(E).length} estimado${Object.keys(E).length===1?'':'s'} · ${J.length} pedido${J.length===1?'':'s'} ${ab?'▲':'▼'}</span></button>
      ${ab?`${filas?`<div class="tw"><table><thead><tr><th>Material estimado</th><th>Ud.</th><th class="n">Estimado</th><th class="n">Pedido</th><th class="n">Saldo</th></tr></thead><tbody>${filas}</tbody></table></div>`:''}
        ${otros.length?`<div style="padding:8px 14px"><b class="sub">Otros pedidos para este ítem</b><ul class="k-ul">${otros.map(x=>`<li>N° ${esc(x.p.numero)} · ${esc(x.i.desc)} · ${q2(x.i.cant)} ${esc(x.i.ud||'')}</li>`).join('')}</ul></div>`:''}`:''}</div>`}).join('')||'<div class="panel" style="padding:16px">Todavía no hay ítems con estimado o pedidos justificados.</div>'}
  ${gen.length?`<div class="panel k-pi"><button class="k-pih" data-kact="abrirI" data-id="-"><span><b>Obra en general</b></span><span class="sub">${gen.length} renglones ${K.abiertoI==='-'?'▲':'▼'}</span></button>${K.abiertoI==='-'?`<ul class="k-ul" style="padding:8px 30px">${gen.map(x=>`<li>N° ${esc(x.p.numero)} · ${esc(x.i.desc)} · ${q2(x.i.cant)} ${esc(x.i.ud||'')}</li>`).join('')}</ul>`:''}</div>`:''}`}

function vItems(){
  const its=((K.pres&&K.pres.items)||[]).filter(i=>i.cant>0);let lr=null;const rows=[];
  for(const it of its){const a=asignacion(it);if(K.soloSin&&(a.c||a.no))continue;
    if(it.rubro!==lr){rows.push(`<tr class="rubro"><td colspan="5">${esc(it.rubro)}</td></tr>`);lr=it.rubro}
    const f=K.dat.factor[it.id];
    rows.push(`<tr><td class="num">${esc(it.n)}</td><td class="desc">${esc(it.desc)}</td><td class="n">${q2(it.cant)} ${esc(it.unidad)}</td>
      <td><select data-kasig="${it.id}" class="${a.auto?'k-auto':''}"><option value="">${a.auto?'':'Sin composición'}</option><option value="-" ${a.no?'selected':''}>No lleva materiales</option>${K.comps.map(c=>`<option value="${c.id}" ${a.c&&a.c.id===c.id?'selected':''}>${esc(c.rubro)} · ${esc(c.nombre)}</option>`).join('')}</select>${a.auto?' <span class="k-sug">sugerido</span>':''}</td>
      <td>${a.c?(()=>{const fa=factorAuto(it,a.c);return `<input type="text" inputmode="decimal" class="k-f ${fa.f==null&&f==null?'k-falta':''}" data-kfac="${it.id}" value="${f!=null?q2(f):''}" placeholder="${fa.f!=null?q2(fa.f):'?'}"> <span class="sub k-nota">${f!=null?'a mano':esc(fa.nota)} ${a.c.ud!=='gl'?esc(a.c.ud):''}</span>`})():''}</td></tr>`)}
  return `<div class="bar between"><p class="sub" style="margin:0">Cada ítem del presupuesto toma los materiales de una <b>composición</b> (lo que lleva 1 m², 1 m³, etc.). Las marcadas <span class="k-sug">sugerido</span> las eligió la app por el nombre: revisalas. El multiplicador es la cantidad del ítem; cambialo solo si hace falta.</p>
    <label class="bar sub"><input type="checkbox" id="k-solosin" ${K.soloSin?'checked':''}> Solo sin composición</label></div>
  <p class="sub" style="margin:0">El <b>multiplicador</b> pasa la cantidad del ítem a la unidad de la composición. La app lo calcula sola cuando puede (por ejemplo, encadenado en ml × la sección 0,30 × 0,15 que dice la descripción). Si queda en rojo, escribilo vos.</p>
  <div class="panel tw"><table><thead><tr><th>N°</th><th>Ítem</th><th class="n">Cantidad</th><th>Composición</th><th>Multiplicador</th></tr></thead><tbody>${rows.join('')||'<tr><td colspan="5" class="sub">No hay ítems.</td></tr>'}</tbody></table></div>`}
function vComps(){const c=K.cedit;
  return `<p class="sub" style="margin:0">Composiciones de esta obra (cada obra tiene las suyas: lo que cambies acá no afecta a otras obras). Arrancan con tu planilla "Composición Unitaria de Gastos"; podés corregirlas o crear nuevas.</p>
  ${c?`<form class="panel k-cf" id="k-cf"><div class="form" style="padding:0"><label>Rubro<input type="text" name="rubro" value="${esc(c.rubro||'')}"></label><label class="wide">Nombre<input type="text" name="nombre" value="${esc(c.nombre||'')}" required></label>
      <label>Materiales por<select name="ud">${['m2','m3','ml','un','gl'].map(u=>`<option ${u===c.ud?'selected':''}>${u}</option>`).join('')}</select></label></div>
    <table class="k-cm"><thead><tr><th>Material</th><th>Cantidad</th><th>Unidad</th><th></th></tr></thead><tbody>${c.mats.map((m,k)=>`<tr><td><input type="text" data-kcm="mat" data-i="${k}" value="${esc(m.mat)}"></td><td><input type="text" inputmode="decimal" data-kcm="cant" data-i="${k}" value="${q2(m.cant)}"></td><td><input type="text" data-kcm="ud" data-i="${k}" value="${esc(m.ud)}" style="width:70px"></td><td><button type="button" class="btn sm ghost" data-kact="cmquitar" data-i="${k}">×</button></td></tr>`).join('')}</tbody></table>
    <div class="bar"><button type="button" class="btn sm" data-kact="cmagregar">+ Material</button><button class="btn primary">Guardar composición</button><button type="button" class="btn ghost" data-kact="cancomp">Cancelar</button>
      ${c.id&&K.comps.some(x=>x.id===c.id)?(K.cdel===c.id?`<button type="button" class="btn" style="color:var(--bad)" data-kact="delcomp">¿Borrar?</button>`:`<button type="button" class="btn ghost" data-kact="confcomp">Borrar</button>`):''}</div></form>`
    :`<button class="btn primary" data-kact="nuevacomp" style="align-self:flex-start">+ Nueva composición</button>`}
  <div class="k-cgrid">${K.comps.map(x=>`<button class="panel k-cc" data-kact="editcomp" data-id="${x.id}"><span class="sub">${esc(x.rubro)} · por ${esc(x.ud)}</span><b>${esc(x.nombre)}</b><span class="sub">${x.mats.map(m=>`${esc(m.mat)} ${q2(m.cant)} ${esc(m.ud)}`).join(' · ')}</span></button>`).join('')}</div>`}

function render(){
  const root=document.getElementById('cmp-root');if(!root)return;const o=window.ASIS_OBRA&&window.ASIS_OBRA();const oid=o?o.id:null;
  if(oid!==K.oid){root.innerHTML='<p class="sub">Calculando materiales…</p>';cargar(oid);return}
  if(!K.pres||!(K.pres.items||[]).length){root.innerHTML='<div class="panel" style="padding:16px">Esta obra todavía no tiene presupuesto. Cargalo en <b>Presupuesto</b> (podés subir tu Excel) y acá se calculan los materiales de toda la obra.</div>';return}
  const foco=document.activeElement&&document.activeElement.id;
  const R=calcular(window.MATERIALES_PEDIDOS?window.MATERIALES_PEDIDOS():[]);K.ultimo=R;
  root.innerHTML=`<div class="bar between"><div><h2>Estimado vs pedido</h2><div class="sub">${esc(o.nombre)} · materiales de toda la obra según el presupuesto, descontando lo ya pedido</div></div></div>
    <div class="subnav-p">${[['mat','Materiales'],['just','Justificar pedidos'],['poritem','Por ítem'],['items','Composición por ítem'],['comps','Composiciones']].map(([k,t])=>`<button class="chip-p" data-kact="vista" data-v="${k}" aria-pressed="${K.vista===k}">${t}</button>`).join('')}</div>
    ${K.vista==='items'?vItems():K.vista==='comps'?vComps():K.vista==='just'?vJustificar():K.vista==='poritem'?vPorItem(window.MATERIALES_PEDIDOS?window.MATERIALES_PEDIDOS():[]):vMateriales(R)}`;
  if(foco){const el=document.getElementById(foco);if(el&&root.contains(el)){el.focus();if(el.setSelectionRange&&el.type==='text')el.setSelectionRange(el.value.length,el.value.length)}}}
window.DEST_NOMBRE=id=>id==='-'?'obra en general':(()=>{const it=itemDe(id);return it?(it.n+' '+it.desc).slice(0,50):''})();
window.COMPUTO={mount:render,reset:()=>{K.oid=undefined}};

function pdf(){if(!PDFK.ok())return;const o=window.ASIS_OBRA()||{};const R=K.ultimo;const doc=PDFK.nuevo('portrait');
  let y=PDFK.titulo(doc,'MATERIALES: ESTIMADO VS PEDIDO',[['Obra:',o.nombre],['Al:',new Date().toLocaleDateString('es-PY')],['Ítems con composición:',R.conC+' de '+R.tot]]);
  PDFK.tabla(doc,{startY:y,head:[['Material','Ud.','Estimado','Pedido','Saldo','%']],body:R.M.filter(m=>(m.manual??m.est)>0||m.ped>0).map(m=>{const e=m.manual??m.est;return[m.nombre,m.ud,e?q2(e):'—',m.ped?q2(m.ped):'—',e?q2(e-m.ped):'—',e?Math.round(m.ped/e*100)+'%':'']}),
    columnStyles:{1:{cellWidth:14},2:{halign:'right',cellWidth:26},3:{halign:'right',cellWidth:26},4:{halign:'right',cellWidth:26},5:{halign:'right',cellWidth:14}},
    didParseCell:d=>{if(d.section==='body'&&d.column.index===4&&String(d.cell.raw).startsWith('-'))d.cell.styles.textColor=[180,30,30]}});
  PDFK.cerrar(doc,`Materiales_estimado_vs_pedido_${o.nombre||''}`)}

const dentro=e=>{const r=document.getElementById('cmp-root');return r&&r.contains(e.target)};
document.addEventListener('click',async e=>{
  if(!dentro(e))return;const t=e.target.closest('[data-kact]');if(!t)return;const a=t.dataset.kact;
  if(e.target.closest('input,select,label')&&a==='abrir')return;
  if(a==='vista'){K.vista=t.dataset.v;K.cedit=null;return render()}
  if(a==='filtro'){K.filtro=t.dataset.f;return render()}
  if(a==='abrirI'){K.abiertoI=K.abiertoI===t.dataset.id?null:t.dataset.id;return render()}
  if(a==='abrir'){K.abierto=K.abierto===t.dataset.k?null:t.dataset.k;return render()}
  if(a==='sinman'){delete K.dat.manual[t.dataset.k];guardar();return render()}
  if(a==='desvincular'){K.dat.alias[t.dataset.a]='-';guardar();toast('Ese renglón ya no se descuenta');return render()}
  if(a==='pdf')return pdf();
  if(a==='nuevacomp'){K.cedit={rubro:'',nombre:'',ud:'m2',mats:[{mat:'',cant:0,ud:'kg'}]};return render()}
  if(a==='editcomp'){const c=K.comps.find(x=>x.id===t.dataset.id);K.cedit=JSON.parse(JSON.stringify(c));K.cdel=null;render();window.scrollTo(0,0);return}
  if(a==='cancomp'){K.cedit=null;return render()}
  if(a==='cmagregar'){K.cedit.mats.push({mat:'',cant:0,ud:'kg'});return render()}
  if(a==='cmquitar'){K.cedit.mats.splice(+t.dataset.i,1);return render()}
  if(a==='confcomp'){K.cdel=K.cedit.id;return render()}
  if(a==='delcomp'){try{await window.CMB.delComp(K.oid,K.cedit.id);K.comps=K.comps.filter(x=>x.id!==K.cedit.id);K.cedit=null;render();toast('Composición borrada')}catch(err){toast('No se pudo borrar')}return}
});
document.addEventListener('change',e=>{
  if(!dentro(e))return;const t=e.target;
  if(t.dataset.kjall){const p=(window.MATERIALES_PEDIDOS()||[]).find(x=>x.id===t.dataset.kjall);if(!p||!t.value)return;p.items.forEach(i=>i.dest=t.value);window.MDB.save(p).catch(()=>toast('No se pudo guardar'));toast(`Pedido N° ${p.numero} justificado`);return render()}
  if(t.dataset.kjp){const p=(window.MATERIALES_PEDIDOS()||[]).find(x=>x.id===t.dataset.kjp);const i=p&&p.items.find(x=>x.id===t.dataset.kji);if(!i)return;if(t.value)i.dest=t.value;else delete i.dest;window.MDB.save(p).catch(()=>toast('No se pudo guardar'));return render()}
  if(t.id==='k-solosinj'){K.soloSinJ=t.checked;return render()}
  if(t.dataset.kasig){if(t.value)K.dat.asign[t.dataset.kasig]=t.value;else delete K.dat.asign[t.dataset.kasig];delete K.dat.factor[t.dataset.kasig];guardar();return render()}
  if(t.dataset.kfac){const v=window.numES(t.value);if(v==null)delete K.dat.factor[t.dataset.kfac];else K.dat.factor[t.dataset.kfac]=v;guardar();return render()}
  if(t.dataset.kalias){if(t.value)K.dat.alias[t.dataset.kalias]=t.value;guardar();return render()}
  if(t.dataset.kman){const v=window.numES(t.value);if(v==null)delete K.dat.manual[t.dataset.kman];else K.dat.manual[t.dataset.kman]=v;guardar();return render()}
  if(t.dataset.kconv){const v=window.numES(t.value);if(v!=null&&v>0){K.dat.conv[t.dataset.kconv]=v;guardar();render()}return}
  if(t.id==='k-solosin'){K.soloSin=t.checked;return render()}
});
document.addEventListener('input',e=>{if(!dentro(e))return;const t=e.target;
  if(t.id==='k-q'){K.q=t.value;return render()}
  if(t.id==='k-qj'){K.qj=t.value;return render()}
  if(t.dataset.kcm&&K.cedit){const m=K.cedit.mats[+t.dataset.i];m[t.dataset.kcm]=t.dataset.kcm==='cant'?(window.numES(t.value)||0):t.value}});
document.addEventListener('submit',async e=>{if(!dentro(e))return;e.preventDefault();e.stopImmediatePropagation();const f=e.target;if(f.id!=='k-cf')return;
  const fd=Object.fromEntries(new FormData(f));const c={...K.cedit,rubro:fd.rubro.trim(),nombre:fd.nombre.trim(),ud:fd.ud,mats:K.cedit.mats.filter(m=>m.mat.trim()&&m.cant>0).map(m=>({mat:m.mat.trim(),cant:m.cant,ud:m.ud.trim()||'un'}))};
  if(!c.nombre)return toast('Poné un nombre');if(!c.mats.length)return toast('Agregá al menos un material');if(!c.id)c.id=crypto.randomUUID?crypto.randomUUID():'c'+Date.now();
  c.obra_id=K.oid;try{await window.CMB.saveComp(c)}catch(err){return toast('No se pudo guardar. ¿Ejecutaste el SQL 13?')}
  const i=K.comps.findIndex(x=>x.id===c.id);if(i>=0)K.comps[i]=c;else K.comps.push(c);K.cedit=null;render();toast('Composición guardada')},true);

const css=document.createElement('style');css.textContent=`
#cmp-root{display:flex;flex-direction:column;gap:12px}
#cmp-root .btn.sm{padding:4px 9px;font-size:12.5px}
.k-row{cursor:pointer}.k-row:hover td{background:color-mix(in srgb,var(--accent) 6%,transparent)}
.k-over td{background:var(--bad-bg)}.k-neg{color:var(--bad);font-weight:700}
.k-bar{display:inline-block;width:calc(100% - 44px);height:7px;background:var(--chip);border-radius:9px;overflow:hidden;vertical-align:middle;margin-right:6px}
.k-bar i{display:block;height:100%;background:var(--ok)}.k-bar i.a{background:var(--warn)}.k-bar i.r{background:var(--bad)}
.k-warn{font-size:11px;background:var(--warn-bg);color:var(--warn);border-radius:99px;padding:1px 7px;font-weight:600}
.k-det td{background:color-mix(in srgb,var(--accent) 5%,var(--panel));white-space:normal}
.k-d{display:grid;grid-template-columns:1fr 1fr;gap:16px;padding:6px 2px}.k-d ul{margin:6px 0;padding-left:18px;font-size:13px;display:flex;flex-direction:column;gap:2px}
.k-man{display:flex;gap:6px;align-items:center;flex-wrap:wrap;margin-top:6px}.k-man input{width:110px}
.k-sug{font-size:11px;background:var(--warn-bg);color:var(--warn);border-radius:99px;padding:1px 7px;font-weight:600}
select.k-auto{border-color:var(--warn)}.k-f{width:90px}.k-falta{border-color:var(--bad)!important;background:var(--bad-bg)}.k-nota{font-size:12px}
#cmp-root td select{max-width:340px}
.k-cgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:8px}
.k-cc{display:flex;flex-direction:column;gap:3px;text-align:left;padding:10px 12px;cursor:pointer}.k-cc:hover{border-color:var(--muted)}
.k-cf{padding:14px;display:flex;flex-direction:column;gap:10px}.k-cm{width:100%}.k-cm input{width:100%}
.k-jp{overflow:hidden}.k-jh{display:flex;justify-content:space-between;gap:10px;align-items:center;flex-wrap:wrap;padding:10px 14px;border-bottom:1px solid var(--line);background:var(--chip)}
.k-jall{display:flex;gap:6px;align-items:center}.k-jall select{max-width:420px}
.k-jt{width:100%}.k-jt td{padding:6px 14px;border-top:1px solid var(--line);white-space:normal}.k-jt select{max-width:420px;width:100%}.k-sinj td:first-child{border-left:3px solid var(--warn)}
.k-pi{overflow:hidden}.k-pih{display:flex;justify-content:space-between;gap:10px;align-items:center;width:100%;padding:10px 14px;background:none;border:0;text-align:left;cursor:pointer}
.k-ul{margin:4px 0;padding-left:18px;font-size:13px}
@media (max-width:760px){.k-jt td{display:block;border-top:0}.k-jt tr{border-top:1px solid var(--line);display:block;padding:4px 0}.k-jall{flex-direction:column;align-items:stretch;width:100%}}
@media (max-width:760px){.k-d{grid-template-columns:1fr}#k-q{width:100%!important}}
`;document.head.appendChild(css);
})();

(function(){
/* ============ OT: orden de trabajo del personal que ingresa a obra ============ */
const OT_LOGO_DEF="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAdQAAACBCAIAAAD2cdzLAAAdW0lEQVR42u2de1gVx9nAFwMmII4XRImKUQhIisQbqKGpIERiiDHGkketJjGmj+KlRvs0NSZo8xipokmxaTVGI6bFVmPwFrWJglarhthEvN9Ao3BQEEFwYoCoyPfHtvttz9ndmZ2d3bPn8P7+Omd2dvYyu+/OvPNefJqbmwUAAADAWlrBLQAAAADhCwAAAMIXAAAAAOELAAAAwhcAAAAA4QsAAADCFwAAAPAG4dvU1JSTk4MQun//PvQZAABegI/NnSwQQk4lGGPoNgAAYORrIoMGDYIeAgAAhK/VrFq1CnoIAACvxPPUDqWlpR06dICeAwAARr6W8tFHH0G3AQAAI1+rR74CrLkBAAAjXwAAAMALhW///v2hkwAAAOGrG4QQQmjWrFlsu2dlZUEnAQDgfZio8z18+PAzzzwj/b106VJwcDCb+HYqKS4uDgkJgc4DAABGvs706dNHLnkFQQgPD+fVeH5+vt5dqqqqrly5Av0NAICXj3wVrRQEJkMF16ZOnDjRq1cv5ka+/vrrn/zkJ9D3AAB44cj3wQcfVCz/zW9+Y0T4xsbG1tTU6JW8/fr1k/8dMmSI2rcBAADAs0e+GoPfW7du+fj4WHmRYCwMAEBLGflqSLd27dpZeYWKUSgfeOAB6HsAALxT+AqC4LTmJtGlSxfLrrBjx46uhbW1tdD3AAB4rfD99NNPFcsbGhouXLjA1ub58+dHjx5tcOQLAADgXnzNPgDGWFHlGhcXR691bWxs7Ny5s7wEIUSz+65du1wLY2JioOMBAHAvVgTWuXHjhpqRL6X8ZV4xg6U2AADsiRWxHYKDgwcMGKC4KTo6mqYFXXoGAAAAEL7/Yf/+/YrlDofjzp07xN3fe+89hoPGxcW5Fubm5kKvAwDgdiyN52vE7c113y1btjz11FN6Dwc6BwAAWtDIV2Tbtm26hLI26enpGlvByAEAABC+/yEpKUlt07x58/S2VlVVpbG1ffv2roUOhwO6HAAAO+CGNEJq49za2loNxzO9OgTQOQAAACPf/+HmzZuK5RxzEhcXF7sWRkREQH8DANByha+vr292drbipk6dOqntdebMGfpDxMbGuhYePXoU+hsAAI8UvmJOoK+++srgUV977TXF8jt37hw4cEBxU2hoqGvh6dOnoQsBAPBy4StpUUeMGIEQqqioMHJgNfXrc889R9/IZ5995lqYkJDgWpiXlwedDQCAfaBdcGtublYMBelwOJhDRN65c0dNz6AomhXX0I4fPy4IwkMPPdS+ffuAgAABltoAAPAm4attiltZWSkKPr307t1bcQSdmpq6ceNGeYlGgAgjA20AAAAPFr4ibCkqtN3eNmzYMHXqVIMXWVJSYmUEYQAAAEuFL/MA04KMau3bty8rK+PY4DvvvLN8+XIaP7qUlBQLNM7z5s1bsWIFZWV/f3+Hw9G6dWuNOmzxNIzDkOVPEISYmBhFp5vm5uZhw4apxZXWywsvvKC42tzc3Lxy5cq0tDQjjZ8+ffrWrVsaFfr37689vxwzZowFHbRlyxa1TQUFBePGjdObJkYSQT4+PjNnzpw/f771T119fX3Pnj3Fc4iNjRVTUB4+fFg8vfDw8MLCQrcJX0EQ9uzZQ3y8vvvuOw1zMTXKy8utSSe8aNGiWbNmGWkhLCysurqabd9evXqdOHGC7xUdOXJk+PDhRloYMWLEpk2b3PJF5PX9Jp5qTEyM+CIZRPtAAQEBlZWVzI0/88wzxJPUvjnWdJlezyYjdOjQobS01IKLojlz7qpLHdYOKSkpGONf/epXGnUYJK8gCN27d2/btq0FtzgjI4P5+RDN7JglryAIly9fRgh1796dy7VUVFQghAxKXkEQvvzyS4RQUFCQh87daDr01KlT1oyezp49a177nttHzNTW1orv3fTp0807ilrAWyfu3bvnNuErkpmZiTFWNOcaO3as64tB+cRcvXrVytdVV5AHsfs5DhwQQnPmzDGoRenduzfHe3L37l2EkFO6EG8iJyfHgqMMGTJEAExg/fr1CKGsrCwzGr948SJNNcVskJYKX5EdO3ZgjJ0iOq5Zs0b+V3yTxbeaKLwULXbNIzo6+ne/+x2x2ty5c02ayq1du9bIGNykmG2NjY2e9U4qhk9SZPbs2fYZiQNsZGZmcr+9JSUl7rocQ+7FW7ZswRhPmDBB8evh9CYjhNRelddff13N5808srOzFy5cqK1C+fDDD81+Ue/evQvvNjO6PkI3btyw5qzAtMaDPm8DBw6kr9y/f3+7CF+RDz/8EGPsmuBS8VVBCDkF0CksLFy3bp1belFjQR8hRJNiwzhBQUGUsx4LJO+5c+c86CWkzEElYcROXBcNDQ0GLR8Aew5BLl26ZC/hq5empiaEUHBwsPj36aefdlcXTpw40Q5dO2DAAJpOtWBy0K1bNw96A+0cnXnPnj26QkEBbpG/DN65HONztXLXvfvxxx+ZF7Li4uKqq6uxC8XFxY888ghlI8HBwStXrlQcilp/N2imM2arxZ944gkPevcmTZrEsJdieCa4nx5KfHy8wRYYopkPGzaM1/n7mnRfMMbh4eHctWwVFRVt2rRR2xoSEiIaFdXV1fXo0UOjnbCwMDEohBMzZ87Uq4QVBGHo0KGTJ0/u06dPZGRkU1PT+vXrs7KyysvL9X7JNQwJv//+e8p23nzzzbfeekujQnJy8jfffONavnv3bqcedK0jBkqOjIyUSs6fP799+/bMzEzi88D3SdAw9ddA24vBjNGZrfzaKU9GHg5b7GupRN71vE7g+vXrmZmZe/bsuXbtmq7WDAY1ZA5K09DQ4O/vb7w7TM9kERMTw8VMOisra9q0abp2OXfu3ODBg13LMzMz1ayVdY3Ev/jii5/+9KccJ0e+vr5qkeaHDx9+5MgR7d3Dw8OPHTtGf7hHHnmktrbWuHxsaGggLjHxlUGfffYZsxJm5MiRf//7362c6lJeO9HJIigo6PLly0ZOz+wvAa8TSEhIoHyS+/Xr969//ct6xQWXO2lRGqGoqCi9nzVel9q+fXv5mjgX/5zc3Nznn3/ejG6+ceOG6NrI0ALbXRIHwtu3b2eeT1kvfA3q+5hPhvm4NEcE4ct2t9kuyuC8nMudtEjne/78edG5wPrrrKurkxb3NJqiN1rCGOuSvLouQTpVyybUe/fuxRhz1GSZjXbiVJq7fejQIYvP+fe//70AuEPAaYxyNLY++uij2rs//vjjHiN8RcrLyzHG2vFczOiAS5cuhYSEaDdFaa7PfD4YY8qQbwxKZ0EQGOLJeSjEF4NIamqqxee8ZMkSi9XN3gHNTWMwVF20aJF2haKiIm0xdeXKFQ8TviL04RGWLl3K66CKKTUt/hRTvn4t0IWfI2IQANHxx1ZYaWjhNdAMKZYtW6a3WRrBQhRTH3/8secJX/qPRnp6ujWn9Ic//IFYZ9u2bXaeSbUQzzfiZS5ZskQQBKJroltuF3gnMjBo0CDifFrvPJjLQO3Xv/615wnfvn37uldOufLOO+8Q6yQlJVk2AmKbojKbzngNvr7/bzrJxRiIO07unQCRgoICvg0SbepDQkLEH8QYvkaMCNwjfK2xr+ALszmLKzSOT64CmkYX0dzcjBDy4sACRG2v3FDv+vXr2pUt8zaW09TURLSJBtzI5MmTpd9E//WoqCgPE740fP7555YdiyaGQ79+/dx7Q+jjPzQ0NIiug+3atXv11Ve96cUg2jnowrI4O05kZWVZEzbEO2DzplGDuK6+fPly+V9T3RRtKnwTExMtO5a2P5gZ7Nu3T+8uelOziAPhzZs3o//Sp08fj34J//jHP2pXWLBggVPJ1q1btXd5/fXX3XItbDkHjIMMoOgVaQF8Q5rojcXq5PbpipHlcV+Nfmohn9bVq1drV0hOTuZ7xNjYWIa9zp49ayTZUllZmdSno0eP/utf/+pZ3URM7eWa/I3YcevWrSPKdF188sknlEEn7OZ5bFuampq0K9DHhCROBOUOn5SwGYZqjXy//fZb6HUJ4+mTudC9e3dei0jbtm0ThzNuSVZoBl27dlUsJ6qJa2pq+J4JvUiVFnYAI0PAf/7zn5Stbd68mWF+SczLFxMTw1P4undNlj4ymTXYJzcMcRGJYS6PEJIvMnjoS3j+/HnF8qKiIu0de/Xqxf1sKeVvfX09W6rmFgJf5QxR15ebm6tYrp0xWhAE5tg1raCPifzwww/2ORmMsXEXLyfy8vJasgmqGeY3lLaiq1evVgul1JIpLy/nns1g9OjR2hU0YgZ88MEH2vuyrcu1sqG4sZsjpjW5b+kpKioy4xbZVv4SQ7xXVFRobCU69ZhhHx0SEvKzn/2MpmbPnj1B2oocOnQoNDQUIUS/tkEM9UcpUrQVekQ9Plvg/FYWDPj1UldXZ6tngrhobj0+Pj5i/PiWIH+JsYw1QjwLJiSdpWTXrl2e/tkzFVeDitTUVL2jiscee4ymGtGzybhCb9y4cXp3UbZ26Nq1a3Fx8UcffWTGTX///fc96ynZsGGDSbeCixZCEITCwkJe2Zg6d+7M15zWIPv379euoBaaWc5LL72kptET6dGjR1lZmRm9QylYEULE2NCA4sNv2bG0u/If//iH7iGU9f5m5oWmZSM7O5uYRp7v+WzduvWVV14x6YiJiYnEVSa+hzY1ni+vELFc2iE28sknn4wZM8akga2XxfM1eFvS09MpA2916tRJW31cUFBAjCBBc8L5+fmK2Rv0qR3czvbt2y07Fs3QiS9EyWtwqCgltWPTJ3Jf0GOGuPYgX4l2OBwaPgLEYxEXVZgh2ioBehk2bBh9yEPiwp1c8kZERDA/QsOHD9d1FTYVvi+99JJlx5JHY1EjJSXFE5/RkydPilJYl+G2fdQODz/8ML1c05tJ3omMjAyTriIgIGDo0KEgMXmRm5tLPzgjLnvKE8cghLhbc9pL+BLt5kRsFX/n66+/5tXUgAEDiHW4ZL2TExkZKUphPz8/r3whKVe9teES9FmRnTt3tpxo96aiN4/MiRMntCvwDfFBmZPBbcKXMkaMlQESX3zxRWIdgwMrXZdvnpNLTU1NQkKCR7xmxImefA1N74xPETa3b0ogk4VBDh48qFdnPXfuXPrKXMIB6ood4QbhGxgYSFnz5z//uTWntHbtWmIdh8Nh3PzZDkZFO3bs8I63UW8mPRqIkQQMjtpAhjLDEHiBGFNf7uHS0NDA5Tx79+5tU+FLqboWyc/P53VHEEK/+MUvDDZCVEFyGctrvKL19fVs5twehy6rSY6TJLMd64lpFFoOekeao0aN0lWfRlUorfdwzHCq7fLjHuHbrl07hnEfl7mAeNydO3dq2OLRWyyx6X8RQsa12CEhIU888URLyFhBtJqUe+J4UHj+4OBgKxeT7UxJSQmW8eyzz/KdOBIXyeV2e2L2KV4cP37cLsK3c+fORkQPQoh5JaS+vl7eYePGjdMI0065JJKSkqLrIXjzzTfp62t8AySlh5ixonPnzmz3hEsyOlP5y1/+Qn5wW/3n0Z0yZQrfo5udwHTFihU0BjYtjQ0bNtAsxc+bN8/+HU1p3GKu8A0KCkIINTY2GmwnNjY2LCxM716hoaGuUfsmTpz45JNPKtbXtSSCEOrYsaP2F2X69OkIoZUrV9KfML3So7GxUdTh6DKOWbBgwcsvv6xdx+3RBoiW13l5edLvjRs38j26kQitlEAwHUVoDKJXrFhBOc/WriA3OjJD0U+z8maWh9vDDz9sRnSesWPHrlmzhlhtwoQJxGUlxTFmfn4+2yrfq6++KoblPnbs2Jw5c9h8zLRVH8Thc1pa2qpVq1q3bq24deTIkZSZ6Nzr4XbkyBGi6YLBlSvinYyOjlZMnsjm4cZlEi3w8HDjhdr9N+5id+jQodTUVOOPqNnOfsnJycTUHsRDmCV8aZ6DuLg45twkSUlJa9asCQ4OlheuXbt2zpw5Bp+h6Ohoh8Nh/WffoOS17EzMFr7EKx0+fDgxKjZxhkGc5SieMF/he/v2bbUY8C1W+FJexcCBAzViqEdERGhPB319fY1PPoxfrHs83KKiojDGe/fuZf7+7Nu3Lzw83Mn/T5fkVbt9Z86coXQD4cjixYttMvU7ffq0G49Oo/kxKHkpr5GjblGNwMBAmmlcS4NGJhw9elRDmUlUxFmj9iEGxuQjfE+ePOlU8u677yrW7NSpE8b43//+t1Ty5Zdf2q37KysrrbQoSE9PnzFjhkYFK6NP9OjRw413nhj6jws0nUupWzTI2LFjzUil4enQLGOoLTgTg2Txgmj1VF5ebq7wTUpKQgg9+eSTTgaSrnlh/fz8MMbfffedU3l8fLxr3lm3f2MdDoc1Lh4FBQXEECE0q/9uUTjYc1hEA03+0J07d1pwRUT/1xaIv78/TYhUxU91dna29l7x8fHWDGwFkpsYu843JibGKQSB04uxe/du0W3X39+f+CnbtGnTL3/5S7u9xnq1cuaJEgvUecxyjZfOt2PHjvfu3bPs88AQ2pSvzlfvybQQna+uy7lw4YLcCujevXvE2PkcH6GQkJD6+nrmw7GMfKOiohBCrsFfnOzmnn76adF8mmYSkZiYaMMBVGBgIMbYjISeZ86c0fUQYIy1VRNGiIiIsMOYlyh5+bqH0SQocXKw5DVo8sQ5hz1nOU6+vBZnLaGxjUtOTuYjfB9//HGE0LVr1xS3GjGQtCyGbJs2bfQ+6KdOncIY83I8XbJkCcaYQbm5ePFijLFaml7m+R3G+OjRo25/04hu+IIgOBm3GETjrZBwGtGbJ3xB/iqSlpbGd1KoPXUwAw2DLlrhO3PmTIQQMReheRNALpSWltJ7XrvuizFev34989Grq6sxxtOnTzdyCV27dhXnEwbjz7Zr145yUkKES7BEYgAqmvdQL5KbHCWUOTGZkS9Em3SfPYucnByaaqJ2nihG/Pz8uHu10SQYU5ux0ep8aeSjj48PQ9y8lJQUxXXDLl26cAxsPGnSJO6pCogWwX5+fk899dSnn35qwWMaGhqKMdbuzVatWiUmJtrfvRgAWgLchO+tW7fYvsxqLYuzsObmZi5WX9bM6Zqamh544AGbdK3YsxDDGwDsCe20S0Mld+vWLYyxGZJXkOVIp5ee3bp1cy00O1qKiH0kr3jrQPICgMePfBUFZU1NjZG0NGqS9/jx44phdFzrJyYmjh8/fvDgwU71FVuGBQ0AADxv5Cv8b3rXuro6gwnBVq9erVgeHBxMH8BsxowZ48ePp6zPN1kTAACARSNfQRCqqqqCgoK4TK6JCgcn6uvrXeNDqlW+f/++YiY7GPwCAGAT9AV1Zg7gTSl5NdI0LV++XMd4vlUr6FoAALxE7cALNX+KjIwMjTG13jwfim7Bhw4dgi4HAMAO+Fic/+rChQtxcXGKmxgC2nLfBQAAwDtHvmySVxEjy30AoMZXX32FXJg4cSJ9Cz/++CNllu7r168jhJjtIA8ePNixY0enU9WloHMarGhA4/9N32B0dPSxY8fYGjSjvt6W5fz5z392vUCaSI2WCl+1y7tw4QJDa0TXw/79+7sWZmVlgXwBFDl27BhCaMSIEa6bPv/8c4QQpb+P5Pd48OBBmpoMQVH69u2LEHr22WddoxEtWLAAIfTKK6/wvTlz585FCA0cOJBLaw6HIyEhASHE3e9U4syZM9piR2LdunXSA6DrEC+++CJC6K233nLdtHz5cqJAt074iuElXQkMDHRKDak4lHAtJKaGPnDggGthZmYmSBnAlcbGxoSEBOnv888/L7r2vPfee1KhHXLU379/HyEkDxAzZMiQy5cvV1dXy5Mib926lXkod/36dcmzadmyZfKsgCUlJXqbFfMniFRUVDh92zIyMiyI3095zkRB5NTm7t27pb/PPfeceI1O+dERQmrh+iwSvg0NDfITlaMWI03Orl27XAv9/f1BZAC8kCx5unXrhjHOzc0V/06ZMkV8qegD0ZmaGV5uQ3ny5EmM8Z49e4KCglq3bn3z5k2M8eHDh/UKHY03a+rUqWJAKIyxZESkpjxUJCIiQvrdpk2bTZs2SbJY9MCsq6ujTO1qhMmTJ5skzdPS0jDGf/vb38S/iYmJTh651dXV7hS+asG2KVW9kyZNYjuuYg4IYu50oCVz7tw5tWks5eP60EMPWTCCwxj37NnTtU5MTAzGWPqWcEyIVVdXJ/5g0xO6IsXhGjlypNndmpeXJ50/315Q039ijOfPn79w4UJXBwXrhK9xVW9gYCDboV944QXXQgjrBahhw4yCEvv376cftVy8eFFSlRCj1NMzf/588Yd29Et6unfvbtkN5KLfkAfUJvbCG2+8MXv2bLWtpgvfZcuWKZYHBATQa1iuXbuGMV60aJE0Idq0aRNICoA7iqttNmHUqFG65otSNY75Hd544w3xx9tvv82lwdjYWLPv2xdffCGpPoyHDh80aJCuXtDAdOGrlsaYJgOHE7NmzZKWAuhfEsV7lJSUBIIG0DVRA+R4VsA8ea4WU7My2kj46g3gYBnffvstvD+AHHkOaYQQl6xRq1atsmwqqQgxvbleJHvnzZs3c2lQbR2eO5J++fbt2zt27DDYGpfM1iYKX8W4uoIgDB06FMYygN1IT09fvHix9LepqUkymFdcOaBhx44d2p4L9DOwqqoq8cfUqVPpT4AmvbkuJDuqtm3bcmnQKUWpqUN1afw7YcIEg63RC7E//elPVgvfqqqq77//3ryPhi7Ky8tdC4nZzoGWxowZMzDGhYWFTuV79+6l97AwCY4ptYwPYnhJXslsTm2gxpeIiIhp06ZZOSBDCL399ttqOdzMEr5q0XMYFA4vv/yyOEx47LHHNJYObfvJBTyL6OhocV2htLRUHsavublZ7xs7Y8aMs5rQ5/fr06eP+MP126BBSUmJ8RuSlpbm5Kx19epV5tZ++OGH5ORkscH79++LhWrmfdyRO7gakb8FBQXGT8bXyse6uLiYYS/JMuzq1as5OTk5OTnjx4+nSRoqZ9CgQbyMY4AWQocOHUSDrYsXLw4YMEB6Y+kHEAghbVMq+mVnaYFr1KhR9GkB2LyBNaSSv7+/3jF4YWGhtpizeAUIYyydT0xMzKlTpxgaGTNmjH2tHVzPLCIiQs3YmFkcM3+pfvvb30J4M4B+Gmefp0XR1d4Cpk2bhjHmqP0YNWqUrtyMZkin0tJSvYNuxSwN9hK+4hXK4znIrT0MsnXrVoa99u3bt2bNGrG/MzIyQKYAulAzmrSM1NRU8QdlFLTk5GTxx5UrV+iP0rZtW6wEc0SqkSNHKja4fv16N97Mmpoa8cfgwYN1hewoKyszrrUwXfgKgrB27VqM8dKlS5m/b4rapfj4eIamYmNjx44dC0IEYENy7nIXGzduFH/cvXuXuF6fl5f3zTffiL85Oll4DX5+foMHDxZ/M68kRUZG2lf4iqSnpzPv+/HHH8ODApjNBx98IC4B3b59W7GCrsgvao0YR1ptE43Y1KqFhYVJcWRAvaZGfn6+Qa1FZWUlQkgtNJhkOa4W68Puuc7ef/99eEoAs5HMV7t27YoQWrRokXx+ihCSIr/wCs7CRnR09MKFC6W/4gdDUuhVVVWFhoYihKQwWlysHbwY5i+TPKRnVFQUQqhLly4FBQWVlZVFRUXx8fHyp0jNkA4STQKAUFBQII+ct3TpUskPolevXlL5a6+95vbcrLNnz75586a8ZNiwYeKpPvroo5IflyhZwJidCJuVW1BQEMZYHnuzoaFhzJgxkZGRiYmJp0+flsrl8aA9XvhCGF/AJM0DxrisrEweO1wiIiICY5ydnU3TFP2CuEbGWA18fX3FNSvFd+HBBx8UI/C28A6Vxpvyz6ditaKiIvG3XnMsMdRMWFiY66aAgIC6ujqM8ZQpU9R297FDcH4NXBVbBw4cUMwPBAAA4EHYeuRbW1vrWti3b1/oNgAAQPiayMqVKxXOuBXoqQEA8Hg8T+0AyiwAAGDkazriwkJ1dbWYq5jNERsAAABGvgAAAADY+QIAAIDwBQAAAOELAAAAgPAFAAAA4QsAAACA8AUAAADhCwAAAJD4P56slIhNPyfoAAAAAElFTkSuQmCC";
const COND_DEF='A Cargo del Contratista: clavos, equipos de protección individual: Uniformes, Casco, chaleco reflectivo, arneses, zapatón, guantes, y gafas. Taladros, amoladora, y circular de mano, así como andamios y escalera. Todos los implementos necesarios para la correcta ejecución del trabajo. Las cantidades a certificar serán determinadas por el encargado de obra de parte de TERRAVAZ SAE. según avance de obras. Todos los funcionarios en nómina deben contar con el seguro medico de IPS.';
const LAB_DEF=['Proveedor/ Contratista','Supervisor de Obras','Seguridad Física'];
/* datos de cabecera que forman el "formato" de la OT de cada obra (todo menos el personal, el número y las fechas) */
const CAMPOS_FMT=['contratista','ruc','direccion','obra','servicio','horario','cond','f1','f2','f3','l1','l2','l3','filas','logo','s1','s2','s3'];
const O={oid:undefined,cargando:false,personas:[],ots:[],formato:null,form:null,vista:'nueva',q:'',cargo:'Todos',pedit:null,pconf:null,cconf:null};
const hoyO=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const fOT=s=>s?s.split('-').reverse().join('.'):'';
const fechaOT=(f,al)=>al&&al>f?`${fOT(f)} al ${fOT(al)}`:fOT(f);
const DSO=['Dom','Lun','Mar','Mié','Jue','Vie','Sáb'];const fDia=s=>{if(!s)return '';const d=new Date(s+'T12:00:00');return DSO[d.getDay()]+' '+s.split('-').reverse().join('/')};
const periodo=d=>d.desde&&d.hasta&&d.hasta!==d.desde?`Del ${fDia(d.desde)} al ${fDia(d.hasta)}`:d.desde?(d.hasta?`${fDia(d.desde)} (un día)`:`Desde el ${fDia(d.desde)}`):'';
const dias=d=>d.desde&&d.hasta?Math.round((new Date(d.hasta)-new Date(d.desde))/864e5)+1:0;
const ciTxt=c=>{const d=String(c||'').replace(/\D/g,'');return d?gs(+d):String(c||'')};
const nid=()=>(crypto.randomUUID?crypto.randomUUID():'o'+Date.now().toString(36)+Math.random().toString(36).slice(2,7));
const OB=()=>window.ASIS_OBRA&&window.ASIS_OBRA()||null;

function selDe(d){const busca=p=>{const ci=String(p.ci||'').replace(/\D/g,'');const x=O.personas.find(y=>y.id===p.pid)||O.personas.find(y=>ci&&String(y.ci||'').replace(/\D/g,'')===ci)||O.personas.find(y=>y.nombre.toLowerCase()===String(p.nombre||'').toLowerCase());return x?{pid:x.id,obs:p.obs||''}:null};return(d.personas||[]).map(busca).filter(Boolean)}
function nuevoForm(base){const o=OB()||{};const ult=base||O.formato||O.ots[0];const d=ult?JSON.parse(JSON.stringify(ult.datos)):null;
  return{id:nid(),numero:String((O.ots.reduce((m,x)=>Math.max(m,parseInt(x.numero)||0),0))+1),fecha:hoyO(),al:'',desde:hoyO(),hasta:'',
    contratista:d?d.contratista:'VANGUARD S.A',ruc:d?d.ruc:'80095183-2',direccion:d?d.direccion:(o.ubicacion||''),obra:d?d.obra:(o.nombre||''),
    servicio:d?d.servicio:'',horario:d?d.horario:'07:00 a 18:00 hs.',cond:d?d.cond:COND_DEF,
    f1:d?d.f1:'',f2:d?d.f2:'Ing. Luis Oviedo',f3:d?d.f3:'Walter Benitez',l1:(d&&d.l1)||LAB_DEF[0],l2:(d&&d.l2)||LAB_DEF[1],l3:(d&&d.l3)||LAB_DEF[2],filas:(d&&d.filas)||'',s1:(d&&d.s1)||'',s2:(d&&d.s2)||'',s3:(d&&d.s3)||'',logo:d&&d.logo?d.logo:((o.empresa&&o.empresa.id!=='avaroga'&&o.empresa.logo)||OT_LOGO_DEF),
    sel:d&&base?selDe(d):[]}}
async function cargar(oid){if(O.cargando)return;O.cargando=true;
  try{[O.personas,O.ots]=await Promise.all([window.OTB.personas(oid),window.OTB.list(oid)]);O.formato=O.ots.find(x=>x.datos&&x.datos.formato)||null;O.ots=O.ots.filter(x=>!(x.datos&&x.datos.formato));O.ots.sort((a,b)=>(b.fecha||'').localeCompare(a.fecha||'')||(parseInt(b.numero)||0)-(parseInt(a.numero)||0))}
  catch(e){O.personas=O.personas||[];O.ots=[];toast('No se pudieron leer las OT. ¿Ejecutaste el SQL 14?')}
  O.oid=oid;O.cargando=false;O.form=nuevoForm(null);render()}
const cargos=()=>[...new Set(O.personas.map(p=>p.cargo).filter(Boolean))];
const selec=f=>f.sel.map(s=>({...(O.personas.find(p=>p.id===s.pid)||{}),obs:s.obs,pid:s.pid})).filter(p=>p.nombre);
function datosForm(){const f=O.form;return{desde:'',hasta:'',al:f.al&&f.al>f.fecha?f.al:'',contratista:f.contratista,ruc:f.ruc,direccion:f.direccion,obra:f.obra,servicio:f.servicio,horario:f.horario,cond:f.cond,f1:f.f1,f2:f.f2,f3:f.f3,l1:f.l1||LAB_DEF[0],l2:f.l2||LAB_DEF[1],l3:f.l3||LAB_DEF[2],filas:parseInt(f.filas)||'',s1:f.s1||'',s2:f.s2||'',s3:f.s3||'',logo:f.logo,
  personas:selec(f).map(p=>({pid:p.pid,nombre:p.nombre,ci:p.ci,cargo:p.cargo,obs:p.obs}))}}
function leerCampos(){const fm=document.getElementById('ot-f');if(!fm)return;['numero','fecha','al','desde','hasta','contratista','ruc','direccion','obra','servicio','horario','cond','f1','f2','f3','l1','l2','l3','filas'].forEach(k=>{if(fm[k])O.form[k]=fm[k].value})}

/* ---------- vistas ---------- */
function vNueva(){const f=O.form;const ids=new Set(f.sel.map(s=>s.pid));const q=O.q.trim().toLowerCase();
  const L=O.personas.filter(p=>(O.cargo==='Todos'||p.cargo===O.cargo)&&(!q||[p.nombre,p.ci,p.cargo].some(v=>String(v||'').toLowerCase().includes(q))));
  return `<form class="panel ot-f" id="ot-f" autocomplete="off">
    <div class="ot-head"><div class="ot-logo"><img src="${f.logo}" alt="Logo"><label class="btn sm">Cambiar logo<input type="file" id="ot-logo" accept="image/*" hidden></label></div><div><h3>Orden de trabajo N° ${esc(f.numero)}</h3><span class="sub">Completá los datos, marcá quiénes entran y descargala en PDF o Excel para el shopping.</span></div></div>
    <div class="ot-hoja">
      <label class="ot-hr"><span>N° de OT</span><input type="text" name="numero" value="${esc(f.numero)}" required></label>
      <div class="ot-hr"><span>Fecha de la OT:</span><div class="ot-rango"><input type="date" name="fecha" value="${f.fecha}" required aria-label="Fecha de la OT (desde)"><span class="ot-al"><span class="sub">al</span><input type="date" name="al" value="${f.al||''}" min="${f.fecha||''}" aria-label="Hasta (opcional)" title="Hasta (opcional). Dejalo vacío si es un solo día"></span></div></div>
      <label class="ot-hr"><span>Contratista:</span><input type="text" name="contratista" value="${esc(f.contratista)}"></label>
      <label class="ot-hr"><span>C.I. N° / RUC N°:</span><input type="text" name="ruc" value="${esc(f.ruc)}"></label>
      <label class="ot-hr"><span>Dirección:</span><input type="text" name="direccion" value="${esc(f.direccion)}"></label>
      <label class="ot-hr"><span>Obra:</span><input type="text" name="obra" value="${esc(f.obra)}"></label>
      <label class="ot-hr"><span>Servicio:</span><input type="text" name="servicio" value="${esc(f.servicio)}" placeholder="Ej.: Albañilería, desmonte de tabique de Durlock"></label>
      <label class="ot-hr"><span>Horario de trabajo:</span><input type="text" name="horario" value="${esc(f.horario)}"></label>
    </div>
    <div class="ot-pers">
      <div class="bar between"><b>Personal que ingresa <span class="num">(${f.sel.length})</span></b>
        <div class="bar"><input type="text" id="ot-q" placeholder="Buscar nombre, CI o cargo" value="${esc(O.q)}" style="width:200px"><button type="button" class="btn sm" data-oact="todos">Marcar los visibles</button><button type="button" class="btn sm ghost" data-oact="ninguno">Desmarcar todo</button></div></div>
      <div class="subnav-p">${['Todos',...cargos()].map(c=>`<button type="button" class="chip-p" data-oact="cargo" data-c="${esc(c)}" aria-pressed="${O.cargo===c}">${esc(c)}</button>`).join('')}</div>
      <div class="ot-lista">${L.map(p=>{const s=f.sel.find(x=>x.pid===p.id);return `<div class="ot-p ${s?'on':''}"><label class="m-box"><input type="checkbox" data-osel="${p.id}" ${s?'checked':''} aria-label="${esc(p.nombre)}"><span></span></label>
        <div class="ot-pt"><b>${esc(p.nombre)}</b><span class="sub">CI ${esc(ciTxt(p.ci))} · ${esc(p.cargo||'')}</span></div>
        ${s?`<input type="text" class="ot-obs" data-oobs="${p.id}" value="${esc(s.obs)}" placeholder="Obs.">`:''}</div>`}).join('')||'<p class="sub">Nadie coincide.</p>'}</div>
      <div class="bar"><button type="button" class="btn sm" data-oact="nuevap">+ Agregar persona a la base</button><button type="button" class="btn sm ghost" data-oact="delpersonal">Traer del personal de la obra</button><button type="button" class="btn sm ghost" data-oact="vista" data-v="base">Editar base / copiar de otra obra</button></div>
      ${O.pedit&&!O.pedit.id?vPForm():''}
    </div>
    <label class="ot-cond">Condiciones particulares<textarea name="cond" rows="4">${esc(f.cond)}</textarea></label>
    <div class="ot-firmas"><b>Firmas</b><span class="sub">Arriba el nombre que va sobre la línea; abajo el cargo que se imprime debajo.</span>
      <div class="ot-fg">${[1,2,3].map(i=>`<div class="ot-fi"><div class="ot-sig">${f['s'+i]?`<img src="${f['s'+i]}" alt="Firma"><button type="button" class="btn sm ghost" data-oact="sigquita" data-i="${i}">Quitar firma</button>`:`<label class="btn sm">Subir firma<input type="file" class="ot-sigf" data-i="${i}" accept="image/*" hidden></label>`}</div><input type="text" name="f${i}" value="${esc(f['f'+i]||'')}" placeholder="Nombre (opcional)" aria-label="Nombre firma ${i}"><input type="text" name="l${i}" value="${esc(f['l'+i]||LAB_DEF[i-1])}" class="ot-lab" aria-label="Cargo firma ${i}"></div>`).join('')}</div></div>
    <div class="form" style="padding:0"><label>Renglones de personal en la planilla<input type="number" name="filas" min="1" max="60" value="${esc(String(f.filas||''))}" placeholder="15 en PDF · 22 en Excel"></label></div>
    <div class="ot-fmt"><span class="sub">${O.formato?`Esta obra tiene un <b>formato guardado</b>: cada OT nueva arranca con esos datos.`:'Guardá estos datos como formato y cada OT nueva de esta obra arranca con ellos.'}</span>
      <div class="bar"><button type="button" class="btn sm" data-oact="fmtguardar">${O.formato?'Actualizar formato con estos datos':'Guardar como formato de esta obra'}</button>${O.formato?'<button type="button" class="btn sm ghost" data-oact="fmtusar">Volver al formato</button>':''}</div></div>
    <div class="bar"><button type="button" class="btn primary" data-oact="pdf">Descargar PDF</button><button type="button" class="btn primary" data-oact="xls">Descargar Excel</button><button class="btn">${O.ots.some(x=>x.id===f.id)?'Guardar cambios':'Guardar OT'}</button>${O.ots.some(x=>x.id===f.id)?`<button type="button" class="btn ghost" data-oact="otnueva">+ Nueva OT</button><span class="sub">Estás editando la OT N° ${esc(O.ots.find(x=>x.id===f.id).numero)} guardada. Para hacer otra, tocá <b>+ Nueva OT</b> (o cambiá el número y guardá).</span>`:''}</div>
  </form>`}
function vPForm(){const p=O.pedit;return `<div class="ot-pf"><input type="text" id="op-nombre" value="${esc(p.nombre||'')}" placeholder="Nombre y apellido"><input type="text" inputmode="numeric" id="op-ci" value="${esc(p.ci||'')}" placeholder="CI"><input type="text" id="op-cargo" value="${esc(p.cargo||'')}" placeholder="Cargo" list="ot-cargos"><datalist id="ot-cargos">${cargos().map(c=>`<option value="${esc(c)}">`).join('')}</datalist>
  <button type="button" class="btn sm primary" data-oact="guardap">Guardar</button><button type="button" class="btn sm ghost" data-oact="cancelap">Cancelar</button></div>`}
function vBase(){
  return `<div class="bar between"><p class="sub" style="margin:0">Base de personas de esta obra (cada obra tiene la suya). ${O.personas.length} personas.</p><div class="bar">${S.obras.length>1?`<select id="ot-copiar"><option value="">Copiar de otra obra…</option>${S.obras.filter(o=>o.id!==O.oid).map(o=>`<option value="${o.id}">${esc(o.nombre)}</option>`).join('')}</select>`:''}<label class="btn sm" style="cursor:pointer">Importar desde Excel<input type="file" id="ot-imp" accept=".xlsx,.xls,.csv" hidden></label><button class="btn sm primary" data-oact="nuevap">+ Agregar persona</button></div></div>
  ${O.pedit&&!O.pedit.id?`<div class="panel" style="padding:10px">${vPForm()}</div>`:''}
  <div class="panel tw"><table><thead><tr><th>Nombre y apellido</th><th>CI</th><th>Cargo</th><th></th></tr></thead><tbody>
  ${O.personas.map(p=>O.pedit&&O.pedit.id===p.id?`<tr><td colspan="4">${vPForm()}</td></tr>`:`<tr><td><b>${esc(p.nombre)}</b></td><td class="num">${esc(ciTxt(p.ci))}</td><td>${esc(p.cargo||'')}</td>
    <td><div class="bar" style="justify-content:flex-end"><button class="btn sm ghost" data-oact="editp" data-id="${p.id}">Editar</button>${O.pconf===p.id?`<button class="btn sm" style="color:var(--bad)" data-oact="borrap" data-id="${p.id}">¿Borrar?</button>`:`<button class="btn sm ghost" data-oact="confp" data-id="${p.id}">×</button>`}</div></td></tr>`).join('')||'<tr><td colspan="4" class="sub">Sin personas.</td></tr>'}
  </tbody></table></div>`}
function vHist(){
  return `<div class="panel tw"><table><thead><tr><th>OT</th><th>Fecha</th><th>Servicio</th><th class="n">Personas</th><th></th></tr></thead><tbody>
  ${O.ots.map(x=>`<tr><td class="num">N° ${x.numero}</td><td class="num">${fechaOT(x.fecha,x.datos&&x.datos.al)}</td><td>${esc(x.datos.servicio||'')}${periodo(x.datos)?`<div class="sub">${esc(periodo(x.datos))}</div>`:''}</td><td class="n">${(x.datos.personas||[]).length}</td>
    <td><div class="bar" style="justify-content:flex-end"><button class="btn sm" data-oact="hpdf" data-id="${x.id}">PDF</button><button class="btn sm" data-oact="hxls" data-id="${x.id}">Excel</button><button class="btn sm ghost" data-oact="abrir" data-id="${x.id}">Abrir</button><button class="btn sm ghost" data-oact="duplicar" data-id="${x.id}">Duplicar</button>
      ${O.cconf===x.id?`<button class="btn sm" style="color:var(--bad)" data-oact="borraot" data-id="${x.id}">¿Borrar?</button>`:`<button class="btn sm ghost" data-oact="confot" data-id="${x.id}">×</button>`}</div></td></tr>`).join('')||'<tr><td colspan="5" class="sub">Todavía no guardaste ninguna OT.</td></tr>'}
  </tbody></table></div>`}

function render(){
  const root=document.getElementById('ot-root');if(!root)return;const o=OB();const oid=o?o.id:null;
  if(!oid){root.innerHTML='<div class="panel" style="padding:16px">Elegí una obra.</div>';return}
  if(oid!==O.oid){root.innerHTML='<p class="sub">Cargando…</p>';cargar(oid);return}
  const foco=document.activeElement&&document.activeElement.id;
  root.innerHTML=`<div class="bar between"><h2>Orden de trabajo</h2>
    <div class="subnav-p">${[['nueva','Nueva OT'],['hist','OT guardadas ('+O.ots.length+')'],['base','Base de personas']].map(([k,t])=>`<button class="chip-p" data-oact="vista" data-v="${k}" aria-pressed="${O.vista===k}">${t}</button>`).join('')}</div></div>
    ${O.vista==='hist'?vHist():O.vista==='base'?vBase():vNueva()}`;
  if(foco){const el=document.getElementById(foco);if(el&&root.contains(el)){el.focus();if(el.setSelectionRange&&el.type==='text')el.setSelectionRange(el.value.length,el.value.length)}}}
window.OT={mount:render};

/* ---------- PDF (formato de la planilla) ---------- */
async function pdfOT(num,fecha,d){
  if(!window.jspdf||!window.jspdf.jsPDF||!window.jspdf.jsPDF.API.autoTable)return toast('No se pudo cargar el generador de PDF');
  const doc=new window.jspdf.jsPDF({unit:'mm',format:'a4'});const X=14,W=182;const T=window.pdfTxt||(x=>x);
  const P=d.personas||[];const filas=Math.max(P.length,parseInt(d.filas)||15);
  doc.setLineWidth(0.3);doc.setDrawColor(0);
  /* encabezado: logo + título */
  doc.rect(X,12,W,22);doc.line(X+118,12,X+118,34);
  try{const im=new Image();im.src=d.logo||OT_LOGO_DEF;await new Promise(r=>{im.onload=r;im.onerror=r});const r=im.width&&im.height?im.width/im.height:3.6;let h=16,w=h*r;if(w>100){w=100;h=w/r}doc.addImage(d.logo||OT_LOGO_DEF,'PNG',X+(118-w)/2,12+(22-h)/2,w,h)}catch(e){}
  doc.setFont('helvetica','bold');doc.setFontSize(13);doc.text('ORDEN DE TRABAJO',X+118+32,num?22.5:25,{align:'center'});if(num){doc.setFontSize(11);doc.text('N° '+T(String(num)),X+118+32,29,{align:'center'})}
  doc.autoTable({startY:34,margin:{left:X,right:14},theme:'grid',tableWidth:W,styles:{font:'helvetica',fontSize:8.5,cellPadding:1.3,textColor:0,lineColor:0,lineWidth:0.2},
    columnStyles:{0:{cellWidth:38,fontStyle:'bold'},1:{cellWidth:W-38}},
    body:[['Fecha de la OT:',fechaOT(fecha,d.al)],['Contratista:',T(d.contratista||'')],['C.I. N° / RUC N°:',T(d.ruc||'')],['Dirección:',T(d.direccion||'')],['Obra:',T(d.obra||'')],['Servicio:',T(d.servicio||'')],['Horario de trabajo:',T(d.horario||'')]]});
  const body=[];for(let k=0;k<filas;k++){const p=P[k];body.push([k+1,p?T(p.nombre):'',p?ciTxt(p.ci):'',p?T(p.cargo||''):'',p?T(p.obs||''):''])}
  doc.autoTable({startY:doc.lastAutoTable.finalY,margin:{left:X,right:14,top:14,bottom:14},theme:'grid',tableWidth:W,
    head:[['ÍTEMS','NOMBRE Y APELLIDO','CI','CARGO','OBS']],body,
    styles:{font:'helvetica',fontSize:8.5,cellPadding:1.2,textColor:0,lineColor:0,lineWidth:0.2,minCellHeight:5.6},headStyles:{fillColor:[235,235,235],textColor:0,fontStyle:'bold',halign:'center'},
    columnStyles:{0:{cellWidth:16,halign:'center'},1:{cellWidth:72},2:{cellWidth:26,halign:'right'},3:{cellWidth:32,halign:'center'},4:{cellWidth:36}}});
  let y=doc.lastAutoTable.finalY;if(y>215){doc.addPage();y=14}
  doc.autoTable({startY:y+3,margin:{left:X,right:14},theme:'grid',tableWidth:W,styles:{font:'helvetica',fontSize:7.8,cellPadding:1.6,textColor:0,lineColor:0,lineWidth:0.2},
    head:[[{content:'Condiciones Particulares',styles:{fontStyle:'normal',fontSize:7,fillColor:false}}]],body:[[{content:T(d.cond||''),styles:{fontStyle:'bold'}}]]});
  y=doc.lastAutoTable.finalY+3;const cw=W/3;
  doc.rect(X,y,W,26);[1,2].forEach(i=>doc.line(X+cw*i,y,X+cw*i,y+26));doc.line(X,y+20,X+W,y+20);
  for(const i of [0,1,2]){const sg=d['s'+(i+1)];if(!sg)continue;try{const im=new Image();im.src=sg;await new Promise(r=>{im.onload=r;im.onerror=r});const ra=im.width&&im.height?im.width/im.height:3;let h=13,w=h*ra;if(w>cw-8){w=cw-8;h=w/ra}doc.addImage(sg,/image\/jpe?g/.test(sg)?'JPEG':'PNG',X+cw*i+(cw-w)/2,y+1.5+(13-h)/2,w,h,'firma'+i,'FAST')}catch(e){}}
  doc.setFont('helvetica','normal');doc.setFontSize(8);[d.f1,d.f2,d.f3].forEach((n,i)=>{if(n)doc.text(T(n),X+cw*i+cw/2,y+18,{align:'center'})});
  doc.setFont('helvetica','bold');[d.l1||LAB_DEF[0],d.l2||LAB_DEF[1],d.l3||LAB_DEF[2]].forEach((t,i)=>doc.text(T(t),X+cw*i+cw/2,y+24.2,{align:'center'}));
  await window.BAJAR(`OT_${String(num).replace(/[^\w-]+/g,'_').padStart(2,'0')}_${(d.obra||'obra').replace(/[^\wáéíóúñÁÉÍÓÚÑ]+/g,'_').slice(0,40)}_${fecha}.pdf`,doc.output('blob'));
}

/* ---------- Excel con formato (ExcelJS) ---------- */
let xlP=null;const exceljs=()=>xlP||(xlP=new Promise((ok,no)=>{if(window.ExcelJS)return ok(window.ExcelJS);const s=document.createElement('script');s.src='https://cdnjs.cloudflare.com/ajax/libs/exceljs/4.4.0/exceljs.min.js';s.onload=()=>ok(window.ExcelJS);s.onerror=()=>{xlP=null;no(new Error('exceljs'))};document.head.appendChild(s)}));
async function xlsOT(num,fecha,d){
  let EX;try{EX=await exceljs()}catch(e){return toast('No se pudo cargar el generador de Excel')}
  const wb=new EX.Workbook();const ws=wb.addWorksheet(('OT_'+String(num).replace(/[^\w-]+/g,'_').padStart(2,'0')).slice(0,31),{pageSetup:{paperSize:9,orientation:'portrait',fitToPage:true,fitToWidth:1,fitToHeight:0,margins:{left:0.4,right:0.4,top:0.5,bottom:0.5,header:0.2,footer:0.2}}});
  ws.columns=[{width:15.8},{width:27.2},{width:13.8},{width:14},{width:13.1},{width:13}];
  const fino={style:'thin',color:{argb:'FF000000'}};const borde={top:fino,left:fino,bottom:fino,right:fino};
  const caja=(r1,c1,r2,c2)=>{for(let r=r1;r<=r2;r++)for(let c=c1;c<=c2;c++)ws.getCell(r,c).border=borde};
  ws.mergeCells('A1:C1');ws.mergeCells('D1:F1');ws.getRow(1).height=62;
  const t=ws.getCell('D1');t.value=num?'ORDEN DE TRABAJO\nN° '+num:'ORDEN DE TRABAJO';t.font={bold:true,size:14};t.alignment={horizontal:'center',vertical:'middle',wrapText:true};caja(1,1,1,6);
  try{const lg=d.logo||OT_LOGO_DEF;const ext=/image\/jpe?g/.test(lg)?'jpeg':'png';const id=wb.addImage({base64:lg,extension:ext});ws.addImage(id,{tl:{col:0.4,row:0.15},ext:{width:250,height:70}})}catch(e){}
  const enc=[['Fecha de la OT:',fechaOT(fecha,d.al)],['Contratista:',d.contratista],['C.I.N°/ Ruc N°:',d.ruc],['Dirección:',d.direccion],['Obra:',d.obra],['Servicio:',d.servicio],['Horario de trabajo',d.horario]];
  enc.forEach(([k,v],i)=>{const r=2+i;ws.getCell(r,1).value=k;ws.getCell(r,1).font={size:9};ws.mergeCells(r,2,r,6);ws.getCell(r,2).value=v||'';ws.getCell(r,2).font={size:9};caja(r,1,r,6)});
  const h=2+enc.length;['ÍTEMS','NOMBRE Y APELLIDO','CI','CARGO','OBS'].forEach((x,i)=>{const c=ws.getCell(h,i+1);c.value=x;c.font={bold:true,size:9};c.alignment={horizontal:'center'};c.fill={type:'pattern',pattern:'solid',fgColor:{argb:'FFEBEBEB'}}});
  ws.mergeCells(h,5,h,6);caja(h,1,h,6);
  const P=d.personas||[];const filas=Math.max(P.length,parseInt(d.filas)||22);
  for(let k=0;k<filas;k++){const r=h+1+k;const p=P[k];ws.getCell(r,1).value=k+1;ws.getCell(r,1).alignment={horizontal:'center'};
    if(p){ws.getCell(r,2).value=p.nombre;const n=Number(String(p.ci).replace(/\D/g,''));const ci=ws.getCell(r,3);ci.value=n||p.ci;if(n)ci.numFmt='#,##0';ws.getCell(r,4).value=p.cargo||'';ws.getCell(r,4).alignment={horizontal:'center'};ws.getCell(r,5).value=p.obs||''}
    ws.mergeCells(r,5,r,6);caja(r,1,r,6)}
  let r=h+filas+2;ws.getCell(r,1).value='Condiciones Particulares';ws.getCell(r,1).font={size:8};ws.mergeCells(r,1,r,6);
  r++;ws.mergeCells(r,1,r,6);const cc=ws.getCell(r,1);cc.value=d.cond||'';cc.font={bold:true,size:9};cc.alignment={wrapText:true,vertical:'top'};ws.getRow(r).height=68.4;caja(r,1,r,6);
  r+=2;ws.getRow(r).height=46.2;ws.mergeCells(r,1,r,2);ws.mergeCells(r,3,r,4);ws.mergeCells(r,5,r,6);caja(r,1,r+2,6);
  for(const i of [0,1,2]){const sg=d['s'+(i+1)];if(!sg)continue;try{const im=new Image();im.src=sg;await new Promise(q=>{im.onload=q;im.onerror=q});const ra=im.width&&im.height?im.width/im.height:3;let h=52,w=h*ra;if(w>170){w=170;h=w/ra}const id=wb.addImage({base64:sg,extension:/image\/jpe?g/.test(sg)?'jpeg':'png'});ws.addImage(id,{tl:{col:i*2+0.25,row:r-1+0.08},ext:{width:w,height:h}})}catch(e){}}
  r++;[[1,2,d.f1],[3,4,d.f2],[5,6,d.f3]].forEach(([a,b,v])=>{ws.mergeCells(r,a,r,b);const c=ws.getCell(r,a);c.value=v||'';c.alignment={horizontal:'center'};c.font={size:9}});
  r++;[[1,2,d.l1||LAB_DEF[0]],[3,4,d.l2||LAB_DEF[1]],[5,6,d.l3||LAB_DEF[2]]].forEach(([a,b,v])=>{ws.mergeCells(r,a,r,b);const c=ws.getCell(r,a);c.value=v;c.alignment={horizontal:'center'};c.font={bold:true,size:9}});
  ws.eachRow({includeEmpty:true},row=>row.eachCell({includeEmpty:true},c=>{c.font={...(c.font||{}),name:'Arial'}}));
  const buf=await wb.xlsx.writeBuffer();
  await window.BAJAR(`OT_${String(num).replace(/[^\w-]+/g,'_').padStart(2,'0')}_${(d.obra||'obra').replace(/[^\wáéíóúñÁÉÍÓÚÑ]+/g,'_').slice(0,40)}_${fecha}.xlsx`,new Blob([buf],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'}));
}

/* ---------- eventos ---------- */
const dentro=e=>{const r=document.getElementById('ot-root');return r&&r.contains(e.target)};
async function guardarP(){const p={...O.pedit,nombre:(document.getElementById('op-nombre').value||'').trim().replace(/\s+/g,' '),ci:(document.getElementById('op-ci').value||'').trim(),cargo:(document.getElementById('op-cargo').value||'').trim()};
  if(!p.nombre)return toast('Poné el nombre');const nuevo=!p.id;if(!p.id)p.id=nid();p.obra_id=O.oid;
  try{await window.OTB.savePersona(p)}catch(e){return toast('No se pudo guardar. ¿Ejecutaste el SQL 14?')}
  const i=O.personas.findIndex(x=>x.id===p.id);if(i>=0)O.personas[i]=p;else O.personas.push(p);
  if(nuevo&&O.vista==='nueva'&&!O.form.sel.some(s=>s.pid===p.id))O.form.sel.push({pid:p.id,obs:''});O.pedit=null;render();toast(nuevo?'Persona agregada':'Persona actualizada')}
document.addEventListener('click',async e=>{
  if(!dentro(e))return;const t=e.target.closest('[data-oact]');if(!t)return;const a=t.dataset.oact;if(O.vista==='nueva')leerCampos();
  const ot=O.ots.find(x=>x.id===t.dataset.id);
  if(a==='vista'){if(t.dataset.v==='nueva'&&O.vista!=='nueva'&&O.ots.some(x=>x.id===O.form.id))O.form=nuevoForm(null);O.vista=t.dataset.v;O.pedit=null;return render()}
  if(a==='fmtguardar'){const dd=datosForm();const datos={formato:true};CAMPOS_FMT.forEach(k=>datos[k]=dd[k]);const row={id:(O.formato&&O.formato.id)||nid(),obra_id:O.oid,numero:'FORMATO',fecha:hoyO(),datos};
    try{await window.OTB.save(row)}catch(err){return toast('No se pudo guardar el formato')}O.formato=row;render();return toast('Formato guardado: las OT nuevas de esta obra arrancan con estos datos')}
  if(a==='fmtusar'&&O.formato){CAMPOS_FMT.forEach(k=>{if(O.formato.datos[k]!==undefined)O.form[k]=O.formato.datos[k]});render();return toast('Datos del formato cargados')}
  if(a==='otnueva'){O.form=nuevoForm(null);O.q='';render();window.scrollTo(0,0);return toast(`Nueva OT N° ${O.form.numero}: marcá el personal`)}
  if(a==='cargo'){O.cargo=t.dataset.c;return render()}
  if(a==='todos'){const q=O.q.trim().toLowerCase();O.personas.filter(p=>(O.cargo==='Todos'||p.cargo===O.cargo)&&(!q||[p.nombre,p.ci,p.cargo].some(v=>String(v||'').toLowerCase().includes(q)))).forEach(p=>{if(!O.form.sel.some(s=>s.pid===p.id))O.form.sel.push({pid:p.id,obs:''})});return render()}
  if(a==='ninguno'){O.form.sel=[];return render()}
  if(a==='nuevap'){O.pedit={nombre:'',ci:'',cargo:O.cargo!=='Todos'?O.cargo:''};render();const i=document.getElementById('op-nombre');if(i)i.focus();return}
  if(a==='editp'){O.pedit={...O.personas.find(p=>p.id===t.dataset.id)};return render()}
  if(a==='cancelap'){O.pedit=null;return render()}
  if(a==='guardap')return guardarP();
  if(a==='confp'){O.pconf=t.dataset.id;return render()}
  if(a==='borrap'){try{await window.OTB.delPersona(t.dataset.id);O.personas=O.personas.filter(p=>p.id!==t.dataset.id);O.form.sel=O.form.sel.filter(s=>s.pid!==t.dataset.id);O.pconf=null;render();toast('Persona borrada')}catch(err){toast('No se pudo borrar')}return}
  if(a==='delpersonal'){const obra=S.obra;const act=S.personal.filter(p=>p.obra_id===obra&&p.activo!==false);let n=0;
    for(const p of act){const ci=String(p.ci||'').replace(/\D/g,'');if(O.personas.some(x=>ci&&String(x.ci).replace(/\D/g,'')===ci||x.nombre.toLowerCase()===String(p.nombre).toLowerCase()))continue;
      const np={id:nid(),obra_id:O.oid,nombre:String(p.nombre).trim(),ci:p.ci||'',cargo:p.categoria||''};try{await window.OTB.savePersona(np);O.personas.push(np);n++}catch(err){}}
    render();return toast(n?`${n} persona${n>1?'s':''} del personal agregada${n>1?'s':''} a la base`:'El personal de la obra ya está en la base')}
  if(a==='sigquita'){leerCampos();O.form['s'+t.dataset.i]='';return render()}
  if(a==='pdf'){if(!O.form.sel.length)return toast('Marcá al menos una persona');return pdfOT(O.form.numero,O.form.fecha,datosForm())}
  if(a==='xls'){if(!O.form.sel.length)return toast('Marcá al menos una persona');return xlsOT(O.form.numero,O.form.fecha,datosForm())}
  if(a==='hpdf'&&ot)return pdfOT(ot.numero,ot.fecha,ot.datos);
  if(a==='hxls'&&ot)return xlsOT(ot.numero,ot.fecha,ot.datos);
  if(a==='abrir'&&ot){const d=ot.datos;const busca=p=>{const ci=String(p.ci||'').replace(/\D/g,'');const x=O.personas.find(y=>y.id===p.pid)||O.personas.find(y=>ci&&String(y.ci||'').replace(/\D/g,'')===ci)||O.personas.find(y=>y.nombre.toLowerCase()===String(p.nombre||'').toLowerCase());return x?{pid:x.id,obs:p.obs||''}:null};
    O.form={id:ot.id,numero:ot.numero,fecha:ot.fecha,...d,sel:(d.personas||[]).map(busca).filter(Boolean)};O.vista='nueva';render();window.scrollTo(0,0);return}
  if(a==='duplicar'&&ot){O.form=nuevoForm(ot);O.vista='nueva';render();window.scrollTo(0,0);return toast('Copia lista con la fecha de hoy')}
  if(a==='confot'){O.cconf=t.dataset.id;return render()}
  if(a==='borraot'&&ot){try{await window.OTB.del(ot.id);O.ots=O.ots.filter(x=>x.id!==ot.id);O.cconf=null;render();toast('OT borrada')}catch(err){toast('No se pudo borrar')}return}
});
document.addEventListener('change',async e=>{
  if(!dentro(e))return;const t=e.target;
  if(t.form&&t.form.id==='ot-f'&&(t.name==='desde'||t.name==='hasta')){leerCampos();if(t.name==='desde'&&O.form.hasta&&O.form.hasta<O.form.desde)O.form.hasta='';const el=document.querySelector('#ot-f .ot-per');const f=O.form;if(el)el.innerHTML=f.desde&&f.hasta&&f.hasta<f.desde?'<b style="color:var(--bad)">La fecha final es anterior a la inicial.</b>':periodo(f)?esc(periodo(f))+(dias(f)>1?` · ${dias(f)} días corridos`:''):'Poné desde qué fecha y hasta cuándo se realizan los trabajos.';const h=document.querySelector('#ot-f [name=hasta]');if(h){h.min=f.desde||'';h.value=f.hasta||''}return}
  if(t.dataset.osel){leerCampos();if(t.checked){if(!O.form.sel.some(s=>s.pid===t.dataset.osel))O.form.sel.push({pid:t.dataset.osel,obs:''})}else O.form.sel=O.form.sel.filter(s=>s.pid!==t.dataset.osel);return render()}
  if(t.id==='ot-imp'&&t.files[0]){if(!window.XLSX)return toast('No se pudo cargar el lector de Excel');let L=[];
    try{const wb=XLSX.read(await t.files[0].arrayBuffer(),{type:'array'});const nz=x=>String(x??'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim();
      for(const n of wb.SheetNames){const rows=XLSX.utils.sheet_to_json(wb.Sheets[n],{header:1,raw:false,defval:''});
        const h=rows.findIndex(r=>r.some(c=>/nombre/.test(nz(c)))&&r.some(c=>/^c\.?i\.?$|cedula|^ci /.test(nz(c))||nz(c)==='ci'));if(h<0)continue;
        const hr=rows[h].map(nz);const cn=hr.findIndex(c=>/nombre/.test(c)),cc=hr.findIndex(c=>/^c\.?i|cedula/.test(c)),cg=hr.findIndex(c=>/cargo|categ|funci/.test(c));
        for(const r of rows.slice(h+1)){const nm=String(r[cn]||'').trim().replace(/\s+/g,' ');if(!nm||/condiciones|proveedor/i.test(nm))continue;L.push({nombre:nm,ci:String(r[cc]||'').replace(/[^\d]/g,''),cargo:cg>=0?String(r[cg]||'').trim().replace(/\s+/g,' '):''})}}}
    catch(err){return toast('No se pudo leer el archivo')}
    let n=0;for(const p of L){const ci=p.ci;if(O.personas.some(x=>ci&&String(x.ci||'').replace(/\D/g,'')===ci||x.nombre.toLowerCase()===p.nombre.toLowerCase()))continue;
      const np={id:nid(),obra_id:O.oid,...p};try{await window.OTB.savePersona(np);O.personas.push(np);n++}catch(err){}}
    t.value='';render();return toast(L.length?(n?`${n} persona${n>1?'s':''} importada${n>1?'s':''} a esta obra`:'Todas las personas del Excel ya estaban cargadas'):'No encontré una tabla con columnas Nombre y CI')}
  if(t.id==='ot-copiar'&&t.value){let L=[];try{L=await window.OTB.personas(t.value)}catch(err){}let n=0;
    for(const p of L){const ci=String(p.ci||'').replace(/\D/g,'');if(O.personas.some(x=>ci&&String(x.ci||'').replace(/\D/g,'')===ci||x.nombre.toLowerCase()===p.nombre.toLowerCase()))continue;
      const np={id:nid(),obra_id:O.oid,nombre:p.nombre,ci:p.ci||'',cargo:p.cargo||''};try{await window.OTB.savePersona(np);O.personas.push(np);n++}catch(err){}}
    render();return toast(n?`${n} persona${n>1?'s':''} copiada${n>1?'s':''} a esta obra`:'No había personas nuevas para copiar')}
  if(t.classList&&t.classList.contains('ot-sigf')&&t.files[0]){leerCampos();const i=t.dataset.i;const fr=new FileReader();fr.onload=()=>{O.form['s'+i]=fr.result;render()};fr.readAsDataURL(t.files[0]);return}
  if(t.id==='ot-logo'&&t.files[0]){leerCampos();const fr=new FileReader();fr.onload=()=>{O.form.logo=fr.result;render()};fr.readAsDataURL(t.files[0])}
});
document.addEventListener('input',e=>{if(!dentro(e))return;const t=e.target;
  if(t.id==='ot-q'){leerCampos();O.q=t.value;return render()}
  if(t.dataset.oobs){const s=O.form.sel.find(x=>x.pid===t.dataset.oobs);if(s)s.obs=t.value}});
document.addEventListener('keydown',e=>{if(!dentro(e))return;if(e.key==='Enter'&&e.target.closest('.ot-pf')){e.preventDefault();guardarP()}});
document.addEventListener('submit',async e=>{if(!dentro(e))return;e.preventDefault();e.stopImmediatePropagation();if(e.target.id!=='ot-f')return;leerCampos();
  const f=O.form;f.numero=String(f.numero||'').trim();if(!f.numero)return toast('Poné el número de OT');if(!f.sel.length)return toast('Marcá al menos una persona');if(f.desde&&f.hasta&&f.hasta<f.desde)return toast('La fecha final de los trabajos es anterior a la inicial');if(f.al&&f.al<f.fecha)return toast('La fecha “al” es anterior a la fecha de la OT');
  const prev=O.ots.find(x=>x.id===f.id);if(prev&&String(prev.numero)!==f.numero)f.id=nid();
  const dup=O.ots.find(x=>x.id!==f.id&&String(x.numero)===f.numero);if(dup&&!f.confirmDup){f.confirmDup=true;return toast(`Ya existe la OT N° ${f.numero}. Tocá Guardar otra vez para guardarla igual, o cambiá el número.`)}delete f.confirmDup;const row={id:f.id,obra_id:O.oid,numero:f.numero,fecha:f.fecha,datos:datosForm()};
  try{await window.OTB.save(row)}catch(err){return toast('No se pudo guardar. ¿Ejecutaste el SQL 14?')}
  const i=O.ots.findIndex(x=>x.id===row.id);if(i>=0)O.ots[i]=row;else O.ots.unshift(row);render();toast(`OT N° ${f.numero} guardada`)},true);

const css=document.createElement('style');css.textContent=`
#ot-root{display:flex;flex-direction:column;gap:12px}
#ot-root .btn.sm{padding:5px 10px;font-size:13px}
#ot-root .form .wide{grid-column:span 2}@media (max-width:760px){#ot-root .form .wide{grid-column:1/-1}}
.ot-f{padding:14px 16px;display:flex;flex-direction:column;gap:14px}
.ot-head{display:flex;gap:16px;align-items:center;flex-wrap:wrap}
.ot-logo{display:flex;flex-direction:column;align-items:center;gap:6px;border:1px solid var(--line);border-radius:8px;padding:8px;background:#fff}
.ot-logo img{height:44px;max-width:180px;object-fit:contain}.ot-logo .btn{cursor:pointer}
.ot-sig{min-height:58px;display:flex;align-items:center;justify-content:center;gap:8px;border:1px dashed var(--line);border-radius:8px;background:#fff;padding:4px}.ot-sig img{max-height:48px;max-width:60%;object-fit:contain}.ot-sig .btn{cursor:pointer}.ot-sig .btn.ghost{color:#222;border-color:#bbb;background:#fff}
.ot-firmas{display:flex;flex-direction:column;gap:6px}.ot-fg{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
.ot-fi{display:flex;flex-direction:column;gap:4px;border:1px solid var(--line);border-radius:8px;padding:8px}.ot-fi .ot-lab{font-weight:700}
.ot-hoja{border:1px solid var(--ink);border-radius:6px;overflow:hidden;margin:6px 0 14px}.ot-hr{display:grid!important;grid-template-columns:170px minmax(0,1fr);align-items:stretch;margin:0!important;border-top:1px solid var(--line);font-size:14px!important;text-transform:none!important;letter-spacing:0!important}.ot-hr:first-child{border-top:0}.ot-hr>span{padding:10px 12px;font-weight:700;color:var(--ink);border-right:1px solid var(--line);display:flex;align-items:center}.ot-rango{display:flex;align-items:center;gap:6px;min-width:0;flex-wrap:wrap}.ot-rango input{border:0!important;border-radius:0!important;background:transparent!important;min-width:0;margin:0!important;flex:1 1 130px}.ot-rango .sub{flex:0 0 auto}.ot-al{display:flex;align-items:center;gap:6px;flex:1 1 150px;min-width:0}.ot-al input{flex:1 1 auto}
.ot-hr>input{border:0!important;border-radius:0!important;background:transparent!important;min-width:0;margin:0!important}@media (max-width:600px){.ot-hr{grid-template-columns:118px minmax(0,1fr)}.ot-hr>span{font-size:12.5px;padding:8px}}
.ot-fmt{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;border-top:1px solid var(--line);padding-top:10px}
@media (max-width:760px){.ot-fg{grid-template-columns:1fr}}
.ot-pers{display:flex;flex-direction:column;gap:8px;border:1px solid var(--line);border-radius:8px;padding:10px 12px}
.ot-lista{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:6px;max-height:420px;overflow:auto}
.ot-p{display:grid;grid-template-columns:auto 1fr auto;gap:10px;align-items:center;padding:6px 8px;border:1px solid var(--line);border-radius:8px}
.ot-p.on{border-color:var(--ok);background:var(--ok-bg)}
.ot-pt{display:flex;flex-direction:column;min-width:0}.ot-pt b{font-size:14px}
.ot-obs{width:110px}
.ot-pf{display:flex;gap:6px;flex-wrap:wrap}.ot-pf input{flex:1 1 140px}
.ot-cond{display:flex;flex-direction:column;gap:4px;font-size:12px;color:var(--muted);text-transform:uppercase;letter-spacing:.05em}
.ot-cond textarea{font:inherit;text-transform:none;letter-spacing:0;color:var(--ink);background:var(--panel);border:1px solid var(--line);border-radius:8px;padding:8px 10px;font-size:14px}
@media (max-width:760px){#ot-q{width:100%!important;flex:1 1 100%}.ot-lista{grid-template-columns:1fr}}
`;document.head.appendChild(css);
})();
(function(){
/* ============ Planificación (Last Planner System): restricciones con aviso, look ahead 6 semanas, plan semanal, PPC y causas ============ */
const L={oid:undefined,cargando:false,doc:null,pres:null,peds:[],v:'prep',la:null,sem:null,form:null,rep:null,conf:null,verLib:false,abierto:null,imp:null,err:''};
const CACHE={};
const hoyL=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const addL=(s,n)=>{const d=new Date(s+'T12:00:00');d.setDate(d.getDate()+n);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const difL=(a,b)=>Math.round((new Date(a+'T12:00:00')-new Date(b+'T12:00:00'))/864e5);
const DSL=['dom','lun','mar','mié','jue','vie','sáb'];
const fL=s=>s?`${DSL[new Date(s+'T12:00:00').getDay()]} ${s.slice(8,10)}/${s.slice(5,7)}`:'';
const fC=s=>s?`${s.slice(8,10)}/${s.slice(5,7)}/${s.slice(2,4)}`:'';
const nidL=()=>(crypto.randomUUID?crypto.randomUUID():'l'+Date.now().toString(36)+Math.random().toString(36).slice(2,7));
const ndL=v=>new Date(Math.round((v-25569)*864e5)).toISOString().slice(0,10);
const OB=()=>window.ASIS_OBRA&&window.ASIS_OBRA()||null;
const cort=(s,n=60)=>{s=String(s||'');return s.length>n?s.slice(0,n-1)+'…':s};
const pctL=x=>x==null?'—':Math.round(x*100)+'%';
const cmpN=(a,b)=>{const x=String(a).split('.').map(Number),y=String(b).split('.').map(Number);for(let i=0;i<Math.max(x.length,y.length);i++){const d=(x[i]||0)-(y[i]||0);if(d)return d}return 0};
const CNC=[['A','Mala planificación'],['B','Terminación de un trabajo anterior'],['C','Terminación de un trabajo anterior propio'],['D','Falta de información'],['E','Cambios en el diseño'],['F','Ausencia no planificada'],['G','Falta de personal'],['H','Falta de materiales, equipos o andamios'],['I','Cambios del cliente'],['J','Falta de supervisión'],['K','Estimación incorrecta de tiempo'],['L','Requerimientos externos al proyecto'],['M','Condiciones meteorológicas'],['N','Condiciones inseguras de trabajo'],['O','Mala definición del proyecto'],['P','Mala calidad o retrabajo'],['Q','Rendimiento inferior al esperado'],['R','Malas condiciones del entorno'],['S','Cierre por vacaciones o abandono'],['T','Reorganización de tareas'],['U','Avería de maquinaria'],['V','Otras']];
const CAT=[['pl','Planos / información'],['mat','Materiales'],['mo','Mano de obra'],['eq','Equipos / herramientas'],['fr','Frente / tarea anterior'],['ap','Aprobación / calidad']];
const AREAS=['COMPRAS','RESIDENCIA DE OBRA','OFICINA TÉCNICA / PROYECTISTA','SUBCONTRATISTA','COMITENTE'];
const PRIOS=['ALTA','MEDIA','BAJA'];
const FEST=['Sin comprometer','Comprometida','En curso','Cumplida','Atrasada'];
/* cosas típicas a preparar según lo que dice el ítem; ant = días antes del inicio del ítem */
const SUG=[
 {k:'ladrillo',re:/ladrillo|mamposter/i,no:/tramafix|revoque|encuentro|envarillado|dintel/i,rt:/ladrillo/i,txt:'Pedir ladrillos (por tandas) y cemento/cal para la mampostería',ant:14,area:'COMPRAS',prio:'ALTA',mat:1},
 {k:'hierro',no:/^\s*para |excavac|relleno/i,re:/encadenado|columna|viga|zapata|fuste|losa|canal[oó]n|dintel/i,rt:/hierro|doblado/i,txt:'Planilla de doblado y pedido de hierro',ant:7,area:'RESIDENCIA DE OBRA',prio:'ALTA',mat:1},
 {k:'hormigon',no:/^\s*para |excavac|relleno/i,re:/hormig[oó]n|encadenado|columna|viga|zapata|losa/i,rt:/hormig/i,txt:'Proveedor de hormigón y dosificación definidos',ant:5,area:'RESIDENCIA DE OBRA',prio:'MEDIA'},
 {k:'encofrado',no:/^\s*para |excavac|relleno/i,re:/encadenado|columna|viga|losa|canal[oó]n|encofrado/i,rt:/encofrado|puntal/i,txt:'Encofrado y puntales disponibles en obra',ant:5,area:'COMPRAS',prio:'MEDIA',mat:1},
 {k:'revoque',re:/revoque/i,rt:/arena|\bcal\b|cemento/i,txt:'Arena, cal y cemento acopiados para el revoque',ant:7,area:'COMPRAS',prio:'MEDIA',mat:1},
 {k:'embutidos',re:/revoque/i,rt:/embutid|ca[ñn]er/i,txt:'Cañerías y cajas embutidas terminadas antes de revocar',ant:7,area:'RESIDENCIA DE OBRA',prio:'ALTA'},
 {k:'bajopiso',re:/contrapiso/i,rt:/bajo (contra)?piso|ca[ñn]er/i,txt:'Cañerías bajo piso colocadas y probadas antes del contrapiso',ant:7,area:'RESIDENCIA DE OBRA',prio:'ALTA'},
 {k:'chapa',re:/chapa|techo|cubierta|tinglado/i,no:/parapeto|remate|ladrillo|cielorraso/i,rt:/chapa|techo/i,txt:'Orden de compra de chapas y estructura del techo',ant:35,area:'COMPRAS',prio:'ALTA',mat:1},
 {k:'aberturas',re:/abertura|puerta|ventana|blindex|vidrio|alumin|mampara/i,no:/viga|dintel|encadenado|hormig|mamposter|revoque|amurad/i,rt:/abertura|puerta|ventana|blindex|carpinter/i,txt:'Orden de fabricación de aberturas con medidas definitivas',ant:28,area:'SUBCONTRATISTA',prio:'MEDIA'},
 {k:'piso',re:/\bpiso|porcelanato|cer[aá]mic|revestimiento|z[oó]calo/i,rt:/piso|revestim|porcelanato|cer[aá]mic/i,txt:'Elegir con el cliente y pedir pisos y revestimientos',ant:21,area:'COMPRAS',prio:'MEDIA',mat:1},
 {k:'pintura',re:/pintura|l[aá]tex|esmalte/i,rt:/pintura|color/i,txt:'Definir colores con el cliente y pedir pintura',ant:10,area:'COMPRAS',prio:'BAJA',mat:1},
 {k:'sanitarios',re:/sanitari|artefacto|inodoro|lavatorio|grifer|juego de ba/i,rt:/artefacto|sanitari/i,txt:'Confirmar fecha de entrega de artefactos sanitarios',ant:30,area:'COMITENTE',prio:'MEDIA'},
 {k:'electrico',re:/el[eé]ctric|tablero|cableado|tomacorriente|interruptor|luminaria/i,rt:/el[eé]ctric|cable/i,txt:'Pedido de materiales eléctricos',ant:10,area:'COMPRAS',prio:'MEDIA',mat:1},
 {k:'sanitaria',re:/agua corriente|desag|cloacal|pluvial|ca[ñn]o /i,rt:/ca[ñn]o|accesorio|cloacal|desag/i,txt:'Pedido de caños y accesorios sanitarios',ant:10,area:'COMPRAS',prio:'MEDIA',mat:1},
 {k:'retro',re:/excavac|zanja|movimiento de suelo|desmonte|limpieza (del |de )?terreno|destronque/i,rt:/retro|m[aá]quina|excavadora/i,txt:'Coordinar retroexcavadora (día, horas y acceso a obra)',ant:7,area:'SUBCONTRATISTA',prio:'ALTA'},
 {k:'sapito',re:/relleno|compacta|terrapl|contrapiso|enripiado|base de piso/i,rt:/sapito|compactador|vibro/i,txt:'Coordinar compactador (sapito) y combustible',ant:5,area:'COMPRAS',prio:'MEDIA'},
 {k:'cielorraso',re:/cielorraso|durlock|yeso/i,rt:/placa|perfil|cielorraso|durlock/i,txt:'Pedido de placas y perfiles para cielorraso',ant:10,area:'COMPRAS',prio:'MEDIA',mat:1}];

const vacio=()=>({inicio:'',items:{},meta:0.85,restr:[],sem:[],fases:[],chk:{},desc:{},reglas:[]});
/* recordatorios propios del usuario: palabras del ítem -> qué preparar y cuántos días antes */
const nzL=x=>String(x||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const palsDe=p=>String(p||'').split(/[,;\n]/).map(nzL).map(x=>x.trim()).filter(Boolean);
function reglasSug(D){return (D.reglas||[]).map(g=>{const P=palsDe(g.pal);return{k:g.id,re:{test:d=>P.length?P.some(p=>nzL(d).includes(p)):false},rt:{test:x=>nzL(x).trim()===nzL(g.txt).trim()},txt:g.txt,ant:+g.ant||0,area:g.area||'COMPRAS',prio:g.prio||'MEDIA',propia:1}})}
function norm(d){const v=vacio();d=d&&typeof d==='object'?d:{};for(const k in v)if(d[k]==null)d[k]=v[k];return d}
const semDe=(D,f)=>D.inicio&&f?Math.floor(difL(f,D.inicio)/7)+1:0;
const iniSem=(D,s)=>addL(D.inicio,(s-1)*7);
const finSem=(D,s)=>addL(D.inicio,(s-1)*7+6);
/* ítems: los del presupuesto + las semanas de cada uno (importadas del cronograma detallado);
   si un ítem no tiene semanas, toma las del rubro en el cronograma del presupuesto */
function itemsDe(D,P){const m={};
  ((P&&P.items)||[]).forEach(i=>{if(!i.n)return;m[String(i.n)]={n:String(i.n),desc:i.desc||'',zona:i.sector||'',ud:i.unidad||'',cant:i.cant}});
  Object.entries(D.items||{}).forEach(([n,x])=>{const b=m[n]||{n,desc:'',zona:'',ud:x.ud||'',cant:x.cant};m[n]={...b,desc:b.desc||x.desc||'',zona:b.zona||x.zona||'',a:x.a,b:x.b}});
  const C=P&&P.cronograma;
  if(C&&C.rubros&&D.inicio)Object.values(m).forEach(it=>{if(it.a)return;const c=C.rubros[String(it.n).split('.')[0]];if(!c||!c.tramos||!c.tramos.length)return;
    const d=c.tramos.map(t=>t.d).sort()[0],h=c.tramos.map(t=>t.h).sort().pop();it.a=Math.max(1,semDe(D,d));it.b=Math.max(it.a,semDe(D,h));it.aprox=true});
  return Object.values(m).sort((a,b)=>cmpN(a.n,b.n))}
function reqDe(D,IM,r){if(r.reprog)return r.reprog;const it=r.item&&IM.get(String(r.item));
  if(it&&it.a&&D.inicio&&r.ant!==''&&r.ant!=null)return addL(iniSem(D,it.a),-Number(r.ant));return r.req||''}
const estR=(r,req,h)=>r.lib?'LIBERADA':req&&req<h?'VENCIDA':'PENDIENTE';
function estItem(D,n){const ab=D.restr.filter(r=>String(r.item)===String(n)&&!r.lib).length;if(ab)return 'RESTRINGIDA';const c=D.chk[n];if(!c)return 'SIN ANALIZAR';
  const v=CAT.map(([k])=>c[k]||'');if(v.some(x=>x==='PEND'))return 'RESTRINGIDA';if(v.every(x=>x==='OK'||x==='N/A'))return 'LIBERADA';return 'SIN ANALIZAR'}
const clsE=e=>({LIBERADA:'lib','RESTRINGIDA':'res','SIN ANALIZAR':'sin',VENCIDA:'ven',PENDIENTE:'pen'})[e]||'sin';
function sugerencias(D,its,h){if(!D.inicio)return[];const sa=semDe(D,h);const out=[];const visto=new Set();const IM=new Map(its.map(i=>[i.n,i]));
  for(const it of its){if(!it.a||it.a<sa)continue;const ini=iniSem(D,it.a);const rub=String(it.n).split('.')[0];
    for(const s of [...SUG,...reglasSug(D)]){if(!s.re.test(it.desc||'')||(s.no&&s.no.test(it.desc||'')))continue;const g=s.k+'|'+rub;if(visto.has(g)||D.desc[g])continue;
      if(s.mat&&D.chk[it.n]&&D.chk[it.n].mat==='OK')continue;
      /* ya cubierto por una restricción del mismo tipo en este ítem o en uno del mismo rubro que empieza cerca (±4 semanas) */
      if(D.restr.some(r=>{if(!(r.sug===s.k||s.rt.test(r.txt||'')))return false;const ri=String(r.item||'');if(ri===it.n)return true;if(ri.split('.')[0]!==rub)return false;const x=IM.get(ri);return !!(x&&x.a&&Math.abs(x.a-it.a)<=4)}))continue;
      const req=addL(ini,-s.ant);if(difL(req,h)>21)continue;visto.add(g);
      out.push({k:s.k,g,item:it.n,desc:it.desc,txt:s.txt,ant:s.ant,area:s.area,prio:s.prio,req,ini})}}
  return out.sort((a,b)=>a.req.localeCompare(b.req))}

/* ---------- datos ---------- */
async function datos(oid,P){let c=CACHE[oid];if(c&&Date.now()-c.t<60000&&(c.pres||!P))return c;
  const doc=norm(await window.LPB.get(oid));if(!P){try{P=await window.PDB.get(oid)}catch(e){P=null}}
  if(!doc.inicio)doc.inicio=(P&&P.cronograma&&P.cronograma.inicio)||(S.obras.find(o=>o.id===oid)||{}).inicio||'';
  c=CACHE[oid]={doc,pres:P,t:Date.now()};return c}
/* avisos para "Mi día" y la campana */
async function avisos(oid,P){const{doc:D,pres}=await datos(oid,P);const h=hoyL();const items=[],eventos=[];
  if(!D.restr.length&&!D.sem.length&&!Object.keys(D.items).length)return{items,eventos};
  const its=itemsDe(D,pres);const IM=new Map(its.map(i=>[i.n,i]));
  D.restr.forEach(r=>{if(r.lib)return;const req=reqDe(D,IM,r);if(!req)return;const dd=difL(req,h);if(dd>21)return;
    items.push({g:dd<0?'v':dd<=7?'s':'l',tipo:'Planificación',t:`Preparar: ${r.txt}`,d:(dd<0?`Tenía que estar el ${fL(req)}`:dd===0?'Tiene que estar hoy':`Tiene que estar el ${fL(req)} · faltan ${dd} día${dd===1?'':'s'}`)+(r.item?` · ítem ${r.item}`:'')+(r.area?` · ${r.area}`:''),a:'Ver',go:{tab:'planificacion',lps:'prep'},f:req});
    eventos.push({f:req,c:'',t:'Preparar: '+cort(r.txt,40)})});
  const sg=sugerencias(D,its,h);
  if(sg.length)items.push({g:sg.some(s=>s.req<=addL(h,7))?'s':'l',tipo:'Planificación',t:`${sg.length} cosa${sg.length>1?'s':''} para planificar con tiempo`,d:sg.slice(0,2).map(s=>`${s.txt} (ítem ${s.item})`).join(' · '),a:'Revisar',go:{tab:'planificacion',lps:'prep'},f:sg[0].req});
  if(D.inicio){const sa=semDe(D,h);const ant=D.sem.filter(x=>x.s===sa-1);const sinM=ant.filter(x=>!x.ok).length;
    if(sinM)items.push({g:'s',tipo:'Planificación',t:`Cerrar la semana ${sa-1}: marcar qué se cumplió`,d:`${sinM} tarea${sinM>1?'s':''} sin marcar · con esto se calcula el PPC`,a:'Cerrar semana',go:{tab:'planificacion',lps:'sem',s:sa-1},f:h});
    if(sa>0&&!D.sem.some(x=>x.s===sa))items.push({g:'s',tipo:'Planificación',t:`Comprometer el plan de la semana ${sa}`,d:'Elegí qué se va a hacer esta semana: solo tareas liberadas',a:'Armar semana',go:{tab:'planificacion',lps:'sem',s:sa},f:h})}
  return{items,eventos}}

async function cargar(oid){if(L.cargando)return;L.cargando=true;L.err='';
  try{delete CACHE[oid];const c=await datos(oid,null);L.doc=c.doc;L.pres=c.pres;
    try{L.peds=window.MDB?await window.MDB.list(oid):[]}catch(e){L.peds=[]}}
  catch(e){L.doc=norm(null);L.pres=null;L.err='No se pudo leer la planificación. Revisá la conexión.'}
  L.oid=oid;L.cargando=false;L.form=null;L.conf=null;L.rep=null;L.abierto=null;L.imp=null;L.la=null;L.sem=null;render()}
async function guardar(){CACHE[L.oid]={doc:L.doc,pres:L.pres,t:Date.now()};
  try{await window.LPB.save(L.oid,L.doc)}catch(e){toast('No se pudo guardar la planificación. Revisá la conexión.')}
  if(window.MIDIA)window.MIDIA.recargar()}

/* ---------- vistas ---------- */
function render(){const root=document.getElementById('lps-root');if(!root)return;const o=OB();
  if(!o){root.innerHTML='<div class="panel" style="padding:16px">Elegí una obra.</div>';return}
  if(o.id!==L.oid){root.innerHTML='<p class="sub">Cargando…</p>';cargar(o.id);return}
  if(window.LPS_IR){const g=window.LPS_IR;window.LPS_IR=null;if(g.lps)L.v=g.lps;if(g.s)L.sem=g.s}
  const D=L.doc,h=hoyL();const its=itemsDe(D,L.pres);const IM=new Map(its.map(i=>[i.n,i]));const ctx={D,h,its,IM,sa:D.inicio?semDe(D,h):0};
  const urg=D.restr.filter(r=>{if(r.lib)return false;const q=reqDe(D,IM,r);return q&&difL(q,h)<=7}).length;
  const V=[['prep',`Para preparar${urg?` (${urg})`:''}`],['la','Look Ahead'],['sem','Semana'],['ppc','PPC y causas'],['fases','Fases'],['rut','Reunión semanal']];
  const foco=document.activeElement&&document.activeElement.id;
  root.innerHTML=`<div class="lps-top"><h2>Planificación</h2><span class="sub">${D.inicio?`Semana ${ctx.sa} de obra · empezó el ${fC(D.inicio)}`:'Falta la fecha de inicio de obra'}</span></div>
  <div class="subnav-p">${V.map(([k,t])=>`<button class="chip-p" data-lact="v" data-v="${k}" aria-pressed="${L.v===k}">${t}</button>`).join('')}</div>
  ${L.err?`<div class="panel lps-aviso">${esc(L.err)}</div>`:''}
  ${L.imp?vImp():''}
  ${!D.inicio?vInicio():''}
  ${({prep:vPrep,la:vLA,sem:vSem,ppc:vPPC,fases:vFases,rut:vRut})[L.v](ctx)}`;
  if(foco){const el=document.getElementById(foco);if(el&&root.contains(el))el.focus()}
  if(window.LATERAL)window.LATERAL()}

const btnImp=()=>`<label class="btn">Importar Excel LPS<input type="file" id="lps-imp" accept=".xlsx,.xlsm,.xls" hidden></label>`;
function vInicio(){return `<div class="panel lps-ini"><b>¿Cuándo empezó la obra?</b><span class="sub">Con esa fecha se cuentan las semanas del cronograma. También podés importar tu Excel de planificación y se carga todo.</span>
  <div class="bar"><input type="date" id="lps-fini"><button class="btn primary" data-lact="fini">Guardar fecha</button>${btnImp()}</div></div>`}
function vImp(){const x=L.imp;return `<div class="panel lps-imp"><b>Encontré en ${esc(x.nombre)}:</b>
  <ul>${x.res.inicio?`<li>Inicio de obra: <b>${fC(x.res.inicio)}</b></li>`:''}<li><b>${Object.keys(x.res.items).length}</b> ítems con sus semanas</li><li><b>${x.res.restr.length}</b> restricciones (${x.res.restr.filter(r=>!r.lib).length} abiertas)</li><li><b>${x.res.sem.length}</b> tareas de planes semanales</li><li><b>${Object.keys(x.res.chk).length}</b> ítems analizados</li><li><b>${x.res.fases.length}</b> fases</li></ul>
  ${L.doc.restr.length||L.doc.sem.length?'<p class="sub">Esto reemplaza lo que ya está cargado en esta obra.</p>':''}
  <div class="bar"><button class="btn primary" data-lact="impok">Cargar</button><button class="btn ghost" data-lact="impno">Cancelar</button></div></div>`}

function vPrep(ctx){const{D,h,IM}=ctx;
  const R=D.restr.map(r=>{const req=reqDe(D,IM,r);return{r,req,e:estR(r,req,h),dd:req?difL(req,h):null}});
  const po=x=>PRIOS.indexOf(x.r.prio)<0?1:PRIOS.indexOf(x.r.prio);
  const ord=(a,b)=>(a.req||'9').localeCompare(b.req||'9')||po(a)-po(b);
  const G=[['ven','Vencidas: ya tendrían que estar listas',x=>x.e==='VENCIDA'],['sem','Para esta semana',x=>x.e==='PENDIENTE'&&x.dd!=null&&x.dd<=7],['prox','Próximas 3 semanas',x=>x.e==='PENDIENTE'&&x.dd!=null&&x.dd>7&&x.dd<=21],['mas','Más adelante',x=>x.e==='PENDIENTE'&&(x.dd==null||x.dd>21)]];
  const lib=R.filter(x=>x.e==='LIBERADA').sort((a,b)=>(b.r.lib||'').localeCompare(a.r.lib||''));
  const sg=sugerencias(D,ctx.its,h);
  const n=k=>R.filter(G.find(g=>g[0]===k)[2]).length;
  return `<div class="lps-res"><span class="lps-k ven"><b>${n('ven')}</b> vencidas</span><span class="lps-k pen"><b>${n('sem')}</b> esta semana</span><span class="lps-k"><b>${n('prox')}</b> próximas 3 sem.</span><span class="lps-k lib"><b>${lib.length}</b> listas</span></div>
  <div class="bar lps-tools"><button class="btn primary" data-lact="nueva">+ Nueva restricción</button>${D.inicio?btnImp():''}</div>
  ${L.form?vForm(ctx):''}
  ${D.inicio?`<div class="panel lps-sug"><div><b>Para planificar con tiempo</b> <span class="sub">· sugerencias según lo que empieza en las próximas semanas</span></div>
    <div class="bar lps-sgb"><button class="btn sm" data-lact="nueva">+ Agregar algo para preparar</button><button class="btn sm" data-lact="rnueva">+ Recordatorio automático</button>${(D.reglas||[]).length?`<button class="btn sm ghost" data-lact="rver">Mis recordatorios (${D.reglas.length})</button>`:''}</div>
    ${L.regla?vRegla(ctx):''}${L.verReglas&&!L.regla&&(D.reglas||[]).length?vReglas(D):''}
    ${sg.length?'':'<span class="sub">Por ahora no hay nada sugerido para las próximas semanas.</span>'}
    ${sg.map(s=>`<div class="lps-sg"><div class="lps-sgt"><b>${esc(s.txt)}</b><span class="sub">Ítem ${esc(s.item)} · ${esc(cort(s.desc,55))} · empieza ${fL(s.ini)}</span><span class="sub">${s.req<h?`<b class="lps-rojo">Ya tendría que estar (${fL(s.req)})</b>`:`Tenerlo para el ${fL(s.req)} · ${s.ant} días antes`}</span></div>
      <div class="bar"><button class="btn sm primary" data-lact="sugok" data-k="${s.k}" data-item="${esc(s.item)}">Agregar</button><button class="btn sm ghost" data-lact="sugno" data-g="${esc(s.g)}">No hace falta</button></div></div>`).join('')}</div>`:''}
  ${G.map(([k,t,fn])=>{const xs=R.filter(fn).sort(ord);return xs.length?`<section class="lps-g"><h3 class="lps-h ${k}">${t} <span class="num">(${xs.length})</span></h3>${xs.map(x=>card(x,ctx)).join('')}</section>`:''}).join('')}
  ${lib.length?`<section class="lps-g"><button class="btn ghost" data-lact="verlib">${L.verLib?'Ocultar':'Ver'} las ${lib.length} ya listas</button>${L.verLib?lib.map(x=>card(x,ctx)).join(''):''}</section>`:''}
  ${!R.length&&!sg.length?`<div class="panel lps-vacio"><b>Todavía no hay nada para preparar.</b><span class="sub">Anotá lo que tiene que estar listo antes de cada tarea (materiales, planos, subcontratos, aprobaciones) y te aviso con tiempo en "Mi día".</span></div>`:''}`}
function vRegla(ctx){const g=L.regla;const sel=(n,L2,v)=>`<select name="${n}">${L2.map(x=>`<option ${x===v?'selected':''}>${esc(x)}</option>`).join('')}</select>`;
  return `<form class="lps-rf" id="lps-rf" autocomplete="off"><b>${g.nuevo?'Nuevo recordatorio automático':'Editar recordatorio'}</b>
  <span class="sub">Cada vez que en el cronograma se acerque un ítem que diga alguna de estas palabras, te lo sugiero acá y en "Mi día".</span>
  <div class="form" style="padding:0">
    <label class="wide">Qué hay que hacer o pedir<input type="text" name="txt" id="lps-rtxt" value="${esc(g.txt||'')}" placeholder="Ej.: Coordinar retro / Pedir sapito" required></label>
    <label class="wide">Cuando el ítem diga… <span class="sub">(palabras separadas por coma)</span><input type="text" name="pal" value="${esc(g.pal||'')}" placeholder="Ej.: excavación, zanja, relleno" required></label>
    <label>Días antes<input type="number" name="ant" min="0" value="${g.ant??7}"></label>
    <label>Prioridad${sel('prio',PRIOS,g.prio||'MEDIA')}</label>
    <label>Quién se ocupa${sel('area',AREAS,g.area||'COMPRAS')}</label>
  </div>
  <div class="bar"><button class="btn primary">Guardar</button><button type="button" class="btn ghost" data-lact="rcancel">Cancelar</button></div></form>`}
function vReglas(D){return `<div class="lps-rl">${D.reglas.map(g=>`<div class="lps-ri"><div class="lps-sgt"><b>${esc(g.txt)}</b><span class="sub">Cuando diga: ${esc(g.pal)} · ${+g.ant||0} días antes</span></div>
  <div class="bar">${L.rconf===g.id?`<button class="btn sm danger" data-lact="rborrar" data-id="${g.id}">Sí, borrar</button><button class="btn sm ghost" data-lact="rnoconf">No</button>`:`<button class="btn sm ghost" data-lact="redit" data-id="${g.id}">Editar</button><button class="btn sm ghost" data-lact="rconf" data-id="${g.id}">Borrar</button>`}</div></div>`).join('')}</div>`}
function estPed(p){const its=p.items||[];const ok=its.filter(i=>i.rec&&(i.rec.cant==null||+i.rec.cant>=+i.cant)).length;return !its.length?'sin ítems':ok>=its.length?'llegó todo':`${ok} de ${its.length} llegaron`}
function card(x,ctx){const{r,req,e,dd}=x;const it=r.item&&ctx.IM.get(String(r.item));const ped=r.ped&&L.peds.find(p=>p.id===r.ped);
  const cuando=e==='LIBERADA'?`Lista el ${fL(r.lib)}`:!req?'Sin fecha':dd<0?`Venció hace ${-dd} día${dd===-1?'':'s'}`:dd===0?'Hoy':`${fL(req)} · faltan ${dd} día${dd===1?'':'s'}`;
  return `<div class="lps-c ${clsE(e)}">
    <div class="lps-c1"><b>${esc(r.txt)}</b><span class="lps-q ${clsE(e)}">${cuando}</span></div>
    ${it||r.item?`<div class="sub">Ítem ${esc(r.item)}${it?` · ${esc(cort(it.desc,60))}${it.a&&ctx.D.inicio?` · empieza ${fL(iniSem(ctx.D,it.a))}`:''}`:''}${r.ant!==''&&r.ant!=null?` · ${r.ant} días antes`:''}${e==='VENCIDA'&&req?` · era para el ${fL(req)}`:''}</div>`:''}
    <div class="sub">${[r.prio,r.area,r.resp].filter(Boolean).map(esc).join(' · ')}${r.nrep?` · reprogramada ${r.nrep} vez${r.nrep>1?'es':''}`:''}</div>
    ${r.obs?`<div class="lps-obs">${esc(r.obs)}</div>`:''}
    ${ped?`<div class="sub">Pedido N° ${esc(ped.numero)} · ${estPed(ped)}</div>`:''}
    ${L.rep===r.id?`<div class="bar"><input type="date" id="lps-rep" value="${req||ctx.h}"><button class="btn sm primary" data-lact="repok" data-id="${r.id}">Guardar fecha</button><button class="btn sm ghost" data-lact="repno">Cancelar</button></div>`:''}
    ${L.conf===r.id?`<div class="bar"><span class="sub">¿Borrar esta restricción?</span><button class="btn sm danger" data-lact="borrar" data-id="${r.id}">Sí, borrar</button><button class="btn sm ghost" data-lact="noconf">No</button></div>`:''}
    <div class="bar lps-acc">${e==='LIBERADA'?`<button class="btn sm" data-lact="reabrir" data-id="${r.id}">Volver a pendiente</button>`:`<button class="btn sm primary" data-lact="lib" data-id="${r.id}">Listo ✓</button>`}
      ${ped||e!=='LIBERADA'?`<button class="btn sm" data-lact="ped" data-id="${r.id}">${ped?'Ver pedido':'Armar pedido'}</button>`:''}
      ${e!=='LIBERADA'?`<button class="btn sm" data-lact="rep" data-id="${r.id}">Cambiar fecha</button>`:''}
      <button class="btn sm ghost" data-lact="edit" data-id="${r.id}">Editar</button><button class="btn sm ghost" data-lact="conf" data-id="${r.id}">Borrar</button></div></div>`}
function vForm(ctx){const f=L.form;const sel=(n,L2,v)=>`<select name="${n}">${L2.map(x=>`<option ${x===v?'selected':''}>${esc(x)}</option>`).join('')}</select>`;
  return `<form class="panel lps-f" id="lps-f" autocomplete="off"><h3>${f.nuevo?'Nueva restricción':'Editar restricción'}</h3>
  <div class="form" style="padding:0">
    <label class="wide">Qué tiene que estar listo<input type="text" name="txt" id="lps-ftxt" value="${esc(f.txt||'')}" placeholder="Ej.: Pedido de ladrillo hueco (primera entrega)" required></label>
    <label>Ítem del cronograma<input type="text" name="item" value="${esc(f.item||'')}" list="lps-its" placeholder="Ej.: 5.3"></label>
    <label>Días de anticipación<input type="number" name="ant" min="0" value="${f.ant??''}" placeholder="Ej.: 14"></label>
    <label>Fecha requerida (si no hay ítem)<input type="date" name="req" value="${f.req||''}"></label>
    <label>Prioridad${sel('prio',PRIOS,f.prio||'MEDIA')}</label>
    <label>Área${sel('area',AREAS,f.area||'COMPRAS')}</label>
    <label>Responsable<input type="text" name="resp" value="${esc(f.resp||'')}"></label>
    <label class="wide">Observación<input type="text" name="obs" value="${esc(f.obs||'')}"></label>
  </div>
  <p class="sub">Con ítem y anticipación, la fecha se calcula sola: inicio del ítem en el cronograma menos esos días.</p>
  <datalist id="lps-its">${ctx.its.map(i=>`<option value="${esc(i.n)}">${esc(i.n+' · '+cort(i.desc,60))}</option>`).join('')}</datalist>
  <div class="bar"><button class="btn primary">Guardar</button><button type="button" class="btn ghost" data-lact="cancel">Cancelar</button></div></form>`}

function vLA(ctx){const{D,sa}=ctx;if(!D.inicio)return '';const s0=L.la||Math.max(1,sa);const W=[0,1,2,3,4,5].map(i=>s0+i);
  const cont=i=>i.b-i.a+1>=20;/* alquileres y servicios que duran toda la obra */
  const xs=ctx.its.filter(i=>i.a&&i.b&&i.a<=W[5]&&i.b>=W[0]&&!cont(i));const E=xs.map(i=>estItem(D,i.n));const c=k=>E.filter(e=>e===k).length;
  return `<div class="bar between lps-wk"><div class="bar"><button class="btn sm" data-lact="la" data-d="-1" aria-label="Semana anterior">‹</button><b>Semanas ${W[0]} a ${W[5]}</b><button class="btn sm" data-lact="la" data-d="1" aria-label="Semana siguiente">›</button>${s0!==Math.max(1,sa)?'<button class="btn sm ghost" data-lact="la" data-d="0">Hoy</button>':''}</div>
    <span class="sub">${fL(iniSem(D,W[0]))} al ${fL(finSem(D,W[5]))}</span></div>
  <div class="lps-res"><span class="lps-k"><b>${xs.length}</b> ítems</span><span class="lps-k lib"><b>${c('LIBERADA')}</b> liberados</span><span class="lps-k ven"><b>${c('RESTRINGIDA')}</b> restringidos</span><span class="lps-k pen"><b>${c('SIN ANALIZAR')}</b> sin analizar</span></div>
  <p class="sub">Tocá un ítem para revisar si está todo listo: planos, materiales, mano de obra, equipos, frente libre y aprobaciones. Solo los liberados pasan al plan de la semana.</p>
  ${xs.length?`<div class="lps-la"><div class="lps-lah"><span>Ítem</span>${W.map(w=>`<span class="${w===sa?'hoy':''}">S${w}</span>`).join('')}<span>Estado</span></div>
  ${xs.map((i,k)=>{const e=E[k];const ab=D.restr.filter(r=>String(r.item)===i.n&&!r.lib).length;
    return `<div class="lps-lar ${L.abierto===i.n?'abierto':''}"><button class="lps-lai" data-lact="chk" data-n="${esc(i.n)}"><b>${esc(i.n)}</b> ${esc(cort(i.desc,70))}${D.real&&(D.real.items||{})[i.n]?` <span class="lps-pc">${Math.round(D.real.items[i.n]*100)}% hecho</span>`:''}${i.zona?` <span class="sub">· ${esc(i.zona)}</span>`:''}${i.aprox?' <span class="sub">(semanas del rubro)</span>':''}</button>${W.map(w=>`<span class="lps-w ${w>=i.a&&w<=i.b?'on':''} ${w===sa?'hoy':''}"></span>`).join('')}<span class="lps-e ${clsE(e)}">${e==='SIN ANALIZAR'?'Sin analizar':e==='LIBERADA'?'Liberado':'Restringido'}${ab?` · ${ab}`:''}</span></div>${L.abierto===i.n?vChk(ctx,i):''}`}).join('')}</div>`:'<div class="panel lps-vacio">No hay ítems del cronograma en estas semanas.</div>'}`}
function vChk(ctx,i){const c=ctx.D.chk[i.n]||{};const R=ctx.D.restr.filter(r=>String(r.item)===i.n);
  return `<div class="lps-chk"><div class="sub">Empieza ${fL(iniSem(ctx.D,i.a))} · termina ${fL(finSem(ctx.D,i.b))}${i.cant?` · ${esc(String(i.cant))} ${esc(i.ud||'')}`:''}</div>
  <div class="lps-cg">${CAT.map(([k,t])=>`<div class="lps-ci"><span>${t}</span><div class="lps-seg">${['OK','PEND','N/A'].map(v=>`<button type="button" data-lact="ck" data-n="${esc(i.n)}" data-c="${k}" data-val="${v}" aria-pressed="${c[k]===v}" class="${v==='PEND'?'pend':v==='OK'?'ok':''}">${v==='PEND'?'Falta':v}</button>`).join('')}</div></div>`).join('')}</div>
  <div class="bar"><input type="text" placeholder="Responsable (último planificador)" data-ckf="resp" data-n="${esc(i.n)}" value="${esc(c.resp||'')}"><input type="text" placeholder="Nota" data-ckf="obs" data-n="${esc(i.n)}" value="${esc(c.obs||'')}" style="flex:1 1 200px"></div>
  ${R.length?`<div class="sub">Restricciones: ${R.map(r=>`${r.lib?'✓':'•'} ${esc(r.txt)}`).join(' · ')}</div>`:''}
  <div class="bar"><button class="btn sm" data-lact="ckok" data-n="${esc(i.n)}">Todo OK</button><button class="btn sm" data-lact="nueva" data-item="${esc(i.n)}">+ Restricción para este ítem</button></div></div>`}

function vSem(ctx){const{D,sa}=ctx;if(!D.inicio)return '';const s=L.sem||Math.max(1,sa);const T=D.sem.filter(x=>x.s===s);
  const cum=T.filter(x=>x.ok==='SI').length,marc=T.filter(x=>x.ok).length;
  const ya=new Set(T.map(x=>String(x.item)));const cand=ctx.its.filter(i=>i.a&&i.a<=s&&i.b>=s&&i.b-i.a+1<20&&!ya.has(i.n));const libs=cand.filter(i=>estItem(D,i.n)==='LIBERADA');
  const ultR=[...D.sem].reverse().find(x=>x.resp);
  return `<div class="bar between lps-wk"><div class="bar"><button class="btn sm" data-lact="sw" data-d="-1" aria-label="Semana anterior">‹</button><b>Semana ${s}</b><button class="btn sm" data-lact="sw" data-d="1" aria-label="Semana siguiente">›</button>${s!==Math.max(1,sa)?'<button class="btn sm ghost" data-lact="sw" data-d="0">Esta semana</button>':''}</div>
    <span class="sub">${fL(iniSem(D,s))} al ${fL(finSem(D,s))}${s===sa?' · en curso':s<sa?' · pasada':' · próxima'}</span></div>
  <div class="lps-res"><span class="lps-k"><b>${T.length}</b> comprometidas</span><span class="lps-k lib"><b>${cum}</b> cumplidas</span>${T.length?`<span class="lps-k ${marc<T.length?'pen':cum/T.length>=(D.meta||.85)?'lib':'ven'}">PPC <b>${pctL(cum/T.length)}</b>${marc<T.length?` · faltan marcar ${T.length-marc}`:''}</span>`:''}</div>
  ${T.length?`<div class="lps-st">${T.map(x=>{const e=x.item?estItem(D,x.item):'';return `<div class="lps-t ${x.ok==='SI'?'si':x.ok==='NO'?'no':''}">
    <div class="lps-tt"><b>${x.item?esc(x.item)+' · ':''}${esc(x.act||'')}</b><span class="sub">${[x.zona,e&&e!=='LIBERADA'?(e==='RESTRINGIDA'?'⚠ con restricciones':'sin analizar'):''].filter(Boolean).map(esc).join(' · ')}</span>
      <input type="text" class="lps-in" placeholder="Responsable" data-sf="resp" data-id="${x.id}" value="${esc(x.resp||'')}"></div>
    <div class="lps-seg lps-sn"><span class="sub">¿Se cumplió?</span><button type="button" class="ok" data-lact="ok" data-id="${x.id}" data-val="SI" aria-pressed="${x.ok==='SI'}">Sí</button><button type="button" class="pend" data-lact="ok" data-id="${x.id}" data-val="NO" aria-pressed="${x.ok==='NO'}">No</button><button type="button" class="lps-x" data-lact="sdel" data-id="${x.id}" aria-label="Quitar">✕</button></div>
    ${x.ok==='NO'?`<div class="lps-cnc"><select data-sf="cnc" data-id="${x.id}"><option value="">¿Por qué no se cumplió?</option>${CNC.map(([k,t])=>`<option value="${k}" ${x.cnc===k?'selected':''}>${k} · ${t}</option>`).join('')}</select><input type="text" placeholder="Qué hacemos para que no se repita" data-sf="obs" data-id="${x.id}" value="${esc(x.obs||'')}"></div>`:''}</div>`}).join('')}</div>`:`<div class="panel lps-vacio"><b>Todavía no hay nada comprometido para esta semana.</b><span class="sub">Prometé solo lo que está liberado: así el PPC te dice la verdad.</span></div>`}
  <div class="panel lps-add"><b>Agregar al plan de la semana</b>
    ${libs.length?`<button class="btn primary" data-lact="addlib" data-s="${s}">Agregar los ${libs.length} ítems liberados de esta semana</button>`:''}
    ${cand.length?`<div class="lps-cands">${cand.map(i=>{const e=estItem(D,i.n);return `<button class="lps-cand ${clsE(e)}" data-lact="add" data-s="${s}" data-n="${esc(i.n)}" title="${esc(i.desc)}"><b>${esc(i.n)}</b> ${esc(cort(i.desc,42))}<span>${e==='LIBERADA'?'liberado':e==='RESTRINGIDA'?'restringido':'sin analizar'}</span></button>`}).join('')}</div>`:'<span class="sub">No quedan ítems del cronograma para esta semana.</span>'}
    <div class="bar"><input type="text" id="lps-otra" placeholder="Otra tarea (ej.: limpieza de obra)" style="flex:1 1 220px"><button class="btn" data-lact="addotra" data-s="${s}">Agregar</button></div>
    <input type="hidden" id="lps-uresp" value="${esc(ultR?ultR.resp:'')}"></div>`}

function ppcData(D,sa){const max=Math.max(sa,...D.sem.map(x=>x.s||0),1);const W=[];
  for(let s=1;s<=max;s++){const T=D.sem.filter(x=>x.s===s);const c=T.filter(x=>x.ok==='SI').length;W.push({s,n:T.length,c,p:T.length?c/T.length:null})}
  const tn=W.reduce((a,w)=>a+w.n,0),tc=W.reduce((a,w)=>a+w.c,0);return{W,acum:tn?tc/tn:null}}
function vPPC(ctx){const{D,h,IM,sa}=ctx;const meta=D.meta||.85;const{W,acum}=ppcData(D,sa);const conDatos=W.filter(w=>w.n);const ult=[...conDatos].reverse().find(w=>w.s<sa)||conDatos[conDatos.length-1];
  const no=D.sem.filter(x=>x.ok==='NO');const cnt={};no.forEach(x=>{const k=x.cnc||'?';cnt[k]=(cnt[k]||0)+1});const P=Object.entries(cnt).sort((a,b)=>b[1]-a[1]);const tot=no.length;
  const R=D.restr.map(r=>{const q=reqDe(D,IM,r);return{e:estR(r,q,h),ok:r.lib&&q?r.lib<=q:null}});
  const aTiempo=R.filter(x=>x.ok!=null);
  return `<div class="lps-kpi"><div class="panel"><span class="sub">PPC acumulado</span><b class="${acum==null?'':acum>=meta?'okc':'malc'}">${pctL(acum)}</b><span class="sub">meta <input type="number" min="1" max="100" id="lps-meta" value="${Math.round(meta*100)}" style="width:62px">%</span></div>
    <div class="panel"><span class="sub">Última semana cerrada</span><b>${ult?pctL(ult.p):'—'}</b><span class="sub">${ult?`Semana ${ult.s} · ${ult.c} de ${ult.n}`:''}</span></div>
    <div class="panel"><span class="sub">Causa principal</span><b class="lps-causa">${P.length?esc((CNC.find(c=>c[0]===P[0][0])||[0,'Sin causa cargada'])[1]):'—'}</b><span class="sub">${P.length?`${P[0][1]} de ${tot} incumplimientos`:''}</span></div>
    <div class="panel"><span class="sub">Restricciones</span><b>${R.filter(x=>x.e==='VENCIDA').length} vencidas</b><span class="sub">${R.filter(x=>x.e==='PENDIENTE').length} pendientes · ${R.filter(x=>x.e==='LIBERADA').length} listas${aTiempo.length?` · ${pctL(aTiempo.filter(x=>x.ok).length/aTiempo.length)} a tiempo`:''}</span></div></div>
  <div class="panel lps-ch"><b>PPC por semana</b><span class="sub">Tareas cumplidas sobre las comprometidas. La línea es la meta (${Math.round(meta*100)}%).</span>
    <div class="lps-bars" style="--meta:${meta*100}%">${W.map(w=>`<div class="lps-b ${w.s===sa?'hoy':''}" title="Semana ${w.s}: ${w.n?pctL(w.p)+` (${w.c} de ${w.n})`:'sin plan'}"><div class="lps-bv ${w.p==null?'nada':w.p>=meta?'ok':'mal'}" style="height:${w.p==null?2:Math.max(3,w.p*100)}%"></div><span>${w.s}</span></div>`).join('')}</div></div>
  <div class="panel lps-ch"><b>Por qué no se cumplió</b><span class="sub">Atacá la primera causa: es la que más plan te hace perder.</span>
    ${P.length?P.map(([k,n])=>`<div class="lps-pr"><span>${k==='?'?'Sin causa cargada':esc(k+' · '+((CNC.find(c=>c[0]===k)||[0,''])[1]))}</span><div class="lps-pb"><i style="width:${n/tot*100}%"></i></div><b class="num">${n} · ${pctL(n/tot)}</b></div>`).join(''):'<p class="sub">Todavía no hay tareas marcadas como no cumplidas.</p>'}</div>`}

/* avance real: cruza lo certificado + el avance real (borrador) de los contratistas con los ítems del cronograma */
const nzR=x=>String(x||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
const palR=x=>new Set(nzR(x).split(' ').filter(w=>w.length>3));
function itemsAlc(alc,its){const out=new Set();String(alc||'').split(/[·,;]/).map(x=>x.trim()).filter(Boolean).forEach(t=>{
  let m=t.match(/^(\d+)\.x$/i);if(m){its.forEach(i=>{if(String(i.n).split('.')[0]===m[1])out.add(i.n)});return}
  m=t.match(/^(\d+(?:\.\d+)?)\s*[–-]\s*(\d+(?:\.\d+)?)$/);if(m){its.forEach(i=>{if(cmpN(i.n,m[1])>=0&&cmpN(i.n,m[2])<=0)out.add(i.n)});return}
  if(/^\d+(\.\d+)?$/.test(t))out.add(t)});return [...out]}
function pesoItems(P){const w={};((P&&P.items)||[]).forEach(i=>{if(i.n)w[String(i.n)]=((+i.cant||0)*((+i.mat||0)+(+i.mo||0)))||0});return w}
function avFase(D,f,its,P){const ns=itemsAlc(f.alc,its);const R=(D.real&&D.real.items)||{};const W=pesoItems(P);let sw=0,sa=0;
  ns.forEach(n=>{const w=W[n]||1;sw+=w;sa+=w*(+R[n]||0)});return ns.length&&sw?sa/sw:null}
async function syncReal(oid,D,its,P){const cs=await window.CDB.list(oid);const CI=[];
  (cs||[]).forEach(c=>{const ac={};(c.certs||[]).forEach(x=>Object.entries(x.pres||{}).forEach(([k,v])=>ac[k]=(ac[k]||0)+(+v||0)));const rc=(c.real&&c.real.cant)||{};
    (c.items||[]).forEach(i=>{const cant=+i.cant||0;if(!cant)return;const ce=ac[i.id]||0;const r=rc[i.id]!=null&&rc[i.id]!==''?+rc[i.id]:ce;const e=Math.max(ce,Math.min(r,cant));
      CI.push({c:c.id,n:String(i.n||''),k:nzR(i.desc),p:palR(i.desc),cant,e})})});
  const items={};let n0=0;
  its.forEach(it=>{const k=nzR(it.desc);const ex=CI.filter(x=>x.k===k);let m=ex.filter(x=>x.n===it.n);
    if(!m.length){const P2=palR(it.desc);const sc=x=>[...x.p].filter(w=>P2.has(w)).length;const C2=CI.filter(x=>x.n===it.n&&sc(x)>=Math.max(2,Math.ceil(Math.min(x.p.size,P2.size)*0.5)));
      if(C2.length){const mx=Math.max(...C2.map(sc));const top=C2.filter(x=>sc(x)===mx);m=top.length===1?top:[]}}
    if(!m.length&&ex.length===1)m=ex;
    if(!m.length)return;const cant=m.reduce((s,x)=>s+x.cant,0),e=m.reduce((s,x)=>s+x.e,0);const p=cant?Math.min(1,e/cant):0;if(p>0){items[it.n]=Math.round(p*1000)/1000;n0++}});
  const h=hoyL();D.real={fecha:h,items};const sa=semDe(D,h);
  D.fases.forEach(f=>{const a=avFase(D,f,its,P);if(a==null)return;
    f.est=a>=0.999?'Cumplida':a>0?(f.sh&&sa>+f.sh?'Atrasada':'En curso'):(f.si&&sa>+f.si?'Atrasada':(f.est==='Cumplida'||f.est==='En curso'?'Sin comprometer':f.est||'Sin comprometer'))});
  return n0}
function vFases(ctx){const{D}=ctx;const F=D.fases;const h=hoyL();const sa=semDe(D,h);
  return `<div class="panel lps-real"><div><b>Avance real de la obra</b> <span class="sub">${D.real&&D.real.fecha?`actualizado el ${fL(D.real.fecha)} · ${Object.keys(D.real.items||{}).length} ítems con avance`:'todavía no se cargó'}</span></div>
    <span class="sub">Toma lo certificado y el avance real (borrador) de los contratistas, y pone el estado de cada fase según cómo está la obra hoy (semana ${sa}).</span>
    <div class="bar"><button class="btn sm primary" data-lact="freal" ${L.sync?'disabled':''}>${L.sync?'Actualizando…':'Actualizar con el avance real'}</button></div></div>
  <p class="sub">Cada fase termina en un hito. Con los que ejecutan, se planifica de atrás para adelante qué tiene que estar listo para llegar a la fecha.</p>
  ${F.map(f=>{const fh=D.inicio&&f.sh?finSem(D,+f.sh):'';const dv=f.comp&&fh?Math.round(difL(f.comp,fh)/7):null;return `<div class="panel lps-fa">
    <div class="lps-fg"><label class="wide">Fase<input type="text" data-fz="nom" data-id="${f.id}" value="${esc(f.nom||'')}"></label>
    <label>Ítems<input type="text" data-fz="alc" data-id="${f.id}" value="${esc(f.alc||'')}"></label>
    <label>Sem. inicio<input type="number" min="1" data-fz="si" data-id="${f.id}" value="${esc(f.si||'')}"></label>
    <label>Sem. hito<input type="number" min="1" data-fz="sh" data-id="${f.id}" value="${esc(f.sh||'')}"></label>
    <label>Fecha del hito<input type="text" value="${fh?fC(fh):''}" disabled></label>
    <label class="wide">Hito / entregable<input type="text" data-fz="hito" data-id="${f.id}" value="${esc(f.hito||'')}"></label>
    <label class="wide">Quiénes planifican<input type="text" data-fz="quien" data-id="${f.id}" value="${esc(f.quien||'')}"></label>
    <label>Fecha comprometida<input type="date" data-fz="comp" data-id="${f.id}" value="${f.comp||''}"></label>
    <label>Estado<select data-fz="est" data-id="${f.id}">${FEST.map(x=>`<option ${x===(f.est||FEST[0])?'selected':''}>${x}</option>`).join('')}</select></label></div>
    ${D.real?(()=>{const a=avFase(D,f,ctx.its,L.pres);if(a==null)return '';const ns=itemsAlc(f.alc,ctx.its).filter(n=>(D.real.items||{})[n]);const fal=f.sh&&sa>=+f.sh&&a<0.999;
      return `<div class="lps-fav"><span class="lps-fb"><i style="width:${Math.round(a*100)}%"></i></span><b class="num">${Math.round(a*100)}%</b><span class="sub">avance real${ns.length?' · '+ns.slice(0,6).map(n=>`${esc(n)} ${Math.round(D.real.items[n]*100)}%`).join(' · ')+(ns.length>6?' …':''):''}${fal?` · <b class="lps-rojo">${sa===+f.sh?'el hito es esta semana':'el hito era la semana '+esc(f.sh)}</b>`:''}</span></div>`})():''}
    <div class="bar between"><span class="sub">${dv==null?'':dv>0?`<b class="lps-rojo">${dv} semana${dv>1?'s':''} después del hito</b>`:dv<0?`${-dv} semana${dv<-1?'s':''} antes del hito`:'Coincide con el hito'}</span>
      ${L.conf===f.id?`<span class="bar"><button class="btn sm danger" data-lact="fdel" data-id="${f.id}">Sí, borrar fase</button><button class="btn sm ghost" data-lact="noconf">No</button></span>`:`<button class="btn sm ghost" data-lact="conf" data-id="${f.id}">Borrar</button>`}</div></div>`}).join('')}
  <button class="btn" data-lact="fnueva">+ Agregar fase</button>`}

function vRut(ctx){const{D,h,IM,sa}=ctx;const ant=D.sem.filter(x=>x.s===sa-1);const sinM=ant.filter(x=>!x.ok).length;const{W}=ppcData(D,sa);const ult=W.find(w=>w.s===sa-1);
  const R=D.restr.map(r=>{const q=reqDe(D,IM,r);return{e:estR(r,q,h),dd:q?difL(q,h):null}});const ven=R.filter(x=>x.e==='VENCIDA').length,semN=R.filter(x=>x.e==='PENDIENTE'&&x.dd!=null&&x.dd<=7).length;
  const s0=Math.max(1,sa);const sinA=ctx.its.filter(i=>i.a&&i.b&&i.a<=s0+5&&i.b>=s0&&i.b-i.a+1<20&&estItem(D,i.n)==='SIN ANALIZAR').length;const prox=D.sem.filter(x=>x.s===sa+1).length;
  const P=[[`Cerrar la semana ${sa-1}`,ant.length?(sinM?`${sinM} de ${ant.length} sin marcar`:`Lista: ${ant.filter(x=>x.ok==='SI').length} de ${ant.length} cumplidas`):'No hubo plan esa semana',!sinM,{v:'sem',s:sa-1}],
    ['Mirar el PPC y la causa principal',ult&&ult.n?`Semana ${sa-1}: ${pctL(ult.p)} (meta ${Math.round((D.meta||.85)*100)}%)`:'Sin datos de la semana pasada',true,{v:'ppc'}],
    ['Actualizar restricciones',ven||semN?`${ven} vencidas · ${semN} para esta semana`:'Nada urgente',!ven,{v:'prep'}],
    ['Recorrer el Look Ahead (6 semanas)',sinA?`${sinA} ítems sin analizar`:'Todo analizado',!sinA,{v:'la'}],
    [`Comprometer la semana ${sa+1}`,prox?`${prox} tareas comprometidas`:'Todavía vacía',!!prox,{v:'sem',s:sa+1}]];
  return `<div class="panel lps-rut"><b>Reunión semanal · en día fijo, 45 minutos</b><span class="sub">Seguí este orden. Cada paso te lleva a la pantalla donde se hace.</span>
    ${P.map(([t,d,ok,go],i)=>`<button class="lps-paso ${ok?'ok':''}" data-lact="ir" data-v="${go.v}" data-s="${go.s||''}"><span class="lps-n">${ok?'✓':i+1}</span><span><b>${t}</b><span class="sub">${esc(d)}</span></span><span aria-hidden="true">›</span></button>`).join('')}
    <button class="lps-paso" data-lact="ircont"><span class="lps-n">6</span><span><b>Cargar el avance real de los contratistas</b><span class="sub">Contratistas → Avance real</span></span><span aria-hidden="true">›</span></button></div>
  <div class="panel lps-guia"><b>Cómo se usa (Last Planner)</b>
    <ol><li><b>Plan maestro:</b> qué <i>debería</i> hacerse. Es el cronograma: no se toca salvo que cambie la estrategia.</li>
    <li><b>Fases:</b> qué tiene que estar listo antes de cada hito, planificado con los que ejecutan.</li>
    <li><b>Look Ahead (6 semanas):</b> qué <i>puede</i> hacerse. Se buscan y se liberan las restricciones antes de que la tarea llegue.</li>
    <li><b>Plan semanal:</b> qué <i>se va a hacer</i>. Solo tareas liberadas, prometidas por quien las ejecuta.</li>
    <li><b>Aprendizaje:</b> al cerrar la semana, PPC (meta ${Math.round((D.meta||.85)*100)}%) y causas de no cumplimiento.</li></ol>
    <p class="sub">Preparar antes de prometer: una tarea con restricciones no entra al plan semanal.</p>
    <div class="bar">${btnImp()}</div></div>`}

/* ---------- importar el Excel LPS ---------- */
async function leerExcel(file){await window.LIBS.cargar();if(!window.XLSX)throw new Error('xlsx');
  const wb=XLSX.read(await file.arrayBuffer(),{type:'array'});
  const nz=s=>String(s??'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/\s+/g,' ').trim();
  const hojas=wb.SheetNames.map(n=>({n,raw:XLSX.utils.sheet_to_json(wb.Sheets[n],{header:1,raw:true,defval:null}),txt:XLSX.utils.sheet_to_json(wb.Sheets[n],{header:1,raw:false,defval:''})}));
  const fx=v=>{if(v==null||v==='')return '';if(typeof v==='number')return v>20000&&v<90000?ndL(v):'';const s=String(v).trim();let m=s.match(/^(\d{4})-(\d{2})-(\d{2})/);if(m)return m[0];m=s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{2,4})$/);if(m){const y=m[3].length===2?'20'+m[3]:m[3];return `${y}-${m[2].padStart(2,'0')}-${m[1].padStart(2,'0')}`}return ''};
  const buscar=test=>{for(const hj of hojas)for(let i=0;i<Math.min(hj.raw.length,40);i++){const r=(hj.raw[i]||[]).map(nz);if(test(r))return{hj,i,r}}return null};
  const col=(r,re)=>r.findIndex(c=>re.test(c));
  const cod=v=>{const s=String(v??'').trim();return /^\d+(\.\d+)+$/.test(s)?s:''};
  const res={inicio:'',items:{},restr:[],sem:[],chk:{},fases:[],meta:null};
  /* fecha de inicio */
  for(const hj of hojas){for(const r of hj.raw){const k=(r||[]).findIndex(v=>/fecha\s*(de\s*)?inicio/i.test(String(v||'')));if(k<0)continue;for(let j=k+1;j<r.length;j++){const f=fx(r[j]);if(f){res.inicio=f;break}}if(res.inicio)break}if(res.inicio)break}
  /* cronograma detallado: semanas por ítem */
  let H=buscar(r=>r.includes('item')&&col(r,/^sem\.? ?ini/)>=0&&col(r,/^sem\.? ?fin/)>=0&&col(r,/^descrip/)>=0);
  if(H){const r=H.r,ci=r.indexOf('item'),ca=col(r,/^sem\.? ?ini/),cb=col(r,/^sem\.? ?fin/),cd=col(r,/^descrip/),cz=col(r,/^subgrupo|^zona/),cu=col(r,/^unid/),cq=col(r,/^cant/);
    for(let i=H.i+1;i<H.hj.raw.length;i++){const R=H.hj.raw[i]||[],T=H.hj.txt[i]||[];const n=cod(T[ci])||cod(R[ci]);const a=Number(R[ca]),b=Number(R[cb]);if(!n||!(a>0)||!(b>=a))continue;
      res.items[n]={a,b,desc:String(R[cd]||'').trim(),zona:cz>=0?String(R[cz]||'').trim():'',ud:cu>=0?String(R[cu]||'').trim():'',cant:cq>=0&&typeof R[cq]==='number'?R[cq]:null}}}
  /* log de restricciones */
  H=buscar(r=>col(r,/^restriccion$/)>=0&&col(r,/^estado/)>=0);
  if(H){const r=H.r,c={txt:col(r,/^restriccion$/),item:col(r,/^item/),prio:col(r,/^prioridad/),cre:col(r,/creacion/),ant:col(r,/^anticip/),req:col(r,/requerida/),rep:col(r,/^fecha reprog/),nrep:col(r,/^cant\.? reprog/),lib:col(r,/liberada/),area:col(r,/^area/),resp:col(r,/^responsable/),est:col(r,/^estado/),obs:col(r,/^observ/)};
    const g=(R,k)=>c[k]>=0?R[c[k]]:null;
    for(let i=H.i+1;i<H.hj.raw.length;i++){const R=H.hj.raw[i]||[],T=H.hj.txt[i]||[];const txt=String(g(R,'txt')||'').trim();if(!txt)continue;
      const est=nz(g(R,'est'));const req=fx(g(R,'req')),rep=fx(g(R,'rep')),cre=fx(g(R,'cre'));let lib=fx(g(R,'lib'));if(!lib&&est==='liberada')lib=rep||req||cre||hoyL();
      const ant=Number(g(R,'ant'));
      res.restr.push({id:nidL(),txt,item:cod(c.item>=0?T[c.item]:'')||cod(g(R,'item')),prio:String(g(R,'prio')||'MEDIA').toUpperCase(),creada:cre,ant:ant>=0&&g(R,'ant')!==null&&g(R,'ant')!==''?ant:'',req,reprog:lib?'':rep,nrep:Number(g(R,'nrep'))||0,lib,area:String(g(R,'area')||'').trim(),resp:String(g(R,'resp')||'').trim(),obs:String(g(R,'obs')||'').trim()})}}
  /* plan semanal */
  H=buscar(r=>col(r,/^semana/)>=0&&col(r,/cumplido/)>=0);
  if(H){const r=H.r,c={s:col(r,/^semana/),item:col(r,/^item/),act:col(r,/^actividad/),zona:col(r,/^zona/),resp:col(r,/^responsable/),ok:col(r,/cumplido/),cnc:col(r,/^codigo/),obs:col(r,/^observ/)};
    for(let i=H.i+1;i<H.hj.raw.length;i++){const R=H.hj.raw[i]||[],T=H.hj.txt[i]||[];const s=Number(R[c.s]);const act=c.act>=0?String(R[c.act]||'').trim():'';const item=c.item>=0?(cod(T[c.item])||cod(R[c.item])):'';if(!(s>0)||(!act&&!item))continue;
      const ok=nz(R[c.ok]).replace('í','i');let obs=c.obs>=0?String(R[c.obs]||'').trim():'';if(/^propuesta/i.test(obs))obs='';
      res.sem.push({id:nidL(),s,item,act,zona:c.zona>=0?String(R[c.zona]||'').trim():'',resp:c.resp>=0?String(R[c.resp]||'').trim():'',ok:ok==='si'?'SI':ok==='no'?'NO':'',cnc:c.cnc>=0?String(R[c.cnc]||'').trim().toUpperCase().slice(0,1):'',obs})}}
  /* restricciones por ítem (checklist) */
  H=buscar(r=>col(r,/^materiales/)>=0&&col(r,/^mano de obra/)>=0&&r.includes('item'));
  if(H){const r=H.r,ci=r.indexOf('item'),c={pl:col(r,/^planos/),mat:col(r,/^materiales/),mo:col(r,/^mano de obra/),eq:col(r,/^equipos/),fr:col(r,/^frente/),ap:col(r,/^aprobacion/)},cr=col(r,/^responsable/),co=col(r,/tipicas|observ/);
    const val=v=>{const s=nz(v).toUpperCase();return s==='OK'?'OK':s==='PEND'||s==='PENDIENTE'?'PEND':s==='N/A'||s==='NA'?'N/A':''};
    for(let i=H.i+1;i<H.hj.raw.length;i++){const R=H.hj.raw[i]||[],T=H.hj.txt[i]||[];const n=cod(T[ci])||cod(R[ci]);if(!n)continue;const x={};let alguno=false;
      for(const k in c){if(c[k]<0)continue;const v=val(R[c[k]]);if(v){x[k]=v;alguno=true}}
      const resp=cr>=0?String(R[cr]||'').trim():'';let obs=co>=0?String(R[co]||'').trim():'';if(/ · /.test(obs))obs='';if(!alguno&&!obs)continue;if(resp)x.resp=resp;if(obs)x.obs=obs;res.chk[n]=x}}
  /* plan de fases */
  H=buscar(r=>r.includes('fase')&&col(r,/^hito/)>=0);
  if(H){const r=H.r,c={nom:r.indexOf('fase'),alc:col(r,/^alcance/),si:col(r,/^sem\.? ?ini/),sh:col(r,/^sem\.? ?hito/),hito:col(r,/^hito/),quien:col(r,/planificadores/),comp:col(r,/comprometida/),est:col(r,/^estado/)};
    for(let i=H.i+1;i<H.hj.raw.length;i++){const R=H.hj.raw[i]||[];const nom=String(R[c.nom]||'').trim();if(!nom){if(res.fases.length)break;continue}if(/pull planning/i.test(nom))break;
      const est=c.est>=0?String(R[c.est]||'').trim():'';res.fases.push({id:nidL(),nom,alc:c.alc>=0?String(R[c.alc]||'').trim():'',si:Number(R[c.si])||'',sh:Number(R[c.sh])||'',hito:c.hito>=0?String(R[c.hito]||'').trim():'',quien:c.quien>=0?String(R[c.quien]||'').trim():'',comp:c.comp>=0?fx(R[c.comp]):'',est:FEST.find(f=>nz(f)===nz(est))||FEST[0]})}}
  /* meta de PPC */
  for(const hj of hojas){for(const r of hj.raw){const k=(r||[]).findIndex(v=>/ppc objetivo/i.test(String(v||'')));if(k<0)continue;for(let j=k+1;j<r.length;j++){const v=Number(r[j]);if(v>0&&v<=1){res.meta=v;break}if(v>1&&v<=100){res.meta=v/100;break}}if(res.meta)break}if(res.meta)break}
  return res}

/* ---------- eventos ---------- */
const dentro=e=>{const r=document.getElementById('lps-root');return r&&r.contains(e.target)};
const findR=id=>L.doc.restr.find(r=>r.id===id);
function leerForm(){const fm=document.getElementById('lps-f');if(!fm)return;['txt','item','ant','req','prio','area','resp','obs'].forEach(k=>{if(fm[k])L.form[k]=fm[k].value})}
document.addEventListener('click',async e=>{if(!dentro(e))return;const t=e.target.closest('[data-lact]');if(!t)return;const a=t.dataset.lact;const D=L.doc;const h=hoyL();
  if(a!=='cancel'&&a!=='nueva'&&a!=='edit'&&L.form)leerForm();
  if(a==='v'){L.v=t.dataset.v;L.form=null;L.conf=null;L.rep=null;render();return window.scrollTo(0,0)}
  if(a==='ir'){L.v=t.dataset.v;if(t.dataset.s)L.sem=+t.dataset.s;render();return window.scrollTo(0,0)}
  if(a==='ircont'){S.tab='contratistas';window.render();return window.scrollTo(0,0)}
  if(a==='fini'){const v=(document.getElementById('lps-fini')||{}).value;if(!v)return toast('Elegí la fecha de inicio');D.inicio=v;await guardar();return render()}
  if(a==='nueva'){L.form={nuevo:true,id:nidL(),item:t.dataset.item||'',ant:'',prio:'MEDIA',area:'COMPRAS',resp:'',txt:'',obs:'',req:''};L.v='prep';L.conf=null;render();const i=document.getElementById('lps-ftxt');if(i){i.focus();i.scrollIntoView({block:'center'})}return}
  if(a==='edit'){const r=findR(t.dataset.id);if(!r)return;L.form={...r,nuevo:false};render();const i=document.getElementById('lps-ftxt');if(i){i.focus();i.scrollIntoView({block:'center'})}return}
  if(a==='cancel'){L.form=null;return render()}
  if(a==='lib'){const r=findR(t.dataset.id);if(!r)return;r.lib=h;await guardar();render();return toast('Lista ✓')}
  if(a==='reabrir'){const r=findR(t.dataset.id);if(!r)return;r.lib='';await guardar();return render()}
  if(a==='rep'){L.rep=t.dataset.id;return render()}
  if(a==='repno'){L.rep=null;return render()}
  if(a==='repok'){const r=findR(t.dataset.id);const v=(document.getElementById('lps-rep')||{}).value;if(!r||!v)return;r.reprog=v;r.nrep=(r.nrep||0)+1;L.rep=null;await guardar();render();return toast('Nueva fecha guardada')}
  if(a==='conf'){L.conf=t.dataset.id;return render()}
  if(a==='noconf'){L.conf=null;return render()}
  if(a==='borrar'){D.restr=D.restr.filter(r=>r.id!==t.dataset.id);L.conf=null;await guardar();render();return toast('Restricción borrada')}
  if(a==='verlib'){L.verLib=!L.verLib;return render()}
  if(a==='ped'){const r=findR(t.dataset.id);if(!r)return;
    if(r.ped&&L.peds.some(p=>p.id===r.ped)){window.PED_IR=r.ped;S.tab='materiales';window.render();return window.scrollTo(0,0)}
    r.ped=nidL();await guardar();const desc=r.txt.replace(/^(pedir|pedido de|orden de compra de|compra de)\s+/i,'');
    window.PED_NUEVO={id:r.ped,ref:cort(r.txt+(r.item?' · ítem '+r.item:''),80),proveedor:'',items:[{desc:desc.charAt(0).toUpperCase()+desc.slice(1),ud:'',cant:null,precio:0}]};
    L.oid=undefined;S.tab='materiales';window.render();window.scrollTo(0,0);return toast('Completá cantidades y guardá el pedido')}
  if(a==='sugok'){const s=[...SUG,...reglasSug(D)].find(x=>x.k===t.dataset.k);if(!s)return;D.restr.push({id:nidL(),txt:s.txt,item:t.dataset.item,ant:s.ant,prio:s.prio,area:s.area,resp:'',obs:'',req:'',creada:h,lib:'',sug:s.k});await guardar();render();return toast('Agregada a las restricciones')}
  if(a==='sugno'){D.desc[t.dataset.g]=h;await guardar();return render()}
  if(a==='freal'){if(L.sync)return;L.sync=true;render();try{const its=itemsDe(D,L.pres);const n=await syncReal(L.oid,D,its,L.pres);await guardar();toast(`Listo: ${n} ítems con avance y fases actualizadas`)}catch(err){console.error(err);toast('No se pudo leer el avance de los contratistas')}L.sync=false;return render()}
  if(a==='rnueva'){L.regla={nuevo:true,id:'u_'+nidL(),txt:'',pal:'',ant:7,prio:'MEDIA',area:'COMPRAS'};render();const i=document.getElementById('lps-rtxt');if(i){i.focus();i.scrollIntoView({block:'center'})}return}
  if(a==='redit'){const g=(D.reglas||[]).find(x=>x.id===t.dataset.id);if(!g)return;L.regla={...g,nuevo:false};render();const i=document.getElementById('lps-rtxt');if(i)i.focus();return}
  if(a==='rcancel'){L.regla=null;return render()}
  if(a==='rver'){L.verReglas=!L.verReglas;L.rconf=null;return render()}
  if(a==='rconf'){L.rconf=t.dataset.id;return render()}
  if(a==='rnoconf'){L.rconf=null;return render()}
  if(a==='rborrar'){D.reglas=(D.reglas||[]).filter(x=>x.id!==t.dataset.id);L.rconf=null;await guardar();render();return toast('Recordatorio borrado')}
  if(a==='impok'){const x=L.imp.res;if(x.inicio)D.inicio=x.inicio;D.items=x.items;D.restr=x.restr;D.sem=x.sem;D.chk=x.chk;D.fases=x.fases;if(x.meta)D.meta=x.meta;L.imp=null;await guardar();render();return toast('Planificación cargada')}
  if(a==='impno'){L.imp=null;return render()}
  if(a==='la'){const d=+t.dataset.d;const sa=Math.max(1,semDe(D,h));L.la=d===0?null:Math.max(1,(L.la||sa)+d);L.abierto=null;return render()}
  if(a==='chk'){L.abierto=L.abierto===t.dataset.n?null:t.dataset.n;return render()}
  if(a==='ck'){const n=t.dataset.n;const c=D.chk[n]=D.chk[n]||{};c[t.dataset.c]=c[t.dataset.c]===t.dataset.val?'':t.dataset.val;await guardar();return render()}
  if(a==='ckok'){const n=t.dataset.n;const c=D.chk[n]=D.chk[n]||{};CAT.forEach(([k])=>{if(c[k]!=='N/A')c[k]='OK'});await guardar();return render()}
  if(a==='sw'){const d=+t.dataset.d;const sa=Math.max(1,semDe(D,h));L.sem=d===0?null:Math.max(1,(L.sem||sa)+d);return render()}
  const uresp=()=>((document.getElementById('lps-uresp')||{}).value||'');
  const nuevaT=(s,n,act)=>{const it=n&&itemsDe(D,L.pres).find(i=>i.n===n);return{id:nidL(),s,item:n||'',act:act||(it?it.desc:''),zona:it?it.zona:'',resp:uresp(),ok:'',cnc:'',obs:''}};
  if(a==='add'){const s=+t.dataset.s,n=t.dataset.n;D.sem.push(nuevaT(s,n));await guardar();render();if(estItem(D,n)!=='LIBERADA')toast('Ojo: este ítem no está liberado. Prepará las restricciones antes de prometerlo.');return}
  if(a==='addlib'){const s=+t.dataset.s;const ya=new Set(D.sem.filter(x=>x.s===s).map(x=>String(x.item)));itemsDe(D,L.pres).filter(i=>i.a&&i.a<=s&&i.b>=s&&i.b-i.a+1<20&&!ya.has(i.n)&&estItem(D,i.n)==='LIBERADA').forEach(i=>D.sem.push(nuevaT(s,i.n)));await guardar();return render()}
  if(a==='addotra'){const v=((document.getElementById('lps-otra')||{}).value||'').trim();if(!v)return toast('Escribí la tarea');D.sem.push(nuevaT(+t.dataset.s,'',v));await guardar();return render()}
  if(a==='ok'){const x=D.sem.find(y=>y.id===t.dataset.id);if(!x)return;x.ok=x.ok===t.dataset.val?'':t.dataset.val;if(x.ok!=='NO'){x.cnc='';}await guardar();return render()}
  if(a==='sdel'){D.sem=D.sem.filter(y=>y.id!==t.dataset.id);await guardar();return render()}
  if(a==='fnueva'){D.fases.push({id:nidL(),nom:'Nueva fase',alc:'',si:'',sh:'',hito:'',quien:'',comp:'',est:FEST[0]});await guardar();return render()}
  if(a==='fdel'){D.fases=D.fases.filter(f=>f.id!==t.dataset.id);L.conf=null;await guardar();return render()}
});
document.addEventListener('submit',async e=>{if(e.target.id!=='lps-rf')return;e.preventDefault();const fm=e.target;const D=L.doc;const g=L.regla;if(!D||!g)return;
  const txt=fm.txt.value.trim(),pal=fm.pal.value.trim();if(!txt)return toast('Escribí qué hay que hacer');if(!palsDe(pal).length)return toast('Poné al menos una palabra del ítem');
  const v={id:g.id,txt,pal,ant:Math.max(0,parseInt(fm.ant.value)||0),prio:fm.prio.value,area:fm.area.value};D.reglas=D.reglas||[];
  const i=D.reglas.findIndex(x=>x.id===v.id);if(i>=0)D.reglas[i]=v;else D.reglas.push(v);L.regla=null;L.verReglas=true;await guardar();render();toast('Recordatorio guardado: te lo voy a sugerir cuando se acerque')});
document.addEventListener('submit',async e=>{if(e.target.id!=='lps-f')return;e.preventDefault();leerForm();const f=L.form;const D=L.doc;
  const txt=String(f.txt||'').trim();if(!txt)return toast('Escribí qué tiene que estar listo');
  const r={id:f.id,txt,item:String(f.item||'').trim(),ant:f.ant===''||f.ant==null?'':Math.max(0,parseInt(f.ant)||0),req:f.req||'',prio:f.prio,area:f.area,resp:String(f.resp||'').trim(),obs:String(f.obs||'').trim()};
  const it=r.item&&itemsDe(D,L.pres).find(i=>i.n===r.item);
  if(r.item&&!it)return toast(`No encuentro el ítem ${r.item} en el cronograma`);
  if(!(it&&it.a&&r.ant!=='')&&!r.req)return toast('Poné los días de anticipación (con ítem) o la fecha requerida');
  const i=D.restr.findIndex(x=>x.id===r.id);if(i>=0)D.restr[i]={...D.restr[i],...r};else D.restr.push({...r,creada:hoyL(),lib:'',reprog:'',nrep:0});
  L.form=null;await guardar();render();toast('Restricción guardada')},true);
document.addEventListener('change',async e=>{if(!dentro(e))return;const t=e.target;const D=L.doc;
  if(t.id==='lps-imp'&&t.files[0]){const file=t.files[0];t.value='';try{const res=await leerExcel(file);if(!Object.keys(res.items).length&&!res.restr.length&&!res.sem.length)return toast('No encontré hojas de planificación en ese Excel');L.imp={nombre:file.name,res};render();window.scrollTo(0,0)}catch(err){console.error(err);toast('No se pudo leer el Excel')}return}
  if(t.id==='lps-meta'){const v=Number(t.value);if(v>0&&v<=100){D.meta=v/100;await guardar();render()}return}
  if(t.dataset.ckf){const c=D.chk[t.dataset.n]=D.chk[t.dataset.n]||{};c[t.dataset.ckf]=t.value.trim();return guardar()}
  if(t.dataset.sf){const x=D.sem.find(y=>y.id===t.dataset.id);if(!x)return;x[t.dataset.sf]=t.value.trim();await guardar();if(t.dataset.sf==='cnc')render();return}
  if(t.dataset.fz){const f=D.fases.find(y=>y.id===t.dataset.id);if(!f)return;const k=t.dataset.fz;f[k]=k==='si'||k==='sh'?(parseInt(t.value)||''):t.value;await guardar();if(['sh','comp'].includes(k))render();return}
});

window.LPS={mount:render,avisos,leerExcel,reset:()=>{L.oid=undefined}};

const css=document.createElement('style');css.textContent=`
#lps-root{display:flex;flex-direction:column;gap:12px}
#lps-root .btn.sm{padding:5px 10px;font-size:13px}
.lps-top{display:flex;align-items:baseline;gap:12px;flex-wrap:wrap}.lps-top h2{margin:0}
.lps-aviso,.lps-ini,.lps-imp,.lps-vacio{padding:14px 16px;display:flex;flex-direction:column;gap:8px}
.lps-imp ul{margin:0;padding-left:20px}
.lps-res{display:flex;gap:8px;flex-wrap:wrap}
.lps-k{border:1px solid var(--line);border-radius:999px;padding:4px 12px;font-size:13px;background:var(--panel)}
.lps-k.ven{border-color:var(--bad);color:var(--bad)}.lps-k.pen{border-color:var(--warn,#c98a00)}.lps-k.lib{border-color:var(--ok);color:var(--ok)}
.lps-tools{gap:8px}.lps-tools .btn,.lps-ini .btn,.lps-guia .btn{cursor:pointer}
.lps-f{padding:14px 16px;display:flex;flex-direction:column;gap:10px}.lps-f h3{margin:0}
#lps-root .form .wide{grid-column:span 2}@media (max-width:760px){#lps-root .form .wide{grid-column:1/-1}}
.lps-sug{padding:12px 14px;display:flex;flex-direction:column;gap:8px;border-left:4px solid var(--accent)}
.lps-sgb{gap:6px;flex-wrap:wrap}.lps-real{padding:12px 14px;display:flex;flex-direction:column;gap:6px;border-left:4px solid var(--ok)}
.lps-fav{display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding-top:6px}.lps-fb{flex:0 0 120px;height:8px;border-radius:99px;background:var(--line);overflow:hidden}.lps-fb i{display:block;height:100%;background:var(--ok)}
.lps-pc{font-size:12px;font-weight:700;color:var(--ok);white-space:nowrap}.lps-rf{display:flex;flex-direction:column;gap:8px;border-top:1px solid var(--line);padding-top:10px}
.lps-rl{display:flex;flex-direction:column;gap:0}.lps-ri{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;border-top:1px dashed var(--line);padding:6px 0}
.lps-sg{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;border-top:1px solid var(--line);padding-top:8px}
.lps-sgt{display:flex;flex-direction:column;gap:2px;min-width:0;flex:1 1 260px}
.lps-rojo{color:var(--bad)}
.lps-g{display:flex;flex-direction:column;gap:8px}
.lps-h{margin:6px 0 0;font-size:15px}.lps-h.ven{color:var(--bad)}
.lps-c{background:var(--panel);border:1px solid var(--line);border-left:4px solid var(--line);border-radius:10px;padding:10px 12px;display:flex;flex-direction:column;gap:4px}
.lps-c.ven{border-left-color:var(--bad)}.lps-c.pen{border-left-color:var(--warn,#c98a00)}.lps-c.lib{border-left-color:var(--ok);opacity:.85}
.lps-c1{display:flex;justify-content:space-between;gap:10px;align-items:flex-start;flex-wrap:wrap}.lps-c1 b{flex:1 1 220px}
.lps-q{font-size:13px;white-space:nowrap;padding:2px 8px;border-radius:999px;background:var(--chip,#eee)}.lps-q.ven{background:var(--bad);color:#fff}.lps-q.lib{color:var(--ok)}
.lps-obs{font-size:13px;background:var(--chip,#f2f2f2);border-radius:6px;padding:4px 8px}
.lps-acc{gap:6px;flex-wrap:wrap;margin-top:4px}
.lps-wk{flex-wrap:wrap;gap:8px}
.lps-la{display:flex;flex-direction:column;border:1px solid var(--line);border-radius:10px;overflow:hidden;background:var(--panel)}
.lps-lah,.lps-lar{display:grid;grid-template-columns:minmax(0,1fr) repeat(6,30px) 120px;gap:4px;align-items:center;padding:6px 10px}
.lps-lah{font-size:12px;color:var(--muted);border-bottom:1px solid var(--line)}.lps-lah span{text-align:center}.lps-lah span:first-child{text-align:left}.lps-lah .hoy{color:var(--ink);font-weight:700}
.lps-lar{border-top:1px solid var(--line)}.lps-lar:first-of-type{border-top:0}.lps-lar.abierto{background:var(--chip,#f4f4f4)}
.lps-lai{all:unset;cursor:pointer;min-width:0;font-size:14px;line-height:1.3}.lps-lai:hover b{text-decoration:underline}
.lps-w{height:16px;border-radius:3px;background:transparent;border:1px dashed var(--line)}.lps-w.on{background:var(--accent);border-color:var(--accent)}.lps-w.hoy{outline:2px solid var(--ink);outline-offset:1px}
.lps-e{font-size:12px;text-align:center;border-radius:999px;padding:3px 6px;border:1px solid var(--line)}
.lps-e.lib{color:var(--ok);border-color:var(--ok)}.lps-e.res{color:var(--bad);border-color:var(--bad)}.lps-e.sin{color:var(--muted)}
.lps-chk{padding:10px 12px 12px;display:flex;flex-direction:column;gap:8px;background:var(--chip,#f4f4f4);border-top:1px dashed var(--line)}
.lps-cg{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:6px}
.lps-ci{display:flex;justify-content:space-between;align-items:center;gap:8px;background:var(--panel);border:1px solid var(--line);border-radius:8px;padding:6px 8px;font-size:14px}
.lps-seg{display:flex;gap:4px;align-items:center}
.lps-seg button{border:1px solid var(--line);background:var(--panel);color:var(--ink);border-radius:6px;padding:5px 9px;font:inherit;font-size:13px;cursor:pointer}
.lps-seg button[aria-pressed="true"]{background:var(--ink);color:var(--panel);border-color:var(--ink)}
.lps-seg button.ok[aria-pressed="true"]{background:var(--ok);border-color:var(--ok);color:#fff}.lps-seg button.pend[aria-pressed="true"]{background:var(--bad);border-color:var(--bad);color:#fff}
.lps-st{display:flex;flex-direction:column;gap:8px}
.lps-t{background:var(--panel);border:1px solid var(--line);border-left:4px solid var(--line);border-radius:10px;padding:10px 12px;display:grid;grid-template-columns:minmax(0,1fr) auto;gap:8px;align-items:center}
.lps-t.si{border-left-color:var(--ok)}.lps-t.no{border-left-color:var(--bad)}
.lps-tt{display:flex;flex-direction:column;gap:3px;min-width:0}
.lps-in{max-width:240px;padding:4px 8px!important;font-size:13px!important}
.lps-x{border:0!important;background:none!important;color:var(--muted)!important}
.lps-cnc{grid-column:1/-1;display:flex;gap:6px;flex-wrap:wrap}.lps-cnc select{flex:1 1 220px}.lps-cnc input{flex:2 1 220px}
.lps-add{padding:12px 14px;display:flex;flex-direction:column;gap:8px}
.lps-cands{display:flex;flex-wrap:wrap;gap:6px}
.lps-cand{border:1px solid var(--line);background:var(--panel);color:var(--ink);border-radius:8px;padding:6px 10px;font:inherit;font-size:13px;cursor:pointer;text-align:left;display:flex;gap:6px;align-items:baseline;max-width:100%}
.lps-cand span{font-size:11px;color:var(--muted)}.lps-cand.lib{border-color:var(--ok)}.lps-cand.lib span{color:var(--ok)}.lps-cand.res span{color:var(--bad)}
.lps-kpi{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:10px}
.lps-kpi .panel{padding:12px 14px;display:flex;flex-direction:column;gap:2px}.lps-kpi b{font-size:26px;font-family:var(--f-num,inherit)}.lps-kpi b.lps-causa{font-size:16px}
.okc{color:var(--ok)}.malc{color:var(--bad)}
.lps-ch{padding:12px 14px;display:flex;flex-direction:column;gap:8px}
.lps-bars{position:relative;display:flex;align-items:flex-end;gap:3px;height:150px;padding-top:6px;border-bottom:1px solid var(--line);overflow-x:auto}
.lps-bars::after{content:"";position:absolute;left:0;right:0;bottom:var(--meta);border-top:2px dashed var(--ink);opacity:.5;pointer-events:none}
.lps-b{flex:1 0 14px;height:100%;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;gap:2px}
.lps-b span{font-size:10px;color:var(--muted)}.lps-b.hoy span{color:var(--ink);font-weight:700}
.lps-bv{width:100%;border-radius:3px 3px 0 0}.lps-bv.ok{background:var(--ok)}.lps-bv.mal{background:var(--bad)}.lps-bv.nada{background:var(--line)}
.lps-pr{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(60px,1fr) auto;gap:8px;align-items:center;font-size:14px}
.lps-pb{height:10px;background:var(--chip,#eee);border-radius:5px;overflow:hidden}.lps-pb i{display:block;height:100%;background:var(--bad)}
.lps-fa{padding:12px 14px;display:flex;flex-direction:column;gap:8px}
.lps-fg{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}.lps-fg label{display:flex;flex-direction:column;gap:3px;font-size:12px;color:var(--muted)}.lps-fg .wide{grid-column:span 2}
.lps-rut,.lps-guia{padding:12px 14px;display:flex;flex-direction:column;gap:8px}.lps-guia ol{margin:0;padding-left:20px;display:flex;flex-direction:column;gap:4px}
.lps-paso{display:grid;grid-template-columns:30px minmax(0,1fr) auto;gap:10px;align-items:center;text-align:left;border:1px solid var(--line);background:var(--panel);color:var(--ink);border-radius:10px;padding:10px 12px;font:inherit;cursor:pointer}
.lps-paso>span:nth-child(2){display:flex;flex-direction:column}
.bx-lps{display:flex;flex-direction:column;gap:6px;padding:8px 16px 10px;border-bottom:1px solid var(--line);margin-bottom:6px}
.bx-vie{display:flex;gap:6px;align-items:stretch}.bx-vie .bx-lpi{flex:1 1 auto;min-width:0}.bx-vie .btn{flex:0 0 auto}
.bx-lpi{display:flex;flex-direction:column;align-items:flex-start;text-align:left;gap:2px;border:1px solid var(--line);border-left:4px solid var(--warn,#c98a00);background:var(--panel);color:var(--ink);border-radius:8px;padding:8px 10px;font:inherit;font-size:14px;cursor:pointer}.bx-lpi.v{border-left-color:var(--bad)}
.lps-n{width:28px;height:28px;border-radius:50%;display:grid;place-items:center;background:var(--chip,#eee);font-weight:700}.lps-paso.ok .lps-n{background:var(--ok);color:#fff}
@media (max-width:760px){
 .lps-lah,.lps-lar{grid-template-columns:repeat(6,minmax(0,1fr)) auto}
 .lps-lah span:first-child{display:none}.lps-lai{grid-column:1/-1}
 .lps-t{grid-template-columns:1fr}.lps-in{max-width:none}
 .lps-fg{grid-template-columns:repeat(2,minmax(0,1fr))}
 .lps-pr{grid-template-columns:1fr auto}.lps-pb{grid-column:1/-1;order:3}
}
`;document.head.appendChild(css);
})();
