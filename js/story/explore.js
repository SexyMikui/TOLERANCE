/* ---------- dessin des cartes ---------- */
function svgIUT(){
  let s=`<rect x="0" y="0" width="100" height="75" rx="2" fill="#2b2e36"/><rect x="1" y="40" width="98" height="10" fill="url(#tiles)"/><path d="M2 45 H98" stroke="#d9d4c6" stroke-width=".3" stroke-dasharray="1.5 1.5"/>`;
  ROOMS.forEach(r=>{const dx=r.x+r.w/2-3,dy=r.y<40?r.y+r.h:r.y-2;
    s+=`<rect x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}" rx="1" fill="url(#tiles2)" stroke="${r.c}" stroke-width=".5"/><rect x="${r.x}" y="${r.y}" width="${r.w}" height="1.2" fill="${r.c}" opacity=".85"/><rect x="${dx}" y="${dy}" width="6" height="2" fill="#efece4"/>`});
  for(let i=0;i<4;i++)for(let j=0;j<3;j++)s+=`<rect x="${4+i*6}" y="${10+j*8}" width="4" height="2.4" fill="#334155"/><rect x="${4.6+i*6}" y="${10.4+j*8}" width="2.8" height="1.6" fill="#38bdf8"/>`;
  for(let i=0;i<3;i++)for(let j=0;j<3;j++)s+=`<rect x="${52+i*6}" y="${12+j*7}" width="5" height="3" rx=".4" fill="#d6b98c"/>`;
  for(let j=0;j<5;j++)s+=`<path d="M74 ${12+j*5} H96" stroke="#c4b5fd" stroke-width="1.6"/>`;s+=`<rect x="76" y="4.5" width="18" height="4" fill="#fff" stroke="#7c3aed" stroke-width=".3"/>`;
  s+=`<rect x="34" y="12" width="10" height="5" rx=".6" fill="#78350f"/><circle cx="39" cy="20" r="1.4" fill="#1f2937"/>`;
  [[3,41],[97,41],[3,49],[97,49],[30,41]].forEach(([x,y])=>s+=`<circle cx="${x}" cy="${y}" r="1.6" fill="#16a34a"/>`);
  [12,26,58,76,90].forEach(x=>s+=`<rect x="${x}" y="40.4" width="4" height="1.6" fill="${['#2563eb','#ea580c','#059669','#7c3aed','#db2777'][x%5]}" opacity=".8"/>`);
  return s+`<rect x="44" y="73" width="12" height="2" fill="#f26b1d"/>`;
}
const ROAD=(d,w=6)=>`<path d="${d}" fill="none" stroke="#5b616d" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#fff" stroke-width=".35" stroke-dasharray="2.5 2"/>`;
function svgCampus(){
  const R2=(d,w=7)=>`<path d="${d}" fill="none" stroke="#a8a59e" stroke-width="${w+3}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#46494f" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#fff" stroke-width=".4" stroke-dasharray="3 2.5"/>`;
  let s=`<rect width="200" height="150" fill="#77a052"/>`;
  for(let i=0;i<60;i++)s+=`<ellipse cx="${(i*37)%200}" cy="${(i*53)%150}" rx="${4+i%5}" ry="${3+i%4}" fill="#6c9849" opacity=".6"/>`;
  s+=`<rect x="0" y="0" width="98" height="46" fill="#6a944a"/><ellipse cx="34" cy="36" rx="10" ry="5.5" fill="#3a6a7e" stroke="#2c5262" stroke-width=".6"/>`;
  s+=`<rect x="56" y="18" width="40" height="24" rx="3" fill="#729c4e"/><path d="M58 30 C70 24 84 36 96 28" stroke="#c9bc9e" stroke-width="1.6" fill="none"/><circle cx="76" cy="30" r="3" fill="#c9bc9e"/>`;
  s+=`<rect x="0" y="126" width="98" height="24" fill="#6a8f50"/>`;[[12,134,8,3],[30,140,12,4],[52,132,9,3],[70,142,14,3],[88,136,8,4]].forEach(([x,y,w,h])=>s+=`<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="#3d6676" opacity=".85"/>`);
  s+=`<rect x="140" y="122" width="52" height="26" fill="#a8997a"/><rect x="146" y="128" width="30" height="14" fill="#9ca3af"/><rect x="140" y="122" width="52" height="26" fill="none" stroke="#f59e0b" stroke-width=".6" stroke-dasharray="2 1.5"/>`;
  s+=`<rect x="4" y="52" width="46" height="28" rx="1.5" fill="#5a5e65"/>`;for(let r=0;r<3;r++)for(let i=0;i<15;i++)s+=`<path d="M${6+i*3.2} ${53.5+r*9} V${58.5+r*9}" stroke="#fff" stroke-width=".3"/>`;
  s+=`<rect x="118" y="55" width="40" height="22" rx="1.5" fill="#5a5e65"/>`;for(let r=0;r<2;r++)for(let i=0;i<12;i++)s+=`<path d="M${120+i*3.2} ${58+r*10} V${64+r*10}" stroke="#fff" stroke-width=".3"/>`;
  s+=`<rect x="110" y="20" width="56" height="2" fill="#5a5e65"/><rect x="134" y="4" width="8" height="14" fill="#5a5e65"/>`;
  s+=`<path d="M-2 14 H104" stroke="#c9bc9e" stroke-width="4" stroke-linecap="round"/><path d="M-2 14 H104" stroke="#b5a682" stroke-width=".4" stroke-dasharray="1 2"/><path d="M14 27 V40 M40 12 V30 M54 11 L58 18" stroke="#c9bc9e" stroke-width="1.6"/>`;
  s+=R2('M94 87 C70 87 40 88 -2 89')+R2('M104 76 C104 55 104 30 105 -2')+R2('M114 86 C140 86 170 85 202 84',6)+R2('M104 96 C104 115 103 135 102 152')+R2('M105 28 C130 28 155 28 180 28',5)+R2('M180 -2 C180 30 180 60 180 84',6)+R2('M30 80 L30 86',4)+R2('M139 77 L139 84',4)+R2('M86 66 L86 80',3);
  s+=`<circle cx="104" cy="86" r="10" fill="none" stroke="#46494f" stroke-width="7"/><circle cx="104" cy="86" r="6.2" fill="#6a944a"/><circle cx="104" cy="86" r="2" fill="#c9bc9e"/>`;
  s+=`<rect x="0" y="91.6" width="96" height="5" fill="#bdb8ae"/><rect x="0" y="82.8" width="94" height="1.6" fill="#bdb8ae"/><rect x="108.5" y="0" width="1.6" height="78" fill="#bdb8ae"/><rect x="98.5" y="0" width="1.6" height="76" fill="#bdb8ae"/>`;
  s+=`<rect x="54" y="64" width="32" height="10" fill="#c2bcb0"/><rect x="66" y="94" width="12" height="3.5" fill="#b0ada8"/>`;
  CAMPUS_BLD.forEach(b=>{s+=`<rect x="${b.x+.8}" y="${b.y+1}" width="${b.w}" height="${b.h}" rx="1" fill="rgba(0,0,0,.18)"/><rect x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" rx="1" fill="#f1f0ec" stroke="${b.c}" stroke-width=".7"/><rect x="${b.x}" y="${b.y}" width="${b.w}" height="2" fill="${b.c}"/>`});
  [20,32,44,56].forEach(x=>s+=`<rect x="${x}" y="110" width="7" height="14" fill="#f8f7f3" stroke="#8a2035" stroke-width=".5"/>`);
  s+=`<path d="M61 64 C64 70 76 70 79 64Z" fill="#ede9fe" stroke="#7c3aed" stroke-width=".5"/>`;
  s+=`<rect x="82" y="90.5" width="8" height="3" rx=".4" fill="#94a3b8" opacity=".7"/><rect x="128" y="50.5" width="22" height="1.4" fill="#dc2626"/>`;
  return s;
}
function svgHall(){
  let s=`<rect width="180" height="75" fill="#ece6d8"/>`;
  for(let i=1;i<8;i++)s+=`<path d="M0 ${i*9.5} H180" stroke="#ddd5c3" stroke-width=".25"/>`;
  for(let i=1;i<18;i++)s+=`<path d="M${i*10} 10 V75" stroke="#e4dccb" stroke-width=".2"/>`;
  s+=`<rect x="0" y="0" width="14" height="75" fill="#b9583f"/>`;for(let i=0;i<5;i++)s+=`<rect x="2" y="${6+i*14}" width="10" height="9" fill="#9a4632" stroke="#d6d3d1" stroke-width=".4"/><path d="M2 ${10+i*14} H12" stroke="#d6d3d1" stroke-width=".3"/>`;
  s+=`<rect x="166" y="0" width="14" height="75" fill="#a1a1aa"/>`;for(let i=0;i<30;i++)s+=`<path d="M166 ${2+i*2.5} H180" stroke="#71717a" stroke-width=".5"/>`;
  s+=`<rect x="14" y="0" width="152" height="10" fill="#bfe3f5"/>`;for(let i=0;i<26;i++)s+=`<path d="M${14+i*6} 0 V10" stroke="#fff" stroke-width=".4"/>`;s+=`<path d="M14 5 H166" stroke="#fff" stroke-width=".3"/>`;
  s+=`<path d="M14 10 L40 40 M166 10 L140 40" stroke="rgba(191,227,245,.35)" stroke-width="10"/>`;
  s+=`<rect x="78" y="8" width="24" height="12" fill="#d6d3d1"/>`;for(let i=0;i<8;i++)s+=`<path d="M78 ${9+i*1.4} H102" stroke="#a8a29e" stroke-width=".35"/>`;s+=`<rect x="78" y="20" width="24" height="1.5" fill="#d97706"/>`;
  s+=`<rect x="98" y="34" width="20" height="5" rx="1.5" fill="#1e3a8a"/><rect x="99" y="35" width="18" height="1" fill="#93c5fd"/><rect x="104" y="31" width="3" height="3" fill="#cbd5e1"/>`;
  [[30,30],[60,40],[86,48],[120,30],[150,24],[46,52]].forEach(([x,y])=>s+=`<ellipse cx="${x}" cy="${y}" rx="3.2" ry="2.2" fill="#18181b"/><circle cx="${x-4}" cy="${y}" r="1.2" fill="#18181b"/><circle cx="${x+4}" cy="${y}" r="1.2" fill="#18181b"/>`);
  [[20,12],[70,12],[110,12],[160,30],[20,70],[160,70],[64,70]].forEach(([x,y])=>s+=`<rect x="${x-1.6}" y="${y}" width="3.2" height="2.4" fill="#92400e"/><circle cx="${x}" cy="${y-1.5}" r="2.6" fill="#16a34a"/><circle cx="${x-1.3}" cy="${y-2.6}" r="1.6" fill="#22c55e"/>`);
  for(let i=0;i<7;i++)s+=`<rect x="15" y="${16+i*7}" width="3" height="4" rx=".6" fill="#27272a"/>`;
  s+=`<rect x="20" y="60" width="16" height="4" rx="2" fill="#f26b1d"/><rect x="38" y="60" width="16" height="4" rx="2" fill="#0d9488"/><rect x="28" y="66" width="12" height="3" rx="1" fill="#a16207"/>`;
  s+=`<rect x="114" y="58" width="44" height="12" rx="1" fill="#fff" stroke="#cbd5e1" stroke-width=".4"/>`;
  [[22,26,'#2563eb'],[56,26,'#db2777'],[124,46,'#059669']].forEach(([x,y,c])=>s+=`<rect x="${x}" y="${y}" width="6" height="8" fill="#fff" stroke="${c}" stroke-width=".5"/><rect x="${x+.8}" y="${y+.8}" width="4.4" height="2.4" fill="${c}"/><path d="M${x+.8} ${y+4.5} H${x+5.2} M${x+.8} ${y+5.7} H${x+4}" stroke="#94a3b8" stroke-width=".3"/><path d="M${x+1} ${y+8} V${y+11} M${x+5} ${y+8} V${y+11}" stroke="#52525b" stroke-width=".4"/>`);
  s+=`<rect x="152" y="12" width="4" height="7" fill="#22c55e"/><rect x="157" y="12" width="4" height="7" fill="#facc15"/><rect x="147" y="12" width="4" height="7" fill="#64748b"/>`;
  s+=`<rect x="84" y="73" width="12" height="2" fill="#f26b1d"/><rect x="12" y="36" width="2" height="8" fill="#f26b1d"/><rect x="166" y="36" width="2" height="8" fill="#f26b1d"/><rect x="132" y="6" width="12" height="4" fill="#f26b1d"/>`;
  return s;
}
function svgAtelier(){
  let s=`<rect width="100" height="75" fill="#cfd2d6"/>`;
  for(let i=1;i<10;i++)s+=`<path d="M${i*10} 0 V75" stroke="#c3c6cb" stroke-width=".2"/>`;
  s+=`<path d="M50 75 V4 M4 36 H96" stroke="#facc15" stroke-width="2.2"/><path d="M47.5 75 V4 M52.5 75 V4" stroke="#eab308" stroke-width=".3"/>`;
  s+=`<rect x="54" y="20" width="16" height="3" fill="#facc15" stroke="#a16207" stroke-width=".3"/><rect x="54" y="44" width="40" height="3" fill="#facc15" stroke="#a16207" stroke-width=".3"/>`;for(let i=0;i<10;i++)s+=`<path d="M${55+i*4} 44 V47" stroke="#a16207" stroke-width=".3"/>`;
  s+=`<rect x="40" y="4" width="7" height="26" fill="#3b82f6" stroke="#1e3a8a" stroke-width=".5"/><rect x="41" y="6" width="5" height="22" fill="#60a5fa"/>`;
  s+=`<rect x="70" y="8" width="26" height="22" fill="none" stroke="#475569" stroke-width=".5" stroke-dasharray="1 .6"/><rect x="72" y="50" width="12" height="14" fill="none" stroke="#475569" stroke-width=".5" stroke-dasharray="1 .6"/>`;
  [[20,46],[30,46],[20,52]].forEach(([x,y])=>s+=`<rect x="${x}" y="${y}" width="8" height="4" fill="#f8fafc" stroke="#64748b" stroke-width=".3"/>`);
  s+=`<rect x="44" y="73" width="12" height="2" fill="#f26b1d"/>`;
  return s;
}
function svgRU(){
  let s=`<rect width="100" height="75" fill="#f5efe4"/>`;for(let i=0;i<10;i++)for(let j=0;j<8;j++)if((i+j)%2)s+=`<rect x="${i*10}" y="${j*10}" width="10" height="10" fill="#efe6d5"/>`;
  s+=`<rect x="0" y="24" width="7" height="34" fill="#bfe3f5"/>`;for(let i=0;i<6;i++)s+=`<path d="M0 ${26+i*6} H7" stroke="#fff" stroke-width=".4"/>`;
  s+=`<rect x="10" y="4" width="80" height="10" rx="1" fill="#e5e7eb" stroke="#9ca3af" stroke-width=".5"/><rect x="10" y="13" width="80" height="1.2" fill="#94a3b8"/>`;
  for(let i=0;i<8;i++)s+=`<rect x="${13+i*9.5}" y="6" width="7" height="5" rx=".5" fill="${['#fde68a','#bbf7d0','#fecaca','#bfdbfe'][i%4]}"/><circle cx="${16.5+i*9.5}" cy="8.5" r="1.3" fill="${['#f59e0b','#16a34a','#dc2626','#2563eb'][i%4]}" opacity=".6"/>`;
  s+=`<rect x="78" y="32" width="14" height="5" rx="1" fill="#475569"/><rect x="80" y="33" width="5" height="2" fill="#22c55e"/><rect x="88" y="31" width="3" height="2" fill="#e11d48"/>`;
  s+=`<rect x="58" y="62" width="14" height="2" fill="#e11d48"/><rect x="58" y="56" width="2" height="8" fill="#94a3b8"/><rect x="70" y="56" width="2" height="8" fill="#94a3b8"/>`;
  for(let r=0;r<3;r++)for(let c=0;c<4;c++){const x=14+c*16,y=28+r*12;s+=`<rect x="${x}" y="${y}" width="10" height="5" rx="1" fill="#d6b98c" stroke="#a16207" stroke-width=".3"/><circle cx="${x+2}" cy="${y-1.4}" r="1.1" fill="#7c2d12"/><circle cx="${x+8}" cy="${y-1.4}" r="1.1" fill="#7c2d12"/><circle cx="${x+2}" cy="${y+6.4}" r="1.1" fill="#7c2d12"/><circle cx="${x+8}" cy="${y+6.4}" r="1.1" fill="#7c2d12"/>`;if((r+c)%2)s+=`<rect x="${x+3}" y="${y+1}" width="4" height="3" rx=".5" fill="#fff" opacity=".8"/>`}
  s+=`<rect x="34" y="68" width="18" height="5" fill="#64748b"/><rect x="35" y="69" width="16" height="1" fill="#cbd5e1"/>`;
  return s+`<rect x="44" y="73" width="12" height="2" fill="#f26b1d"/><rect x="0" y="36" width="2" height="8" fill="#f26b1d"/>`;
}

