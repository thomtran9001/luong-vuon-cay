/* ---------- Tổng hợp theo ngày: mủ tươi, quy khô, chấm công · Đội → Khu vực → Công nhân ---------- */
const TN_LOAI=['Mủ nước loại 1','Mủ nước loại 2 hưởng đơn giá loại 1','Mủ nước loại 2','Mủ đông, tạp','Mủ dây, ngoại lệ','Tổng'];
const laThNgay=()=>S.screen==='th'&&['tuoi','quy','cc'].includes(S.tab.th);
const tnData=()=>THNGAY[S.month]||THNGAY['2026-12'];
const TN_DL={api:null};
if(window.claude&&window.claude.use)window.claude.use('downloads').then(d=>{TN_DL.api=d;if(d&&typeof S!=='undefined'&&S&&laThNgay())render()}).catch(()=>{});

/* Đội, khu vực, công nhân đang được xem (theo quyền, ô chọn đội, ô tìm kiếm) */
function tnTeams(){
  const u=user(),q=S.q.trim().toLowerCase();
  return tnData().teams.filter(t=>S.team==='all'||t.id===S.team).map(t=>({id:t.id,name:t.name,kvs:t.kvs
    .filter(k=>u.all||u.kvs.includes(t.id+'|'+k.n.replace('Khu vực ','KV')))
    .map(k=>({n:k.n,key:'n:'+t.id+'|'+k.n,all:k.w.length,w:q?k.w.filter(w=>w[0].toLowerCase().includes(q)||w[1].includes(q)):k.w}))
    .filter(k=>k.w.length)})).filter(t=>t.kvs.length);
}
/* w = [tên, CCCD, 5 loại+tổng tươi (5 số + tổng), ...] */
function tnVals(w,tab){
  const nd=tnData().nd,day=a=>Array.from({length:nd},(_,i)=>a[i]||0),tong=a=>a.reduce((x,y)=>x+y,0);
  if(tab==='cc')return [...day(w[6]),tong(w[6])];
  const loai=tab==='tuoi'?w[2]:w[3],d=tab==='tuoi'?w[4]:w[5];
  return [...Array.from({length:5},(_,i)=>loai[i]||0),tong(d),...day(d)];
}
const tnSum=(ws,tab)=>ws.reduce((a,w)=>{const v=tnVals(w,tab);return a?a.map((x,i)=>x+v[i]):v},null);
const tnDp=(tab)=>tab==='quy'?3:0;
const tnFmt=(x,tab,zero)=>Math.abs(x)<1e-9?zero:x.toLocaleString('vi-VN',{minimumFractionDigits:tnDp(tab),maximumFractionDigits:tab==='cc'?1:tnDp(tab)});

function tnHead(tab){
  const nd=tnData().nd,days=Array.from({length:nd},(_,i)=>`<th class="tnd">${i+1}</th>`).join('');
  const dv=tab==='tuoi'?'kg tươi':'kg quy khô';
  if(tab==='cc')return `<tr><th class="tnk" rowspan="2">Khu vực</th><th class="tng" colspan="${nd}"><span>Công theo ngày</span></th><th rowspan="2">tổng công</th></tr><tr>${days}</tr>`;
  return `<tr><th class="tnk" rowspan="2">Khu vực</th><th class="tng" colspan="6"><span>Tổng hợp theo loại mủ (${dv})</span></th><th class="tng" colspan="${nd}"><span>Theo ngày (${dv})</span></th></tr><tr>${TN_LOAI.map((l,i)=>`<th class="tnl">${l}</th>`).join('')}${days}</tr>`;
}
function tnTable(t,tab){
  const q=S.q.trim(),tgi=tab==='cc'?tnData().nd:5,tds=(v,zero)=>v.map((x,i)=>`<td class="${i===tgi?'tnt':''}">${tnFmt(x,tab,zero)}</td>`).join('');
  let body='';
  t.kvs.forEach(k=>{
    const mo=!!(S.exp[k.key]||q);
    body+=`<tr class="kvr" data-act="exp" data-v="${k.key}"><td class="tnk"><button type="button" class="tnb" aria-expanded="${mo}">${mo?'▾':'▸'} ${k.n}</button><small>${k.w.length} người</small></td>${tds(tnSum(k.w,tab),'-')}</tr>`;
    if(mo)k.w.forEach((w,i)=>{body+=`<tr class="wr"><td class="tnk"><i>${i+1}</i>${esc(w[0])}</td>${tds(tnVals(w,tab),'')}</tr>`});
  });
  const all=t.kvs.flatMap(k=>k.w);
  return `<section class="card"><h2>${t.name}</h2><div class="tn"><table><thead>${tnHead(tab)}</thead><tbody>${body}</tbody><tfoot><tr><td class="tnk">TỔNG</td>${tds(tnSum(all,tab),'-')}</tr></tfoot></table></div></section>`;
}
function thNgay(tab){
  const ts=tnTeams(),thang=S.month.slice(5);
  const note=tab==='cc'?'Mỗi dòng một khu vực của đội. Dòng TỔNG cộng các khu vực đang chọn. Bấm vào một khu vực để xem từng công nhân.':'Mỗi dòng một khu vực của đội. Dòng TỔNG cộng các khu vực đang chọn. Bấm vào một khu vực để xem từng công nhân, hoặc gõ tên / CCCD ở ô tìm kiếm.';
  return `<div class="bar">${thTabs()}<div class="row"><input class="inp" id="q" data-bind="q" placeholder="Tìm tên hoặc CCCD…" value="${esc(S.q)}" aria-label="Tìm công nhân"><button type="button" class="btn" data-act="expall">Mở hết</button><button type="button" class="btn" data-act="collapse">Thu gọn</button>${TN_DL.api?'<button type="button" class="btn tnx" data-act="tnxlsx">Tải Excel (.xlsx)</button>':''}</div></div>
<div class="sub">${note} Số theo Sheet lương, ngày 01 đến ${tnData().den}/${thang}.</div>${ts.map(t=>tnTable(t,tab)).join('')||'<section class="card"><div class="ph">Không có công nhân phù hợp.</div></section>'}`;
}

