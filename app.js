const $=(s,e=document)=>e.querySelector(s),E=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const SUPABASE_URL='https://mpqslmsyawtrqrzhlonf.supabase.co';
const SUPABASE_PUBLISHABLE_KEY='sb_publishable_MX81Rj-71fiM2Uj2gk2-7w_pgjQVsuh';
let S=JSON.parse(localStorage.getItem('cfg')||'{}'),sb=null,AUTH=null,cur,RC=[];
S.url=S.url||SUPABASE_URL;S.key=S.key||SUPABASE_PUBLISHABLE_KEY;S.theme=S.theme||'light';
const brand=()=>({name:S.name||'Orbit Ledger',tag:S.tag||'Government accounting forms, simplified',logo:S.logo||''});
const MOON='<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="17" fill="none" stroke="currentColor" stroke-width="2"/><path d="M20 3a17 17 0 0 0 0 34a9 17 0 0 0 0-34z" fill="currentColor"/></svg>';
const SUN='<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="8" fill="currentColor"/><g stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M20 2v5M20 33v5M2 20h5M33 20h5M7.3 7.3l3.5 3.5m18.4 18.4 3.5 3.5m0-25.4-3.5 3.5m-18.4 18.4-3.5 3.5"/></g></svg>';
const logo=()=>`<button class="theme-toggle" type="button" data-a="theme" aria-label="Switch to ${S.theme==='light'?'dark':'light'} mode" title="Switch to ${S.theme==='light'?'dark':'light'} mode">${S.theme==='light'?SUN:MOON}</button>`;
const n=v=>parseFloat(v)||0,sum=(r,k)=>(r||[]).reduce((a,x)=>a+n(x[k]),0),has=(r,...k)=>k.some(x=>r[x]!==''&&r[x]!=null),fmt=x=>x?String(+x.toFixed(2)):'';
const P=s=>s.split(';').map(x=>{const[l,t,o]=x.split('|');return{l,t:t||'',o:o||''}});
const toast=m=>{const t=$('#toast');t.textContent=m;t.style.display='block';setTimeout(()=>t.style.display='none',2600)};
const LB={Balance:(r,p)=>has(r,'Debit','Credit')?n(p.Balance)+n(r.Debit)-n(r.Credit):''};
const FORMS={
jev:{n:'Journal Entry Voucher',tk:'JEV No.',sec:[
 {f:'Entity Name;Fund Cluster;JEV No.;Date|d'},
 {cols:'Responsibility Center;Accounts and Explanation|a;UACS Object Code;P;Debit|n;Credit|n',rows:10,tot:'Debit;Credit',tl:'TOTAL'},
 {f:'Prepared by (Accounting Personnel);Certified Correct (Head, Accounting Division/Unit)'}]},
gl:{n:'General Ledger',tk:'Account Title',sec:[
 {f:'Entity Name;Fund Cluster;Account Title;UACS Object Code'},
 {cols:'Date|d;Particulars;Ref.;Debit|n;Credit|n;Balance|n',rows:14,tot:'Debit;Credit',tl:'Totals',f:LB}]},
sl:{n:'Subsidiary Ledger',tk:'Account of',sec:[
 {f:'Entity Name;Fund Cluster;Account of;Office/Address;Contact Person;Contact Number/Email Address;GL Account Code;SL Account Code'},
 {cols:'Date|d;Particulars;Ref.;Debit|n;Credit|n;Balance|n',rows:14,tot:'Debit;Credit',tl:'Totals',f:LB}]},
dv:{n:'Disbursement Voucher',tk:'DV No.',sec:[
 {f:'Entity Name;Fund Cluster;Date|d;DV No.'},
 {f:'Mode of Payment|s|MDS Check,Commercial Check,ADA,Others;Others (please specify);Payee;TIN/Employee No.;ORS/BURS No.;Address'},
 {title:'Particulars',cols:'Particulars|a;Responsibility Center;MFO/PAP;Amount|n',rows:5,tot:'Amount',tl:'Amount Due'},
 {title:'A. Certified: Expenses/Cash Advance necessary, lawful and incurred under my direct supervision',f:'Printed Name, Designation and Signature of Supervisor'},
 {title:'B. Accounting Entry',cols:'Account Title;UACS Code;Debit|n;Credit|n',rows:4,tot:'Debit;Credit'},
 {title:'C. Certified',f:'Cash available|c;Subject to Authority to Debit Account (when applicable)|c;Supporting documents complete and amount claimed proper|c;C. Signature;C. Printed Name;C. Position (Head, Accounting Unit/Authorized Representative);C. Date|d'},
 {title:'D. Approved for Payment',f:'D. Signature;D. Printed Name;D. Position (Agency Head/Authorized Representative);D. Date|d'},
 {title:'E. Receipt of Payment',f:'Check/ADA No.;Check Date|d;Bank Name & Account Number;E. Signature;E. Date|d;E. Printed Name;JEV No.;JEV Date|d;Official Receipt No. & Date/Other Documents'}]},
lr:{n:'Liquidation Report',tk:'Serial No.',sec:[
 {f:'Entity Name;Fund Cluster;Period Covered;Serial No.;Date|d;Responsibility Center Code'},
 {cols:'Particulars|a;Amount|n',rows:8,tot:'Amount',tl:'TOTAL'},
 {f:'Total Amount Spent|n;Amount of Cash Advance|n;Cash Advance per DV No.;DV Date|d;Amount Refunded|n;Refunded per OR No.;OR Date|d;Amount to be Reimbursed|n',
  c:{'Total Amount Spent':d=>sum(d.t[1],'Amount'),'Amount to be Reimbursed':d=>Math.max(0,sum(d.t[1],'Amount')-n(d.h['Amount of Cash Advance']))}},
 {title:'Certified: A Correctness of data · B Purpose of travel/cash advance accomplished · C Supporting documents complete and proper',f:'A. Claimant (Signature over Printed Name);A. Date|d;B. Immediate Supervisor (Signature over Printed Name);B. Date|d;C. Head, Accounting Division Unit (Signature over Printed Name);C. JEV No.;C. Date|d'}]},
sc:{n:'Stock Card',tk:'Item',sec:[
 {f:'Entity Name;Fund Cluster;Item;Stock No.;Description|a;Re-order Point|n;Unit of Measurement'},
 {cols:'Date|d;Reference;Receipt Qty|n;Issue Qty|n;Issue Office;Balance Qty|n;No. of Days to Consume|n',rows:15,
  f:{'Balance Qty':(r,p)=>has(r,'Receipt Qty','Issue Qty')?n(p['Balance Qty'])+n(r['Receipt Qty'])-n(r['Issue Qty']):''}}]},
slc:{n:'Supplies Ledger Card',tk:'Item',sec:[
 {f:'Entity Name;Fund Cluster;Item;Item Code;Description|a;Re-order Point|n;Unit of Measurement'},
 {title:'Balance unit cost uses moving average',cols:'Date|d;Reference;Receipt Qty|n;Receipt Unit Cost|n;Receipt Total Cost|n;Issue Qty|n;Issue Unit Cost|n;Issue Total Cost|n;Balance Qty|n;Balance Unit Cost|n;Balance Total Cost|n;No. of Days to Consume|n',rows:12,f:{
  'Receipt Total Cost':r=>has(r,'Receipt Qty','Receipt Unit Cost')?n(r['Receipt Qty'])*n(r['Receipt Unit Cost']):'',
  'Issue Total Cost':r=>has(r,'Issue Qty','Issue Unit Cost')?n(r['Issue Qty'])*n(r['Issue Unit Cost']):'',
  'Balance Qty':(r,p)=>has(r,'Receipt Qty','Issue Qty')?n(p['Balance Qty'])+n(r['Receipt Qty'])-n(r['Issue Qty']):'',
  'Balance Unit Cost':(r,p)=>{if(!has(r,'Receipt Qty','Issue Qty'))return'';const q=n(r['Balance Qty']);return n(r['Receipt Qty'])&&q?(n(p['Balance Total Cost'])+n(r['Receipt Total Cost']))/q:n(p['Balance Unit Cost'])},
  'Balance Total Cost':r=>r['Balance Qty']!==''&&r['Balance Qty']!=null?n(r['Balance Qty'])*n(r['Balance Unit Cost']):''}}]},
pr:{n:'Purchase Request',tk:'PR No.',sec:[
 {f:'Entity Name;Fund Cluster;Office/Section;PR No.;Responsibility Center Code;Date|d'},
 {cols:'Stock/Property No.;Unit;Item Description|a;Quantity|n;Unit Cost|n;Total Cost|n',rows:10,tot:'Total Cost',tl:'TOTAL',f:{'Total Cost':r=>has(r,'Quantity','Unit Cost')?n(r.Quantity)*n(r['Unit Cost']):''}},
 {f:'Purpose|a'},
 {title:'Requested by',f:'Requested by: Signature;Requested by: Printed Name;Requested by: Designation'},
 {title:'Approved by',f:'Approved by: Signature;Approved by: Printed Name;Approved by: Designation'}]},
po:{n:'Purchase Order',tk:'P.O. No.',sec:[
 {f:'Entity Name;Supplier;Address;TIN;P.O. No.;Date|d;Mode of Procurement;Place of Delivery;Date of Delivery|d;Delivery Term;Payment Term',note:'Gentlemen: Please furnish this Office the following articles subject to the terms and conditions contained herein.'},
 {cols:'Stock/Property No.;Unit;Item Description|a;Quantity|n;Unit Cost|n;Amount|n',rows:10,tot:'Amount',tl:'TOTAL',f:{Amount:r=>has(r,'Quantity','Unit Cost')?n(r.Quantity)*n(r['Unit Cost']):''}},
 {f:'Total Amount in Words|a',note:'In case of failure to make the full delivery within the time specified above, a penalty of one-tenth (1/10) of one percent for every day of delay shall be imposed on the undelivered item/s.'},
 {title:'Conforme / Very truly yours',f:'Supplier (Signature over Printed Name);Supplier Date|d;Authorized Official (Signature over Printed Name);Designation'},
 {title:'Funds',f:'Fund Cluster;Funds Available;Chief Accountant/Head of Accounting Division/Unit;ORS/BURS No.;Date of the ORS/BURS|d;ORS/BURS Amount|n'}]}};