function svgBK(){let s=`<rect width="100" height="75" fill="#fde7c7"/>`;for(let i=0;i<10;i++)for(let j=0;j<8;j++)if((i+j)%2)s+=`<rect x="${i*10}" y="${j*10}" width="10" height="10" fill="#f8d4a8"/>`;
  s+=`<rect x="10" y="4" width="70" height="10" rx="1" fill="#7c2d12"/><rect x="10" y="4" width="70" height="3" fill="#dc2626"/>`;for(let i=0;i<4;i++)s+=`<rect x="${14+i*17}" y="0" width="14" height="4" fill="#16181d"/><rect x="${15+i*17}" y="1" width="12" height="2" fill="#facc15"/>`;
  [[4,26],[4,32],[4,38]].forEach(([x,y])=>s+=`<rect x="${x}" y="${y}" width="5" height="4" rx=".5" fill="#16181d"/><rect x="${x+.6}" y="${y+.5}" width="3.8" height="2.6" fill="#ef4444"/>`);
  for(let r=0;r<3;r++)for(let c=0;c<3;c++){const x=56+c*14,y=30+r*12;s+=`<rect x="${x}" y="${y}" width="9" height="5" rx="1" fill="#dc2626"/><rect x="${x}" y="${y-2.4}" width="9" height="1.6" fill="#f59e0b"/><rect x="${x}" y="${y+5.8}" width="9" height="1.6" fill="#f59e0b"/>`}
  s+=`<rect x="0" y="58" width="34" height="17" fill="#52525b"/>`;for(let i=0;i<4;i++)s+=`<path d="M${4+i*8} 60 V73" stroke="#fff" stroke-width=".4"/>`;
  return s+`<rect x="30" y="24" width="18" height="3" fill="#fef3c7"/>`;}
