/* ---------- Bốc xếp, Gián tiếp (theo file Excel của khách) ---------- */
const BXG=[['kd','Bốc xếp mủ thành phẩm khu vực SXKD','don_gia_cong_vc_kd',[['bc','Bốc mủ công ty có băng tải','tấn'],['pl','Bốc mủ Công ty trong Palets sắt ra','tấn',1],['bb','Bốc mủ Công ty bốc bộ','tấn'],['ur','Bốc phân Urê từ kho lên xe','tấn'],['sm','Bốc Sodium Meta Bisulfite vào kho nhà máy','kg'],['nh','Bốc dung dịch NH3 vào kho nhà máy','kg']]],
['vt','Bốc xếp vật tư vận chuyển kinh doanh','don_gia_cong_vc_kd',[['vur','Phân Urê từ kho lên xe','tấn'],['vln','Phân Lân từ kho lên xe','tấn'],['vln4','Phân Lân từ kho lên xe (mức 4)','tấn'],['vkl','Phân Kaly từ kho lên xe','tấn'],['vpe','Tấm PE che chén hứng mủ','cái'],['vk1','Keo dán máng từ xe xuống lô','kg'],['vk2','Keo dán máng từ xe xuống lô (mức 2.000)','kg'],['vban','Bàn, ghim bấm, đinh dù','—'],['vax','Axit Axetic từ xe xuống kho','kg'],['vfo','Axit Formic từ xe xuống kho','kg'],['vxut','Xút (NaOH) từ xe xuống kho','kg'],['vamo','Dung dịch Amoniac từ xe xuống kho','lít'],['vna','Na2S2O5 từ xe xuống kho','kg']]],
['kc','Bốc xếp phân bón vận chuyển KTCB','don_gia_cong_vc_ktcb',[['kur','Phân Urê từ kho lên xe','tấn'],['kln','Phân Lân từ kho lên xe','tấn'],['kkl','Phân Kaly từ kho lên xe','tấn'],['kvs','Phân vi sinh xuống lô và vào kho nhà máy','tấn'],['kfe','Tấm FE che chén hứng mủ','cái'],['kkeo','Keo dán máng','kg'],['kban','Bàn, ghim bấm, đinh dù','—']]]];
const BK=[['I/ Bốc xếp mủ thành phẩm, vật tư khu vực SXKD','don_gia_cong_vc_kd',[['b1','Bốc mủ Công ty có băng tải'],['b2','Bốc mủ Công ty trong Palets sắt ra',1],['b3','Bốc mủ Công ty bốc bộ'],['b4','Bốc phân Urê từ kho lên xe'],['b5','Bốc phân Lân từ kho lên xe (kho Công ty)'],['b6','Bốc phân Lân từ kho lên xe (kho Đội)'],['b7','Bốc phân Kaly từ kho lên xe']]],
['II/ Bốc phân bón khu vực KTCB','don_gia_cong_vc_ktcb',[['c1','Bốc phân Urê từ kho lên xe'],['c2','Bốc phân Lân từ kho lên xe'],['c3','Bốc phân Kaly từ kho lên xe']]]];
const GTG=[['gt','A','Khu vực sản xuất kinh doanh','Gián tiếp và phục vụ sản xuất'],['nt','A','Khu vực sản xuất kinh doanh','Nhóm trưởng khai thác, CN kỹ thuật và giao nhận mủ'],['bv','A','Khu vực sản xuất kinh doanh','Bảo vệ vườn cây'],['ktnt','B','Khu vực kiến thiết cơ bản','Nhóm trưởng chăm sóc, CN kỹ thuật'],['ktbv','B','Khu vực kiến thiết cơ bản','Bảo vệ vườn cây']];
const CODES=[['','—'],['SP','Lương sản phẩm'],['+','Lương thời gian'],['Ô','Ốm, điều dưỡng'],['Cô','Con ốm'],['TS','Thai sản'],['T','Tai nạn'],['P','Nghỉ phép'],['H','Hội nghị, học tập'],['NL','Nghỉ lễ'],['TL','Nghỉ thành lập công ty'],['NB','Nghỉ bù'],['KL','Nghỉ không lương'],['N','Ngừng việc'],['LĐ','Lao động nghĩa vụ'],['CN','Chủ nhật']];