for(const id of Object.keys(FORMS))if(!['dv','pr','po'].includes(id))delete FORMS[id];
const FORM_ICONS={
 jev:'<path d="M6 3.8h8l4 4V20H6z"/><path d="M14 4v4h4M9 12h6M9 16h6"/>',
 gl:'<path d="M5 5h14M5 10h14M5 15h14M5 20h14"/><path d="M8 3v4M14 8v4M10 13v4M17 18v4"/>',
 sl:'<rect x="4" y="4" width="16" height="16" rx="1"/><path d="M8 8h8M8 12h8M8 16h4"/><circle cx="17" cy="16" r="2"/>',
 dv:'<path d="M5 4h14v16H5zM8 8h8M8 12h5M8 16h3"/><path d="m15 15 2 2 4-5"/>',
 lr:'<rect x="5" y="4" width="14" height="17" rx="1"/><path d="M9 4V2h6v2M8 10h8M8 14h4M14 16l2 2 4-5"/>',
 sc:'<path d="m12 3 8 4.5v9L12 21l-8-4.5v-9z"/><path d="m4.5 7.8 7.5 4.4 7.5-4.4M12 12v9M8 5.3l8 4.5"/>',
 slc:'<rect x="4" y="4" width="16" height="16"/><path d="M8 8h8M8 12h8M8 16h3M16 15v3M14.5 16.5h3"/>',
 pr:'<path d="M6 4h12v16H6zM9 8h6M9 12h3"/><path d="M16 14v5M13.5 16.5h5"/>',
 po:'<path d="M3 4h2l2 11h11l2-8H6"/><circle cx="9" cy="19" r="1.5"/><circle cx="17" cy="19" r="1.5"/><path d="M9 10h8"/>'
};
const formIcon=f=>`<svg viewBox="0 0 24 24" aria-hidden="true">${FORM_ICONS[f]||FORM_ICONS.jev}</svg>`;
const blank=f=>{const d={h:{},t:{}};FORMS[f].sec.forEach((s,i)=>{if(s.cols)d.t[i]=Array.from({length:s.rows},()=>({}))});return d};
/* ---------- storage: Supabase if configured, else browser ---------- */
const initSB=()=>{sb=S.url&&S.key&&window.supabase?supabase.createClient(S.url,S.key):null};
const loc=()=>JSON.parse(localStorage.getItem('recs')||'[]');
const db={async all(){if(sb){const{data,error}=await sb.from('records').select('*').order('created_at',{ascending:false});if(error)throw error;return data}return loc()},
async save(r){const row={form:r.form,title:r.title,data:r.data};
 if(sb){const q=r.id?sb.from('records').update(row).eq('id',r.id):sb.from('records').insert(row);const{data,error}=await q.select().single();if(error)throw error;return data}
 const a=loc();let x=a.find(y=>y.id==r.id);if(x)Object.assign(x,row);else{x={id:Date.now().toString(36),created_at:new Date().toISOString(),...row};a.unshift(x)}localStorage.setItem('recs',JSON.stringify(a));return x},
async del(id){if(sb){const{error}=await sb.from('records').delete().eq('id',id);if(error)throw error}else localStorage.setItem('recs',JSON.stringify(loc().filter(x=>x.id!=id)))}};
/* ---------- form renderer ---------- */
const inp=(x,v,a,c)=>{const e=E(v),k=`data-k="${E(x.l)}" ${a} ${c?'readonly class="calc"':''}`;
 if(x.t=='a')return`<textarea rows="2" ${k}>${e}</textarea>`;
 if(x.t=='s')return`<select ${k}><option></option>${x.o.split(',').map(o=>`<option ${o==v?'selected':''}>${o}</option>`).join('')}</select>`;
 if(x.t=='c')return`<input type="checkbox" ${k} ${v?'checked':''}>`;
 return`<input type="${x.t=='d'?'date':x.t=='n'?'number':'text'}" step="any" value="${e}" ${k}>`};
