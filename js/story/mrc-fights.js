/* ===== MMA v2 : déplacements en 2D, combinaisons, réactions, chutes, clinch, ralenti, caméra ciné ===== */
/* ================= MMA v3 : animations par images-clés, takedowns à deux, replay ================= */
const RING={x:50,z:30,r:10.2};
const JN=['ax0','ay0','az0','e0','ax1','ay1','az1','e1','lx0','lz0','k0','lx1','lz1','k1','bx','by','bz','py','hx','hy','hz'];
const STANCE={ax0:-1.0,ay0:0,az0:.45,e0:-2.2,ax1:-1.15,ay1:0,az1:-.42,e1:-2.0,lx0:.32,lz0:-.12,k0:.45,lx1:-.38,lz1:.1,k1:.35,bx:.14,by:-.35,bz:0,py:-.12,hx:.12,hy:.32,hz:0};
const CLINCHP={...STANCE,ax0:-1.75,az0:1.0,e0:-2.3,ax1:-1.75,az1:-1.0,e1:-2.3,bx:.38,by:0,hx:.3,hy:0,lx0:.25,k0:.5,lx1:-.15,k1:.45,py:-.12};
const TOPP={...STANCE,py:-1.15,bx:.55,by:0,hy:0,k0:2.1,k1:2.1,lx0:-.45,lx1:-.45,lz0:-.6,lz1:.6,ax0:-.95,az0:.2,e0:-1.4,ax1:-.95,az1:-.2,e1:-1.4,hx:.1};
const BOTP={...STANCE,bx:-1.55,py:.34,by:0,hy:0,lx0:-.75,lx1:-.95,lz0:-.4,lz1:.4,k0:1.3,k1:1.1,ax0:-2.5,az0:.55,e0:-2.05,ax1:-2.5,az1:-.55,e1:-2.05,hx:.3};
const LYP={...STANCE,bx:-1.55,py:.3,by:0,hy:0,lx0:-.5,lx1:-.15,lz0:-.15,lz1:.2,k0:.55,k1:.2,ax0:-.3,az0:-1.1,e0:-.25,ax1:-.1,az1:.95,e1:-.5,hx:-.1,hz:.45};
const ease=s=>s*s*(3-2*s);
function clip(dur,keys,o={}){return{dur,keys,...o}}
const MCL={
 jab:clip(.3,[[0,{}],[.1,{ax1:-1.56,az1:-.06,ay1:.3,e1:-.04,by:-.62,bx:.22,hy:.45,fwd:.35}],[.3,{fwd:.08}]],{imp:.1,arm:1,dmg:5,n:'JAB',zone:'head'}),
 cross:clip(.38,[[0,{}],[.06,{by:-.45}],[.15,{ax0:-1.56,az0:.08,ay0:-.32,e0:-.04,by:.5,bx:.24,lx0:.08,k0:.22,hy:-.3,fwd:.45}],[.38,{fwd:.12}]],{imp:.15,arm:0,dmg:8,n:'DIRECT',zone:'head'}),
 hook:clip(.46,[[0,{}],[.12,{by:-.8,ax1:-1.35,az1:.5,e1:-1.5,py:-.22,k0:.6,k1:.55}],[.23,{by:.55,ax1:-1.52,az1:-.38,e1:-1.55,bz:.08,hy:-.35,fwd:.28}],[.46,{fwd:.1}]],{imp:.23,arm:1,dmg:11,n:'CROCHET',zone:'side',sd:1}),
 rhook:clip(.48,[[0,{}],[.12,{by:.2,ax0:-1.35,az0:-.5,e0:-1.5,py:-.2}],[.24,{by:-1.0,ax0:-1.52,az0:.38,e0:-1.55,bz:-.08,hy:.4,fwd:.3}],[.48,{fwd:.1}]],{imp:.24,arm:0,dmg:12,n:'CROCHET DU DROIT',zone:'side',sd:-1}),
 upper:clip(.44,[[0,{}],[.11,{py:-.42,k0:.85,k1:.8,ax0:-.45,e0:-1.95,by:.12,bx:.28}],[.21,{py:.06,ax0:-2.35,e0:-1.62,az0:.22,by:.48,bx:-.12,hx:-.05,fwd:.32}],[.44,{fwd:.1}]],{imp:.21,arm:0,dmg:12,n:'UPPERCUT',zone:'up'}),
 body:clip(.48,[[0,{}],[.11,{py:-.48,k0:.95,k1:.9,bx:.42,by:-.65,ax1:-.72,az1:.5,e1:-1.4}],[.23,{py:-.48,k0:.95,k1:.9,bx:.48,by:.48,ax1:-.9,az1:-.32,e1:-1.45,fwd:.3}],[.48,{fwd:.1}]],{imp:.23,arm:1,dmg:9,n:'CROCHET AU FOIE',zone:'body'}),
 lowkick:clip(.62,[[0,{}],[.13,{lx0:-.5,lz0:-.62,k0:1.35,by:.42,bz:-.1,ax1:-1.3,az1:-.62,ax0:-.6,az0:-.2,e0:-1.2}],[.29,{lx0:-.45,lz0:-1.18,k0:.12,by:1.08,bz:-.25,bx:-.1,ax0:.42,az0:-.62,e0:-.3,hy:-.6,fwd:.22}],[.44,{lx0:-.3,lz0:-.5,k0:1.1,by:.5,fwd:.15}],[.62,{fwd:.08}]],{imp:.29,dmg:7,n:'LOW KICK',zone:'leg',kick:1}),
 highkick:clip(.76,[[0,{}],[.16,{lx0:-.8,lz0:-.92,k0:1.5,by:.52,bz:-.2,py:.05}],[.35,{lx0:-.35,lz0:-1.98,k0:.08,by:1.32,bz:-.56,bx:-.26,ax0:.62,az0:-.82,e0:-.2,ax1:-1.5,az1:-.5,hy:-.8,fwd:.25}],[.52,{lx0:-.5,lz0:-.8,k0:1.4,by:.6,fwd:.2}],[.76,{fwd:.1}]],{imp:.35,dmg:16,n:'HIGH KICK',zone:'side',kick:1,sd:-1}),
 knee:clip(.46,[[0,{}],[.1,{lx0:.45,k0:.6}],[.22,{lx0:-1.65,k0:1.95,bx:-.05,py:.1}],[.46,{}]],{imp:.22,dmg:10,n:'GENOU',zone:'body',kick:1}),
 teep:clip(.6,[[0,{}],[.13,{lx1:-1.3,k1:1.7,lz1:0,bx:-.12,by:-.1,py:.05,ax0:-1.0,ax1:-1.1}],[.26,{lx1:-1.55,k1:.12,bx:-.32,by:-.1,ax0:-.9,ax1:-.9,e0:-2.2,e1:-2.1,fwd:.3}],[.44,{lx1:-.8,k1:1.1,bx:-.1,fwd:.2}],[.6,{fwd:.12}]],{imp:.26,dmg:7,n:'TEEP',zone:'body',kick:1}),
 bodykick:clip(.7,[[0,{}],[.15,{lx0:-.7,lz0:-.75,k0:1.45,by:.5,bz:-.15}],[.32,{lx0:-.45,lz0:-1.5,k0:.1,by:1.2,bz:-.4,bx:-.18,ax0:.5,az0:-.7,e0:-.25,ax1:-1.45,az1:-.5,hy:-.7,fwd:.25}],[.5,{lx0:-.5,lz0:-.7,k0:1.3,by:.55,fwd:.18}],[.7,{fwd:.1}]],{imp:.32,dmg:12,n:'KICK AU CORPS',zone:'body',kick:1}),
 overhand:clip(.58,[[0,{}],[.15,{by:.4,ax0:-2.35,az0:-.25,e0:-1.05,bx:.08,py:-.08}],[.31,{by:-.75,ax0:-1.3,az0:.38,e0:-.45,bx:.48,bz:-.16,py:-.36,k0:.65,k1:.75,hy:.32,fwd:.55}],[.58,{fwd:.25}]],{imp:.31,arm:0,dmg:13,n:'OVERHAND',zone:'side',sd:-1}),
 superman:clip(.62,[[0,{}],[.14,{lx0:.95,k0:1.25,py:.45,bx:-.1,by:-.2}],[.33,{lx0:1.15,k0:.45,py:.65,ax0:-1.6,az0:.05,ay0:-.3,e0:-.05,by:.55,bx:.22,hy:-.3,fwd:1.05}],[.62,{fwd:.95}]],{imp:.33,arm:0,dmg:12,n:'SUPERMAN PUNCH',zone:'head'}),
 spinback:clip(.66,[[0,{}],[.12,{by:-1.5,hy:-.9,py:-.12,lx0:-.3,lx1:.3}],[.34,{by:-3.6,hy:-1.2,ax0:-1.45,az0:-1.35,e0:-.15,lx0:.2,lx1:-.2,fwd:.35}],[.52,{by:-5.9,hy:0,fwd:.45}],[.66,{by:-6.633,fwd:.45}]],{imp:.34,arm:0,dmg:13,n:'SPINNING BACK FIST',zone:'side',sd:1,wrap:'by'}),
 calfkick:clip(.5,[[0,{}],[.1,{lx0:-.3,lz0:-.4,k0:1.3,by:.35,bz:-.08,ax1:-1.3,az1:-.6}],[.22,{lx0:-.25,lz0:-.85,k0:.2,by:.85,bz:-.18,bx:-.05,ax0:.3,az0:-.5,e0:-.4,hy:-.4,fwd:.18,py:-.08}],[.36,{lx0:-.2,lz0:-.4,k0:1.0,by:.4,fwd:.12}],[.5,{fwd:.06}]],{imp:.22,dmg:6,n:'CALF KICK',zone:'leg',kick:1}),
 stepElbow:clip(.48,[[0,{}],[.12,{by:.3,ax0:-1.4,az0:-.4,e0:-2.6,lx1:-.6,k1:.7,fwd:.25}],[.24,{by:-.85,ax0:-1.55,az0:1.0,e0:-2.75,bx:.25,hy:.35,bz:-.08,fwd:.55,py:-.15}],[.48,{fwd:.35}]],{imp:.24,arm:0,dmg:12,n:'COUDE',zone:'side',sd:-1}),
 snapKick:clip(.66,[[0,{}],[.15,{lx1:-1.6,k1:1.9,bx:-.15,py:.05,ax0:-1.1,ax1:-1.0}],[.3,{lx1:-2.35,k1:.05,bx:-.42,by:-.1,ax0:-.7,ax1:-.6,e0:-2.0,e1:-2.0,fwd:.22,hx:.1}],[.48,{lx1:-1.1,k1:1.3,bx:-.15,fwd:.15}],[.66,{fwd:.08}]],{imp:.3,dmg:16,n:'FRONT KICK AU VISAGE',zone:'up',kick:1}),
 clUpper:clip(.42,[[0,{}],[.1,{ax0:-.6,e0:-2.0,py:-.25,az0:.3}],[.2,{ax0:-2.2,e0:-1.7,az0:.2,py:-.05,bx:.2}],[.42,{}]],{imp:.2,arm:0,dmg:9,n:'UPPERCUT EN CLINCH',zone:'up'}),
 clElbow:clip(.45,[[0,{}],[.12,{ax0:-1.6,az0:-.3,e0:-2.6,by:.35}],[.24,{ax0:-1.55,az0:.9,e0:-2.7,by:-.6,hy:.3}],[.45,{}]],{imp:.24,arm:0,dmg:11,n:'COUDE EN CLINCH',zone:'side',sd:-1}),
 tripAtt:clip(1.4,[[0,{}],[.25,{lx1:.3,lz1:.4,k1:.4,bx:.45,ax0:-1.6,az0:.7,ax1:-1.6,az1:-.7,e0:-1.2,e1:-1.2,fwd:.3}],[.6,{bx:.9,k0:1.4,k1:1.6,ax0:-1.5,ax1:-1.5,e0:-.8,e1:-.8,fwd:1.6}],[.95,{...TOPP,bx:.8,fwd:2.6}],[1.4,{...TOPP,fwd:3.15}]],{hold:TOPP}),
 tripDef:clip(1.4,[[0,{}],[.25,{bx:.1,lx1:-.6,k1:.2,ax0:-2.3,az0:-.6,ax1:-2.2,az1:.7,e0:-.4,e1:-.5,hx:.3}],[.6,{bx:-.8,py:.3,bz:-.12,k0:.3,k1:.2,lx0:-.9,lx1:-1.1,lz0:-.25,lz1:.25,ax0:-2.4,az0:-.6,e0:-.4,ax1:-2.2,az1:.75,e1:-.5,hx:.45,fwd:-.4}],[.85,{...BOTP,hx:.7,fwd:-.4}],[1.4,{...BOTP,fwd:-.4}]],{hold:BOTP}),
 slAtt:clip(2.3,[[0,{}],[.2,{bx:.42,k0:1.2,k1:1.4,lx0:.5,lx1:-.6,ax0:-.8,az0:.3,e0:-1.5,ax1:-.8,az1:-.3,e1:-1.5,hx:-.25,by:0,hy:0,fwd:.1}],[.45,{bx:.7,by:0,hy:0,lx1:-1.3,k1:1.7,lx0:.2,k0:1.9,ax0:-1.3,az0:.5,e0:-1.1,ax1:-1.5,az1:-.2,e1:-.9,hx:-.5,fwd:1.3}],[.9,{bx:.35,by:0,k0:.5,k1:.6,lx0:.2,lx1:-.3,ax0:-1.0,az0:.6,e0:-1.6,ax1:-1.1,az1:-.5,e1:-1.5,hy:.3,fwd:1.5}],[1.3,{bx:.5,k0:.8,k1:.6,lx0:-.4,lx1:.5,by:.6,ax0:-1.2,ax1:-1.2,e0:-1.4,e1:-1.4,fwd:1.9,side:.3}],[1.65,{bx:1.0,py:-1.2,by:0,hy:0,k0:2.0,k1:2.0,lx0:-.35,lx1:-.35,lz0:-.3,lz1:.3,ax0:-1.6,az0:.35,e0:-.7,ax1:-1.6,az1:-.35,e1:-.7,fwd:3.6,side:.3}],[2.0,{...TOPP,fwd:4.8,side:.1}],[2.3,{...TOPP,fwd:5.5}]],{hold:TOPP}),
 slDef:clip(2.3,[[0,{}],[.45,{}],[.6,{lx1:-1.25,k1:.25,bx:.3,by:0,hy:0,ax0:-1.6,az0:.5,e0:-.7,ax1:-1.6,az1:-.5,e1:-.7,hx:.3,py:.15}],[.9,{lx1:-1.3,k1:.2,bx:.1,by:0,py:.25,ax0:-2.3,az0:-.7,e0:-.3,ax1:-.6,az1:-.9,e1:-.4,fwd:-.2}],[1.15,{lx1:-1.3,k1:.2,bx:.15,by:0,py:.02,ax0:-2.3,az0:-.7,ax1:-.6,az1:-.9,fwd:-.35}],[1.3,{lx1:-1.3,k1:.2,bx:.15,by:0,py:.3,ax0:-2.3,az0:-.7,ax1:-.6,az1:-.9,fwd:-.45}],[1.6,{bx:-.8,py:.3,by:0,bz:.15,k0:.3,k1:.2,lx0:-.9,lx1:-1.2,ax0:-2.4,az0:-.6,e0:-.4,ax1:-2.2,az1:.75,e1:-.5,hx:.45,fwd:-.45}],[1.85,{...BOTP,fwd:-.4}],[2.3,{...BOTP,fwd:-.4}]],{hold:BOTP}),
 feint:clip(.34,[[0,{}],[.1,{ax1:-1.3,e1:-.95,by:-.42,bx:.2,py:-.1,k0:.6,k1:.6,fwd:.14}],[.34,{fwd:.06}]]),
 levelFeint:clip(.5,[[0,{}],[.15,{bx:.5,k0:1.25,k1:1.4,lx0:.5,lx1:-.55,ax0:-.8,ax1:-.8,e0:-1.5,e1:-1.5,hy:0,by:0,fwd:.2}],[.5,{fwd:.1}]]),
 flinch:clip(.4,[[0,{}],[.07,{ax0:-1.6,az0:.55,e0:-2.5,ax1:-1.6,az1:-.55,e1:-2.5,hx:.35,bx:.15,by:0,hy:0,py:-.15,fwd:-.12}],[.4,{fwd:-.15}]]),
 coverUp:clip(1.3,[[0,{}],[.1,{ax0:-1.85,az0:.68,e0:-2.62,ax1:-1.85,az1:-.68,e1:-2.62,hx:.5,bx:.38,py:-.3,k0:.85,k1:.85,by:0,hy:0,fwd:-.25}],[1.1,{ax0:-1.85,az0:.68,e0:-2.62,ax1:-1.85,az1:-.68,e1:-2.62,hx:.5,bx:.4,py:-.32,k0:.9,k1:.9,by:0,hy:0,fwd:-.7}],[1.3,{fwd:-.7}]]),
 slamAtt:clip(1.9,[[0,{}],[.3,{bx:.3,k0:1.1,k1:1.1,py:-.3,ax0:-1.45,az0:.85,e0:-1.5,ax1:-1.45,az1:-.85,e1:-1.5,hx:-.2,by:0,hy:0,fwd:.1}],[.75,{bx:-.12,k0:.15,k1:.15,py:.05,ax0:-2.75,az0:.25,e0:-.7,ax1:-2.75,az1:-.25,e1:-.7,hx:-.45,by:0,hy:0,fwd:.15}],[.95,{bx:-.18,k0:.1,k1:.1,ax0:-2.85,az0:.25,e0:-.6,ax1:-2.85,az1:-.25,e1:-.6,hx:-.5,by:0,hy:0,fwd:.15}],[1.2,{bx:.75,k0:1.0,k1:1.0,ax0:-1.6,az0:.3,e0:-.4,ax1:-1.6,az1:-.3,e1:-.4,hx:-.2,by:0,hy:0,fwd:.7}],[1.35,{...TOPP,bx:1.0,ax0:-1.7,ax1:-1.7,e0:-.3,e1:-.3,fwd:1.2}],[1.9,{...TOPP,fwd:1.6}]],{hold:TOPP}),
 carryDef:clip(1.35,[[0,{}],[.3,{bx:.05,lx0:-.6,lx1:-.6,k0:1.1,k1:1.1,lz0:-.3,lz1:.3,ax0:-2.0,az0:.6,e0:-1.6,ax1:-2.0,az1:-.6,e1:-1.6,hx:.2,by:0,hy:0}],[.9,{bx:0,lx0:-1.0,lx1:-1.0,k0:1.6,k1:1.6,lz0:-.45,lz1:.45,ax0:-2.4,az0:.8,e0:-1.4,ax1:-2.4,az1:-.8,e1:-1.4,hx:.35,by:0,hy:0}],[1.2,{bx:0,lx0:-.7,lx1:-.5,k0:.6,k1:.4,lz0:-.3,lz1:.3,ax0:-2.9,az0:-.8,e0:-.3,ax1:-2.9,az1:.8,e1:-.3,hx:.6,by:0,hy:0}],[1.35,{bx:0,lx0:-.5,lx1:-.4,k0:.4,k1:.3,ax0:-3.0,az0:-1.0,e0:-.2,ax1:-3.0,az1:1.0,e1:-.2,hx:.7,by:0,hy:0}]]),
 suplexAtt:clip(2.4,[[0,{}],[.28,{bx:.25,k0:1.2,k1:1.2,py:-.35,ax0:-1.35,az0:.9,e0:-1.7,ax1:-1.35,az1:-.9,e1:-1.7,hx:-.3,by:0,hy:0}],[.55,{bx:-.55,k0:.4,k1:.4,py:.15,ax0:-1.6,az0:.7,e0:-1.5,ax1:-1.6,az1:-.7,e1:-1.5,hx:-.9,by:0,hy:0}],[.85,{bx:-1.15,k0:.9,k1:.9,lx0:-.5,lx1:-.5,ax0:-2.2,az0:.5,e0:-1.0,ax1:-2.2,az1:-.5,e1:-1.0,hx:-1.0,by:0,hy:0,fwd:-.2}],[1.15,{...BOTP,bx:-1.5,py:.6,lx0:-.6,lx1:-.6,k0:1.6,k1:1.6,ax0:-2.9,ax1:-2.9,e0:-.5,e1:-.5,hx:-.6,fwd:-.4}],[1.5,{...BOTP,fwd:-.5}],[1.9,{bx:-.4,py:-.2,k0:1.8,k1:1.8,lx0:-1.2,lx1:-.6,ax0:-.6,ax1:-.6,by:-.8,fwd:-1.4}],[2.4,{...TOPP,fwd:-2.0}]],{hold:TOPP}),
 thrownDef:clip(1.45,[[0,{}],[.3,{bx:.05,ax0:-2.0,az0:.5,e0:-1.0,ax1:-2.0,az1:-.5,e1:-1.0,hx:.3,by:0,hy:0}],[.7,{bx:0,lx0:-.3,lx1:-.2,k0:.4,k1:.3,ax0:-2.9,az0:-.9,e0:-.3,ax1:-2.7,az1:.9,e1:-.3,hx:.5,by:0,hy:0}],[1.2,{bx:0,lx0:-.4,lx1:.2,k0:.6,k1:.2,lz0:-.2,lz1:.2,ax0:-3.0,az0:-1.2,e0:-.2,ax1:-.5,az1:1.2,e1:-.2,hx:.6,by:0,hy:0}],[1.45,{bx:0,lx0:-.4,lx1:-.3,k0:.3,k1:.3,ax0:-3.0,az0:-1.0,e0:-.2,ax1:-3.0,az1:1.0,e1:-.2,hx:.7,by:0,hy:0}]]),
 spinkick:clip(.82,[[0,{}],[.14,{by:-1.6,hy:-1.0,py:-.1,lx0:-.2,lx1:.25,k1:.6}],[.36,{by:-3.45,hy:-1.4,bx:.55,lx1:1.55,lz1:.05,k1:.1,lx0:-.1,k0:.4,ax0:-.7,ax1:-.7,e0:-1.7,e1:-1.7,hx:-.2,fwd:.35}],[.58,{by:-5.3,hy:-.3,lx1:.45,k1:.9,bx:.2,fwd:.45}],[.82,{by:-6.633,fwd:.45}]],{imp:.36,dmg:16,n:'SPINNING BACK KICK',zone:'body',kick:1,wrap:'by'}),
 switchkick:clip(.82,[[0,{}],[.12,{lx0:-.25,lx1:.35,k1:.45,py:-.14,by:-.65}],[.26,{lx1:-.8,lz1:.92,k1:1.5,by:-.95,bz:.2,py:.05}],[.44,{lx1:-.35,lz1:1.98,k1:.08,by:-1.75,bz:.56,bx:-.26,ax1:.62,az1:.82,e1:-.2,ax0:-1.5,az0:.5,hy:.8,fwd:.25}],[.62,{lx1:-.5,lz1:.8,k1:1.4,by:-.9,fwd:.2}],[.82,{fwd:.1}]],{imp:.44,dmg:16,n:'SWITCH KICK',zone:'side',kick:1,sd:1}),
 spinElbow:clip(.64,[[0,{}],[.12,{by:-1.5,hy:-.9,py:-.12}],[.32,{by:-3.7,hy:-1.1,ax0:-1.5,az0:-1.1,e0:-2.6,py:-.08,fwd:.4}],[.5,{by:-5.9,hy:0,fwd:.45}],[.64,{by:-6.633,fwd:.45}]],{imp:.32,arm:0,dmg:15,n:'SPINNING ELBOW',zone:'side',sd:1,wrap:'by'}),
 flyKnee:clip(.72,[[0,{}],[.16,{k0:1.3,k1:1.2,py:-.4,bx:.25,ax0:-.5,ax1:-.5,fwd:.2}],[.36,{py:1.1,lx1:-1.75,k1:2.1,lx0:.35,k0:1.3,bx:-.15,ax0:-1.9,az0:.6,e0:-1.6,ax1:-1.9,az1:-.6,e1:-1.6,hx:-.2,fwd:1.6}],[.52,{py:.6,lx1:-1.2,k1:1.8,lx0:.2,k0:1.0,fwd:2.1}],[.72,{fwd:2.2}]],{imp:.38,dmg:17,n:'GENOU SAUTÉ',zone:'up',kick:1}),
 guilloDef:clip(2.2,[[0,{}],[.2,{bx:.3,ax0:-1.2,az0:.9,e0:-2.4,ax1:-1.2,az1:-.9,e1:-2.4,hx:.25,k0:.6,k1:.6,by:0,hy:0}],[.6,{bx:-.25,py:-.15,ax0:-.95,az0:1.1,e0:-2.6,ax1:-.95,az1:-1.1,e1:-2.6,hx:.5,k0:.9,k1:.9,by:0,hy:0,fwd:-.4}],[2.2,{bx:-.35,py:-.2,ax0:-.9,az0:1.15,e0:-2.7,ax1:-.9,az1:-1.15,e1:-2.7,hx:.55,k0:1.0,k1:1.0,by:0,hy:0,fwd:-.6}]]),
 guilloAtt:clip(2.2,[[0,{}],[.2,{bx:.9,py:-.6,k0:1.4,k1:1.5,ax0:-1.5,az0:.7,ax1:-1.5,az1:-.7,e0:-1.0,e1:-1.0,hx:-.7,by:0,hy:0,fwd:.6}],[.6,{bx:1.1,py:-.7,k0:1.5,k1:1.5,ax0:-1.3,az0:.9,ax1:-1.3,az1:-.9,e0:-.6,e1:-.6,hx:-.9,by:0,hy:0,fwd:.4}],[1.4,{bx:1.0,py:-.68,k0:1.5,k1:1.5,ax0:-2.0,az0:.5,ax1:-1.0,az1:-.9,e0:-.4,e1:-.6,hx:-.9,by:0,hy:0,fwd:.3}],[2.2,{bx:1.05,py:-.7,k0:1.5,k1:1.5,ax0:-1.1,az0:.9,ax1:-2.1,az1:-.5,e0:-.6,e1:-.4,hx:-.95,by:0,hy:0,fwd:.25}]]),
 scramble:clip(.9,[[0,{}],[.2,{py:.3,bx:-.3,bz:.5,lx0:-1.2,lx1:-.4,k0:1.3,k1:.6,ax0:-2.0,ax1:-1.0,az0:.6,az1:-.6}],[.45,{py:.45,bx:.2,bz:-.5,lx0:-.5,lx1:-1.3,k0:.6,k1:1.4,ax0:-1.0,ax1:-2.0,az0:.6,az1:-.6}],[.7,{py:.2,bz:.2,ax0:-1.6,ax1:-1.6}],[.9,{}]]),
 entWalk:clip(1,[[0,{}],[1,{}]]),
 cageJump:clip(1.0,[[0,{}],[.22,{fwd:-1.25,k0:.9,k1:.9,py:-.2,bx:.15}],[.4,{fwd:-1.4,lx1:-1.7,k1:1.6,py:1.3,lx0:.4,k0:.5,bx:-.1,ax0:-1.2,ax1:-1.2}],[.62,{fwd:1.5,py:.9,lx0:1.0,k0:.9,lx1:.2,k1:.3,ax0:-1.65,az0:.05,e0:-.05,ay0:-.3,ax1:.3,by:.5,bx:.25,hy:-.3}],[.82,{fwd:1.9,py:.1}],[1.0,{fwd:1.9}]],{imp:.62,arm:0,dmg:15,n:'REBOND SUR LA GRILLE',zone:'head'}),
 check:clip(.5,[[0,{}],[.07,{lx1:-.95,lz1:.55,k1:1.35,py:.05,bz:.06}],[.32,{lx1:-.95,lz1:.55,k1:1.35,py:.05,bz:.06}],[.5,{}]]),
 block:clip(.38,[[0,{}],[.06,{ax0:-1.62,az0:.58,e0:-2.55,ax1:-1.62,az1:-.58,e1:-2.55,hx:.38,bx:.32,py:-.2,hy:0}],[.26,{ax0:-1.62,az0:.58,e0:-2.55,ax1:-1.62,az1:-.58,e1:-2.55,hx:.38,bx:.32,py:-.2,hy:0}],[.38,{}]]),
 slipL:clip(.42,[[0,{}],[.12,{bz:.4,by:-.15,py:-.3,k0:.75,k1:.75,hz:.2,side:.38}],[.28,{bz:.4,by:-.15,py:-.3,k0:.75,k1:.75,hz:.2,side:.4}],[.42,{side:.4}]]),
 slipR:clip(.42,[[0,{}],[.12,{bz:-.4,by:-.55,py:-.3,k0:.75,k1:.75,hz:-.2,side:-.38}],[.28,{bz:-.4,by:-.55,py:-.3,k0:.75,k1:.75,hz:-.2,side:-.4}],[.42,{side:-.4}]]),
 roll:clip(.48,[[0,{}],[.16,{py:-.58,k0:1.15,k1:1.1,bx:.48,bz:.32}],[.32,{py:-.36,bz:-.32,bx:.32}],[.48,{}]]),
 rHead:clip(.5,[[0,{}],[.05,{hx:-.98,hz:.12,bx:-.42,ax0:-.85,ax1:-.8,e0:-1.6,e1:-1.5,fwd:-.28}],[.2,{hx:-.25,bx:-.1,fwd:-.58}],[.48,{fwd:-.62}]]),
 rSideP:clip(.58,[[0,{}],[.06,{hz:.98,hy:.88,by:.32,bz:.38,ax0:-.7,ax1:-.7,e0:-1.3,e1:-1.3,side:.22}],[.26,{hz:.25,by:-.15,bz:.1,py:-.16,side:.38,fwd:-.2}],[.58,{side:.42,fwd:-.22}]]),
 rSideN:clip(.58,[[0,{}],[.06,{hz:-.98,hy:-.88,by:-1.05,bz:-.38,ax0:-.7,ax1:-.7,e0:-1.3,e1:-1.3,side:-.22}],[.26,{hz:-.25,by:-.55,bz:-.1,py:-.16,side:-.38,fwd:-.2}],[.58,{side:-.42,fwd:-.22}]]),
 rUp:clip(.55,[[0,{}],[.05,{hx:-1.2,bx:-.55,py:.08,fwd:-.2}],[.25,{hx:-.3,bx:-.15,fwd:-.45}],[.52,{fwd:-.5}]]),
 rBody:clip(.85,[[0,{}],[.08,{bx:.78,py:-.48,k0:1.05,k1:1.05,ax0:-.55,az0:.95,e0:-1.95,ax1:-.55,az1:-.95,e1:-1.95,hx:.32,hy:0,by:-.1,fwd:-.22}],[.48,{bx:.58,py:-.38,k0:.82,k1:.82,ax0:-.6,az0:.9,e0:-1.9,ax1:-.6,az1:-.9,e1:-1.9,hy:0,by:-.1,fwd:-.52}],[.85,{fwd:-.6}]]),
 rLeg:clip(.62,[[0,{}],[.06,{k1:1.35,lz1:.38,lx1:-.1,py:-.38,bz:-.16,side:-.16}],[.3,{k1:.92,py:-.22,bz:-.05,side:-.2}],[.62,{side:-.2}]]),
 stagger:clip(1.15,[[0,{}],[.15,{fwd:-.62,bx:-.22,hx:-.32,k0:.72,k1:.5,py:-.26,bz:.16,ax0:-.7,ax1:-.6}],[.45,{fwd:-1.1,bz:-.22,k0:.4,k1:.95,lx0:.5,lx1:-.1,py:-.32,ax0:-.6,ax1:-.6}],[.8,{fwd:-1.3,bz:.12,py:-.16}],[1.15,{fwd:-1.35}]]),
 kdown:clip(1.15,[[0,{}],[.12,{k0:1.32,k1:1.22,py:-.72,bx:-.22,hx:-.42,ax0:-.4,ax1:-.4,e0:-.6,e1:-.6,az0:-.3,az1:.3,hy:0}],[.45,{k0:1.9,k1:1.72,py:-1.26,bx:-.62,lx0:-1.0,lx1:-1.1,hx:-.32,hy:0,by:0,fwd:-.5}],[.78,{...LYP,fwd:-.9}],[1.15,{...LYP,fwd:-.9}]],{hold:LYP}),
 getup:clip(1.7,[[0,{...LYP}],[.45,{bx:-.55,py:-1.2,by:0,hy:0,k0:1.9,k1:1.9,lx0:-1.2,lx1:-1.3,ax0:.42,az0:-.3,e0:-.1,ax1:.42,az1:.3,e1:-.1,hx:.1}],[.95,{bx:.62,py:-1.42,by:0,hy:0,k0:2.1,k1:1.42,lx0:-.2,lx1:-1.42,ax0:-.8,ax1:-.8,fwd:.05}],[1.35,{...STANCE,bx:.3,py:-.6,k0:1,k1:1}],[1.7,{...STANCE}]],{toStance:1}),
 koFall:clip(1.25,[[0,{}],[.1,{hx:-.62,bx:-.32,k0:.82,k1:.92,py:-.52,ax0:-.3,ax1:-.3,az0:-.42,az1:.42,e0:-.3,e1:-.4,hy:0}],[.55,{bx:-1.02,py:-.52,k0:1.12,k1:.62,by:0,hy:0,fwd:-.8}],[.88,{...LYP,fwd:-1.4}],[1.25,{...LYP,fwd:-1.4}]],{hold:LYP}),
 tdAtt:clip(2.05,[[0,{}],[.2,{bx:.42,by:0,hy:0,k0:1.25,k1:1.45,lx0:.55,lx1:-.62,ax0:-.75,az0:.3,e0:-1.5,ax1:-.75,az1:-.3,e1:-1.5,hx:-.25,fwd:.12}],
   [.45,{bx:.82,by:0,hy:0,lx1:-1.38,k1:1.8,lx0:.18,k0:2.05,lz0:-.1,lz1:.1,ax0:-1.45,az0:.62,e0:-1.0,ax1:-1.45,az1:-.62,e1:-1.0,hx:-.6,fwd:1.35}],
   [.75,{bx:.74,by:0,hy:.15,lx1:-.55,k1:1.15,lx0:-.25,k0:1.05,ax0:-1.3,az0:.95,e0:-1.45,ax1:-1.3,az1:-.95,e1:-1.45,hx:-.5,bz:.06,fwd:1.95}],
   [1.05,{bx:.9,by:0,hy:.25,lx1:.15,k1:.95,lx0:-.65,k0:1.4,ax0:-1.25,az0:1.0,e0:-1.5,ax1:-1.25,az1:-1.0,e1:-1.5,hx:-.45,bz:.12,fwd:2.9}],
   [1.3,{bx:1.12,py:-1.2,by:0,hy:0,k0:2.0,k1:2.0,lx0:-.35,lx1:-.35,lz0:-.3,lz1:.3,ax0:-1.65,az0:.35,e0:-.7,ax1:-1.65,az1:-.35,e1:-.7,hx:-.3,fwd:3.9}],
   [1.6,{...TOPP,bx:.7,ax0:-1.35,e0:-.9,ax1:-1.35,e1:-.9,lz0:-.4,lz1:.4,fwd:4.5}],
   [1.82,{...TOPP,bx:.85,py:-1.0,lz0:-.75,lz1:.75,k0:1.8,k1:1.8,ax0:-1.5,ax1:-1.5,e0:-.6,e1:-.6,fwd:5.0}],[2.05,{...TOPP,fwd:5.5}]],{hold:TOPP}),
 tdDef:clip(2.05,[[0,{}],[.38,{}],[.55,{bx:.4,by:0,hy:0,k0:.7,k1:.7,lx0:.25,lx1:-.2,ax0:-1.55,az0:.5,e0:-.75,ax1:-1.55,az1:-.5,e1:-.75,hx:.35}],
   [.8,{bx:.12,by:0,hy:0,k0:.35,k1:.35,lx0:-.15,lx1:-.35,ax0:-1.7,az0:.35,e0:-.6,ax1:-1.7,az1:-.35,e1:-.6,hx:.2,fwd:-.3}],
   [1.05,{bx:-.75,py:.3,by:0,hy:0,bz:.1,k0:.35,k1:.2,lx0:-.95,lx1:-.6,lz0:-.25,lz1:.25,ax0:-2.4,az0:-.6,e0:-.4,ax1:-2.2,az1:.75,e1:-.5,hx:.45,fwd:-.45}],
   [1.3,{...BOTP,hx:.7,ax0:-2.9,az0:-.9,ax1:-2.9,az1:.9,e0:-.3,e1:-.3,fwd:-.4}],[1.55,{...BOTP,fwd:-.4}],[2.05,{...BOTP,lx0:-.35,lx1:-.4,lz0:-.6,lz1:.6,k0:1.6,k1:1.6,fwd:-.4}]],{hold:BOTP}),
 shootFail:clip(1.6,[[0,{}],[.2,{bx:.42,by:0,hy:0,k0:1.25,k1:1.45,lx0:.55,lx1:-.62,ax0:-.75,az0:.3,e0:-1.5,ax1:-.75,az1:-.3,e1:-1.5,hx:-.25,fwd:.12}],
   [.45,{bx:.82,by:0,hy:0,lx1:-1.38,k1:1.8,lx0:.18,k0:2.05,ax0:-1.45,az0:.62,e0:-1.0,ax1:-1.45,az1:-.62,e1:-1.0,hx:-.6,fwd:1.35}],
   [.75,{bx:1.0,py:-1.25,by:0,hy:0,k0:2.1,k1:2.1,lx0:-.3,lx1:-.3,lz0:-.3,lz1:.3,ax0:-1.6,az0:.7,e0:-.8,ax1:-1.6,az1:-.7,e1:-.8,hx:-.4,fwd:1.45}],
   [1.1,{bx:.95,py:-1.2,by:0,hy:0,k0:2.1,k1:2.1,lx0:-.3,lx1:-.3,lz0:-.3,lz1:.3,ax0:-1.3,az0:.4,e0:-.9,ax1:-1.3,az1:-.4,e1:-.9,fwd:1.1}],[1.6,{fwd:.3}]],{toStance:1}),
 sprawl:clip(1.5,[[0,{}],[.36,{}],[.55,{lx0:.12,lx1:.1,lz0:-.35,lz1:.35,k0:.1,k1:.1,bx:1.4,py:.55,by:0,hy:0,ax0:-1.6,az0:.62,e0:-.62,ax1:-1.6,az1:-.62,e1:-.62,fwd:-1.9}],[1.0,{lx0:.12,lx1:.1,lz0:-.35,lz1:.35,k0:.1,k1:.1,bx:1.4,py:.55,by:0,hy:0,ax0:-1.6,az0:.62,e0:-.62,ax1:-1.6,az1:-.62,e1:-.62,fwd:-1.9}],[1.5,{fwd:-1.5}]],{toStance:1}),
 gnpL:clip(.52,[[0,{}],[.16,{bx:.18,py:-1.0,ax1:-2.65,e1:-2.3,az1:-.1}],[.27,{bx:.78,py:-1.2,ax1:-.55,e1:-.35,az1:-.15}],[.52,{}]],{imp:.27,dmg:6,n:'GROUND & POUND',zone:'gnp'}),
 gnpR:clip(.52,[[0,{}],[.16,{bx:.18,py:-1.0,ax0:-2.65,e0:-2.3,az0:.1}],[.27,{bx:.78,py:-1.2,ax0:-.55,e0:-.35,az0:.15}],[.52,{}]],{imp:.27,dmg:6,n:'GROUND & POUND',zone:'gnp'}),
 elbow:clip(.55,[[0,{}],[.18,{bx:.1,py:-.95,ax0:-2.9,e0:-2.6,az0:.4}],[.29,{bx:.85,py:-1.22,ax0:-1.1,e0:-2.5,az0:.6}],[.55,{}]],{imp:.29,dmg:9,n:'COUDE AU SOL',zone:'gnp'}),
 botCover:clip(.4,[[0,{}],[.08,{hz:.35,ax0:-2.7,ax1:-2.7,e0:-2.3,e1:-2.3}],[.4,{}]]),
 subTop:clip(2.6,[[0,{}],[.5,{py:.42,bx:1.42,ax0:-2.52,az0:1.12,e0:-2.32,ax1:-2.52,az1:-1.12,e1:-2.32,lx0:.32,lx1:.32,k0:.3,k1:.3,lz0:-.42,lz1:.42,hx:-.32,fwd:-2.4}],[2.6,{py:.4,bx:1.44,ax0:-2.55,az0:1.15,e0:-2.4,ax1:-2.55,az1:-1.15,e1:-2.4,lx0:.32,lx1:.32,k0:.3,k1:.3,lz0:-.42,lz1:.42,hx:-.32,fwd:-2.4}]]),
 subBot:clip(2.6,[[0,{}],[.5,{ax1:-2.1,az1:-.3,e1:-.4,hz:.3}],[1.1,{ax1:-2.6,az1:-.1,e1:-.2}],[1.3,{ax1:-2.1,az1:-.3,e1:-.4}],[1.5,{ax1:-2.6,az1:-.1,e1:-.2}],[1.7,{ax1:-2.1,az1:-.3,e1:-.4}],[1.9,{ax1:-2.6,az1:-.1,e1:-.2}],[2.6,{ax1:-2.4,e1:-.3}]]),
 escBot:clip(1.5,[[0,{}],[.42,{...BOTP,bx:-.9,py:-.9,k0:1.9,k1:1.9,ax0:.3,az0:-.4,e0:-.1,ax1:-1.5}],[.95,{bx:.52,py:-1.32,by:0,hy:0,k0:2.0,k1:1.22,lx0:-.2,lx1:-1.32,ax0:-.8,ax1:-.8,fwd:-.4}],[1.5,{...STANCE,fwd:-.7}]],{toStance:1}),
 escTop:clip(1.5,[[0,{}],[.5,{...TOPP,py:-1.0,bx:.5,fwd:-.4}],[1.0,{...STANCE,bx:.3,py:-.5,k0:.9,k1:.9,fwd:-1.4}],[1.5,{...STANCE,fwd:-1.6}]],{toStance:1}),
 clinchIn:clip(.55,[[0,{}],[.55,{...CLINCHP,fwd:.95}]],{hold:CLINCHP}),
 clinchOut:clip(.7,[[0,{...CLINCHP}],[.7,{...STANCE,fwd:-1.3}]],{toStance:1}),
 touch:clip(1.6,[[0,{}],[.6,{ax1:-1.52,e1:-.12,az1:-.1,ay1:.25,by:-.55,fwd:.7}],[1.0,{ax1:-1.52,e1:-.12,az1:-.1,ay1:.25,by:-.55,fwd:.7}],[1.6,{fwd:0}]]),
 celebrate:clip(1.3,[[0,{}],[.3,{ax0:-2.95,ax1:-2.95,e0:-.2,e1:-.2,az0:-.32,az1:.32,by:0,hy:0,bx:-.1,k0:.6,k1:.6,py:-.2}],[.5,{ax0:-2.95,ax1:-2.95,e0:-.2,e1:-.2,az0:-.32,az1:.32,by:0,hy:0,bx:-.15,k0:0,k1:0,py:.7}],[.75,{ax0:-2.95,ax1:-2.95,e0:-.2,e1:-.2,az0:-.32,az1:.32,by:0,hy:0,k0:.6,k1:.6,py:-.2}],[1.0,{ax0:-2.95,ax1:-2.95,e0:-.2,e1:-.2,az0:-.32,az1:.32,by:0,hy:0,py:.7,k0:0,k1:0}],[1.3,{ax0:-2.95,ax1:-2.95,e0:-.2,e1:-.2,az0:-.32,az1:.32,by:0,hy:0,py:0,k0:.2,k1:.2}]],{hold:{...STANCE,ax0:-2.95,ax1:-2.95,e0:-.2,e1:-.2,az0:-.32,az1:.32,by:0,hy:0,bx:-.1,py:0,k0:.2,k1:.2}}),
 refWave:clip(1.4,[[0,{}],[.3,{ax0:-2.8,ax1:-2.8,az0:.9,az1:-.9,e0:-.2,e1:-.2}],[.5,{ax0:-2.4,ax1:-2.4,az0:-.3,az1:.3}],[.7,{ax0:-2.8,ax1:-2.8,az0:.9,az1:-.9}],[.9,{ax0:-2.4,ax1:-2.4,az0:-.3,az1:.3}],[1.4,{ax0:-2.8,ax1:-2.8,az0:.9,az1:-.9}]]),
};
function evalClip(C,t,base){const P={},K=C.keys;let i=0;while(i<K.length-2&&t>K[i+1][0])i++;const a=K[i],b=K[Math.min(i+1,K.length-1)];const s=b[0]>a[0]?ease(Math.max(0,Math.min(1,(t-a[0])/(b[0]-a[0])))):1;
  for(const j of JN){const va=a[1][j]??base[j],vb=b[1][j]??base[j];P[j]=va+(vb-va)*s}
  for(const r of ['fwd','side']){const va=a[1][r]??0,vb=b[1][r]??0;P[r]=va+(vb-va)*s}return P}