function svgBourg(){let s=`<rect width="100" height="75" fill="#d6d3d1"/>`;for(let i=0;i<20;i++)for(let j=0;j<15;j++)s+=`<rect x="${i*5+.2}" y="${j*5+.2}" width="4.6" height="4.6" fill="${(i*7+j*3)%5?'#e7e5e4':'#d6d3d1'}"/>`;
  s+=`<circle cx="50" cy="38" r="9" fill="#7dd3fc" stroke="#a8a29e" stroke-width="1.5"/><circle cx="50" cy="38" r="3" fill="#e2e8f0"/>`;
  s+=`<rect x="0" y="0" width="30" height="12" fill="#f5f5f4"/><rect x="36" y="0" width="22" height="12" fill="#fde68a"/><rect x="64" y="0" width="20" height="12" fill="#bfdbfe"/><rect x="88" y="30" width="12" height="16" fill="#bbf7d0"/>`;
  s+=`<rect x="0" y="62" width="100" height="13" fill="#4b5563"/><path d="M0 68.5 H100" stroke="#fff" stroke-width=".6" stroke-dasharray="4 3"/>`;
  return s;}
function svgGuinguette(){let s=`<rect width="100" height="75" fill="#86c96a"/>`;
  s+=`<path d="M0 0 H34 C28 18 22 36 26 50 C28 58 20 66 14 75 H0Z" fill="#3b82f6"/><path d="M0 0 H30 C24 18 18 36 22 50 C24 58 16 66 10 75 H0Z" fill="#60a5fa" opacity=".6"/>`;
  for(let i=0;i<6;i++)s+=`<path d="M${4+i*4} ${8+i*10} q3 -1.5 6 0" stroke="#dbeafe" stroke-width=".6" fill="none"/>`;
  s+=`<rect x="12" y="40" width="16" height="3" fill="#a16207"/><rect x="40" y="8" width="26" height="14" fill="#c08457"/>`;
  for(let r=0;r<4;r++)s+=`<path d="M72 ${6+r*6} H98" stroke="#4d7c0f" stroke-width="1.6" stroke-dasharray="1.6 1.2"/>`;
  for(let i=0;i<9;i++)s+=`<circle cx="${36+i*5}" cy="${30+Math.sin(i)*1.2}" r=".7" fill="#fde047"/>`;
  s+=`<rect x="46" y="40" width="18" height="10" rx="1" fill="#78350f"/>`;
  s+=`<rect x="0" y="62" width="100" height="13" fill="#a8a29e"/>`;for(let i=0;i<8;i++)s+=`<path d="M${60+i*5} 63 V74" stroke="#fff" stroke-width=".4"/>`;
  return s;}