function secHTML(s,i){let h=s.title?`<h3>${s.title}</h3>`:'';
 if(s.cols){const cols=P(s.cols),rows=cur.d.t[i],tot=(s.tot||'').split(';');
  h+=`<div class="tw"><table><thead><tr>${cols.map(c=>`<th>${c.l}</th>`).join('')}<th class="np"></th></tr></thead><tbody>${rows.map((r,ri)=>`<tr>${cols.map(c=>`<td>${inp(c,r[c.l],`data-t="${i}" data-r="${ri}"`,s.f&&s.f[c.l])}</td>`).join('')}<td class="np"><button class="x" data-del="${i},${ri}" title="Remove row">×</button></td></tr>`).join('')}</tbody>${s.tot?`<tfoot><tr>${cols.map((c,j)=>`<td ${tot.includes(c.l)?`id="tot-${i}-${j}"`:''}>${j==0&&!tot.includes(c.l)?s.tl:''}</td>`).join('')}<td class="np"></td></tr></tfoot>`:''}</table></div><button class="btn sm np" data-add="${i}">Add row</button>`}
 else h+=`<div class="g">${P(s.f).map(x=>`<label class="${x.t=='a'?'w':''}"><span>${x.l}</span>${inp(x,cur.d.h[x.l],'',s.c&&s.c[x.l])}</label>`).join('')}</div>`;
 return h+(s.note?`<p class="note">${s.note}</p>`:'')}
function formHTML(){const F=FORMS[cur.f];
 return`<div class="tb np"><button class="btn" data-a="save">Save</button><button class="btn alt" data-a="print">Print</button><button class="btn alt" data-a="pdf">Download PDF</button><button class="btn alt" data-a="xls">Download Excel</button><button class="btn alt" data-a="clear">Clear form</button><span id="autosave-status" class="autosave-status" role="status" aria-live="polite">Changes save automatically</span>
 </div><div class="paper"><h2>${F.n}</h2>${F.sec.map(secHTML).join('')}</div>`}