let _rm=null,_rv=null;
const _fv=typeof THREE!=='undefined'?null:null;let _fV=null;
/* les bras ne rentrent plus dans le torse : on écarte le bras tant que coude / avant-bras / main sont dans l'ellipse du buste */
function armSelfFix(c){if(!c.arms||!c.body)return;const bw=c.bw||1;const v=new THREE.Vector3();
  /* section du corps (ellipse) selon la hauteur : torse, taille, bassin/short */
  const sec=y=>y>3.95?null:y>3.2?[.58*bw,.42*bw]:y>2.6?[.52*bw,.38*bw]:y>1.75?[.66*bw,.45*bw]:null;
  c.body.updateMatrixWorld(true);for(let i=0;i<2;i++){const a=c.arms[i],out=i===0?-1:1;for(let it=0;it<10;it++){a.updateMatrixWorld(true);let worst=0,front=0;
    [[a,0,-.4,0,.13],[c.elbows[i],0,0,0,.12],[c.elbows[i],0,-.37,0,.11],[c.hands[i],0,-.1,0,.11]].forEach(([o,x,y,z,r])=>{v.set(x,y,z);o.localToWorld(v);c.body.worldToLocal(v);const s=sec(v.y);if(!s)return;const e=Math.pow(v.x/(s[0]+r),2)+Math.pow(v.z/(s[1]+r),2);if(e<1&&1-e>worst){worst=1-e;front=v.z}});
    if(worst<=0)break;a.rotation.z+=out*(.05+worst*.3);if(front>.15)a.rotation.x-=.025}}}