function svgTournoi(){let s=`<rect width="100" height="75" fill="#e9b872"/>`;for(let i=0;i<25;i++)s+=`<path d="M0 ${i*3} H100" stroke="#d9a35c" stroke-width=".3"/>`;
  s+=`<rect x="8" y="14" width="84" height="44" fill="none" stroke="#2563eb" stroke-width=".8"/><circle cx="50" cy="36" r="7" fill="none" stroke="#2563eb" stroke-width=".8"/><path d="M50 14 V58" stroke="#2563eb" stroke-width=".8"/>`;
  s+=`<rect x="30" y="2" width="40" height="8" fill="#fff" stroke="#16181d" stroke-width=".5"/>`;
  return s;}
function svgCachee(){let s=`<rect width="100" height="75" fill="#1e1036"/>`;for(let i=0;i<20;i++)for(let j=0;j<15;j++)if((i+j)%2)s+=`<rect x="${i*5}" y="${j*5}" width="5" height="5" fill="#241443"/>`;
  s+=`<ellipse cx="50" cy="40" rx="30" ry="16" fill="#3b1d6e"/><rect x="0" y="0" width="100" height="1.2" fill="#22d3ee"/><rect x="0" y="73.8" width="100" height="1.2" fill="#f472b6"/>`;return s}
function svgMRC(){let s=`<rect width="100" height="75" fill="#26202e"/>`;for(let i=0;i<20;i++)for(let j=0;j<15;j++)if((i+j)%2)s+=`<rect x="${i*5}" y="${j*5}" width="5" height="5" fill="#2e2738"/>`;
  s+=`<rect x="32" y="16" width="36" height="28" fill="#1e3a8a"/><rect x="34" y="18" width="32" height="24" fill="#e5e7eb"/><circle cx="50" cy="30" r="5" fill="none" stroke="#dc2626" stroke-width=".6"/>`;return s}
