/* ---------- Lưu và đồng bộ cho các tab có ô nhập tay ---------- */
const O_NHAP=['x','inp','tay','xl','bhon','price','pricele','ratio','tqha','tqgia','bomw','tqw','he','pc','hsle','pfgt','uk','leng','lehs'];
const luuKey=()=>S.screen+'/'+(S.tab[S.screen]||'')+'/'+S.month;
const luuTimer={};
function daSua(){const l=S.luu||(S.luu={}),k=luuKey(),o=l[k]||(l[k]={n:0});o.n=(o.st==='dirty'?o.n:0)+1;o.st='dirty';clearTimeout(luuTimer[k]);delete luuTimer[k]}
/* Chạy trước trình xử lý chính vì file này nạp trước */
document.addEventListener('change',e=>{const b=e.target.dataset.bind;if(b&&b!=='pfgt'&&O_NHAP.includes(b)){daSua();setTimeout(saveBar,0)}});
document.addEventListener('click',e=>{
  const a=e.target.closest('[data-act]');if(!a)return;const act=a.dataset.act;
  if(['pickcn','addle','delle','addprice','addpriceall','delprice','copyprice'].includes(act)||(act==='addparam'&&S.pf.gt!=='')){daSua();setTimeout(saveBar,0)}
  if(act==='save'){
    const k=luuKey(),o=(S.luu||{})[k];if(!o||o.st!=='dirty')return;
    o.st='saving';saveBar();
    luuTimer[k]=setTimeout(()=>{delete luuTimer[k];o.st='synced';o.at=now().slice(0,5);audit('Lưu '+o.n+' thay đổi, đã đồng bộ');saveBar()},1300);
  }
});
function saveBar(){
  let bar=document.getElementById('savebar');
  if(!bar){
    bar=document.createElement('div');bar.id='savebar';bar.setAttribute('role','status');
    bar.innerHTML='<span class="st"></span><button type="button" class="btn pri" data-act="save">Lưu</button><button type="button" class="btn vio" data-act="finish">Hoàn tất tháng</button>';
    document.body.appendChild(bar);
  }
  const main=document.querySelector('main');
  const co=!!main&&!!main.querySelector(O_NHAP.map(b=>`[data-bind="${b}"]:not([disabled])`).join(','));
  bar.hidden=!co||!!S.modal;if(main)main.classList.toggle('has-save',co);
  if(!co)return;
  const o=(S.luu||{})[luuKey()]||{};if(o.st==='saving'&&!luuTimer[luuKey()])o.st='dirty';
  const st=bar.querySelector('.st'),[save,fin]=bar.querySelectorAll('button');
  st.className='st '+(o.st||'synced');
  st.textContent=o.st==='dirty'?`● ${o.n} thay đổi chưa lưu`:o.st==='saving'?'Đang lưu…':'✓ Đã đồng bộ'+(o.at?' '+o.at:'');
  save.disabled=o.st==='saving';save.textContent=o.st==='saving'?'Đang lưu…':'Lưu';
  const chua=Object.entries(S.luu||{}).some(([k,x])=>k.endsWith('/'+S.month)&&x.st!=='synced');
  fin.hidden=S.month!=='2026-12'||S.screen==='nd';
  fin.disabled=chua||!canAdmin();
  fin.title=!canAdmin()?'Chỉ Quản trị và Kế toán hoàn tất tháng':chua?'Còn thay đổi chưa lưu, bấm Lưu trước':'';
}
document.head.insertAdjacentHTML('beforeend',`<style>
#savebar{position:fixed;right:24px;bottom:20px;z-index:4;display:flex;align-items:center;gap:10px;flex-wrap:wrap;justify-content:flex-end;max-width:calc(100vw - 32px);background:#fff;color:#1f2a24;border:1px solid #d5ddd8;border-radius:12px;padding:10px 12px;box-shadow:0 6px 24px rgba(0,0,0,.14)}
#savebar[hidden],#savebar [hidden]{display:none}
#savebar .st{font-weight:600;font-size:13px;color:#1b6b47}
#savebar .st.dirty{color:#a15c00}
#savebar .st.saving{color:#1d4f91}
#savebar button:disabled{opacity:.5;cursor:default}
main.has-save{padding-bottom:96px}
main.has-save .top .chip.ok{display:none}
</style>`);
