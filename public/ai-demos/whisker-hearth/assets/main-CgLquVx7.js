import{$ as e,A as t,B as n,C as r,D as i,E as a,F as o,G as s,H as c,I as l,J as u,K as d,L as f,M as p,N as m,P as h,Q as g,R as _,S as v,T as y,V as b,W as x,Y as S,Z as C,_ as w,a as T,b as E,c as ee,d as D,et as O,f as k,g as A,h as j,i as M,j as N,l as P,m as te,o as F,p as ne,q as re,s as ie,t as ae,v as I,w as L,x as R,y as z,z as oe}from"./OrbitControls-C1Y46LKW.js";function se(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new T,l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let e in d.morphAttributes){if(!i.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;o[e]===void 0&&(o[e]=[]),o[e].push(d.morphAttributes[e])}if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=B(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=B(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}return c}function B(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new M(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}function V(e,t,n){let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)}var H=new g(0,.44,.08);function ce(e){let t=document.createElement(`canvas`);t.width=512,t.height=512;let n=t.getContext(`2d`);if(!n)return null;let r=new k(e||`#4ade80`),i={h:0,s:0,l:0};r.getHSL(i);let a=new k().setHSL(i.h,Math.min(1,i.s*.95),Math.max(.07,i.l*.25)),o=new k().setHSL(i.h,Math.min(1,i.s*1.05),Math.min(.68,i.l*1.02)),s=new k().setHSL((i.h+.04)%1,Math.min(1,i.s*1.1),Math.min(.84,i.l*1.32)),c=new k().setHSL(.11,.85,.72),l=250.88,u=n.createRadialGradient(256,256,l*.12,256,256,l);u.addColorStop(0,`#${c.getHexString()}`),u.addColorStop(.28,`#${s.getHexString()}`),u.addColorStop(.68,`#${o.getHexString()}`),u.addColorStop(.88,`#${a.getHexString()}`),u.addColorStop(1,`#070a09`),n.fillStyle=u,n.fillRect(0,0,512,512),n.save(),n.translate(256,256);for(let e=0;e<160;e++){let t=e/160*Math.PI*2+Math.sin(e*17.3)*.03,r=l*(.68+.24*Math.abs(Math.sin(e*11.7))),i=l*(.14+.08*Math.abs(Math.cos(e*7.1)));n.beginPath(),n.moveTo(Math.cos(t)*i,Math.sin(t)*i),n.lineTo(Math.cos(t)*r,Math.sin(t)*r),n.strokeStyle=e%3==0?`rgba(255, 255, 235, 0.22)`:e%2==0?`rgba(10, 22, 16, 0.16)`:`rgba(255, 245, 210, 0.12)`,n.lineWidth=1.6+e%3*.9,n.stroke()}n.restore();let d=n.createLinearGradient(0,0,0,286.72);d.addColorStop(0,`rgba(6, 10, 12, 0.62)`),d.addColorStop(.55,`rgba(6, 10, 12, 0.14)`),d.addColorStop(1,`rgba(6, 10, 12, 0.0)`),n.fillStyle=d,n.fillRect(0,0,512,296.96);let f=n.createRadialGradient(256,361.3696,l*.05,256,361.3696,l*.52);f.addColorStop(0,`rgba(255, 255, 255, 0.42)`),f.addColorStop(.6,`rgba(255, 255, 240, 0.10)`),f.addColorStop(1,`rgba(255, 255, 255, 0.0)`),n.fillStyle=f,n.fillRect(0,0,512,512);let p=new F(t);return p.colorSpace=x,p}function le(e,t,n){let r=e+.255,i=e-.255,a=t-.47,o=n-.55,s=Math.sqrt(r*r+a*a*1.12+o*o),c=Math.sqrt(i*i+a*a*1.12+o*o),l=Math.min(s,c);if(l<.142)return 0;let u=.18+.82*V(.142,.255,l),d=.24+.76*V(.24,.56,Math.hypot(e*.95,(t-.39)*1.15,(n-.7)*1.05)),f=Math.hypot(e*1.1,(t-.35)*1.35,(n-.77)*1.1);if(f<.074)return 0;let p=.14+.86*V(.074,.165,f),m=1;if(t>.76){let r=Math.abs(e);if(m=.44-.12*V(.84,1.24,t),n>.06&&r>.2&&r<.58&&t<1.24){let e=Math.hypot((r-.37)*1.25,(t-.99)*.88);m*=V(.12,.23,e)}}let h=.2+.8*V(.04,.15,Math.abs(t-.015)),g=.28+.72*V(.14,.3,Math.min(Math.hypot(e+.21,(t+.84)*1.2,(n-.56)*.95),Math.hypot(e-.21,(t+.84)*1.2,(n-.56)*.95))),_=V(-.96,-.78,t),v=1+.12*(1-V(0,.3,Math.min(Math.hypot(e+.52,t-.34,n-.2),Math.hypot(e-.52,t-.34,n-.2)))),y=1+.14*(1-V(0,.36,Math.hypot(e*1.05,t+.24,n-.44))),b=u*d*p*m*h*g*_*v*y;return Math.max(0,Math.min(1.12,b))}function ue(e,t,n,r,i,a){let o=e*.24,s=-.88,c=(n-.08)*.18;t>.12&&t<.76&&(o+=Math.sign(e)*.52,s-=.16);let l=[[-.255,.47,.55],[.255,.47,.55]];for(let r=0;r<2;r++){let[i,a,u]=l[r],d=e-i,f=t-a,p=n-u,m=Math.sqrt(d*d+f*f+p*p)+1e-5;if(m<.36){let e=(1-m/.36)*.92;o+=d/m*e,s+=f/m*e*.65,c+=p/m*e*.3}}t>.78&&(s=.78,o=Math.sign(e)*.32);let u=o*r+s*i+c*a,d=o-u*r,f=s-u*i,p=c-u*a,m=Math.sqrt(d*d+f*f+p*p);return m>1e-5?(d/=m,f/=m,p/=m):(d=1,f=0,p=0),[d,f,p]}function de(e,t,n){let r=e.attributes.uv;if(r)for(let e=0;e<r.count;e++)r.setXY(e,r.getX(e)*t,r.getY(e)*n)}function fe(){let e=new u(1,80,60),t=e.attributes.position;for(let e=0;e<t.count;e++){let n=t.getX(e),r=t.getY(e),i=t.getZ(e),a=1+.14*Math.exp(-(((r+.18)/.36)**2)),o=1-.12*V(.35,.95,r),s=n*.6*a*o,c=r*.5,l=i*.53*(1+.06*Math.exp(-(((r+.22)/.45)**2)));if(i>.25){let e=Math.exp(-(((n+.2)/.22)**2+((r+.26)/.21)**2)),t=Math.exp(-(((n-.2)/.22)**2+((r+.26)/.21)**2)),a=Math.exp(-((n/.18)**2+((r+.06)/.22)**2)),o=Math.exp(-((n/.22)**2+((r+.52)/.18)**2)),s=V(.25,.72,i);l+=(e*.125+t*.125+a*.075+o*.055)*s}let u=s+.255,d=s-.255,f=c-.03,p=l-.45,m=Math.min(Math.hypot(u,f,p),Math.hypot(d,f,p));m<.22&&(l-=(1-V(0,.22,m))*.042),t.setXYZ(e,s+H.x,c+H.y,l+H.z)}return e.computeVertexNormals(),de(e,1.35,1.05),e}function pe(){let e=new u(1,72,56),t=e.attributes.position;for(let e=0;e<t.count;e++){let n=t.getX(e),r=t.getY(e),i=t.getZ(e),a=.42+.22*V(.75,-.45,r),o=.09*Math.exp(-(((r-.3)/.36)**2))*Math.max(0,i),s=.14*Math.exp(-(((r+.22)/.48)**2))*Math.max(0,-i),c=n*a,l=r*.54-.44,u=a*1.02*i+o-s-.05;if(l<-.74){let e=(-.74-l)/.26;l=-.74-Math.tanh(e*1.55)*.2}t.setXYZ(e,c,l,u)}return e.computeVertexNormals(),de(e,1.45,1.15),e}function me(e){let t=new u(1,36,30),n=t.attributes.position;for(let e=0;e<n.count;e++){let t=n.getX(e),r=n.getY(e),i=n.getZ(e),a=r*.5+.5,o=(1-a)**.72*.24+.024,s=(1-a)**.65*.13+.02,c=t*o,l=a*.54,u=i*s;if(i>0){let e=Math.exp(-((t/.55)**2))*Math.sin(a*Math.PI);u-=e*.075*i}u-=Math.abs(t)**1.6*.03,n.setXYZ(e,c,l,u)}return t.rotateZ(-e*.36),t.rotateY(e*.18),t.rotateX(.1),t.translate(e*.32,.75,.04),t.computeVertexNormals(),de(t,.65,.65),t}function he(e){let t=new u(1,32,24),n=t.attributes.position;for(let t=0;t<n.count;t++){let r=n.getX(t)*.27,i=n.getY(t)*.28-.68,a=n.getZ(t)*.38;if(i<-.82){let e=(-.82-i)/.16;i=-.82-Math.tanh(e*1.6)*.12}n.setXYZ(t,r+e*.4,i,a-.14)}return t.computeVertexNormals(),de(t,.8,.7),t}function ge(e){let t=new ie(.125,.42,10,22),n=t.attributes.position;for(let t=0;t<n.count;t++){let r=n.getX(t),i=n.getY(t),a=n.getZ(t),o=(i+.34)/.68,s=.88+.22*V(0,1,o);r*=s,a*=s;let c=(1-o)*.11;n.setXYZ(t,r+e*.21,i-.54,a+.35+c)}return t.computeVertexNormals(),de(t,.55,.75),t}function _e(){let e=[fe(),pe(),me(-1),me(1),he(-1),he(1),ge(-1),ge(1)],t=se(e,!1);e.forEach(e=>e.dispose());let n=t.attributes.position,r=t.attributes.normal,i=n.count,a=new Float32Array(i),o=new Float32Array(i*3);for(let e=0;e<i;e++){let t=n.getX(e),i=n.getY(e),s=n.getZ(e),c=r.getX(e),l=r.getY(e),u=r.getZ(e);a[e]=le(t,i,s);let[d,f,p]=ue(t,i,s,c,l,u);o[e*3]=d,o[e*3+1]=f,o[e*3+2]=p}return t.setAttribute(`aFollicleMask`,new M(a,1)),t.setAttribute(`aGroomTangent`,new M(o,3)),t}function ve(){let e=new re;e.moveTo(0,.21),e.quadraticCurveTo(.115,.04,.1,-.14),e.quadraticCurveTo(0,-.19,-.1,-.14),e.quadraticCurveTo(-.115,.04,0,.21);let t=new w(e,{depth:.014,bevelEnabled:!0,bevelThickness:.012,bevelSize:.01,bevelSegments:3});return t.center(),t}function ye(){let e=new re;e.moveTo(0,-.036),e.bezierCurveTo(.042,-.01,.06,.022,.042,.034),e.quadraticCurveTo(0,.042,-.042,.034),e.bezierCurveTo(-.06,.022,-.042,-.01,0,-.036);let t=new w(e,{depth:.018,bevelEnabled:!0,bevelThickness:.014,bevelSize:.009,bevelSegments:4});return t.center(),t}function be(e,n=14,r=.0068,i=.0014){let a=e.computeFrenetFrames(n,!1),o=[],s=[],c=[],l=new g,u=new g;for(let c=0;c<=n;c++){let d=c/n;e.getPointAt(d,l);let f=t.lerp(r,i,d**.85),p=a.normals[c],m=a.binormals[c];for(let e=0;e<=6;e++){let t=e/6*Math.PI*2,n=Math.sin(t),r=Math.cos(t),i=r*p.x+n*m.x,a=r*p.y+n*m.y,c=r*p.z+n*m.z;u.set(l.x+f*i,l.y+f*a,l.z+f*c),o.push(u.x,u.y,u.z),s.push(i,a,c)}}for(let e=0;e<n;e++)for(let t=0;t<6;t++){let n=e*7+t,r=(e+1)*7+t,i=(e+1)*7+(t+1),a=e*7+(t+1);c.push(n,r,a),c.push(r,i,a)}let d=new T;return d.setAttribute(`position`,new I(o,3)),d.setAttribute(`normal`,new I(s,3)),d.setIndex(c),d}function xe(){let e=new E;e.name=`InteractiveCatPet`;let n=_e(),r=new h({color:new k(`#7a3e16`),roughness:.86,metalness:.02}),i=new N(n,r);i.name=`CatBodyMesh`,i.castShadow=!0,i.receiveShadow=!0,e.add(i);let a=new h({color:new k(`#f7a4b5`),roughness:.9,metalness:0}),o=new h({color:new k(`#fff6ea`),roughness:.85,metalness:0}),s=ve();for(let t of[-1,1]){let n=new E;n.position.set(t*.408,.984,.118),n.rotation.z=-t*.36,n.rotation.y=t*.18,n.rotation.x=.1;let r=new N(s,a);r.scale.set(.84,.92,.8),n.add(r),[-.08,-.02,.04].forEach((e,r)=>{let i=new ee([new g(-t*.075,e-.04,.016),new g(0,e+.015,.028),new g(t*(.06+r*.01),e+.045,.014)]),a=new N(be(i,8,.015,.003),o);n.add(a)}),e.add(n)}let c=new E;c.name=`CatFacialFeatures`,e.add(c);let l=new m({color:new k(`#ffffff`),roughness:.02,metalness:0,clearcoat:1,clearcoatRoughness:.02,transparent:!0,opacity:.16,depthWrite:!1}),d=new h({color:new k(`#0c1210`),roughness:.12,metalness:.04}),f=ce(`#4ade80`),_=new h({map:f,emissive:new k(`#14532d`),emissiveIntensity:.22,roughness:.14,metalness:.02}),v=new p({color:new k(`#06070a`)}),y=new h({color:new k(`#1d1514`),roughness:.55}),b=new h({color:new k(`#d97b34`),roughness:.85,metalness:0}),x=new p({color:new k(`#ffffff`)}),w=new p({color:new k(`#fff8e6`)}),T=[];for(let e of[-1,1]){let t=new E;t.position.set(e*.252,.472,.598),t.rotation.y=e*.28,t.rotation.z=e*.055,t.rotation.x=-.02;let n=new u(.142,32,24);n.scale(1.04,1.02,.58);let r=new N(n,d);t.add(r);let i=new P(.126,36),a=new N(i,_);a.position.set(0,-.002,.072),t.add(a);let o=new P(.088,32),s=new N(o,v);s.position.set(0,-.002,.076),t.add(s);let f=new u(.144,32,24);f.scale(1.04,1.02,.6);let p=new N(f,l);p.renderOrder=4,t.add(p);let m=new u(.034,16,12);m.scale(1,1.15,.28);let h=new N(m,x);h.position.set(-e*.04,.044,.092),t.add(h);let g=new u(.016,14,10);g.scale(1,1,.28);let C=new N(g,w);C.position.set(e*.044,-.042,.089),t.add(C);let ee=new S(.14,.012,10,28,Math.PI*1.04),D=new N(ee,y);D.position.set(0,.004,.042),D.rotation.z=-.06,t.add(D);let O=new E,k=new u(.148,28,18,0,Math.PI*2,0,Math.PI*.56);k.scale(1.06,1.06,.78);let A=new N(k,b);O.add(A);let j=new S(.088,.011,8,24,Math.PI*.88),M=new N(j,y);M.position.set(0,.142,.018),M.rotation.x=Math.PI*.5,M.rotation.z=Math.PI*.06,O.add(M),O.rotation.x=-1.66,t.add(O),c.add(t),T.push({pivot:t,pupil:s,lidPivot:O,catchlightMain:h,catchlightSub:C,side:e})}let D=new p({color:new k(`#e08a8f`),transparent:!0,opacity:.14,depthWrite:!1});for(let e of[-1,1]){let t=new u(.085,18,14);t.scale(1.38,.68,.26);let n=new N(t,D);n.position.set(e*.42,.345,.56),n.rotation.y=e*.52,n.rotation.z=-e*.08,c.add(n)}let O=new m({color:new k(`#f47292`),roughness:.36,metalness:0,clearcoat:.38,clearcoatRoughness:.28}),A=new E;A.position.set(0,.358,.782),c.add(A);let j=new N(ye(),O);A.add(j);let M=new p({color:new k(`#7a283f`)});for(let e of[-1,1]){let t=new N(new u(.0085,10,8),M);t.scale.set(1.25,.7,.6),t.position.set(e*.02,-.004,.018),A.add(t)}let te=new h({color:new k(`#3a1c22`),roughness:.62}),F=new N(new ne(.0068,.0068,.044,10),te);F.position.set(0,.32,.762),c.add(F);for(let e of[-1,1]){let t=new S(.045,.0095,10,24,Math.PI*.92),n=new N(t,te);n.position.set(e*.043,.304,.758),n.rotation.x=Math.PI+.16,n.rotation.y=e*.18,c.add(n)}let re=new p({color:new k(`#a36a52`),transparent:!0,opacity:.45});for(let e of[-1,1])[[.105,.316,.768],[.145,.306,.752],[.125,.286,.758]].forEach(([t,n,r])=>{let i=new N(new u(.0065,8,6),re);i.position.set(e*t,n,r),c.add(i)});let ae=new h({color:new k(`#fb7185`),roughness:.32}),I=new u(.038,16,12);I.scale(.86,1.15,.5);let L=new N(I,ae);L.position.set(0,.264,.742),L.scale.set(.001,.001,.001),c.add(L);let R=new h({color:new k(`#fffaf3`),roughness:.35,metalness:.04}),z=[];for(let e of[-1,1]){let t=new E;t.position.set(e*.15,.306,.742);let n=[.16,-.01,-.18],r=[.46,.54,.44];n.forEach((n,i)=>{let a=r[i],o=new ee([new g(0,0,0),new g(e*a*.48,Math.sin(n)*a*.42+.018,-.025),new g(e*a,Math.sin(n)*a-.045,-.14)]),s=new N(be(o,14,.0064,.0014),R);t.add(s)}),c.add(t),z.push({group:t,side:e});let i=new ee([new g(e*.22,.635,.565),new g(e*.3,.745,.535),new g(e*.4,.805,.455)]),a=new N(be(i,10,.0046,.0012),R);c.add(a)}let oe=new E;oe.position.set(0,.015,.045),oe.rotation.x=.18,e.add(oe);let se=new h({color:new k(`#2f6f5e`),roughness:.86,metalness:.02}),B=new N(new S(.372,.048,16,48),se);B.rotation.x=Math.PI*.5,B.scale.set(1.05,1.04,1),B.castShadow=!0,oe.add(B);let H=new E;H.position.set(0,-.025,.415),oe.add(H);let le=new m({color:new k(`#f5c451`),metalness:.92,roughness:.15,clearcoat:.65,clearcoatRoughness:.14}),ue=new N(new S(.022,.007,8,18),le);H.add(ue);let de=new N(new u(.07,24,18),le);de.position.set(0,-.068,.008),de.castShadow=!0,H.add(de);let fe=new N(new S(.07,.008,8,24),le);fe.rotation.x=Math.PI*.5,fe.position.set(0,-.068,.008),H.add(fe);let pe=new p({color:new k(`#2b1f08`)}),me=new N(new u(.019,10,8),pe);me.position.set(0,-.132,.018),H.add(me);let he=new h({color:new k(`#fff5e6`),roughness:.84,metalness:0}),ge=new h({color:new k(`#f6a5b8`),roughness:.5,metalness:0}),xe=new h({color:new k(`#8c6d5c`),roughness:.8}),Se=[];for(let t of[-1,1]){let n=new E;n.position.set(t*.21,-.845,.53),n.rotation.y=t*.12;let r=new u(.132,24,18);r.scale(1.02,.72,1.28);let i=new N(r,he);i.castShadow=!0,i.receiveShadow=!0,n.add(i),[-.062,0,.062].forEach((e,t)=>{let r=new N(new u(.056,14,12),he);r.position.set(e,-.014,.125+(t===1?.018:0)),r.scale.set(.86,.78,1.12),r.castShadow=!0,n.add(r);let i=new N(new u(.026,10,8),ge);i.position.set(e,-.065,.098+(t===1?.018:0)),i.scale.set(1,.45,1.1),n.add(i)}),[-.032,.032].forEach(e=>{let t=new N(new ie(.0055,.042,4,8),xe);t.position.set(e,-.01,.175),t.rotation.x=.45,n.add(t)});let a=new N(new u(.046,12,10),ge);a.position.set(0,-.072,.005),a.scale.set(1.15,.42,1),n.add(a),e.add(n),Se.push({group:n,basePos:n.position.clone(),side:t});let o=new N(new u(.115,18,14),he);o.scale.set(.95,.66,1.32),o.position.set(t*.48,-.865,.11),o.rotation.y=t*.45,o.castShadow=!0,o.receiveShadow=!0,e.add(o)}let Ce=new E;Ce.position.set(.06,-.78,-.56),Ce.rotation.y=-.68,e.add(Ce);let we=new h({color:new k(`#de7c30`),roughness:.88,metalness:0}),Te=new h({color:new k(`#9a3d14`),roughness:.88,metalness:0}),Ee=new h({color:new k(`#fff6e8`),roughness:.88,metalness:0}),De=[],Oe=Ce,ke=[.24,.25,.25,.24,.23,.2],Ae=[.118,.122,.126,.128,.125,.118],je=[-.26,-.34,-.32,-.22,-.1,.08],Me=[.08,.2,.36,.44,.36,.18];for(let e=0;e<ke.length;e++){let t=new E;e===0?t.position.set(0,0,0):t.position.set(0,0,-ke[e-1]*.8),t.rotation.set(Me[e],je[e],0);let n=e===ke.length-1,r=e===1||e===3,i=new ie(Ae[e],ke[e]*.65,10,18);i.rotateX(Math.PI*.5),i.translate(0,0,-ke[e]*.4);let a=new N(i,n?Ee:r?Te:we);a.castShadow=!0,a.receiveShadow=!0,t.add(a),Oe.add(t),De.push({joint:t,restPitch:Me[e],restYaw:je[e]}),Oe=t}let U={time:0,baseScale:1,baseX:0,baseY:0,baseZ:0,blinkTimer:0,nextBlink:2.8,boopImpulse:0,boopPhase:0,eatTimer:0,purrTimer:0,pupilDilation:0,bellAngle:0,bellVelocity:0,happiness:.35,prevPosition:new g,velocity:new g,angularVelocity:new g,targetLook:new C(0,0),currentLook:new C(0,0)},W=new g(0,0,0),G=new g(0,0,0),K=new g(0,0,0),Ne=!1,Pe=!1,Fe=1,Ie=0,Le=0,Re=0,ze=0,Be=0,Ve=0;function He(e){if(e){if(r.color.set(e.baseColor).multiplyScalar(.55),b.color.set(e.tipColor).lerp(new k(e.baseColor),.35),e.eyeColor){let t=ce(e.eyeColor);t&&(f&&f.dispose(),f=t,_.map=f,_.needsUpdate=!0),_.emissive.set(e.eyeColor).multiplyScalar(.18)}e.collarColor&&se.color.set(e.collarColor),e.pawColor&&he.color.set(e.pawColor),e.tailColor&&we.color.set(e.tailColor),e.accentColor&&Te.color.set(e.coatPattern===0?e.accentColor:e.tailColor||e.baseColor),e.tailTipColor&&Ee.color.set(e.tailTipColor),e.noseColor&&O.color.set(e.noseColor),e.innerEarColor&&a.color.set(e.innerEarColor),e.secondaryColor&&o.color.set(e.secondaryColor)}}function Ue(e,t,n=!0,r=null){if(!e)return;Ne=!0;let i=U.baseScale,a=e.y+.94*i;if(U.targetLook.set(0,0),U.currentLook.set(0,0),Ve=1.4,r){let t=r.x-e.x,i=r.y-a,o=r.z-e.z,s=Math.max(.001,Math.hypot(t,o));ze=Math.atan2(t,o),Be=-Math.atan2(i,s)*.72,n||(Le=ze,Re=Be)}n?(K.copy(W),G.set(e.x,a,e.z),Fe=0,Pe=!0,Ie=Math.min(.65,Math.max(.18,K.distanceTo(G)*.22)),U.boopImpulse=.85,U.boopPhase=0):(W.set(e.x,a,e.z),G.copy(W),Pe=!1,Fe=1)}function We(e=!0){Ne=!1,ze=0,Be=0,Ve=0,U.targetLook.set(0,0),U.currentLook.set(0,0);let t=U.baseScale,n=U.baseX||0,r=U.baseZ||0,i=-.94+.94*t;e?(K.copy(W),G.set(n,i,r),Fe=0,Pe=!0,Ie=Math.min(.55,Math.max(.18,K.distanceTo(G)*.22)),U.boopImpulse=.85,U.boopPhase=0):(W.set(n,i,r),G.set(n,i,r),K.set(n,i,r),Le=0,Re=0,Pe=!1,Fe=1,U.boopImpulse=0,U.boopPhase=0)}function Ge(e,t=0,n=0){let r=Number.isFinite(e)&&e>0?e:1,i=Number.isFinite(t)?t:0,a=Number.isFinite(n)?n:0;U.baseScale=r,U.baseX=i,U.baseY=-.94*(1-r),U.baseZ=a,Ne||(W.set(i,-.94+.94*r,a),G.copy(W),K.copy(W),Le=0,Re=0,ze=0,Be=0)}function Ke(){U.boopImpulse=1,U.boopPhase=0,U.bellVelocity+=11.5}function qe(){U.eatTimer=1.65,U.boopImpulse=Math.max(U.boopImpulse,.85),U.boopPhase=0,U.bellVelocity+=13,U.happiness=Math.min(1,U.happiness+.22)}function q(){U.purrTimer=Math.max(U.purrTimer,.55),U.happiness=Math.min(1,U.happiness+.015)}function Je(t){return t.set(0,.3,.78),e.localToWorld(t)}let Ye=new g;function Xe(n,r,i=null,a=!1,o=null){let s=Math.min(Math.max(n,.001),.05);U.time+=s,Ve>0&&(Ve=Math.max(0,Ve-s)),U.eatTimer>0&&(U.eatTimer=Math.max(0,U.eatTimer-s)),U.purrTimer>0&&(U.purrTimer=Math.max(0,U.purrTimer-s));let c=!1;if(o){c=!0,Ye.copy(o).sub(W);let e=t.clamp(Ye.x*.42,-.5,.5),n=t.clamp((Ye.y-.42)*.38,-.35,.45);U.targetLook.set(e,n)}else r&&Ve<=0?U.targetLook.set(r.x*.36,r.y*.26):Ve>0&&U.targetLook.set(0,0);U.currentLook.lerp(U.targetLook,Math.min(1,s*8.5));let l=c||U.eatTimer>.2?1:0;U.pupilDilation=t.damp(U.pupilDilation,l,7.5,s),U.boopImpulse>.001?(U.boopPhase+=s*13.5,U.boopImpulse*=Math.exp(-s*3.5)):U.boopImpulse=0;let u=0;if(Pe){if(Fe+=s*3.4,Fe>=1)Fe=1,Pe=!1,W.copy(G),Ke();else{let e=Fe;W.lerpVectors(K,G,e),u=Math.sin(e*Math.PI)*Ie}}if((Ne||a)&&i){let e=i.x-W.x,t=i.y-W.y,n=i.z-W.z,r=Math.max(.001,Math.hypot(e,n));ze=Math.atan2(e,n),Be=-Math.atan2(t,r)*.72}else Ne||(ze=0,Be=0);let d=Math.atan2(Math.sin(ze-Le),Math.cos(ze-Le));Le+=d*Math.min(1,s*12),Re+=(Be-Re)*Math.min(1,s*12);let f=U.baseScale,p=U.purrTimer>.05,m=U.eatTimer>.05,h=Math.sin(U.time*1.9)*.016,g=m?Math.abs(Math.sin(U.time*13))*.022:0,_=Ne||a?Ve>0?0:.06:1,v=(Math.sin(+U.time)*.025+U.currentLook.x*.11*_)*f,y=(Math.sin(U.time*1.9)*.014+g+Math.abs(Math.sin(U.boopPhase))*U.boopImpulse*.22)*f,b=1+h+(m?Math.sin(U.time*13)*.024:0)+Math.cos(U.boopPhase*2)*U.boopImpulse*.08,x=e.position.x,S=e.position.y,C=e.position.z,w=e.rotation.z,E=e.rotation.y;e.position.set(W.x+v,W.y+y+u,W.z),e.scale.set(1/Math.sqrt(b)*f,b*f,1/Math.sqrt(b)*f),e.rotation.y=Le+U.currentLook.x*.36*_+Math.sin(U.time*.75)*(Ne?.015:.035),e.rotation.x=Re-U.currentLook.y*.22*_+Math.cos(U.time*1.6)*(Ne?.015:.025)+(m?Math.sin(U.time*14)*.055:0),e.rotation.z=-(v/f)*.28+Math.sin(U.boopPhase)*U.boopImpulse*.15,U.velocity.set((e.position.x-x)/(s*f),(e.position.y-S)/(s*f),(e.position.z-C)/(s*f)),U.angularVelocity.set(0,(e.rotation.y-E)/s,(e.rotation.z-w)/s);let ee=-52*U.bellAngle-5.4*U.bellVelocity+U.velocity.x*3.8;U.bellVelocity+=ee*s,U.bellAngle+=U.bellVelocity*s,H.rotation.z=t.clamp(U.bellAngle,-.55,.55);for(let e of Se){let t=m||U.boopImpulse>.2?Math.max(0,Math.sin(U.time*12+(e.side>0?0:Math.PI)))*.06:0;e.group.position.y=e.basePos.y+t,e.group.rotation.x=-t*3}let O=m?5.2:p?3.5:2.1+U.happiness*1,k=m?.28:p?.22:.16;De.forEach((e,t)=>{let n=U.time*O-t*.55;e.joint.rotation.y=e.restYaw+Math.sin(n)*k*(.55+t*.16),e.joint.rotation.x=e.restPitch+Math.cos(n*.6)*.055});for(let e of z){let t=Math.sin(U.time*(m?18:3.2)+e.side)*(m?.07:.022);e.group.rotation.z=t,e.group.rotation.y=-e.side*Math.abs(t)*.45}let A=.001+(U.eatTimer>.15?Math.max(0,Math.sin(U.eatTimer*12)*.5+.5)*V(.15,.5,U.eatTimer):0)*.98;L.scale.set(A,A,A),D.opacity=t.damp(D.opacity,p||m?.3:.12,6,s),U.blinkTimer+=s;let j=0;if(U.blinkTimer>U.nextBlink){let e=(U.blinkTimer-U.nextBlink)/.24;e<1?j=Math.sin(e*Math.PI):(U.blinkTimer=0,U.nextBlink=2.4+Math.random()*2.2)}p||U.boopImpulse>.25?j=1:m&&U.eatTimer<1.3&&U.eatTimer>.2&&(j=Math.max(j,.96));let M=t.lerp(-1.66,1.52,j),N=t.lerp(.56,1.04,U.pupilDilation),P=t.lerp(.94,1.04,U.pupilDilation);for(let e of T)e.lidPivot.rotation.x=t.damp(e.lidPivot.rotation.x,M,14,s),e.pupil.scale.set(N,P,1),e.pupil.position.x=U.currentLook.x*.028,e.pupil.position.y=-.002+U.currentLook.y*.022,e.catchlightMain.position.x=-e.side*.04+U.currentLook.x*.022,e.catchlightMain.position.y=.044+U.currentLook.y*.018}return{root:e,bodyMesh:i,bodyGeometry:n,skinMaterial:r,animState:U,applyBreedColors:He,setEnvironmentScale:Ge,triggerBoop:Ke,triggerFeedReaction:qe,triggerPetPurr:q,getMouthWorldPosition:Je,placeAt:Ue,resetPlacement:We,isPlaced:()=>Ne,getAnchorPosition:()=>W,update:Xe}}var Se=new f(-1,1,1,-1,0,1),Ce=new class extends T{constructor(){super(),this.setAttribute(`position`,new I([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new I([0,2,0,0,2,0],2))}},we=class{constructor(e){this._mesh=new N(Ce,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Se)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},Te=class{constructor(t,n,r){this.variables=[],this.currentTextureIndex=0;let i=z,a={passThruTexture:{value:null}},s=u(p(),a),c=new we(s);this.setDataType=function(e){return i=e,this},this.addVariable=function(e,t,n){let r={name:e,initialValueTexture:n,material:this.createShaderMaterial(t),dependencies:null,renderTargets:[],wrapS:null,wrapT:null,minFilter:o,magFilter:o};return this.variables.push(r),r},this.setVariableDependencies=function(e,t){e.dependencies=t},this.init=function(){if(r.capabilities.maxVertexTextures===0)return`No support for vertex shader textures.`;for(let e=0;e<this.variables.length;e++){let r=this.variables[e];r.renderTargets[0]=this.createRenderTarget(t,n,r.wrapS,r.wrapT,r.minFilter,r.magFilter),r.renderTargets[1]=this.createRenderTarget(t,n,r.wrapS,r.wrapT,r.minFilter,r.magFilter),this.renderTexture(r.initialValueTexture,r.renderTargets[0]),this.renderTexture(r.initialValueTexture,r.renderTargets[1]);let i=r.material,a=i.uniforms;if(r.dependencies!==null)for(let e=0;e<r.dependencies.length;e++){let t=r.dependencies[e];if(t.name!==r.name){let e=!1;for(let n=0;n<this.variables.length;n++)if(t.name===this.variables[n].name){e=!0;break}if(!e)return`Variable dependency not found. Variable=`+r.name+`, dependency=`+t.name}a[t.name]={value:null},i.fragmentShader=`
uniform sampler2D `+t.name+`;
`+i.fragmentShader}}return this.currentTextureIndex=0,null},this.compute=function(){let e=this.currentTextureIndex,t=+(this.currentTextureIndex===0);for(let n=0,r=this.variables.length;n<r;n++){let r=this.variables[n];if(r.dependencies!==null){let t=r.material.uniforms;for(let n=0,i=r.dependencies.length;n<i;n++){let i=r.dependencies[n];t[i.name].value=i.renderTargets[e].texture}}this.doRenderTarget(r.material,r.renderTargets[t])}this.currentTextureIndex=t},this.getCurrentRenderTarget=function(e){return e.renderTargets[this.currentTextureIndex]},this.getAlternateRenderTarget=function(e){return e.renderTargets[+(this.currentTextureIndex===0)]},this.dispose=function(){c.dispose();let e=this.variables;for(let t=0;t<e.length;t++){let n=e[t];n.initialValueTexture&&n.initialValueTexture.dispose();let r=n.renderTargets;for(let e=0;e<r.length;e++)r[e].dispose()}};function l(e){e.defines.resolution=`vec2( `+t.toFixed(1)+`, `+n.toFixed(1)+` )`}this.addResolutionDefine=l;function u(e,t){t||={};let n=new d({name:`GPUComputationShader`,uniforms:t,vertexShader:f(),fragmentShader:e});return l(n),n}this.createShaderMaterial=u,this.createRenderTarget=function(r,a,o,s,c,l){return r||=t,a||=n,o||=1001,s||=1001,c||=1003,l||=1003,new e(r,a,{wrapS:o,wrapT:s,minFilter:c,magFilter:l,format:b,type:i,depthBuffer:!1})},this.createTexture=function(){let e=new Float32Array(t*n*4),r=new te(e,t,n,b,z);return r.needsUpdate=!0,r},this.renderTexture=function(e,t){a.passThruTexture.value=e,this.doRenderTarget(s,t),a.passThruTexture.value=null},this.doRenderTarget=function(e,t){let n=r.getRenderTarget(),i=r.xr.enabled,a=r.shadowMap.autoUpdate;r.xr.enabled=!1,r.shadowMap.autoUpdate=!1,c.material=e,r.setRenderTarget(t),c.render(r),c.material=s,r.xr.enabled=i,r.shadowMap.autoUpdate=a,r.setRenderTarget(n)};function f(){return`void main()	{

	gl_Position = vec4( position, 1.0 );

}
`}function p(){return`uniform sampler2D passThruTexture;

void main() {

	vec2 uv = gl_FragCoord.xy / resolution.xy;

	gl_FragColor = texture2D( passThruTexture, uv );

}
`}}},Ee=128,De=`
  uniform float uTime;
  uniform float uDelta;
  uniform float uStiffness;
  uniform float uDamping;
  uniform float uGravity;
  uniform float uWindStrength;
  uniform vec3 uCreatureVelocity;
  uniform vec3 uCreatureAngularVel;
  uniform vec3 uPointerLocalPos;
  uniform vec3 uPointerVelocity;
  uniform float uPointerActive;
  uniform float uBoopShockwave;

  // Compact 3D pseudo-curl turbulence for organic wind gusts
  vec3 windField(vec3 p, float t) {
    float wx = sin(p.y * 3.1 + t * 2.4) * cos(p.z * 2.7 + t * 1.9)
             + 0.5 * sin(p.z * 6.3 - t * 4.1);
    float wy = 0.35 * cos(p.x * 3.5 + t * 2.1) * sin(p.z * 2.9 + t * 1.7);
    float wz = cos(p.x * 2.8 - t * 2.2) * sin(p.y * 3.4 + t * 2.0);
    return vec3(wx, wy, wz);
  }

  void main() {
    vec2 uv = gl_FragCoord.xy / resolution.xy;

    // Reconstruct spherical surface direction for this simulation texel
    float theta = (uv.x * 2.0 - 1.0) * 3.14159265;
    float phi = (1.0 - uv.y) * 3.14159265;
    vec3 surfNormal = normalize(vec3(
      sin(phi) * sin(theta),
      cos(phi),
      sin(phi) * cos(theta)
    ));

    vec4 posData = texture2D(texturePosition, uv);
    vec4 velData = texture2D(textureVelocity, uv);
    vec3 disp = posData.xyz;
    float combMemory = posData.w;
    vec3 vel = velData.xyz;

    float dt = clamp(uDelta, 0.001, 0.033);

    // 1. Hookean angular spring restoring force toward rest pose
    vec3 force = -uStiffness * disp;

    // 2. Tangential gravity droop (prevents hair from collapsing inward into the body)
    vec3 gravVec = vec3(0.0, -uGravity, 0.0);
    vec3 tangentGravity = gravVec - surfNormal * min(0.0, dot(gravVec, surfNormal));
    force += tangentGravity;

    // 3. Gentle creature movement & rotational inertia (silky secondary motion)
    vec3 linearInertia = -uCreatureVelocity * 1.15;
    vec3 rotationalInertia = -cross(uCreatureAngularVel, surfNormal) * 1.35;
    force += linearInertia + rotationalInertia;

    // 4. Whisper-soft studio breeze
    vec3 wind = windField(surfNormal * 1.4, uTime) * uWindStrength;
    force += wind;

    // 5. Soft click-to-boop radial ripple (critically damped, never harsh)
    if (uBoopShockwave > 0.01) {
      float waveFront = (1.0 - uBoopShockwave) * 2.1;
      float dFront = abs(distance(surfNormal, vec3(0.0, 0.1, 0.98)) - waveFront);
      if (dFront < 0.42) {
        float ripple = pow(1.0 - dFront / 0.42, 1.6) * uBoopShockwave;
        vec3 radial = normalize(surfNormal - vec3(0.0, 0.1, 0.98) + vec3(0.0, 1e-4, 0.0));
        force += radial * ripple * 8.5;
      }
    }

    // Semi-implicit Euler / Verlet velocity integration with exponential damping
    vel = (vel + force * dt) * exp(-uDamping * dt);

    // Clamp max velocity for guaranteed numerical stability
    float speed = length(vel);
    if (speed > 6.0) {
      vel = (vel / speed) * 6.0;
    }

    gl_FragColor = vec4(vel, combMemory);
  }
`,Oe=`
  uniform float uDelta;
  uniform vec3 uPointerLocalPos;
  uniform float uPointerActive;

  void main() {
    vec2 uv = gl_FragCoord.xy / resolution.xy;
    float theta = (uv.x * 2.0 - 1.0) * 3.14159265;
    float phi = (1.0 - uv.y) * 3.14159265;
    vec3 surfNormal = normalize(vec3(
      sin(phi) * sin(theta),
      cos(phi),
      sin(phi) * cos(theta)
    ));

    vec4 posData = texture2D(texturePosition, uv);
    vec4 velData = texture2D(textureVelocity, uv);
    vec3 disp = posData.xyz;
    float combMemory = posData.w;
    vec3 vel = velData.xyz;

    float dt = clamp(uDelta, 0.001, 0.033);
    disp += vel * dt;

    // Prevent hair from penetrating inward along the surface normal
    float inward = dot(disp, surfNormal);
    if (inward < -0.15) {
      disp -= surfNormal * (inward + 0.15);
    }

    // Elastic length constraint (prevents infinite stretching under extreme forces)
    float maxDisp = 0.85;
    float dLen = length(disp);
    if (dLen > maxDisp) {
      disp = (disp / dLen) * maxDisp;
    }

    // Track recently petted/groomed regions in alpha channel for subtle sheen boost
    combMemory *= exp(-dt * 1.2);
    if (uPointerActive > 0.5) {
      float dist = distance(surfNormal, normalize(uPointerLocalPos + vec3(0.0, 0.0, 1e-5)));
      if (dist < 0.45) {
        combMemory = min(1.0, combMemory + (1.0 - dist / 0.45) * dt * 8.0);
      }
    }

    gl_FragColor = vec4(disp, combMemory);
  }
`;function ke(e){let t=null,n=null,r=null,i=null,a=!1;i=new te(new Float32Array(64),4,4,b,z),i.needsUpdate=!0;try{t=new Te(Ee,Ee,e),e.capabilities.isWebGL2,t.setDataType(R);let i=t.createTexture(),o=t.createTexture();n=t.addVariable(`texturePosition`,Oe,i),r=t.addVariable(`textureVelocity`,De,o),t.setVariableDependencies(r,[n,r]),t.setVariableDependencies(n,[n,r]),r.material.uniforms.uTime={value:0},r.material.uniforms.uDelta={value:.016},r.material.uniforms.uStiffness={value:24},r.material.uniforms.uDamping={value:8.4},r.material.uniforms.uGravity={value:2.2},r.material.uniforms.uWindStrength={value:.1},r.material.uniforms.uCreatureVelocity={value:new g},r.material.uniforms.uCreatureAngularVel={value:new g},r.material.uniforms.uPointerLocalPos={value:new g(0,0,1)},r.material.uniforms.uPointerVelocity={value:new g},r.material.uniforms.uPointerActive={value:0},r.material.uniforms.uBoopShockwave={value:0},n.material.uniforms.uDelta={value:.016},n.material.uniforms.uPointerLocalPos={value:new g(0,0,1)},n.material.uniforms.uPointerActive={value:0};let s=t.init();s===null?a=!0:console.warn(`GPGPU fallback mode enabled:`,s)}catch{console.warn(`GPGPU initialization fell back to analytical shader physics`)}function o({time:e,dt:o,windStrength:s,creatureVelocity:c,creatureAngularVel:l,pointerLocalPos:u,pointerVelocity:d,pointerActive:f,boopShockwave:p}){if(!a||!t)return i;let m=r.material.uniforms,h=n.material.uniforms;return m.uTime.value=e,m.uDelta.value=o,m.uWindStrength.value=s,m.uCreatureVelocity.value.copy(c),m.uCreatureAngularVel.value.copy(l),m.uPointerLocalPos.value.copy(u),m.uPointerVelocity.value.copy(d),m.uPointerActive.value=+!!f,m.uBoopShockwave.value=p,h.uDelta.value=o,h.uPointerLocalPos.value.copy(u),h.uPointerActive.value=+!!f,t.compute(),t.getCurrentRenderTarget(n).texture}return{step:o,get isGPGPUActive(){return a},get fallbackTexture(){return i}}}var Ae=`
  uniform vec3 uBaseColor;
  uniform vec3 uTipColor;
  uniform vec3 uSecondaryColor;
  uniform vec3 uAccentColor;
  uniform float uCoatPattern;
  uniform float uRoughness;
  uniform float uSpecular;
  uniform float uFurDensity;
  uniform vec3 uKeyLightDir;
  uniform vec3 uKeyLightColor;
  uniform float uKeyLightIntensity;
  uniform vec3 uRimLightDir;
  uniform vec3 uRimLightColor;
  uniform float uRimIntensity;
  uniform float uAmbientIntensity;
  uniform vec3 uEnvSkyColor;
  uniform vec3 uEnvGroundColor;
  uniform float uEnvTintStrength;

  // Shift hair tangent along surface normal to model tilted cuticle scales (Marschner 2003)
  vec3 shiftTangent(vec3 T, vec3 N, float shift) {
    return normalize(T + N * shift);
  }

  // Anisotropic Kajiya-Kay / Marschner longitudinal specular lobe
  float hairSpecularLobe(vec3 T, vec3 N, vec3 V, vec3 L, float roughness) {
    vec3 H = normalize(L + V + vec3(1e-6, 1e-6, 1e-6));
    float dotTH = clamp(dot(T, H), -1.0, 1.0);
    float sinTH = sqrt(max(1e-5, 1.0 - dotTH * dotTH));
    float hemiVis = smoothstep(-0.25, 0.15, dot(N, L));
    // Map physical roughness [0.05..0.95] to longitudinal exponent [220..10]
    float exponent = mix(220.0, 10.0, clamp(roughness * roughness, 0.0, 1.0));
    // Energy-conserving normalization factor
    float normFactor = (exponent + 2.0) / 8.0;
    return hemiVis * pow(sinTH, exponent) * normFactor * 0.095;
  }

  // Procedural feline coat pattern evaluation aligned to anatomical kitten head, muzzle, ears, chest & paws
  void evaluateCatCoatPigment(vec3 p, out vec3 outBase, out vec3 outTip) {
    outBase = uBaseColor;
    outTip = uTipColor;

    // Cute snowy-white chest ruff, twin whisker-pad muzzle, and lower front mittens
    float chestBib = smoothstep(0.42, 0.14, length((p - vec3(0.0, -0.26, 0.44)) * vec3(1.25, 0.78, 1.0)));
    float muzzleBib = smoothstep(0.26, 0.08, length((p - vec3(0.0, 0.295, 0.62)) * vec3(0.95, 1.32, 1.0)));
    float pawMittens = smoothstep(-0.58, -0.78, p.y) * smoothstep(0.18, 0.42, p.z);
    float frontWhite = clamp(max(max(chestBib, muzzleBib), pawMittens), 0.0, 1.0);

    // Pattern 0: Ginger Tabby (marmalade stripes + crisp forehead 'M' + creamy bib/muzzle/mittens)
    if (uCoatPattern < 0.5) {
      float bodyStripeWave = sin(p.y * 18.0 + sin(p.x * 5.2) * 1.3 + p.z * 3.5);
      float bodyStripe = smoothstep(0.22, 0.84, bodyStripeWave) * smoothstep(0.06, -0.14, p.y) * smoothstep(0.42, 0.08, p.z);
      float cheekStripe = smoothstep(0.32, 0.85, sin((p.y - 0.36) * 28.0 + abs(p.x) * 8.0))
        * smoothstep(0.24, 0.44, abs(p.x))
        * smoothstep(0.58, 0.44, p.y)
        * smoothstep(0.24, 0.36, p.y)
        * smoothstep(0.02, 0.32, p.z);
      float foreheadM = smoothstep(0.28, 0.82, sin(abs(p.x) * 32.0 - (p.y - 0.58) * 14.0))
        * smoothstep(0.24, 0.04, abs(p.x))
        * smoothstep(0.58, 0.68, p.y)
        * smoothstep(0.88, 0.74, p.y)
        * smoothstep(0.22, 0.48, p.z);
      float stripeAmt = clamp(max(max(bodyStripe * 0.68, foreheadM * 0.82), cheekStripe * 0.55), 0.0, 1.0);
      outBase = mix(outBase, uAccentColor, stripeAmt);
      outTip = mix(outTip, uAccentColor * 1.16, stripeAmt * 0.86);
      outBase = mix(outBase, uSecondaryColor * 0.86, frontWhite * 0.94);
      outTip = mix(outTip, uSecondaryColor, frontWhite * 0.98);
    }
    // Pattern 1: Tuxedo (velvety charcoal coat + crisp white chest V-bib, muzzle & white mittens)
    else if (uCoatPattern < 1.5) {
      float bibMask = smoothstep(0.30, 0.58, frontWhite);
      outBase = mix(outBase, uSecondaryColor * 0.88, bibMask);
      outTip = mix(outTip, uSecondaryColor, bibMask);
    }
    // Pattern 2: Calico Cream (porcelain-cream base with harmonious ginger & espresso patches)
    else if (uCoatPattern < 2.5) {
      float leftEarGinger = smoothstep(0.56, 0.22, length(p - vec3(-0.34, 0.82, 0.08)));
      float flankGinger = smoothstep(0.58, 0.24, length(p - vec3(0.42, -0.42, -0.10)));
      float rightEarDark = smoothstep(0.50, 0.18, length(p - vec3(0.36, 0.84, 0.06)));
      float backDark = smoothstep(0.62, 0.24, length(p - vec3(-0.36, -0.44, -0.32)));
      float gingerPatch = clamp(max(leftEarGinger, flankGinger), 0.0, 1.0) * (1.0 - muzzleBib * 0.9);
      float darkPatch = clamp(max(rightEarDark, backDark), 0.0, 1.0) * (1.0 - frontWhite * 0.9);
      outBase = mix(outBase, uSecondaryColor * 0.78, gingerPatch);
      outTip = mix(outTip, uSecondaryColor, gingerPatch);
      outBase = mix(outBase, uAccentColor * 0.76, darkPatch);
      outTip = mix(outTip, uAccentColor * 1.12, darkPatch);
    }
    // Pattern 3: Russian Blue (plush cool slate undercoat with luminous frosted silver ruff)
    else if (uCoatPattern < 3.5) {
      float ruffFrost = clamp(chestBib * 0.52 + smoothstep(0.55, 1.15, p.y) * 0.22, 0.0, 1.0);
      outTip = mix(outTip, uSecondaryColor, ruffFrost * 0.52);
    }
    // Pattern 4: Siamese (creamy latte coat with velvety chocolate mask, pointed ears & dark mittens)
    else {
      float faceMask = smoothstep(0.40, 0.16, length((p - vec3(0.0, 0.40, 0.56)) * vec3(0.92, 1.15, 0.95)));
      float earPoint = smoothstep(0.76, 1.04, p.y);
      float pointAmt = clamp(max(max(faceMask, earPoint), pawMittens * 0.92), 0.0, 1.0);
      outBase = mix(outBase, uAccentColor * 0.75, pointAmt);
      outTip = mix(outTip, uAccentColor * 1.08, pointAmt * 0.94);
    }
  }

  // Evaluate complete Physical Hair Shading (R + TRT + TT + Beer-Lambert Deep Shadow + Follicle AO)
  vec3 evaluatePhysicalHairShading(
    vec3 worldPos,
    vec3 localPos,
    vec3 surfNormal,
    vec3 hairTangent,
    float h,
    float strandSeed,
    float combMemory
  ) {
    vec3 N = normalize(surfNormal);
    vec3 T = normalize(hairTangent);
    vec3 V = normalize(cameraPosition - worldPos);
    vec3 L = normalize(uKeyLightDir);
    vec3 Lrim = normalize(uRimLightDir);

    vec3 coatBase;
    vec3 coatTip;
    evaluateCatCoatPigment(localPos, coatBase, coatTip);

    // 1. Root-to-Tip Melanin / Pigment Gradient with per-strand micro-variation
    float rootTipMix = smoothstep(0.05, 0.92, pow(h, 0.82));
    vec3 strandTint = mix(vec3(0.93), vec3(1.07), fract(strandSeed * 13.37));
    vec3 albedo = mix(coatBase, coatTip, rootTipMix) * strandTint;

    // 2. Follicle Ambient Occlusion (soft warm occlusion near skin roots)
    float follicleAO = mix(0.28, 1.0, pow(clamp(h, 0.0, 1.0), 0.72));

    // 3. Soft Studio Beer-Lambert Volumetric Self-Shadowing & Smooth Wrap Diffuse
    float NdotL = dot(N, L);
    float opticalDepth = (1.0 - h) * (0.42 + 0.45 * uFurDensity) / max(0.30, NdotL * 0.45 + 0.62);
    float deepShadow = exp(-opticalDepth * 1.18);
    float wrapDiffuse = clamp((NdotL + 0.58) / 1.58, 0.0, 1.0);
    float fillWrap = clamp((dot(N, normalize(vec3(-L.x, 0.35, 0.72))) + 0.50) / 1.50, 0.0, 1.0);

    // 4. Primary Specular Lobe (R): Soft silky cuticle sheen shifted toward root
    float sheenBoost = 1.0 + combMemory * 0.25;
    vec3 tPrimary = shiftTangent(T, N, -0.16 + (strandSeed - 0.5) * 0.05);
    float specR = hairSpecularLobe(tPrimary, N, V, L, uRoughness) * uSpecular * 0.55 * sheenBoost;
    vec3 colorR = specR * uKeyLightColor * mix(vec3(1.0), albedo, 0.25);

    // 5. Secondary Specular Lobe (TRT): Gentle internal pigment warmth
    vec3 tSecondary = shiftTangent(T, N, 0.24 + (strandSeed - 0.5) * 0.08);
    float glint = 0.85 + 0.30 * sin(strandSeed * 62.83);
    float specTRT = hairSpecularLobe(tSecondary, N, V, L, min(1.0, uRoughness * 1.4)) * uSpecular * 0.42 * glint;
    vec3 colorTRT = specTRT * mix(albedo, coatTip, 0.55) * uKeyLightColor * 0.75;

    // 6. Subtle Forward Subsurface Scattering / Rim Halo (TT)
    float forwardKey = pow(clamp(dot(V, -L + N * 0.40), 0.0, 1.0), 3.2);
    float forwardRim = pow(clamp(dot(V, -Lrim + N * 0.45), 0.0, 1.0), 2.6);
    float fresnelRim = pow(1.0 - max(0.0, dot(N, V)), 3.0);
    vec3 scatterTT = (
      forwardKey * uKeyLightColor * 0.16 +
      (forwardRim * 0.34 + fresnelRim * 0.28) * uRimLightColor * uRimIntensity
    ) * mix(coatBase, coatTip, 0.72) * (0.35 + 0.65 * h);

    // 7. Smooth Daylight Softbox Hemisphere Fill Lighting
    vec3 baseSkyColor = mix(coatTip, vec3(0.95, 0.96, 0.98), 0.58);
    vec3 baseGroundColor = mix(coatBase * 0.48, vec3(0.76, 0.72, 0.67), 0.35);
    vec3 skyColor = mix(baseSkyColor, uEnvSkyColor, uEnvTintStrength);
    vec3 groundColor = mix(baseGroundColor, uEnvGroundColor, uEnvTintStrength);
    vec3 hemiFill = mix(groundColor, skyColor, N.y * 0.5 + 0.5) * uAmbientIntensity;

    // Physically balanced studio combination (no highlight blowout)
    vec3 balancedKeyTint = mix(vec3(1.0), uKeyLightColor, 0.45);
    vec3 directDiffuse = albedo * balancedKeyTint * uKeyLightIntensity * (wrapDiffuse * deepShadow + fillWrap * 0.14);
    vec3 directSpec = (colorR + colorTRT) * uKeyLightIntensity * deepShadow * (0.25 + 0.75 * h);
    vec3 ambientTerm = albedo * hemiFill * follicleAO;

    return directDiffuse + directSpec + scatterTT + ambientTerm;
  }
`,je=`
  attribute float aFollicleMask;
  attribute vec3 aGroomTangent;
  attribute float aShellIndex;

  uniform sampler2D uPhysicsTex;
  uniform float uFurLength;
  uniform float uClumping;
  uniform float uCurliness;
  uniform float uTime;
  uniform float uWindStrength;
  uniform vec3 uPointerLocalPos;
  uniform vec3 uPointerStrokeVel;
  uniform float uPointerActive;
  uniform float uGpuFurMode;
  uniform float uShellCountScale;
  uniform vec3 uWebGLInertia;
  uniform float uBoopShockwave;

  varying float vLayerHeight;
  varying float vFollicleMask;
  varying vec2 vSurfUv;
  varying vec3 vLocalPos;
  varying vec3 vWorldPos;
  varying vec3 vSurfNormal;
  varying vec3 vHairTangent;
  varying float vCombMemory;

  vec2 normalToSphericalUV(vec3 n) {
    vec3 d = normalize(n);
    float u = atan(d.x, d.z) / (2.0 * 3.14159265) + 0.5;
    float v = 1.0 - acos(clamp(d.y, -1.0, 1.0)) / 3.14159265;
    return vec2(u, v);
  }

  void main() {
    float h = clamp(aShellIndex * uShellCountScale, 0.0, 1.0);
    vLayerHeight = h;
    vFollicleMask = aFollicleMask;
    vSurfUv = uv;
    vLocalPos = position;

    vec3 localNormal = normalize(normal);
    vec3 groomDir = normalize(aGroomTangent);
    vec3 sideDir = normalize(cross(localNormal, groomDir) + vec3(1e-4, 0.0, 0.0));

    // Sample GPGPU ping-pong Verlet displacement texture (or analytical WebGL spring inertia when GPU Fur is off)
    vec3 gpuDisp = vec3(0.0);
    vCombMemory = 0.0;
    if (uGpuFurMode > 0.5) {
      vec2 simUV = normalToSphericalUV(localNormal);
      vec4 gpgpuData = texture2D(uPhysicsTex, simUV);
      gpuDisp = gpgpuData.xyz;
      vCombMemory = gpgpuData.w;
    } else {
      vec3 tangInertia = uWebGLInertia - localNormal * min(0.0, dot(uWebGLInertia, localNormal));
      gpuDisp = tangInertia;
      if (uBoopShockwave > 0.01) {
        float waveFront = (1.0 - uBoopShockwave) * 2.2;
        float dFront = abs(distance(localNormal, vec3(0.0, 0.1, 0.98)) - waveFront);
        if (dFront < 0.38) {
          float ripple = (1.0 - dFront / 0.38) * uBoopShockwave;
          vec3 radial = normalize(localNormal - vec3(0.0, 0.1, 0.98) + vec3(0.0, 1e-4, 0.0));
          gpuDisp += radial * ripple * 0.65;
        }
      }
    }

    // Analytical high-frequency wind & pointer fallback blend
    float bendFactor = pow(h, 1.55);
    vec3 windWave = vec3(
      sin(position.y * 4.2 + uTime * 2.6) * 0.08,
      cos(position.x * 3.8 + uTime * 2.1) * 0.04,
      cos(position.z * 4.0 - uTime * 2.4) * 0.08
    ) * uWindStrength;

    // Silky, singularity-free 3D local velvet petting & directional combing (continuous uPointerActive 0..1)
    vec3 pointerPush = vec3(0.0);
    if (uPointerActive > 0.002) {
      vec3 diff = position - uPointerLocalPos;
      float pDist = length(diff);
      if (pDist < 0.44) {
        float t = 1.0 - pDist / 0.44;
        float smoothFalloff = t * t * (3.0 - 2.0 * t) * uPointerActive;
        // Singularity-free gentle radial part (zero discontinuity right under cursor!)
        vec3 away = diff / sqrt(dot(diff, diff) + 0.03);
        vec3 strokeDir = uPointerStrokeVel * 0.62 + away * 0.22;
        // Keep hair smoothly tangent to the skin so it combs naturally without poking inward
        strokeDir -= localNormal * dot(strokeDir, localNormal);
        pointerPush = strokeDir * smoothFalloff;
        vCombMemory = max(vCombMemory, smoothFalloff * 0.85);
      }
    }

    float effectiveLen = uFurLength * aFollicleMask;

    // Spatially coherent smooth wave/curl field shared across adjacent locks
    float lockPhase = dot(position, vec3(5.4, 6.2, 5.0));
    float curlFreq = mix(3.2, 7.8, uCurliness);
    float wavePhase = h * curlFreq + lockPhase;
    float smoothEnv = h * h * (3.0 - 2.0 * h);
    float waveAmp = uCurliness * effectiveLen * 0.28 * smoothEnv;
    vec3 waveOffset = (sideDir * sin(wavePhase) + groomDir * (cos(wavePhase) - 1.0) * 0.55) * waveAmp;
    vec3 waveTangent = (sideDir * cos(wavePhase) - groomDir * sin(wavePhase) * 0.55) * (waveAmp * curlFreq);

    vec3 totalOffset =
      localNormal * (h * effectiveLen) +
      groomDir * (bendFactor * effectiveLen * (0.28 + 0.18 * uClumping)) +
      waveOffset +
      (gpuDisp * 0.42 + windWave + pointerPush) * bendFactor * effectiveLen;

    vec3 displacedLocal = position + totalOffset;
    vec4 worldPosition = modelMatrix * vec4(displacedLocal, 1.0);
    vWorldPos = worldPosition.xyz;

    vSurfNormal = normalize(mat3(modelMatrix) * localNormal);
    // Instantaneous tangent along the curved & wavy hair trajectory (dPos/dh)
    vec3 localHairDir = normalize(
      localNormal * effectiveLen +
      groomDir * (1.55 * pow(max(0.05, h), 0.55) * effectiveLen * (0.28 + 0.18 * uClumping)) +
      waveTangent +
      (gpuDisp * 0.42 + windWave + pointerPush) * (1.55 * pow(max(0.05, h), 0.55) * effectiveLen)
    );
    vHairTangent = normalize(mat3(modelMatrix) * localHairDir);

    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`,Me=`
  ${Ae}

  uniform float uClumping;
  uniform float uCurliness;
  uniform float uGpuFurMode;

  varying float vLayerHeight;
  varying float vFollicleMask;
  varying vec2 vSurfUv;
  varying vec3 vLocalPos;
  varying vec3 vWorldPos;
  varying vec3 vSurfNormal;
  varying vec3 vHairTangent;
  varying float vCombMemory;

  vec3 hash23(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * vec3(443.897, 441.423, 437.195));
    p3 += dot(p3, p3.yzx + 19.19);
    return fract((p3.xxz + p3.yxx) * p3.zyx);
  }

  void main() {
    if (vFollicleMask < 0.04) {
      discard;
    }

    // Uniform surface-locked per-part UVs (zero stretching across ears, head, neck, torso, and legs)
    float gridScale = mix(46.0, 82.0, clamp(uFurDensity, 0.0, 1.0));
    vec2 baseUV = vSurfUv;
    vec2 warpedUV = baseUV + 0.008 * sin(baseUV.yx * 26.0);
    vec2 sampleUV = warpedUV * gridScale;

    // Clumping: pull 2D surface coordinates toward macro-tuft centers as h -> 1
    vec2 clumpGrid = warpedUV * (gridScale * 0.24);
    vec2 clumpFract = fract(clumpGrid) - 0.5;
    sampleUV -= clumpFract * (vLayerHeight * uClumping * 1.65);

    vec2 cellId = floor(sampleUV);
    vec2 cellLocal = fract(sampleUV) - 0.5;
    vec3 rand = hash23(cellId);

    // Smooth per-fiber height taper instead of binary salt-and-pepper cell holes
    float densityFactor = clamp(uFurDensity * 1.08, 0.22, 1.0) * clamp(vFollicleMask * 1.15, 0.0, 1.0);
    float fiberMaxH = mix(0.32, 1.0, rand.z) * densityFactor;
    if (vLayerHeight > fiberMaxH) {
      discard;
    }

    // Gentle helical offset inside each 2D surface cell
    float curlFreq = mix(3.2, 7.8, uCurliness);
    float curlAngle = vLayerHeight * curlFreq + rand.x * 6.28318;
    float smoothEnv = vLayerHeight * vLayerHeight * (3.0 - 2.0 * vLayerHeight);
    float curlRadius = (0.03 * uClumping + 0.12 * uCurliness) * smoothEnv;
    vec2 strandCenter = (rand.xy - 0.5) * 0.22 + vec2(cos(curlAngle), sin(curlAngle)) * curlRadius;
    float distToAxis = length(cellLocal - strandCenter);

    // Conical hair profile tapering smoothly from plush solid undercoat to fine tip
    float normH = clamp(vLayerHeight / max(0.15, fiberMaxH), 0.0, 1.0);
    float maxRadius = 0.62 * (1.0 - pow(normH, 1.25));
    if (distToAxis > maxRadius) {
      discard;
    }

    vec3 color = evaluatePhysicalHairShading(
      vWorldPos,
      vLocalPos,
      vSurfNormal,
      vHairTangent,
      vLayerHeight,
      rand.x,
      vCombMemory
    );

    gl_FragColor = vec4(color, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`,U=`
  attribute vec3 aRootPos;
  attribute vec3 aRootNormal;
  attribute vec3 aGroomDir;
  attribute vec3 aClumpOffset;
  attribute float aStrandSeed;
  attribute float aMaskValue;

  uniform sampler2D uPhysicsTex;
  uniform float uFurLength;
  uniform float uFurDensity;
  uniform float uClumping;
  uniform float uCurliness;
  uniform float uTime;
  uniform float uWindStrength;
  uniform vec3 uPointerLocalPos;
  uniform vec3 uPointerStrokeVel;
  uniform float uPointerActive;
  uniform float uGpuFurMode;
  uniform vec3 uWebGLInertia;
  uniform float uBoopShockwave;

  varying float vHeight;
  varying float vRibbonU;
  varying float vStrandSeed;
  varying vec3 vLocalPos;
  varying vec3 vWorldPos;
  varying vec3 vSurfNormal;
  varying vec3 vHairTangent;
  varying float vCombMemory;

  vec2 normalToSphericalUV(vec3 n) {
    vec3 d = normalize(n);
    float u = atan(d.x, d.z) / (2.0 * 3.14159265) + 0.5;
    float v = 1.0 - acos(clamp(d.y, -1.0, 1.0)) / 3.14159265;
    return vec2(u, v);
  }

  void main() {
    float h = position.y; // [0..1] along the 20-segment smooth curve
    vHeight = h;
    vRibbonU = position.x; // [-1..1] across ribbon width
    vStrandSeed = aStrandSeed;
    vLocalPos = aRootPos;

    // Density culling in vertex shader (collapse inactive strands to zero area)
    if (aStrandSeed > uFurDensity || aMaskValue < 0.05) {
      gl_Position = vec4(2.0, 2.0, 2.0, 0.0);
      return;
    }

    vec3 N = normalize(aRootNormal);
    vec3 G = normalize(aGroomDir);
    vec3 sideVec = normalize(cross(N, G) + vec3(1e-4, 0.0, 0.0));

    // Sample GPGPU Verlet texture in GPU Fur mode, or analytical WebGL spring inertia in default WebGL mode
    vec3 gpuDisp = vec3(0.0);
    vCombMemory = 0.0;
    if (uGpuFurMode > 0.5) {
      vec2 simUV = normalToSphericalUV(N);
      vec4 gpgpuData = texture2D(uPhysicsTex, simUV);
      gpuDisp = gpgpuData.xyz;
      vCombMemory = gpgpuData.w;
    } else {
      gpuDisp = uWebGLInertia - N * min(0.0, dot(uWebGLInertia, N));
      if (uBoopShockwave > 0.01) {
        float waveFront = (1.0 - uBoopShockwave) * 2.2;
        float dFront = abs(distance(N, vec3(0.0, 0.1, 0.98)) - waveFront);
        if (dFront < 0.38) {
          float ripple = (1.0 - dFront / 0.38) * uBoopShockwave;
          vec3 radial = normalize(N - vec3(0.0, 0.1, 0.98) + vec3(0.0, 1e-4, 0.0));
          gpuDisp += radial * ripple * 0.65;
        }
      }
    }

    float lenVariation = 0.82 + 0.36 * fract(aStrandSeed * 17.31);
    float totalLen = uFurLength * aMaskValue * lenVariation * 1.15;

    // Smooth cantilever bend along the hair shaft
    float bend = pow(h, 1.55);
    float smoothEnv = h * h * (3.0 - 2.0 * h);

    vec3 windWave = vec3(
      sin(aRootPos.y * 4.4 + uTime * 2.7 + aStrandSeed * 3.14) * 0.08,
      cos(aRootPos.x * 3.9 + uTime * 2.2) * 0.04,
      cos(aRootPos.z * 4.1 - uTime * 2.5 + aStrandSeed * 3.14) * 0.08
    ) * uWindStrength;

    // Silky, singularity-free 3D local velvet petting & directional combing (continuous uPointerActive 0..1)
    vec3 pointerPush = vec3(0.0);
    if (uPointerActive > 0.002) {
      vec3 diff = aRootPos - uPointerLocalPos;
      float pDist = length(diff);
      if (pDist < 0.46) {
        float t = 1.0 - pDist / 0.46;
        float smoothFalloff = t * t * (3.0 - 2.0 * t) * uPointerActive;
        // Singularity-free gentle radial part + directional velvet combing
        vec3 away = diff / sqrt(dot(diff, diff) + 0.03);
        vec3 strokeDir = uPointerStrokeVel * 0.68 + away * 0.24;
        strokeDir -= N * dot(strokeDir, N);
        pointerPush = strokeDir * smoothFalloff;
        vCombMemory = max(vCombMemory, smoothFalloff * 0.85);
      }
    }

    // Spatially coherent lock phase so neighboring strands wave & curl together smoothly
    vec3 tuftAnchor = aRootPos + aClumpOffset;
    float coherentPhase = dot(tuftAnchor, vec3(5.4, 6.2, 5.0)) + (fract(aStrandSeed * 43.17) - 0.5) * 0.65;
    float curlFreq = mix(3.2, 8.2, uCurliness);
    float spiralAngle = h * curlFreq + coherentPhase;

    // Zero offset at root (h=0) via smoothEnv, building into soft S-waves & ringlets
    float curlAmp = uCurliness * totalLen * 0.34 * smoothEnv;
    vec3 curlOffset =
      sideVec * (sin(spiralAngle) - sin(coherentPhase)) * curlAmp +
      G * (cos(spiralAngle) - cos(coherentPhase)) * (curlAmp * 0.65);

    // Exact analytical derivative d(curlOffset)/dh for smooth tangent & specular continuity
    vec3 curlTangent =
      (sideVec * cos(spiralAngle) - G * sin(spiralAngle) * 0.65) * (curlAmp * curlFreq);

    vec3 clumpPull = aClumpOffset * (smoothEnv * uClumping * totalLen * 0.68);

    vec3 spineLocal =
      aRootPos +
      N * (h * totalLen) +
      G * (bend * totalLen * 0.34) +
      clumpPull +
      curlOffset +
      (gpuDisp * 0.48 + windWave + pointerPush) * bend * totalLen;

    vec3 localTangent = normalize(
      N * totalLen +
      G * (1.55 * pow(max(0.05, h), 0.55) * totalLen * 0.34) +
      clumpPull * 1.15 +
      curlTangent +
      (gpuDisp * 0.48 + windWave + pointerPush) * (1.55 * pow(max(0.05, h), 0.55) * totalLen)
    );

    vec3 worldSpine = (modelMatrix * vec4(spineLocal, 1.0)).xyz;
    vec3 worldTangent = normalize(mat3(modelMatrix) * localTangent);
    vSurfNormal = normalize(mat3(modelMatrix) * N);
    vHairTangent = worldTangent;

    // Singularity-free camera-facing ribbon billboarding (never twists when brushed toward camera)
    vec3 viewDir = normalize(cameraPosition - worldSpine);
    vec3 rawRight = cross(worldTangent, viewDir);
    float rawRightLenSq = dot(rawRight, rawRight);
    vec3 fallbackRight = cross(vSurfNormal, viewDir);
    vec3 billboardRight = rawRightLenSq > 0.0025
      ? rawRight * inversesqrt(rawRightLenSq)
      : normalize(mix(fallbackRight, vec3(1.0, 0.0, 0.0), step(dot(fallbackRight, fallbackRight), 0.0025)));

    // Taper strand ribbon width smoothly from root to fine tip (scaled by modelMatrix scale)
    // In WebGL mode (fewer instances), slightly wider plush ribbons ensure 100% seamless coat coverage
    float modelScale = length(modelMatrix[0].xyz);
    float modeWidthBoost = mix(1.38, 1.0, uGpuFurMode);
    float baseWidth = 0.0145 * modeWidthBoost * (0.82 + 0.38 * (1.0 - uFurDensity)) * modelScale;
    float width = baseWidth * (1.0 - pow(h, 1.35));

    vec3 finalWorld = worldSpine + billboardRight * (position.x * width);
    vWorldPos = finalWorld;

    gl_Position = projectionMatrix * viewMatrix * vec4(finalWorld, 1.0);
  }
`,W=`
  ${Ae}

  varying float vHeight;
  varying float vRibbonU;
  varying float vStrandSeed;
  varying vec3 vLocalPos;
  varying vec3 vWorldPos;
  varying vec3 vSurfNormal;
  varying vec3 vHairTangent;
  varying float vCombMemory;

  void main() {
    vec3 color = evaluatePhysicalHairShading(
      vWorldPos,
      vLocalPos,
      vSurfNormal,
      vHairTangent,
      vHeight,
      vStrandSeed,
      vCombMemory
    );

    // Cylindrical cross-strand shading across the geometrically tapered 3D ribbon
    // Rely on geometric ribbon tapering + hardware MSAA instead of unsorted alpha-depth blending
    // so front strands never punch dark background-blended Z-buffer holes into behind strands!
    float radialDist = abs(vRibbonU);
    float cylinderRoundness = sqrt(max(0.18, 1.0 - radialDist * radialDist * 0.82));
    color *= (0.82 + 0.24 * cylinderRoundness);

    gl_FragColor = vec4(color, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`,G=26e3,K=6e4;function Ne(e=20){let t=[],n=[];for(let n=0;n<=e;n++){let r=n/e;t.push(-1,r,0),t.push(1,r,0)}for(let t=0;t<e;t++){let e=t*2,r=e+2;n.push(e,e+1,r),n.push(e+1,r+1,r)}let r=new T;return r.setAttribute(`position`,new I(t,3)),r.setIndex(n),r}function Pe(e,t){let n=t.gpuFurEnabled===void 0||!!t.gpuFurEnabled,r={uPhysicsTex:{value:null},uFurLength:{value:t.furLength},uFurDensity:{value:t.furDensity},uClumping:{value:t.clumping},uCurliness:{value:t.curliness??.22},uBaseColor:{value:new k(t.baseColor)},uTipColor:{value:new k(t.tipColor)},uSecondaryColor:{value:new k(t.secondaryColor||`#fff7eb`)},uAccentColor:{value:new k(t.accentColor||`#a84718`)},uCoatPattern:{value:t.coatPattern??0},uRoughness:{value:t.roughness},uSpecular:{value:t.specular},uKeyLightDir:{value:new g(.6,.8,.7).normalize()},uKeyLightColor:{value:new k(`#fff7ed`)},uKeyLightIntensity:{value:t.lightIntensity},uRimLightDir:{value:new g(-.6,.4,-.85).normalize()},uRimLightColor:{value:new k(`#c4b5fd`)},uRimIntensity:{value:t.rimIntensity},uAmbientIntensity:{value:.62},uEnvSkyColor:{value:new k(`#f5d0fe`)},uEnvGroundColor:{value:new k(`#1e1b4b`)},uEnvTintStrength:{value:0},uTime:{value:0},uWindStrength:{value:t.windStrength},uPointerLocalPos:{value:new g(0,0,2)},uPointerStrokeVel:{value:new g(0,0,0)},uPointerActive:{value:0},uGpuFurMode:{value:+!!n},uShellCountScale:{value:n?1:2},uWebGLInertia:{value:new g(0,0,0)},uBoopShockwave:{value:0}},i=new y;i.index=e.index,i.attributes.position=e.attributes.position,i.attributes.normal=e.attributes.normal,i.attributes.uv=e.attributes.uv,i.attributes.aFollicleMask=e.attributes.aFollicleMask,i.attributes.aGroomTangent=e.attributes.aGroomTangent;let a=new Float32Array(64);for(let e=0;e<64;e++)a[e]=(e+1)/64;i.setAttribute(`aShellIndex`,new L(a,1)),i.instanceCount=n?64:32;let o=new d({vertexShader:je,fragmentShader:Me,uniforms:r,transparent:!1,depthWrite:!0,toneMapped:!0,side:0}),s=new N(i,o);s.name=`GPUFurShells64`,s.frustumCulled=!1,s.renderOrder=1;let c=Ne(20),l=new y;l.index=c.index,l.attributes.position=c.attributes.position;let u=e.attributes.position,f=e.attributes.normal,p=e.index,m=p.count/3,h=new Float32Array(m),_=new g,v=new g,b=new g,x=new g,S=new g,C=new g,w=0;for(let e=0;e<m;e++){let t=p.getX(e*3),n=p.getX(e*3+1),r=p.getX(e*3+2);_.fromBufferAttribute(u,t),v.fromBufferAttribute(u,n),b.fromBufferAttribute(u,r),x.subVectors(v,_),S.subVectors(b,_);let i=C.crossVectors(x,S).length()*.5;w+=i,h[e]=w}let T=new Float32Array(1260);for(let e=0;e<420;e++){let t=(e+.5)/420*w,n=0,r=m-1;for(;n<r;){let e=n+r>>1;h[e]<t?n=e+1:r=e}let i=p.getX(n*3);T[e*3]=u.getX(i),T[e*3+1]=u.getY(i),T[e*3+2]=u.getZ(i)}let E=new Float32Array(K*3),ee=new Float32Array(K*3),D=new Float32Array(K*3),O=new Float32Array(K*3),A=new Float32Array(K),j=new Float32Array(K),M=0,P=133742,te=()=>(P=P*1664525+0x3c6ef35f>>>0,P/4294967296);for(;M<K;){let e=te()*w,t=0,n=m-1;for(;t<n;){let r=t+n>>1;h[r]<e?t=r+1:n=r}let r=p.getX(t*3),i=p.getX(t*3+1),a=p.getX(t*3+2),o=Math.sqrt(te()),s=te(),c=1-o,l=o*(1-s),d=o*s,g=u.getX(r)*c+u.getX(i)*l+u.getX(a)*d,_=u.getY(r)*c+u.getY(i)*l+u.getY(a)*d,v=u.getZ(r)*c+u.getZ(i)*l+u.getZ(a)*d,y=le(g,_,v);if(y<.04)continue;let b=f.getX(r)*c+f.getX(i)*l+f.getX(a)*d,x=f.getY(r)*c+f.getY(i)*l+f.getY(a)*d,S=f.getZ(r)*c+f.getZ(i)*l+f.getZ(a)*d,C=Math.sqrt(b*b+x*x+S*S)||1;b/=C,x/=C,S/=C;let[k,N,P]=ue(g,_,v,b,x,S),F=0,ne=1/0,re=Math.floor((_+1.1)/2.2*380),ie=Math.max(0,Math.min(380,re));for(let e=ie;e<ie+40;e++){let t=T[e*3]-g,n=T[e*3+1]-_,r=T[e*3+2]-v,i=t*t+n*n+r*r;i<ne&&(ne=i,F=e)}let ae=T[F*3]-g,I=T[F*3+1]-_,L=T[F*3+2]-v,R=ae*b+I*x+L*S;ae-=R*b,I-=R*x,L-=R*S;let z=M*3;E[z]=g,E[z+1]=_,E[z+2]=v,ee[z]=b,ee[z+1]=x,ee[z+2]=S,D[z]=k,D[z+1]=N,D[z+2]=P,O[z]=ae,O[z+1]=I,O[z+2]=L,A[M]=M/K,j[M]=y,M++}l.setAttribute(`aRootPos`,new L(E,3)),l.setAttribute(`aRootNormal`,new L(ee,3)),l.setAttribute(`aGroomDir`,new L(D,3)),l.setAttribute(`aClumpOffset`,new L(O,3)),l.setAttribute(`aStrandSeed`,new L(A,1)),l.setAttribute(`aMaskValue`,new L(j,1)),l.instanceCount=Math.floor((n?K:G)*t.furDensity);let F=new d({vertexShader:U,fragmentShader:W,uniforms:r,transparent:!1,depthWrite:!0,toneMapped:!0,side:2}),ne=new N(l,F);ne.name=`GPUFurStrands60k`,ne.frustumCulled=!1,ne.renderOrder=2;function re(e){let t=Math.max(.1,Math.min(1,e));r.uFurDensity.value=t,l.instanceCount=Math.floor((n?K:G)*t)}function ie(e){n=!!e,r.uGpuFurMode.value=+!!n,r.uShellCountScale.value=n?1:2,i.instanceCount=n?64:32,l.instanceCount=Math.floor((n?K:G)*r.uFurDensity.value)}return{shellMesh:s,strandMesh:ne,sharedUniforms:r,updateDensity:re,setGPUFurEnabled:ie,isGPUFurEnabled:()=>n}}var Fe=[{id:`salmon`,name:`Salmon Crunch`,subtitle:`Wild Alaskan salmon & omega-3`,color:`#f27966`,accent:`#fca592`,price:`$24`},{id:`chicken`,name:`Roasted Chicken`,subtitle:`Free-range poultry & sweet potato`,color:`#c98842`,accent:`#e8b878`,price:`$22`},{id:`catnip`,name:`Catnip Herb Bite`,subtitle:`Organic catnip & chamomile`,color:`#639b6e`,accent:`#9bd1a5`,price:`$18`}];function Ie(){let e=new re;e.moveTo(-.12,0),e.quadraticCurveTo(-.02,.085,.09,.025),e.lineTo(.15,.068),e.lineTo(.135,0),e.lineTo(.15,-.068),e.lineTo(.09,-.025),e.quadraticCurveTo(-.02,-.085,-.12,0);let t=new w(e,{depth:.032,bevelEnabled:!0,bevelThickness:.015,bevelSize:.012,bevelSegments:3});return t.center(),t}function Le(e=1){let t=e,n=new re;n.moveTo(0,-.085*t),n.bezierCurveTo(.09*t,-.02*t,.11*t,.075*t,.045*t,.095*t),n.bezierCurveTo(.01*t,.105*t,0,.065*t,0,.055*t),n.bezierCurveTo(0,.065*t,-.01*t,.105*t,-.045*t,.095*t),n.bezierCurveTo(-.11*t,.075*t,-.09*t,-.02*t,0,-.085*t);let r=new w(n,{depth:.028*t,bevelEnabled:!0,bevelThickness:.012*t,bevelSize:.01*t,bevelSegments:3});return r.center(),r}function Re(){let e=new re,t=.085,n=.065;e.moveTo(-.05900000000000001,-.065),e.lineTo(.05900000000000001,-.065),e.quadraticCurveTo(t,-.065,t,-.03900000000000001),e.lineTo(t,.03900000000000001),e.quadraticCurveTo(t,n,.05900000000000001,n),e.lineTo(-.05900000000000001,n),e.quadraticCurveTo(-.085,n,-.085,.03900000000000001),e.lineTo(-.085,-.03900000000000001),e.quadraticCurveTo(-.085,-.065,-.05900000000000001,-.065);let r=new w(e,{depth:.04,bevelEnabled:!0,bevelThickness:.018,bevelSize:.014,bevelSegments:3});return r.center(),r}function ze(){let e=document.createElement(`canvas`);e.width=256,e.height=128;let t=e.getContext(`2d`);if(!t)return null;t.clearRect(0,0,256,128),t.fillStyle=`#2f6f5e`,t.beginPath(),t.ellipse(128,76,22,17,0,0,Math.PI*2),t.fill(),[[96,52,-.32],[116,40,-.12],[140,40,.12],[160,52,.32]].forEach(([e,n,r])=>{t.save(),t.translate(e,n),t.rotate(r),t.beginPath(),t.ellipse(0,0,9,13,0,0,Math.PI*2),t.fill(),t.restore()});let n=new F(e);return n.colorSpace=x,n}function Be(){let e=document.createElement(`canvas`);e.width=256,e.height=256;let t=e.getContext(`2d`);if(!t)return null;let n=t.createRadialGradient(128,128,12,128,128,120);n.addColorStop(0,`rgba(20, 18, 16, 0.34)`),n.addColorStop(.45,`rgba(20, 18, 16, 0.16)`),n.addColorStop(1,`rgba(20, 18, 16, 0.0)`),t.fillStyle=n,t.fillRect(0,0,256,256);let r=new F(e);return r.colorSpace=x,r}function Ve(e,t){let o=new E;o.name=`PetFoodProps`,e.add(o);let s=Be(),c=new p({map:s,transparent:!0,depthWrite:!1,opacity:.65}),u=new N(new n(2.35,2.35),c);u.rotation.x=-Math.PI*.5,u.position.set(0,-.935,.04),o.add(u);let d=new E;d.name=`CeramicCatBowl`,d.position.set(1.24,-.94,.58),o.add(d);let f=new N(new n(1.18,1.18),c);f.rotation.x=-Math.PI*.5,f.position.set(0,.006,0),d.add(f);let _=[new C(0,0),new C(.36,0),new C(.42,.05),new C(.45,.18),new C(.43,.28),new C(.39,.3),new C(.36,.27),new C(.34,.12),new C(.24,.08),new C(0,.08)],v=new i(_,48),y=new m({color:new k(`#f7f2ea`),roughness:.14,metalness:.02,clearcoat:.92,clearcoatRoughness:.12}),b=new N(v,y);b.castShadow=!0,b.receiveShadow=!0,d.add(b);let x=new N(new S(.405,.018,12,48),new m({color:new k(`#2f6f5e`),roughness:.18,clearcoat:.85}));x.rotation.x=Math.PI*.5,x.position.set(0,.288,0),d.add(x);let w=ze();w&&t&&(w.anisotropy=t.capabilities.getMaxAnisotropy());let T=new ne(.448,.432,.16,24,1,!0,-.35,.7),ee=new h({map:w,transparent:!0,roughness:.22,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),D=new N(T,ee);D.position.set(0,.14,0),D.rotation.y=-.32,d.add(D);let O=new A(.044,1);O.scale(1.15,.72,1);let j=new h({color:new k(`#b87236`),roughness:.78,metalness:.02}),M=new a(O,j,34);M.castShadow=!0,M.receiveShadow=!0;let P=new l,te=new k;for(let e=0;e<34;e++){let t=Math.sqrt((e+.5)/34),n=e*2.39996,r=t*.285,i=.16+(1-t*t)*.095+e*17%7*.004;P.position.set(Math.cos(n)*r,i,Math.sin(n)*r),P.rotation.set(e*.7,e*1.1,e*.5);let a=.85+e*13%10*.03;P.scale.setScalar(a),P.updateMatrix(),M.setMatrixAt(e,P.matrix),te.setHSL(.075+(e%5-2)*.008,.56,.42+(e%4-1.5)*.04),M.setColorAt(e,te)}M.instanceMatrix.needsUpdate=!0,M.instanceColor&&(M.instanceColor.needsUpdate=!0),M.computeBoundingSphere(),d.add(M);let F=new N(new ne(.48,.45,.38,16),new p({visible:!1}));F.position.set(0,.19,0),d.add(F);let re={salmon:Ie(),chicken:Le(1),catnip:Re()},ie={salmon:new h({color:`#f27966`,roughness:.58,metalness:.04}),chicken:new h({color:`#c98842`,roughness:.72,metalness:.02}),catnip:new h({color:`#639b6e`,roughness:.76,metalness:.02})},ae=Le(.62),I=new h({color:`#fb7185`,emissive:`#e11d48`,emissiveIntensity:.25,roughness:.35}),L=new r(.024,0),R=[],z=[],oe=new g,se=new g,B=1;function V(e,t=1,n=0,r=0){B=t;let i=e===`ar`,a=e===`highrise`;u.visible=e===`studio`,d.visible=!i,a?(d.position.set(n+.36,-.94,r+.18),d.scale.setScalar(t*.92)):(d.position.set(n+1.06*t,-.94,r+.6*t),d.scale.setScalar(t*.94)),u.position.set(n,-.935,r+.04*t),u.scale.setScalar(t)}function H(e,t){let n=ie[t]||ie.salmon;for(let t=0;t<5;t++){let t=new N(ae,I);t.position.copy(e),t.position.x+=(Math.random()-.5)*.35*B,t.position.y+=(.1+Math.random()*.2)*B,t.scale.setScalar(B*(.75+Math.random()*.45)),o.add(t),z.push({mesh:t,kind:`heart`,vel:new g((Math.random()-.5)*.65*B,(.95+Math.random()*.55)*B,(Math.random()-.5)*.4*B),age:0,maxAge:1.05+Math.random()*.35,baseScale:t.scale.x})}for(let t=0;t<8;t++){let t=new N(L,n);t.position.copy(e),t.scale.setScalar(B*(.7+Math.random()*.6)),o.add(t),z.push({mesh:t,kind:`crumb`,vel:new g((Math.random()-.5)*1.6*B,(.6+Math.random()*1.1)*B,(.3+Math.random()*.9)*B),age:0,maxAge:.65+Math.random()*.25,baseScale:t.scale.x})}}function ce(e,t,n){let r=re[e]?e:`salmon`,i=new N(re[r],ie[r]);i.castShadow=!0,d.getWorldPosition(se);let a=d.visible?se.clone().add(new g(0,.28*B,0)):t.clone().add(new g(.9*B,-.4*B,1.4*B));i.position.copy(a),i.scale.setScalar(B*1.05),o.add(i),R.push({mesh:i,recipeId:r,startPos:a,targetPos:t.clone(),progress:0,duration:.62,arcHeight:1.05*B,onCatch:n}),le=1}let le=0;function ue(e,t){let n=Math.min(Math.max(e,.001),.05);if(le>.001){le*=Math.exp(-n*10);let e=1+Math.sin(le*Math.PI*2)*le*.08;d.scale.set(B*e,B/e,B*e)}let r=null;for(let e=R.length-1;e>=0;e--){let i=R[e];if(i.progress+=n/i.duration,t&&t(i.targetPos),i.progress>=1)H(i.targetPos,i.recipeId),o.remove(i.mesh),R.splice(e,1),typeof i.onCatch==`function`&&i.onCatch(i.recipeId);else{let e=i.progress;oe.lerpVectors(i.startPos,i.targetPos,e),oe.y+=Math.sin(e*Math.PI)*i.arcHeight,i.mesh.position.copy(oe),i.mesh.rotation.x+=n*7.5,i.mesh.rotation.y+=n*5.2,i.mesh.rotation.z+=n*4,r=i.mesh.position}}for(let e=z.length-1;e>=0;e--){let t=z[e];if(t.age+=n,t.age>=t.maxAge){o.remove(t.mesh),z.splice(e,1);continue}let r=t.age/t.maxAge;t.kind===`crumb`?(t.vel.y-=4.2*B*n,t.mesh.rotation.x+=n*9,t.mesh.rotation.y+=n*7):(t.vel.x*=Math.exp(-n*2.2),t.mesh.rotation.y+=n*2.8),t.mesh.position.addScaledVector(t.vel,n);let i=t.kind===`heart`?Math.sin(Math.min(1,r*4)*Math.PI*.5)*(1-r**2.2):1-r;t.mesh.scale.setScalar(Math.max(.001,t.baseScale*i))}return r}return{root:o,bowlGroup:d,bowlHitMesh:F,setEnvironmentLayout:V,tossTreat:ce,update:ue}}function He(){let e=null,t=!1,n=0;function r(){if(t)return null;if(!e){let t=window.AudioContext||window.webkitAudioContext;if(!t)return null;e=new t}return e.state===`suspended`&&e.resume().catch(()=>{}),e}function i(){let e=r();if(!e)return;let t=e.currentTime,n=e.createOscillator(),i=e.createGain();n.type=`sine`,n.frequency.setValueAtTime(320,t),n.frequency.exponentialRampToValueAtTime(640,t+.14),i.gain.setValueAtTime(.001,t),i.gain.linearRampToValueAtTime(.06,t+.03),i.gain.exponentialRampToValueAtTime(.001,t+.16),n.connect(i),i.connect(e.destination),n.start(t),n.stop(t+.17)}function a(){let e=r();if(!e)return;let t=e.currentTime;[0,.09,.19].forEach((n,r)=>{let i=.055,a=Math.floor(e.sampleRate*i),o=e.createBuffer(1,a,e.sampleRate),s=o.getChannelData(0);for(let e=0;e<a;e++){let t=(1-e/a)**2.2;s[e]=(Math.random()*2-1)*t}let c=e.createBufferSource();c.buffer=o;let l=e.createBiquadFilter();l.type=`bandpass`,l.frequency.setValueAtTime(1600+r*320,t+n),l.Q.setValueAtTime(2.4,t+n);let u=e.createGain();u.gain.setValueAtTime(.11,t+n),u.gain.exponentialRampToValueAtTime(.001,t+n+i),c.connect(l),l.connect(u),u.connect(e.destination),c.start(t+n)})}function o(e=1){let t=r();if(!t)return;let n=t.currentTime,i=t.createOscillator(),a=t.createOscillator(),o=t.createBiquadFilter(),s=t.createGain();i.type=`triangle`,a.type=`sine`;let c=540*e;i.frequency.setValueAtTime(c*.92,n),i.frequency.exponentialRampToValueAtTime(c*1.38,n+.11),i.frequency.exponentialRampToValueAtTime(c*.84,n+.34),a.frequency.setValueAtTime(c*1.84,n),a.frequency.exponentialRampToValueAtTime(c*2.72,n+.11),a.frequency.exponentialRampToValueAtTime(c*1.65,n+.34),o.type=`bandpass`,o.frequency.setValueAtTime(1250*e,n),o.frequency.exponentialRampToValueAtTime(1900*e,n+.12),o.frequency.exponentialRampToValueAtTime(980*e,n+.34),o.Q.setValueAtTime(3.2,n);let l=t.createGain();l.gain.setValueAtTime(.28,n),s.gain.setValueAtTime(.001,n),s.gain.linearRampToValueAtTime(.075,n+.05),s.gain.exponentialRampToValueAtTime(.001,n+.36),i.connect(o),a.connect(l),l.connect(o),o.connect(s),s.connect(t.destination),i.start(n),a.start(n),i.stop(n+.38),a.stop(n+.38)}function s(){let e=r();if(!e)return;let t=e.currentTime;[2640,3960].forEach((n,r)=>{let i=e.createOscillator(),a=e.createGain();i.type=`sine`,i.frequency.setValueAtTime(n,t+r*.02),a.gain.setValueAtTime(.001,t+r*.02),a.gain.linearRampToValueAtTime(.026/(r+1),t+r*.02+.008),a.gain.exponentialRampToValueAtTime(8e-4,t+r*.02+.28),i.connect(a),a.connect(e.destination),i.start(t+r*.02),i.stop(t+r*.02+.3)})}function c(){let e=r();if(!e)return;let t=e.currentTime;if(t-n<.42)return;n=t;let i=e.createOscillator(),a=e.createOscillator(),o=e.createGain(),s=e.createBiquadFilter(),c=e.createGain();i.type=`sawtooth`,i.frequency.setValueAtTime(52,t),a.type=`sine`,a.frequency.setValueAtTime(25,t),o.gain.setValueAtTime(.018,t),s.type=`lowpass`,s.frequency.setValueAtTime(160,t),c.gain.setValueAtTime(.001,t),c.gain.linearRampToValueAtTime(.022,t+.08),c.gain.exponentialRampToValueAtTime(.001,t+.4),a.connect(o),o.connect(c.gain),i.connect(s),s.connect(c),c.connect(e.destination),i.start(t),a.start(t),i.stop(t+.42),a.stop(t+.42)}return{playTreatToss:i,playCrunch:a,playMeow:o,playBellJingle:s,playSoftPurr:c,setMuted(e){t=!!e},isMuted:()=>t}}function Ue(e,t){let n=document.createElement(`canvas`);n.width=256,n.height=256;let r=n.getContext(`2d`);if(!r)return null;let i=r.createRadialGradient(128,128,10.24,128,128,128);i.addColorStop(0,e),i.addColorStop(.48,t),i.addColorStop(1,`rgba(255, 255, 255, 0.0)`),r.fillStyle=i,r.fillRect(0,0,256,256);let a=new F(n);return a.colorSpace=x,a}function We(e){let t=new _(e),r=new s,i=new u(28,32,24),a=new d({side:1,depthWrite:!1,uniforms:{uZenith:{value:new k(`#eef2f7`)},uHorizon:{value:new k(`#f6f3ed`)},uGround:{value:new k(`#ddd5c8`)}},vertexShader:`
      varying vec3 vWorldDir;
      void main() {
        vWorldDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform vec3 uZenith;
      uniform vec3 uHorizon;
      uniform vec3 uGround;
      varying vec3 vWorldDir;
      void main() {
        float y = clamp(vWorldDir.y, -1.0, 1.0);
        vec3 col = y >= 0.0
          ? mix(uHorizon, uZenith, pow(y, 0.65))
          : mix(uHorizon, uGround, pow(-y, 0.55));
        gl_FragColor = vec4(col, 1.0);
      }
    `}),o=new N(i,a);r.add(o);let c=Ue(`rgba(255, 252, 246, 1.0)`,`rgba(255, 249, 240, 0.68)`),l=Ue(`rgba(244, 249, 255, 1.0)`,`rgba(232, 241, 252, 0.55)`),f=[i],m=[a];function h(e,t,i,a,o){let s=new n(e,t),c=new p({color:new k().setRGB(a[0],a[1],a[2]),map:o,transparent:!0,depthWrite:!1,side:2}),l=new N(s,c);l.position.set(i[0],i[1],i[2]),l.lookAt(0,0,0),r.add(l),f.push(s),m.push(c)}h(14,11,[-8.5,6.5,9],[2.4,2.3,2.15],c),h(16,16,[.5,12,1.5],[1.9,1.88,1.85],c),h(13,10,[10,4,7],[1.35,1.42,1.52],l),h(15,7,[-2.5,5.5,-11],[2.1,1.98,1.82],c),h(18,18,[0,-9,2],[1.15,1.1,1.02],c);let g=t.fromScene(r,.045),v=g.texture;return f.forEach(e=>e.dispose()),m.forEach(e=>e.dispose()),c&&c.dispose(),l&&l.dispose(),t.dispose(),{texture:v,dispose(){g.dispose()}}}var Ge={salmon:new URL(new URL(`recipe_salmon_crunch_1797222267425-DKr-Lu8z.jpg`,import.meta.url).href,``+import.meta.url).href,chicken:new URL(new URL(`recipe_roasted_chicken_1797222268711-DOy_Z9zQ.jpg`,import.meta.url).href,``+import.meta.url).href,catnip:new URL(new URL(`recipe_catnip_botanical_1797222268610-DRMCcpua.jpg`,import.meta.url).href,``+import.meta.url).href,kitchen:new URL(new URL(`kitchen_craft_ingredients_1797222269924-DeWxJw-A.jpg`,import.meta.url).href,``+import.meta.url).href},Ke=[{id:`salmon`,name:`Salmon Crunch`,price:`$24`,shortHint:`Wild Alaskan salmon`,meta:`42.5% protein · 1.45% omega-3 · 1.5 kg`,color:`#d97a66`,image:Ge.salmon,imageAlt:`Slow-baked wild Alaskan salmon cat kibble in stoneware bowl`},{id:`chicken`,name:`Roasted Chicken`,price:`$22`,shortHint:`Pasture poultry`,meta:`43.0% protein · 0.34% taurine · 1.5 kg`,color:`#c28848`,image:Ge.chicken,imageAlt:`Slow-baked free-range chicken cat kibble in cream ceramic bowl`},{id:`catnip`,name:`Catnip Herb Bite`,price:`$18`,shortHint:`Organic catnip`,meta:`36.0% protein · 2.1 kcal/treat · 350 g`,color:`#5f8f69`,image:Ge.catnip,imageAlt:`Botanical catnip and chamomile cat treats in ceramic dish`}];function qe({onTossTreat:e,onToggleMute:t}){let n=`salmon`,r=0,i=!1,a=document.getElementById(`kitchen-craft-img`);a&&(a.src=Ge.kitchen,a.addEventListener(`error`,()=>{a.style.display=`none`}));let o=Array.from(document.querySelectorAll(`.nav-link[data-pane]`)),s=Array.from(document.querySelectorAll(`.content-pane[data-pane-panel]`));function c(e){o.forEach(t=>{let n=t.getAttribute(`data-pane`)===e;t.classList.toggle(`active`,n),n?t.setAttribute(`aria-current`,`page`):t.removeAttribute(`aria-current`)}),s.forEach(t=>{let n=t.getAttribute(`data-pane-panel`)===e;t.classList.toggle(`active`,n),t.hidden=!n})}o.forEach(e=>{e.addEventListener(`click`,()=>{c(e.getAttribute(`data-pane`)||`overview`)})}),document.querySelectorAll(`[data-switch-pane]`).forEach(e=>{e.addEventListener(`click`,()=>{c(e.getAttribute(`data-switch-pane`)||`overview`)})});let l=document.getElementById(`brand-home-link`);l&&l.addEventListener(`click`,e=>{e.preventDefault(),c(`overview`)});let u=document.getElementById(`hero-recipes-link`);u&&u.addEventListener(`click`,()=>c(`recipes`));let d=document.getElementById(`hero-taste-buttons`),f=document.getElementById(`taste-status`),p={};function m(e){n=e,Object.keys(p).forEach(t=>{let n=t===e;p[t].classList.toggle(`active`,n),p[t].setAttribute(`aria-pressed`,String(n))})}if(d){d.replaceChildren();for(let t of Ke){let r=document.createElement(`button`);r.type=`button`,r.className=`taste-btn`;let i=t.id===n;i&&r.classList.add(`active`),r.setAttribute(`aria-pressed`,String(i));let a=document.createElement(`span`);a.className=`taste-btn-head`;let o=document.createElement(`span`);o.className=`taste-swatch`,o.style.background=t.color;let s=document.createElement(`span`);s.className=`taste-btn-name`,s.textContent=t.name,a.appendChild(o),a.appendChild(s);let c=document.createElement(`span`);c.className=`taste-btn-sub`,c.textContent=`${t.shortHint} · ${t.price}`,r.appendChild(a),r.appendChild(c),r.addEventListener(`click`,()=>{m(t.id),e(t.id)}),p[t.id]=r,d.appendChild(r)}}let h=document.getElementById(`compact-recipes-list`);if(h){h.replaceChildren();for(let t of Ke){let n=document.createElement(`div`);n.className=`compact-recipe-row`;let r=document.createElement(`img`);r.className=`compact-recipe-thumb`,r.src=t.image,r.alt=t.imageAlt,r.referrerPolicy=`no-referrer`,r.addEventListener(`error`,()=>{r.style.display=`none`});let i=document.createElement(`div`);i.className=`compact-recipe-info`;let a=document.createElement(`div`);a.className=`compact-recipe-head`;let o=document.createElement(`span`);o.className=`compact-recipe-name`,o.textContent=t.name;let s=document.createElement(`span`);s.className=`compact-recipe-price tabular`,s.textContent=t.price,a.appendChild(o),a.appendChild(s);let c=document.createElement(`p`);c.className=`compact-recipe-meta tabular`,c.textContent=t.meta,i.appendChild(a),i.appendChild(c);let l=document.createElement(`button`);l.type=`button`,l.className=`btn-toss-sm`,l.textContent=`Toss Sample`,l.addEventListener(`click`,()=>{m(t.id),e(t.id)}),n.appendChild(r),n.appendChild(i),n.appendChild(l),h.appendChild(n)}}let g=document.getElementById(`header-trial-btn`),_=document.getElementById(`hero-trial-btn`),v=document.getElementById(`trial-signup-form`),y=document.getElementById(`trial-email`),b=document.getElementById(`trial-feedback`);function x(){c(`overview`),v&&(v.hidden=!1,y&&y.focus())}g&&g.addEventListener(`click`,x),_&&_.addEventListener(`click`,x),v&&y&&b&&v.addEventListener(`submit`,t=>{t.preventDefault();let r=y.value.trim();/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(r)?(b.classList.remove(`form-error`),b.textContent=`Starter box invite sent to ${r}. Free shipping and scoop included.`,y.value=``,e(n)):(b.classList.add(`form-error`),b.textContent=`Please enter a valid email address.`,y.focus())});let S=document.getElementById(`sound-toggle-btn`);return S&&S.addEventListener(`click`,()=>{i=!i,S.textContent=i?`Sound: Off`:`Sound: On`,S.setAttribute(`aria-pressed`,String(!i)),t(i)}),{getSelectedRecipeId(){return n},notifyTreatCaught(e){r+=1;let t=Fe.find(t=>t.id===e);f&&(f.textContent=t?`Mochi enjoyed the ${t.name} (${r} fed)`:`${r} treats fed`)}}}var q=document.getElementById(`canvas-container`),Je=document.getElementById(`hero-cat-stage`),Ye=new URLSearchParams(window.location.search),Xe=Ye.get(`gpuFur`)===`0`||Ye.get(`mode`)===`webgl`,Ze=(()=>{let e=document.createElement(`canvas`).getContext(`webgl2`);if(!e)return!0;let t=e.getExtension(`WEBGL_debug_renderer_info`),n=t?t.UNMASKED_RENDERER_WEBGL:e.RENDERER,r=String(e.getParameter(n)||``);return e.getExtension(`WEBGL_lose_context`)?.loseContext(),/SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(r)})(),Qe={id:`ginger-tabby`,name:`Mochi`,coatPattern:0,baseColor:`#7d4e2d`,tipColor:`#c9976d`,secondaryColor:`#e6dccf`,accentColor:`#56341d`,eyeColor:`#5fa474`,collarColor:`#1e4d40`,pawColor:`#e6dccf`,tailColor:`#a8744d`,tailTipColor:`#e6dccf`,noseColor:`#d4848e`,innerEarColor:`#dab0b6`,furLength:.14,furDensity:.9,roughness:.74,specular:.24,clumping:.28,curliness:.08},$e=Math.max(1,q?q.clientWidth:600),et=Math.max(1,q?q.clientHeight:520),J=new O({antialias:!Ze,powerPreference:`high-performance`,alpha:!0});J.outputColorSpace=x,J.toneMapping=4,J.toneMappingExposure=.96,J.setPixelRatio(Ze?1:Math.min(window.devicePixelRatio||1,2)),J.setSize($e,et,!1),J.shadowMap.enabled=!Ze,J.shadowMap.type=2,q&&q.appendChild(J.domElement),J.domElement.addEventListener(`webglcontextlost`,e=>{e.preventDefault()});var Y=new s;Y.environment=We(J).texture,`environmentIntensity`in Y&&(Y.environmentIntensity=.72);var tt=new oe(35,$e/et,.1,60);tt.position.set(.2,.36,4.45);var X=new ae(tt,J.domElement);X.enableDamping=!Ze,X.dampingFactor=.065,X.enablePan=!1,X.enableZoom=!1,X.maxPolarAngle=Math.PI*.54,X.minPolarAngle=Math.PI*.24,X.minAzimuthAngle=-Math.PI*.48,X.maxAzimuthAngle=Math.PI*.48,X.target.set(.18,.14,0),X.update();var nt=new g(-1.85,2.75,2.85),Z=new j(`#fff5e8`,1.05);Z.position.copy(nt),Z.castShadow=!Ze,Z.shadow.mapSize.set(1024,1024),Z.shadow.bias=-5e-4,Z.shadow.normalBias=.02,Z.shadow.radius=4,Z.shadow.camera.left=-2.4,Z.shadow.camera.right=2.4,Z.shadow.camera.top=2.4,Z.shadow.camera.bottom=-2.4,Z.shadow.camera.near=.5,Z.shadow.camera.far=11,Z.shadow.camera.updateProjectionMatrix(),Y.add(Z);var rt=new j(`#edf2fa`,.42);rt.position.set(2.9,1.4,2.2),Y.add(rt);var it=new g(-1.7,2.2,-2.9),at=new j(`#f8eadc`,.58);at.position.copy(it),Y.add(at);var ot=new v(`#f2f4f8`,`#d5cdc0`,.78);Y.add(ot);var Q=xe();Q.applyBreedColors(Qe),Y.add(Q.root);var st=ke(J),ct=!Xe&&st.isGPGPUActive,lt=Pe(Q.bodyGeometry,{...Qe,gpuFurEnabled:ct});Q.root.add(lt.shellMesh),Q.root.add(lt.strandMesh);var $=lt.sharedUniforms;$.uKeyLightDir.value.copy(nt).normalize(),$.uKeyLightColor.value.set(`#fff5e8`),$.uKeyLightIntensity.value=.84,$.uRimLightDir.value.copy(it).normalize(),$.uRimLightColor.value.set(`#f8eadc`),$.uRimIntensity.value=.46,$.uEnvSkyColor.value.set(`#f2f4f8`),$.uEnvGroundColor.value.set(`#d5cdc0`),$.uEnvTintStrength.value=.22,$.uAmbientIntensity.value=.52,$.uWindStrength.value=.1;var ut=Ve(Y,J);ut.setEnvironmentLayout(`studio`,1,0,0);var dt=He(),ft=new g,pt=0;function mt(e){let t=e||ht.getSelectedRecipeId()||`salmon`;Q.getMouthWorldPosition(ft),dt.playTreatToss(),ut.tossTreat(t,ft,()=>{ht.notifyTreatCaught(t),Q.triggerFeedReaction(),pt=.62,dt.playCrunch(),window.setTimeout(()=>{dt.playMeow(1.06+Math.random()*.1)},240)})}var ht=qe({onTossTreat:e=>mt(e),onToggleMute:e=>dt.setMuted(!!e)}),gt=new c,_t=new C(0,0),vt=new g(0,0,2),yt=new g(0,0,2),bt=new g(0,0,2),xt=new g(0,0,0),St=new g(0,0,0),Ct=0,wt=0,Tt=!1,Et=!1,Dt=!1,Ot={x:0,y:0};function kt(e,t){if(!q)return!1;let n=q.getBoundingClientRect();return n.width<=0||n.height<=0?!1:(_t.x=(e-n.left)/n.width*2-1,_t.y=-((t-n.top)/n.height)*2+1,e>=n.left&&e<=n.right&&t>=n.top&&t<=n.bottom)}function At(e,t,n){if(!q||!kt(e,t))return;if(gt.setFromCamera(_t,tt),ut.bowlGroup.visible&&gt.intersectObject(ut.bowlHitMesh,!1).length>0){Et=!0,Tt=!1,q.style.cursor=`pointer`;return}Et=!1;let r=gt.intersectObject(Q.bodyMesh,!1);if(r.length>0){let e=performance.now(),t=wt>0?Math.min(Math.max((e-wt)*.001,.008),.05):.016;if(wt=e,bt.copy(vt),vt.copy(r[0].point),Q.root.worldToLocal(vt),!Tt)Ct<.02&&yt.copy(vt),xt.set(0,0,0);else if(n){let e=vt.x-bt.x,n=vt.y-bt.y,r=vt.z-bt.z,i=Math.hypot(e,n,r);if(i>8e-4&&i<.24){let i=.24/t;xt.set(e*i,n*i,r*i).clampLength(0,1.05),Dt&&dt.playSoftPurr()}}Tt=!0,q.style.cursor=`pointer`}else Tt=!1,xt.multiplyScalar(.5),q.style.cursor=`grab`}q&&(q.addEventListener(`pointermove`,e=>{At(e.clientX,e.clientY,!0)}),q.addEventListener(`pointerleave`,()=>{Tt=!1,Et=!1,xt.set(0,0,0),_t.set(0,0),wt=0}),q.addEventListener(`pointerdown`,e=>{At(e.clientX,e.clientY,!1),Ot.x=e.clientX,Ot.y=e.clientY,Dt=!0,(Tt||Et)&&(X.enabled=!1)}),window.addEventListener(`pointerup`,e=>{Dt&&(Dt=!1,X.enabled=!0,Math.hypot(e.clientX-Ot.x,e.clientY-Ot.y)<7&&(Et?mt(ht.getSelectedRecipeId()):Tt&&(Q.triggerBoop(),pt=.95,dt.playBellJingle(),dt.playMeow(.96+Math.random()*.14))))}));var jt=$e,Mt=et,Nt=0;function Pt(){if(Nt=0,!q)return;let e=Math.max(1,Math.round(q.clientWidth)),t=Math.max(1,Math.round(q.clientHeight));if(e===jt&&t===Mt)return;jt=e,Mt=t,tt.aspect=e/t,tt.updateProjectionMatrix(),J.setPixelRatio(Ze?1:Math.min(window.devicePixelRatio||1,2)),J.setSize(e,t,!1);let n=e/t<.92?4.95:4.45,r=tt.position.distanceTo(X.target);Math.abs(r-n)>.25&&(tt.position.set(.2,.36,n),X.update())}function Ft(){Nt||=requestAnimationFrame(Pt)}q&&typeof ResizeObserver<`u`&&new ResizeObserver(()=>{Ft()}).observe(q),window.addEventListener(`resize`,Ft);var It=!0,Lt=!1;Je&&typeof IntersectionObserver<`u`&&new IntersectionObserver(e=>{let t=e.some(e=>e.isIntersecting);It=t,t&&!Lt&&(Rt.getDelta(),Wt())},{threshold:.05}).observe(Je),Ze||J.compile(Y,tt);var Rt=new D,zt=0,Bt=new g(0,0,0),Vt=new g(0,0,0),Ht=new g(0,0,0);function Ut(e){let t=J.getContext();if(t&&typeof t.fenceSync==`function`){let n=t.fenceSync(t.SYNC_GPU_COMMANDS_COMPLETE,0);t.flush();let r=()=>{(n&&t.getSyncParameter(n,t.SYNC_STATUS))===t.UNSIGNALED?window.setTimeout(r,5):(n&&t.deleteSync(n),window.setTimeout(e,80))};window.setTimeout(r,5)}else window.setTimeout(e,80)}function Wt(){It?(Lt=!0,Ze?Ut(Gt):requestAnimationFrame(Gt)):Lt=!1}function Gt(){if(Lt=!1,!It)return;let e=Math.min(Rt.getDelta(),.033);zt+=e,X.update(),pt>.001?pt*=Math.exp(-e*2.8):pt=0,xt.multiplyScalar(Math.exp(-e*9));let n=1-Math.exp(-e*11);St.lerp(xt,n);let r=1-Math.exp(-e*16);yt.lerp(vt,r);let i=Tt?Dt?1:.72:0;Ct=t.damp(Ct,i,7.5,e),Tt&&Q.triggerPetPurr();let a=ut.update(e,Q.getMouthWorldPosition);Q.update(e,_t,tt.position,!1,a);let o=st.fallbackTexture;ct?o=st.step({time:zt,dt:e,windStrength:.1,creatureVelocity:Q.animState.velocity,creatureAngularVel:Q.animState.angularVelocity,pointerLocalPos:yt,pointerVelocity:St,pointerActive:!1,boopShockwave:pt}):(Ht.set(0,-.32,0),Ht.addScaledVector(Q.animState.velocity,-1.25),Ht.addScaledVector(Bt,-24),Vt.addScaledVector(Ht,e),Vt.multiplyScalar(Math.exp(-7.5*e)),Bt.addScaledVector(Vt,e),Bt.lengthSq()>.64&&Bt.normalize().multiplyScalar(.8)),$.uPhysicsTex.value=o,$.uTime.value=zt,$.uPointerLocalPos.value.copy(yt),$.uPointerStrokeVel.value.copy(St),$.uPointerActive.value=Ct,$.uWebGLInertia.value.copy(Bt),$.uBoopShockwave.value=pt,J.render(Y,tt),Wt()}Gt();