function printRecord(record){const previous=cur,view=$('#v'),html=view.innerHTML;cur={f:record.form,id:record.id,d:record.data};view.innerHTML=`<div class="paper"><h2>${FORMS[cur.f].n}</h2>${FORMS[cur.f].sec.map(secHTML).join('')}</div>`;recalc();try{print()}finally{view.innerHTML=html;cur=previous}}
function setSaveStatus(rec,message,error=false){if(rec===cur){const el=$('#autosave-status');if(el){el.textContent=message;el.classList.toggle('error',error)}}}
async function persistRecord(rec,draft=true){
 if(rec._savePromise){rec._saveAgain=true;rec._saveAgainDraft=draft;while(rec._savePromise)await rec._savePromise;if(rec._savedRev<rec._autoRev||!rec._lastSave)return persistRecord(rec,rec._saveAgainDraft??draft);return rec._lastSave}
 if(rec._savedRev>=rec._autoRev&&rec._lastSave)return rec._lastSave;
 const rev=rec._autoRev||0,data=JSON.parse(JSON.stringify(rec.d));data._autoDraft=draft;
 const snapshot={form:rec.f,title:rec.d.h[FORMS[rec.f].tk]||'Untitled',data,id:rec.id};
 setSaveStatus(rec,'Saving…');
 let succeeded=false;const task=db.save(snapshot);rec._savePromise=task;
 try{const result=await task;succeeded=true;rec.id=result.id;rec._savedRev=rev;rec._lastSave=result;setSaveStatus(rec,rec._savedRev<rec._autoRev?'Saving…':draft?'Saved automatically':'Saved');return result}
 catch(error){rec._saveError=error;setSaveStatus(rec,'Autosave failed. Use Save to retry.',true);return null}
 finally{rec._savePromise=null;if(rec._saveAgain||(succeeded&&rec._savedRev<rec._autoRev)){const againDraft=rec._saveAgainDraft??draft;rec._saveAgain=false;rec._saveAgainDraft=undefined;await persistRecord(rec,againDraft)}}
}
function scheduleAutosave(rec){if(!rec)return;rec._autoRev=(rec._autoRev||0)+1;rec._saveError=null;setSaveStatus(rec,'Unsaved changes');clearTimeout(rec._autoTimer);rec._autoTimer=setTimeout(()=>{rec._autoTimer=null;persistRecord(rec)},700)}
function recalc(){FORMS[cur.f].sec.forEach((s,i)=>{
 if(s.cols){const cols=P(s.cols),rows=cur.d.t[i];let p={};
  rows.forEach((r,ri)=>{cols.forEach(c=>{if(s.f&&s.f[c.l]){const v=s.f[c.l](r,p);r[c.l]=v===''?'':+(+v).toFixed(2);const el=$(`[data-t="${i}"][data-r="${ri}"][data-k="${c.l}"]`);if(el)el.value=r[c.l]}});if(Object.values(r).some(v=>v!==''&&v!=null))p=r});
  (s.tot||'').split(';').forEach(l=>{const j=cols.findIndex(c=>c.l==l),el=$(`#tot-${i}-${j}`);if(el)el.textContent=fmt(sum(rows,l))})}
 else if(s.c)Object.entries(s.c).forEach(([l,f])=>{const v=f(cur.d);cur.d.h[l]=v===''?'':+(+v).toFixed(2);const el=$(`[data-k="${l}"]:not([data-t])`);if(el)el.value=cur.d.h[l]})})}
/* ---------- exports ---------- */
function blocks(f,d){const out=[];FORMS[f].sec.forEach((s,i)=>{
 if(s.cols){const cols=P(s.cols),rows=d.t[i]||[],tot=(s.tot||'').split(';').filter(Boolean),nv=(c,v)=>c.t=='n'&&v!==''&&v!=null?+v:(v??'');
  out.push({title:s.title,head:cols.map(c=>c.l),body:rows.filter(r=>cols.some(c=>has(r,c.l))).map(r=>cols.map(c=>nv(c,r[c.l]))),foot:tot.length?cols.map((c,j)=>tot.includes(c.l)?+sum(rows,c.l).toFixed(2):j==0?s.tl:''):null})}
 else out.push({title:s.title,pairs:P(s.f).map(x=>[x.l,d.h[x.l]??''])});
 if(s.note)out.push({note:s.note})});return out}
const fname=(f,d)=>FORMS[f].n.replace(/ /g,'_')+'_'+String(d.h[FORMS[f].tk]||'draft').replace(/[^\w-]+/g,'_');
const money=v=>typeof v=='number'?v.toLocaleString('en-PH',{minimumFractionDigits:2}):v;
function pdf(f,d){const F=FORMS[f],wide=F.sec.some(s=>s.cols&&P(s.cols).length>6),doc=new jspdf.jsPDF({orientation:wide?'l':'p',unit:'pt',format:'a4'}),w=doc.internal.pageSize.getWidth(),B=brand().name;
 doc.setFont('times','bold').setFontSize(16).text(F.n.toUpperCase(),w/2,50,{align:'center'});let y=64;
 const base={theme:'grid',styles:{font:'times',fontSize:9,textColor:20,lineColor:90,lineWidth:.5},headStyles:{fillColor:[18,78,102],textColor:255},footStyles:{fillColor:[211,217,212],textColor:20}};
 blocks(f,d).forEach(b=>{
  if(b.note)doc.autoTable({startY:y,body:[[b.note]],theme:'plain',styles:{font:'times',fontStyle:'italic',fontSize:8}});
  else if(b.pairs){const r=[];for(let i=0;i<b.pairs.length;i+=2)r.push([...b.pairs[i],...(b.pairs[i+1]||['',''])]);
   doc.autoTable({...base,startY:y,head:b.title?[[{content:b.title,colSpan:4}]]:undefined,body:r,columnStyles:{0:{fontStyle:'bold',cellWidth:120},2:{fontStyle:'bold',cellWidth:120}}})}
  else doc.autoTable({...base,startY:y,head:[...(b.title?[[{content:b.title,colSpan:b.head.length}]]:[]),b.head],body:(b.body.length?b.body:[b.head.map(()=>'')]).map(r=>r.map(money)),foot:b.foot?[b.foot.map(money)]:undefined});
  y=doc.lastAutoTable.finalY+10});
 const h=doc.internal.pageSize.getHeight();for(let i=1;i<=doc.getNumberOfPages();i++){doc.setPage(i);doc.setFontSize(8).setFont('times','normal').text(B+' · '+new Date().toLocaleString(),40,h-20)}
 doc.save(fname(f,d)+'.pdf')}