function seedExtra(){
  const w=(i,name,hs,tn,kl)=>({id:'bx'+i,team:'glai',name,cccd:'0642000000'+(10+i),hs,pc:.15,tn,truy:0,anca:0,thue:0,kl});
  const bxw=[w(1,'Công nhân 0269',1.66,0,{bc:55,pl:210,vur:78.381,vln:66,vln4:35,vkl:60,kur:48.89,kln:64.43025,kkl:20}),
    w(2,'Công nhân 1096',1.88,1,{pl:210,bb:50,vur:78.381,vln:66,vln4:35,vkl:50,kur:40,kln:64.43025,kkl:27.79803}),
    w(3,'Công nhân 0080',1.37,0,{pl:210,vur:78.381,vln:66,vln4:35,vkl:60,kln:64.43025}),
    w(4,'Công nhân 0786',1.32,0,{pl:210,vur:78.381,vln:68.455,vln4:35,vkl:48.36002,kln:64.43025})];
  bxw.forEach(x=>{if(x.kl.pl)x.kl.pl=52.5});
  const dm={bc:8.2,pl:.2,bb:4,ur:6,sm:3000,nh:3000,vur:6,vln:6,vln4:4,vkl:6,vpe:100000,vk1:3000,vk2:2000,vban:0,vax:3000,vfo:3000,vxut:3000,vamo:3000,vna:3000,kur:6,kln:6,kkl:6,kvs:6,kfe:100000,kkeo:3000,kban:0};
  const bk={glai:{b1:{kl:55,dm:8.2,gc:'Có băng tải'},b2:{kl:210,dm:.2,gc:'Palets sắt'},b3:{kl:50,dm:4,gc:'Bốc bộ'},b4:{gc:'VCKD'},b5:{gc:'Kho Công ty (VCKD)'},b6:{gc:'Kho Đội (VCKD)'},b7:{gc:'VCKD'},c1:{kl:88.898,dm:6,gc:'V/c KTCB'},c2:{kl:257.721,dm:6,gc:'V/c KTCB'},c3:{kl:32.798,dm:6,gc:'V/c KTCB'}}};
  const cc=(bv)=>Object.fromEntries(['2026-11','2026-12'].map(m=>{const o={};const last=m==='2026-12'?24:30;for(let d=1;d<=last;d++)o[d]=!bv&&new Date(m+'-'+String(d).padStart(2,'0')+'T12:00:00').getDay()===0?'CN':'+';return[m,o]}));
  let n=0;const p=(g,name,cv,o)=>({id:'gt'+(++n),team:'ko',g,name,cv,cccd:'0642000001'+(10+n),hs:0,hcv:0,htr:0,kv:.15,th:0,khoan:0,pck:0,kpi:0,kpin:92,truyhs:0,truyt:0,truybh:0,thue:0,cc:cc(g==='bv'||g==='ktbv'),tg:{'2026-12':{},'2026-11':{}},...o});
  const gtp=[p('gt','Công nhân 0524','ĐT',{hs:3.71,pck:7,kpi:100}),p('gt','Công nhân 0347','ĐP',{hs:3.26,kpi:80}),p('gt','Công nhân 0362','NV',{hs:2.22,th:.05,kpi:60}),p('gt','Công nhân 0585','NV',{hs:2.3,kpi:60}),p('gt','Công nhân 1055','PV',{hs:1.4,kpi:35}),
    p('nt','Công nhân 1008','CN KT và GNM',{hs:2.08,th:.01,kpi:60}),p('nt','Công nhân 0299','CN KT và GNM',{hs:2.08,kpi:60}),p('nt','Công nhân 0791','CN KT và GNM',{hs:2.08,th:.01,kpi:60}),
    p('bv','Công nhân 0955','Bảo vệ',{hs:1.6,khoan:6500000}),p('bv','Công nhân 0259','Bảo vệ',{kv:0,khoan:6500000}),p('bv','Công nhân 0460','Bảo vệ',{hs:1.96,th:.05,khoan:6000000}),
    p('ktnt','Công nhân 0291','CN kỹ thuật',{hs:1.71,th:.01,kpi:40,kpin:100}),p('ktbv','Công nhân 0600','Bảo vệ',{hs:1.27,khoan:6500000})];
  gtp[0].tg['2026-12']={nn:1};gtp[5].tg['2026-12']={nn:1};
  return {bx:{w:bxw,dm,bk},gt:{p:gtp}};
}

const nz=x=>+x||0;
const seeTeam=t=>{const u=user();return (u.all||u.kvs.some(k=>k.startsWith(t+'|')))&&(S.team==='all'||S.team===t)};
const myTeam=()=>S.team!=='all'?S.team:user().all?'glai':user().kvs[0].split('|')[0];
const inNum=(p,v,label,wd,d)=>`<input class="inp num nhap" id="${p}" data-bind="x" data-p="${p}" style="width:${wd||84}px;height:30px" value="${nz(v)?vn(v,d===undefined?(String(v).split('.')[1]||'').length:d):''}" ${isLocked()?'disabled':''} aria-label="${esc(label)}">`;
const inTxt=(p,v,label,wd)=>`<input class="inp nhap" id="${p}" data-bind="x" data-t="s" data-p="${p}" style="width:${wd||150}px;height:30px" value="${esc(v||'')}" ${isLocked()?'disabled':''} aria-label="${esc(label)}">`;
const td=v=>`<td class="r">${v}</td>`;
/* Tiêu đề nhiều tầng: phần tử là '<th…>' (cột) hoặc ['Tên nhóm',[…]] (gộp các cột con) */
const H=(l,cls)=>`<th class="${cls||''}">${l}</th>`;
const hd=list=>{const sau=n=>typeof n==='string'?1:1+Math.max(...n[1].map(sau)),la=n=>typeof n==='string'?1:n[1].reduce((a,c)=>a+la(c),0),D=Math.max(...list.map(sau)),rows=Array(D).fill('');
  const di=(n,l)=>{if(typeof n==='string')rows[l]+=D-l>1?n.replace('<th',`<th rowspan="${D-l}"`):n;else{rows[l]+=`<th class="g" colspan="${la(n)}">${n[0]}</th>`;n[1].forEach(c=>di(c,l+1))}};
  list.forEach(n=>di(n,0));return rows.map(r=>'<tr>'+r+'</tr>').join('')};
