/* ---------- Ngày lễ theo tháng: chọn ngày, mỗi ngày một hệ số (như Bộ lọc C9 + Lương trực tiếp I4:P4 của Sheet) ---------- */
const dsLe=m=>((S.le||(S.le={}))[m||S.month]||(S.le[m||S.month]=[]));
const hsNgayLe=x=>x.hs>0?x.hs:2;
const ngayLeTxt=(x,m)=>String(x.d).padStart(2,'0')+'/'+(m||S.month).slice(5);
const tenLe=()=>dsLe().map(x=>ngayLeTxt(x)+' × '+vn(hsNgayLe(x),x.hs%1?1:0)).join(', ')||'chưa chọn ngày';
/* Sản lượng lễ: mockup không có số theo ngày nên lấy phần minh họa của sản lượng tháng. Bản thật lấy sản lượng đúng ngày đó. */
const phanNgay=(w,d)=>{const n=+String(w.id).replace(/\D/g,'')||0;return (n*7+d)%9===0?0:(0.8+((n+d)%5)*0.1)/24};
function tachLe(w,key,qk,hx){
  const PL=priceLe(key),qkT={...qk};let le=0,tle=0;
  dsLe().forEach(x=>{['n1','n2','dt','dn'].forEach(k=>{const kg=r3(qk[k]*phanNgay(w,x.d));qkT[k]=r3(qkT[k]-kg);le+=kg;tle+=Math.round(Math.round(kg*PL[k])*hsNgayLe(x)*hx)})});
  return {qkT,quyT:qkT.n1+qkT.n2+qkT.dt+qkT.dn,le,tle};
}
function leCard(){
  const l=dsLe(),sua=canAdmin()&&!isLocked(),[y,m]=S.month.split('-').map(Number),cuoi=new Date(y,m,0).getDate();
  const thu=d=>['CN','T2','T3','T4','T5','T6','T7'][new Date(y,m-1,d).getDay()];
  const chon=(x,i)=>`<select class="sel" data-bind="leng" data-i="${i}" aria-label="Ngày lễ ${i+1}">${Array.from({length:cuoi},(_,n)=>n+1).filter(d=>d===x.d||!l.some(o=>o.d===d)).map(d=>`<option value="${d}" ${d===x.d?'selected':''}>${thu(d)}, ${ngayLeTxt({d})}/${y}</option>`).join('')}</select>`;
  const dong=(x,i)=>sua?`<div class="ledong">${chon(x,i)}<label class="sub">Hệ số <input class="inp num" style="width:64px;height:30px" data-bind="lehs" data-i="${i}" value="${vn(hsNgayLe(x),x.hs%1?1:0)}" inputmode="decimal" aria-label="Hệ số ngày ${ngayLeTxt(x)}"></label><button type="button" class="btn sm" data-act="delle" data-v="${i}" aria-label="Xóa ngày ${ngayLeTxt(x)}">Xóa</button></div>`
    :`<div class="ledong"><b>${thu(x.d)}, ${ngayLeTxt(x)}/${y}</b><span>hệ số ${vn(hsNgayLe(x),x.hs%1?1:0)}</span></div>`;
  return `<section class="card"><h2>Ngày lễ tháng ${mLabel(S.month)}</h2><div class="sub">Tiền ngày lễ = sản lượng ngày đó × giá lễ × hệ số của ngày × hệ số XL. Sản lượng ngày lễ được tách khỏi ngày thường.${canAdmin()?'':' Ngày lễ do Quản trị hoặc Kế toán chọn.'}</div>
<div class="leds">${l.map(dong).join('')||'<div class="sub">Tháng này chưa chọn ngày lễ nào.</div>'}</div>${sua?'<div><button type="button" class="btn sm" data-act="addle">+ Thêm ngày lễ</button></div>':''}</section>`;
}
document.addEventListener('change',e=>{
  const t=e.target,b=t.dataset&&t.dataset.bind;if(b!=='leng'&&b!=='lehs')return;
  const l=dsLe(),x=l[+t.dataset.i];if(!x||isLocked())return;
  if(b==='leng'){x.d=+t.value;l.sort((a,c)=>a.d-c.d);audit('Chọn ngày lễ '+ngayLeTxt(x))}
  else{const v=pn(t.value);if(v>=1&&v<=10)x.hs=v;else toast('Hệ số ngày lễ từ 1 đến 10.');audit('Hệ số ngày lễ '+ngayLeTxt(x)+': '+vn(hsNgayLe(x),1))}
  setTimeout(render,0);
});
document.addEventListener('click',e=>{
  const a=e.target.closest('[data-act]');if(!a||isLocked())return;
  const l=dsLe();
  if(a.dataset.act==='addle'){
    const [y,m]=S.month.split('-').map(Number),cuoi=new Date(y,m,0).getDate();
    let d=1;while(d<=cuoi&&l.some(x=>x.d===d))d++;
    if(d<=cuoi){l.push({d,hs:2});l.sort((p,q)=>p.d-q.d);audit('Thêm ngày lễ '+ngayLeTxt({d}))}
  }else if(a.dataset.act==='delle'){const [x]=l.splice(+a.dataset.v,1);if(x)audit('Xóa ngày lễ '+ngayLeTxt(x))}
});