function floorClamp(c,y0){if(!_fV)_fV=new THREE.Vector3();c.g.updateMatrixWorld(true);let mn=1e9;const t=(o,x,y,z,r)=>{if(!o)return;_fV.set(x,y,z);o.localToWorld(_fV);mn=Math.min(mn,_fV.y-r)};
  t(c.head,0,.32,0,.38);(c.knees||[]).forEach(k=>{t(k,0,0,0,.17);t(k,0,-.5,0,.16)});(c.legs||[]).forEach(k=>t(k,0,-.5,0,.24));(c.feet||[]).forEach(k=>t(k,0,0,.1,.1));(c.hands||[]).forEach(k=>t(k,0,-.12,0,.11));(c.elbows||[]).forEach(k=>t(k,0,0,0,.12));t(c.body,0,2.4,0,.42);t(c.body,0,3.0,0,.42);t(c.body,0,3.5,0,.42);t(c.body,0,3.85,0,.36);
  const fl=y0+.02;if(mn<fl)c.body.position.y+=(fl-mn)/c.g.scale.y}
function setJ(c,P,k){if(!c.js)c.js={...STANCE};const J=c.js;for(const n of JN)J[n]+=(P[n]-J[n])*k;rigApply(c)}
function rigApply(c){const J=c.js;if(!_rm){_rm=new THREE.Matrix4();_rv=new THREE.Vector3()}
  for(const i of [0,1]){c.arms[i].rotation.set(J['ax'+i],J['ay'+i],J['az'+i]);if(c.elbows)c.elbows[i].rotation.x=J['e'+i];if(c.knees)c.knees[i].rotation.x=J['k'+i]}
  const ab=Math.abs(J.bx),w=ab<.95?0:ab>1.4?1:ease((ab-.95)/.45),iw=1-w;
  c.body.rotation.set(J.bx,J.by,J.bz);
  let drop=0;for(const i of [0,1]){const a=J['lx'+i],kk=J['k'+i],cz=Math.cos(J['lz'+i]);c.legs[i].rotation.x=a-iw*J.bx;c.legs[i].rotation.z=J['lz'+i]-iw*J.bz;drop=Math.max(drop,1.05*Math.cos(a)*cz+.12,(1.05*Math.cos(a)+1.2*Math.cos(a+kk))*cz)}
  _rm.makeRotationFromEuler(c.body.rotation);_rv.set(0,2.3,0).applyMatrix4(_rm);
  c.body.position.set(-_rv.x*iw,(2.3-_rv.y)*iw+iw*(drop-2.3+Math.max(0,J.py))+w*J.py,-_rv.z*iw);
  if(c.head)c.head.rotation.set(J.hx,J.hy,J.hz)}
function play(c,name,o={}){const C=MCL[name];const p=c.g.position;const tgt=o.dir||c.dir||{x:0,z:1};const dn=o.done;c.cl={C,name,ext:o.ext||0,aim:o.aim||null,t:0,rate:o.rate||1,sx:p.x,sz:p.z,ux:tgt.x,uz:tgt.z,imp:o.imp,impDone:false,done:()=>{if(C.hold)c.base=C.hold;else if(C.toStance)c.base=STANCE;dn&&dn()}}}
function snapC(c){const a=[c.g.position.x,c.g.position.y,c.g.position.z,c.g.rotation.y];[0,1].forEach(i=>{a.push(c.arms[i].rotation.x,c.arms[i].rotation.y,c.arms[i].rotation.z,c.elbows[i].rotation.x,c.legs[i].rotation.x,c.legs[i].rotation.z,c.knees[i].rotation.x)});a.push(c.body.rotation.x,c.body.rotation.y,c.body.rotation.z,c.body.position.y,c.head.rotation.x,c.head.rotation.y,c.head.rotation.z);return a}
function restC(c,a){let n=0;c.g.position.set(a[n++],a[n++],a[n++]);c.g.rotation.y=a[n++];[0,1].forEach(i=>{c.arms[i].rotation.set(a[n++],a[n++],a[n++]);c.elbows[i].rotation.x=a[n++];c.legs[i].rotation.x=a[n++];c.legs[i].rotation.z=a[n++];c.knees[i].rotation.x=a[n++]});c.body.rotation.set(a[n++],a[n++],a[n++]);c.body.position.y=a[n++];c.head.rotation.set(a[n++],a[n++],a[n++])}
function pickCombo(st,stam){const g=st.style==='Lutteur',f=st.style==='Frappeur';
  if(Math.random()<(.06+Math.max(0,st.lut-45)/240)*(g?1.9:f?.45:1))return['TD'];
  if(Math.random()<.05&&st.lut>55)return['CLINCH'];
  const r=Math.random();const C=[['jab'],['jab','cross'],['jab','cross','hook'],['cross','hook'],['jab','body'],['lowkick'],['jab','upper'],['hook','rhook'],['jab','jab','cross'],['body','hook'],['cross','lowkick'],['highkick'],['teep'],['bodykick'],['jab','overhand'],['superman'],['spinback'],['jab','cross','bodykick'],['lowkick','overhand'],['teep','cross'],['calfkick'],['jab','calfkick'],['stepElbow'],['snapKick'],['jab','cross','calfkick'],['cross','stepElbow'],['flyKnee'],['jab','flyKnee'],['spinkick'],['switchkick'],['jab','cross','switchkick'],['spinElbow'],['jab','spinElbow']];
  const w=[3,4,2.5,2,1.6,1.8+st.tec/60,1.4,1.2*(f?1.6:1),1.5,1.2,1.2,st.tec>62?1.1:.2,1.4,1.3+st.tec/90,1.2*(f?1.5:1),st.vit>60?.9:.25,st.tec>65?.55:.12,.9,.9,.8,1.3,1.1,.7*(f?1.4:1),st.tec>68?.5:.1,.8,.6,st.vit>66?.45:.12,st.vit>70?.3:.06,st.tec>60?.5:.12,st.tec>55?.7:.2,.5,st.tec>62?.4:.1,.35];let s=w.reduce((a,b)=>a+b,0)*r;for(let i=0;i<C.length;i++){s-=w[i];if(s<=0)return stam<.35?C[i].slice(0,1):C[i]}return['jab']}
const NEUT={...STANCE,ax0:-.05,az0:.12,e0:-.25,ax1:-.05,az1:-.12,e1:-.25,lx0:.05,lz0:-.06,k0:.12,lx1:-.05,lz1:.06,k1:.12,bx:0,by:0,bz:0,py:0,hx:0,hy:0,hz:0};
function lapClip(){const K=[[0,{}]];for(let i=1;i<=12;i++){const s=i%2?1:-1;K.push([i*.2,{ax0:-2.85,ax1:-2.85,az0:-.35,az1:.35,e0:-.3,e1:-.3,lx0:s*.75,lx1:-s*.75,k0:s>0?1.2:.3,k1:s>0?.3:1.2,bx:.15,py:.1,hx:-.2,fwd:i*.55,side:Math.sin(i/12*Math.PI)*1.6}])}K.push([2.7,{fwd:6.6}]);return clip(2.7,K)}
Object.assign(MCL,{
 flex:clip(2.0,[[0,{}],[.35,{ax0:-1.45,az0:-.95,e0:-2.35,ax1:-1.45,az1:.95,e1:-2.35,bx:-.05,k0:.3,k1:.3,hx:-.2,py:-.05}],[1.0,{ax0:-1.5,az0:-1.05,e0:-2.5,ax1:-1.5,az1:1.05,e1:-2.5,bx:-.1,k0:.35,k1:.35,hx:-.3,bz:.06,py:-.08}],[1.6,{ax0:-1.45,az0:-.95,e0:-2.35,ax1:-1.45,az1:.95,e1:-2.35,bx:-.05,k0:.3,k1:.3,hx:-.2,bz:-.06}],[2.0,{}]]),
 roar:clip(1.9,[[0,{}],[.3,{ax0:-.45,az0:-1.05,e0:-1.25,ax1:-.45,az1:1.05,e1:-1.25,bx:-.32,hx:-.6,k0:.55,k1:.55,lx0:.3,lx1:-.3,lz0:-.25,lz1:.25,py:-.15}],[1.5,{ax0:-.5,az0:-1.1,e0:-1.35,ax1:-.5,az1:1.1,e1:-1.35,bx:-.36,hx:-.7,k0:.6,k1:.6,lx0:.3,lx1:-.3,lz0:-.25,lz1:.25,py:-.18}],[1.9,{}]]),
 pound:clip(1.6,[[0,{}],[.2,{ax0:-1.7,az0:.8,e0:-2.2,ax1:-.3,e1:-.5,hx:-.3}],[.32,{ax0:-.95,az0:1.15,e0:-2.4,ax1:-.3,e1:-.5,hx:-.3,bx:.08}],[.52,{ax1:-1.7,az1:-.8,e1:-2.2,ax0:-.3,e0:-.5,hx:-.3}],[.64,{ax1:-.95,az1:-1.15,e1:-2.4,ax0:-.3,e0:-.5,hx:-.3,bx:.08}],[.84,{ax0:-1.7,az0:.8,e0:-2.2,ax1:-.3,e1:-.5,hx:-.3}],[.96,{ax0:-.95,az0:1.15,e0:-2.4,ax1:-.3,e1:-.5,hx:-.3,bx:.08}],[1.25,{ax0:-2.9,ax1:-2.9,az0:-.3,az1:.3,e0:-.2,e1:-.2,hx:-.4}],[1.6,{}]]),
 kneel:clip(3.2,[[0,{}],[.5,{lx1:-1.45,k1:1.55,lx0:.15,k0:2.1,bx:.05,ax0:-2.9,az0:-.3,e0:-.2,ax1:-2.9,az1:.3,e1:-.2,hx:-.45}],[1.7,{lx1:-1.45,k1:1.55,lx0:.15,k0:2.1,bx:.05,ax0:-2.95,az0:-.35,e0:-.2,ax1:-2.95,az1:.35,e1:-.2,hx:-.55}],[2.2,{lx1:-1.45,k1:1.55,lx0:.15,k0:2.1,bx:.55,hx:.45,ax0:-1.25,ax1:-1.25,e0:-2.3,e1:-2.3,az0:.55,az1:-.55}],[2.8,{lx1:-1.45,k1:1.55,lx0:.15,k0:2.1,bx:.55,hx:.45,ax0:-1.25,ax1:-1.25,e0:-2.3,e1:-2.3,az0:.55,az1:-.55}],[3.2,{}]]),
 point:clip(1.8,[[0,{}],[.3,{ax0:-2.3,az0:-.45,e0:-.08,by:.6,hy:.35,ax1:-.6,az1:-.3,e1:-1.4,bx:-.05}],[1.4,{ax0:-2.4,az0:-.5,e0:-.05,by:.65,hy:.4,ax1:-.6,az1:-.3,e1:-1.4,bx:-.08}],[1.8,{}]]),
 backflip:clip(1.3,[[0,{}],[.22,{k0:1.3,k1:1.3,py:-.6,bx:.3,ax0:-.2,ax1:-.2,e0:-.3,e1:-.3}],[.42,{k0:.1,k1:.1,ax0:-2.9,ax1:-2.9,e0:-.1,e1:-.1,bx:-.1}],[.6,{k0:2.2,k1:2.2,lx0:-1.6,lx1:-1.6,ax0:-1.4,ax1:-1.4,e0:-2.0,e1:-2.0,bx:0,hx:.5}],[.84,{k0:1.0,k1:1.0,lx0:-.6,lx1:-.6,ax0:-1.8,ax1:-1.8,e0:-.5,e1:-.5}],[1.0,{k0:1.25,k1:1.25,py:-.5,ax0:-2.9,ax1:-2.9,az0:-.4,az1:.4,e0:-.2,e1:-.2}],[1.3,{}]],{flip:1}),
 lap:lapClip(),
 sad:clip(1.2,[[0,{}],[.6,{ax0:-2.55,az0:.95,e0:-2.45,ax1:-2.55,az1:-.95,e1:-2.45,hx:.45,bx:.1}]],{hold:{...NEUT,ax0:-2.55,az0:.95,e0:-2.45,ax1:-2.55,az1:-.95,e1:-2.45,hx:.45,bx:.1}}),
 armbarBot:clip(2.6,[[0,{}],[.5,{...BOTP,lx0:-1.75,lx1:-1.6,lz0:-.2,lz1:.25,k0:.5,k1:.7,py:.45,ax0:-2.0,az0:.3,e0:-.3,ax1:-2.0,az1:-.3,e1:-.3}],[1.2,{...BOTP,lx0:-1.95,lx1:-1.7,lz0:-.1,lz1:.1,k0:.3,k1:.4,py:.5,bx:-1.5,ax0:-1.6,az0:.35,e0:-.6,ax1:-1.6,az1:-.35,e1:-.6,hx:.2}],[2.6,{...BOTP,lx0:-2.0,lx1:-1.75,lz0:-.1,lz1:.1,k0:.25,k1:.35,py:.52,bx:-1.5,ax0:-1.55,az0:.4,e0:-.7,ax1:-1.55,az1:-.4,e1:-.7,hx:.25}]],{hold:BOTP}),
 armbarTop:clip(2.6,[[0,{}],[.6,{...TOPP,bx:1.05,py:-1.25,ax0:-1.55,az0:.05,e0:-.05,ax1:-.9,e1:-1.5,hx:-.3,fwd:-.6}],[1.4,{...TOPP,bx:1.2,py:-1.3,ax0:-1.5,az0:0,e0:0,ax1:-2.4,az1:-.4,e1:-.6,hx:-.5,fwd:-.65}],[2.6,{...TOPP,bx:1.2,py:-1.3,ax0:-1.5,az0:0,e0:0,ax1:-2.6,az1:-.5,e1:-.4,hx:-.6,fwd:-.65}]]),
});
function spawnCrowd(A,B){const out=[];const pool=shuffle(STUDENT_IDS.filter(id=>id!==A&&id!==B&&CARDS[id]&&CARDS[id].stu));const per=gfxHigh()?2:1;let k=0;
  [[4,1],[74,1]].forEach(([x0])=>{for(let r=0;r<3;r++){const h=.6+r*.5,z=14+r*6+1.25;for(let i=0;i<per;i++){const id=pool[k++];if(!id)return;const c=CARDS[id];const x=x0+2.5+(i+.5)*(17/per)+(Math.random()-.5)*2;
    const o=npcOpts({id,n:SN(c),seed:c.n,coat:GRP_COL[c.stu.g]});o.bag='none';o.lite=1;const ch=makeChar(o);ch.g.traverse(q=>{if(q.isMesh)q.castShadow=false});(ch.smalls||[]).forEach(s=>s.visible=false);ch.g.position.set(x,h,z);ch.g.rotation.y=Math.atan2(RING.x-x,RING.z-z);T3.root.add(ch.g);ch.k=Math.random()*6;ch.ct=0;ch.hy=h;out.push(ch)}}});
  [[0.35],[2.8],[3.5],[5.9]].forEach(([a],i)=>{const id=pool[k++];if(!id||(!gfxHigh()&&i>1))return;const c=CARDS[id];const x=RING.x+Math.cos(a)*13.6,z=RING.z+Math.sin(a)*13.6;const o=npcOpts({id,n:SN(c),seed:c.n,coat:GRP_COL[c.stu.g]});o.bag='none';o.lite=1;const ch=makeChar(o);ch.g.position.set(x,1.38,z);ch.g.rotation.y=Math.atan2(RING.x-x,RING.z-z);T3.root.add(ch.g);ch.k=Math.random()*6;ch.ct=0;ch.hy=1.38;out.push(ch)});
  return out}
function crowdStep(F,dt){if(!F.crowd)return;F.hype=Math.max(0,(F.hype||0)-dt*.5);const mx=(F.ca.g.position.x+F.cb.g.position.x)/2,mz=(F.ca.g.position.z+F.cb.g.position.z)/2;const t=T3.t;
  F.crowd.forEach(c=>{if(F.hype>.2&&c.ct<=0&&Math.random()<dt*2.5*F.hype)c.ct=.5+Math.random()*1.2;c.ct-=dt;
    if(c.ct>0){const j=Math.abs(Math.sin(t*9+c.k));c.body.position.y=j*.32;c.arms[0].rotation.set(-2.75+Math.sin(t*12+c.k)*.25,0,.2);c.arms[1].rotation.set(-2.75+Math.cos(t*12+c.k)*.25,0,-.2);c.elbows.forEach(e=>e.rotation.x=-.3);c.legs.forEach(l=>l.rotation.x=0);c.knees.forEach(k=>k.rotation.x=j*.3)}
    else{c.body.position.y=Math.sin(t*2+c.k)*.03;const pump=Math.sin(t*1.3+c.k)>.92;c.arms[0].rotation.set(pump?-2.2:-.05+Math.sin(t*1.7+c.k)*.05,0,.12);c.arms[1].rotation.set(-.05,0,-.12);c.elbows.forEach(e=>e.rotation.x=pump?-1.2:-.25);c.knees.forEach(k=>k.rotation.x=0)}
    charLife(c,dt,{x:mx,z:mz})})}
