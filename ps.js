/* ---------- Tham số → Phát sinh: khoản khấu trừ không cố định (MACĐ, BHCN, ...), nhập một số tiền cho nhiều người ----------
   Lưu là ghi đè vào đúng ô khấu trừ của bảng lương: Khai thác w[k], KTCB w['k_'+k], Bốc xếp và Gián tiếp [k]. */
const PSD=()=>S.ps||(S.ps={items:[['ma','MACĐ'],['bhn','BHCN']],recs:[],seq:0,f:null});
const psForm=()=>{const d=PSD();return d.f||(d.f={item:'ma',moi:'',month:'2026-12',sheets:['kx'],tien:0,team:'',kv:'',q:'',chon:[],xoa:{},msg:'',hoi:0,hoiXoa:0})};
const PS_BANG=[['kx','Khai thác'],['kt','KTCB'],['bx','Bốc xếp'],['gt','Gián tiếp']];
const psThem=()=>PSD().items.slice(2); /* hạng mục thêm sau, ngoài Mái ấm CĐ và Bảo hiểm con người */
const psTong=o=>psThem().reduce((a,[k])=>a+(+o[k]||0),0);
/* KTCB: khoản trừ theo người, chỉ trừ một lần ở nguồn đầu tiên người đó có công */
const ktO=(r,k,ng='all')=>{if(ng!=='all'){const dau=NGUON.find(([n])=>ktNguon(r)[n].kc>0);if(!dau||dau[0]!==ng)return 0}return +r.w['k_'+k]||0};
const ktTru=(r,ng='all')=>PSD().items.reduce((a,[k])=>a+ktO(r,k,ng),0);
const ktCon=(r,ng='all')=>(ng==='all'?r.ktnet:ktNguon(r)[ng].ktnet)-ktTru(r,ng);
const amKt=rs=>rs.filter(r=>r.kc>0&&Math.round(ktCon(r))<0).map(r=>({ten:r.w.name,noi:'KTCB',so:ktCon(r)}));
/* Thêm cột khấu trừ mới vào bảng Lương khai thác */
function psCot(){
  for(let i=KX.length-1;i>=0;i--)if(KX[i].ps)KX.splice(i,1);
  KX.splice(KX.findIndex(c=>c.k==='bhn')+1,0,...psThem().map(([k,l])=>({l,k,s:'hand',sum:1,inp:1,ps:1})));
}
/* Tháng 11 đã chốt vẫn nhập được Phát sinh; tháng khác đã Hoàn tất thì phải mở khóa trước */
const psKhoa=m=>m!==T11M&&!!S.locked[m];
/* Tháng đã chốt thì làm trên bản chụp của tháng đó */
const psNguon=m=>(S.snap||{})[m]||S;
/* Người có thể áp dụng, mỗi người một lần (có ở cả Khai thác và KTCB thì vào Khai thác) */
function psNguoi(sheets,m){
  const src=psNguon(m),out=[],co=new Set(),them=(bang,w)=>{co.add(w.id);out.push({bang,id:w.id,name:w.name,cccd:w.cccd,team:w.team,kv:bang==='bx'||bang==='gt'?'':w.kv})};
  if(sheets.includes('kx'))src.W.forEach(w=>them('kx',w));
  if(sheets.includes('kt')){const ds=m===T11M?ktRows(true).map(r=>r.w):src.W.filter(w=>w.kcong>0);ds.filter(w=>!co.has(w.id)).forEach(w=>them('kt',w))}
  if(sheets.includes('bx'))src.bx.w.forEach(w=>them('bx',w));
  if(sheets.includes('gt'))src.gt.p.forEach(w=>them('gt',w));
  return out;
}
const psTruong=(bang,item)=>bang==='kt'?'k_'+item:item;
/* Đối tượng giữ số khấu trừ. Tháng 11: Khai thác là dòng đã chốt, KTCB là bảng phụ trong bản chụp */
function psO(bang,id,m){
  const src=psNguon(m),tim=l=>l.find(x=>x.id===id);
  if(bang==='bx')return tim(src.bx.w);
  if(bang==='gt')return tim(src.gt.p);
  if(m===T11M&&bang==='kx')return src.rows.find(r=>r.w.id===id);
  if(m===T11M){const k=src.kt||(src.kt={});return k[id]||(k[id]={})}
  return tim(src.W);
}
function psGhi(bang,id,item,so,m){
  const o=psO(bang,id,m);if(!o)return;const t=psTruong(bang,item),lech=so-(+o[t]||0);o[t]=so;
  if(m===T11M&&bang==='kx'){ /* số chốt không tính lại, chỉ cộng phần chênh vào tổng khấu trừ và thực nhận */
    o.tkt+=lech;o.net-=lech;o.w[item]=so;const w=psNguon(m).W.find(x=>x.id===id);if(w)w[item]=so;
  }
}
const psTen=k=>(PSD().items.find(x=>x[0]===k)||['',k])[1];
function psDs(){
  const f=psForm(),pool=psNguoi(f.sheets,f.month).filter(p=>(!f.team||p.team===f.team)&&(!f.kv||p.kv===f.kv));
  const trong=f.chon.length?pool.filter(p=>f.chon.includes(p.id)):pool,ds=trong.filter(p=>!f.xoa[p.id]);
  return {pool,ds,daXoa:trong.length-ds.length};
}
const khongDau=x=>x.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/gi,'d').toLowerCase();
function psScreen(){
  const d=PSD(),f=psForm();
  if(f.month!==S.month){f.month=S.month;f.team='';f.kv='';f.q='';f.chon=[];f.xoa={}} /* tháng trong tab đi cùng ô tháng ở trên cùng */
  const {pool,ds,daXoa}=psDs();
  const key=khongDau(f.q.trim()),thay=key?pool.filter(p=>!f.chon.includes(p.id)&&(khongDau(p.name).includes(key)||p.cccd.includes(key))).slice(0,20):[];
  const tenDoi=id=>(team(id)||{name:id}).name,kvs=f.team?team(f.team).kvs:[...new Set(TEAMS.flatMap(t=>t.kvs))],coKv=f.sheets.includes('kx')||f.sheets.includes('kt');
  const nut=(on,act,v,l)=>`<button type="button" class="btn${on?' pri':''}" data-ps="${act}" data-v="${v}" aria-pressed="${on}">${l}</button>`;
  const chua=d.recs.filter(r=>!r.done);
  return `<section class="card psc"><h2>Thêm khoản phát sinh</h2><div class="sub">Một số tiền cho nhiều người. Bấm Lưu thì số được ghi vào các khoản khấu trừ của bảng lương.</div>
<div class="row"><b>Hạng mục</b>${d.items.map(([k,l])=>nut(f.item===k,'item',k,esc(l))).join('')}<input class="inp" id="ps-moi" data-ps="moi" value="${esc(f.moi)}" placeholder="Tên hạng mục mới"><button type="button" class="btn" data-ps="them">+ Thêm hạng mục</button></div>
<div class="psg"><label>Tháng áp dụng<select class="sel" data-ps="month">${MONTHS.map(([m,l])=>`<option value="${m}" ${f.month===m?'selected':''}>${l}</option>`).join('')}</select></label>
<div><span>Bảng lương áp dụng (chọn nhiều)</span><div class="row">${PS_BANG.map(([k,l])=>nut(f.sheets.includes(k),'bang',k,(f.sheets.includes(k)?'✓ ':'')+l)).join('')}</div></div>
<label>Số tiền áp dụng (đ/người)<input class="inp num" id="ps-tien" data-ps="tien" inputmode="numeric" value="${f.tien?vn(f.tien):''}" placeholder="Ví dụ: 50.000"></label></div>
<div class="psg"><label>Đội<select class="sel" data-ps="team"><option value="">Tất cả đội</option>${TEAMS.map(t=>`<option value="${t.id}" ${f.team===t.id?'selected':''}>${t.name}</option>`).join('')}</select></label>
<label>Khu vực<select class="sel" data-ps="kv" ${coKv?'':'disabled'}><option value="">Tất cả khu vực</option>${kvs.map(k=>`<option ${f.kv===k?'selected':''}>${k}</option>`).join('')}</select></label>
<div class="pstim"><label>Công nhân<input class="inp" id="ps-q" data-ps="q" value="${esc(f.q)}" autocomplete="off" placeholder="Tìm theo tên hoặc CCCD…"></label>${key?`<div class="pskq">${thay.map(p=>`<button type="button" data-ps="chon" data-v="${p.id}"><b>${esc(p.name)}</b><small>CCCD ${p.cccd} · ${tenDoi(p.team)}${p.kv?' · '+p.kv:''}</small></button>`).join('')||'<div class="sub">Không tìm thấy công nhân.</div>'}</div>`:''}</div></div>
${f.month===T11M&&(f.sheets.includes('bx')||f.sheets.includes('gt'))?'<div class="sub">Tháng 11 chưa có danh sách Bốc xếp, Gián tiếp.</div>':''}
${psKhoa(f.month)?'<div class="sub"><b>Tháng này đã Hoàn tất. Mở khóa tháng rồi mới nhập được.</b></div>':''}
${f.kv&&(f.sheets.includes('bx')||f.sheets.includes('gt'))?'<div class="sub">Đang lọc theo khu vực nên không gồm Bốc xếp, Gián tiếp.</div>':''}
${f.chon.length?`<div class="row"><b>Đang chọn riêng:</b>${f.chon.map(id=>`<button type="button" class="btn sm" data-ps="bochon" data-v="${id}">${esc((pool.find(p=>p.id===id)||{name:id}).name)} ×</button>`).join('')}<button type="button" class="btn sm" data-ps="hetchon">Bỏ chọn, lấy tất cả</button></div>`:''}
<div class="row"><span><b>${ds.length}</b> công nhân được áp dụng · tổng <b>${vn(ds.length*f.tien)} đ</b></span>${daXoa?`<button type="button" class="btn sm" data-ps="khoiphuc">Khôi phục ${daXoa} người đã xóa</button>`:''}</div>
<div class="tw" style="max-height:380px;overflow:auto"><table><thead><tr><th>STT</th><th>Họ và tên</th><th>Đội</th><th>Khu vực</th><th class="r">Số tiền (đ)</th><th>Thao tác</th></tr></thead><tbody>${ds.map((p,i)=>`<tr><td>${i+1}</td><td><b>${esc(p.name)}</b></td><td>${tenDoi(p.team)}</td><td>${p.kv||'—'}</td><td class="r">${vn(f.tien)}</td><td><button type="button" class="btn sm" data-ps="xoa" data-v="${p.id}">Xóa</button></td></tr>`).join('')||'<tr><td colspan="6" class="ph">Danh sách đang trống.</td></tr>'}</tbody></table></div>
<div class="row" style="justify-content:flex-end">${f.msg?`<span role="status"><b>${esc(f.msg)}</b></span>`:''}<button type="button" class="btn pri" data-ps="apdung">Áp dụng ${esc(psTen(f.item))} cho ${ds.length} người</button></div></section>
<section class="card psc"><h2>Khoản phát sinh đã thêm</h2><div class="tw"><table style="min-width:900px"><thead><tr><th>Tháng</th><th>Hạng mục</th><th>Bảng lương</th><th>Phạm vi</th><th class="r">Số người</th><th class="r">Mỗi người</th><th class="r">Tổng (đ)</th><th>Trạng thái</th><th>Thao tác</th></tr></thead><tbody>${d.recs.map(r=>`<tr><td>${mLabel(r.month)}</td><td><b>${esc(psTen(r.item))}</b></td><td>${r.sheets.map(k=>PS_BANG.find(x=>x[0]===k)[1]).join(', ')}</td><td>${esc(r.scope)}</td><td class="r">${r.ds.length}</td><td class="r">${vn(r.tien)}</td><td class="r"><b>${vn(r.tien*r.ds.length)}</b></td><td><span class="pill ${r.done?'g':'y'}">${r.done?'Đã lưu':'Chưa lưu'}</span></td><td style="white-space:nowrap">${f.hoiXoa===r.id?`Gỡ số đã trừ? <button type="button" class="btn sm" data-ps="goco" data-v="${r.id}">Xóa</button> <button type="button" class="btn sm" data-ps="gokhong">Hủy</button>`:`${r.done?`<button type="button" class="btn sm" data-ps="xem" data-v="${r.id}">Xem</button> `:''}${psKhoa(r.month)?'':`<button type="button" class="btn sm" data-ps="${r.done?'gohoi':'go'}" data-v="${r.id}">Xóa</button>`}`}</td></tr>`).join('')||'<tr><td colspan="9" class="ph">Chưa có khoản nào.</td></tr>'}</tbody></table></div>
${f.hoi?`<div class="banner warn" role="alertdialog"><b>${f.hoi} ô khấu trừ đã có số. Lưu sẽ ghi đè bằng số mới.</b><button type="button" class="btn pri" data-ps="ghide">Ghi đè và lưu</button><button type="button" class="btn" data-ps="huy">Hủy</button></div>`:''}
<div class="row" style="justify-content:flex-end"><span><b>${chua.length?'● '+chua.length+' khoản chưa lưu':'✓ Đã lưu'}</b></span><button type="button" class="btn pri" data-ps="luu" ${chua.length?'':'disabled'}>Lưu</button></div></section>`;
}
/* Mở đúng bảng lương của một khoản */
function psXem(r){
  const p=r.ds[0];S.month=r.month;S.q='';S.team=p.team;S.flash=p.id;
  const [man,tab,nhom]={kx:['ct','kx','kthac'],kt:['kt','','ktcb'],bx:['bx','lg','bx'],gt:['gt','lg','gt']}[p.bang];
  S.screen=man;if(tab)S.tab[man]=tab;(S.open||(S.open={}))[nhom]=true;
}
function psLuu(){
  const chua=PSD().recs.filter(r=>!r.done&&!psKhoa(r.month)).reverse();
  chua.forEach(r=>{r.ds.forEach(p=>{const o=psO(p.bang,p.id,r.month);if(!o)return;p.cu=+o[psTruong(p.bang,r.item)]||0;psGhi(p.bang,p.id,r.item,r.tien,r.month)});r.done=true;audit('Phát sinh '+psTen(r.item)+' '+vn(r.tien)+' đ cho '+r.ds.length+' người, tháng '+mLabel(r.month))});
  psForm().hoi=0;if(chua.length){psXem(chua[0]);toast('Đã ghi vào các khoản khấu trừ của bảng lương.')}
}
function psAct(act,v){
  const d=PSD(),f=psForm(),rec=d.recs.find(r=>r.id===+v),doiPhamVi=()=>{f.chon=[];f.xoa={};f.q=''};f.msg='';
  if(act==='item')f.item=v;
  else if(act==='them'){const ten=f.moi.trim();if(!ten)f.msg='Nhập tên hạng mục mới trước.';else{let x=d.items.find(i=>i[1].toLowerCase()===ten.toLowerCase());if(!x){x=['ps'+(++d.seq),ten];d.items.push(x);audit('Thêm hạng mục khấu trừ '+ten)}f.item=x[0];f.moi=''}}
  else if(act==='bang'){if(f.sheets.includes(v)&&f.sheets.length===1)f.msg='Cần chọn ít nhất 1 bảng lương.';else{f.sheets=f.sheets.includes(v)?f.sheets.filter(x=>x!==v):PS_BANG.map(x=>x[0]).filter(x=>x===v||f.sheets.includes(x));doiPhamVi()}}
  else if(act==='chon'){f.chon.push(v);delete f.xoa[v];f.q=''}
  else if(act==='bochon')f.chon=f.chon.filter(x=>x!==v);
  else if(act==='hetchon')f.chon=[];
  else if(act==='xoa')f.xoa[v]=1;
  else if(act==='khoiphuc')f.xoa={};
  else if(act==='apdung'){
    const {ds,daXoa}=psDs();
    if(psKhoa(f.month))f.msg='Tháng này đã Hoàn tất, mở khóa trước đã.';else if(!(f.tien>0))f.msg='Nhập số tiền áp dụng.';else if(!ds.length)f.msg='Danh sách đang trống.';
    else{const scope=f.chon.length?'Chọn riêng '+ds.length+' công nhân':(f.team?team(f.team).name:'Tất cả đội')+(f.kv?' · '+f.kv:'')+(daXoa?' (trừ '+daXoa+' người)':'');
      d.recs.unshift({id:++d.seq,month:f.month,item:f.item,sheets:[...f.sheets],scope,tien:f.tien,done:false,ds:ds.map(p=>({id:p.id,bang:p.bang,team:p.team}))});f.msg='Đã thêm. Bấm Lưu để đưa sang bảng lương.'}
  }
  else if(act==='luu'){
    const co=new Set();let trung=0;
    d.recs.filter(r=>!r.done).forEach(r=>r.ds.forEach(p=>{const o=psO(p.bang,p.id,r.month),k=r.month+'|'+p.bang+'|'+p.id+'|'+r.item;if(o&&(+o[psTruong(p.bang,r.item)]||co.has(k)))trung++;co.add(k)}));
    if(trung)f.hoi=trung;else psLuu();
  }
  else if(act==='ghide')psLuu();
  else if(act==='huy')f.hoi=0;
  else if(act==='xem'&&rec)psXem(rec);
  else if(act==='go')d.recs=d.recs.filter(r=>r!==rec);
  else if(act==='gohoi')f.hoiXoa=+v;
  else if(act==='gokhong')f.hoiXoa=0;
  else if(act==='goco'&&rec&&!psKhoa(rec.month)){
    /* Trả về số trước đó; ô đã sửa tay sau khi lưu thì giữ nguyên */
    rec.ds.forEach(p=>{const o=psO(p.bang,p.id,rec.month);if(o&&+o[psTruong(p.bang,rec.item)]===rec.tien)psGhi(p.bang,p.id,rec.item,p.cu||0,rec.month)});
    d.recs=d.recs.filter(r=>r!==rec);f.hoiXoa=0;audit('Xóa khoản phát sinh '+psTen(rec.item)+' tháng '+mLabel(rec.month));
  }
}
document.addEventListener('click',e=>{const a=e.target.closest('button[data-ps]');if(!a||a.disabled)return;psAct(a.dataset.ps,a.dataset.v);render()});
document.addEventListener('input',e=>{if(e.target.dataset.ps==='q'){psForm().q=e.target.value;render()}else if(e.target.dataset.ps==='moi')psForm().moi=e.target.value});
document.addEventListener('change',e=>{
  const t=e.target,k=t.dataset.ps;if(!k||k==='q'||k==='moi')return;const f=psForm();f.msg='';
  if(k==='tien')f.tien=+String(t.value).replace(/\D/g,'')||0;else if(k==='month')S.month=t.value;else{f[k]=t.value;if(k==='team'||k==='kv'){f.chon=[];f.xoa={}}if(k==='team')f.kv=''}
  setTimeout(render,0);
});
document.head.insertAdjacentHTML('beforeend',`<style>
.psc{display:flex;flex-direction:column;gap:12px;margin-bottom:16px}
.psc .row{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.psg{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:12px;font-weight:700;font-size:13px}
.psg label,.psg>div{display:flex;flex-direction:column;gap:6px}
.pstim{position:relative}
.pskq{position:absolute;top:100%;left:0;right:0;z-index:5;max-height:260px;overflow:auto;background:#fff;border:1px solid #c9d5ce;border-radius:10px;box-shadow:0 10px 28px rgba(0,0,0,.14)}
.pskq button{display:block;width:100%;text-align:left;border:0;border-bottom:1px solid #eef2ef;background:#fff;padding:8px 12px;cursor:pointer;font:inherit}
.pskq small{display:block;font-weight:400;color:#55655d}
</style>`);