async function xls(f,d){
 if(!window.ExcelJS){toast('Excel export library did not load');return}
 const F=FORMS[f],wb=new ExcelJS.Workbook();wb.creator=brand().name;wb.created=new Date();
 const colCount=Math.max(4,...F.sec.filter(s=>s.cols).map(s=>P(s.cols).length));
 const widths=Array(colCount).fill(14);
 F.sec.forEach(s=>{if(s.cols)P(s.cols).forEach((c,i)=>{widths[i]=Math.max(widths[i],Math.min(30,Math.max(12,c.l.length*1.15)))})});
 const wide=colCount>6,ws=wb.addWorksheet(F.n.slice(0,31),{pageSetup:{paperSize:9,orientation:wide?'landscape':'portrait',fitToPage:true,fitToWidth:1,fitToHeight:0,margins:{left:.25,right:.25,top:.4,bottom:.4,header:.15,footer:.15}},views:[{state:'normal',showGridLines:false}]});
 ws.columns=widths.map(width=>({width}));ws.properties.defaultRowHeight=22;
 const thin={style:'thin',color:{argb:'FF222222'}},cellBorder={top:thin,left:thin,bottom:thin,right:thin};
 const edge=(row,start=1,end=colCount)=>{for(let c=start;c<=end;c++)ws.getCell(row,c).border=cellBorder};
 const mergeBand=(row,value,style={})=>{if(colCount>1)ws.mergeCells(row,1,row,colCount);const cell=ws.getCell(row,1);cell.value=value;cell.font={name:'Arial',size:11,...style.font};cell.alignment={horizontal:'center',vertical:'middle',wrapText:true,...style.alignment};cell.fill=style.fill||{type:'pattern',pattern:'solid',fgColor:{argb:'FFFFFFFF'}};edge(row);return row};
 let r=1;
 mergeBand(r++,F.n.toUpperCase(),{font:{bold:true,size:16,color:{argb:'FF111827'}}});ws.getRow(1).height=34;
 const valueOf=v=>v==null?'':v;
 for(let si=0;si<F.sec.length;si++){
  const s=F.sec[si];
  if(s.title){mergeBand(r++,s.title.toUpperCase(),{font:{bold:true,size:11,color:{argb:'FF111827'}},fill:{type:'pattern',pattern:'solid',fgColor:{argb:'FFE8EDF0'}}});ws.getRow(r-1).height=25}
  if(s.note){mergeBand(r++,s.note,{font:{italic:true,size:10,color:{argb:'FF404040'}},alignment:{horizontal:'left'}});ws.getRow(r-1).height=32}
  if(s.cols){
   const cols=P(s.cols),headRow=r++;
   cols.forEach((c,i)=>{const cell=ws.getCell(headRow,i+1);cell.value=c.l;cell.font={name:'Arial',bold:true,size:10,color:{argb:'FF111827'}};cell.alignment={horizontal:'center',vertical:'middle',wrapText:true};cell.fill={type:'pattern',pattern:'solid',fgColor:{argb:'FFE1E8E5'}}});edge(headRow);ws.getRow(headRow).height=34;
   const rows=d.t?.[si]||[],nRows=Math.max(s.rows||0,rows.length);
   for(let ri=0;ri<nRows;ri++){const rowNum=r++,values=rows[ri]||{};cols.forEach((c,ci)=>{const cell=ws.getCell(rowNum,ci+1),v=valueOf(values[c.l]);cell.value=c.t==='n'&&v!==''&&Number.isFinite(Number(v))?Number(v):v;cell.font={name:'Arial',size:10,color:{argb:'FF111111'}};cell.alignment={vertical:'middle',horizontal:c.t==='n'?'right':'left',wrapText:true};cell.border=cellBorder;if(c.t==='n')cell.numFmt='#,##0.00;[Red](#,##0.00);-' });edge(rowNum);ws.getRow(rowNum).height=26}
   if(s.tot){const totalRow=r++,totals=(s.tot||'').split(';');cols.forEach((c,ci)=>{const cell=ws.getCell(totalRow,ci+1);cell.value=ci===0?(s.tl||'TOTAL'):totals.includes(c.l)?+sum(rows,c.l).toFixed(2):'';cell.font={name:'Arial',bold:true,size:10};cell.alignment={vertical:'middle',horizontal:c.t==='n'?'right':'left',wrapText:true};cell.fill={type:'pattern',pattern:'solid',fgColor:{argb:'FFE8ECE9'}};cell.border={top:{style:'medium',color:{argb:'FF222222'}},left:thin,right:thin,bottom:thin};if(totals.includes(c.l))cell.numFmt='#,##0.00;[Red](#,##0.00);-' });ws.getRow(totalRow).height=24}
  }else if(s.f){
   const pairs=P(s.f),groups=Math.max(1,Math.floor(colCount/3)),groupWidth=Math.floor(colCount/groups);
   for(let pi=0;pi<pairs.length;pi+=groups){const rowNum=r++,groupRow=pairs.slice(pi,pi+groups);let tall=false;groupRow.forEach((p,gi)=>{const start=gi*groupWidth+1,labelWidth=p.l.length>22?Math.max(1,groupWidth-1):1,labelEnd=Math.min(colCount,start+labelWidth-1),valueStart=labelEnd+1,valueEnd=Math.min(colCount,(gi+1)*groupWidth);if(labelEnd>start)ws.mergeCells(rowNum,start,rowNum,labelEnd);if(valueEnd>valueStart)ws.mergeCells(rowNum,valueStart,rowNum,valueEnd);const label=ws.getCell(rowNum,start),value=ws.getCell(rowNum,valueStart);label.value=p.l+':';label.font={name:'Arial',bold:true,size:10};label.alignment={vertical:'middle',wrapText:true};label.fill={type:'pattern',pattern:'solid',fgColor:{argb:'FFF1F3F2'}};value.value=valueOf(d.h?.[p.l]);value.font={name:'Arial',size:10};value.alignment={vertical:'middle',wrapText:true};for(let c=start;c<=valueEnd;c++)ws.getCell(rowNum,c).border=cellBorder;if(p.l.length>22)tall=true});edge(rowNum);ws.getRow(rowNum).height=tall?38:28}
  }
  r++;
 }
 const buffer=await wb.xlsx.writeBuffer(),blob=new Blob([buffer],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=fname(f,d)+'.xlsx';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)
}
/* ---------- views ---------- */
const drawNav=()=>{const b=brand(),h=location.hash,auth=AUTH?`<a href="#/home" class="${h.includes('home')||!h?'on':''}">Dashboard</a><div class="nav-dropdown"><button class="nav-drop-trigger ${h.includes('form')?'on':''}" type="button" data-a="forms-menu" aria-haspopup="true" aria-expanded="false">Forms</button><div class="nav-drop-menu">${Object.entries(FORMS).map(([k,f])=>`<a href="#/form/${k}">${formIcon(k)}<span>${E(f.n)}</span></a>`).join('')}</div></div><a href="#/records" class="${h.includes('records')?'on':''}">Records</a><button type="button" class="nav-logout" data-a="logout">Log out</button>`:'';$('#nav').innerHTML=`<div class="brand">${logo()}<span>${E(b.name)}</span></div>${auth}`;const dropdown=$('#nav .nav-dropdown');dropdown?.addEventListener('pointerleave',()=>closeFormsMenu());dropdown?.addEventListener('focusout',e=>{if(!dropdown.contains(e.relatedTarget))closeFormsMenu()});document.title=b.name;document.documentElement.dataset.theme=S.theme==='dark'?'dark':'light'};
const closeFormsMenu=()=>{const box=$('#nav .nav-dropdown'),trigger=box?.querySelector('.nav-drop-trigger');box?.classList.remove('open');trigger?.setAttribute('aria-expanded','false')};
const openNewRecordModal=()=>{let dialog=$('#new-record-dialog');if(!dialog){dialog=document.createElement('dialog');dialog.id='new-record-dialog';dialog.className='new-record-dialog';dialog.innerHTML=`<div class="modal-head"><div><span class="eyebrow">CREATE A RECORD</span><h2>Choose a form</h2></div><button class="modal-close" type="button" aria-label="Close" data-modal-close>×</button></div><div class="modal-forms">${Object.entries(FORMS).map(([k,f])=>`<button class="modal-form" type="button" data-form="${k}"><span class="form-icon">${formIcon(k)}</span><span>${E(f.n)}</span><span class="form-arrow">→</span></button>`).join('')}</div>`;document.body.append(dialog);dialog.addEventListener('click',e=>{if(e.target===dialog||e.target.closest('[data-modal-close]'))dialog.close();const choice=e.target.closest('[data-form]');if(choice){dialog.close();location.hash=`#/form/${choice.dataset.form}`}})}dialog.showModal()};
function authHTML(mode){const signup=mode==='signup';return `<section class="auth-wrap"><div class="auth-card"><div class="auth-brand">${logo()}<span>${E(brand().name)}</span></div><div class="auth-heading"><span class="auth-eyebrow">ACCOUNT ACCESS</span><h1>${signup?'Create your account':'Welcome back'}</h1><p>${signup?'Set up your account to manage your records.':'Log in to continue to your workspace.'}</p></div><form id="auth-form"><label>Email address<input name="email" type="email" autocomplete="email" required></label><label>Password<span class="password-field"><input name="password" type="password" autocomplete="${signup?'new-password':'current-password'}" minlength="6" required><button type="button" class="password-toggle" aria-label="Show password" title="Show password" aria-pressed="false" data-a="toggle-password"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg></button></span></label><button class="btn auth-submit" type="submit">${signup?'Create account':'Log in'}</button></form><p class="auth-switch">${signup?'Already have an account?':'New to Orbit Ledger?'} <a href="#/${signup?'login':'signup'}">${signup?'Log in':'Create an account'}</a></p><p id="auth-message" class="auth-message" role="status"></p></div></section>`}
async function home(v){let records=[];try{records=await db.all()}catch(e){toast('Could not load dashboard records: '+e.message)}records=records.filter(r=>FORMS[r.form]);const b=brand(),count=records.length,byForm=Object.fromEntries(Object.keys(FORMS).map(k=>[k,records.filter(r=>r.form===k).length]));
 const total=(form,field)=>records.filter(r=>r.form===form).reduce((a,r)=>a+sum(Object.values(r.data?.t||{}).flat(),field),0),disbursed=total('dv','Amount'),prTotal=total('pr','Total Cost'),poTotal=total('po','Amount');
 const recent=records.slice(0,5),chartColors=S.theme==='dark'?['#77c9d8','#5bbca8','#91a4ff','#c38ad5','#ff9d78','#d9c36a','#78afe0','#e88db8','#a9c879']:['#ed8700','#124e66','#3e8c82','#9b72b0','#d45d4c','#d1a72e','#5389bc','#b45c8b','#7d8d54'];
 const formStats=Object.entries(FORMS).map(([key,form],i)=>({key,name:form.n,count:byForm[key]||0,color:chartColors[i%chartColors.length]}));
 const formSlices=formStats.filter(x=>x.count),formTotal=formSlices.reduce((n,x)=>n+x.count,0),formGradient=formTotal?(()=>{let start=0;return formSlices.map(x=>{const end=start+x.count/formTotal*100,part=`${x.color} ${start}% ${end}%`;start=end;return part}).join(',')})():'#e7e0d7';
 const monthNow=new Date(),monthStats=Array.from({length:6},(_,i)=>{const date=new Date(monthNow.getFullYear(),monthNow.getMonth()-5+i,1);return{label:date.toLocaleDateString('en',{month:'short'}),year:date.getFullYear(),count:records.filter(r=>{const d=new Date(r.created_at);return !Number.isNaN(d.getTime())&&d.getFullYear()===date.getFullYear()&&d.getMonth()===date.getMonth()}).length}}),monthMax=Math.max(1,...monthStats.map(x=>x.count));
 v.innerHTML=`<section class="dash-welcome"><div class="welcome-copy"><span class="eyebrow">FINANCE WORKSPACE · ${new Date().toLocaleDateString('en',{month:'long',year:'numeric'})}</span><h1>Dashboard</h1><p>Welcome back to ${E(b.name)}. Your records and accounting activity at a glance.</p><button class="btn" type="button" data-a="new-record">＋ New Record</button></div><div class="welcome-orbit" aria-hidden="true"><span class="orbit-ring ring-a"></span><span class="orbit-ring ring-b"></span><span class="orbit-dot">✦</span></div></section>
 <section class="dash-stats"><article class="dash-stat featured"><span class="stat-icon">▤</span><span class="stat-label">Saved records</span><strong>${count}</strong><small>Across the three available forms</small><i class="stat-spark">╱╲╱╲</i></article><article class="dash-stat"><span class="stat-icon">↗</span><span class="stat-label">Purchase requests</span><strong>₱${prTotal.toLocaleString('en-PH',{minimumFractionDigits:2,maximumFractionDigits:2})}</strong><small>Total requested amount</small></article><article class="dash-stat"><span class="stat-icon">↙</span><span class="stat-label">Purchase orders</span><strong>₱${poTotal.toLocaleString('en-PH',{minimumFractionDigits:2,maximumFractionDigits:2})}</strong><small>Total requested amount</small></article><article class="dash-stat"><span class="stat-icon">₱</span><span class="stat-label">Disbursements</span><strong>₱${disbursed.toLocaleString('en-PH',{minimumFractionDigits:2,maximumFractionDigits:2})}</strong><small>From saved vouchers</small></article></section>
 <section class="dash-charts"><article class="dash-panel chart-panel"><div class="panel-heading"><div><span class="eyebrow">RECORD ACTIVITY</span><h2>Monthly records</h2></div><span class="panel-count">Last 6 months</span></div><div class="activity-chart" role="img" aria-label="Monthly saved records for the last six months">${monthStats.map(m=>`<div class="activity-column" title="${m.label} ${m.year}: ${m.count} records"><span class="activity-value">${m.count||''}</span><div class="activity-track"><i style="height:${m.count?Math.max(8,m.count/monthMax*100):0}%"></i></div><span class="activity-label">${m.label}</span></div>`).join('')}</div><div class="chart-summary"><b>${count}</b> saved records in total</div></article><article class="dash-panel chart-panel"><div class="panel-heading"><div><span class="eyebrow">RECORD MIX</span><h2>By form</h2></div><span class="panel-count">${formTotal} records</span></div><div class="mix-chart"><div class="mix-donut" role="img" aria-label="Records by form" style="--mix-gradient:conic-gradient(${formGradient})"><span>${formTotal}<small>records</small></span></div><div class="mix-legend">${formStats.map(f=>`<div class="mix-legend-item"><i style="--legend-color:${f.color}"></i><span>${E(f.name)}</span><b>${f.count}</b></div>`).join('')}</div></div></article></section>
 <section class="dash-panel recent-panel"><div class="panel-heading"><div><span class="eyebrow">LATEST ACTIVITY</span><h2>Recent records</h2></div><a class="text-link" href="#/records">View all →</a></div>${recent.length?`<div class="recent-list">${recent.map(r=>`<a class="recent-row" href="#/form/${r.form}/${r.id}"><span class="recent-icon">${formIcon(r.form)}</span><span class="recent-copy"><b>${E(r.title||'Untitled')}</b><small>${E(FORMS[r.form]?.n||r.form)}</small></span><time>${new Date(r.created_at||Date.now()).toLocaleDateString('en',{month:'short',day:'numeric'})}</time><span class="row-arrow">↗</span></a>`).join('')}</div>`:`<div class="empty-state"><span>✦</span><b>Your ledger starts here</b><p>Create a form to see saved activity on your dashboard.</p><a class="text-link" href="#/form/dv">Create a disbursement voucher →</a></div>`}</section>`}