function liveFight(A,B,prA,pick,stake,odd){
  if(on3D()&&T3.chars.mrcA&&(T3.chars.mrcA.n.sid!==A||T3.chars.mrcB.n.sid!==B)){MRC=[A,B];T3.force=true;build3D();T3.force=false}
  if(!on3D()||!T3.chars.mrcA||!T3.chars.mrcB)return fightAnim(A,B,prA,pick,stake,odd);
  qProg('bet');closeModal();const win=Math.random()<prA?'a':'b';ST.tx=null;ST.cine=true;document.body.classList.add('cine');
  const ca=T3.chars.mrcA,cb=T3.chars.mrcB;
  [[ca,12,66],[cb,88,66]].forEach(([c,x,z])=>{c.g.position.set(x,0,z);c.lockFace=1;c.g.rotation.set(0,0,0);c.body.rotation.set(0,0,0);c.fighter=1;c.cl=null;c.base=STANCE;c.q=[]});
  const ref=makeChar({seed:'arbitre mrc',coat:'#f8fafc',topT:'polo',pants:'#16181d',pantsT:'jean',shoes:'#111827',hs:10,hc:'#2a1c13'});ref.g.position.set(RING.x,1.4,RING.z-7);T3.root.add(ref.g);ref.base=null;
  T3.fight={A,B,pick,stake,odd,win,prA,hp:{a:100,b:100},stam:{a:1,b:1},st:{a:statsOf(A),b:statsOf(B)},t:0,next:0,ex:0,round:1,rt:0,phase:'entrance',pt:0,ca,cb,ref,fx:[],circ:1,slow:0,cam:{m:'wide',t:0,lock:0},rec:[],ground:null,clinch:null,ent:{who:'a',seg:0,wait:3.1,PA:[[12,66],[30,60],[38.4,44.2],[41.6,38.4],[RING.x-7.2,RING.z+2.5]],PB:[[88,66],[70,60],[61.6,44.2],[58.4,38.4],[RING.x+7.2,RING.z-2.5]]},method:'K.O.',kd:{a:0,b:0},flash:0,sw:{a:0,b:0},mom:0,combo:null,bets:[],stt:{a:{t:0,l:0,td:0,kd:0,sub:0},b:{t:0,l:0,td:0,kd:0,sub:0}}};
  T3.fight.crowd=spawnCrowd(A,B);{const st=id=>statsOf(id)||{ovr:'?',style:''};const rec=id=>{const r=(S.mrcRec||{})[id];return r?`${r.w}V-${r.l}D`:'0V-0D'};const bar=(id,k,l)=>`<span class="fvb"><em>${l}</em><u><s style="width:${st(id)[k]}%"></s></u><b>${st(id)[k]}</b></span>`;
  const side=(id,cls,lab)=>{const c=CARDS[id];return `<div class="fvs-s ${cls}"><div class="fvs-av"><svg viewBox="-24 -18 48 60">${avatar(c.n,{x:0,y:0,coat:cls==='l'?'#dc2626':'#2563eb',goggles:false})}</svg></div><div class="fvs-t"><small>${lab}</small><b>${c.stu.pre}</b><strong style="${c.stu.nom.split('--')[0].length>12?'font-size:clamp(14px,3vw,24px)':''}">${c.stu.nom.split('--')[0]}</strong><div class="fvs-chips"><span class="fvs-ovr">${st(id).ovr}</span><span>${st(id).style}</span><span>${rec(id)}</span></div>${bar(id,'fra','FRA')}${bar(id,'lut','LUT')}${bar(id,'vit','VIT')}</div></div>`};
  const vs=document.createElement('div');const pA=Math.round(prA*100);vs.className='fvs';vs.innerHTML=`<div class="fvs-bg l"></div><div class="fvs-bg r"></div><div class="fvs-crack"></div><div class="fvs-top"><i>MRC LEAGUE</i><span>COMBAT ${(stS().mrcN||0)+1} · 3 ROUNDS · CAGE DU CAMPUS</span></div>${side(A,'l','COIN ROUGE')}<div class="fvs-m"><span>VS</span></div>${side(B,'r','COIN BLEU')}${Array.from({length:16},(_,i)=>`<i class="fvs-sp" style="--a:${i*22.5+Math.random()*10}deg;--d:${90+Math.random()*120}px"></i>`).join('')}<div class="fvs-bot"><div><span>${pA} %</span><em>PRONOSTIC</em><span>${100-pA} %</span></div><div class="fvs-prob"><s style="width:${pA}%"></s></div></div>`;document.body.appendChild(vs);setTimeout(()=>sfx('heavy',1),360);setTimeout(()=>vs.classList.add('out'),3200);setTimeout(()=>vs.remove(),3700);sfx('heavy',.8)}(T3.rimL||[]).forEach(L=>L.intensity=.6);
  const h=document.createElement('div');h.id='fhud';const nm=id=>SN(CARDS[id]),ov=id=>statsOf(id).ovr;
  h.innerHTML=`<div class="fh-top"><div class="fh-p red"><b>${nm(A)} <small>${ov(A)}</small></b><div class="fh-bar"><i id="fhA"></i></div><div class="fh-st"><i id="fsA"></i></div></div><div class="fh-mid"><span id="fhR">ROUND 1 · 0:22</span><span class="fh-mom"><i id="fhMom"></i></span><small>Ton pari : ${nm(pick)} · ${stake} 🎟</small><span class="fh-btns"><button id="fMute">${S.mute?'🔇':'🔊'}</button><button id="fSkip" title="Passer">⏭</button></span></div><div class="fh-p blue"><b><small>${ov(B)}</small> ${nm(B)}</b><div class="fh-bar"><i id="fhB"></i></div><div class="fh-st"><i id="fsB"></i></div></div></div><div class="fh-big" id="fhBig"></div><div class="fh-call" id="fhCall"></div><div class="fh-slow" id="fhSlow"></div><div class="fh-flash" id="fhFlash"></div><div class="fh-lb" id="fhLb"><span>▶ REPLAY</span></div>`;
  h.insertAdjacentHTML('beforeend','<div id="fhCombo" class="fh-combo"></div><div id="fhBet" class="fh-bet"></div>');document.body.appendChild(h);$('#fSkip').onclick=()=>{const F=T3.fight;if(!F||F.done)return;if(F.phase==='entrance'){[[F.ca,RING.x-7.2,RING.z+2.5],[F.cb,RING.x+7.2,RING.z-2.5]].forEach(([c,x,z])=>{c.g.position.set(x,1.4,z);c.wph=null;c.cl=null;c.base=STANCE;c.lockFace=0});F.phase='walkin';F.pt=0;if(T3.entL)T3.entL.intensity=0;F.cam={m:'wide',t:0};return}if(['koHold','replay','ko','decision'].includes(F.phase)){if(!F.loserK){F.loserK=F.win==='a'?'b':'a';F.method=F.method||'décision'}F.done=true;endLiveFight()}else{toast('Tu pourras passer à la fin du combat (célébrations, ralenti)')}};$('#fMute').onclick=()=>{S.mute=!S.mute;save();$('#fMute').textContent=S.mute?'🔇':'🔊'};sfx('crowd',.7);fCall(`${nm(A)} contre ${nm(B)} · 3 rounds`);
}
function fxPop(x,y,z,txt,col){if(!T3)return;const v=new THREE.Vector3(x,y,z).project(T3.cam);const el=document.createElement('div');el.className='fpop';el.textContent=txt;el.style.color=col;
  el.style.left=((v.x*.5+.5)*T3.W)+'px';el.style.top=((-v.y*.5+.5)*T3.H)+'px';const sw=$('#story .swrap');(sw||document.body).appendChild(el);setTimeout(()=>el.remove(),800)}
function sparks(x,y,z,col,n=14,sweat){const F=T3.fight;if(!F)return;for(let i=0;i<n;i++){const s=new THREE.Mesh(geo(sweat?'drop':'spark',()=>new THREE.SphereGeometry(sweat?.05:.08,6,4)),new THREE.MeshBasicMaterial({color:col,transparent:true}));s.position.set(x,y,z);
  s.userData.v=new THREE.Vector3((Math.random()-.5)*6,Math.random()*4.5+.8,(Math.random()-.5)*6);s.userData.l=.6;T3.root.add(s);F.fx.push(s)}
  const ring=new THREE.Mesh(geo('impact',()=>new THREE.RingGeometry(.2,.32,24)),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.85,side:THREE.DoubleSide,depthWrite:false}));ring.position.set(x,y,z);ring.lookAt(T3.cam.position);ring.userData.ring=1;ring.userData.l=.2;ring.userData.grow=6;ring.material.opacity=.42;T3.root.add(ring);F.fx.push(ring)}
function dust(x,z){const F=T3.fight;for(let i=0;i<3;i++){const r=new THREE.Mesh(geo('dust',()=>new THREE.RingGeometry(.4,1,32)),new THREE.MeshBasicMaterial({color:0x9ca3af,transparent:true,opacity:.22,side:THREE.DoubleSide,depthWrite:false}));r.rotation.x=-Math.PI/2;r.position.set(x,1.5,z);r.userData.ring=1;r.userData.l=.5+i*.12;r.userData.grow=7+i*3;T3.root.add(r);F.fx.push(r)}}
function fCall(t){const e=$('#fhCall');if(!e||performance.now()<(fBig.until||0))return;e.textContent=t;e.classList.remove('on');void e.offsetWidth;e.classList.add('on')}
function fBig(t,ko){const b=$('#fhBig');fBig.until=performance.now()+(ko?4000:1300);const fc=$('#fhCall');if(fc)fc.classList.remove('on');if(b){b.textContent=t;b.style.opacity='';b.classList.remove('go');void b.offsetWidth;b.classList.add('go');b.classList.toggle('ko',!!ko);clearTimeout(fBig.tm);if(!ko)fBig.tm=setTimeout(()=>b.classList.remove('go'),1300)}}
function fFlash(red){const f=$('#fhFlash');if(f){f.classList.toggle('red',!!red);f.classList.remove('on');void f.offsetWidth;f.classList.add('on')}}
function fighterNm(F,k){return SN(CARDS[k==='a'?F.A:F.B])}
function fight3D(dt0){
  const F=T3.fight;if(!F)return;
  if(F.phase==='replay')return replayStep(F,dt0);
  if(F.hs>0){F.hs-=dt0;return}
  if(F.slow>0)F.slow-=dt0;const dt=F.slow>0?dt0*.3:dt0;const sl=$('#fhSlow');if(sl)sl.classList.toggle('on',F.slow>0);
  F.t+=dt;F.pt+=dt;const C={a:F.ca,b:F.cb},O={a:'b',b:'a'},y0=1.4;const lose=F.win==='a'?'b':'a';
  F.fx=F.fx.filter(s=>{s.userData.l-=dt;if(s.userData.ring){if(s.userData.l0==null){s.userData.l0=s.userData.l+dt;s.userData.op=s.material.opacity}s.scale.multiplyScalar(1+dt*(s.userData.grow||13));s.material.opacity=Math.max(0,s.userData.op*s.userData.l/s.userData.l0)}else{s.userData.v.y-=14*dt;s.position.addScaledVector(s.userData.v,dt);s.material.opacity=Math.max(0,s.userData.l/.6)}if(s.userData.l<=0){T3.root.remove(s);return false}return true});
  const hud=()=>{F.mom*=.985;const mm=$('#fhMom');if(mm){mm.style.left=(50+F.mom*48)+'%'}if(Math.abs(F.mom)>.85&&F.phase==='fight'&&F.t-(F.momT||0)>8){F.momT=F.t;fCall((F.mom>0?'Le coin rouge':'Le coin bleu')+' domine ce round !')}$('#fhA').style.width=F.hp.a+'%';$('#fhB').style.width=F.hp.b+'%';$('#fsA').style.width=F.stam.a*100+'%';$('#fsB').style.width=F.stam.b*100+'%';const rt=$('#fhR');if(rt&&F.phase==='fight'){const s=Math.max(0,22-F.rt|0);rt.textContent=`ROUND ${F.round} · 0:${String(s).padStart(2,'0')}`;if(s<=10&&F.r10!==F.round){F.r10=F.round;fCall('🔥 10 dernières secondes !');sfx('crowd',1.1)}rt.classList.toggle('hot',s<=10)}};hud();
  const P=k=>C[k].g.position;const dirTo=k=>{const o=P(O[k]),p=P(k);const dx=o.x-p.x,dz=o.z-p.z,L=Math.hypot(dx,dz)||1;return{x:dx/L,z:dz/L,L}};
  /* animation de chaque combattant */
  ['a','b'].forEach(k=>{const c=C[k],d=dirTo(k);c.dir={x:d.x,z:d.z};
    if(!c.lockFace&&F.phase!=='ground'&&!(c.cl&&(c.cl.name==='koFall'||c.cl.name==='kdown')))c.g.rotation.y=lerpAng(c.g.rotation.y,Math.atan2(d.x,d.z),Math.min(1,dt*9));
    let base=c.base||STANCE;if(c.wph!=null&&F.phase==='entrance'){const s=Math.sin(c.wph);base={...NEUT,lx0:s*.42,lx1:-s*.42,k0:.12+Math.max(0,s)*.5,k1:.12+Math.max(0,-s)*.5,ax0:-s*.32,ax1:s*.32,e0:-.45,e1:-.45,py:Math.abs(Math.cos(c.wph))*.06,hx:.05}}
    else if(base===STANCE){base={...STANCE};const b=Math.sin(F.t*7+(k==='a'?0:1.7));base.py+=Math.abs(b)*.07;base.lx0+=b*.06;base.lx1-=b*.06;const lowG=1-F.stam[k];base.ax0+=lowG*.35;base.ax1+=lowG*.35;base.e0+=lowG*.3;base.e1+=lowG*.3;if(c.step){base.lx0+=Math.sin(c.step)*.18;base.lx1-=Math.sin(c.step)*.18}const kk=k==='a'?0:2.3,tt=F.t;const paw=Math.pow(Math.max(0,Math.sin(tt*2.7+kk)),6);base.ax1-=paw*.35;base.e1+=paw*.9;base.hz+=Math.sin(tt*1.7+kk)*.07;base.by+=Math.sin(tt*1.25+kk)*.1;base.hy+=Math.sin(tt*1.25+kk)*.06;const lv=Math.pow(Math.max(0,Math.sin(tt*.63+kk*1.7)),8);base.k0+=lv*.45;base.k1+=lv*.45;base.bx+=lv*.12;base.bz+=Math.sin(tt*.9+kk)*.04}
    let Pz=base,rate=1;
    if(c.cl){const cl=c.cl;cl.t+=dt*(cl.rate||1);Pz=evalClip(cl.C,Math.min(cl.t,cl.C.dur),base);if(cl.aim&&cl.C.imp){const tt=cl.t/cl.C.imp,w=tt<=1?ease(Math.max(0,tt)):Math.max(0,1-(cl.t-cl.C.imp)/(cl.C.dur-cl.C.imp+.001));for(const k in cl.aim)Pz[k]+=cl.aim[k]*w}
      const ef=cl.ext?cl.ext*ease(Math.min(1,cl.t/(cl.C.imp||cl.C.dur))):0;const nx=cl.sx+cl.ux*(Pz.fwd+ef)+cl.uz*Pz.side,nz=cl.sz+cl.uz*(Pz.fwd+ef)-cl.ux*Pz.side;c.g.position.x=nx;c.g.position.z=nz;
      if(cl.C.imp!=null&&!cl.impDone&&cl.t>=cl.C.imp){cl.impDone=true;cl.imp&&cl.imp()}
      if(cl.t>=cl.C.dur){c.cl=null;if(cl.C.wrap&&c.js){if(cl.C.wrapV){c.js[cl.C.wrap]-=cl.C.wrapV;c.g.rotation.y+=cl.C.wrapV}else c.js[cl.C.wrap]+=Math.PI*2;rigApply(c)}if(cl.C.flip)c.g.rotation.x=0;cl.done&&cl.done()}}
    if(F.phase==='fight'||F.phase==='walkin'){const lp=c._lp||{x:c.g.position.x,z:c.g.position.z};const vx=(c.g.position.x-lp.x)/Math.max(dt,1e-3),vz=(c.g.position.z-lp.z)/Math.max(dt,1e-3);const d0=c.dir||{x:0,z:1};const vf=vx*d0.x+vz*d0.z,vl=-vx*d0.z+vz*d0.x;
      c._lf=(c._lf||0)+(Math.max(-1,Math.min(1,vf*.06))-(c._lf||0))*Math.min(1,dt*8);c._ll=(c._ll||0)+(Math.max(-1,Math.min(1,vl*.05))-(c._ll||0))*Math.min(1,dt*8);Pz={...Pz,bx:Pz.bx+c._lf*.22,bz:Pz.bz-c._ll*.16}}
    c._lp={x:c.g.position.x,z:c.g.position.z};if(c.skinM&&F.phase==='fight'){const sw=Math.min(1,(F.round-1)/2+F.rt/60);c.skinM.roughness=.42-sw*.2;if('clearcoat' in c.skinM)c.skinM.clearcoat=.5+sw*.4}if(c.tor){const br=1+Math.sin(F.t*(2+ (1-F.stam[k])*3))*(.012+(1-F.stam[k])*.03);c.tor.scale.z=c.tor.userData.sz0||(c.tor.userData.sz0=c.tor.scale.z);c.tor.scale.z=c.tor.userData.sz0*br}
    if(c.pv&&(c.pv.x||c.pv.z)&&F.phase==='fight'){c.g.position.x+=c.pv.x*dt;c.g.position.z+=c.pv.z*dt;if(c.cl){c.cl.sx+=c.pv.x*dt;c.cl.sz+=c.pv.z*dt}const dm=Math.exp(-dt*6);c.pv.x*=dm;c.pv.z*=dm;if(Math.hypot(c.pv.x,c.pv.z)<.02)c.pv.x=c.pv.z=0}
    setJ(c,Pz,Math.min(1,dt*(c.cl?45:14)));c.g.position.y=F.phase==='entrance'?c.g.position.y+(heightAt(c.g.position.x,c.g.position.z)-c.g.position.y)*Math.min(1,dt*9):y0;
    if(c.hs){const s=c.hs;['x','y','z'].forEach(a=>{s.v[a]+=(-120*s.a[a]-11*s.v[a])*dt;s.a[a]+=s.v[a]*dt});c.head.rotation.x+=s.a.x;c.head.rotation.y+=s.a.y;c.head.rotation.z+=s.a.z;c.body.rotation.x+=s.a.x*.25;c.body.rotation.z+=s.a.z*.3}
    if(c.cl&&c.cl.C.flip){const s=Math.max(0,Math.min(1,(c.cl.t-.28)/.62)),th=-Math.PI*2*ease(s),h=2.1;c.g.rotation.order='YXZ';c.g.rotation.x=th;const ry=c.g.rotation.y;c.g.position.y=y0+h*(1-Math.cos(th))+2.4*Math.sin(Math.PI*s);c.g.position.x-=h*Math.sin(th)*Math.sin(ry);c.g.position.z-=h*Math.sin(th)*Math.cos(ry)}
    else if(F.phase==='entrance')armSelfFix(c);
    else if(F.phase!=='replay'&&!c.carried){if(F.phase!=='ground'||!c.cl)armSelfFix(c);floorClamp(c,y0)}if(c.faceM){c.flush=Math.max(0,(c.flush||0)-dt*2.2);const br=Math.min(.22,(c.bruise||0)/420);c.faceM.emissive.setRGB(c.faceE.r+.5*c.flush+br,c.faceE.g+.02*c.flush,c.faceE.b+.01*c.flush)}
    if(F.phase!=='entrance'&&F.phase!=='replay'&&!c.carried)cageClamp(F,c)});
  if((F.phase==='fight'||F.phase==='walkin')&&!F.clinch&&!F.carry){const pa=C.a.g.position,pb=C.b.g.position;const nTD=c=>!(c.cl&&/^(td|shoot|sprawl|clinch|sl|trip)/.test(c.cl.name));if(nTD(C.a)&&nTD(C.b)){const dx=pb.x-pa.x,dz=pb.z-pa.z,L=Math.hypot(dx,dz)||1;const mn=1.25;if(L<mn){const pu=(mn-L)/2;pa.x-=dx/L*pu;pa.z-=dz/L*pu;pb.x+=dx/L*pu;pb.z+=dz/L*pu;if(C.a.cl){C.a.cl.sx-=dx/L*pu;C.a.cl.sz-=dz/L*pu}if(C.b.cl){C.b.cl.sx+=dx/L*pu;C.b.cl.sz+=dz/L*pu}}}}
  carryStep(F,dt,C,O,y0,lose);driveStep(F,dt,C,O,lose);diveStep(F,dt,C,O,y0);cageTick(dt);if(!F.carry&&!F.drive&&!F.dive)bodyCollide(F,C);
  /* arbitre */
  refStep(F,dt,C,O,y0);crowdStep(F,dt0);
  /* phases */
  if(F.phase==='entrance'){const E=F.ent;E.wait-=dt;const k=E.who,c=C[k],path=k==='a'?E.PA:E.PB;const sp=T3.entL;
    if(E.wait<=0){if(!E.started){E.started=1;fBig((k==='a'?'COIN ROUGE · ':'COIN BLEU · ')+fighterNm(F,k));sfx('crowd',1.3);F.hype=2.2;if(sp){sp.intensity=1.1;sp.color.set(k==='a'?0xff7a6a:0x7aa8ff)}}
      const tg=path[E.seg+1];if(tg){const dx=tg[0]-c.g.position.x,dz=tg[1]-c.g.position.z,L=Math.hypot(dx,dz);const es=(hsh(k==='a'?F.A:F.B)>>>5)%4,spd=[6.8,9.6,4.6,6][es];const v=Math.min(L,dt*spd);c.g.position.x+=dx/L*v;c.g.position.z+=dz/L*v;c.g.rotation.y=lerpAng(c.g.rotation.y,Math.atan2(dx,dz),Math.min(1,dt*8));c.wph=(c.wph||0)+dt*[9.5,14,6.5,8.5][es];if(es===3&&!c.cl&&Math.random()<dt*1.6)play(c,'jab');if(es===1&&Math.random()<dt*.8)sfx('crowd',.6);if(L<.3)E.seg++}
      else if(!E.taunt){E.taunt=1;c.wph=null;c.g.rotation.y=Math.atan2(RING.x-c.g.position.x,RING.z-c.g.position.z);c.base=NEUT;const ry=c.g.rotation.y;play(c,['roar','flex','pound','point','salute','heart','crowdpump','robot'][(hsh(k==='a'?F.A:F.B)>>>3)%8],{dir:{x:Math.sin(ry),z:Math.cos(ry)}});E.tw=2.1;sfx('crowd',1)}
      else{E.tw-=dt;if(E.tw<=0){c.base=STANCE;c.cl=null;if(k==='a'){E.who='b';E.seg=0;E.started=0;E.taunt=0;E.wait=.2}else{F.phase='walkin';F.pt=0;C.a.lockFace=C.b.lockFace=0;if(sp)sp.intensity=0;F.cam={m:'wide',t:0}}}}}
    if(sp){const p=c.g.position;sp.position.set(p.x,16,p.z+3);sp.target.position.set(p.x,0,p.z)}}
  if(F.phase==='walkin'){const go=(k,tx,tz)=>{const c=C[k];const dx=tx-P(k).x,dz=tz-P(k).z,L=Math.hypot(dx,dz);if(L>.15){c.g.position.x+=dx/L*Math.min(L,dt*3.2);c.g.position.z+=dz/L*Math.min(L,dt*3.2);c.step=(c.step||0)+dt*9}};
    if(F.pt<2.2){go('a',RING.x-1.7,RING.z+.4);go('b',RING.x+1.7,RING.z-.4)}
    else if(!F.touched){F.touched=1;play(C.a,'touch');play(C.b,'touch');fCall('Check des gants…')}
    else if(F.pt>4.2){F.phase='fight';F.pt=0;F.rt=0;F.next=F.t+.9;fBig('FIGHT !');sfx('bell');sfx('crowd');F.cam={m:'wide',t:0}}}
  else if(F.phase==='fight'){F.rt+=0;stand(F,dt,C,O,lose);
    if(F.rt>22&&!busy(F)){if(F.round>=3){F.phase='decision';F.pt=0;fBig('DÉCISION DES JUGES',false);sfx('bell')}else{F.phase='break';F.pt=0;fBig('FIN DU ROUND '+F.round);sfx('bell')}}}
  else if(F.phase==='break'){['a','b'].forEach(k=>{const c=C[k],tx=RING.x+(k==='a'?-7:7),tz=RING.z+(k==='a'?2.5:-2.5);const dx=tx-P(k).x,dz=tz-P(k).z,L=Math.hypot(dx,dz);if(L>.2&&!c.cl){c.g.position.x+=dx/L*dt*2.6;c.g.position.z+=dz/L*dt*2.6;c.step=(c.step||0)+dt*8}F.stam[k]=Math.min(1,F.stam[k]+dt*.25);F.hp[k]=Math.min(100,F.hp[k]+dt*1.2)});
    if(!F.brk){F.brk=1;liveBetUI(F);const adv=['Garde les mains hautes !','Travaille le jab, il baisse la garde !','Respire, tu as le temps.','Amène-le au sol !','Tourne à gauche, il est lent !','Lâche les coups, il est cuit !','Méfie-toi de sa droite.','Plus de low kicks !'];setTimeout(()=>{if(T3.fight===F)fCall('Coin rouge : « '+adv[Math.random()*adv.length|0]+' »')},700);setTimeout(()=>{if(T3.fight===F)fCall('Coin bleu : « '+adv[Math.random()*adv.length|0]+' »')},3200)}
    if(F.pt>7){F.brk=0;const b=$('#fhBet');if(b)b.classList.remove('on');F.round++;F.rt=0;F.pt=0;F.phase='fight';F.next=F.t+1;fBig('ROUND '+F.round);sfx('bell')}}
  else if(F.phase==='ground')groundStep(F,dt,C,O,lose);
  else if(F.phase==='decision'){if(F.pt>2.2&&!F.decided){F.decided=1;F.method='décision unanime';F.loserK=lose;F.phase='ko';F.pt=0;fBig(fighterNm(F,F.win)+' GAGNE !',true);sfx('crowd',1.2)}}
  else if(F.phase==='ko'){koStep(F,dt,C,O)}
  if(F.phase!=='replay'&&F.phase!=='ko'&&F.phase!=='decision'){F.rec.push([snapC(F.ca),snapC(F.cb),snapC(F.ref)]);if(F.rec.length>170)F.rec.shift()}
}
function busy(F){return F.ca.cl||F.cb.cl||F.clinch||F.ground}
function stand(F,dt,C,O,lose){F.rt+=dt;
  ['a','b'].forEach(k=>{F.stam[k]=Math.min(1,F.stam[k]+dt*.05)});
  /* jeu de jambes */
  if(!F.clinch){const pa=C.a.g.position,pb=C.b.g.position;const dx=pb.x-pa.x,dz=pb.z-pa.z,L=Math.hypot(dx,dz)||1,ux=dx/L,uz=dz/L;if(Math.random()<dt*.35)F.circ=-F.circ;
    const want=2.6+Math.sin(F.t*.9)*.3;const err=L-want;
    ['a','b'].forEach(k=>{const c=C[k];if(c.cl)return;const s=k==='a'?1:-1;const mv=Math.max(-1,Math.min(1,err))*(err>.8?3.4:1.6)*dt;let mx=ux*mv*s,mz=uz*mv*s;mx+=-uz*F.circ*dt*.9;mz+=ux*F.circ*dt*.9;
      const cx=RING.x-c.g.position.x,cz=RING.z-c.g.position.z;const cd=Math.hypot(cx,cz);if(cd>RING.r*.6){mx+=cx/cd*dt*1.2;mz+=cz/cd*dt*1.2}
      c.g.position.x+=mx;c.g.position.z+=mz;c.step=(c.step||0)+Math.hypot(mx,mz)*14})}
  if(F.t<F.next||busy(F)&&!F.clinch)return;
  if(F.clinch){F.clinch.n++;if(F.clinch.n>(F.clinch.cage?5:3)||Math.random()<.17){F.clinch=null;fCall('L’arbitre les sépare !');play(C.a,'clinchOut');play(C.b,'clinchOut');C.a.base=STANCE;C.b.base=STANCE;C.a.lockFace=C.b.lockFace=0;F.next=F.t+1.1;return}
    if(!F.clinch.cage&&F.clinch.n>=1&&Math.random()<.35){const atk0=Math.random()<(F.win==='a'?.62:.38)?'a':'b';cageDrive(F,atk0,O[atk0],C,O,lose);return}
    const atk=F.clinch.pin&&Math.random()<.75?O[F.clinch.pin]:Math.random()<(F.win==='a'?.6:.4)?'a':'b',df=O[atk];if(F.clinch.n>=2&&Math.random()<.14+(F.st[atk].lut+F.st[atk].phy)/900&&F.hp[df]>0){catchMove(F,atk,df,C,O,lose,['slam','suplex','powerbomb'][Math.random()*3|0]);return}if(F.clinch.n>=2&&Math.random()<.18+F.st[atk].lut/400){clinchTrip(F,atk,df,C,O,lose);return}const cm=['knee','knee','clUpper','clElbow'][Math.random()*4|0];play(C[atk],cm,{...mrcAim(C[atk],C[df],cm,-.5,.6),imp:()=>landHit(F,atk,cm,C,O,lose,0)});F.next=F.t+.7;return}
  {const L1=Math.hypot(C.a.g.position.x-C.b.g.position.x,C.a.g.position.z-C.b.g.position.z);if(L1>3.5){F.next=F.t+.15;return}}
  if(Math.random()<.16&&!F.clinch){const atk0=Math.random()<.5?'a':'b';const fm=Math.random()<.7?'feint':'levelFeint';play(C[atk0],fm);if(Math.random()<.55)setTimeout(()=>{if(T3.fight===F&&!C[O[atk0]].cl)play(C[O[atk0]],'flinch')},90);if(Math.random()<.4)fCall('Feinte…');F.next=F.t+.45+Math.random()*.3;return}
  if(!F.clinch&&Math.random()<.14){const rad=k=>Math.hypot(C[k].g.position.x-RING.x,C[k].g.position.z-RING.z);const k=rad('a')>rad('b')?'a':'b';if(rad(k)>7.6&&rad(O[k])<rad(k)-1.5&&F.st[k].vit>55){fCall(fighterNm(F,k)+' prend appui sur la grille…');setTimeout(()=>{const pa=C[k].g.position;cageShake(pa.x,pa.z,.9);sfx('block',.5)},380);strike(F,k,'cageJump',0,C,O,lose,1);F.next=F.t+1.4;return}}
  F.ex++;const fav=F.win;const atk=Math.random()<(.5+(fav==='a'?1:-1)*(.08+(F.st.a.vit-F.st.b.vit)/700))?'a':'b',df=O[atk];const sa=F.st[atk];
  const combo=pickCombo(sa,F.stam[atk]);
  if(F.hp[df]<42&&!F.kd[df+'f']&&Math.random()<.55){const FL=[['jab','cross','hook','rhook','upper'],['hook','rhook','hook','body','overhand'],['cross','hook','cross','upper','hook']];combo.length=0;combo.push(...FL[Math.random()*3|0]);F.kd[df+'f']=1;setTimeout(()=>{if(T3.fight===F)F.kd[df+'f']=0},6000);
    fBig(fighterNm(F,df).split(' ')[0]+' EST SONNÉ !');sfx('crowd',1.3);F.cam={m:'low',t:0,lock:2.4};setTimeout(()=>{if(T3.fight===F&&F.phase==='fight'&&!C[df].cl)play(C[df],'coverUp')},250)}
  if(combo[0]==='TD')return takedown(F,atk,df,C,O,lose);
  if(combo[0]==='CLINCH'){const L0=Math.hypot(C.a.g.position.x-C.b.g.position.x,C.a.g.position.z-C.b.g.position.z);const ce=Math.max(-.6,Math.min(2,(L0-1.45)/2-.95));F.clinch={n:0};play(C.a,'clinchIn',{ext:ce});play(C.b,'clinchIn',{ext:ce});fCall('Clinch contre le grillage !');F.next=F.t+.9;return}
  const rate=.85+sa.vit/300;let t=0;combo.forEach((mv,i)=>{setTimeout(()=>{if(!T3.fight||T3.fight!==F||F.phase!=='fight'||F.clinch||C[atk].ko)return;strike(F,atk,mv,i,C,O,lose,rate)},t*1000/(F.slow>0?.3:1));t+=MCL[mv].dur/rate*.82});
  F.stam[atk]=Math.max(.15,F.stam[atk]-.045*combo.length);F.next=F.t+t+.35+Math.random()*.8*(100-sa.vit)/50*(1.35-F.stam[atk]);if(combo.length>1)setTimeout(()=>fCall(combo.map(m=>MCL[m].n).join(' – ')),t*500)}
