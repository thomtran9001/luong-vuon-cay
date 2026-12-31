/* ---------- Tháng 11/2026: số đã chốt, đọc từ file [BẢNG LƯƠNG] T11/2026. Chỉ xem, không tính lại. ---------- */
const T11M='2026-11';
let DEMO_TEAMS=null;
const laT11=()=>S.month===T11M;
function setTeams(){
  if(!DEMO_TEAMS)DEMO_TEAMS=TEAMS.slice();
  TEAMS.splice(0,TEAMS.length,...(laT11()?T11.teams:DEMO_TEAMS));
  if(S.team!=='all'&&!(laThNgay()?tnData().teams:TEAMS).some(t=>t.id===S.team))S.team='all';
}
const L4=a=>({n1:a[0],n2:a[1],dt:a[2],dn:a[3]});
function t11Snap(){
  const kt={};T11.KT.forEach(e=>{const k=e.team+'|'+e.cccd;kt[k]=(kt[k]||0)+e.ng.xc[1]+e.ng.dt[1]+e.ng.nd[1]});
  const rows=T11.W.map((x,i)=>{
    const key=x.team+'|'+x.kv,tuoi=x.tuoi||[0,0,0,0],qk=x.qk||[0,0,0,0],k=x.team+'|'+x.cccd,ktt=kt[k]||0;delete kt[k];
    const w={id:'t'+i,name:x.name,cccd:x.cccd,team:x.team,kv:x.kv,xl:x.xl||'—',he:x.q||null,pc:x.pckv,tn:x.r,no:0,bhOn:true,hand:false,
      cong:x.cong,ckl:x.ckl,bom:x.bomkg>0,tq:x.ha>0,tt:x.tt,ma:x.ma,bhn:x.bhn,ul:x.ul,uh:x.uh,npt:x.npt,tay:0,n1:tuoi[0],n2:tuoi[1],dt:tuoi[2],dn:tuoi[3]};
    const r={w,key,P:T11.P[key],pa1:x.pa1||0,hx:x.hx,n1:tuoi[0],n2:tuoi[1],dt:tuoi[2],dn:tuoi[3],tay:0,tuoi:tuoi[0]+tuoi[1]+tuoi[2]+tuoi[3],
      quy:qk[0]+qk[1]+qk[2]+qk[3],qk:L4(qk),qkT:L4(x.qkT||[0,0,0,0]),tien:L4(x.tien||[0,0,0,0]),nuoc:tuoi[0]+tuoi[1],ngayCao:x.ngayCao||0,days:x.days||'',
      a1q:x.a1q||0,a1tt:x.a1tt||0,a1dp:x.a1dp||0,a1net:x.a1net||0,kc:0,ktt,ktdp:0,ktnet:0};
    'q r le tle quyT lsp ha ttq ckl tkl bomkg tbom ad cong af ag dp bhxh tt ak ma bhn ul thue uh gtbt pckvT npt gtnpt tntt tkt net pckv'.split(' ').forEach(f=>r[f]=x[f]);
    return r;
  });
  const prices={},pricesLe={},tqha={},tqgia={};
  Object.entries(T11.P).forEach(([k,p])=>{prices[k]=p.n1;pricesLe[T11M+'|'+k]=p.le.n1});
  rows.forEach(r=>{if(r.ha)tqha[r.key]=(tqha[r.key]||0)+r.ha;if(r.ha&&r.ttq)tqgia[r.key]=Math.round(r.ttq/r.ha)});
  S.prices[T11M]=prices;Object.assign(S.pricesLe,pricesLe);
  return {rows,W:rows.map(r=>r.w),params:S.params,tqha,tqgia,ratio:S.ratio,hsLe:3,bx:{w:[],dm:S.bx.dm,bk:{}},gt:{p:[]},prices:JSON.parse(JSON.stringify(S.prices)),pricesLe:{...S.pricesLe}};
}
/* Chăm sóc KTCB: tháng 11 có người không làm khai thác nên là danh sách riêng */
function ktRows(tatCa){
  const psKt=((S.snap||{})[T11M]||{}).kt||{}; /* khoản Phát sinh của KTCB tháng 11 */
  if(!laT11())return calcAll();
  const id={};T11.W.forEach((x,i)=>id[x.team+'|'+x.cccd]='t'+i);
  return T11.KT.map((e,i)=>{
    const ma=id[e.team+'|'+e.cccd]||'k'+i;
    const o=a=>({kc:a[0],ktt:a[1],ktdp:a[2],ktnet:a[3]}),ng={xc:o(e.ng.xc),dt:o(e.ng.dt),nd:o(e.ng.nd)};
    const all={kc:0,ktt:0,ktdp:0,ktnet:0};Object.values(ng).forEach(n=>Object.keys(all).forEach(k=>all[k]+=n[k]));ng.all=all;
    return {w:{id:ma,name:e.name,cccd:e.cccd,team:e.team,kv:e.kv,...psKt[ma]},q:e.q,ng,...all};
  }).filter(r=>tatCa||visible(r.w));
}
/* Nhãn "số minh họa" không đúng với tháng 11 */
function nhanT11(){
  if(!laT11())return;
  const trong=['bx','gt'].includes(S.screen);
  document.querySelectorAll('.ill').forEach(e=>e.textContent=trong?'CHƯA CÓ SỐ T11':'SỐ CHỐT T11');
}