async function recs(v){try{RC=(await db.all()).filter(r=>FORMS[r.form])}catch(e){RC=[];toast('Could not load: '+e.message)}
 v.innerHTML=`<h2>Saved records</h2><div class="tb"><select id="flt" class="chip"><option value="">All forms</option>${Object.entries(FORMS).map(([k,f])=>`<option value="${k}">${f.n}</option>`).join('')}</select></div><table class="mt"><thead><tr><th>Form</th><th>Reference</th><th>Saved</th><th></th></tr></thead><tbody id="rb"></tbody></table>`;
 const draw=()=>{const f=$('#flt').value,l=RC.filter(r=>!f||r.form==f);$('#rb').innerHTML=l.length?l.map(r=>`<tr><td>${FORMS[r.form]?.n}</td><td>${E(r.title)}</td><td>${new Date(r.created_at).toLocaleDateString()}</td><td><a class="chip" href="#/form/${r.form}/${r.id}">Open</a> <button class="chip" data-rec="${r.id}" data-a="print">Print</button> <button class="chip" data-rec="${r.id}" data-a="pdf">PDF</button> <button class="chip" data-rec="${r.id}" data-a="xls">Excel</button> <button class="chip" data-rec="${r.id}" data-a="del">Delete</button></td></tr>`).join(''):'<tr><td colspan="4">Nothing saved yet. Open a form and select Save.</td></tr>'};
 $('#flt').onchange=draw;draw()}