function strike(F,atk,mv,i,C,O,lose,rate){const df=O[atk],att=C[atk],def=C[df],sa=F.st[atk],sd=F.st[df],cl=MCL[mv];
  if(def.cl&&['koFall','kdown','getup'].includes(def.cl.name)||def.base===LYP)return;
  const bias=atk===F.win?.12:-.08;const hitP=.6+(sa.tec-sd.def)/180+bias-i*.04;const hit=Math.random()<hitP;
  sfx('whoosh',.35);
  if(!hit){const slip=Math.random()<sd.vit/(sd.vit+sd.def)&&!cl.kick;setTimeout(()=>{if(!T3.fight||def.cl&&def.cl.name.startsWith('r'))return;play(def,(mv==='lowkick'||mv==='bodykick')&&Math.random()<.65?'check':slip?(cl.sd===-1||mv==='cross'?'slipR':'slipL'):(mv==='hook'||mv==='rhook'||mv==='overhand')&&Math.random()<.4?'roll':'block')},Math.max(0,(cl.imp/rate-.14)*1000));
    play(att,mv,{rate,ext:mrcExt(att,def,mv)*.85,imp:()=>{const p=def.g.position;fxPop(p.x,5.4,p.z,def.cl&&def.cl.name==='check'?'CHECK !':slip?'ESQUIVE':'BLOQUÉ','#93c5fd');sfx('block',.6);
      if(slip&&Math.random()<.35&&sd.tec>55){setTimeout(()=>{if(T3.fight===F&&F.phase==='fight'&&!C[df].cl){fCall('CONTRE !');strike(F,df,Math.random()<.5?'hook':'cross',0,C,O,lose,.95+sd.vit/300)}},120)}}});return}
  play(att,mv,{rate,...mrcAim(att,def,mv),imp:()=>landHit(F,atk,mv,C,O,lose,i)})}
const REACH={jab:2.15,cross:2.1,hook:1.75,rhook:1.75,upper:1.6,body:1.75,lowkick:2.2,highkick:2.4,knee:1.35,flyKnee:1.5,cageJump:2.1,calfkick:2.05,stepElbow:1.45,snapKick:2.35,teep:2.35,bodykick:2.25,overhand:1.95,superman:2.15,spinback:1.85,spinkick:2.3,switchkick:2.4,spinElbow:1.45};
/* visée : avance (ext) + correction de l'angle du bras/jambe et du buste pour que le poing / tibia arrive SUR la cible */
function mrcAim(att,def,mv,lo=-.8,hi=1.8,dir,p1='by'){const C=MCL[mv];if(!C||C.imp==null)return{ext:0};const zone=C.zone||'head';const kick=KLEG[mv];const lim=kick?('lx'+kick[0]):('ax'+(mv==='gnpL'?1:mv==='gnpR'?0:(C.arm??0)));
  const save={...att.js},bp=att.body.position.clone();const P0=evalClip(C,C.imp,att.base||STANCE);const r=att.g.position,u=dir||att.dir||{x:0,z:1};const Tg=mrcTgt(def,zone);
  const err=(dBy,dL)=>{for(const n of JN)att.js[n]=P0[n];att.js[p1]+=dBy;att.js[lim]+=dL;rigApply(att);const E=mrcEff(att,mv);const dx=Tg.x-E.x,dz=Tg.z-E.z;return[dx*u.x+dz*u.z,-dx*u.z+dz*u.x,Tg.y-E.y]};
  let a=0,b=0;for(let it=0;it<3;it++){const e0=err(a,b),h=.05,e1=err(a+h,b),e2=err(a,b+h);const j11=(e1[1]-e0[1])/h,j12=(e2[1]-e0[1])/h,j21=(e1[2]-e0[2])/h,j22=(e2[2]-e0[2])/h;const det=j11*j22-j12*j21;if(Math.abs(det)<1e-4)break;
    const da=(-e0[1]*j22+e0[2]*j12)/det,db=(-e0[2]*j11+e0[1]*j21)/det;a=Math.max(-.6,Math.min(.6,a+da*.9));b=Math.max(-.95,Math.min(.95,b+db*.9))}
  const ef=err(a,b);Object.assign(att.js,save);rigApply(att);att.body.position.copy(bp);
  return{ext:Math.max(lo,Math.min(hi,ef[0]-.06-(P0.fwd||0))),aim:{[p1]:a,[lim]:b}}}
function mrcExt(att,def,mv,lo,hi){return mrcAim(att,def,mv,lo,hi).ext}
const _wv=()=>new THREE.Vector3();
function wpos(o,x,y,z){o.updateWorldMatrix(true,false);return o.localToWorld(_wv().set(x,y,z))}
const KLEG={flyKnee:[1,'knee'],lowkick:[0,'shin'],calfkick:[0,'shin'],bodykick:[0,'shin'],highkick:[0,'shin'],snapKick:[1,'foot'],teep:[1,'foot'],knee:[0,'knee'],switchkick:[1,'shin'],spinkick:[1,'foot']};
function mrcEff(att,mv){const cl=MCL[mv]||{};if(KLEG[mv]){const [l,part]=KLEG[mv];return part==='foot'?wpos(att.feet[l],0,-.05,.15):part==='knee'?wpos(att.knees[l],0,.02,.12):wpos(att.knees[l],0,-.62,0)}
  if(/elbow|Elbow/.test(mv))return wpos(att.elbows[cl.arm??0],0,0,0);const arm=mv==='gnpL'?1:mv==='gnpR'?0:(cl.arm??0);return wpos(att.hands[arm],0,-.16,.02)}
function mrcTgt(def,zone){if(zone==='body')return wpos(def.body,0,3.25,.28);if(zone==='leg')return wpos(def.legs[1],0,-.7,.05);return wpos(def.head,0,.3,.12)}
/* collisions corps à corps : capsules (bassin→cou), têtes, et poings / tibias / coudes qui ne traversent plus l'adversaire */
function segSeg(p1,q1,p2,q2){const d1=q1.clone().sub(p1),d2=q2.clone().sub(p2),r=p1.clone().sub(p2);const a=d1.dot(d1),e=d2.dot(d2),f=d2.dot(r);let s,t;
  if(a<1e-6&&e<1e-6){s=t=0}else if(a<1e-6){s=0;t=Math.max(0,Math.min(1,f/e))}else{const c=d1.dot(r);if(e<1e-6){t=0;s=Math.max(0,Math.min(1,-c/a))}else{const b=d1.dot(d2),den=a*e-b*b;s=den>1e-6?Math.max(0,Math.min(1,(b*f-c*e)/den)):0;t=(b*s+f)/e;if(t<0){t=0;s=Math.max(0,Math.min(1,-c/a))}else if(t>1){t=1;s=Math.max(0,Math.min(1,(b-c)/a))}}}
  const c1=p1.clone().addScaledVector(d1,s),c2=p2.clone().addScaledVector(d2,t);return[c1.distanceTo(c2),c1,c2]}
function capsOf(c){const k=c.g.scale.x;return{h:wpos(c.body,0,2.35,0),n:wpos(c.body,0,3.75,0),hd:wpos(c.head,0,.3,0),k}}
function cageShake(x,z,s){(T3.cageNet||[]).forEach(n=>{const d=Math.hypot(n.x-x,n.z-z);if(d<9)n.v+=s*(1-d/9)*6})}
function cageTick(dt){(T3.cageNet||[]).forEach(n=>{if(!n.a&&!n.v)return;n.v+=(-90*n.a-7*n.v)*dt;n.a+=n.v*dt;if(Math.abs(n.a)<.002&&Math.abs(n.v)<.01){n.a=n.v=0}n.m.position.x=n.x+n.nx*n.a;n.m.position.z=n.z+n.nz*n.a})}
/* tout le corps (tête, mains, pieds, genoux, coudes) reste dans la cage */
function cageClamp(F,c){const pts=[[c.head,0,.3,0],[c.body,0,2.4,0],[c.body,0,3.5,0],...c.hands.map(h=>[h,0,-.1,0]),...c.feet.map(f=>[f,0,0,.1]),...c.knees.map(k=>[k,0,0,0]),...c.elbows.map(e=>[e,0,0,0])];let over=0,nx=0,nz=0;const LIM=10.95;
  for(const [o,x,y,z] of pts){const v=wpos(o,x,y,z);const dx=v.x-RING.x,dz=v.z-RING.z,d=Math.hypot(dx,dz);if(d-LIM>over){over=d-LIM;nx=dx/d;nz=dz/d}}
  if(over>0){c.g.position.x-=nx*over;c.g.position.z-=nz*over;if(c.cl){c.cl.sx-=nx*over;c.cl.sz-=nz*over}const out=c.pv?c.pv.x*nx+c.pv.z*nz:0;
    if(out>1.1&&F.phase==='fight'){c.pv.x-=nx*out*1.55;c.pv.z-=nz*out*1.55;cageShake(c.g.position.x+nx*1.5,c.g.position.z+nz*1.5,out*.35);sfx('block',.6);T3.shake=Math.max(T3.shake||0,.2);if(out>2&&Math.random()<.6)fCall(['Projeté contre la grille !','Il rebondit sur la cage !','La grille tremble !'][Math.random()*3|0])}
    else if(out>.3){c.pv.x-=nx*out;c.pv.z-=nz*out;cageShake(c.g.position.x+nx*1.5,c.g.position.z+nz*1.5,out*.15)}}}
/* prises qui utilisent la cage : on plaque l'adversaire contre la grille */
function cageDrive(F,atk,df,C,O,lose){const att=C[atk],def=C[df];const pa=att.g.position,pd=def.g.position;const dx=pd.x-pa.x,dz=pd.z-pa.z,L=Math.hypot(dx,dz)||1;F.drive={atk,df,u:{x:dx/L,z:dz/L},t:0};F.clinch={n:0,cage:1};att.base=CLINCHP;def.base=CLINCHP;att.lockFace=def.lockFace=1;F.next=F.t+99;
  fCall(`${fighterNm(F,atk)} pousse ${fighterNm(F,df)} contre la grille !`);sfx('whoosh');F.cam={m:'tdSide',t:0,lock:1.6,u:F.drive.u}}