function svgFood(){
  let s=`<rect width="100" height="75" fill="#3f3a36"/>`;for(let i=0;i<12;i++)s+=`<path d="M0 ${i*7} H100" stroke="#4b4540" stroke-width=".3"/>`;
  ['#ef4444','#f59e0b','#3b82f6','#22c55e'].forEach((c,i)=>{s+=`<rect x="${3+i*24}" y="2" width="22" height="12" rx="1" fill="#fafaf9"/><rect x="${3+i*24}" y="2" width="22" height="3" fill="${c}"/>`;for(let k=0;k<5;k++)s+=`<path d="M${3+i*24+k*4.4} 5 q2.2 2 4.4 0" fill="${c}"/>`});
  for(let r=0;r<2;r++)for(let c=0;c<4;c++)s+=`<rect x="${10+c*22}" y="${44+r*12}" width="12" height="5" rx="1" fill="#a16207"/><rect x="${10+c*22}" y="${50+r*12}" width="12" height="1.3" fill="#713f12"/>`;
  for(let i=0;i<10;i++)s+=`<circle cx="${6+i*10}" cy="20" r=".8" fill="#fde047"/>`;
  return s+`<rect x="44" y="73" width="12" height="2" fill="#f26b1d"/>`;
}
function svgTheatre(){
  let s=`<rect width="100" height="75" fill="#2e1065"/><rect x="10" y="4" width="80" height="22" fill="#78350f"/><path d="M10 4 H90 V9 H10Z" fill="#991b1b"/>`;
  s+=`<path d="M10 4 C18 10 18 20 10 26Z M90 4 C82 10 82 20 90 26Z" fill="#b91c1c"/>`;
  for(let r=0;r<5;r++)for(let c=0;c<12;c++)s+=`<rect x="${12+c*6.5}" y="${34+r*7}" width="5" height="4" rx="1" fill="#7f1d1d"/>`;
  [30,50,70].forEach(x=>s+=`<path d="M${x} 4 L${x-6} 26 H${x+6}Z" fill="rgba(253,224,71,.12)"/>`);
  return s+`<rect x="44" y="73" width="12" height="2" fill="#f26b1d"/>`;
}
function svgStore(){
  let s=`<rect width="100" height="75" fill="#f8fafc"/>`;for(let i=0;i<14;i++)s+=`<path d="M0 ${i*5.5} H100" stroke="#e2e8f0" stroke-width=".25"/>`;
  ['#16a34a','#f59e0b','#2563eb','#78716c','#7c3aed'].forEach((c,i)=>{const x=6+i*18;s+=`<rect x="${x}" y="8" width="5" height="34" fill="${c}" opacity=".85"/><rect x="${x+7}" y="8" width="5" height="34" fill="${c}" opacity=".6"/>`;for(let k=0;k<6;k++)s+=`<rect x="${x+.6}" y="${10+k*5.4}" width="3.8" height="3" fill="#fff" opacity=".5"/>`});
  for(let i=0;i<3;i++)s+=`<rect x="${62+i*10}" y="56" width="7" height="4" fill="#475569"/><rect x="${63+i*10}" y="57" width="5" height="1" fill="#22c55e"/>`;
  s+=`<rect x="0" y="50" width="12" height="4" fill="#fde68a" stroke="#d97706" stroke-width=".3"/><rect x="34" y="50" width="12" height="4" fill="#1d4ed8"/><rect x="35" y="51" width="10" height="1" fill="#facc15"/><rect x="88" y="30" width="10" height="4" fill="#fde047" stroke="#16a34a" stroke-width=".3"/>`;
  [[8,62],[30,66],[50,62]].forEach(([x,y])=>s+=`<rect x="${x}" y="${y}" width="6" height="4" fill="none" stroke="#64748b" stroke-width=".5"/><path d="M${x} ${y} l-1.5 -1.5" stroke="#64748b" stroke-width=".5"/><circle cx="${x+1}" cy="${y+5}" r=".7" fill="#334155"/><circle cx="${x+5}" cy="${y+5}" r=".7" fill="#334155"/>`);
  s+=`<rect x="56" y="45" width="9" height="4" rx=".6" fill="#dc2626"/><text x="60.5" y="47.8" font-size="2.2" text-anchor="middle" fill="#fff" font-weight="700">PROMO</text>`;
  return s+`<rect x="14" y="73" width="12" height="2" fill="#f26b1d"/>`;
}
function renderStory(){
  if(!stS().v2d&&init3D()){render3DStory();storyTop();return}
  if(T3)T3.active=false;document.body.classList.remove('s3d');$('#smap').classList.remove('three');
  const s=stS(),M=MAP(),W=M.W||100,H=M.H||75;const X=v=>v/W*100;
  let html=`<svg class="smapbg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none">
   <defs><pattern id="tiles" width="4" height="4" patternUnits="userSpaceOnUse"><rect width="4" height="4" fill="#efece4"/><path d="M4 0H0V4" fill="none" stroke="#e2ded3" stroke-width=".15"/></pattern>
   <pattern id="tiles2" width="3" height="3" patternUnits="userSpaceOnUse"><rect width="3" height="3" fill="#fbfaf6"/><path d="M3 0H0V3" fill="none" stroke="#ece8de" stroke-width=".12"/></pattern></defs>
   ${M.svg()}</svg>`+M.labels();
  M.decor.forEach(d=>{const id=COLL.find(i=>CARDS[i].n===d.card);if(!id)return;
    html+=`<div class="decor" style="left:${X(d.x)}%;top:${d.y/H*100}%;width:${X(d.w)}%;--fc:${FAM[CARDS[id].f].c}">${artSVG(id)}</div>`});
  M.exits.filter(e=>!e.hidden).forEach(e=>{html+=`<div class="exitlab" style="left:${X(e.x)}%;top:${e.y/H*100}%">${e.label} ▸</div>`});
  M.npcs().forEach(n=>{
    let badge='';const d=STORY_DUELS[n.id];
    if(n.id==='ru')badge=Date.now()-(s.ru||0)>30*60*1000?'<b class="nb nb-q">🍽</b>':s.won.richard?'<b class="nb nb-ok">✓</b>':'<b class="nb nb-q">⚔</b>';
    else if(n.id==='cashier')badge='<b class="nb nb-q">🛒</b>';
    else if(n.car||n.id.startsWith('tour')||n.id==='arbitre')badge=badgeFor(n,s);
    else if(n.id==='stag'&&!(s.izly>0))badge='<b class="nb nb-q">💳</b>';
    else if((n.id==='kass'&&!s.kass)||(n.id==='mich'&&!s.mich))badge='<b class="nb nb-q">🎁</b>';
    else if(n.id.startsWith('t:'))badge=s.tw[n.n]?'<b class="nb nb-ok">✓</b>':'<b class="nb nb-q">⚔</b>';
    else if(n.id==='deleg'&&!s.intro)badge='<b class="nb nb-q">!</b>';
    else if(d){if(n.id==='cheffe'&&piecesFound()<4)badge='<b class="nb nb-l">🔒</b>';else badge=s.won[n.id]?'<b class="nb nb-ok">✓</b>':'<b class="nb nb-q">⚔</b>'}
    else if(n.id==='cafet'&&Date.now()-(s.cafe||0)>30*60*1000)badge='<b class="nb nb-q">☕</b>';
    if(n.mach){const cid=COLL.find(i=>CARDS[i].n===n.n);const best=(s.best||{})[n.mach.id];
      html+=`<div class="npc mach" data-npc="${n.id}" style="left:${X(n.x)}%;top:${n.y/H*100}%;--fc:${FAM.PRO.c}">${cid?artSVG(cid):''}<b class="nb ${best?'nb-ok':'nb-q'}">${best?String(best).replace('.',','):'⚙'}</b><span>${n.n}</span><i class="talk">Usiner</i></div>`;return}
    html+=`<div class="npc" data-npc="${n.id}" style="left:${X(n.x)}%;top:${n.y/H*100}%"><svg viewBox="-24 -18 48 74">${npcAvatar(n)}</svg>${badge}<span>${n.n}</span><i class="talk">Parler</i></div>`;
  });
  html+=`<div class="pl" id="pl"><svg viewBox="-24 -18 48 74">${playerAvatar()}</svg></div><div class="ptarget" id="ptarget"></div>`;
  $('#smap').innerHTML=html;sizeMap();storyTop();
  placePlayer();
}
function storyTop(){const s=stS(),M=MAP();
  $('#stitle').textContent=M.name;$('#spts').textContent='⚙️ '+(S.pts||0);$('#s3d').textContent=s.v2d?'3D':'2D';
  const tw=Object.keys(s.tw).length;const pdef=TEACHERS.length;
  $('#spieces').innerHTML=ST.map==='iut'?PIECES.map((p,i)=>`<span class="${['tech','cao','lean','maths'].map(k=>s.won[k])[i]?'got':''}">${'ABCD'[i]}</span>`).join(''):`<span class="tcount">${tw}/${pdef} profs</span>`;
  placePlayer();
}
function npcAvatar(n){if(n.car)return CARSVG;if(n.gift)return GIFTSVG;const h=hsh(n.seed||n.n);return avatar(n.seed,{x:0,y:0,coat:n.coat,helmet:n.helmet,goggles:n.goggles??false,hc:n.hc,hs:n.hs,glasses:n.gl,tie:n.tie,extra:(n.pcap?PCAP:(n.extra||''))+((n.bottle||(CARDS[n.id]&&CARDS[n.id].stu&&CARDS[n.id].stu.nom.startsWith('HENRY')))?BOTTLE2D(n.bottle||'vodka',17,24):''),legs:{p:n.pants||['#1e3a8a','#334155','#3f3f46','#1f2937','#78716c','#0f172a'][h%6],sh:['#111827','#f8fafc','#7c2d12','#334155'][(h>>>4)%4]}})}
function playerAvatar(L){L={...LOOK_DEF,...(L||lookNow())};
  const HS2={6:0,7:5,8:4,9:3,10:0,11:3};const hs=L.hs>5?HS2[L.hs]:L.hs;const hc=L.hatc||L.top;
  let ex='';
  if(L.hat==='cap'||L.hat==='capr')ex+=`<path d="M-11 -4 C-11 -16 11 -16 11 -4Z" fill="${hc}" stroke="#1f2430" stroke-width="1.5"/><path d="${L.hat==='capr'?'M-4 -5 H-17 Q-17 -2 -11 -2 H-4Z':'M4 -5 H17 Q17 -2 11 -2 H4Z'}" fill="${hc}" stroke="#1f2430" stroke-width="1.4"/>`;
  if(L.hat==='fanchon')ex+=`<path d="M-13 -2 C-13 -21 13 -21 13 -2 L8 14 L0 18 L-8 14Z" fill="${hc}" stroke="#1f2430" stroke-width="1.5" opacity=".95"/><circle cy="17" r="2.5" fill="${hc}" stroke="#1f2430"/>`;
  if(L.hat==='headtube')ex+=`<rect x="-12.5" y="-12" width="25" height="6" rx="2" fill="${hc}" stroke="#1f2430" stroke-width="1.3"/>`;
  if(L.hat==='beanie'||L.hat==='bob')ex+=`<path d="M-12 -3 C-12 -19 12 -19 12 -3Z" fill="${hc}" stroke="#1f2430" stroke-width="1.5"/>${L.hat==='beanie'?`<circle cy="-18" r="3" fill="#fff" stroke="#1f2430"/>`:`<rect x="-16" y="-5" width="32" height="3" rx="1.5" fill="${hc}" stroke="#1f2430"/>`}`;
  if(L.hat==='phones')ex+=`<path d="M-12 0 C-12 -18 12 -18 12 0" fill="none" stroke="#1f2430" stroke-width="2.2"/><rect x="-15" y="-3" width="5" height="8" rx="2" fill="#ef4444" stroke="#1f2430" stroke-width="1.2"/><rect x="10" y="-3" width="5" height="8" rx="2" fill="#ef4444" stroke="#1f2430" stroke-width="1.2"/>`;
  if(L.beard===4)ex+=`<path d="M-10 2 C-10 14 10 14 10 2 C6 8 -6 8 -10 2Z" fill="${L.hc}" stroke="#1f2430" stroke-width="1.2"/>`;
  if(L.beard>=2)ex+=`<path d="M-4 5 Q0 3 4 5" stroke="${L.hc}" stroke-width="2.2" fill="none"/>`;
  if(L.beard===3)ex+=`<ellipse cy="10" rx="2.4" ry="2" fill="${L.hc}"/>`;
  if(L.eyewear==='sun')ex+=`<rect x="-9" y="-2" width="7.5" height="5" rx="1.5" fill="#0f172a"/><rect x="1.5" y="-2" width="7.5" height="5" rx="1.5" fill="#0f172a"/><line x1="-2" y1="-1" x2="2" y2="-1" stroke="#0f172a" stroke-width="1.2"/>`;
  if(L.eyewear==='square')ex+=`<rect x="-8.5" y="-2" width="7" height="5.5" fill="rgba(255,255,255,.2)" stroke="#1f2430" stroke-width="1.3"/><rect x="1.5" y="-2" width="7" height="5.5" fill="rgba(255,255,255,.2)" stroke="#1f2430" stroke-width="1.3"/>`;
  return avatar('Joueur GMP',{x:0,y:0,coat:L.top,skin:SKINS[L.skin]||SKINS[0],hs,hc:L.hc,goggles:L.eyewear==='goggles',glasses:L.eyewear==='round',helmet:L.hat==='helmet',extra:ex,legs:{p:L.pants,sh:L.shoes}})}