async function route(){let[,pg,a,b]=location.hash.split('/');if(sb){try{const{data}=await sb.auth.getSession();AUTH=data.session?.user||null}catch{AUTH=null}}else AUTH=null;if(!AUTH&&pg!=='login'&&pg!=='signup'){location.hash='#/login';pg='login'}const authPage=pg==='login'||pg==='signup';document.body.classList.toggle('auth-page',authPage);const v=$('#v');drawNav();
 if(pg==='login'||pg==='signup'){v.innerHTML=authHTML(pg)}
 else if(pg=='form'&&FORMS[a]){if(b){try{RC=await db.all()}catch{RC=[]}const r=RC.find(x=>x.id==b);cur=r?{f:a,id:r.id,d:r.data}:{f:a,id:null,d:blank(a)}}else{let draft=null;try{const records=await db.all(),hasContent=d=>Object.values(d?.h||{}).some(x=>x!==''&&x!=null)||Object.values(d?.t||{}).flatMap(rows=>rows||[]).some(row=>Object.values(row||{}).some(x=>x!==''&&x!=null));draft=records.find(r=>r.form===a&&(r.data?._autoDraft===true||(r.title==='Untitled'&&hasContent(r.data))))}catch{}cur=draft?{f:a,id:draft.id,d:draft.data}:{f:a,id:null,d:blank(a)}};v.innerHTML=formHTML();recalc();if(cur.id&&cur.d?._autoDraft)setSaveStatus(cur,'Draft restored. Changes save automatically')}
 else if(pg=='records')await recs(v);else await home(v);scrollTo(0,0)}