function driveStep(F,dt,C,O,lose){const D=F.drive;if(!D)return;const att=C[D.atk],def=C[D.df],u=D.u;D.t+=dt;const pd=def.g.position;const v=dt*8.5;pd.x+=u.x*v;pd.z+=u.z*v;att.g.position.x=pd.x-u.x*1.5;att.g.position.z=pd.z-u.z*1.5;
  att.g.rotation.y=Math.atan2(u.x,u.z);def.g.rotation.y=Math.atan2(-u.x,-u.z);const r=Math.hypot(pd.x-RING.x,pd.z-RING.z);
  if(r>9.9||D.t>1.4){F.drive=null;cageShake(pd.x+u.x*1.5,pd.z+u.z*1.5,1.4);sfx('heavy');sfx('block');T3.shake=.5;F.hype=2;fBig('CONTRE LA GRILLE !');F.hp[D.df]=Math.max(D.df===lose?0:12,F.hp[D.df]-7);if(def.hs)def.hs.v.x-=8;F.slow=.35;
    if(F.hp[D.df]<=0){finishFight(F,D.df,'TKO',C,O);return}F.clinch={n:0,cage:1,pin:D.df,u};F.next=F.t+.7}}
function bodyCollide(F,C){if(!(F.phase==='fight'||F.phase==='walkin'||F.phase==='ground'))return;const A=C.a,B=C.b;const tdA=c=>c.cl&&/^(td|shoot|sprawl|sl|trip)/.test(c.cl.name);
  const gr=F.phase==='ground'||tdA(A)||tdA(B),cl=!!F.clinch;const rT=(gr?.3:cl?.36:.42),rH=(gr?.24:cl?.28:.31);for(let pass=0;pass<2;pass++){const a=capsOf(A),b=capsOf(B);let push=new THREE.Vector3(),pen=0;
  const test=(p1,q1,ra,p2,q2,rb)=>{const [d,c1,c2]=segSeg(p1,q1,p2,q2);const pp=(ra+rb)*a.k-d;if(pp>pen){pen=pp;push.copy(c2).sub(c1);push.y=0;if(push.lengthSq()<1e-6){push.set(B.g.position.x-A.g.position.x,0,B.g.position.z-A.g.position.z)}push.normalize()}};
  test(a.h,a.n,rT,b.h,b.n,rT);test(a.hd,a.hd,rH,b.h,b.n,rT);test(a.h,a.n,rT,b.hd,b.hd,rH);test(a.hd,a.hd,rH,b.hd,b.hd,rH);
  if(!gr&&!cl){const lim=(X,Y,yc)=>{[...X.hands.map(h=>wpos(h,0,-.12,0)),...X.feet.map(f=>wpos(f,0,0,.1)),...X.elbows.map(e=>wpos(e,0,0,0)),...X.knees.map(e=>wpos(e,0,0,0))].forEach(P=>{const [d,c1,c2]=segSeg(P,P,yc.h,yc.n);const pp=(.3+.08)*a.k-d;const [d2]=segSeg(P,P,yc.hd,yc.hd);const pp2=(.2+.07)*a.k-d2;const q=Math.max(pp,pp2);if(q>pen*1.0&&q>0){pen=q;push.set(Y.g.position.x-X.g.position.x,0,Y.g.position.z-X.g.position.z).normalize();if(X===B)push.negate()}})};lim(A,B,b);lim(B,A,a)}
  if(pen>0){const s=Math.min(pen,.25)*.5;[[A,-1],[B,1]].forEach(([c,sg])=>{const dx=push.x*s*sg,dz=push.z*s*sg;if(gr&&c===A&&F.ground&&F.ground.top==='a')return;c.g.position.x+=dx;c.g.position.z+=dz;if(c.cl){c.cl.sx+=dx;c.cl.sz+=dz}})}}}
function landHit(F,atk,mv,C,O,lose,i){if(T3.fight!==F||(F.phase!=='fight'&&F.phase!=='ground'))return;const df=O[atk],att=C[atk],def=C[df],sa=F.st[atk],sd=F.st[df],cl=MCL[mv];
  const p=def.g.position;const E=mrcEff(att,mv),Tg=mrcTgt(def,cl.zone);const IP=E.clone().lerp(Tg,.35);F.lastD=E.distanceTo(Tg);F.stt[atk].t++;{const thr=cl.kick?1.2:cl.zone==='gnp'?1.15:.95;if(F.lastD>thr&&!F.carry){F.miss=(F.miss||0)+1;fxPop(IP.x,IP.y+.8,IP.z,'DANS LE VIDE','#cbd5e1');sfx('whoosh',.6);if(F.phase==='fight'&&!def.cl&&Math.random()<.5)play(def,Math.random()<.5?'slipL':'slipR');return}}if(window._hitLog){_hitLog.push([mv,+F.lastD.toFixed(2)]);if(F.lastD>2)(window._far=window._far||[]).push([mv,F.phase,def.cl&&def.cl.name,att.cl&&att.cl.name,+Math.hypot(att.g.position.x-p.x,att.g.position.z-p.z).toFixed(2),+E.y.toFixed(2),+Tg.y.toFixed(2)].join(' '))}const hx=IP.x,hz=IP.z,yH=IP.y;
  F.stt[atk].l++;F.mom=Math.max(-1,Math.min(1,F.mom+(atk==='a'?1:-1)*cl.dmg/45));{const cb=F.combo;if(cb&&cb.k===atk&&F.t-cb.t<1.6){cb.n++;cb.t=F.t}else F.combo={k:atk,n:1,t:F.t};const n=F.combo.n,el=$('#fhCombo');if(el&&n>=2){el.className='fh-combo '+(atk==='a'?'red':'blue')+' on';el.textContent='COMBO ×'+n;clearTimeout(el._t);el._t=setTimeout(()=>el.classList.remove('on'),1400);if(n===4)fCall('Quelle série de '+fighterNm(F,atk)+' !');if(n>=4)F.hype=2}}
  let dmg=cl.dmg*(.65+sa.fra/140)*(1.25-sd.phy/220)*(.8+Math.random()*.5)*(.7+.3*F.stam[atk]);const crit=Math.random()<.07+sa.tec/950+(mv==='highkick'||mv==='upper'||mv==='rhook'?.07:0);if(crit)dmg*=1.6;dmg=Math.round(dmg);
  F.hp[df]=df===lose?Math.max(0,F.hp[df]-dmg):Math.max(12,F.hp[df]-dmg);if(df===lose&&F.ex>=30&&cl.zone!=='leg')F.hp[df]=0;F.stam[df]=Math.max(.12,F.stam[df]-(cl.zone==='body'?.14:.04));
  {const u=att.dir,imp=(crit?2.6:cl.dmg>=10?1.7:1.0)*(cl.kick?1.2:1);def.pv={x:(def.pv?def.pv.x:0)+u.x*imp,z:(def.pv?def.pv.z:0)+u.z*imp};const side=cl.sd||0;def.hs=def.hs||{a:{x:0,y:0,z:0},v:{x:0,y:0,z:0}};const k=crit?1.6:cl.dmg>=10?1.1:.7;
   if(cl.zone==='up'){def.hs.v.x-=9*k}else if(cl.zone==='side'){def.hs.v.y+=side*7*k;def.hs.v.z+=side*6*k}else if(cl.zone==='head'){def.hs.v.x-=7*k;def.hs.v.y+=(Math.random()-.5)*3}else if(cl.zone==='body'){def.hs.v.x+=4*k}else if(cl.zone==='gnp'){def.hs.v.z+=(Math.random()<.5?-1:1)*6*k}att.pv={x:(att.pv?att.pv.x:0)-u.x*.25,z:(att.pv?att.pv.z:0)-u.z*.25}}
  if((crit||cl.dmg>=12)&&F.phase==='fight'&&!(F.slow>0)){F.slow=crit?.75:.45;if(Math.random()<.6)F.cam={m:Math.random()<.5?'low':'ots',t:0,side:atk,lock:crit?1.3:.9}}
  if(F.hp[df]>0&&F.hp[df]<28&&!F.sw[df]&&Math.random()<.5){F.sw[df]=1;setTimeout(()=>{if(T3.fight!==F||F.loserK)return;F.hp[df]=Math.min(100,F.hp[df]+10);F.stam[df]=1;fBig(fighterNm(F,df).split(' ')[0]+' : SECOND SOUFFLE !');sfx('crowd',1.4);F.hype=2.5;if(Math.random()<.6)strike(F,df,['hook','overhand','flyKnee','cross'][Math.random()*4|0],0,C,O,lose,1.15)},700)}
  const heavy=crit||cl.dmg>=10;F.hype=Math.max(F.hype||0,crit?2.5:heavy?1.2:.35);F.hs=crit?.15:heavy?.085:.05;def.flush=crit?1:heavy?.7:.4;def.bruise=(def.bruise||0)+dmg;T3.shake=Math.max(T3.shake||0,crit?.55:heavy?.3:.15);if(heavy)fFlash(true);
  sparks(hx,yH,hz,'#d6ecff',crit?32:heavy?18:10,true);sparks(hx,yH,hz,'#ffffff',crit?10:4,true);fxPop(hx,yH+.9,hz,(crit?'💥 ':'')+cl.n+(crit?' !!':' !'),crit?'#f97316':'#facc15');
  sfx(crit||cl.dmg>=11?'heavy':cl.kick?'kick':'punch');if(crit&&F.phase==='fight'&&Math.random()<.7)setTimeout(()=>fCall(['Énorme !','Il l’a secoué !','Quelle frappe !','Le public est debout !','Ça a fait mal…','Touché, il vacille !'][Math.random()*6|0]),350);Object.values(T3.chars).forEach(c=>{if(!c.fighter&&c.legs&&(crit||Math.random()<.3))c.cheer=.5});
  if(F.phase==='ground'){play(def,'botCover');if(F.hp[df]<=0){finishFight(F,df,'TKO',C,O)}return}
  if(F.hp[df]<=0){finishFight(F,df,'K.O.',C,O,mv);return}
  const dirSide=(cl.sd||1)*(atk==='a'?1:1);
  if(crit&&F.hp[df]<60&&!F.kd[df]&&Math.random()<.65){F.kd[df]=1;F.stt[atk].kd++;play(def,'kdown',{done:()=>{}});F.slow=1.1;fFlash();fBig('AU TAPIS !');sfx('fall');sfx('crowd');F.cam={m:'low',t:0,lock:2.2};T3.shake=.4;
    setTimeout(()=>{if(T3.fight===F&&F.phase==='fight'){play(def,'getup',{done:()=>{def.base=STANCE}});fCall(fighterNm(F,df)+' se relève !')}},2300);F.next=F.t+4.2;return}
  if(crit&&Math.random()<.5){play(def,'stagger');F.slow=.6;fFlash();T3.shake=.3;F.cam={m:'ots',t:0,side:atk,lock:1.2};return}
  if(!F.ground&&!crit&&F.hp[df]>35&&Math.random()<.12+sd.fra/900&&i===0){setTimeout(()=>{if(T3.fight===F&&F.phase==='fight'&&!F.clinch&&!def.ko){fCall('ÉCHANGE !');strike(F,df,['hook','cross','rhook','overhand'][Math.random()*4|0],0,C,O,lose,1+sd.vit/250)}},230)}
  play(def,cl.zone==='head'?'rHead':cl.zone==='up'?'rUp':cl.zone==='body'?'rBody':cl.zone==='leg'?'rLeg':(cl.sd===-1?'rSideN':'rSideP'));if(cl.dmg>=11)T3.shake=.18}
/* prises de catch : la victime est « portée » le long d'une trajectoire (hanches + rotation), puis écrasée au sol */
const CATCH={powerbomb:{dur:1.45,big:'POWERBOMB !',call:n=>`${n} le hisse sur ses épaules… POWERBOMB !`,att:'slamAtt',def:'carryDef',dmg:19,apex:.95,path:[[0,1.25,0,2.07,0],[.35,.95,0,2.25,1.15],[.7,.62,0,3.45,.28],[.95,.6,0,3.75,-.15],[1.2,1.15,0,2.55,-.9],[1.45,1.9,0,.55,-1.5708]]},
 slam:{dur:1.35,big:'SLAM !',call:n=>`${n} le soulève… et l’écrase au sol !`,att:'slamAtt',def:'carryDef',dmg:16,apex:.8,path:[[0,1.25,0,2.07,0],[.35,1.1,0,2.7,.05],[.75,1.0,0,4.4,-.12],[.95,1.1,0,4.6,-.35],[1.18,1.7,0,2.4,-1.05],[1.35,2.05,0,.5,-1.5708]]},
 suplex:{dur:1.45,big:'SUPLEX !',call:n=>`${n} ceinture… SUPLEX par-dessus la tête !`,att:'suplexAtt',def:'thrownDef',dmg:18,apex:.6,path:[[0,1.25,0,2.07,0],[.3,1.0,0,2.5,.1],[.62,.25,.25,4.4,1.25],[.9,-1.2,.55,3.7,2.45],[1.2,-2.2,.85,1.5,3.9],[1.45,-2.45,.95,.5,4.7124]]}};
/* ---------- records de la MRC League ---------- */
function mrcRecord(w,l){if(!S.mrcRec)S.mrcRec={};const W=S.mrcRec[w]||(S.mrcRec[w]={w:0,l:0,s:0,bs:0}),L=S.mrcRec[l]||(S.mrcRec[l]={w:0,l:0,s:0,bs:0});W.w++;W.s++;W.bs=Math.max(W.bs,W.s);L.l++;L.s=0;save();drawRecords()}
function recTop(key,n=6){const R=S.mrcRec||{};return Object.entries(R).filter(([id,r])=>CARDS[id]&&r[key]>0).sort((a,b)=>b[1][key]-a[1][key]||b[1].w-a[1].w).slice(0,n)}
function drawRecords(){if(!T3||!T3.recTex)return;[['w','PLUS DE VICTOIRES','#facc15'],['bs','MEILLEURES SÉRIES','#38bdf8']].forEach(([k,title,col],i)=>{const t=T3.recTex[i];if(!t)return;const cv=t.image,g=cv.getContext('2d');const W=cv.width,H=cv.height;
  const bg=g.createLinearGradient(0,0,0,H);bg.addColorStop(0,'#15121f');bg.addColorStop(1,'#07060b');g.fillStyle=bg;g.fillRect(0,0,W,H);g.strokeStyle=col;g.lineWidth=10;g.strokeRect(8,8,W-16,H-16);
  g.fillStyle=col;g.font='900 58px sans-serif';g.textAlign='center';g.fillText(title,W/2,84);g.fillStyle='rgba(255,255,255,.55)';g.font='700 24px sans-serif';g.fillText(k==='w'?'victoires · défaites':'victoires d’affilée (série en cours)',W/2,120);
  const top=recTop(k);g.textAlign='left';if(!top.length){g.fillStyle='rgba(255,255,255,.6)';g.font='700 36px sans-serif';g.textAlign='center';g.fillText('Aucun combat pour l’instant…',W/2,H/2+30);}
  top.forEach(([id,r],j)=>{const y=180+j*52;g.fillStyle=j===0?col:j<3?'#e5e7eb':'#9ca3af';g.font='900 38px sans-serif';g.fillText((j+1)+'.',60,y);g.font='800 36px sans-serif';g.fillText(SN(CARDS[id]).slice(0,24),120,y);g.textAlign='right';
    g.fillText(k==='w'?`${r.w} V · ${r.l} D`:`${r.bs}${r.s>0?'  (🔥'+r.s+')':''}`,W-60,y);g.textAlign='left'});t.needsUpdate=true})}
function openRecords(){const row=(arr,k)=>arr.length?arr.map(([id,r],j)=>`<tr><td>${j+1}</td><td>${SN(CARDS[id])}</td><td>${k==='w'?r.w+' V · '+r.l+' D':r.bs+(r.s>0?' (en cours : '+r.s+')':'')}</td></tr>`).join(''):'<tr><td colspan=3>Aucun combat pour l’instant</td></tr>';
  modal(`<div class="mbox recs"><h3>🏆 Records de la MRC League</h3><h4>Plus de victoires</h4><table>${row(recTop('w',10),'w')}</table><h4>Plus de victoires d’affilée</h4><table>${row(recTop('bs',10),'bs')}</table><div class="acts"><button class="btn pri" data-x>Fermer</button></div></div>`)}
/* ----- saut depuis le haut de la cage (plongeon sur l'adversaire au sol) ----- */
const DIVEP={climb:{...NEUT,ax0:-2.7,az0:.25,e0:-.6,ax1:-2.5,az1:-.25,e1:-.8,bx:.15,hx:-.5,k0:1.2,k1:.6,lx0:-.9,lx1:-.3},perch:{...NEUT,ax0:-2.9,az0:-.6,e0:-.2,ax1:-2.9,az1:.6,e1:-.2,k0:.7,k1:.7,lx0:-.25,lx1:-.25,py:-.15,hx:.3},
  fly:{...NEUT,bx:1.45,ax0:-2.8,az0:-1.1,e0:-.15,ax1:-2.8,az1:1.1,e1:-.15,lx0:.25,lx1:.25,lz0:-.25,lz1:.25,k0:.4,k1:.4,hx:-.5},land:{...TOPP,bx:1.25,py:-1.35,ax0:-1.6,az0:-.9,ax1:-1.6,az1:.9}};
function startDive(F,atk,df,C,O){const A=C[atk],V=C[df];const vp=V.g.position;const dx=A.g.position.x-RING.x,dz=A.g.position.z-RING.z;let ang=Math.atan2(dz,dx);
  const va=Math.atan2(vp.z-RING.z,vp.x-RING.x);if(Math.hypot(vp.x-RING.x,vp.z-RING.z)>4){ang=va+Math.PI}const cx=RING.x+Math.cos(ang)*10.75,cz=RING.z+Math.sin(ang)*10.75;
  F.phase='dive';F.dive={atk,df,t:0,st:'run',cx,cz,ang};A.carried=1;A.cl=null;A.lockFace=1;F.next=F.t+99;fCall(`${fighterNm(F,atk)} court vers la cage… il grimpe !`);sfx('crowd',1.2);F.hype=2}
function diveStep(F,dt,C,O,y0){const D=F.dive;if(!D)return;const A=C[D.atk],V=C[D.df];D.t+=dt;const p=A.g.position,vp=V.g.position;
  if(D.st==='run'){const dx=D.cx-p.x,dz=D.cz-p.z,L=Math.hypot(dx,dz);const v=Math.min(L,dt*8);if(L>.05){p.x+=dx/L*v;p.z+=dz/L*v;A.g.rotation.y=Math.atan2(dx,dz)}D.ph=(D.ph||0)+dt*11;const s=Math.sin(D.ph);A.base={...NEUT,lx0:s*.6,lx1:-s*.6,k0:.2+Math.max(0,s)*.7,k1:.2+Math.max(0,-s)*.7,ax0:-s*.5-.3,ax1:s*.5-.3,e0:-1.1,e1:-1.1,bx:.2};p.y=y0;if(L<.2||D.t>3){D.st='climb';D.t=0}}
  else if(D.st==='climb'){const k=Math.min(1,D.t/1.3);A.g.rotation.y=Math.atan2(Math.cos(D.ang),Math.sin(D.ang));const s=Math.sin(D.t*12);A.base={...DIVEP.climb,ax0:DIVEP.climb.ax0+s*.3,ax1:DIVEP.climb.ax1-s*.3,k0:.6+Math.max(0,s)*1.1,k1:.6+Math.max(0,-s)*1.1};p.y=y0+k*4.75;if(Math.random()<dt*6){cageShake(p.x,p.z,.5);sfx('block',.25)}if(D.t>1.3){D.st='perch';D.t=0;fBig('IL EST SUR LA CAGE !');sfx('crowd',1.5);F.hype=3}}
  else if(D.st==='perch'){A.g.rotation.y=Math.atan2(vp.x-p.x,vp.z-p.z);A.base=DIVEP.perch;p.y=y0+4.75;if(D.t>1.1){D.st='fly';D.t=0;D.sx=p.x;D.sz=p.z;D.tx=vp.x;D.tz=vp.z;F.slow=.9;sfx('whoosh');fCall('… et il s’envole !')}}
  else if(D.st==='fly'){const T=.95,k=Math.min(1,D.t/T);A.base=DIVEP.fly;const h=4.75*(1-k)+.3*k+3.2*Math.sin(Math.PI*k);p.x=D.sx+(D.tx-D.sx)*k;p.z=D.sz+(D.tz-D.sz)*k;p.y=y0+h;
    if(k>=1){D.st='land';D.t=0;const u={x:D.tx-D.sx,z:D.tz-D.sz},L=Math.hypot(u.x,u.z)||1;u.x/=L;u.z/=L;A.base=DIVEP.land;p.y=y0;A.g.position.x=vp.x-u.x*.4;A.g.position.z=vp.z-u.z*.4;
      sfx('fall');sfx('heavy');dust(vp.x,vp.z);sparks(vp.x,y0+.8,vp.z,'#ffffff',30,true);T3.shake=1;fFlash(true);sfx('crowd',1.6);F.hype=3;fBig('PLONGEON DEPUIS LA CAGE !');F.hp[D.df]=Math.max(0,F.hp[D.df]-20);if(V.hs)V.hs.v.x+=14;
      if(F.hp[D.df]<=0){F.dive=null;A.carried=0;finishFight(F,D.df,'TKO',C,O);return}D.u=u}}
  else if(D.st==='land'){p.y=y0;if(D.t>.6){F.dive=null;A.carried=0;A.base=TOPP;F.phase='ground';F.ground={top:D.atk,bot:D.df,n:0,next:F.t+.8,u:{x:-D.u.x,z:-D.u.z}};A.g.rotation.y=Math.atan2(D.u.x,D.u.z);F.cam={m:'ground',t:0,lock:0}}}}
