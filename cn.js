/* ---------- Công nhân lấy từ HRM; thêm vào bảng lương bốc xếp, gián tiếp bằng cách tìm CCCD ---------- */
const HRM_TEN=['Công nhân 0837','Công nhân 0867','Công nhân 0155','Công nhân 0523','Công nhân 0794','Công nhân 1025','Công nhân 0295','Công nhân 0363','Công nhân 0587','Công nhân 0580','Công nhân 0946','Công nhân 1101'];
/* Người có trong HRM nhưng chưa nằm ở bảng lương nào (số minh họa) */
function hrmKhac(){
  if(!S.hrm)S.hrm=HRM_TEN.map((name,i)=>({id:'hr'+i,name,cccd:'0642'+String(10003571+i*7919317%89000000).padStart(8,'0'),team:TEAMS[i%TEAMS.length].id,hs:[1.32,1.42,1.54,1.66][i%4],pc:.15,tn:0}));
  return S.hrm;
}
/* Toàn bộ nhân sự HRM, mỗi CCCD một dòng */
function hrmTatCa(){
  const m=new Map(),them=(o,kt,hs,pc,tn)=>{if(o.cccd&&o.name&&!m.has(o.cccd))m.set(o.cccd,{o,kt,name:o.name,cccd:o.cccd,team:o.team,hs,pc,tn})};
  S.W.forEach(w=>them(w,true,w.he,w.pc,w.tn));
  S.bx.w.forEach(w=>them(w,false,w.hs||null,w.pc,w.tn));
  S.gt.p.forEach(p=>them(p,false,p.hs||null,p.kv,p.th));
  if(!laT11())hrmKhac().forEach(h=>them(h,false,h.hs,h.pc,h.tn));
  return [...m.values()];
}
function cnScreen(){
  const q=S.q.trim().toLowerCase(),lk=isLocked();
  const tatCa=hrmTatCa().filter(x=>x.kt?visible(x.o):seeTeam(x.team)),miss=tatCa.filter(x=>x.kt&&x.hs===null).length;
  let list=tatCa.filter(x=>!q||x.name.toLowerCase().includes(q)||x.cccd.includes(q));
  if(S.only)list=list.filter(x=>x.kt&&x.hs===null);
  const hl=par('he_so_luong_mac_dinh'),hp=par('he_so_pc_kv_mac_dinh'),gach='<span class="sub">—</span>';
  const row=x=>{const w=x.o;
    return `<tr><td><b>${esc(x.name)}</b></td><td>${x.cccd}</td>
<td class="r">${x.hs===null?`<span class="sub" title="Chưa có trong HRM">${x.kt?'mặc định '+vn(hl,2):'chưa có'}</span>`:vn(x.hs,2)}</td>
<td class="r">${x.pc===null?`<span class="sub">mặc định ${vn(hp,2)}</span>`:vn(x.pc,2)}</td>
<td class="r">${vn(x.tn,2)}</td><td>${x.kt?w.xl:gach}</td>
<td class="r">${x.kt?`<input class="inp num" style="width:84px;height:30px" data-bind="inp" data-f="no" data-id="${w.id}" value="${w.no?vn(w.no):''}" placeholder="0" ${lk?'disabled':''} aria-label="Số tháng nợ BH ${esc(x.name)}">`:gach}</td>
<td>${x.kt?`<label class="switch"><input type="checkbox" data-bind="bhon" data-id="${w.id}" ${w.bhOn!==false?'checked':''} ${lk?'disabled':''} aria-label="Tính bảo hiểm tháng này ${esc(x.name)}"> <b>${w.bhOn!==false?'Có':'Không'}</b></label>`:gach}</td></tr>`};
  let body='';
  TEAMS.forEach(t=>{const a=list.filter(x=>x.team===t.id);if(a.length)body+=`<tr class="t1"><td colspan="8">${t.name} · ${a.length} công nhân</td></tr>`+a.map(row).join('')});
  return `<div class="bar"><div class="row"><input class="inp" id="q" data-bind="q" placeholder="Tìm tên hoặc CCCD…" value="${esc(S.q)}" aria-label="Tìm công nhân"><label class="switch"><input type="checkbox" data-bind="only" ${S.only?'checked':''}> Chỉ người chưa có hệ số HRM (${miss})</label></div><div class="row"><span class="ill">SỐ MINH HỌA</span><button type="button" class="btn" data-act="hrm">Cập nhật hệ số từ HRM</button></div></div>
<div class="banner nm"><b>Danh sách công nhân lấy từ HRM</b><span>Hệ số lương, PC khu vực, thâm niên lấy theo CCCD nên không sửa ở đây. Muốn đưa người vào bảng lương bốc xếp hoặc gián tiếp, bấm <b>+ Thêm</b> ở bảng đó rồi tìm theo CCCD.</span></div>
${lockBanner()}
<section class="card"><h2>Công nhân · ${list.length} người</h2><div class="sub">Số tháng nợ BH và công tắc tính bảo hiểm hiện dùng cho công nhân khai thác. Công tắc Không: BHXH, BHYT, BHTN tháng này bằng 0 và không truy thu.</div>
<div class="tw"><table style="min-width:900px"><thead>${hd(['<th>Họ và tên</th>',TH('Mã CCCD','app'),['Hệ số (từ HRM)',[TH('Hệ số lương','app',1),TH('Hệ số PC khu vực','app',1),TH('Hệ số thâm niên','app',1)]],TH('XL KT','app'),['Bảo hiểm',[TH('Số tháng nợ BH','hand',1),TH('Tính bảo hiểm tháng này','hand')]]])}</thead><tbody>${body||'<tr><td colspan="8" class="ph">Không có công nhân phù hợp.</td></tr>'}</tbody></table></div></section>`;
}