const thx=(l,note,cls,extra)=>`<th class="r ${cls||''}" ${extra||''}>${l}${note?`<small>${note}</small>`:''}</th>`;
const pv=ma=>{const x=par(ma);return x<1?vn(x*100,1)+'%':vn(x)};
function tsBar(list){return `<div class="tsbar"><b>Tham số đang dùng</b>${list.map(([l,ma,dv])=>`<span class="tsc">${l}: <strong>${pv(ma)}</strong> ${dv||''}</span>`).join('')}${S.role==='admin'?'<button type="button" class="btn sm" data-act="go" data-v="ts">Sửa tham số</button>':''}</div>
<div class="lg"><span><i class="o-nhap"></i>Ô đội nhập tay</span><span><i class="o-ts"></i>Cột tính theo tham số</span><span class="ill">SỐ MINH HỌA</span></div>`}

/* Bốc xếp */
function bxCalc(w){
  const c={},g={};
  BXG.forEach(([gk,,gia,items])=>{let s=0;items.forEach(([k,,,mul])=>{const kl=nz(w.kl[k]),dm=nz(S.bx.dm[k]);c[k]=mul?kl*dm:dm?kl/dm:0;s+=c[k]});g[gk]={cong:s,tien:Math.round(s*par(gia))}});
  const cong=g.kd.cong+g.vt.cong+g.kc.cong,tien=g.kd.tien+g.vt.tien+g.kc.tien;
  const bh=Math.round((nz(w.hs)+nz(w.pc)+nz(w.hs)*nz(w.tn))*par('luong_co_so_bhxh')*par('ty_le_bhxh'));
  const dp=dpcd(tien-bh-nz(w.truy));
  const tru=dp+bh+nz(w.truy)+nz(w.anca)+nz(w.thue)+PSD().items.reduce((a,[k])=>a+nz(w[k]),0);
  return {c,g,cong,tien,bh,dp,tru,con:tien-tru};
}
const bxRows=()=>S.bx.w.map((w,i)=>({w,i})).filter(x=>seeTeam(x.w.team)).map(x=>({...x,r:bxCalc(x.w)}));
const tsum=(a,f)=>a.reduce((s,x)=>s+f(x),0);
const bxName=(x,n)=>`<td class="sk" style="min-width:190px">${n+1}. ${x.w.name&&!x.w.moi?`<b>${esc(x.w.name)}</b>`:inTxt('bx.w.'+x.i+'.name',x.w.name,'Họ và tên',150)}</td>`;
const addBtn=(kind,l,g)=>isLocked()?'':`<button type="button" class="btn sm" data-act="timcn" data-kind="${kind}" ${g?`data-v="${g}"`:''}>+ ${l}</button>`;
function bkView(){
  const ids=S.team!=='all'?[S.team]:[...new Set([...Object.keys(S.bx.bk),...S.bx.w.map(w=>w.team)])];
  let list=ids.filter(seeTeam);
  if(!list.length)list=TEAMS.map(t=>t.id).filter(seeTeam);
  return tsBar([['Đơn giá công VC KD','don_gia_cong_vc_kd','đ/công'],['Đơn giá công VC KTCB','don_gia_cong_vc_ktcb','đ/công']])+(list.map(t=>{
    const d=S.bx.bk[t]||{};let KL=0,CG=0,TT=0;
    const body=BK.map(([h,gia,items])=>{let kl=0,cg=0,tt=0;
      const rows=items.map(([k,name,mul],n)=>{const x=d[k]||{},c=mul?nz(x.kl)*nz(x.dm):nz(x.dm)?nz(x.kl)/nz(x.dm):0,m=Math.round(c*par(gia));kl+=nz(x.kl);cg+=c;tt+=m;
        const p='bx.bk.'+t+'.'+k+'.';
        return `<tr><td>${n+1}</td><td>${name}</td><td>Tấn</td>${td(inNum(p+'kl',x.kl,'Khối lượng '+name,96))}<td class="r">${inNum(p+'dm',x.dm,'Định mức '+name,64)} <small>${mul?'công/tấn':'tấn/công'}</small></td>${td(vn(c,3))}${td(vn(m))}<td>${inTxt(p+'gc',x.gc,'Ghi chú '+name,300)}</td></tr>`}).join('');
      KL+=kl;CG+=cg;TT+=tt;
      return `<tr class="t1"><td colspan="3">${h}</td>${td(vn(kl,3))}<td></td>${td(vn(cg,3))}${td(vn(tt))}<td></td></tr>`+rows}).join('');
    const nt=tsum(S.bx.w.filter(w=>w.team===t),w=>bxCalc(w).tien),lech=nt-TT;
    return `<section class="card"><h2>Bảng kê khối lượng công việc hoàn thành · ${team(t).name} · tháng ${mLabel(S.month)}</h2><div class="sub">Công = khối lượng ÷ định mức (dòng Palets: khối lượng × định mức). Thành tiền = ROUND(công × đơn giá).</div>
<div class="tw"><table style="min-width:1050px"><thead><tr><th rowspan="2">STT</th><th rowspan="2">Hạng mục công việc</th><th rowspan="2">ĐVT</th><th colspan="4" style="text-align:center">Khối lượng bốc xếp tháng ${mLabel(S.month)}</th><th rowspan="2">Ghi chú</th></tr><tr>${thx('Khối lượng')}${thx('Định mức')}${thx('Công')}${thx('Thành tiền','công × đơn giá công','tsx')}</tr></thead><tbody>${body}<tr class="tot"><td colspan="3">Tổng cộng</td>${td(vn(KL,3))}<td></td>${td(vn(CG,3))}${td(vn(TT))}<td></td></tr></tbody></table></div>
${nt&&Math.abs(lech)>1?`<div class="warnline">Nghiệm thu của đội đang là <b>${vn(nt)} đ</b>, lệch <b>${vn(lech)} đ</b> so với Bảng kê.</div>`:''}</section>`}).join('')||'<section class="card"><div class="ph">Chưa có dữ liệu bốc xếp.</div></section>');
}
function ntView(){
  const a=bxRows();
  const tables=BXG.map(([gk,title,gia,items])=>`<section class="card" style="margin-top:14px"><h2>${title}</h2><div class="sub">Nhập khối lượng từng người, số công hiện bên dưới. Định mức sửa ngay trên đầu cột.</div><div class="tw"><table style="min-width:${260+items.length*124+240}px"><thead>${hd([H('Họ và tên','sk'),[title,items.map(([k,n,dv,mul])=>`<th class="r wrap">${n}<small>Khối lượng (${dv}) · ĐM ${mul?'công/'+dv:dv+'/công'}</small>${inNum('bx.dm.'+k,S.bx.dm[k],'Định mức '+n,78)}</th>`)],['Cộng',[thx('Tổng công'),thx('Thành tiền','× '+pv(gia)+' đ/công','tsx')]]])}</thead><tbody>${a.map((x,n)=>`<tr>${bxName(x,n)}${items.map(([k])=>`<td class="r">${inNum('bx.w.'+x.i+'.kl.'+k,x.w.kl[k],k+' '+x.w.name,84)}<small class="cg">${nz(x.w.kl[k])?(nz(S.bx.dm[k])?vn(x.r.c[k],3)+' công':'<b>thiếu định mức</b>'):'&nbsp;'}</small></td>`).join('')}${td('<b>'+vn(x.r.g[gk].cong,3)+'</b>')}${td(vn(x.r.g[gk].tien))}</tr>`).join('')}<tr class="tot"><td class="sk">Tổng cộng</td>${items.map(([k])=>td(vn(tsum(a,x=>nz(x.w.kl[k])),3))).join('')}${td(vn(tsum(a,x=>x.r.g[gk].cong),3))}${td(vn(tsum(a,x=>x.r.g[gk].tien)))}</tr></tbody></table></div></section>`).join('');
  return tsBar([['Đơn giá công VC KD','don_gia_cong_vc_kd','đ/công'],['Đơn giá công VC KTCB','don_gia_cong_vc_ktcb','đ/công']])+`<div>${addBtn('bx','Thêm công nhân bốc xếp')}</div><div class="stats">${[['Tổng công bốc xếp',vn(tsum(a,x=>x.r.cong),3)],['Tổng tiền công bốc xếp',vn(tsum(a,x=>x.r.tien))+' đ']].map(([l,v])=>`<div class="mini"><span class="sub">${l}</span><span class="big">${v}</span></div>`).join('')}</div>`+tables;
}
function bxLuong(){
  const a=bxRows(),T=f=>td(vn(tsum(a,f)));
  return tsBar([['Mức lương vùng','luong_co_so_bhxh','đ'],['Tỷ lệ BHXH, BHYT, BHTN','ty_le_bhxh'],['Tỷ lệ ĐPCĐ','ty_le_dpcd'],['Lương cơ sở','luong_co_so','đ']])+canhAm(amBx())+`<div>${addBtn('bx','Thêm công nhân bốc xếp')}</div><section class="card"><h2>Bảng thanh toán tiền lương bốc xếp · tháng ${mLabel(S.month)}</h2><div class="sub">Công và tiền lương lấy từ Nghiệm thu. Hệ số TN vượt khung nhập dạng thập phân (5% = 0,05).</div><div class="tw"><table style="min-width:1500px"><thead>${hd([H('Họ và tên','sk'),H('CCCD'),['Hệ số',[thx('Lương cơ bản'),thx('PC khu vực'),thx('TN vượt khung')]],['Tổng cộng',[thx('Công'),thx('Tiền lương')]],['Các khoản khấu trừ',[thx('ĐPCĐ',pv('ty_le_dpcd')+'; trên 10 × LCS thu LCS ÷ 10','tsx wrap'),thx('BHXH, BHYT, BHTN','(HS + PC + HS × TN) × '+pv('luong_co_so_bhxh')+' × '+pv('ty_le_bhxh'),'tsx wrap'),thx('Truy thu BH'),thx('Tiền ăn ca'),...PSD().items.map(x=>thx(esc(x[1]))),thx('Thuế TNCN'),thx('Tổng cộng')]],thx('Tiền lương còn lĩnh'),H('Ký nhận')])}</thead><tbody>${a.map((x,n)=>{const p='bx.w.'+x.i+'.',w=x.w,r=x.r;return `<tr>${bxName(x,n)}<td>${inTxt(p+'cccd',w.cccd,'CCCD '+w.name,126)}</td>${td(inNum(p+'hs',w.hs,'Hệ số '+w.name,64))}${td(inNum(p+'pc',w.pc,'Phụ cấp '+w.name,60))}<td class="r">${inNum(p+'tn',w.tn,'TN vượt khung '+w.name,60)}${nz(w.tn)>=.5?'<small class="cg"><b>đang tính '+vn(w.tn*100)+'%, kiểm tra lại</b></small>':''}</td>${td(vn(r.cong,3))}${td(vn(r.tien))}${td(vn(r.dp))}${td(vn(r.bh))}${td(inNum(p+'truy',w.truy,'Truy thu '+w.name,90))}${td(inNum(p+'anca',w.anca,'Ăn ca '+w.name,90))}${PSD().items.map(([k,l])=>td(inNum(p+k,w[k],esc(l)+' '+w.name,90))).join('')}${td(inNum(p+'thue',w.thue,'Thuế '+w.name,90))}${td(vn(r.tru))}<td class="r${Math.round(r.con)<0?' am':''}"><b>${vn(r.con)}</b></td><td></td></tr>`}).join('')}<tr class="tot"><td class="sk">Tổng cộng</td><td></td><td></td><td></td><td></td>${td(vn(tsum(a,x=>x.r.cong),3))}${T(x=>x.r.tien)}${T(x=>x.r.dp)}${T(x=>x.r.bh)}${T(x=>nz(x.w.truy))}${T(x=>nz(x.w.anca))}${PSD().items.map(([k])=>T(x=>nz(x.w[k]))).join('')}${T(x=>nz(x.w.thue))}${T(x=>x.r.tru)}${T(x=>x.r.con)}<td></td></tr></tbody></table></div></section>`;
}