function catchMove(F,atk,df,C,O,lose,kind){if(!F._rev&&Math.random()<.2+(F.st[df].lut-F.st[atk].lut)/200){F._rev=1;setTimeout(()=>{if(T3.fight===F)F._rev=0},5000);fBig('CONTRE-PRISE !');sfx('crowd',1.3);fCall(fighterNm(F,df)+' bloque la prise et la retourne !');const t=atk;atk=df;df=t}const K=CATCH[kind],att=C[atk],def=C[df];F.clinch=null;const pa=att.g.position,pd=def.g.position;const dx=pd.x-pa.x,dz=pd.z-pa.z,L=Math.hypot(dx,dz)||1,u={x:dx/L,z:dz/L};
  att.lockFace=def.lockFace=1;att.g.rotation.y=Math.atan2(u.x,u.z);def.g.rotation.y=Math.atan2(-u.x,-u.z);att.base=STANCE;def.base=STANCE;F.next=F.t+99;att.cl=null;def.cl=null;
  F.stt[atk].td++;F.carry={K,kind,atk,df,t:0,u,o:{x:pa.x,z:pa.z},k:def.g.scale.y/.9,slowed:0,f0:L};def.carried=1;play(att,K.att,{dir:u});play(def,K.def,{dir:{x:-u.x,z:-u.z}});
  fCall(K.call(fighterNm(F,atk)));F.cam={m:'tdSide',t:0,lock:K.dur+1.2,u};sfx('crowd',1.3)}
function carryStep(F,dt,C,O,y0,lose){const Q=F.carry;if(!Q)return;const K=Q.K,P=C[Q.df],A=C[Q.atk];Q.t+=dt;const t=Math.min(Q.t,K.dur);
  if(!Q.slowed&&Q.t>K.apex){Q.slowed=1;F.slow=.7;fBig(K.big);sfx('whoosh')}
  let i=0;while(i<K.path.length-2&&t>K.path[i+1][0])i++;const a=i===0?[...K.path[0]]:K.path[i],b=K.path[i+1];if(i===0)a[1]=Q.f0;let s=(t-a[0])/(b[0]-a[0]);s=Math.max(0,Math.min(1,s));s=s*s*(3-2*s);const L=j=>a[j]+(b[j]-a[j])*s;
  const f=L(1),sd=L(2),y=L(3),th=L(4),u=Q.u,n={x:u.z,z:-u.x};const hx=Q.o.x+u.x*f+n.x*sd,hz=Q.o.z+u.z*f+n.z*sd,hy=y0+y*Q.k;const h=2.3*P.g.scale.y;
  P.g.rotation.order='YXZ';P.g.rotation.y=Math.atan2(-u.x,-u.z);P.g.rotation.x=th;P.body.position.set(0,0,0);
  P.g.position.set(hx+u.x*h*Math.sin(th),hy-h*Math.cos(th),hz+u.z*h*Math.sin(th));
  if(Q.t>=K.dur){P.g.rotation.x=0;P.carried=0;P.cl=null;P.base=BOTP;P.js={...BOTP};rigApply(P);P.g.position.set(hx-u.x*h,y0,hz-u.z*h);F.carry=null;
    const pd=P.g.position;sfx('fall');sfx('heavy');dust(hx,hz);dust(hx+u.x,hz+u.z);T3.shake=.9;fFlash(true);F.hype=3;sfx('crowd',1.5);sparks(hx,y0+.6,hz,'#ffffff',26,true);
    F.hp[Q.df]=Math.max(0,F.hp[Q.df]-K.dmg);if(P.hs)P.hs.v.x+=12;
    if(F.hp[Q.df]<=0){finishFight(F,Q.df,'K.O.',C,O,Q.kind);return}
    if(Math.random()<.45+(F.st[Q.atk].vit-60)/150){P.base=BOTP;P.lockFace=1;startDive(F,Q.atk,Q.df,C,O);return}
    F.phase='ground';F.ground={top:Q.atk,bot:Q.df,n:0,next:F.t+.9,u};A.base=TOPP;F.cam={m:'ground',t:0,lock:0}}}
function clinchTrip(F,atk,df,C,O,lose){const att=C[atk],def=C[df];F.clinch=null;const pa=att.g.position,pd=def.g.position;const dx=pd.x-pa.x,dz=pd.z-pa.z,L=Math.hypot(dx,dz)||1,u={x:dx/L,z:dz/L};
  att.lockFace=def.lockFace=1;att.g.rotation.y=Math.atan2(u.x,u.z);def.g.rotation.y=Math.atan2(-u.x,-u.z);att.base=STANCE;def.base=STANCE;F.next=F.t+99;F.cam={m:'tdSide',t:0,lock:1.8,u};
  fCall(`${fighterNm(F,atk)} fauche la jambe dans le clinch !`);play(att,'tripAtt',{dir:u,ext:L-.15});play(def,'tripDef',{dir:{x:-u.x,z:-u.z}});
  setTimeout(()=>{if(T3.fight!==F)return;sfx('fall');dust(pd.x,pd.z);T3.shake=.45;fFlash();sfx('crowd')},800);
  setTimeout(()=>{if(T3.fight!==F)return;F.phase='ground';F.ground={top:atk,bot:df,n:0,next:F.t+.5,u};att.base=TOPP;def.base=BOTP;F.cam={m:'ground',t:0,lock:0}},1450)}
function takedown(F,atk,df,C,O,lose){const att=C[atk],def=C[df],sa=F.st[atk],sd=F.st[df];if(F.hp[df]>0&&Math.random()<.2+(sa.lut+sa.phy-130)/300){const pa=att.g.position,pd=def.g.position;if(Math.hypot(pd.x-pa.x,pd.z-pa.z)<3.4)return catchMove(F,atk,df,C,O,lose,['slam','suplex','powerbomb'][Math.random()*3|0])}if(Math.random()<.1+(sd.lut+sd.def-sa.lut-sa.vit)/500&&F.hp[atk]>0){const pa=att.g.position,pd=def.g.position;const dx=pd.x-pa.x,dz=pd.z-pa.z,L=Math.hypot(dx,dz)||1,u={x:dx/L,z:dz/L};att.lockFace=def.lockFace=1;att.g.rotation.y=Math.atan2(u.x,u.z);def.g.rotation.y=Math.atan2(-u.x,-u.z);F.next=F.t+99;
    fCall(`${fighterNm(F,atk)} plonge… GUILLOTINE de ${fighterNm(F,df)} !`);fBig('RETOURNEMENT !');F.slow=.6;sfx('crowd',1.4);F.cam={m:'sub',t:0,lock:3};play(att,'guilloAtt',{dir:u,ext:L-1.5});play(def,'guilloDef',{dir:{x:-u.x,z:-u.z}});
    const tap=F.hp[atk]<45||Math.random()<.3+(sd.lut-sa.def)/200;setTimeout(()=>{if(T3.fight!==F)return;if(tap){fxPop(att.g.position.x,3.2,att.g.position.z,'TAP TAP TAP','#f8fafc');sfx('block');setTimeout(()=>{if(T3.fight===F){F.hp[atk]=0;finishFight(F,atk,'soumission',C,O)}},700)}
      else{fCall(fighterNm(F,atk)+' arrache sa tête et s’échappe !');F.hp[atk]=Math.max(1,F.hp[atk]-8);att.cl=null;def.cl=null;att.base=STANCE;def.base=STANCE;att.lockFace=def.lockFace=0;F.next=F.t+.9;F.cam={m:'wide',t:0}}},2100);return}
  const ok=Math.random()<.42+(sa.lut-sd.def)/160+(atk===F.win?.12:-.08);
  const d=att.dir;const u={x:d.x,z:d.z};F.cam={m:'tdSide',t:0,lock:2.2,u};F.next=F.t+99;
  const pa=att.g.position,pd=def.g.position;const L=Math.hypot(pd.x-pa.x,pd.z-pa.z);if(L>2.6){pa.x=pd.x-u.x*2.6;pa.z=pd.z-u.z*2.6}
  att.lockFace=def.lockFace=1;att.g.rotation.y=Math.atan2(u.x,u.z);def.g.rotation.y=Math.atan2(-u.x,-u.z);
  const SL=Math.random()<.45;if(ok&&SL){fCall(`${fighterNm(F,atk)} attrape une jambe : single-leg !`);play(att,'slAtt',{dir:u});play(def,'slDef',{dir:{x:-u.x,z:-u.z}});F.cam={m:'tdSide',t:0,lock:2.6,u};
    setTimeout(()=>{if(T3.fight!==F)return;sfx('fall');dust(pd.x+u.x*1.6,pd.z+u.z*1.6);T3.shake=.45;fFlash();sfx('crowd')},1650);
    setTimeout(()=>{if(T3.fight!==F)return;F.phase='ground';F.ground={top:atk,bot:df,n:0,next:F.t+.5,u};att.base=TOPP;def.base=BOTP;F.cam={m:'ground',t:0,lock:0}},2350);return}
  if(ok){F.stt[atk].td++;fCall(`${fighterNm(F,atk)} plonge dans les jambes : double-leg !`);play(att,'tdAtt',{dir:u});play(def,'tdDef',{dir:{x:-u.x,z:-u.z},done:()=>{}});
    setTimeout(()=>{if(T3.fight!==F)return;sfx('fall');dust(pd.x+u.x*1.6,pd.z+u.z*1.6);T3.shake=.5;fFlash();Object.values(T3.chars).forEach(c=>{if(!c.fighter&&c.legs)c.cheer=.8});sfx('crowd')},1300);
    setTimeout(()=>{if(T3.fight!==F)return;F.phase='ground';F.ground={top:atk,bot:df,n:0,next:F.t+.5,u};att.base=TOPP;def.base=BOTP;F.cam={m:'ground',t:0,lock:0}},2100)}
  else{fCall(`${fighterNm(F,atk)} tente l’amenée… SPRAWL de ${fighterNm(F,df)} !`);play(att,'shootFail',{dir:u,done:()=>{att.lockFace=0}});play(def,'sprawl',{dir:{x:-u.x,z:-u.z},done:()=>{def.lockFace=0}});setTimeout(()=>{sfx('block')},560);F.next=F.t+1.9}}
function groundStep(F,dt,C,O,lose){const G=F.ground,top=C[G.top],bot=C[G.bot],tS=F.st[G.top],bS=F.st[G.bot];if(G.end)return;
  if(G.roll){const Rr=G.roll,A=C[Rr.a],B=C[Rr.b];Rr.t+=dt;const k=Math.min(1,Rr.t/.85),e=k*k*(3-2*k);
    if(Rr.ax===undefined){Rr.ax=A.g.position.x;Rr.az=A.g.position.z;Rr.bx0=B.g.position.x;Rr.bz0=B.g.position.z;Rr.btx=Rr.bx0+G.u.x*1.75;Rr.btz=Rr.bz0+G.u.z*1.75;Rr.tx=Rr.bx0+G.u.x*.1;Rr.tz=Rr.bz0+G.u.z*.1}
    A.g.rotation.order='YXZ';A.g.rotation.y=Rr.rt+Math.PI*e;A.g.rotation.z=Rr.side*Math.sin(Math.PI*k)*1.15;A.g.position.y=Rr.y0-.3*Math.sin(Math.PI*k);A.g.position.x=Rr.ax+(Rr.tx-Rr.ax)*e;A.g.position.z=Rr.az+(Rr.tz-Rr.az)*e;if(k>.3)A.base=BOTP;
    {const bx=Rr.bx0+(Rr.btx-Rr.bx0)*e,bz=Rr.bz0+(Rr.btz-Rr.bz0)*e,ddx=bx-B.g.position.x,ddz=bz-B.g.position.z;B.g.position.x=bx;B.g.position.z=bz;if(B.cl){B.cl.sx+=ddx;B.cl.sz+=ddz}B.g.rotation.y=Rr.rb+Math.PI*e;B.g.position.y=Rr.y0+.25*Math.sin(Math.PI*k);if(k>.5){B.base=TOPP}}
    if(k>=1){A.g.rotation.z=0;A.g.position.y=Rr.y0;B.g.position.y=Rr.y0;const t=G.top;G.top=G.bot;G.bot=t;A.g.rotation.y=Rr.rt+Math.PI;B.g.rotation.y=Rr.rb+Math.PI;A.cl=null;B.cl=null;B.base=TOPP;A.base=BOTP;
      T3.shake=.4;sfx('fall');dust(A.g.position.x,A.g.position.z);G.roll=null;G.next=F.t+1}return}
  if(!top.cl){const tx=bot.g.position.x+G.u.x*1.75,tz=bot.g.position.z+G.u.z*1.75;top.g.position.x+=(tx-top.g.position.x)*Math.min(1,dt*5);top.g.position.z+=(tz-top.g.position.z)*Math.min(1,dt*5)}
  if(F.t<G.next||top.cl&&!['botCover'].includes(top.cl.name))return;G.n++;
  const loser=lose;
  if(G.top!==loser&&G.bot===loser&&(F.hp[loser]<40||G.n>6)&&Math.random()<.3+tS.lut/300){G.end=1;fCall(tS.lut>bS.lut?'Étranglement en triangle de bras !':'Guillotine au sol !');F.cam={m:'sub',t:0,lock:9};
    play(top,'subTop',{dir:G.u});play(bot,'subBot');setTimeout(()=>{if(T3.fight!==F)return;fxPop(bot.g.position.x+G.u.x*3,2.6,bot.g.position.z+G.u.z*3,'TAP TAP TAP','#f8fafc');sfx('block')},1400);
    setTimeout(()=>{if(T3.fight!==F)return;F.hp[G.bot]=0;finishFight(F,G.bot,'soumission',C,O)},2500);return}
  if(G.bot!==loser&&G.top===loser&&G.n>=3&&Math.random()<.32+bS.lut/300){G.end=1;fCall('Clé de bras depuis la garde !');F.cam={m:'sub',t:0,lock:9};play(bot,'armbarBot');play(top,'armbarTop',{dir:G.u});
    setTimeout(()=>{if(T3.fight!==F)return;fxPop(top.g.position.x,2.8,top.g.position.z,'TAP TAP TAP','#f8fafc');sfx('block')},1500);setTimeout(()=>{if(T3.fight!==F)return;F.hp[G.top]=0;finishFight(F,G.top,'soumission',C,O)},2500);return}
  if(G.n>=2&&!G.swept&&Math.random()<.12+(bS.lut+bS.tec-tS.lut-50)/400){G.swept=1;G.next=F.t+1.4;const rt=top.g.rotation.y,rb=bot.g.position&&bot.g.rotation.y;fBig('RENVERSEMENT !');fCall(fighterNm(F,G.bot)+' balaie et passe au-dessus !');F.slow=.5;sfx('whoosh');sfx('crowd',1.2);
    play(bot,'scramble',{done:()=>{}});top.cl=null;G.roll={a:G.top,b:G.bot,t:0,side:Math.random()<.5?1:-1,y0:top.g.position.y,rt:top.g.rotation.y,rb:bot.g.rotation.y,tx:bot.g.position.x+G.u.x*1.05,tz:bot.g.position.z+G.u.z*1.05};G.next=F.t+99;return}
  if(G.n>=4&&Math.random()<.32+(bS.def+bS.vit-tS.lut)/300){G.end=1;fCall(fighterNm(F,G.bot)+' se dégage et se relève !');play(bot,'escBot',{dir:{x:-G.u.x,z:-G.u.z},done:()=>{bot.base=STANCE;bot.lockFace=0}});play(top,'escTop',{dir:G.u,done:()=>{top.base=STANCE;top.lockFace=0}});
    setTimeout(()=>{if(T3.fight!==F)return;F.phase='fight';F.ground=null;F.next=F.t+.8;F.cam={m:'wide',t:0}},1550);return}
  const mv=Math.random()<.2?'elbow':(G.n%2?'gnpL':'gnpR');const land=Math.random()<.55+(tS.fra-bS.def)/200+(G.top===F.win?.15:-.1);
  play(top,mv,{dir:G.u,...(()=>{const rel=(top.g.position.x-bot.g.position.x)*G.u.x+(top.g.position.z-bot.g.position.z)*G.u.z;return mrcAim(top,bot,mv,1.95-rel,2.85-rel,G.u,'bx')})(),imp:()=>{if(land)landHit(F,G.top,mv,C,O,lose,0);else{play(bot,'botCover');sfx('block',.5)}}});G.next=F.t+.6+Math.random()*.4}
function finishFight(F,loser,method,C,O,mv){if(F.phase==='replay'||F.phase==='ko'&&F.loserK)return;F.loserK=loser;F.method=method;const L=C[loser];L.ko=1;
  if(method==='K.O.'){play(L,'koFall',{done:()=>{L.base=LYP}});L.lockFace=1}
  if(method==='TKO'){fBig('ARRÊT DE L’ARBITRE !',true)}
  fFlash();F.slow=1.2;T3.shake=.6;sfx('fall');sfx('crowd',1.3);F.cam={m:'low',t:0,lock:9};
  if(method==='soumission'){F.phase='ko';F.pt=0;fBig('SOUMISSION !',true);return}
  F.phase='koHold';F.pt=0;setTimeout(()=>{if(T3.fight!==F)return;if(method==='K.O.')fBig('K.O. !',true);F.recPlay={i:0,frames:F.rec.slice(-150)};F.phase='replay';const lb=$('#fhLb');if(lb)lb.classList.add('on')},1500)}
function replayStep(F,dt){const R=F.recPlay;R.i+=dt*60*.32;const fr=R.frames[Math.min(R.frames.length-1,Math.floor(R.i))];if(fr){restC(F.ca,fr[0]);restC(F.cb,fr[1]);restC(F.ref,fr[2])}
  F.cam={m:'replay',t:(F.cam.t||0)+dt};if(R.i>=R.frames.length-1+30){F.phase='ko';F.pt=0;const lb=$('#fhLb');if(lb)lb.classList.remove('on');const L=F.loserK==='a'?F.ca:F.cb;L.cl=null;L.base=LYP;setJ(L,LYP,1)}}