/* ---------- Xuất .xlsx (zip không nén) ---------- */
const tnCrcT=Array.from({length:256},(_,n)=>{for(let k=0;k<8;k++)n=n&1?0xEDB88320^(n>>>1):n>>>1;return n>>>0});
function tnZip(files){
  const enc=new TextEncoder(),parts=[],cd=[];let off=0;
  const u=(n,v)=>Array.from({length:n},(_,i)=>(v>>>(8*i))&255);
  files.forEach(([name,text])=>{const nm=enc.encode(name),d=enc.encode(text);let c=~0;for(const b of d)c=tnCrcT[(c^b)&255]^(c>>>8);c=~c>>>0;
    const meta=[...u(2,20),...u(2,0x800),...u(2,0),...u(4,0x5C210000),...u(4,c),...u(4,d.length),...u(4,d.length),...u(2,nm.length),...u(2,0)];
    parts.push(new Uint8Array([...u(4,0x04034b50),...meta]),nm,d);
    cd.push(new Uint8Array([...u(4,0x02014b50),...u(2,20),...meta,...u(2,0),...u(2,0),...u(2,0),...u(4,0),...u(4,off)]),nm);
    off+=30+nm.length+d.length});
  const size=cd.reduce((a,x)=>a+x.length,0);
  return new Blob([...parts,...cd,new Uint8Array([...u(4,0x06054b50),...u(4,0),...u(2,files.length),...u(2,files.length),...u(4,size),...u(4,off),...u(2,0)])],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'});
}
function tnXlsx(){
  const tab=S.tab.th,nd=tnData().nd,xe=s=>String(s).replace(/[<>&"]/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;'}[c]));
  const cell=x=>typeof x==='number'?`<c><v>${Math.round(x*1000)/1000}</v></c>`:`<c t="inlineStr"><is><t>${xe(x)}</t></is></c>`;
  const days=Array.from({length:nd},(_,i)=>'Ngày '+(i+1));
  const rows=[['Đội','Khu vực','STT','Họ và tên',...(tab==='cc'?[...days,'Tổng công']:[...TN_LOAI,...days])]];
  const ts=tnTeams();
  ts.forEach(t=>{t.kvs.forEach(k=>{k.w.forEach((w,i)=>rows.push([t.name,k.n,i+1,w[0],...tnVals(w,tab)]));rows.push([t.name,k.n,'','Cộng khu vực',...tnSum(k.w,tab)])});
    rows.push([t.name,'','','TỔNG ĐỘI',...tnSum(t.kvs.flatMap(k=>k.w),tab)])});
  const ten={tuoi:'mu-tuoi',quy:'quy-kho',cc:'cham-cong'}[tab],X='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>',R='http://schemas.openxmlformats.org/officeDocument/2006/relationships';
  const blob=tnZip([
    ['[Content_Types].xml',X+'<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/></Types>'],
    ['_rels/.rels',X+`<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="${R}/officeDocument" Target="xl/workbook.xml"/></Relationships>`],
    ['xl/workbook.xml',X+`<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="${R}"><sheets><sheet name="${ten}" sheetId="1" r:id="rId1"/></sheets></workbook>`],
    ['xl/_rels/workbook.xml.rels',X+`<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="${R}/worksheet" Target="worksheets/sheet1.xml"/></Relationships>`],
    ['xl/worksheets/sheet1.xml',X+`<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetViews><sheetView workbookViewId="0"><pane xSplit="4" ySplit="1" topLeftCell="E2" activePane="bottomRight" state="frozen"/></sheetView></sheetViews><cols><col min="1" max="3" width="12" customWidth="1"/><col min="4" max="4" width="26" customWidth="1"/></cols><sheetData>${rows.map(r=>'<row>'+r.map(cell).join('')+'</row>').join('')}</sheetData></worksheet>`]]);
  TN_DL.api.save({filename:`${ten}-thang-${S.month.slice(5)}-2026.xlsx`,data:blob}).then(()=>toast('Đã tải file Excel.')).catch(()=>toast('Chưa tải được file Excel.'));
}