/* Gián tiếp */
function gtCong(p){
  const m=p.cc[S.month]||{},n=l=>Object.values(m).filter(v=>l.includes(v)).length;
  const sp=n(['SP']),tg=n(['+']),p100=n(['P','H','NB','TL','NL']),kl=n(['KL']),bh=n(['Ô','Cô','TS','T']);
  return {sp,tg,p100,kl,bh,tong:sp+tg+p100+bh};
}
const hsTong=p=>nz(p.hs)+nz(p.hcv)+nz(p.htr)+nz(p.kv)+nz(p.hs)*nz(p.th);
/* Hệ số đóng BHXH: HSLCB + PCKV + PC trách nhiệm + HSLCB × TNVK (không gồm PC chức vụ) */
const hsBh=p=>nz(p.hs)+nz(p.kv)+nz(p.htr)+nz(p.hs)*nz(p.th);
function gtCalc(p){
  const c=gtCong(p),I=p.g==='nt'?c.tong:c.tg+c.p100,lv=par('luong_co_so_bhxh');
  const J=nz(p.khoan)?Math.round(p.khoan/par('cong_chuan_bao_ve')*I):Math.round(hsTong(p)*lv/par('cong_chuan')*I);
  const K=Math.round(J*nz(p.pck)/100),O=Math.round(nz(p.kpi)*par('don_gia_kpi')*nz(p.kpin)/100),Q=nz(p.truyt),R=J+K+O+Q,T=c.tg*par('an_ca'),U=R+T;
  const W=Math.round(hsBh(p)*lv*par('ty_le_bhxh')),X=nz(p.truybh),V=dpcd(R-W-X),AB=nz(p.thue),AC=V+W+X+AB+PSD().items.reduce((a,[k])=>a+nz(p[k]),0);
  return {c,I,J,K,O,Q,R,S:c.tg,T,U,V,W,X,AB,AC,AD:U-AC};
}
function tgCalc(p){
  const d=p.tg[S.month]||{},I=nz(p.khoan)?nz(p.khoan):hsTong(p)*par('luong_co_so_bhxh'),J=Math.round(I/par(nz(p.khoan)?'cong_chuan_bao_ve':'cong_chuan')),K=Math.round(J/par('gio_ngay'));
  const M=nz(d.nl)*par('gio_lam_them_ngay_thuong'),P=nz(d.nn)*par('gio_ngay'),S_=nz(d.le)*par('gio_ngay'),V=nz(d.dem)*par('gio_lam_them_ngay_thuong'),Z=nz(d.bu)*par('gio_ngay');
  const N=Math.round(K*M*par('he_so_lam_them_ngay_thuong')),Q=Math.round(K*P*par('he_so_lam_them_ngay_nghi')),T=Math.round(K*S_*par('he_so_lam_them_ngay_le')),W=Math.round(K*V*par('he_so_lam_them_ban_dem')),AA=Math.round(K*Z*par('he_so_lam_them_ngay_nghi'));
  const X=N+Q+T+W;
  return {d,I,J,K,M,N,P,Q,S:S_,T,V,W,Z,AA,X,AB:X+AA};
}
const gtRows=()=>S.gt.p.map((p,i)=>({p,i})).filter(x=>seeTeam(x.p.team));
function gtBody(a,ncol,row,sumRow){
  let n=0,out='',last='';
  GTG.forEach(([g,kv,kvName,gName])=>{const l=a.filter(x=>x.p.g===g);
    if(kv!==last){out+=`<tr class="t2"><td class="sk">${kv}. ${kvName}</td><td colspan="${ncol-1}"></td></tr>`;last=kv;n=0}
    out+=`<tr class="t1"><td class="sk">${gName} ${addBtn('gt','Thêm',g)}</td>${sumRow?sumRow(l):`<td colspan="${ncol-1}"></td>`}</tr>`+l.map((x,i)=>row(x,i)).join('')});
  return out;
}
const gtName=(x,n)=>`<td class="sk" style="min-width:230px">${n+1}. ${x.p.moi?inTxt('gt.p.'+x.i+'.name',x.p.name,'Họ và tên',170):`<b>${esc(x.p.name)}</b>`}</td>`;
const kyHieu=l=>`<section class="card kyhieu"><h2>Ghi chú: ký hiệu chấm công</h2><div>${l.map(([k,t])=>`<span><b>${k}</b>${t}</span>`).join('')}</div></section>`;
function ccView(){
  const [y,m]=S.month.split('-').map(Number),last=new Date(y,m,0).getDate(),days=Array.from({length:last},(_,i)=>i+1),dow=d=>new Date(y,m-1,d).getDay(),lk=isLocked(),a=gtRows();
  const cols=[['sp','Lương sản phẩm'],['tg','Lương thời gian'],['p100','Nghỉ, ngừng việc hưởng 100%'],['kl','Không lương'],['bh','Hưởng BHXH'],['tong','Số công trong tháng']];
  const sums=l=>days.map(()=>'<td></td>').join('')+'<td></td>'+cols.map(([k])=>td(vn(tsum(l,x=>gtCong(x.p)[k])))).join('')+'<td></td>';
  const body=gtBody(a,days.length+3+cols.length,(x,n)=>{const p=x.p,c=gtCong(p),mm=p.cc[S.month]||{};
    return `<tr>${gtName(x,n)}<td>${p.moi?inTxt('gt.p.'+x.i+'.cv',p.cv,'Chức vụ',90):esc(p.cv)}</td>${days.map(d=>{const v=mm[d]||'',id='gt.p.'+x.i+'.cc.'+S.month+'.'+d;return `<td class="cc${dow(d)===0?' cn':''}"><select class="ccs" id="${id}" data-bind="x" data-t="s" data-p="${id}" ${lk?'disabled':''} aria-label="${esc(p.name)} ngày ${d}">${CODES.map(([k,l])=>`<option value="${k}" title="${l}" ${v===k?'selected':''}>${k||'·'}</option>`).join('')}</select></td>`}).join('')}${cols.map(([k])=>td(k==='tong'?'<b>'+c[k]+'</b>':c[k])).join('')}<td>${inTxt('gt.p.'+x.i+'.gc.'+S.month,(p.gc||{})[S.month],'Ghi chú '+p.name,240)}</td></tr>`},sums);
  return `<div class="lg"><span><i class="o-nhap"></i>Chọn ký hiệu từng ngày</span><span class="ill">SỐ MINH HỌA</span></div>${kyHieu(CODES.slice(1))}
<section class="card"><h2>Bảng chấm công gián tiếp · tháng ${mLabel(S.month)}</h2><div class="sub">Mẫu số 01a-LĐTL. Công ở cột phải tự đếm theo ký hiệu đã chọn.</div><div class="tw"><table class="cct" style="min-width:${330+days.length*58+760}px"><thead>${hd([H('Họ và tên','sk'),H('Chức vụ'),['Ngày trong tháng',days.map(d=>`<th class="ng ${dow(d)===0?'cn':''}">${d}<small>${['CN','T2','T3','T4','T5','T6','T7'][dow(d)]}</small></th>`)],['Quy ra công',cols.slice(0,5).map(([,l])=>`<th class="r wrap">${l}</th>`)],`<th class="r wrap">${cols[5][1]}</th>`,H('Ghi chú','kn')])}</thead><tbody>${body}</tbody></table></div></section>`;
}
function tgView(){
  const a=gtRows(),F=[['nl','Ngày làm việc','M','N','he_so_lam_them_ngay_thuong','gio_lam_them_ngay_thuong'],['nn','Ngày nghỉ','P','Q','he_so_lam_them_ngay_nghi','gio_ngay'],['le','Ngày lễ, tết','S','T','he_so_lam_them_ngay_le','gio_ngay'],['dem','Ban đêm','V','W','he_so_lam_them_ban_dem','gio_lam_them_ngay_thuong'],['bu','Ngày nghỉ bù','Z','AA','he_so_lam_them_ngay_nghi','gio_ngay']];
  const sums=l=>{const s=k=>td(vn(tsum(l,x=>tgCalc(x.p)[k])));return '<td></td><td></td>'+s('I')+s('J')+s('K')+F.slice(0,4).map(f=>'<td></td>'+s(f[2])+s(f[3])).join('')+s('X')+'<td></td>'+s('Z')+s('AA')+s('AB')};
  const body=gtBody(a,23,(x,n)=>{const p=x.p,r=tgCalc(p),one=f=>`${td(inNum('gt.p.'+x.i+'.tg.'+S.month+'.'+f[0],r.d[f[0]],f[1]+' '+p.name,56))}${td(vn(r[f[2]]))}${td(vn(r[f[3]]))}`;
    return `<tr>${gtName(x,n)}<td>${esc(p.cccd)}</td>${td(vn(hsTong(p),3))}${td(vn(r.I))}${td(vn(r.J))}${td(vn(r.K))}${F.slice(0,4).map(one).join('')}${td(vn(r.X))}${one(F[4])}${td('<b>'+vn(r.AB)+'</b>')}</tr>`},sums);
  return tsBar([['Mức lương vùng','luong_co_so_bhxh','đ'],['Công chuẩn','cong_chuan','công'],['Công chuẩn bảo vệ','cong_chuan_bao_ve','công'],['Giờ 1 ngày','gio_ngay','giờ'],['Giờ làm thêm ngày thường, đêm','gio_lam_them_ngay_thuong','giờ/công'],['Hệ số ngày thường','he_so_lam_them_ngay_thuong'],['Ngày nghỉ','he_so_lam_them_ngay_nghi'],['Ngày lễ','he_so_lam_them_ngay_le'],['Ban đêm','he_so_lam_them_ban_dem']])+`<section class="card"><h2>Bảng thanh toán tiền lương làm thêm giờ · tháng ${mLabel(S.month)}</h2><div class="sub">Mẫu số 03-LĐTL. Đội nhập số công làm thêm; giờ và tiền tự tính. Tiền giờ = mức ngày ÷ ${pv('gio_ngay')}.</div><div class="tw"><table style="min-width:2300px"><thead>${(o=>hd([H('Họ và tên','sk'),H('CCCD'),thx('Tổng hệ số'),['Mức lương',[thx('Tháng','hệ số × '+pv('luong_co_so_bhxh')+'; bảo vệ: lương khoán','tsx wrap'),thx('Ngày','÷ '+pv('cong_chuan')+' (bảo vệ ÷ '+pv('cong_chuan_bao_ve')+')','tsx wrap'),thx('Giờ','÷ '+pv('gio_ngay'),'tsx')]],...F.slice(0,4).map(o),thx('Tổng tiền làm thêm'),o(F[4]),thx('Số tiền thực thanh toán')]))(f=>[f[1],[thx('Số công'),thx('Số giờ','× '+pv(f[5]),'tsx'),thx('Thành tiền','× '+Math.round(par(f[4])*100)+'%','tsx')]])}</thead><tbody>${body}</tbody></table></div></section>`;
}
function gtLuong(){
  const a=gtRows();
  const keys=['J','K','O','Q','R','S','T','U','V','W','X','AB','AC','AD'];
  const sums=l=>{const s=k=>td(vn(tsum(l,x=>gtCalc(x.p)[k])));return '<td></td>'.repeat(7)+td(vn(tsum(l,x=>gtCalc(x.p).I)))+s('J')+'<td></td>'+s('K')+'<td></td><td></td><td></td>'+s('O')+s('Q')+s('R')+s('S')+s('T')+s('U')+s('V')+s('W')+s('X')+PSD().items.map(([k])=>td(vn(tsum(l,x=>nz(x.p[k]))))).join('')+s('AB')+s('AC')+s('AD')};
  const body=gtBody(a,28+PSD().items.length,(x,n)=>{const p=x.p,r=gtCalc(p),q='gt.p.'+x.i+'.',I=(k,l,w)=>td(inNum(q+k,p[k],l+' '+p.name,w||60));
    return `<tr>${gtName(x,n)}<td>${p.moi?inTxt(q+'cccd',p.cccd,'CCCD '+p.name,126):esc(p.cccd)}</td>${I('hs','Hệ số lương')}${I('hcv','PC chức vụ')}${I('htr','PC trách nhiệm')}${I('kv','PC khu vực')}${I('th','Thâm niên')}${I('khoan','Lương khoán',104)}${td(r.I)}${td(vn(r.J))}${I('pck','Phụ cấp %',52)}${td(vn(r.K))}${I('kpi','Hệ số KPI')}<td class="r">${pv('don_gia_kpi')}</td>${I('kpin','Tỷ lệ hoàn thành',56)}${td(vn(r.O))}${I('truyt','Truy tăng lương',90)}${td(vn(r.R))}${td(r.S)}${td(vn(r.T))}${td(vn(r.U))}${td(vn(r.V))}${td(vn(r.W))}${I('truybh','Truy BHXH',90)}${PSD().items.map(([k,l])=>I(k,esc(l),90)).join('')}${I('thue','Thuế TNCN',90)}${td(vn(r.AC))}<td class="r${r.AD<0?' am':''}"><b>${vn(r.AD)}</b></td><td></td></tr>`},l=>sums(l)+'<td></td>');
  const tot=`<tr class="tot"><td class="sk">Tổng cộng</td>${sums(a)}<td></td></tr>`;
  return tsBar([['Mức lương vùng','luong_co_so_bhxh','đ'],['Công chuẩn','cong_chuan','công'],['Công chuẩn bảo vệ','cong_chuan_bao_ve','công'],['Đơn giá KPI','don_gia_kpi','đ/hệ số'],['Tiền ăn ca','an_ca','đ/công'],['BHXH, BHYT, BHTN','ty_le_bhxh'],['ĐPCĐ','ty_le_dpcd'],['Lương cơ sở','luong_co_so','đ']])+canhAm(amGt())+`<section class="card"><h2>Bảng thanh toán tiền lương gián tiếp và bảo vệ · tháng ${mLabel(S.month)}</h2><div class="sub">Mẫu số 01-LĐTL. Công lấy từ Chấm công: thời gian + nghỉ hưởng 100% (nhóm trưởng khai thác: tổng công). Bảo vệ có lương khoán thì lương = khoán ÷ ${pv('cong_chuan_bao_ve')} × công.</div><div class="tw"><table style="min-width:2900px"><thead>${hd([H('Họ và tên','sk'),H('CCCD'),thx('Hệ số lương cơ bản'),['Hệ số phụ cấp',[thx('Chức vụ'),thx('Trách nhiệm'),thx('Khu vực'),thx('Thâm niên')]],thx('Lương khoán'),
['Lương thời gian',[thx('Số công'),thx('Thành tiền','hệ số × '+pv('luong_co_so_bhxh')+' ÷ '+pv('cong_chuan')+' × công','tsx wrap')]],['Phụ cấp HCCB',[thx('Tỷ lệ (%)'),thx('Thành tiền')]],
['Lương KPI',[thx('Hệ số'),thx('Đơn giá','tham số','tsx'),thx('Hoàn thành (%)'),thx('Thành tiền','hệ số × đơn giá × tỷ lệ','tsx wrap')]],thx('Truy tăng lương'),thx('Tiền lương được hưởng'),
['Tiền ăn ca',[thx('Số công'),thx('Số tiền','× '+pv('an_ca'),'tsx')]],thx('Tổng thanh toán'),
['Các khoản khấu trừ',[thx('ĐPCĐ',pv('ty_le_dpcd')+'; trên 10 × LCS thu LCS ÷ 10','tsx wrap'),thx('BHXH, BHYT, BHTN','(HSLCB + PCKV + PCTN + HSLCB × TNVK) × '+pv('luong_co_so_bhxh')+' × '+pv('ty_le_bhxh'),'tsx wrap'),thx('Truy BHXH'),...PSD().items.map(x=>thx(esc(x[1]))),thx('Thuế TNCN'),thx('Tổng cộng')]],thx('Số tiền còn lĩnh'),H('Ký nhận')])}</thead><tbody>${body}${tot}</tbody></table></div></section>`;
}
const KHUNG={bx:[['bk','Bảng kê',bkView],['nt','Nghiệm thu',ntView],['lg','Lương',bxLuong]],gt:[['cc','Chấm công',ccView],['tg','Thêm giờ',tgView],['lg','Lương',gtLuong]]};
function khungScreen(){
  const id=S.screen,l=KHUNG[id],cur=l.find(x=>x[0]===S.tab[id]);
  return `<div class="bar">${tabs(id,l)}</div>${lockBanner()}${cur[2]()}`;
}
function setX(t){
  const path=t.dataset.p.split('.'),k=path.pop();let o=S;
  path.forEach(s=>{if(o[s]===undefined)o[s]={};o=o[s]});
  let v=t.value;
  if(t.dataset.t!=='s'){v=String(v).trim();v=pn(/^\d+\.\d{1,2}$/.test(v)?v.replace('.',','):v)}
  o[k]=v;
  audit('Nhập '+(t.getAttribute('aria-label')||k)+': '+t.value);
}