/* Hộp tìm CCCD: nằm ngoài #app để vẽ lại màn hình không làm mất ô đang gõ */
let tim=null;
const daCo=cccd=>tim.kind==='bx'?S.bx.w.some(w=>w.cccd===cccd&&seeTeam(w.team)):S.gt.p.some(p=>p.cccd===cccd&&seeTeam(p.team));
const thayDoi=t=>user().all||user().kvs.some(k=>k.startsWith(t+'|'));
function dongTim(){const d=document.getElementById('timcn');if(d)d.remove();tim=null}
function ketQua(){
  const box=document.querySelector('#timcn .kq'),q=document.querySelector('#timcn input').value.replace(/\D/g,'');
  if(q.length<3){box.innerHTML='<div class="sub">Gõ ít nhất 3 số của CCCD. Số minh họa: thử gõ 0642.</div>';return}
  const a=hrmTatCa().filter(x=>x.cccd.includes(q)&&thayDoi(x.team)).sort((a,b)=>daCo(a.cccd)-daCo(b.cccd));
  box.innerHTML=a.slice(0,8).map(x=>`<div class="dong"><div><b>${esc(x.name)}</b><div class="sub">${x.cccd} · ${team(x.team).name} · hệ số ${x.hs===null?'chưa có':vn(x.hs,2)}</div></div>${daCo(x.cccd)?'<span class="sub">Đã có trong bảng</span>':`<button type="button" class="btn sm pri" data-act="pickcn" data-v="${x.cccd}">Thêm</button>`}</div>`).join('')
    +(a.length>8?`<div class="sub">Còn ${a.length-8} người, gõ thêm số để thu hẹp.</div>`:'')||'<div class="sub">Không tìm thấy CCCD này trong HRM.</div>';
}
function moTim(kind,g){
  dongTim();tim={kind,g};
  const ten=kind==='bx'?'bảng lương bốc xếp':'nhóm '+GTG.find(x=>x[0]===g)[3];
  document.body.insertAdjacentHTML('beforeend',`<div class="ov" id="timcn"><div class="modal" role="dialog" aria-modal="true" aria-label="Thêm công nhân"><h2>Thêm công nhân</h2><div class="sub">Vào ${esc(ten)}</div><input class="inp" inputmode="numeric" autocomplete="off" placeholder="Nhập số CCCD…" aria-label="Tìm theo CCCD"><div class="kq"></div><div class="row" style="justify-content:flex-end"><button type="button" class="btn" data-act="dongtim">Đóng</button></div></div></div>`);
  ketQua();document.querySelector('#timcn input').focus();
}
function chonCN(cccd){
  const x=hrmTatCa().find(h=>h.cccd===cccd);if(!x||isLocked()||daCo(cccd))return;
  const id=tim.kind+Date.now(),t=S.team!=='all'?S.team:x.team,chung={id,team:t,name:x.name,cccd,hs:x.hs||0,truy:0,thue:0};
  if(tim.kind==='bx')S.bx.w.push({...chung,pc:x.pc===null?.15:x.pc,tn:x.tn||0,anca:0,kl:{}});
  else S.gt.p.push({...chung,g:tim.g,cv:'',hcv:0,htr:0,kv:x.pc===null?.15:x.pc,th:x.tn||0,khoan:0,pck:0,kpi:0,kpin:100,truyhs:0,truyt:0,truybh:0,cc:{},tg:{'2026-12':{},'2026-11':{}}});
  audit('Thêm '+x.name+' ('+cccd+') vào '+(tim.kind==='bx'?'bảng lương bốc xếp':'bảng lương gián tiếp'));
  toast('Đã thêm '+x.name+'.');dongTim();
}
document.addEventListener('input',e=>{if(e.target.closest('#timcn'))ketQua()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&tim)dongTim()});
document.addEventListener('click',e=>{
  const a=e.target.closest('[data-act]');if(!a)return;
  if(a.dataset.act==='timcn')moTim(a.dataset.kind,a.dataset.v);
  else if(a.dataset.act==='dongtim')dongTim();
  else if(a.dataset.act==='pickcn')chonCN(a.dataset.v);
});