/* ---------- events ---------- */
$('#v').addEventListener('input',e=>{const t=e.target,k=t.dataset.k;if(!k||!cur)return;const val=t.type=='checkbox'?(t.checked?'Yes':''):t.value;
 if(t.dataset.t!==undefined)cur.d.t[t.dataset.t][t.dataset.r][k]=val;else cur.d.h[k]=val;recalc();scheduleAutosave(cur)});
$('#v').addEventListener('submit',async e=>{if(e.target.id!=='auth-form')return;e.preventDefault();const form=e.target,msg=$('#auth-message'),email=form.elements.email.value,password=form.elements.password.value,isSignup=location.hash.includes('signup');msg.textContent='';if(!sb){msg.textContent='Authentication is unavailable. Add your Supabase project URL and anon key in Settings first.';return}try{const result=isSignup?await sb.auth.signUp({email,password}):await sb.auth.signInWithPassword({email,password});if(result.error)throw result.error;if(isSignup&&!result.data.session){msg.textContent='Check your email to confirm your account.';return}location.hash='#/home';toast(isSignup?'Account created':'Logged in')}catch(err){msg.textContent=err.message||'Could not authenticate.'}});
document.addEventListener('click',async e=>{if(!e.target.closest('#nav .nav-dropdown'))closeFormsMenu();const t=e.target.closest('button,a');if(!t)return;const D=t.dataset;
 if(D.a==='new-record'){openNewRecordModal();return}
 if(D.a==='forms-menu'){const box=t.closest('.nav-dropdown'),open=box.classList.toggle('open');t.setAttribute('aria-expanded',String(open));return}
 if(D.add!==undefined){cur.d.t[D.add].push({});$('#v').innerHTML=formHTML();recalc()}
 if(D.del){const[i,r]=D.del.split(',');cur.d.t[i].splice(r,1);$('#v').innerHTML=formHTML();recalc()}
 if(D.name){S.name=D.name;localStorage.setItem('cfg',JSON.stringify(S));route();toast('Name set to '+D.name)}
 if(D.a==='theme'){const next=S.theme==='light'?'dark':'light';const applyTheme=()=>{S.theme=next;localStorage.setItem('cfg',JSON.stringify(S));drawNav();document.querySelectorAll('.theme-toggle').forEach(x=>{x.innerHTML=S.theme==='light'?SUN:MOON;x.setAttribute('aria-label',`Switch to ${S.theme==='light'?'dark':'light'} mode`);x.title=`Switch to ${S.theme==='light'?'dark':'light'} mode`});if(location.hash==='#/home')return home($('#v'))};const rect=t.getBoundingClientRect(),root=document.documentElement;root.style.setProperty('--theme-origin-x',`${rect.left+rect.width/2}px`);root.style.setProperty('--theme-origin-y',`${rect.top+rect.height/2}px`);if(document.startViewTransition&&!matchMedia('(prefers-reduced-motion: reduce)').matches){document.startViewTransition(applyTheme)}else applyTheme()}
 if(D.a==='toggle-password'){const input=t.parentElement.querySelector('input'),visible=input.type==='password';input.type=visible?'text':'password';t.setAttribute('aria-pressed',String(visible));t.setAttribute('aria-label',visible?'Hide password':'Show password');t.title=visible?'Hide password':'Show password';return}
 if(D.provider){if(!sb){const msg=$('#auth-message');if(msg)msg.textContent='Social sign-in is unavailable. Configure Supabase and enable this provider in Authentication settings.';return}try{const{error}=await sb.auth.signInWithOAuth({provider:D.provider,options:{redirectTo:location.href.split('#')[0]+'#/home'}});if(error)throw error}catch(err){const msg=$('#auth-message');if(msg)msg.textContent=err.message||'Could not start social sign-in.'}return}
 if(D.a==='logout'){if(sb){const{error}=await sb.auth.signOut();if(error){toast(error.message);return}}AUTH=null;location.hash='#/login';toast('Logged out');return}
 if(D.rec){const r=RC.find(x=>x.id==D.rec);if(D.a=='print')printRecord(r);if(D.a=='pdf')pdf(r.form,r.data);if(D.a=='xls')xls(r.form,r.data).catch(x=>toast('Excel export failed: '+x.message));if(D.a=='del'&&confirm('Delete this record?')){try{await db.del(r.id);route()}catch(x){toast(x.message)}}return}
 if(D.a=='print')print();if(D.a=='pdf')pdf(cur.f,cur.d);if(D.a=='xls')xls(cur.f,cur.d).catch(x=>toast('Excel export failed: '+x.message));
 if(D.a=='clear'&&confirm('Clear every field?')){cur.d=blank(cur.f);cur.id=null;$('#v').innerHTML=formHTML();recalc()}
 if(D.a=='save'){const rec=cur;clearTimeout(rec._autoTimer);rec._autoTimer=null;rec._autoRev=(rec._autoRev||0)+1;try{const r=await persistRecord(rec,false);if(!r)throw rec._saveError||new Error('Could not save record');toast('Saved')}catch(x){toast('Save failed: '+x.message)}}
 });
addEventListener('hashchange',route);initSB();if(sb)sb.auth.onAuthStateChange((event,session)=>{AUTH=session?.user||null;if(event==='SIGNED_IN'&&['#/login','#/signup'].includes(location.hash))location.hash='#/home';else if(event==='SIGNED_OUT')route()});route();