let ZOOM=null;
function sizeMap(){if(on3D()){resize3D();return}const sm=$('#smap'),sw=$('#story .swrap');if(!sm||!sw)return;if(ZOOM==null)ZOOM=innerWidth<640?2.4:1.5;
  const W=(ST&&MAP().W)||100;const fit=Math.min(sw.clientWidth-8,(sw.clientHeight-8)*4/3);const u=Math.max(200,fit*ZOOM);const HH=(ST&&MAP().H)||75;const mw=u*W/100,mh=u*HH/100;sm.style.width=mw+'px';sm.style.aspectRatio=W+'/'+HH;sm.style.setProperty('--mwv',u+'px');
  sm.style.marginLeft=mw<sw.clientWidth?((sw.clientWidth-mw)/2)+'px':'0';sm.style.marginTop=mh<sw.clientHeight?((sw.clientHeight-mh)/2)+'px':'0';ST&&(ST.snap=true)}
addEventListener('resize',()=>{if(document.querySelector('#story.on'))sizeMap();else if(T3&&T3.menu)resize3D()});
function placePlayer(){const p=$('#pl');if(!p||!ST)return;const sw=$('#story .swrap'),sm=$('#smap');
  if(sw){const k=ST.snap?1:.12;ST.snap=false;const W=MAP().W||100;const tx=ST.x/W*sm.offsetWidth-sw.clientWidth/2,ty=ST.y/(MAP().H||75)*sm.offsetHeight-sw.clientHeight/2;sw.scrollLeft+=(tx-sw.scrollLeft)*k;sw.scrollTop+=(ty-sw.scrollTop)*k}p.style.left=(ST.x/(MAP().W||100)*100)+'%';p.style.top=(ST.y/(MAP().H||75)*100)+'%';p.classList.toggle('walk',ST.tx!=null||ST.moving);p.classList.toggle('flip',ST.face<0)}
{const _rs=renderStory;renderStory=function(){const r=_rs.apply(this,arguments);try{trackRender()}catch(e){}return r}}
function openStory(){
  const s=stS();
  if(ST&&ST.want)s.map=ST.want;
  const pool=shuffle(STUDENT_IDS);let pi=0;
  const mk=(pts,gog)=>pts.map(([x,y])=>{const id=pool[pi++];const c=CARDS[id];return{id,n:SN(c),x:x+Math.random()*4,y:y+Math.random()*3,coat:GRP_COL[c.stu.g],seed:c.n,goggles:gog}});
  const studs={iut:mk([[10,43],[34,46],[62,42],[86,46]],true),hall:mk([[26,56],[48,18],[72,46],[96,20],[110,54],[30,20],[160,58]],false),store:mk([[50.3,40],[90.3,30],[110.3,52]],false),ru:mk([[27,37],[43,49],[59,37]],false),bk:mk([[60,44],[74,52],[84,36]],false),bourg:mk([[60,26],[36,58]],false),guinguette:mk([[36,30],[44,34],[66,30],[30,60]],false),tournoi:mk([[10,30],[14,40],[88,32],[86,44]],false),mrc:mk([[14,22],[20,26],[86,22],[80,26],[26,52],[66,58]],false)};
  if(!MAPS[s.map])s.map='campus';const p=s.posm[s.map]||MAPS[s.map].start;
  ST={map:s.map,x:p.x,y:p.y,tx:null,ty:null,face:1,studs,near:null,talkTo:null,dlg:null,keys:{},cool:0};
  renderStory();
  if(s.map==='iut'&&!s.intro)setTimeout(()=>{const go=()=>{if(document.querySelector('#story.on'))talk('deleg')};const B=BEATS[0];s.beats=s.beats||{};if(!s.beats.prologue){s.beats.prologue=1;save();cine(B[2],B[3]).then(go)}else if(!document.querySelector('#cine.on'))go()},500);
  if(!ST.raf)loop();
}
function switchMap(to,spawn){
  const s=stS();s.vis=s.vis||{};s.vis[to]=1;s.posm[ST.map]={x:ST.x,y:ST.y};s.map=to;s.posm[to]={...spawn};save();
  const sm=$('#smap');sm.classList.add('fadeout');
  setTimeout(()=>{ST.map=to;ST.x=spawn.x;ST.y=spawn.y;ST.tx=null;ST.cool=1.2;renderStory();sm.classList.remove('fadeout')},250);
}
let lastT=0;
function loop(t=0){
  if(!document.querySelector('#story.on')){ST&&(ST.raf=null);return}
  ST.raf=requestAnimationFrame(loop);
  const dt=Math.min(.05,(t-lastT)/1000||0);lastT=t;
  if(ST.dlg||ST.cine||ST.phone)return;
  ST.cool=Math.max(0,ST.cool-dt);
  let vx=0,vy=0;const k=ST.keys;const ox=ST.x,oy=ST.y;
  const rot3=on3D();if(rot3){if(k.ArrowLeft)YAW+=dt*2.4;if(k.ArrowRight)YAW-=dt*2.4}
  if((!rot3&&k.ArrowLeft)||k.q)vx--;if((!rot3&&k.ArrowRight)||k.d)vx++;if(k.ArrowUp||k.z||k.w)vy--;if(k.ArrowDown||k.s)vy++;
  const FPm=on3D()&&fpMode();const sp=(ST.map==='store'?11:FPm?15:24)*(k.Shift?1.75:1);ST.moving=!!(vx||vy);
  if(vx||vy){ST.tx=null;if(on3D()){const c=Math.cos(YAW),sn=Math.sin(YAW);const wx=vx*c+vy*sn,wz=-vx*sn+vy*c;vx=wx;vy=wz}const l=Math.hypot(vx,vy);ST.x+=vx/l*sp*dt;ST.y+=vy/l*sp*dt;if(vx)ST.face=vx}
  else if(ST.tx!=null){
    const dx=ST.tx-ST.x,dy=ST.ty-ST.y,d=Math.hypot(dx,dy);
    if(d<.6){ST.tx=null;const pt=$('#ptarget');if(pt)pt.classList.remove('on')}
    else{ST.x+=dx/d*Math.min(d,sp*dt);ST.y+=dy/d*Math.min(d,sp*dt);if(Math.abs(dx)>.3)ST.face=Math.sign(dx)}
  }
  ST.x=Math.max(2.5,Math.min((MAP().W||100)-2.5,ST.x));ST.y=Math.max(4,Math.min((MAP().H||75)-2,ST.y));
  if(on3D()&&((T3.solids.length&&hit3(ST.x,ST.y)&&!hit3(ox,oy))||(npcBlock(ST.x,ST.y)&&!npcBlock(ox,oy)))){const nx=ST.x,ny=ST.y;if(!hit3(nx,oy))ST.y=oy;else if(!hit3(ox,ny))ST.x=ox;else{ST.x=ox;ST.y=oy;ST.tx=null}}
  placePlayer();
  if(!ST.cool)for(const e of MAP().exits){if(Math.hypot(e.x-ST.x,(e.y-ST.y)*1.1)<e.r){switchMap(e.to,e.spawn);return}}
  let ex=null;for(const e of MAP().exits){const z=e.zone;if((z&&ST.x>=z[0]-3&&ST.x<=z[0]+z[2]+3&&ST.y>=z[1]-3&&ST.y<=z[1]+z[3]+3)||Math.hypot(e.x-ST.x,(e.y-ST.y)*1.1)<(e.hidden?4:9)){ex=e;break}}
  ST.nearExit=ex;
  const all=MAP().npcs();let near=null,best=6.5;
  all.forEach(n=>{const q=npcP(n);const d=Math.hypot(q.x-ST.x,(q.y-ST.y)*1.1);if(d<best){best=d;near=n.id}});
  if(near!==ST.near){document.querySelectorAll('[data-npc].near').forEach(e=>e.classList.remove('near'));const e=document.querySelector(`#smap [data-npc="${CSS.escape(near||'')}"]`);if(e)e.classList.add('near');ST.near=near}
  if(ST.talkTo&&near===ST.talkTo&&ST.tx==null){const id=ST.talkTo;ST.talkTo=null;talk(id)}
  updateAct();
  if((vx||vy||ST.tx!=null)&&Math.random()<.02){stS().posm[ST.map]={x:ST.x,y:ST.y};save()}
}
const EXIT_NAME={mrc:'la salle de la MRC League',cachee:'la porte dérobée…',hall:"le hall de l'IUT",ru:'le RU',food:'le CarqueFood',theatre:'le théâtre',store:'le Super U',campus:'dehors',iut:'le département GMP',atelier:'la halle techno'};
function updateAct(){
  const b=$('#actBtn');if(!b)return;let t='';
  if(ST.near){const n=findNpc(ST.near);if(n)t=n.mach?`⚙️ Usiner sur ${n.n}`:n.gift?'🎁 Ouvrir le colis':n.id==='cashier'?'🛒 Ouvrir la boutique':`💬 Parler à ${n.n}`}
  else if(ST.nearExit){const e=ST.nearExit;t=`🚪 ${e.to==='campus'?'Sortir':'Entrer dans'} ${EXIT_NAME[e.to]||e.label}`}
  if(b.dataset.t!==t){b.dataset.t=t;b.textContent=t;b.classList.toggle('on',!!t)}
}
function doAct(){if(!ST||ST.dlg)return;if(ST.near){talk(ST.near);return}if(ST.nearExit){const e=ST.nearExit;switchMap(e.to,e.spawn)}}
function mapPoint(e){const r=$('#smap').getBoundingClientRect();return{x:(e.clientX-r.left)/r.width*(MAP().W||100),y:(e.clientY-r.top)/r.height*(MAP().H||75)}}
function moveTo(x,y,talkId){
  ST.tx=x;ST.ty=y;ST.talkTo=talkId||null;
  const t=$('#ptarget');if(!t)return;t.style.left=(x/(MAP().W||100)*100)+'%';t.style.top=(y/(MAP().H||75)*100)+'%';t.classList.remove('on');void t.offsetWidth;t.classList.add('on');
}
const findNpc=id=>MAP().npcs().find(x=>x.id===id);
$('#smap').addEventListener('contextmenu',e=>{e.preventDefault();if(!ST||ST.dlg)return;
  if(on3D()){const p=pick3D(e);if(p&&p.npc)clickNpc3(p.npc);else if(p)moveTo(p.x,p.y);return}
  const n=e.target.closest('.npc');if(n){const o=findNpc(n.dataset.npc);moveTo(o.x,o.y+4,o.id);return}
  const p=mapPoint(e);moveTo(p.x,p.y)});