function griddyClip(){const K=[[0,{}]];for(let i=1;i<=12;i++){const s=i%2?1:-1;K.push([i*.24,{lx0:s>0?-.62:.12,k0:s>0?.15:.85,lx1:s>0?.12:-.62,k1:s>0?.85:.15,py:-.32,bx:.22,by:s*.12,ax0:s*.85,az0:.25,e0:-1.25,ax1:-s*.85,az1:-.25,e1:-1.25,hx:.1,hy:s*.2,fwd:i*.12}])}K.push([3.2,{fwd:1.5}]);return clip(3.2,K)}
function sixSevenClip(){const K=[[0,{}]];for(let i=1;i<=10;i++){const s=i%2?1:-1;K.push([i*.22,{ax0:-1.0+s*.38,az0:.12,e0:-1.45,ay0:.5,ax1:-1.0-s*.38,az1:-.12,e1:-1.45,ay1:-.5,hz:s*.12,hx:.1,py:-.12+Math.abs(s)*.0,k0:.35,k1:.35,by:s*.08,bx:.05}])}K.push([2.6,{}]);return clip(2.6,K)}
function saluteClip(){return clip(2.2,[[0,{}],[.35,{ax1:-1.7,az1:-.55,e1:-2.35,hx:-.08,bx:-.05}],[1.8,{ax1:-1.7,az1:-.55,e1:-2.35,hx:-.08,bx:-.05}],[2.2,{}]])}
function heartClip(){return clip(2.2,[[0,{}],[.4,{ax0:-1.55,ax1:-1.55,az0:.28,az1:-.28,e0:-1.5,e1:-1.5,hx:-.1}],[1.8,{ax0:-1.6,ax1:-1.6,az0:.3,az1:-.3,e0:-1.55,e1:-1.55,hx:-.12,bz:.06}],[2.2,{}]])}
function crowdPumpClip(){const K=[[0,{}]];for(let i=1;i<=6;i++){const up=i%2;K.push([i*.3,{ax1:up?-2.9:-2.2,e1:up?-.15:-1.6,az1:-.2,ax0:-.4,e0:-1.2,hx:-.25,bx:-.08,py:up?.08:-.08}])}K.push([2.1,{}]);return clip(2.1,K)}
function robotClip(){const K=[[0,{}]];for(let i=1;i<=8;i++){const s=i%2?1:-1;K.push([i*.25,{ax0:s*-.8,ax1:-s*-.8,e0:-1.57,e1:-1.57,by:s*.3,hz:s*.15}])}K.push([2.3,{}]);return clip(2.3,K)}
function flossClip(){const K=[[0,{}]];for(let i=1;i<=10;i++){const s=i%2?1:-1,f=i%4<2?1:-1;K.push([i*.2,{az0:s*-.45+.1,az1:s*-.45-.1,ax0:f*.45,ax1:-f*.45,e0:-.1,e1:-.1,bz:s*.14,bx:0,by:0,py:-.1,k0:.3,k1:.3,lz0:-s*.12,lz1:-s*.12,hz:-s*.1}])}K.push([2.3,{}]);return clip(2.3,K)}
function shimmyClip(){const K=[[0,{}]];for(let i=1;i<=14;i++){const s=i%2?1:-1;K.push([i*.12,{bz:s*.12,by:s*.2,ax0:-.8,az0:.35,e0:-2.0,ax1:-.8,az1:-.35,e1:-2.0,k0:.6,k1:.6,py:-.35,bx:-.12,hx:-.25}])}K.push([2.0,{}]);return clip(2.0,K)}
Object.assign(MCL,{
 griddy:griddyClip(),sixseven:sixSevenClip(),floss:flossClip(),shimmy:shimmyClip(),salute:saluteClip(),heart:heartClip(),crowdpump:crowdPumpClip(),robot:robotClip(),
 dab:clip(2.2,[[0,{}],[.25,{ax0:-2.2,az0:-1.05,e0:-.05,ax1:-1.7,az1:-1.0,e1:-2.35,hx:.65,hy:.45,by:-.25,bx:.12}],[.9,{ax0:-2.2,az0:-1.05,e0:-.05,ax1:-1.7,az1:-1.0,e1:-2.35,hx:.65,hy:.45,by:-.25,bx:.12}],[1.15,{}],[1.35,{ax1:-2.2,az1:1.05,e1:-.05,ax0:-1.7,az0:1.0,e0:-2.35,hx:.65,hy:-.45,by:.25,bx:.12}],[1.95,{ax1:-2.2,az1:1.05,e1:-.05,ax0:-1.7,az0:1.0,e0:-2.35,hx:.65,hy:-.45,by:.25,bx:.12}],[2.2,{}]]),
 siuu:clip(2.3,[[0,{}],[.25,{lx0:.5,k0:1.0,lx1:-.6,k1:.3,ax0:-.6,ax1:.4,bx:.2,fwd:.7}],[.5,{lx0:-.5,k0:.3,lx1:.5,k1:1.0,ax0:.4,ax1:-.6,bx:.2,fwd:1.5}],[.7,{k0:1.3,k1:1.3,py:-.5,bx:.3,ax0:.3,ax1:.3,fwd:1.8}],[1.05,{py:1.6,by:-1.6,k0:.6,k1:.6,ax0:-.4,ax1:-.4,az0:-.4,az1:.4,fwd:2.1}],[1.3,{py:.3,by:-3.6,k0:1.0,k1:1.0,lz0:-.5,lz1:.5,fwd:2.2}],[1.45,{py:-.5,by:-3.6,k0:1.2,k1:1.2,lz0:-.55,lz1:.55,lx0:-.1,lx1:-.1,ax0:.1,az0:-1.0,e0:0,ax1:.1,az1:1.0,e1:0,bx:-.25,hx:-.55,fwd:2.2}],[2.1,{py:-.45,by:-3.6,k0:1.15,k1:1.15,lz0:-.55,lz1:.55,lx0:-.1,lx1:-.1,ax0:.1,az0:-1.05,e0:0,ax1:.1,az1:1.05,e1:0,bx:-.3,hx:-.6,fwd:2.2}],[2.3,{by:-3.6-.35,fwd:2.2}]],{wrap:'by',wrapV:-Math.PI}),
});
function koStep(F,dt,C,O){const W=C[O[F.loserK]],Lc=C[F.loserK];if(!F.cel){F.cel=1;W.lockFace=1;W.cl=null;if(F.ground||F.method==='soumission'||F.method==='TKO'){const L=Lc.g.position;const dx=W.g.position.x-L.x,dz=W.g.position.z-L.z,l=Math.hypot(dx,dz)||1;W.g.position.x=L.x-dz/l*2.5;W.g.position.z=L.z+dx/l*2.5}
    const st=F.st[O[F.loserK]];const pool=shuffle(['flex','roar','pound','point','kneel','lap','griddy','dab','sixseven','floss','shimmy','siuu','salute','heart','crowdpump','robot'].concat(st.vit>58||Math.random()<.4?['backflip']:[]));F.celQ=['celebrate',...pool.slice(0,9)];
    W.base=NEUT;play(F.ref,'refWave');F.cam={m:'winner',t:0,lock:12};fBig(fighterNm(F,O[F.loserK])+' GAGNE !',true);sfx('crowd',1.2);if(F.method&&F.method.startsWith('décision'))play(Lc,'sad')}
  if(!W.cl&&F.celQ&&F.celQ.length){const nm=F.celQ.shift();W.base=NEUT;if(nm==='lap'||nm==='point'){W.g.rotation.y=Math.atan2(RING.x-W.g.position.x,RING.z-W.g.position.z)+(nm==='lap'?Math.PI/2:Math.random()*2-1)}
    const ry=W.g.rotation.y;play(W,nm,{dir:{x:Math.sin(ry),z:Math.cos(ry)}});if(nm==='backflip'){fCall('SALTO ARRIÈRE !');setTimeout(()=>{sfx('crowd',1.3);confetti&&confetti(40)},900)}if(nm==='roar'||nm==='pound'||nm==='siuu')sfx('crowd',1);const CN={griddy:'LE GRIDDY !',dab:'DAB !',sixseven:'SIX… SEVEN ! 🤷',floss:'LE FLOSS !',shimmy:'Petit shimmy…',siuu:'SIUUUU !',flex:'Il montre les biceps !',lap:'Tour d’honneur !',kneel:'À genoux, il savoure.'};if(CN[nm])fCall(CN[nm])}
  if(!W.cl||W.cl.name!=='lap')W.g.rotation.y+=dt*.35;if(Math.random()<dt*2)Object.values(T3.chars).forEach(c=>{if(!c.fighter&&c.legs&&Math.random()<.5)c.cheer=.6});
  if(F.pt>19&&!F.done){F.done=true;endLiveFight()}}
function refStep(F,dt,C,O,y0){const r=F.ref;const pa=C.a.g.position,pb=C.b.g.position;const mx=(pa.x+pb.x)/2,mz=(pa.z+pb.z)/2;const dx=pb.x-pa.x,dz=pb.z-pa.z,L=Math.hypot(dx,dz)||1;
  let tx=mx+dz/L*4.6,tz=mz-dx/L*4.6;if(F.clinch){tx=mx+dz/L*1.8;tz=mz-dx/L*1.8}if(F.ground){tx=mx+dz/L*3.2;tz=mz-dx/L*3.2}
  const ox=r.g.position.x,oz=r.g.position.z;r.g.position.x+=(tx-ox)*Math.min(1,dt*2.2);r.g.position.z+=(tz-oz)*Math.min(1,dt*2.2);r.g.position.y=y0;
  const sp=Math.hypot(r.g.position.x-ox,r.g.position.z-oz)/Math.max(dt,1e-3);r.g.rotation.y=lerpAng(r.g.rotation.y,Math.atan2(mx-r.g.position.x,mz-r.g.position.z),Math.min(1,dt*6));
  if(r.cl){r.cl.t+=dt;const Pz=evalClip(r.cl.C,Math.min(r.cl.t,r.cl.C.dur),{...STANCE,ax0:0,ax1:0,az0:-.1,az1:.1,e0:-.15,e1:-.15,lx0:0,lx1:0,lz0:0,lz1:0,k0:0,k1:0,bx:0,by:0,py:0,hx:0,hy:0});setJ(r,Pz,Math.min(1,dt*20));if(r.cl.t>=r.cl.C.dur)r.cl=null}
  else{r.ph+=dt*9;r.amp+=((sp>1?.45:0)-r.amp)*.2;swing(r,r.ph,r.amp);if(F.ground){r.body.position.y=-.5;r.knees[0].rotation.x=r.knees[1].rotation.x=1;r.body.rotation.x=.35}}}
/* la caméra ne regarde jamais à travers la grille : si la cible est dans la cage, la caméra reste dedans (ou passe au-dessus) */
function camNoGrid(fc){if(!fc)return fc;const L=fc.look,P=fc.pos;const dl=Math.hypot(L.x-RING.x,L.z-RING.z);if(dl>11)return fc;const dx=P.x-RING.x,dz=P.z-RING.z,d=Math.hypot(dx,dz);const MAXR=10.2;
  if(d>MAXR&&P.y<8.4){const k=MAXR/d;const lost=d-MAXR;P.x=RING.x+dx*k;P.z=RING.z+dz*k;P.y=Math.min(8.2,P.y+lost*.35)}return fc}
function liveOdds(F){const lg=Math.log(F.prA/(1-F.prA))+(F.hp.a-F.hp.b)/22+F.mom*.6;const pa=1/(1+Math.exp(-lg));return{a:Math.max(1.08,+(0.92/pa).toFixed(2)),b:Math.max(1.08,+(0.92/(1-pa)).toFixed(2))}}
function liveBetUI(F){const el=$('#fhBet');if(!el)return;const o=liveOdds(F);const st=25;el.innerHTML=`<b>Pari en direct · ${st} 🎟</b><button data-lb="a" class="red">Rouge · cote ${o.a}</button><button data-lb="b" class="blue">Bleu · cote ${o.b}</button><small>${F.bets.length?F.bets.map(x=>(x.k==='a'?'R':'B')+' ×'+x.o).join(' · '):'Tu as '+S.t+' 🎟'}</small>`;el.classList.add('on');
  el.querySelectorAll('[data-lb]').forEach(b=>b.onclick=e=>{e.stopPropagation();if(S.t<st){toast('Pas assez de tickets');return}const k=b.dataset.lb;S.t-=st;F.bets.push({k,s:st,o:o[k]});save();sfx('card');toast(`+${st} 🎟 sur le coin ${k==='a'?'rouge':'bleu'} (cote ${o[k]})`);liveBetUI(F)})}
function fightCam(F,dt){const a=F.ca.g.position,b=F.cb.g.position;F.cam.t=(F.cam.t||0)+dt;
  if(F.phase==='dive'&&F.dive){const D=F.dive,A=(D.atk==='a'?F.ca:F.cb).g.position,V=(D.df==='a'?F.ca:F.cb).g.position;const ox=Math.cos(D.ang),oz=Math.sin(D.ang),sx=-oz,sz=ox;
    const tgt=D.st==='land'?V:A;return{pos:new THREE.Vector3(RING.x-ox*9+sx*7,11.5+Math.max(0,A.y-1.4)*.35,RING.z-oz*9+sz*7),look:new THREE.Vector3(tgt.x,tgt.y+(D.st==='land'?.8:2.4),tgt.z)}}
  if(F.carry||F.drive){const Q=F.carry||F.drive,A=(Q.atk==='a'?F.ca:F.cb).g.position,V=(Q.df==='a'?F.ca:F.cb).g.position;const mx=(A.x+V.x)/2,mz=(A.z+V.z)/2,u=Q.u;const nx=-u.z,nz=u.x;const sd=(mx-RING.x)*nx+(mz-RING.z)*nz>0?-1:1;
    return{pos:new THREE.Vector3(mx+nx*sd*13,9.6,mz+nz*sd*13),look:new THREE.Vector3(mx,Math.max(V.y,A.y)+2.6,mz)}}
  if(F.phase==='entrance'){const E=F.ent;if(E.wait>0&&E.who==='a')return{pos:new THREE.Vector3(50,15,74),look:new THREE.Vector3(50,2,40)};const c=E.who==='a'?F.ca:F.cb,p=c.g.position,r=c.g.rotation.y,fx=Math.sin(r),fz=Math.cos(r),sd=E.who==='a'?1:-1;
    return E.taunt?{pos:new THREE.Vector3(p.x+fx*6.5+fz*1.5*sd,p.y+4.2,p.z+fz*6.5-fx*1.5*sd),look:new THREE.Vector3(p.x,p.y+3.6,p.z)}:{pos:new THREE.Vector3(p.x+fx*8.5+fz*2.2*sd,p.y+6.2,p.z+fz*8.5-fx*2.2*sd),look:new THREE.Vector3(p.x,p.y+3.2,p.z)}}
  if(F.phase==='fight'&&!F.cam.lock&&F.cam.t>3.8){F.cam={m:['wide','low','ots','orbit','top','wide'][Math.floor(Math.random()*6)],t:0,side:Math.random()<.5?'a':'b'}}
  if(F.cam.lock&&F.cam.t>F.cam.lock)F.cam.lock=0;
  const mx=(a.x+b.x)/2,mz=(a.z+b.z)/2;const dx=b.x-a.x,dz=b.z-a.z,L=Math.hypot(dx,dz)||1,nx=-dz/L,nz=dx/L;const m=F.cam.m,t=T3.t,port=T3.H>T3.W,k=port?1.35:1;let pos,look=new THREE.Vector3(mx,4,mz);
  if(m==='wide')pos=new THREE.Vector3(mx+nx*13*k,9.5*k,mz+nz*13*k);
  else if(m==='low'){pos=new THREE.Vector3(mx+nx*7*k,2.6,mz+nz*7*k);look.y=3.2}
  else if(m==='ots'){const s=F.cam.side==='a'?a:b,o=F.cam.side==='a'?b:a;const ux=(s.x-o.x)/L,uz=(s.z-o.z)/L;pos=new THREE.Vector3(s.x+ux*5.2+nx*3.3,6.3,s.z+uz*5.2+nz*3.3);look.set(o.x,4.4,o.z)}
  else if(m==='orbit'){const an=t*.32;pos=new THREE.Vector3(mx+Math.cos(an)*10.5*k,6.8,mz+Math.sin(an)*10.5*k)}
  else if(m==='top')pos=new THREE.Vector3(mx+nx*4,17*k,mz+nz*4+.01);
  else if(m==='tdSide'){const u=F.cam.u||{x:1,z:0};pos=new THREE.Vector3(mx+nx*8*k+u.x*1.5,3.2,mz+nz*8*k+u.z*1.5);look.set(mx+u.x*1.5,2.6,mz+u.z*1.5)}
  else if(m==='ground'||m==='sub'){const _dx=b.x-a.x,_dz=b.z-a.z;const an=Math.atan2(_dx,-_dz)+Math.sin(t*.3)*.45;const r=m==='sub'?6.6:8.5;pos=new THREE.Vector3(mx+Math.cos(an)*r*k,m==='sub'?4.2:5.5,mz+Math.sin(an)*r*k);look.y=2.0}
  else if(m==='replay'){const an=F.cam.t*.4+1;pos=new THREE.Vector3(mx+Math.cos(an)*6.2*k,3.1,mz+Math.sin(an)*6.2*k);look.y=3.6}
  else if(m==='winner'){const W=F.loserK==='a'?b:a;const an=Math.atan2(RING.z-W.z,RING.x-W.x)+Math.sin(t*.35)*.7;pos=new THREE.Vector3(W.x+Math.cos(an)*6.2,4.4,W.z+Math.sin(an)*6.2);look.set(W.x,3.6,W.z)}
  else pos=new THREE.Vector3(mx+nx*12,9,mz+nz*12);
  if(F.slow>0&&m!=='replay')pos.lerp(look,.22);return{pos,look}}

function endLiveFight(){
  const F=T3.fight,s=stS();const winId=F.win==='a'?F.A:F.B;const ok=F.pick===winId;const nm=id=>SN(CARDS[id]);const out=[];
  s.mrcN=(s.mrcN||0)+1;MRC=null;if(T3)T3.force=true;
  if(ok){qProg('betwin');const g=Math.round(F.stake*F.odd);S.t+=g;s.mrcW=(s.mrcW||0)+1;out.push(`+${g} 🎟`);confetti(90)}
  const give=n2=>{const id=COLL.find(i=>CARDS[i].n===n2);if(id){S.col[id]=(S.col[id]||0)+1;out.push(`la carte « ${n2} »`)}};
  {const wid=winId,lid=F.win==='a'?F.B:F.A;mrcRecord(wid,lid),ws=statsOf(wid),pool=ws.style==='Lutteur'?['lut','def','phy','lut']:ws.style==='Frappeur'?['fra','tec','vit','fra']:['fra','lut','tec','def','vit','phy'];const dw={};const n=F.method==='K.O.'||F.method==='soumission'||F.method==='TKO'?3:2;for(let i=0;i<n;i++){const k=pool[Math.random()*pool.length|0];dw[k]=(dw[k]||0)+1}adjStats(wid,dw);
    const dl={};if(Math.random()<.55){const k=F.method==='K.O.'||F.method==='TKO'?(Math.random()<.5?'def':'phy'):['vit','def','phy','tec'][Math.random()*4|0];dl[k]=-1}if(Object.keys(dl).length)adjStats(lid,dl);
    F.progTxt=`📈 ${nm(wid)} : ${fmtD(dw)}`+(Object.keys(dl).length?`<br>📉 ${nm(lid)} : ${fmtD(dl)}`:'')}
  (F.bets||[]).forEach(b=>{if(b.k===F.win){const g=Math.round(b.s*b.o);S.t+=g;out.push(`+${g} 🎟 (pari en direct)`)}});
  {const S2=F.stt,row=(l,k)=>`<tr><td>${S2.a[k]}</td><th>${l}</th><td>${S2.b[k]}</td></tr>`;F.statTbl=`<table class="fstat"><tr><td class=r>${nm(F.A)}</td><th></th><td class=b>${nm(F.B)}</td></tr>${row('Coups tentés','t')}${row('Coups touchés','l')}${row('Amenées / prises','td')}${row('Knockdowns','kd')}</table>`}
  if(!s.mrcCard){s.mrcCard=1;give('MRC League')}if(ok&&!s.mrcPari){s.mrcPari=1;give('Pari gagnant')}if(ok&&s.mrcW>=3&&!s.mrcBelt){s.mrcBelt=1;give('Ceinture de la MRC League')}
  save();F.fx.forEach(x=>T3.root.remove(x));if(F.ref)T3.root.remove(F.ref.g);(F.crowd||[]).forEach(c=>{disposeOwn(c.g);T3.root.remove(c.g)});(T3.rimL||[]).forEach(L=>L.intensity=0);if(T3.entL)T3.entL.intensity=0;T3.fight=null;const h=$('#fhud');if(h)h.remove();ST.cine=false;document.body.classList.remove('cine');
  modal(`<div class="mbox"><div style="font-size:48px">${ok?'🤑':'😬'}</div><h3>${nm(winId)} gagne par ${F.method} !</h3><p>Round ${F.round}. ${ok?'Ton pari est gagnant : '+out.join(', '):'Pari perdu… '+(out.length?'Mais tu gagnes '+out.join(', '):'Retente ta chance au prochain combat.')}</p><p class="fprog">${F.progTxt||''}</p>${F.statTbl||''}
   <div class="acts"><button class="btn" data-x>Fermer</button><button class="btn pri" id="fagain">Combat suivant</button></div></div>`);
  T3.force=true;renderStory();$('#fagain').onclick=()=>{closeModal();setTimeout(openBet,60)};
}

function fightAnim(A,B,prA,pick,stake,odd){qProg('bet');
  const win=Math.random()<prA?A:B;const s=stS();const nm=id=>SN(CARDS[id]);
  $('#modal .mbox').innerHTML=`<h3>🥊 ${nm(A)} contre ${nm(B)}</h3><div class="ring2"><div class="fx red" id="fA"><svg viewBox="-24 -18 48 60">${avatar(CARDS[A].n,{x:0,y:0,coat:'#dc2626'})}</svg><div class="hpb"><i id="hA"></i></div><b>${nm(A)}</b></div>
   <div class="pow" id="pow"></div><div class="fx blue" id="fB"><svg viewBox="-24 -18 48 60">${avatar(CARDS[B].n,{x:0,y:0,coat:'#2563eb'})}</svg><div class="hpb"><i id="hB"></i></div><b>${nm(B)}</b></div></div>
   <p class="bmsg" id="fmsg">Round 1… Ding ding !</p><div class="acts" id="facts"></div>`;
  let hA=100,hB=100,rd=1,t=0;const words=['POW','BAM','PAF','BIM','TCHAK','BOUM'];
  const tm=setInterval(()=>{if(!$('#fA')){clearInterval(tm);return}t++;
    const aHits=Math.random()<(win===A?.62:.38);const dmg=8+Math.floor(Math.random()*12);
    if(aHits){hB=Math.max(win===B?6:0,hB-dmg)}else{hA=Math.max(win===A?6:0,hA-dmg)}
    if(t>=9){if(win===A)hB=0;else hA=0}
    const tgt=aHits?$('#fB'):$('#fA'),att=aHits?$('#fA'):$('#fB');att.classList.remove('punch');tgt.classList.remove('hit');void att.offsetWidth;att.classList.add('punch');tgt.classList.add('hit');
    $('#pow').textContent=words[Math.floor(Math.random()*words.length)]+' !';$('#pow').className='pow on';
    $('#hA').style.width=hA+'%';$('#hB').style.width=hB+'%';if(t%3===0){rd++;$('#fmsg').textContent=`Round ${rd}…`}
    if(hA<=0||hB<=0){clearInterval(tm);const ok=pick===win;mrcRecord(win,win===A?B:A);s.mrcN=(s.mrcN||0)+1;MRC=null;const out=[];
      if(ok){qProg('betwin');const g=Math.round(stake*odd);S.t+=g;s.mrcW=(s.mrcW||0)+1;out.push(`+${g} 🎟`);confetti(70)}
      const give=nm2=>{const id=COLL.find(i=>CARDS[i].n===nm2);if(id){S.col[id]=(S.col[id]||0)+1;out.push(`la carte « ${nm2} »`)}};
      if(!s.mrcCard){s.mrcCard=1;give('MRC League')}
      if(ok&&!s.mrcPari){s.mrcPari=1;give('Pari gagnant')}
      if(ok&&s.mrcW>=3&&!s.mrcBelt){s.mrcBelt=1;give('Ceinture de la MRC League')}
      save();
      $('#fmsg').innerHTML=`<b>${nm(win)} gagne par KO !</b><br>${ok?'Ton pari est gagnant : '+out.join(', '):'Pari perdu… '+(out.length?'Mais tu gagnes '+out.join(', '):'')}`;
      $('#facts').innerHTML=`<button class="btn" data-x>Fermer</button><button class="btn pri" id="fagain">Combat suivant</button>`;$('#fagain').onclick=()=>{closeModal();renderStory();setTimeout(openBet,80)};
      if(document.querySelector('#story.on'))renderStory()}
  },520);
}
