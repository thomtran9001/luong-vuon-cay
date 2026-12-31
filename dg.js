/* ---------- Đơn giá mủ ở giao diện đội trưởng ---------- */
const DG_THANG=Array.from({length:16},(_,i)=>{const t=8+i;return (2026+Math.floor(t/12))+'-'+String(t%12+1).padStart(2,'0')});
/* Mức giá đang hiệu lực: dòng mới nhất không sau tháng xem */
const mucGia=(key,mo)=>{mo=mo||S.month;return Object.keys(S.prices).filter(m=>m<=mo&&S.prices[m][key]!==undefined).sort().pop()};
const dgKhoa=()=>[...new Set(TEAMS.flatMap(t=>t.kvs.map(kv=>t.id+'|'+kv)).filter(k=>S.W.some(w=>visible(w)&&w.team+'|'+w.kv===k)))];
function dgDong(keys){
  return keys.flatMap(k=>Object.keys(S.prices).sort().filter(m=>S.prices[m][k]!==undefined).map(m=>({id:k+'@'+m,key:k,m,n1:S.prices[m][k],le:S.pricesLe[m+'|'+k]||0})));
}
const dgNhap=()=>S.dg&&S.dg.u===S.role?S.dg:null;
function dgBatDau(){if(!dgNhap()){const keys=dgKhoa();S.dg={u:S.role,keys,rows:dgDong(keys),n:0}}return S.dg}
const dgTrung=(rows,r)=>rows.some(x=>x!==r&&x.key===r.key&&x.m===r.m);
const dgLoi=rows=>rows.some(r=>!(r.n1>0)||dgTrung(rows,r));
function dgSo(r){const t=r.m===T11M&&T11.P[r.key],P=t||pset(r.n1,r.m),L=t?t.le:pset(r.le>0?r.le:r.n1,r.m);return [P.n2,P.dt,P.dn,L.n2,L.dt,L.dn].map(x=>vn(x))}
function dgTrangThai(){
  const d=dgNhap();
  return S.dgSt==='saving'?'Đang lưu…':d?(dgLoi(d.rows)?'● Kiểm tra lại: trùng tháng hoặc thiếu giá loại 1':`● ${d.n} thay đổi chưa lưu`):'✓ Đã đồng bộ';
}
function dgDoiTruong(){
  const d=dgNhap(),keys=d?d.keys:dgKhoa(),rows=d?d.rows:dgDong(keys),nhieuDoi=new Set(keys.map(k=>k.split('|')[0])).size>1;
  const dong=r=>{const s=dgSo(r),goc=S.prices[r.m]&&S.prices[r.m][r.key],sua=d&&(goc!==r.n1||(S.pricesLe[r.m+'|'+r.key]||0)!==r.le);
    const khoa=priceLocked(r.m),tat=khoa?'disabled':'';
    return `<tr class="${dgTrung(rows,r)?'trung':sua?'sua':''}" data-r="${r.id}"><td><select class="dgo" data-bind="dgm" data-id="${r.id}" ${tat} aria-label="Áp dụng từ tháng">${DG_THANG.map(m=>`<option value="${m}" ${m===r.m?'selected':''} ${priceLocked(m)&&m!==r.m?'disabled':''}>${mLabel(m)}</option>`).join('')}</select>${khoa?'<div class="dgkhoa">Đã hoàn tất</div>':''}</td>
<td><input class="dgo num" data-bind="dgn" data-id="${r.id}" ${tat} value="${r.n1?vn(r.n1):''}" inputmode="numeric" aria-label="Giá mủ nước loại 1 ngày thường"></td><td class="c">${s[0]}</td><td class="c">${s[1]}</td><td class="c">${s[2]}</td>
<td class="vach"><input class="dgo num le" data-bind="dgl" data-id="${r.id}" ${tat} value="${r.le?vn(r.le):''}" placeholder="${vn(r.n1)}" inputmode="numeric" aria-label="Giá mủ nước loại 1 ngày lễ"></td><td class="c l">${s[3]}</td><td class="c l">${s[4]}</td><td class="c l">${s[5]}</td>
<td class="x">${khoa?'':`<button type="button" class="dgxoa" data-act="dgxoa" data-v="${r.id}">Xóa</button>`}</td></tr>`};
  const body=keys.map(k=>{const [t,kv]=k.split('|'),a=rows.filter(r=>r.key===k);
    return `<tr class="kvr"><td colspan="10"><b>${nhieuDoi?team(t).name+' · ':''}Khu vực ${kv.replace('KV','')}</b><span>${a.length} mức giá</span><button type="button" data-act="dgthem" data-v="${k}">+ Thêm mức giá</button></td></tr>`+a.map(dong).join('')}).join('');
  const tat=S.dgSt==='saving';
  return `<div class="dgtin"><ul>
<li>Mỗi dòng là một mức giá của khu vực, có hiệu lực <b>từ tháng áp dụng</b> và giữ nguyên cho các tháng sau cho tới khi có dòng mới hơn.</li>
<li>Mỗi nhóm <b>Ngày thường</b> và <b>Ngày lễ</b> chỉ cần nhập <b>giá mủ nước loại 1</b>; loại 2, đông tạp, dây/ngoại lệ tự tính theo tỷ lệ của đơn vị.</li>
<li><b>Giá ngày lễ</b> là đơn giá gốc cho mọi ngày lễ trong tháng; tiền ngày lễ = sản lượng × giá lễ × hệ số ngày lễ (nhập ở tab Lương khai thác). Để trống thì dùng giá ngày thường.</li>
<li>Tháng đã bấm <b>Hoàn tất</b> thì không sửa được đơn giá của tháng đó.</li>
<li>Bấm <b>Lưu</b> thì 3 tab Hạch toán, Chấm công, Lương khai thác tự cập nhật.</li></ul></div>
<section class="card dgbar"><span class="st">${dgTrangThai()}</span><button type="button" class="btn" data-act="dghuy" ${d&&!tat?'':'disabled'}>Hủy</button><button type="button" class="btn pri" data-act="dgluu" ${d&&!tat&&!dgLoi(rows)?'':'disabled'}>Lưu</button></section>
<div class="dgbang"><table><thead><tr><th rowspan="2" class="t">Áp dụng từ tháng</th><th colspan="4">NGÀY THƯỜNG</th><th colspan="4" class="le vach">NGÀY LỄ</th><th rowspan="2"></th></tr>
<tr><th>Mủ nước loại 1</th><th>Loại 2</th><th>Đông, tạp</th><th>Dây, ngoại lệ</th><th class="le vach">Mủ nước loại 1</th><th class="le">Loại 2</th><th class="le">Đông, tạp</th><th class="le">Dây, ngoại lệ</th></tr></thead><tbody>${body||'<tr><td colspan="10" class="ph">Chưa được gán khu vực.</td></tr>'}</tbody></table></div>
<div class="dgchu"><span><i style="background:#EEF9F0;border:1px solid #A8D5B2"></i>Ô cần nhập tay</span><span><i style="background:#fdefd2"></i>Dòng đã sửa, chưa lưu</span><span><i style="background:#fbdcdc"></i>Trùng tháng</span></div>`;
}
/* Sửa ô thì chỉ cập nhật tại chỗ, để bấm Lưu ngay sau khi gõ không bị mất */
function dgCapNhat(){
  const d=dgNhap();if(!d)return;
  document.querySelectorAll('.dgbang tr[data-r]').forEach(tr=>{const r=d.rows.find(x=>x.id===tr.dataset.r);if(!r)return;
    tr.querySelectorAll('td.c').forEach((td,i)=>td.textContent=dgSo(r)[i]);tr.querySelector('[data-bind="dgl"]').placeholder=vn(r.n1);
    tr.className=dgTrung(d.rows,r)?'trung':(S.prices[r.m]?.[r.key]!==r.n1||(S.pricesLe[r.m+'|'+r.key]||0)!==r.le)?'sua':''});
  const bar=document.querySelector('.dgbar');if(!bar)return;
  bar.querySelector('.st').textContent=dgTrangThai();
  bar.querySelector('[data-act="dghuy"]').disabled=false;bar.querySelector('[data-act="dgluu"]').disabled=dgLoi(d.rows);
}
function dgGhi(e){
  const t=e.target,b=t.dataset&&t.dataset.bind;if(!['dgm','dgn','dgl'].includes(b))return;
  const d=dgBatDau(),r=d.rows.find(x=>x.id===t.dataset.id);if(!r)return;
  const k=b==='dgm'?'m':b==='dgn'?'n1':'le',v=b==='dgm'?t.value:Number(t.value.replace(/\D/g,''))||0;
  if(r[k]!==v){r[k]=v;d.n++}
  if(e.type==='change'&&b!=='dgm')t.value=v?vn(v):'';
  dgCapNhat();
}
document.addEventListener('input',dgGhi);document.addEventListener('change',dgGhi);
function dgLuu(){
  const d=dgNhap();S.dgSt='';if(!d||dgLoi(d.rows))return;
  Object.keys(S.prices).forEach(m=>{d.keys.forEach(k=>{delete S.prices[m][k];delete S.pricesLe[m+'|'+k]});});
  d.rows.forEach(r=>{(S.prices[r.m]=S.prices[r.m]||{})[r.key]=r.n1;if(r.le)S.pricesLe[r.m+'|'+r.key]=r.le});
  Object.keys(S.prices).forEach(m=>{if(!Object.keys(S.prices[m]).length)delete S.prices[m]});
  S.dg=null;audit('Lưu đơn giá mủ, '+d.n+' thay đổi');
}
/* Chạy trước trình xử lý chính; trình xử lý chính vẽ lại màn hình */
document.addEventListener('click',e=>{
  const a=e.target.closest('[data-act]');if(!a)return;const act=a.dataset.act,v=a.dataset.v;
  if(act==='dgthem'){const d=dgBatDau(),a0=d.rows.filter(r=>r.key===v),cuoi=a0.slice().sort((x,y)=>x.m<y.m?-1:1).pop(),m=DG_THANG.find(x=>x>(cuoi?cuoi.m:'')&&!priceLocked(x)&&(cuoi||x>=S.month))||cuoi.m;
    d.rows.push({id:v+'@moi'+Date.now(),key:v,m,n1:cuoi?cuoi.n1:0,le:cuoi?cuoi.le:0});d.n++}
  if(act==='dgxoa'){const d=dgBatDau();d.rows=d.rows.filter(r=>r.id!==v);d.n++}
  if(act==='dghuy')S.dg=null;
  if(act==='dgluu'){S.dgSt='saving';setTimeout(()=>{dgLuu();render()},1300)}
});
document.head.insertAdjacentHTML('beforeend',`<style>
.dgtin{background:#e3f1e3;border:1px solid #a9cfa9;border-radius:14px;padding:10px 16px;font-size:13.5px;line-height:1.7;margin-bottom:14px}
.dgtin ul{margin:0;padding-left:20px}.dgtin b{color:#14532d}
.dgbar{display:flex;justify-content:flex-end;align-items:center;gap:10px;margin-bottom:14px}.dgbar .st{margin-right:auto;font-weight:600;font-size:13px}
.dgbar button:disabled{opacity:.45;cursor:default}
.dgbang{flex:none;overflow-x:auto;border:1px solid #9cc49c;border-radius:14px;background:#fff}
.dgbang table{width:100%;min-width:940px;border-collapse:collapse;color:#1f2a24}
.dgbang th{background:#d0e6d0;color:#12391f;padding:8px 10px;font-size:13px;text-align:right;text-transform:none}
.dgbang thead tr:first-child th{text-align:center;background:#b9dab9}.dgbang thead th.t{text-align:left;background:#d0e6d0}
.dgbang th.le{background:#d8e4ea!important;color:#1b3a4d}.dgbang .vach{border-left:2px solid #8fbf8f}
.dgbang td{padding:5px 8px;border-bottom:1px solid #e1ece1;text-align:right;white-space:nowrap}.dgbang td:first-child{text-align:left}
.dgbang td.c{background:#f1f4f1;color:#5c6660}.dgbang td.c.l{background:#f0f6f9}
.dgbang tr.kvr td{background:#2f7d32;color:#fff;text-align:left;padding:9px 16px}.kvr span{margin:0 12px;font-size:13px;opacity:.85}
.kvr button{background:transparent;color:#fff;border:1px solid #fff;border-radius:999px;padding:3px 12px;font-weight:700;cursor:pointer}
.dgo{width:100%;max-width:190px;box-sizing:border-box;padding:6px 10px;border:1px solid #5b9bd5;border-radius:8px;background:#dcebfb;color:#0b2540;font:inherit;font-weight:700}
.dgo.num{text-align:right}.dgo:disabled{background:#eceeed;border-color:#c9cfcc;color:#5c6660;cursor:not-allowed}.dgkhoa{font-size:11.5px;color:#5c6660;margin-top:2px}.dgo.le{background:#dde9f0;border-color:#7a9ab0}
.dgbang tr.sua td{background:#fdefd2}.dgbang tr.trung td{background:#fbdcdc}
.dgxoa{background:#fff;color:#b42318;border:1px solid #d9534f;border-radius:8px;padding:4px 12px;font-weight:700;cursor:pointer}
.dgchu{display:flex;gap:18px;flex-wrap:wrap;margin-top:10px;font-size:12.5px;color:#5c6660}.dgchu i{display:inline-block;width:12px;height:12px;border-radius:3px;margin-right:6px}
</style>`);