let FPD=null;
function fpLocked(){return document.pointerLockElement&&document.pointerLockElement.closest&&document.pointerLockElement.closest('#smap')}
document.addEventListener('mousemove',e=>{if(!fpLocked()||!T3||(ST&&(ST.dlg||ST.phone)))return;YAW-=e.movementX*.0026;T3.pitch=Math.max(-.7,Math.min(.55,(T3.pitch||0)-e.movementY*.0022))});
$('#smap').addEventListener('dblclick',e=>{if(!on3D()||!fpMode())return;const c=$('#smap canvas');if(c&&c.requestPointerLock)try{c.requestPointerLock()}catch(_){}});
document.addEventListener('pointerlockchange',()=>{$('#story')&&$('#story').classList.toggle('locked',!!fpLocked())});
function fpCenterPick(){const r=$('#smap').getBoundingClientRect();return pick3D({clientX:r.left+r.width/2,clientY:r.top+r.height/2,target:$('#smap canvas')})}
document.addEventListener('pointermove',e=>{if(!FPD)return;const dx=e.clientX-FPD.x,dy=e.clientY-FPD.y;if(Math.abs(dx)+Math.abs(dy)>5)FPD.m=1;if(FPD.m){YAW-=dx*.0065;T3.pitch=Math.max(-.7,Math.min(.55,(T3.pitch||0)-dy*.004));FPD.x=e.clientX;FPD.y=e.clientY}});
document.addEventListener('pointerup',()=>{if(!FPD)return;const f=FPD;FPD=null;if(!f.m&&T3){const p=pick3D(f.e);if(p&&p.npc)clickNpc3(p.npc);else if(p)moveTo(p.x,p.y)}});
$('#smap').addEventListener('pointerdown',e=>{if(!ST||ST.dlg)return;
  if(on3D()){if(fpLocked()){if(ST.near){doAct();return}const p=fpCenterPick();if(p&&p.npc)clickNpc3(p.npc);else if(p)moveTo(p.x,p.y);return}if(e.target.closest('#lab3 [data-npc]'))return;if(e.button===2)return;if(fpMode()){if(FINE_PTR&&typeof fpFineClick==='function'){fpFineClick(e);return}FPD={x:e.clientX,y:e.clientY,m:0,e};return}const p=pick3D(e);if(p&&p.npc)clickNpc3(p.npc);else if(p)moveTo(p.x,p.y);return}
  const n=e.target.closest('.npc');
  if(n){e.preventDefault();const o=findNpc(n.dataset.npc);if(ST.near===o.id)talk(o.id);else moveTo(o.x,o.y+4,o.id);return}
  if(e.pointerType!=='mouse'){const p=mapPoint(e);moveTo(p.x,p.y)}
  else if(e.button===0&&!stS().hintSeen&&!fpMode()){toast('Clic droit pour te déplacer');stS().hintSeen=1}
});
document.addEventListener('keydown',e=>{if(!ST||!document.querySelector('#story.on')||ST.phone)return;
  const k=e.key.length===1?e.key.toLowerCase():e.key;
  if(ST.dlg){if(k===' '||k==='Enter'||k==='e'){e.preventDefault();dlgNext()}return}
  if(k==='e'){doAct();return}
  ST.keys[k]=true;if(k.startsWith('Arrow'))e.preventDefault()});
document.addEventListener('keyup',e=>{if(!ST)return;const k=e.key.length===1?e.key.toLowerCase():e.key;ST.keys[k]=false});

/* ---------- dialogues ---------- */
function talk(id){if(id==='gift'){ST.tx=null;takeGift();return}const n=findNpc(id);if(!n)return;qProg('talk');if(id==='book'){ST.tx=null;openBet();return}if(n.car){ST.tx=null;ST.dlg={n,sc:megScript(),i:0};showDlg();return}if(n.mach){ST.tx=null;openMachining(n.mach);return}if(id==='cashier'){ST.tx=null;openShop();return}ST.dlg={n,sc:npcScript(id),i:0};ST.tx=null;showDlg()}
function showDlg(){
  if(document.pointerLockElement)document.exitPointerLock();
  const {n,sc,i}=ST.dlg;const last=i>=sc.lines.length-1;
  const btns=last&&sc.choices?sc.choices.map((c,j)=>`<button class="btn ${j?'':'pri'}" data-ch="${j}" ${c.ok&&!c.ok()?'disabled':''}>${c.t}</button>`).join(''):last&&sc.shop?`<button class="btn" id="dlgNo">Non merci</button><button class="btn pri" id="dlgBuy" ${S.t>=80?'':'disabled'}>Acheter · 80 🎟</button>`:last&&sc.duel?`<button class="btn" id="dlgNo">Plus tard</button><button class="btn pri" id="dlgDuel">${sc.again?'Revanche':'Accepter le duel'} ⚔</button>`:`<button class="btn pri" id="dlgNext">${last?'Fermer':'Suivant ▸'}</button>`;
  $('#dlg').innerHTML=`<div class="dlgbox"><div class="dav" style="--c:${n.coat}"><svg viewBox="-24 -18 48 60">${npcAvatar(n)}</svg></div>
   <div class="dtx"><b>${n.n}</b><p id="dtext"></p><div class="dacts">${btns}</div></div></div>`;
  $('#dlg').classList.add('on');typeText($('#dtext'),sc.lines[i]);
  const nx=$('#dlgNext');if(nx)nx.onclick=dlgNext;
  const no=$('#dlgNo');if(no)no.onclick=closeDlg;
  const by=$('#dlgBuy');if(by)by.onclick=()=>{if(S.t<80)return;S.t-=80;S.free++;save();toast('Booster acheté ! (+1 gratuit)');closeDlg()};
  document.querySelectorAll('#dlg [data-ch]').forEach(b=>b.onclick=()=>{const c=sc.choices[+b.dataset.ch];ST.dlg={n,sc:c.go(),i:0};showDlg()});
  const du=$('#dlgDuel');if(du)du.onclick=()=>{const k=sc.duel;closeDlg();startStoryDuel(k)};
}
let typeTm=null;
function typeText(el,t){clearInterval(typeTm);let i=0;el.textContent='';el.dataset.full=t;el.dataset.done='0';typeTm=setInterval(()=>{i+=2;el.textContent=t.slice(0,i);if(i>=t.length){clearInterval(typeTm);el.dataset.done='1'}},18)}
function dlgNext(){
  if(!ST.dlg)return;
  const el=$('#dtext');if(el&&el.dataset.done==='0'){clearInterval(typeTm);el.textContent=el.dataset.full;el.dataset.done='1';return}
  const {sc}=ST.dlg;
  if(ST.dlg.i<sc.lines.length-1){ST.dlg.i++;showDlg();return}
  if(sc.duel){const k=sc.duel;closeDlg();startStoryDuel(k);return}
  if(sc.shop||sc.choices)return;
  closeDlg();
}
function closeDlg(){if(!ST||!ST.dlg)return;const sc=ST.dlg.sc;ST.dlg=null;$('#dlg').classList.remove('on');if(sc.end){sc.end();sc.end=null;renderStory()}}
function startStoryDuel(k){
  const d=k.startsWith('t:')?teacherDuel(k.slice(2)):STORY_DUELS[k];
  stS().posm[ST.map]={x:ST.x,y:ST.y};save();
  startGame({...d,k:'story',story:k,lvl:''});
}
function storyReward(k){
  const s=stS(),out=[];
  if(k.startsWith('t:')){
    const name=k.slice(2);const first=!s.tw[name];
    if(first){s.tw[name]=1;const cid=COLL.find(id=>CARDS[id].n===name);if(cid){S.col[cid]=(S.col[cid]||0)+1;out.push(`la carte « ${name} »`)}S.free+=1;out.push('1 booster')}
    save();return{first,out};
  }
  if(k.startsWith('tour')){const i=+k.slice(4);s.tour=i+1;const nb=[1,2,4][i];S.free+=nb;out.push(`${nb} booster${nb>1?'s':''}`);
    if(i===2){s.tourWins=(s.tourWins||0)+1;['Trophée du Tournoi des GMP','Tournoi des GMP'].forEach(nm=>{const id=COLL.find(x=>CARDS[x].n===nm);if(id){S.col[id]=(S.col[id]||0)+1;out.push(`« ${nm} »`)}});out.push('le titre de champion')}
    save();return{first:true,out};}
  const d=STORY_DUELS[k],first=!s.won[k];
  if(k==='matys'&&first){const id=COLL.find(i=>CARDS[i].n==='Poster dédicacé');if(id){S.col[id]=(S.col[id]||0)+1;out.push('« Poster dédicacé »')}}
  if(first){
    s.won[k]=1;
    if(d.piece){S.col[d.piece]=(S.col[d.piece]||0)+1;out.push(`la ${CARDS[d.piece].n}`)}
    const cid=COLL.find(id=>CARDS[id].n===d.card);if(cid){S.col[cid]=(S.col[cid]||0)+1;out.push(`la carte « ${d.card} »`)}
    if(TEACHERS.some(t=>t.n===d.card))s.tw[d.card]=1;
    const nb=k==='cheffe'?5:k==='rdm'?3:2;S.free+=nb;out.push(`${nb} boosters`);
    if(k==='cheffe'){['Diplôme du BUT GMP','Animation Puzzle 2026'].forEach(nm=>{const id=COLL.find(i=>CARDS[i].n===nm);if(id){S.col[id]=(S.col[id]||0)+1;out.push(`« ${nm} »`)}})}
  }
  save();return{first,out};
}

