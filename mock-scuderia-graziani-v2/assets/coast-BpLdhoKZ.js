import*as o from"three";import{GLTFLoader as ls}from"three/addons/loaders/GLTFLoader.js";import{DRACOLoader as fs}from"three/addons/loaders/DRACOLoader.js";import{CSM as us}from"three/addons/csm/CSM.js";import{EffectComposer as hs}from"three/addons/postprocessing/EffectComposer.js";import{Pass as ds,FullScreenQuad as ps}from"three/addons/postprocessing/Pass.js";import{ShaderPass as ms}from"three/addons/postprocessing/ShaderPass.js";import{UnrealBloomPass as vs}from"three/addons/postprocessing/UnrealBloomPass.js";import{OutputPass as gs}from"three/addons/postprocessing/OutputPass.js";import{b as An,y as Cn,p as ws,u as En,c as xs,g as gr,a as wr,T as ys,d as Ms,F as bs,r as Ss,e as Hn,i as zs,f as As,h as Cs,w as Rs,j as ks,k as Bn,q as _s}from"./main-a3VzQp3_.js";import"three/addons/postprocessing/RenderPass.js";import"three/addons/utils/BufferGeometryUtils.js";const lo=(t,e,a)=>Math.min(a,Math.max(e,t)),pt=(t,e,a)=>{const n=lo((a-t)/(e-t),0,1);return n*n*(3-2*n)},Ct=3,Ae=320,Pt=Ct*Ae,In=Ae/256,Xe={cypSpray:0,cypBody:1,macchia:2,oleander:3,cistus:4,broom:5,bougain:6,solid:7,agave:8};function aa(t){let e=t*48271%2147483647;return e<=0&&(e+=2147483646),()=>((e=e*16807%2147483647)-1)/2147483646}async function Vs(t){const e=()=>{const s=document.createElement("canvas");return s.width=s.height=Pt,s},a=e(),n=e(),r=a.getContext("2d"),c=n.getContext("2d");c.fillStyle="#000",c.fillRect(0,0,Pt,Pt);const l={0:"#1f3a1c",1:"#17301d",2:"#4f6f34",3:"#3b6a28",4:"#5f7f48",5:"#4f8028",6:"#3b6a28",7:"#ffffff",8:"#6a8a60"};function x(s,h,y,C,U,E){s.beginPath(),s.moveTo(0,0),s.bezierCurveTo(C,-y*.25,C*.85,-y*.75,0,-y),s.bezierCurveTo(-C*.85,-y*.75,-C,-y*.25,0,0),s.closePath(),s.fillStyle=h==="a"?"#fff":U,s.fill(),E&&h==="c"&&(s.strokeStyle=E,s.lineWidth=Math.max(.6,C*.14),s.beginPath(),s.moveTo(0,-y*.04),s.lineTo(0,-y*.92),s.stroke())}const g=(s,h,y)=>{const C=s.map((U,E)=>Math.round(U+(h[E]-U)*y));return`rgb(${C[0]},${C[1]},${C[2]})`};async function p(s,h,y,C,U){const E=aa(C),M=y%Ct*Ae,u=Math.floor(y/Ct)*Ae;if(s.save(),s.beginPath(),s.rect(M+3,u+3,Ae-6,Ae-6),s.clip(),s.translate(M+Ae/2,u+Ae/2),s.scale(In,In),U.twig&&h==="c"){s.strokeStyle="#5a4630",s.lineWidth=2;for(let A=0;A<U.twig;A++){const k=E()*6.28;s.beginPath(),s.moveTo(0,0),s.quadraticCurveTo(Math.cos(k)*50,Math.sin(k)*50,Math.cos(k+.3)*96,Math.sin(k+.3)*96),s.stroke()}}for(let A=0;A<U.n;A++){(A&15)===0&&await t();const k=A/U.n,_=Math.sqrt(E())*U.spread,O=E()*6.28;s.save(),s.translate(Math.cos(O)*_,Math.sin(O)*_),s.rotate(O+Math.PI/2+(E()<.28?Math.PI:0)+(E()-.5)*U.scatter);const q=U.len[0]+E()*(U.len[1]-U.len[0]),te=U.wid[0]+E()*(U.wid[1]-U.wid[0]),Q=lo(k*.8+E()*.4,0,1)*(U.litScale??1);if(U.needle){s.strokeStyle=h==="a"?"#fff":g(U.dark,U.light,Q),s.lineWidth=te;for(let m=0;m<U.needle;m++){const L=(m/U.needle-.5)*1.5+(E()-.5)*.2;s.beginPath(),s.moveTo(0,0),s.lineTo(Math.sin(L)*q,-Math.cos(L)*q),s.stroke()}}else x(s,h,q,te,g(U.dark,U.light,Q),U.rib?g(U.light,[255,255,220],.35):null);s.restore()}if(U.flowers)for(let A=0;A<U.flowers.n;A++){const k=Math.sqrt(E())*(U.spread*.92),_=E()*6.28,O=Math.cos(_)*k,q=Math.sin(_)*k,te=U.flowers.size*(.7+E()*.6),Q=U.flowers.cols[Math.floor(E()*U.flowers.cols.length)];if(U.flowers.round)s.fillStyle=h==="a"?"#fff":Q,s.beginPath(),s.ellipse(O,q,te,te*U.flowers.round,E()*3,0,6.28),s.fill(),h==="c"&&(s.fillStyle="rgba(255,255,255,0.22)",s.beginPath(),s.ellipse(O-te*.2,q-te*.25,te*.45,te*.3,0,0,6.28),s.fill());else{for(let m=0;m<5;m++){const L=m/5*6.28+O;s.fillStyle=h==="a"?"#fff":Q,s.beginPath(),s.arc(O+Math.cos(L)*te*.62,q+Math.sin(L)*te*.62,te*.6,0,6.28),s.fill()}h==="c"&&U.flowers.eye&&(s.fillStyle=U.flowers.eye,s.beginPath(),s.arc(O,q,te*.3,0,6.28),s.fill())}}s.restore()}const f={[Xe.cypSpray]:{n:90,spread:92,len:[24,44],wid:[2.2,3.2],needle:7,dark:[8,28,16],light:[34,68,32],scatter:2.2},[Xe.macchia]:{n:300,spread:100,len:[22,34],wid:[3.8,5.8],dark:[30,56,32],light:[100,134,76],scatter:2,twig:6},[Xe.oleander]:{n:170,spread:96,len:[32,46],wid:[5.5,8],dark:[22,54,30],light:[78,124,58],scatter:1.5,rib:!0,twig:4,flowers:{n:14,size:13,cols:["#e8588c","#f07aa4","#f7a6c0","#fff0f4"],eye:"#f6d27a"}},[Xe.cistus]:{n:200,spread:96,len:[20,30],wid:[6,9],dark:[66,92,58],light:[146,172,118],scatter:1.8,flowers:{n:20,size:11,cols:["#ffffff","#f6f1f6","#f3dce8"],eye:"#f2c230"}},[Xe.broom]:{n:230,spread:98,len:[30,48],wid:[1.7,2.4],needle:3,dark:[36,90,34],light:[112,164,60],scatter:2,flowers:{n:44,size:7.5,cols:["#f9c80e","#fbd83a","#f5b700"],round:.75}},[Xe.bougain]:{n:140,spread:96,len:[26,36],wid:[8,12],dark:[30,66,28],light:[82,130,50],scatter:1.7,twig:4,flowers:{n:64,size:10,cols:["#c2185b","#d81b78","#e640a0","#b0125a"],round:.8}}};for(const[s,h]of Object.entries(f)){const y=+s,C=y%Ct*Ae,U=Math.floor(y/Ct)*Ae;r.fillStyle=l[y],r.fillRect(C,U,Ae,Ae),y!==Xe.cypSpray&&await p(r,"c",y,4e3+y*31,{...h,n:Math.round(h.n*7),spread:182,twig:0,litScale:.62,len:h.len.map(M=>M*.4),wid:h.wid.map(M=>M*.4*(h.needle?1.5:1)),flowers:h.flowers?{...h.flowers,size:h.flowers.size*.55,n:Math.round(h.flowers.n*4.5)}:null}),await p(r,"c",y,1e3+y*17,h),await p(c,"a",y,1e3+y*17,h)}{const s=Xe.cypBody,h=s%Ct*Ae,y=Math.floor(s/Ct)*Ae,C=aa(77);r.save(),r.beginPath(),r.rect(h,y,Ae,Ae),r.clip(),r.fillStyle="#0e2216",r.fillRect(h,y,Ae,Ae);const U=(A,k,_,O,q,te)=>{for(const Q of[0,-Ae,Ae]){const m=A+Q;m<-20||m>Ae+20||(r.strokeStyle=te,r.lineWidth=q,r.lineCap="round",r.beginPath(),r.moveTo(h+m,y+k),r.quadraticCurveTo(h+m+Math.sin(O)*_*.5,y+k-Math.cos(O)*_*.5*.55,h+m+Math.sin(O)*_,y+k-Math.cos(O)*_*.55),r.stroke())}};for(let A=0;A<4200;A++){(A&63)===0&&await t();const k=Math.pow(C(),1.5),_=Math.round(10+k*46),O=Math.round(30+k*62),q=Math.round(18+k*28);U(C()*Ae,C()*Ae,7+C()*12,(C()-.5)*1.6,1.6+C()*2.2,`rgb(${_},${O},${q})`)}for(let A=0;A<260;A++)U(C()*Ae,C()*Ae,6+C()*8,(C()-.5)*1.4,1.4+C()*1.4,`rgba(${86+Math.round(C()*30)},${116+Math.round(C()*24)},50,0.75)`);for(let A=0;A<160;A++){const k=C()*Ae,_=C()*Ae,O=5+C()*12;for(const q of[0,-Ae,Ae])r.fillStyle="rgba(4,12,8,0.38)",r.beginPath(),r.ellipse(h+k+q,y+_,O*.7,O,0,0,6.28),r.fill()}r.restore(),c.fillStyle="#fff",c.fillRect(h,y,Ae,Ae);{const A=Xe.agave,k=A%Ct*Ae,_=Math.floor(A/Ct)*Ae,O=aa(91);r.fillStyle="#53734f",r.fillRect(k,_,Ae,Ae);for(let q=0;q<70;q++){const te=O()*6.2832,Q=70+O()*90,m=5+O()*6,L=O();r.fillStyle=`rgb(${Math.round(72+L*56)},${Math.round(104+L*56)},${Math.round(74+L*36)})`,r.save(),r.translate(k+Ae/2,_+Ae/2),r.rotate(te),r.beginPath(),r.moveTo(0,0),r.quadraticCurveTo(Q*.5,-m,Q,0),r.quadraticCurveTo(Q*.5,m,0,0),r.fill(),r.restore()}c.fillStyle="#fff",c.fillRect(k,_,Ae,Ae)}const E=Xe.solid,M=E%Ct*Ae,u=Math.floor(E/Ct)*Ae;r.fillStyle="#fff",r.fillRect(M,u,Ae,Ae),c.fillStyle="#fff",c.fillRect(M,u,Ae,Ae)}await t();const v=r.getImageData(0,0,Pt,Pt).data;await t();const d=c.getImageData(0,0,Pt,Pt).data,b=new Uint8Array(Pt*Pt*4);for(let s=0;s<Pt*Pt;s++)(s&32767)===0&&await t(),b[s*4]=v[s*4],b[s*4+1]=v[s*4+1],b[s*4+2]=v[s*4+2],b[s*4+3]=d[s*4];const z=new o.DataTexture(b,Pt,Pt,o.RGBAFormat);return z.colorSpace=o.SRGBColorSpace,z.generateMipmaps=!0,z.minFilter=o.LinearMipmapLinearFilter,z.magFilter=o.LinearFilter,z.wrapS=z.wrapT=o.ClampToEdgeWrapping,z.anisotropy=4,z.needsUpdate=!0,z}const Eo=t=>{const a=1/Ct,n=t%Ct*a+.012*a,r=Math.floor(t/Ct)*a+.012*a;return[n,r,a*(1-2*.012),a*(1-2*.012)]},Ze=(t,e,a)=>new o.Vector3(t,e,a),La=new o.Vector3,dn=new o.Vector3,pn=new o.Vector3,Fs=1,Ps=.8,Ts=.55;class Rn{constructor(){this.P=[],this.N=[],this.UV=[],this.C=[],this.W=[],this.I=[]}vert(e,a,n,r,c,l){return this.P.push(e.x,e.y,e.z),this.N.push(a.x,a.y,a.z),this.UV.push(n[0],n[1]),this.C.push(r[0],r[1],r[2]),this.W.push(c,l),this.P.length/3-1}quad(e,a,n,r,c,l,x,g,p){const f=this.P.length/3;[e,a,n,r].forEach(s=>{this.P.push(s.x,s.y,s.z),this.N.push(c.x,c.y,c.z),this.C.push(x[0],x[1],x[2]),this.W.push(g,p)});const[v,d,b,z]=l;this.UV.push(v,d,v+b,d,v,d+z,v+b,d+z),this.I.push(f,f+1,f+2,f+1,f+3,f+2)}geo(){const e=new o.BufferGeometry;return e.setAttribute("position",new o.Float32BufferAttribute(this.P,3)),e.setAttribute("normal",new o.Float32BufferAttribute(this.N,3)),e.setAttribute("uv",new o.Float32BufferAttribute(this.UV,2)),e.setAttribute("color",new o.Float32BufferAttribute(this.C,3)),e.setAttribute("aW",new o.Float32BufferAttribute(this.W,2)),e.setIndex(this.I),e.computeBoundingSphere(),e}}function xr(t,e,a,n,r,c,l,x,g,p){pn.set(0,1,0),Math.abs(a.y)>.92&&pn.set(1,0,0),La.crossVectors(pn,a).normalize(),dn.crossVectors(a,La);const f=Math.cos(g),v=Math.sin(g),d=La.clone().multiplyScalar(f).addScaledVector(dn,v),b=dn.clone().multiplyScalar(f).addScaledVector(La,-v);d.multiplyScalar(r/2),b.multiplyScalar(c/2);const z=e.clone().sub(d).sub(b),s=e.clone().add(d).sub(b),h=e.clone().sub(d).add(b),y=e.clone().add(d).add(b);t.quad(z,s,h,y,n,Eo(l),x,p,Fs)}function yr(t,e,a,n,r,c,l,x,g=.18){const p=[],f=[];for(let s=0;s<=e;s++){const h=[],y=Ze(0,0,0);for(let C=0;C<=a;C++){const U=n(s,C%a);h.push(U),C<a&&y.add(U)}f.push(y.multiplyScalar(1/a)),p.push(h)}const v=t.P.length/3,d=Ze(0,0,0),b=Ze(),z=Ze();for(let s=0;s<=e;s++)for(let h=0;h<=a;h++){const y=Math.max(0,s-1),C=Math.min(e,s+1),U=(h-1+a)%a,E=(h+1)%a;b.subVectors(p[C][h%a],p[y][h%a]),z.subVectors(p[s][E],p[s][U]),d.crossVectors(z,b),d.lengthSq()<1e-12&&d.set(0,1,0),d.normalize();const M=p[s][h%a],u=M.x-f[s].x,A=M.z-f[s].z;u*u+A*A<1e-8?d.set(0,1,0):d.x*u+d.z*A<0&&d.negate(),d.y+=g,d.normalize(),t.vert(M,d,r(s,h),c(s,h%a),l(s),x)}for(let s=0;s<e;s++)for(let h=0;h<a;h++){const y=v+s*(a+1)+h,C=y+1,U=y+(a+1),E=U+1;t.I.push(y,U,C,C,U,E)}}const Mr=10,br=.78,Sr=t=>t<.34?.82+.18*Math.sin(t/.34*Math.PI/2):Math.pow(Math.cos((t-.34)/.66*Math.PI/2),.8);function Us(t,e){const a=aa(t),n=new Rn,r=e?10:22,c=e?8:16,l=[a()*6.28,a()*6.28,a()*6.28,a()*6.28],x=(a()-.5)*.5,g=(a()-.5)*.5,p=(v,d)=>br*Sr(v)*(1+.13*Math.sin(d*3+l[0]+v*8)+.09*Math.sin(d*5+l[1]-v*13)+.07*Math.sin(v*19+l[2]+d*2)+(e?0:.05*Math.sin(d*9+l[3]+v*31)))*(1+.06*(1-v)),f=(v,d)=>{const b=p(v,d);return Ze(x*v*v+Math.cos(d)*b,Mr*v,g*v*v+Math.sin(d)*b)};if(yr(n,r,c,(v,d)=>f(Math.min(1,v/r),d/c*6.2832),(v,d)=>{const b=Eo(Xe.cypBody);return[b[0]+d/c*b[2],b[1]+(1-v/r)*b[3]]},(v,d)=>{const b=v/r,z=(.5+.5*pt(0,.22,b))*(.94+.1*Math.sin(d*2.3+v*1.7+l[3]));return[z*1.04,z*1.04,z*.92]},v=>v/r,Ts,.12),!e)for(let v=0;v<46;v++){const d=.07+.86*a(),b=a()*6.2832,z=f(d,b),s=Ze(Math.cos(b),.15+.5*(1-d),Math.sin(b)).normalize();z.addScaledVector(s,.14);const h=Ze(s.x*.8+(a()-.5)*.7,s.y*.8+(a()-.5)*.7,s.z*.8+(a()-.5)*.7).normalize();s.add(Ze((a()-.5)*.7,(a()-.5)*.7,(a()-.5)*.7)).normalize();const y=(.55+.45*pt(0,.3,d))*(.92+.14*a()),C=.42+a()*.3;xr(n,z,h,s,C,C*1.3,Xe.cypSpray,[y*1.02,y*1.02,y*.9],a()*6.28,d)}return n.geo()}const Ds=t=>br*Sr(t),xn=.78;function Ls(t,e){const a=aa(t),n=new Rn,r=e?4:8,c=e?8:15,l=[a()*6.28,a()*6.28,a()*6.28],x=(d,b)=>1+.2*Math.sin(b*3+l[0])*Math.sin(d*2+.6)+.12*Math.sin(b*5+l[1]+d*3)+.06*Math.sin(b*8+l[2]-d*4),g=(d,b)=>{const z=d/r*1.78,s=b/c*6.2832;return{th:z,a:s,d:Ze(Math.sin(z)*Math.cos(s),Math.cos(z),Math.sin(z)*Math.sin(s))}},p=(d,b,z,s=1)=>{const h=x(d,b)*s;return Ze(z.x*h,z.y*xn*h,z.z*h)},f=Eo(Xe.macchia);yr(n,r,c,(d,b)=>{const z=g(d,b);return p(z.th,z.a,z.d,.9)},(d,b)=>{const z=g(d,b);return[f[0]+(.5+.5*z.d.x*.94)*f[2],f[1]+(.5+.5*z.d.z*.94)*f[3]]},(d,b)=>{const z=g(d,b),s=.2+.6*pt(0,.8,z.d.y),h=.93+.12*Math.sin(b*1.9+d*2.7+l[1]);return[s*h*1.05*(e?.86:1),s*h*1.04*(e?.86:1),s*h*.92*(e?.84:1)]},d=>.15+.85*(1-d/r)*.6,Ps,.28);const v=e?10:54;for(let d=0;d<v;d++){const b=d>v-(e?3:20),z=b?.95+a()*.75:.1+a()*1.4,s=a()*6.2832,h=Ze(Math.sin(z)*Math.cos(s),Math.cos(z),Math.sin(z)*Math.sin(s)),y=p(z,s,h),C=Ze(h.x/1,h.y/xn,h.z/1).normalize();C.y+=.28,C.normalize(),y.addScaledVector(C,.03);const U=Ze(C.x*.7+(a()-.5)*.9,C.y*.7+(a()-.5)*.9,C.z*.7+(a()-.5)*.9).normalize();C.add(Ze((a()-.5)*.8,(a()-.5)*.8,(a()-.5)*.8)).normalize();const E=(.5+.5*pt(-.1,.75,h.y))*(.86+.28*a()),M=(e?1:b?.82:.7)*(.8+a()*.4);xr(n,y,U,C,M,M,Xe.macchia,[E*1.05,E*1.04,E*.92],a()*6.28,.3+.4*h.y)}return n.geo()}function Ns(t,e){const a=aa(t),n=new Rn,r=e?8:15,c=Eo(Xe.solid);for(let l=0;l<r;l++){const x=l/r*6.28*1.7+a()*.5,g=.25+a()*1.1,p=.9+a()*.5,f=.17+a()*.05,v=Ze(Math.cos(x),0,Math.sin(x)),d=Ze(-Math.sin(x),0,Math.cos(x)),b=e?2:4,z=[];for(let s=0;s<=b;s++){const h=s/b,y=g*(1-.7*h*h),C=p*h,U=v.clone().multiplyScalar(Math.sin(y)*C*(.7+.3*h)).add(Ze(0,Math.cos(y)*C*.9-.35*h*h*p*(g>.9?1:.3),0)),E=f*Math.sin(Math.PI*Math.min(1,h*1.15+.12))*(1-.1*h),M=[.03+.08*h,.075+.1*h,.07+.06*h],u=Ze(v.x*.5,.85,v.z*.5).normalize(),A=n.P.length/3;for(const k of[-1,1]){const _=U.clone().addScaledVector(d,E*k);n.P.push(_.x,_.y,_.z),n.N.push(u.x,u.y,u.z),n.C.push(M[0],M[1],M[2]),n.W.push(h*.5,.1),n.UV.push(c[0]+.3*c[2],c[1]+.3*c[3])}z.push(A)}for(let s=0;s<b;s++)n.I.push(z[s],z[s]+1,z[s+1],z[s]+1,z[s+1]+1,z[s+1])}return n.geo()}const Wn={cypress:{make:Us,vars:2},bush:{make:Ls,vars:1},agave:{make:Ns,vars:1}},On={cypress:{group:"cypress",tree:!0},macchia:{group:"bush",cell:Xe.macchia,sx:1,sy:1},oleander:{group:"bush",cell:Xe.oleander,sx:.92,sy:1.5},cistus:{group:"bush",cell:Xe.cistus,sx:.85,sy:.8},broom:{group:"bush",cell:Xe.broom,sx:.88,sy:1.35},bougain:{group:"bush",cell:Xe.bougain,sx:1.05,sy:.95},agave:{group:"agave",sx:.9,sy:.9,farGroup:"bush",farCell:Xe.agave,farSy:.5,farSx:1.1}},Es=o.ShaderChunk.lights_physical_pars_fragment.replace("reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );",`reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
  {
    // thin leaves pass light: sun behind the foliage as seen from the camera (glow), and sun on the far side of the leaf (wrap)
    float bk = saturate( -dot( geometryViewDir, directLight.direction ) );
    float wr = saturate( -dot( geometryNormal, directLight.direction ) );
    reflectedLight.directDiffuse += directLight.color * material.diffuseColor * vec3( 1.1, 1.0, 0.45 ) * ( pow( bk, 2.2 ) * 1.5 + wr * 0.32 ) * fTrans;
  }`);function qn(t,e,a){const n=new o.MeshStandardMaterial({map:t,vertexColors:!0,side:o.DoubleSide,roughness:e?.95:.8,metalness:0,envMapIntensity:e?.28:.45,alphaTest:.5});return e&&(n.defines={FLORA_FAR:""}),n.onBeforeCompile=r=>{r.uniforms.uTime=a.time,r.uniforms.uLod=a.lod,r.uniforms.uMax=a.max,r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 aW;
attribute vec2 aCell;
uniform float uTime;
varying float vLeaf;`).replace("#include <uv_vertex>",`#include <uv_vertex>
#ifdef USE_MAP
vMapUv += aCell;
#endif`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vLeaf = aW.y;
        #ifdef USE_INSTANCING
        vec3 ip = instanceMatrix[3].xyz;
        #else
        vec3 ip = vec3(0.0);
        #endif
        {
          float gust = sin(uTime * 0.7 + ip.x * 0.05 + ip.z * 0.04) * 0.5 + 0.5;
          float sway = sin(uTime * 1.5 + ip.x * 0.31 + ip.z * 0.23) * (0.35 + 0.65 * gust);
          transformed.x += sway * 0.07 * aW.x * aW.x;
          transformed.z += sway * 0.04 * aW.x * aW.x;
          #ifndef FLORA_FAR
          float fl = sin(uTime * 5.3 + position.x * 7.0 + position.z * 6.0 + ip.x) * 0.014 * aW.x * aW.y;
          transformed += vec3(fl, fl * 0.6, -fl);
          #endif
        }`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
uniform vec2 uLod; uniform vec2 uMax;
varying float vLeaf;
float fTrans = 0.0;`).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
        {
          float fdd = length(vViewPosition);
          float nz = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
          float fin = smoothstep(uLod.x, uLod.y, fdd);
          float fout = smoothstep(uMax.x, uMax.y, fdd);
          #ifdef FLORA_FAR
          if (fin <= nz || fout > nz) discard;
          #else
          if (fin > nz) discard;
          #endif
        }`).replace("#include <lights_physical_pars_fragment>",`float fTransDummy;
`+Es).replace("#include <normal_fragment_begin>",o.ShaderChunk.normal_fragment_begin.replace("gl_FrontFacing ? 1.0 : - 1.0","1.0")).replace("#include <alphatest_fragment>",`
        { float thr = alphaTest * ( 1.0 - 0.4 * smoothstep( 25.0, 150.0, length( vViewPosition ) ) ); if ( vLeaf > 0.9 && diffuseColor.a < thr ) discard; }
        fTrans = vLeaf * smoothstep( 0.28, 0.95, vColor.g ) * 1.0;`)},n}async function Hs(t){const{L:e,SEA:a,ROAD:n,world:r,csmify:c,timeU:l,isMobile:x,DENS:g,sample:p,rng:f,vn:v,breathe:d,SUN:b,grids:z,aniso:s,copies:h,frame:y,houses:C=[]}=t,U=await Vs(d);U.anisotropy=Math.min(4,s||1),await d();const E=x?[90,125]:[115,155],M=x?[200,260]:[330,430],u={time:l,lod:{value:new o.Vector2(E[0],E[1])},max:{value:new o.Vector2(M[0],M[1])}},A=qn(U,!1,u),k=qn(U,!0,u);c(A),c(k);const _={},O={},q={};for(const[w,G]of Object.entries(Wn)){_[w]=[],O[w]=[],q[w]=[];for(let Y=0;Y<G.vars;Y++){const F=101+Y*53+w.length*7,B=G.make(F,!1);_[w].push({near:B,far:G.make(F,!0)});const ee=B.attributes.position.array;let se=0,ie=0;for(let pe=0;pe<ee.length;pe+=3)se=Math.max(se,Math.hypot(ee[pe],ee[pe+2])),ie=Math.max(ie,ee[pe+1]);O[w].push(se),q[w].push(ie)}await d()}const te=[],Q=new o.Vector3,m=new o.Vector3,L=new o.Quaternion,K=new o.Vector3,he=new o.Vector3(0,1,0),oe=new o.Vector3,re=new o.Vector3,$=new o.Vector3,j=new o.Vector3,J=4,de=new Map,ve=(w,G)=>Math.floor(w/J)+","+Math.floor(G/J),De=(w,G,Y,F)=>{const B=Math.floor(w/J),ee=Math.floor(G/J);for(let se=-1;se<=1;se++)for(let ie=-1;ie<=1;ie++){const pe=de.get(B+se+","+(ee+ie));if(pe)for(const we of pe){const me=F&&we.tree?.82:F||we.tree?.7:.62,ne=(Y+we.r)*me;if((we.x-w)**2+(we.z-G)**2<ne*ne)return!1}}return!0},ke=C.map(w=>({x:w.x,z:w.z,c:Math.cos(w.yaw),s:Math.sin(w.yaw),hw:w.w/2,hd:w.dep/2})),He=(w,G,Y)=>{for(const F of ke){const B=w-F.x,ee=G-F.z,se=B*F.c-ee*F.s,ie=B*F.s+ee*F.c;if(Math.abs(se)<F.hw+Y+1.1&&Math.abs(ie)<F.hd+Y+1.1)return!0}return!1},We=1.595,st=.3,Qe=.45,xt=12,yt=(w,G,Y,F)=>{const B=w*Y+G*F;if(Math.abs(B)<=xt)return B;const ee=Math.sign(B)*xt;return ee+(w-Y*ee)},at=(w,G,Y,F)=>(y(F,re,$,j),yt(w-re.x,G-re.z,j.x,j.z)),Ro=(w,G)=>{let Y=w(),F=0;for(const[B,ee]of G)if(F+=ee,Y<F)return B;return G[G.length-1][0]},fa=[["macchia",.4],["cistus",.18],["broom",.14],["oleander",.12],["agave",.1],["bougain",.06]],ao=[["macchia",.46],["cistus",.16],["broom",.14],["oleander",.08],["agave",.12],["bougain",.04]];new o.Vector3(-b.x,0,-b.z).normalize();const po=Eo(Xe.macchia),Xt={tried:0,ok:0},lt={wall:0,road:0,house:0,gap:0,slope:0};function Et(w,G,Y,F,B,ee={}){const se=On[G],ie=Wn[se.group];if(Y=lo(Y,.01,w.NR-.01),F=lo(F,0,w.nc-1.01),p(w,Y,F,Q,m),Q.y<a+(se.tree?5:4))return!1;if(m.y<(ee.minNy??.4))return lt.slope++,!1;const pe=Math.floor(B()*ie.vars);let we,me,ne;se.tree?(ne=ee.sy??.6+.72*Math.pow(B(),1.2),me=(.84+.3*B())*(.92+.16*lo((ne-.6)/.72,0,1))):(we=(ee.size??1)*(.86+.36*Math.pow(B(),1.4)),me=we*se.sx,ne=we*se.sy);const ye=O[se.group][pe]*me+(se.tree?.22:.1),be=Y*w.ds,Oe=at(Q.x,Q.z,Q.y,be),je=w.flip===!1;if(je){if(Oe-n<We+ye+st)return lt.wall++,!1}else if(-Oe-n<Qe+ye)return lt.road++,!1;if(He(Q.x,Q.z,ye))return lt.house++,!1;if(!De(Q.x,Q.z,ye,!!se.tree))return lt.gap++,!1;oe.set(m.x,0,m.z).multiplyScalar(se.tree?0:.3);const i=he.clone().add(oe).normalize();L.setFromUnitVectors(he,i).multiply(new o.Quaternion().setFromAxisAngle(he,B()*6.283)),se.tree&&L.multiply(new o.Quaternion().setFromAxisAngle(Ze(1,0,0),(B()-.5)*.02)),K.set(me*(.95+B()*.1),ne,me*(.95+B()*.1));const R=Q.clone().addScaledVector(he,se.tree?-(.1+(1-m.y)*ye*.9):-(.08*ne+(1-m.y)*ye*.55)),I=new o.Matrix4().compose(R,L,K),V=.86+B()*.28,W=(B()-.5)*.08,T=new o.Color(V*(1+W),V,V*(1-W*1.4));let D=[0,0];if(se.cell!==void 0){const S=Eo(se.cell);D=[S[0]-po[0],S[1]-po[1]]}let N=I,P=D;if(se.farGroup){N=new o.Matrix4().compose(R,L,K.clone().multiply(Ze(se.farSx/se.sx,se.farSy/se.sy,se.farSx/se.sx)));const S=Eo(se.farCell);P=[S[0]-po[0],S[1]-po[1]]}te.push({mFar:N,cellFar:P,ny:m.y,type:G,group:se.group,v:pe,m:I,col:T,cell:D,s:Y*w.ds,d:w.cols[Math.round(F)],pos:R,rad:ye,G:w,fi:Y,fj:F,sxz:me,sy:ne,tree:!!se.tree,side:je?"s":"m"});const H=ve(Q.x,Q.z);return(de.get(H)||de.set(H,[]).get(H)).push({x:Q.x,z:Q.z,r:ye,tree:!!se.tree}),!0}const Zt=(w,G)=>{const Y=w.cols;let F=0,B=Y.length-1;if(G<=Y[0])return 0;if(G>=Y[B])return B-.01;for(;B-F>1;){const ee=F+B>>1;Y[ee]<=G?F=ee:B=ee}return F+(G-Y[F])/(Y[B]-Y[F])},Qt=(w,G,Y,F)=>{const B=lo(Math.round(G),0,w.NR),ee=B*w.ds;y(ee,re,$,j);let se=0,ie=w.nc-1;const pe=ne=>{const ye=(B*w.nc+ne)*3;return F*yt(w.pos[ye]-re.x,w.pos[ye+2]-re.z,j.x,j.z)-n};if(pe(se)>=Y)return 0;if(pe(ie)<=Y)return ie-.01;for(;ie-se>1;){const ne=se+ie>>1;pe(ne)<=Y?se=ne:ie=ne}const we=pe(se),me=pe(ie);return se+(Y-we)/Math.max(1e-6,me-we)},ko=8.5,mo=4.2,Jt=(x?.75:1)*(.55+.45*Math.min(1,g));function jt(w,G,Y,F,B,ee,se){const ie=w.ds;if(ee==="cypress"){const ne=1+Math.floor(Math.pow(B(),1.3)*6.5),ye=2+.9*ne,be=B()<.5?1:-1,Oe=.62+.7*B();let je=0;for(let i=0;i<ne;i++){const R=(i-(ne-1)/2)*(ye/Math.max(1,ne-1))+(B()-.5)*.7,I=(B()-.5)*(ne>3?2.2:1.2)+(i%2?.55:-.55)*(ne>2?1:0),V=Y+R/ie*be,W=Zt(w,w.cols[Math.round(F)]+I);Et(w,"cypress",V,W,B,{sy:lo(Oe*(.8+.4*B()),.58,1.34)})&&je++}return je}const pe=Ro(B,se),we=1+Math.floor(Math.pow(B(),1.5)*(pe==="agave"?2.5:3.6));let me=0;for(let ne=0;ne<we;ne++){const ye=B()*6.28,be=ne===0?0:1.2+B()*1.3,Oe=Y+Math.cos(ye)*be/ie,je=Zt(w,w.cols[Math.round(F)]+Math.sin(ye)*be);Et(w,pe,Oe,je,B,{size:.9+.2*B()})&&me++}return me}async function ft(w,G,Y){const F=f(Y),{nc:B,NR:ee,cols:se}=w;for(let ie=0;ie<ee;ie++){for(let pe=0;pe<B-1;pe++){const we=se[pe];if(G==="m"&&we<1.2)continue;const me=ie*B+pe,ne=me*3,ye=(me+1)*3,be=(me+B)*3,Oe=w.pos[ye]-w.pos[ne],je=w.pos[ye+1]-w.pos[ne+1],i=w.pos[ye+2]-w.pos[ne+2],R=w.pos[be]-w.pos[ne],I=w.pos[be+1]-w.pos[ne+1],V=w.pos[be+2]-w.pos[ne+2],W=Math.hypot(je*V-i*I,i*R-Oe*V,Oe*I-je*R),T=(w.soil[me]+w.soil[me+1]+w.soil[me+B]+w.soil[me+B+1])/4;if(w.pos[ne+1]<a+4)continue;const D=w.nor[ne+1],N=pt(.3,.7,D),P=ie*w.ds,H=pt(.46,.7,v(P,we,46,34,95)*.7+.3*v(P,we,17,13,96)),S=pt(.5,.66,v(P,we,20,16,97)),X=pt(.15,.6,T);let ce,fe,le=ao;if(G==="m")we<7?(ce=.011*pt(.1,.45,T)*(.35+.9*S),fe=75e-5*pt(.3,.6,T)*pt(2.6,4.2,we)*(.3+1.4*H),le=fa):we<70?(ce=(.011*X+.0015)*S*(.4+.6*N),fe=.0021*pt(.18,.5,T)*N*(.05+2.4*H)):(ce=(.007*X+.001)*S*(.4+.6*N),fe=.0014*pt(.18,.5,T)*N*(.05+2.4*H));else{const Z=pt(5,16,we);ce=.01*X*(.4+.6*Z)*S*(.4+.6*N),fe=.0017*pt(.15,.5,T)*Z*N*(.05+2.4*H)}const Se=W*ce*Jt*ko,ae=W*fe*Jt*mo;let ue=Math.floor(Se)+(F()<Se-Math.floor(Se)?1:0),Me=Math.floor(ae)+(F()<ae-Math.floor(ae)?1:0);for(;ue-- >0;)jt(w,G,ie+F(),pe+F(),F,"bush",le);for(;Me-- >0;)jt(w,G,ie+F(),pe+F(),F,"cypress",null)}ie%40===0&&await d()}}await ft(z.m,"m",31),await ft(z.s,"s",32);{const w=f(77),G=z.s,Y=(F,B)=>{let ee=-B;for(let we=0;we<5;we++){const me=(ee%e+e)%e,ne=ee-me;y(me,re,$,j);const ye=re.z-ne,be=((F-re.x)*$.x+(B-ye)*$.z)*Math.abs($.z);if(ee+=be,Math.abs(be)<.02)break}{let we=(ee%e+e)%e;if(y(we,re,$,j),Math.abs((F-re.x)*j.x+(B-(re.z-(ee-we)))*j.z)>xt){const me=Math.sign((F-re.x)*j.x+(B-(re.z-(ee-we)))*j.z);for(let ne=0;ne<6;ne++)we=(ee%e+e)%e,y(we,re,$,j),ee=-B+j.z*xt*me}}const se=(ee%e+e)%e;y(se,re,$,j);const ie=yt(F-re.x,B-(re.z-(ee-se)),j.x,j.z)-n,pe=se/G.ds;return{fi:pe,fj:Qt(G,pe,ie,1)}};for(const F of C){const B=Ze(Math.cos(F.yaw),0,-Math.sin(F.yaw)),ee=Ze(Math.sin(F.yaw),0,Math.cos(F.yaw)),se=[],ie=w()<.5?1:-1;se.push({lx:ie*(F.w/2+3.7),z0:-F.dep/2-.5,z1:F.dep/2+3.5}),w()<.55&&se.push({lx:-ie*(F.w/2+4),z0:-F.dep/2,z1:F.dep/2+1.5});for(const pe of se){const we=3+Math.floor(w()*4),me=2.1+w()*.5,ne=.78+.35*w(),ye=pe.z0+w()*Math.max(0,pe.z1-pe.z0-we*me);for(let be=0;be<we;be++){const Oe=ye+be*me+(w()-.5)*.25,je=pe.lx+(w()-.5)*.3,i=F.x+B.x*je+ee.x*Oe,R=F.z+B.z*je+ee.z*Oe,{fi:I,fj:V}=Y(i,R);Xt.tried++;const W={...lt};if(Et(G,"cypress",I,V,w,{sy:lo(ne*(.88+.24*w()),.6,1.3),minNy:.25}))Xt.ok++;else for(const T in lt)lt[T]!==W[T]&&(Xt[T]=(Xt[T]||0)+1)}}}}await d();const no=w=>{if(w.group==="cypress"){const Y=Mr*w.sy;return{H:Y,R:F=>F<=0||F>=Y?0:Ds(F/Y)*w.sxz*.92}}if(w.group==="agave")return{H:.7*w.sy,R:Y=>Y<=0||Y>=.7*w.sy?0:.95*w.sxz*Math.sqrt(Math.max(0,1-(Y/(.7*w.sy))**2))};const G=xn*1.1*w.sy;return{H:G,R:Y=>Y<=0||Y>=G?0:1.02*w.sxz*Math.sqrt(Math.max(0,1-(Y/G)**2))}},ua=Math.hypot(b.x,b.z),vo=b.y;let qo=0;for(const w of te){await d();const G=w.G,{nc:Y,NR:F,cols:B,ds:ee}=G,se=no(w),ie=se.H*(ua/vo)+w.rad+.6,pe=Math.floor(w.fi-ie/ee),we=Math.ceil(w.fi+ie/ee),me=w.d;let ne=0,ye=Y-1;for(;ne<Y-1&&B[ne+1]<me-ie;)ne++;for(;ye>0&&B[ye-1]>me+ie;)ye--;const be=w.pos.x,Oe=w.pos.z,je=w.pos.y+.1,i=w.group==="cypress"?.92:w.group==="agave"?.7:.85,R=1.45*w.rad;for(let I=pe;I<=we;I++){(I&7)===0&&await d();const V=Math.floor(I/F),W=I-V*F;for(let T=ne;T<=ye;T++){const D=(W*Y+T)*3,N=G.pos[D],P=G.pos[D+1],H=G.pos[D+2]-V*e,S=N-be,X=H-Oe,ce=Math.hypot(S,X);if(ce>ie)continue;if(ce<R&&Math.abs(P-je)<.7+w.rad*.5){const Z=1-ce/R,ze=1-.6*Z*Z*(w.group==="cypress"?.8:1);G.col[D]*=ze,G.col[D+1]*=ze,G.col[D+2]*=ze}const fe=(w.group==="cypress"?2.2:1.9)*w.rad+.3;if(G.sky&&ce<fe&&Math.abs(P-je)<1.2+w.rad){const Z=1-ce/fe;G.sky[W*Y+T]*=1-.7*Z*Z}const le=P-je,Se=Math.max(.02,-le/vo),ae=(se.H-le)/vo;if(ae<=Se)continue;let ue=0;const Me=9;for(let Z=0;Z<Me;Z++){const ze=Se+(ae-Se)*((Z+.5)/Me),Le=le+vo*ze,dt=se.R(Le);if(dt<=0)continue;const Gt=N+b.x*ze-be,Ht=H+b.z*ze-Oe,$t=Math.hypot(Gt,Ht);if(ue=Math.max(ue,lo((dt-$t)/(.4*dt+.08),0,1)),ue>=1)break}if(ue>0){const Z=1-i*ue;G.sun[W*Y+T]*=Z,qo++}}}}for(const w of[z.m,z.s]){const{nc:G,NR:Y}=w;for(let F=0;F<G;F++){const B=F*3,ee=(Y*G+F)*3;w.col[ee]=w.col[B],w.col[ee+1]=w.col[B+1],w.col[ee+2]=w.col[B+2],w.sun[Y*G+F]=w.sun[F],w.sky&&(w.sky[Y*G+F]=w.sky[F])}}await d();const ha=165,da=64,sn=90,pa=180,Ta=(w,G)=>G?w<28?0:1:w<50?0:w<ha?1:2,jo=new Map,ro=(w,G)=>{(jo.get(w)||jo.set(w,[]).get(w)).push(G)};for(const w of te){const G=(w.s%e+e)%e,Y=Ta(w.d,!1);ro("f|"+Math.floor(G/(Y===2?pa:sn))+"|"+Y+"|"+(On[w.type].farGroup||w.group),w),w.d<ha&&ro("n|"+Math.floor(G/da)+"|"+Ta(w.d,!0)+"|"+w.group,w)}const go=[],Ua=(w,G)=>{const Y=f(G);for(let F=w.length-1;F>0;F--){const B=Math.floor(Y()*(F+1));[w[F],w[B]]=[w[B],w[F]]}};let Da=0;for(const[w,G]of jo){const[Y,F,,B]=w.split("|"),ee=Y==="n";Ua(G,7+Da++);const se=new Map;for(const ie of G){const pe=ee?ie.v:0;(se.get(pe)||se.set(pe,[]).get(pe)).push(ie)}for(const[ie,pe]of se){const me=_[B][ie][ee?"near":"far"].clone();me.setAttribute("aCell",new o.InstancedBufferAttribute(new Float32Array(pe.flatMap(ye=>ee?ye.cell:ye.cellFar)),2));const ne=new o.InstancedMesh(me,ee?A:k,pe.length);pe.forEach((ye,be)=>{ne.setMatrixAt(be,ee?ye.m:ye.mFar),ne.setColorAt(be,ye.col)}),ne.castShadow=!1,ne.receiveShadow=!0,ne.matrixAutoUpdate=!1,ne.frustumCulled=!0,ne.computeBoundingSphere(),h.forEach(ye=>{const be=ye===h[0]?ne:new o.InstancedMesh(me,ee?A:k,pe.length);be!==ne&&(be.instanceMatrix=ne.instanceMatrix,be.instanceColor=ne.instanceColor,be.castShadow=!1,be.receiveShadow=!0,be.matrixAutoUpdate=!1,be.boundingSphere=ne.boundingSphere.clone()),be.position.z=-ye*e,be.updateMatrix(),r.add(be);const Oe=ne.boundingSphere.center.clone().applyMatrix4(be.matrix);go.push({mesh:be,c:Oe,r:ne.boundingSphere.radius,near:ee,full:pe.length,thin:!0,group:B})})}await d()}let ma=1;function cn(w){const G=u.lod.value,Y=u.max.value;for(const F of go){const B=w.distanceTo(F.c),ee=F.near?B-F.r<G.y:B+F.r>G.x&&B-F.r<Y.y;F.mesh.visible=ee,ee&&F.near?F.mesh.count=F.full:ee&&(F.mesh.count=Math.max(1,Math.round(F.full*(1-.35*(1-ma)))))}}function ln(w={}){const G=w.margin??0,Y=.06,F={plants:0,verts:0,violations:0,tight:0,minGapSea:1/0,minGapMountain:1/0,worst:[],rejects:{...lt}},B=new o.Vector3,ee=new o.Vector3,se=new o.Vector3;new o.Matrix4;for(const ie of te){const pe=at(ie.pos.x,ie.pos.z,ie.pos.y,ie.s);if(Math.abs(pe)-n>8+ie.rad)continue;F.plants++;const we=_[ie.group][ie.v].near.attributes.position.array,me=ie.m.elements;let ne=0,ye=0;for(let be=0;be<we.length;be+=3){const Oe=we[be],je=we[be+1],i=we[be+2],R=me[0]*Oe+me[4]*je+me[8]*i+me[12],I=me[1]*Oe+me[5]*je+me[9]*i+me[13],V=me[2]*Oe+me[6]*je+me[10]*i+me[14];y(ie.s,B,ee,se);let W=ie.s+((R-B.x)*ee.x+(I-B.y)*ee.y+(V-B.z)*ee.z)*Math.abs(ee.z);y(W,B,ee,se);const T=(R-B.x)*se.x+(V-B.z)*se.z,D=I-B.y;if(F.verts++,T>0){const N=T-n,P=H=>N>1.165-H&&N<1.595+H&&D>.9-H&&D<1+H||N>1.2-H&&N<1.56+H&&D<.9+H&&D>-2.6||N>-H&&N<1.2+H&&D<.15+H&&D>-.5||N<H&&D<4.5;P(G)?ne++:P(Y)&&ye++,D<1&&(F.minGapSea=Math.min(F.minGapSea,N-We))}else{const N=-T-n;N<G+.02&&D<5?ne++:N<Y+.02&&D<5&&ye++,F.minGapMountain=Math.min(F.minGapMountain,N)}}ne&&(F.violations+=ne,F.worst.length<12&&F.worst.push({type:ie.type,s:+ie.s.toFixed(1),lat:+pe.toFixed(2),rad:+ie.rad.toFixed(2),bad:ne})),F.tight+=ye}return F.minGapSea=+F.minGapSea.toFixed(3),F.minGapMountain=+F.minGapMountain.toFixed(3),F}const _o={};for(const w of te)_o[w.type]=(_o[w.type]||0)+1;return{update:cn,tiles:go,plants:te,fade:u,atlas:U,checkWall:ln,setScale(w){ma=w;const G=.62+.38*w;u.lod.value.set(E[0]*G,E[1]*G),u.max.value.set(M[0]*G,M[1]*G)},showAll(){for(const w of go)w.mesh.visible=!0},stats:{plants:te.length,tiles:go.length,trees:te.filter(w=>w.tree).length,counts:_o,bakedVerts:qo,rejects:lt,villaStat:Xt}}}const rt=256,jn=t=>t*t*t*(t*(t*6-15)+10);function Na(t,e,a){let n=Math.imul(t|0,374761393)+Math.imul(e|0,668265263)+Math.imul(a|0,1274126177)|0;return n=Math.imul(n^n>>>13,1274126177),n^=n>>>16,(n>>>0)/4294967296}function io(t,e,a,n){const r=t/rt*a,c=e/rt*a,l=Math.floor(r),x=Math.floor(c),g=jn(r-l),p=jn(c-x),f=s=>(s%a+a)%a,v=Na(f(l),f(x),n),d=Na(f(l+1),f(x),n),b=Na(f(l),f(x+1),n),z=Na(f(l+1),f(x+1),n);return v+(d-v)*g+(b-v)*p+(v-d-b+z)*g*p}const ea={r:1,g:3,b:9,warp:1},Lo={cover:.72,stretch:2.4,warp:.09,wR:.5,wG:.3,wB:.2},uo=new Uint8Array(rt*rt*4);let Gn=performance.now();for(let t=0;t<rt;t++){performance.now()-Gn>An()&&(await Cn(),Gn=performance.now());for(let e=0;e<rt;e++){const a=(t*rt+e)*4,n=io(e,t,3,1)*.62+io(e,t,7,2)*.38,r=io(e,t,6,3)*.6+io(e,t,13,4)*.4,c=io(e,t,11,5)*.5+io(e,t,23,6)*.32+io(e,t,47,7)*.18,l=io(e,t,5,8)*.7+io(e,t,14,9)*.3;uo[a]=Math.round(Math.min(1,Math.max(0,n))*255),uo[a+1]=Math.round(Math.min(1,Math.max(0,r))*255),uo[a+2]=Math.round(Math.min(1,Math.max(0,c))*255),uo[a+3]=Math.round(Math.min(1,Math.max(0,l))*255)}}const Ao=new o.DataTexture(uo,rt,rt,o.RGBAFormat);Ao.wrapS=Ao.wrapT=o.RepeatWrapping;Ao.magFilter=o.LinearFilter;Ao.minFilter=o.LinearMipmapLinearFilter;Ao.generateMipmaps=!0;Ao.colorSpace=o.NoColorSpace;Ao.needsUpdate=!0;function ga(t,e,a){const n=t*rt-.5,r=e*rt-.5,c=Math.floor(n),l=Math.floor(r),x=n-c,g=r-l,p=C=>(C%rt+rt)%rt,f=p(c),v=p(c+1),d=p(l),b=p(l+1),z=uo[(d*rt+f)*4+a],s=uo[(d*rt+v)*4+a],h=uo[(b*rt+f)*4+a],y=uo[(b*rt+v)*4+a];return((z+(s-z)*x)*(1-g)+(h+(y-h)*x)*g)/255}function Bs(t,e,a){const n=Lo,r=ea,c=t+(ga(t*r.warp,e*r.warp,3)-.5)*n.warp*2,l=e+(ga(t*r.warp+.37,e*r.warp+.61,3)-.5)*n.warp*2,x=n.wR*ga(c*r.r,l*r.r,0)+n.wG*ga(c*r.g,l*r.g,1)+n.wB*ga(c*r.b,l*r.b,2),g=Math.min(1,Math.max(0,(x-.5)*n.stretch+.5));return Math.min(1,Math.max(0,a))*n.cover-g}const Is=`
  uniform sampler2D tPatch;
  // turf potential tv: > 0 turf, < 0 rock. The same maths as turfCPU() in coast-patch.js
  float turfField(vec2 uv, float veg) {
    vec2 wp = (vec2(texture2D(tPatch, uv * ${ea.warp.toFixed(3)}).a, texture2D(tPatch, uv * ${ea.warp.toFixed(3)} + vec2(0.37, 0.61)).a) - 0.5) * ${(Lo.warp*2).toFixed(4)};
    vec2 q = uv + wp;
    float m = ${Lo.wR.toFixed(3)} * texture2D(tPatch, q * ${ea.r.toFixed(3)}).r
            + ${Lo.wG.toFixed(3)} * texture2D(tPatch, q * ${ea.g.toFixed(3)}).g
            + ${Lo.wB.toFixed(3)} * texture2D(tPatch, q * ${ea.b.toFixed(3)}).b;
    float ms = clamp((m - 0.5) * ${Lo.stretch.toFixed(3)} + 0.5, 0.0, 1.0);
    return clamp(veg, 0.0, 1.0) * ${Lo.cover.toFixed(3)} - ms;
  }
`,eo=(t,e,a)=>{const n=Math.min(1,Math.max(0,(a-t)/(e-t)));return n*n*(3-2*n)},At=(t,e,a)=>Math.min(a,Math.max(e,t));function To(t,e){let a=Math.imul(t|0,374761393)+Math.imul(e|0,668265263)|0;return a=Math.imul(a^a>>>13,1274126177),a^=a>>>16,(a>>>0)/4294967296}function Yo(t){let e=t*48271%2147483647;return e<=0&&(e+=2147483646),()=>((e=e*16807%2147483647)-1)/2147483646}async function Ws(t){const{L:e,SEA:a,ROAD:n,point:r,frame:c,mountainH:l,seaH:x,mountainFn:g,seaFn:p,isMobile:f,world:v,csmify:d,timeU:b,terrainMat:z,tFadeFree:s,aniso:h,SUN:y}=t,C=f?1.45:1,U=(f?.55:1)*(t.densMul??1),E=[-1,0,1],M=[-2,-1,0,1,2],u=performance.now();let A=0,k=0,_=performance.now();const O=async()=>{performance.now()-_>An()&&(A+=performance.now()-_,await Cn(),_=performance.now())};function q(i,R,I,V,W){const T=Math.max(1,Math.round(e/I)),D=i/e*T,N=R/V;let P=Math.floor(D);const H=Math.floor(N),S=D-P,X=N-H;P=(P%T+T)%T;const ce=(P+1)%T,fe=S*S*(3-2*S),le=X*X*(3-2*X),Se=W*7919,ae=To(P+Se,H),ue=To(ce+Se,H),Me=To(P+Se,H+1),Z=To(ce+Se,H+1);return ae+(ue-ae)*fe+(Me-ae)*le+(ae-ue-Me+Z)*fe*le}const te=Math.round(e/1.7);function Q(i,R,I,V){let W=(q(i,R,8,6,V)-.5)*1.25+(q(i,R,2.8,2.2,V+1)-.5)*.42+(q(i,R,1,.9,V+2)-.5)*.14;if(W*=.45+.55*I,I>.02){const N=(R+(q(i,0,30,1,V+3)-.5)*7)/2.2,P=Math.floor(N),H=N-P,S=.3+.7*To(P,V+11),X=eo(0,.22,H)*(1-.35*H)*(1-eo(.78,1,H)),ce=i/e*te+To(P,V+5)*te,fe=Math.floor(ce),le=ce-fe,Se=(To((fe%te+te)%te,P*31+V)-.5)*.55,ae=eo(0,.09,le)*(1-eo(.91,1,le));W+=I*X*(S*1+Se*ae-(1-ae)*.15)}return W}function m(i,R,I,V){const W=i.slice();let T=R;const D=24;for(;T<I-1e-6;){let N=0,P=0;for(let X=0;X<D;X++){const ce=(X+.5)*e/D,fe=Math.max(R,T-.05);N+=Math.abs(V(ce,T+.05)-V(ce,fe))/(T+.05-fe)/D,P+=V(ce,T)/D}N*=1.25;const H=Math.abs(P);let S=(.3+.018*H+6e-4*H*H)*C;P<a-2&&(S=Math.max(S,4)),T+=Math.max(.05,S/Math.sqrt(1+N*N)),W.push(Math.min(T,I))}return W}async function L({cols:i,base:R,flip:I,uScale:V,ramp:W,seed:T}){const D=Math.round(e/(.5*C)),N=e/D,P=2,H=D+1+2*P,S=i.length,X=new Float32Array(H*S*3),ce=new Float32Array(H*S),fe=new Float32Array(H*S),le=new Float32Array(H*S*3),Se=i.map(W),ae={p:new o.Vector3,veg:0,soil:0,tint:[1,1,1]};for(let ge=0;ge<H;ge++){const Pe=(ge-P)*N;for(let xe=0;xe<S;xe++){R(Pe,i[xe],ae);const Ce=ge*S+xe;X[Ce*3]=ae.p.x,X[Ce*3+1]=ae.p.y,X[Ce*3+2]=ae.p.z,ce[Ce]=ae.veg,fe[Ce]=ae.soil,le[Ce*3]=ae.tint[0],le[Ce*3+1]=ae.tint[1],le[Ce*3+2]=ae.tint[2]}await O()}const ue=(ge,Pe)=>{for(let xe=0;xe<H;xe++){const Ce=Math.max(0,xe-1),Fe=Math.min(H-1,xe+1);for(let _e=0;_e<S;_e++){const Ve=Math.max(0,_e-1),Ne=Math.min(S-1,_e+1),Ge=(Fe*S+_e)*3,qe=(Ce*S+_e)*3,et=(xe*S+Ne)*3,Ke=(xe*S+Ve)*3,tt=ge[Ge]-ge[qe],Be=ge[Ge+1]-ge[qe+1],Kt=ge[Ge+2]-ge[qe+2];let St=ge[et]-ge[Ke],_t=ge[et+1]-ge[Ke+1],Vt=ge[et+2]-ge[Ke+2];St*St+_t*_t+Vt*Vt<1e-10&&(St=0,_t=1,Vt=0);let ut,Ft,zt;I?(ut=Be*Vt-Kt*_t,Ft=Kt*St-tt*Vt,zt=tt*_t-Be*St):(ut=_t*Kt-Vt*Be,Ft=Vt*tt-St*Kt,zt=St*Be-_t*tt);const co=Math.hypot(ut,Ft,zt)||1,wo=(xe*S+_e)*3;Pe[wo]=ut/co,Pe[wo+1]=Ft/co,Pe[wo+2]=zt/co}}},Me=new Float32Array(X.length);ue(X,Me);const Z=new Float32Array(X.length);for(let ge=0;ge<H;ge++){const Pe=(ge-P)*N;for(let xe=0;xe<S;xe++){const Ce=ge*S+xe,Fe=Ce*3,_e=X[Fe+1];let Ve=0;if(Se[xe]>0&&_e>a-3){const Ne=At(1-(ce[Ce]-.3)*1.6,0,1);Ve=Q(Pe,_e,Ne,T)*Se[xe]*eo(a+1,a+6,_e)}Z[Fe]=X[Fe]+Me[Fe]*Ve,Z[Fe+1]=X[Fe+1]+Me[Fe+1]*Ve,Z[Fe+2]=X[Fe+2]+Me[Fe+2]*Ve}await O()}const ze=new Float32Array(Z.length);ue(Z,ze);const Le=D+1,dt=Z.slice(P*S*3,(P+Le)*S*3),Gt=ze.slice(P*S*3,(P+Le)*S*3),Ht=ce.slice(P*S,(P+Le)*S),$t=fe.slice(P*S,(P+Le)*S),nt=new Float32Array(Le*S*3),Vo=new Float32Array(Le*S*2),so=new Float32Array(H*S);let Fo=null;{const ge=new o.Vector3,Pe=new o.Vector3,xe=new o.Vector3,Ce=!I,Fe=Ce?1:-1,_e=(Ve,Ne)=>{let Ge=Ve/N;Ge=(Ge%D+D)%D+P;const qe=Math.floor(Ge),et=Ge-qe;if(Ne<i[0])return Ce?Ne>1.1?1:Ne>0?.15:-1e9:-1e9;let Ke=0,tt=S-1;if(Ne>=i[tt]){const ut=(qe*S+tt)*3+1;return Z[ut]*(1-et)+Z[ut+S*3]*et}for(;tt-Ke>1;){const ut=Ke+tt>>1;i[ut]<=Ne?Ke=ut:tt=ut}const Be=(Ne-i[Ke])/(i[tt]-i[Ke]),Kt=(qe*S+Ke)*3+1,St=(qe*S+tt)*3+1,_t=Z[Kt]*(1-Be)+Z[St]*Be,Vt=Z[Kt+S*3]*(1-Be)+Z[St+S*3]*Be;return _t*(1-et)+Vt*et};Fo=_e;for(let Ve=0;Ve<H;Ve++){const Ne=(Ve-P)*N;c((Ne%e+e)%e,ge,Pe,xe);const Ge=y.dot(Pe),qe=y.dot(xe)*Fe,et=y.y;for(let Ke=0;Ke<S;Ke++){const tt=Ve*S+Ke,Be=tt*3,Kt=ze[Be]*Pe.x+ze[Be+1]*Pe.y+ze[Be+2]*Pe.z,St=(ze[Be]*xe.x+ze[Be+1]*xe.y+ze[Be+2]*xe.z)*Fe,_t=Ne+Kt*.1,Vt=i[Ke]+St*.1,ut=Z[Be+1]+ze[Be+1]*.1;let Ft=0,zt=.35;for(let co=0;co<16;co++){const wo=_t+Ge*zt,fn=Vt+qe*zt*1,va=ut+et*zt,Po=_e(wo,fn);if(Ft=Math.max(Ft,At((Po-va)/(.18+.1*zt),0,1)),Ft>=1)break;zt*=1.3}so[tt]=1-Ft}await O()}}const Go=new Float32Array(H*S);performance.now();const $o=A;{const ge=new o.Vector3,Pe=new o.Vector3,xe=new o.Vector3,Ce=!I,Fe=Ce?1:-1,_e=8,Ve=24,Ne=[];for(let qe=0;qe<_e;qe++){const et=(qe+.5)*(Math.PI*2/_e);Ne.push([Math.cos(et),Math.sin(et)])}const Ge=Fo;for(let qe=0;qe<H;qe++){const et=(qe-P)*N;c((et%e+e)%e,ge,Pe,xe);for(let Ke=0;Ke<S;Ke++){const tt=qe*S+Ke,Be=tt*3,Kt=ze[Be],St=Math.max(.05,ze[Be+1]),_t=ze[Be+2],Vt=Z[Be+1]+.05;let ut=0;for(const[Ft,zt]of Ne){const co=Pe.x*Ft+xe.x*Fe*zt,wo=Pe.z*Ft+xe.z*Fe*zt,fn=Math.hypot(co,wo)||1,va=-(Kt*co+_t*wo)/fn/St,Po=At(va/Math.sqrt(1+va*va),-.95,.95);let un=Po,Ko=.35;for(;Ko<Ve;){const Ln=Ge(et+Ft*Ko,i[Ke]+zt*Ko);if(Ln>-1e8){const hn=(Ln-Vt)/Ko,cs=hn/Math.sqrt(1+hn*hn),is=1-Ko/Ve,Nn=Po+(cs-Po)*is;Nn>un&&(un=Nn)}Ko*=1.32}ut+=At((un-Po)/(1-Po),0,1)}Go[tt]=1-ut/_e}await O()}}k+=A-$o;const Mt=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]],Je=[[2,.9,2.6,.38],[6,.8,1.15,.5],[16,.7,.5,.62]],bt=(ge,Pe,xe,Ce)=>{let Fe=0,_e=0,Ve=0;for(const[Ne,Ge]of Mt){const qe=ge-P+Ne*Ce,et=Math.floor(qe/D),Ke=qe-et*D+P,tt=At(Pe+Ge*Ce,0,S-1),Be=(Ke*S+tt)*3;Fe+=Z[Be],_e+=Z[Be+1],Ve+=Z[Be+2]-et*e}return Fe=Fe/8-Z[xe],_e=_e/8-Z[xe+1],Ve=Ve/8-Z[xe+2],Fe*ze[xe]+_e*ze[xe+1]+Ve*ze[xe+2]};for(let ge=0;ge<Le;ge++){const Pe=ge+P;let xe=0;for(let Ce=0;Ce<S;Ce++){const Fe=Pe*S+Ce,_e=Fe*3;let Ve=1;for(const[Ge,,qe,et]of Je)Ve*=At(1-bt(Pe,Ce,_e,Ge)*qe,et,1.04);Ve=At(Ve,.24,1.06);const Ne=(ge*S+Ce)*3;if(nt[Ne]=le[_e]*Ve,nt[Ne+1]=le[_e+1]*Ve,nt[Ne+2]=le[_e+2]*Ve,Ce>0){const Ge=(Pe*S+Ce-1)*3;xe+=Math.hypot(Z[_e]-Z[Ge],Z[_e+1]-Z[Ge+1],Z[_e+2]-Z[Ge+2])}Vo[(ge*S+Ce)*2]=ge*N/V,Vo[(ge*S+Ce)*2+1]=xe/V}await O()}return{NR:D,nc:S,ds:N,cols:i,pos:dt,nor:Gt,uv:Vo,veg:Ht,soil:$t,col:nt,flip:I,sun:so.slice(P*S,(P+Le)*S),sky:Go.slice(P*S,(P+Le)*S)}}function K(i,R,I,V=1){const{nc:W}=i,T=[];for(let ae=R;ae<I;ae+=V)T.push(ae);T.push(I);const D=T.length*W,N=new Float32Array(D*3),P=new Float32Array(D*3),H=new Float32Array(D*2),S=new Float32Array(D),X=new Float32Array(D*3),ce=new Float32Array(D),fe=new Float32Array(D);T.forEach((ae,ue)=>{const Me=ae*W,Z=ue*W;N.set(i.pos.subarray(Me*3,(Me+W)*3),Z*3),P.set(i.nor.subarray(Me*3,(Me+W)*3),Z*3),H.set(i.uv.subarray(Me*2,(Me+W)*2),Z*2),S.set(i.veg.subarray(Me,Me+W),Z),ce.set(i.sun.subarray(Me,Me+W),Z),fe.set(i.sky.subarray(Me,Me+W),Z),X.set(i.col.subarray(Me*3,(Me+W)*3),Z*3)});const le=new o.BufferGeometry;le.setAttribute("position",new o.BufferAttribute(N,3)),le.setAttribute("normal",new o.BufferAttribute(P,3)),le.setAttribute("uv",new o.BufferAttribute(H,2)),le.setAttribute("aVeg",new o.BufferAttribute(S,1)),le.setAttribute("aSun",new o.BufferAttribute(ce,1)),le.setAttribute("aSky",new o.BufferAttribute(fe,1)),le.setAttribute("color",new o.BufferAttribute(X,3));const Se=[];for(let ae=0;ae<T.length-1;ae++)for(let ue=0;ue<W-1;ue++){const Me=ae*W+ue,Z=ae*W+ue+1,ze=(ae+1)*W+ue,Le=(ae+1)*W+ue+1;i.flip?Se.push(Me,ze,Z,Z,ze,Le):Se.push(Me,Z,ze,Z,Le,ze)}return le.setIndex(Se),le.computeBoundingSphere(),le}new o.Vector3,new o.Vector3;const he=[0,0];function oe(i,R,I,V,W){const{nc:T,NR:D}=i;R=At(R,0,D-1e-4),I=At(I,0,T-1-1e-4);const N=Math.floor(R),P=Math.floor(I),H=R-N,S=I-P,X=[(1-H)*(1-S),(1-H)*S,H*(1-S),H*S],ce=[N*T+P,N*T+P+1,(N+1)*T+P,(N+1)*T+P+1];V.set(0,0,0),W.set(0,0,0);let fe=0,le=0,Se=0;for(let ae=0;ae<4;ae++){const ue=ce[ae];le+=i.uv[ue*2]*X[ae],Se+=i.uv[ue*2+1]*X[ae],V.x+=i.pos[ue*3]*X[ae],V.y+=i.pos[ue*3+1]*X[ae],V.z+=i.pos[ue*3+2]*X[ae],W.x+=i.nor[ue*3]*X[ae],W.y+=i.nor[ue*3+1]*X[ae],W.z+=i.nor[ue*3+2]*X[ae],fe+=i.veg[ue]*X[ae]}return W.normalize(),he[0]=le,he[1]=Se,fe}function re(i,R,I){const V=At(Math.round(R),0,i.NR),W=At(Math.floor(I),0,i.nc-2),T=(V*i.nc+W)*3,D=T+3;return Math.hypot(i.pos[D]-i.pos[T],i.pos[D+1]-i.pos[T+1],i.pos[D+2]-i.pos[T+2])||.3}const $=m([0,.05,.3,.45,.6,.75,.9],.9,320,l),j=m([1.55],1.9,60,x),J=await L({cols:$,base:g,flip:!0,uScale:6,seed:1,ramp:i=>eo(.3,.9,i)}),de=await L({cols:j,base:p,flip:!1,uScale:6,seed:9,ramp:i=>eo(1.6,2.5,i)}),ve=await Hs({L:e,SEA:a,ROAD:n,world:v,csmify:d,timeU:b,isMobile:f,DENS:U,sample:oe,rng:Yo,vn:q,breathe:O,SUN:y,aniso:h,copies:E,frame:c,houses:t.houses||[],grids:{m:J,s:de}}),De=Math.round(30/J.ds),ke=z;let He=0;const We=[1,3,6],st=new o.MeshBasicMaterial({colorWrite:!1,depthWrite:!1}),Qe=[];for(const i of[J,de])for(let R=0;R<i.NR;R+=De){const I=Math.min(i.NR,R+De),V=We.map(W=>K(i,R,I,Math.min(W,I-R)));He+=V[0].index.count/3,M.forEach(W=>{const T=V.map((P,H)=>{const S=new o.Mesh(P,ke);return S.renderOrder=1,S.position.z=-W*e,S.castShadow=!1,S.receiveShadow=!0,S.matrixAutoUpdate=!1,S.updateMatrix(),S.visible=H===0,v.add(S),S}),D=new o.Mesh(V[2],st);D.position.set(0,-.04,-W*e),D.castShadow=!0,D.receiveShadow=!1,D.matrixAutoUpdate=!1,D.updateMatrix(),v.add(D);const N=V[0].boundingSphere;Qe.push({m:T,proxy:D,c:N.center.clone().add(new o.Vector3(0,0,-W*e)),r:N.radius,lvl:0})}),await O()}const xt=[75,165],yt=24,at=[];function Ro(i,R,I,V){at.push({mesh:i,c:R.clone(),maxD:I,full:i.count??0,thin:V})}function fa(i){return At(Math.floor((-i%e+e)%e/yt),0,Math.ceil(e/yt)-1)}const ao=Math.ceil(e/yt),po=i=>At(Math.floor((i%e+e)%e/yt),0,ao-1);function Xt(i,R,I,V=null,W=.1){const T=Yo(R),D=[],N=[],P=[],H=[],S=[],X=new o.Vector3(0,1,0);for(let fe=0;fe<i;fe++){const le=T()*Math.PI*2,Se=Math.sqrt(T())*.13,ae=Math.cos(le)*Se,ue=Math.sin(le)*Se,Me=T()<W,Z=Me?.5+T()*.3:.16+T()*.3,ze=Me?.006:.011+T()*.012,Le=T()*Math.PI*2,dt=new o.Vector3(Math.cos(Le),0,Math.sin(Le)),Gt=new o.Vector3(ae+(T()-.5)*.08,0,ue+(T()-.5)*.08).normalize(),Ht=Me?.12:.18+T()*.42,$t=new o.Vector3().crossVectors(dt,X).normalize();$t.dot(Gt)<0&&$t.negate();const nt=$t.clone().multiplyScalar(.45).add(X).normalize(),Vo=[0,.55,1],so=[1,.62,0],Fo=I>T(),Go=Fo?[.36,.35,.17]:[.12,.24,.07],$o=Fo?[.84,.78,.46]:[.46,.7,.24],Mt=D.length/3;if(Vo.forEach((Je,bt)=>{const ge=ae+Gt.x*Ht*Z*Je*Je,Pe=ue+Gt.z*Ht*Z*Je*Je,xe=Z*(Je-.18*Ht*Je*Je),Ce=Go.map((Fe,_e)=>Fe+($o[_e]-Fe)*Math.pow(Je,.8));if(bt<2){const Fe=ze*so[bt]/2;D.push(ge-dt.x*Fe,xe,Pe-dt.z*Fe,ge+dt.x*Fe,xe,Pe+dt.z*Fe),N.push(nt.x,nt.y,nt.z,nt.x,nt.y,nt.z),P.push(...Ce,...Ce),H.push(Je,Je)}else D.push(ge,xe,Pe),N.push(nt.x,nt.y,nt.z),P.push(...Ce),H.push(Je)}),S.push(Mt,Mt+1,Mt+2,Mt+1,Mt+3,Mt+2,Mt+2,Mt+3,Mt+4),V&&Me){const Je=ae+Gt.x*Ht*Z,bt=ue+Gt.z*Ht*Z,ge=Z*(1-.18*Ht),Pe=.014+T()*.014,xe=V[Math.floor(T()*V.length)];for(let Ce=0;Ce<2;Ce++){const Fe=T()*Math.PI+Ce*Math.PI/2,_e=Math.cos(Fe)*Pe,Ve=Math.sin(Fe)*Pe,Ne=D.length/3;D.push(Je-_e,ge-Pe*.6,bt-Ve,Je+_e,ge-Pe*.6,bt+Ve,Je-_e,ge+Pe*.6,bt-Ve,Je+_e,ge+Pe*.6,bt+Ve);for(let Ge=0;Ge<4;Ge++)N.push(0,1,0),P.push(...xe),H.push(1);S.push(Ne,Ne+1,Ne+2,Ne+1,Ne+3,Ne+2)}}}const ce=new o.BufferGeometry;return ce.setAttribute("position",new o.Float32BufferAttribute(D,3)),ce.setAttribute("normal",new o.Float32BufferAttribute(N,3)),ce.setAttribute("color",new o.Float32BufferAttribute(P,3)),ce.setAttribute("aH",new o.Float32BufferAttribute(H,1)),ce.setIndex(S),ce}const lt=[Xt(13,3,.15),Xt(9,7,.4),Xt(10,21,.25,[[1,.78,.08],[1,.85,.15],[.95,.95,.9],[.62,.48,.85]],.4)],Et=f?36:62,Zt=f?70:110,Qt=t.grassFadeU;Qt.value.set(Et*.35,Et);const ko={value:new o.Vector2(Zt*.55,Zt)},mo=`
    float fdd = length(vViewPosition);
    float fdf = smoothstep(uFade.x, uFade.y, fdd);
    if (fdf > fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))))) discard;`,Jt=new o.MeshStandardMaterial({vertexColors:!0,side:o.DoubleSide,roughness:.82,metalness:0,envMapIntensity:.35});Jt.onBeforeCompile=i=>{i.uniforms.uTime=b,i.uniforms.uFade=Qt,i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
attribute float aH;
uniform float uTime;
varying float vH;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vH = aH;
        #ifdef USE_INSTANCING
        vec3 ip = instanceMatrix[3].xyz;
        #else
        vec3 ip = vec3(0.0);
        #endif
        float gust = sin(uTime * 0.9 + ip.x * 0.11 + ip.z * 0.07) * 0.5 + 0.5;
        float sw = sin(uTime * 2.2 + ip.x * 1.7 + ip.z * 1.3) * (0.4 + 0.6 * gust);
        transformed.x += sw * 0.05 * aH * aH;
        transformed.z += cos(uTime * 1.7 + ip.z * 1.9) * 0.03 * aH * aH;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying float vH;
uniform vec2 uFade;`).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
`+mo).replace("#include <color_fragment>",`#include <color_fragment>
        diffuseColor.rgb *= 0.65 + 0.35 * vH;
        diffuseColor.rgb *= 1.0 + 0.25 * step(0.999, vH);`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
        reflectedLight.indirectDiffuse += diffuseColor.rgb * vec3(0.3, 0.42, 0.12) * vH;`)},d(Jt);const jt=Array.from({length:ao},()=>[[],[],[]]),ft=new o.Vector3,no=new o.Vector3,ua=new o.Quaternion,vo=new o.Vector3,qo=new o.Vector3(0,1,0),ha=new o.Vector3,da=new o.Vector3,sn=new o.Vector3,pa=new o.Vector3,Ta=lt.map(i=>{const R=i.attributes.position.array;let I=0;for(let V=0;V<R.length;V+=3)I=Math.max(I,Math.hypot(R[V],R[V+2]));return I}),jo=1.595,ro={tried:0,onTurf:0,kept:0,wall:0,road:0};function go(i,R,I,V,W){const T=Yo(V),{nc:D,NR:N,cols:P}=i,H=!W;for(let S=0;S<N;S++)for(let X=0;X<D-1;X++){const ce=P[X];if(ce<R||ce>I)continue;const fe=S*D+X,le=fe*3,Se=(fe+1)*3,ae=(fe+D)*3,ue=i.pos[Se]-i.pos[le],Me=i.pos[Se+1]-i.pos[le+1],Z=i.pos[Se+2]-i.pos[le+2],ze=i.pos[ae]-i.pos[le],Le=i.pos[ae+1]-i.pos[le+1],dt=i.pos[ae+2]-i.pos[le+2],Gt=Math.hypot(Me*dt-Z*Le,Z*ze-ue*dt,ue*Le-Me*ze),Ht=(i.veg[fe]+i.veg[fe+1]+i.veg[fe+D]+i.veg[fe+D+1])/4;let $t;W&&ce<.3?$t=0:$t=7*eo(.22,.6,Ht);let nt=Gt*$t*U,Vo=Math.floor(nt)+(T()<nt-Math.floor(nt)?1:0);for(;Vo-- >0;){const so=S+T(),Fo=X+T(),Go=oe(i,so,Fo,ft,no);if(ft.y<a+3)continue;ro.tried++;const $o=Bs(he[0],he[1],Go);if($o<.03)continue;ro.onTurf++;const Mt=eo(.03,.26,$o);if(T()>.3+.7*Mt)continue;const Je=T(),bt=Je<.55?0:Je<.86?1:2,ge=((W&&ce<.9?.45:.7)+T()*.65)*(.55+.45*Mt);c(so*i.ds,da,sn,pa);const Pe=(ft.x-da.x)*pa.x+(ft.z-da.z)*pa.z,xe=Ta[bt]*ge;if(H){if(Pe-n<jo+xe+.05){ro.wall++;continue}}else if(-Pe-n<.05+xe*.85){ro.road++;continue}ha.copy(qo).lerp(no,.3).normalize(),ua.setFromUnitVectors(qo,ha);const Ce=new o.Quaternion().setFromAxisAngle(qo,T()*Math.PI*2);ua.multiply(Ce),vo.set(ge,ge*(.8+T()*.5),ge),ft.addScaledVector(no,-.02);const Fe=new o.Matrix4().compose(ft,ua,vo),_e=po(so*i.ds),Ve=T(),Ne=bt===0?new o.Color(.85+Ve*.3,.9+Ve*.25,.8+Ve*.2):bt===1?new o.Color(1.05+Ve*.15,.95+Ve*.1,.8):new o.Color(.95+Ve*.1,1,.9);jt[_e][bt].push([Fe,Ne,so*i.ds]),ro.kept++}}}go(J,.3,30,11,!0),await O(),go(de,1.55,30,12,!1),await O();function Ua(){const i={clumps:0,verts:0,violations:0,minGapSea:1/0,minGapMountain:1/0},R=new o.Vector3,I=new o.Vector3,V=new o.Vector3;for(const W of jt)W.forEach((T,D)=>{const N=lt[D].attributes.position.array;for(const[P,,H]of T){const S=P.elements;c(H,R,I,V);const X=(S[12]-R.x)*V.x+(S[14]-R.z)*V.z;if(!(Math.abs(X)-n>3.5)){i.clumps++;for(let ce=0;ce<N.length;ce+=3){const fe=N[ce],le=N[ce+1],Se=N[ce+2],ae=S[0]*fe+S[4]*le+S[8]*Se+S[12],ue=S[1]*fe+S[5]*le+S[9]*Se+S[13],Me=S[2]*fe+S[6]*le+S[10]*Se+S[14],Z=(ae-R.x)*V.x+(Me-R.z)*V.z,ze=ue-R.y;if(i.verts++,Z>0){const Le=Z-n;(Le>1.165&&Le<1.595&&ze>.9&&ze<1||Le>1.2&&Le<1.56&&ze<.9&&ze>-2.6||Le>0&&Le<1.2&&ze<.15&&ze>-.5||Le<0&&ze<4.5)&&i.violations++,ze<1&&(i.minGapSea=Math.min(i.minGapSea,Le-jo))}else{const Le=-Z-n;Le<0&&ze<5&&i.violations++,i.minGapMountain=Math.min(i.minGapMountain,Le)}}}}});return i.minGapSea=+i.minGapSea.toFixed(3),i.minGapMountain=+i.minGapMountain.toFixed(3),i}function Da(i,R,I,V,W,T,D){if(!I.length)return;const N=Yo(I.length*13+V);for(let S=I.length-1;S>0;S--){const X=Math.floor(N()*(S+1));[I[S],I[X]]=[I[X],I[S]]}const P=new o.InstancedMesh(i,R,I.length);I.forEach(([S,X],ce)=>{P.setMatrixAt(ce,S),X&&P.setColorAt(ce,X)}),P.position.z=-V*e,P.castShadow=!1,P.receiveShadow=!0,P.matrixAutoUpdate=!1,P.updateMatrix(),P.computeBoundingSphere(),v.add(P);const H=P.boundingSphere.center.clone().applyMatrix4(P.matrix);Ro(P,H,W,T)}let ma=0;for(let i=0;i<ao;i++){for(let R=0;R<3;R++){ma+=jt[i][R].length;for(const I of E)Da(lt[R],Jt,jt[i][R].slice(),I,Et,!0),await O()}await O()}const cn=(()=>{const I=document.createElement("canvas");I.width=I.height=512;const V=I.getContext("2d"),W=Yo(5);function T(N,P,H){V.save(),V.translate(N,P);const S=256*.42,X=H===0?[[0,1,.55],[-.95,.62,.42],[.95,.62,.42],[-1.6,.35,.3],[1.6,.35,.3]]:H===1?[[0,1,.6],[-.9,.62,.45],[.9,.62,.45]]:H===2?[[0,.95,.62]]:[[-.25,.9,.38],[.3,.75,.34]],ce=V.createLinearGradient(0,0,0,-S*1.9);ce.addColorStop(0,"#34501d"),ce.addColorStop(.6,"#4a6d2a"),ce.addColorStop(1,"#628b38"),V.fillStyle=ce,V.beginPath(),X.forEach(([fe,le,Se])=>{const ae=Math.cos(fe*.55),ue=Math.sin(fe*.55),Me=S*Se*.8,Z=-S*le;V.moveTo(Me*ae-Z*ue,Me*ue+Z*ae),V.ellipse(-Z*ue,Z*ae,Me,S*le,fe*.55,0,Math.PI*2)}),V.fill(),V.save(),V.clip(),V.strokeStyle="rgba(170,190,120,0.55)",V.lineWidth=2.2,X.forEach(([fe,le])=>{V.save(),V.rotate(fe*.55),V.beginPath(),V.moveTo(0,0),V.quadraticCurveTo(S*.08,-S*le,0,-S*le*1.75),V.stroke(),V.restore()});for(let fe=0;fe<40;fe++)V.fillStyle=`rgba(${W()<.5?"20,35,10":"120,140,70"},${.05+W()*.08})`,V.beginPath(),V.arc((W()-.5)*S*1.6,-W()*S*1.8,3+W()*9,0,6.3),V.fill();V.restore(),V.restore()}for(let N=0;N<4;N++)T(N%2*256+256/2,Math.floor(N/2)*256+256*.96,N);const D=new o.CanvasTexture(I);return D.colorSpace=o.SRGBColorSpace,D.anisotropy=h,D})(),ln=new o.PlaneGeometry(1,1).translate(0,.5,0),_o=new o.MeshStandardMaterial({map:cn,alphaTest:.5,alphaToCoverage:!f,side:o.DoubleSide,roughness:.48,metalness:0,envMapIntensity:.55});_o.onBeforeCompile=i=>{i.uniforms.uTime=b,i.uniforms.uFade=ko,i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 aCell;
uniform float uTime;`).replace("#include <uv_vertex>",`#include <uv_vertex>
vMapUv = vMapUv * 0.5 + aCell;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        #ifdef USE_INSTANCING
        vec3 lp = instanceMatrix[3].xyz;
        transformed.z += sin(uTime * 2.4 + lp.x * 3.1 + lp.z * 2.3 + lp.y * 1.7) * 0.07 * uv.y;
        #endif`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
uniform vec2 uFade;`).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
`+mo).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
      reflectedLight.indirectDiffuse += diffuseColor.rgb * vec3(0.08, 0.1, 0.04);`)},d(_o);const w=new o.MeshStandardMaterial({color:3878946,roughness:.9,side:o.DoubleSide});d(w);const G=Array.from({length:ao},()=>({leaves:[],cells:[],stems:[]})),Y=new o.Vector3,F=new o.Vector3,B=new o.Vector3,ee=new o.Vector3,se=new o.Vector3(0,-1,0),ie=new o.Vector3,pe=new o.Matrix4;function we(i,R,I=1){if(i.length<3)return;const V=G[i.s!==void 0?po(i.s):fa(i[0].p.z)],W=[];for(let T=0;T<i.length;T++){const{p:D,n:N}=i[T],P=i[Math.min(i.length-1,T+1)].p,H=i[Math.max(0,T-1)].p;Y.subVectors(P,H).normalize(),F.crossVectors(Y,N).normalize(),W.push([D.clone().addScaledVector(N,.012),F.clone(),N.clone()]);const S=1+(R()<.75?1:0)+(R()<.35?1:0);for(let X=0;X<S;X++){const ce=(.085+R()*.075)*I*(.8+.4*(1-T/i.length));ft.copy(D).addScaledVector(N,.015+R()*.05).addScaledVector(F,(R()-.5)*.16),B.copy(N).add(new o.Vector3(R()-.5,R()-.5+.25,R()-.5).multiplyScalar(.9)).normalize(),ee.copy(se).add(new o.Vector3(R()-.5,R()*.5,R()-.5).multiplyScalar(1.6)).addScaledVector(N,.6),ee.addScaledVector(B,-ee.dot(B)).normalize(),ie.crossVectors(ee,B).normalize(),pe.makeBasis(ie,ee,B).scale(vo.set(ce,ce,ce)).setPosition(ft);const fe=.95+R()*.55,le=R()<.07?new o.Color(1.35,1.2,.7):new o.Color(fe*(.92+R()*.1),fe,fe*(.85+R()*.15));V.leaves.push([pe.clone(),le]);const Se=R(),ae=Se<.45?0:Se<.8?1:Se<.92?2:3;V.cells.push(ae%2*.5,(1-Math.floor(ae/2))*.5)}}V.stems.push(W)}function me(i,R,I,V,W,T,D){const N=[];N.s=R*i.ds;let P=(D()-.5)*.5;for(let H=0;H<W;H+=.06){const S=oe(i,R,I,ft,no);if(ft.y<a+1.5||(N.push({p:ft.clone(),n:no.clone(),veg:S}),I+=V*.06/re(i,R,I),P+=(D()-.5)*.25,P*=.92,R+=P*.06/i.ds,I<0||I>i.nc-1.001||R<0||R>i.NR)||i.cols[Math.floor(I)]<T)break}return N}function ne(i,R,I){const V=At(Math.round(R),0,i.NR),W=i.pos[V*i.nc*3+1];for(let T=1;T<i.nc;T++)if(i.pos[(V*i.nc+T)*3+1]-W>I)return T;return i.nc-2}{const i=Yo(77),R=Math.round(72*U);for(let P=0;P<R;P++){const H=i()*J.NR,S=ne(J,H,2.5+i()*12),X=9+Math.floor(i()*10),ce=1.2+i()*2.6;for(let fe=0;fe<X;fe++){const le=me(J,H+(i()-.5)*ce/J.ds,S+(i()-.5)*4,-1,1.5+i()*7,1.15,i);we(le,i),await O()}await O()}const I=Math.round(24*U);for(let P=0;P<I;P++){const H=i()*de.NR,S=6+Math.floor(i()*7);for(let X=0;X<S;X++){const ce=me(de,H+(i()-.5)*2.4/de.ds,1+i()*2,1,2+i()*6,-1,i);we(ce,i)}}const V=new o.Vector3,W=new o.Vector3,T=new o.Vector3,D=new o.Vector3,N=new o.Vector3(0,1,0);for(let P=6;P<e;P+=10+i()*16){if(i()<.35)continue;const H=1+Math.floor(i()*3);for(let S=0;S<H;S++){let X=P+(i()-.5)*1.5;const ce=[],fe=i()<.55,le=(ue,Me,Z)=>{r(X,n+ue,Me,V),c(X,W,T,D);const ze=Z===0?N.clone():D.clone().multiplyScalar(Z);ce.push({p:V.clone(),n:ze})};let Se=(i()-.5)*.4;const ae=()=>{Se+=(i()-.5)*.2,Se*=.9,X+=Se*.06};for(let ue=-2.3+i()*1.5;ue<.9;ue+=.06)le(1.565,ue,1),ae();if(le(1.6,.95,1),fe){for(let ue=1.59;ue>1.17+(i()<.5?.2:0);ue-=.06)le(ue,1.008,0),ae();if(i()<.6)for(let ue=.98;ue>.55+i()*.3;ue-=.06)le(1.155,ue,-1),ae()}we(ce,i,.9)}}}let ye=0;for(let i=0;i<ao;i++){const R=G[i];if(!R.leaves.length)continue;ye+=R.leaves.length;const I=ln.clone();I.setAttribute("aCell",new o.InstancedBufferAttribute(new Float32Array(R.cells),2));for(const N of E)Da(I,_o,R.leaves.slice(),N,Zt,!1),await O();const V=[],W=[],T=[];R.stems.forEach(N=>{const P=V.length/3;N.forEach(([H,S,X])=>{V.push(H.x-S.x*.004,H.y-S.y*.004,H.z-S.z*.004,H.x+S.x*.004,H.y+S.y*.004,H.z+S.z*.004),W.push(X.x,X.y,X.z,X.x,X.y,X.z)});for(let H=0;H<N.length-1;H++){const S=P+H*2;T.push(S,S+1,S+2,S+1,S+3,S+2)}});const D=new o.BufferGeometry;D.setAttribute("position",new o.Float32BufferAttribute(V,3)),D.setAttribute("normal",new o.Float32BufferAttribute(W,3)),D.setIndex(T),D.computeBoundingSphere(),E.forEach(N=>{const P=new o.Mesh(D,w);P.position.z=-N*e,P.matrixAutoUpdate=!1,P.updateMatrix(),P.receiveShadow=!0,v.add(P),Ro(P,D.boundingSphere.center.clone().applyMatrix4(P.matrix),f?45:70,!1)}),await O()}let be=1;function Oe(i){const R=i.fade;i.m[R.from].material=ke,i.m[R.to].material=ke,i.m[R.from].visible=R.from===i.lvl,s.push(R.a,R.b),i.fade=null}function je(i){ve.update(i);for(const R of Qe){const I=i.distanceTo(R.c)-R.r*.6;let V=R.lvl;if(V>0&&I<xt[V-1]-12?V--:V<2&&I>xt[V]+12&&V++,V!==R.lvl||R.first===void 0){const W=R.lvl,T=R.first===void 0;if(R.first=!0,R.lvl=V,R.m.forEach((D,N)=>{D.visible=N===V,D.castShadow=N===V&&V===2}),R.proxy.visible=V!==2,!T&&W!==V&&s.length>=2&&!R.fade){const D=s.pop(),N=s.pop();D.userData.tf.value=0,D.userData.td.value=0,N.userData.tf.value=0,N.userData.td.value=1,R.m[W].material=D,R.m[W].visible=!0,R.m[V].material=N,R.fade={from:W,to:V,a:D,b:N,t0:performance.now()}}else R.fade&&Oe(R)}if(R.fade){const W=(performance.now()-R.fade.t0)/450;W>=1?Oe(R):(R.fade.a.userData.tf.value=W,R.fade.b.userData.tf.value=W)}}for(const R of at){const I=i.distanceTo(R.c)-(R.mesh.geometry.boundingSphere,0),V=R.maxD*be,W=I<V+34;R.mesh.visible=W,W&&R.thin&&(R.mesh.count=Math.max(1,Math.round(R.full*(1-.6*eo(.55,1.05,I/V)))))}}return{update:je,tiles:at,terrain:Qe,setScale(i){be=i,ve.setScale(i),Qt.value.set(Et*.35*i,Et*i),ko.value.set(Zt*.55*i,Zt*i)},showAll(){ve.showAll();for(const i of at)i.mesh.visible=!0,i.thin&&(i.mesh.count=i.full);for(const i of Qe)i.m.forEach(R=>R.visible=!0),i.proxy.visible=!0,i.first=void 0;Qe[0]&&s.length&&(Qe[0].m[1].material=s[0])},endShowAll(){Qe[0]&&(Qe[0].m[1].material=ke)},flora:ve,checkGrass:Ua,checkAll(){return{flora:ve.checkWall(),grass:Ua()}},stats:{flora:ve.stats,grassStat:ro,perTile:jt.map(i=>i.map(R=>R.length)),wallMs:Math.round(performance.now()-u),busyMs:Math.round(A),skyMs:Math.round(k),terrainTris:He,grass:ma,leaves:ye,cols:[$.length,j.length]}}}const Os=t=>{let e=t;return()=>(e=e*16807%2147483647)/2147483647};async function qs(t,e){const n=()=>{const u=document.createElement("canvas");return u.width=u.height=1024,u},r=n(),c=n(),l=r.getContext("2d"),x=c.getContext("2d",{willReadFrequently:!0}),g=Os(41);l.fillStyle="#ffffff",l.fillRect(0,0,1024,1024),x.fillStyle="rgb(128,128,128)",x.fillRect(0,0,1024,1024);const p=(u,A,k,_,O,q)=>{O&&(l.fillStyle=O,l.fillRect(u,A,k,_)),q!=null&&(x.fillStyle=`rgb(${q},${q},${q})`,x.fillRect(u,A,k,_))},f=(u,A,k,_,O,q)=>{const te=k/2,Q=m=>{m.beginPath(),m.moveTo(u-te,_),m.lineTo(u-te,A+te),m.arc(u,A+te,te,Math.PI,0),m.lineTo(u+te,_),m.closePath()};O&&(Q(l),l.fillStyle=O,l.fill()),q!=null&&(Q(x),x.fillStyle=`rgb(${q},${q},${q})`,x.fill())},v=["#2e5b45","#3b6b57","#5a7f8a","#6b4a35"],d="#efe8d8",b=512;for(let u=0;u<2;u++){const A=u*b;p(0,A+478,1024,22,d,175),p(0,A+500,1024,6,"rgba(0,0,0,0.22)",90);for(let k=0;k<2;k++){const _=256+k*512,O=(u+k)%2===0,q=(u*2+k)%3!==1,te=v[Math.floor(g()*v.length)],Q=A+96,m=A+372,L=128;if(q?f(_,Q-30,L+60,m+6,"rgba(0,0,0,0.14)",null):p(_-L/2-30,Q-28,L+60,m-Q+34,"rgba(0,0,0,0.14)",null),q?f(_,Q-24,L+48,m+4,d,205):p(_-L/2-24,Q-22,L+48,m-Q+26,d,205),q?f(_,Q,L,m,"#15171b",28):p(_-L/2,Q,L,m-Q,"#15171b",28),O){p(_-L/2+6,Q+70,18,m-Q-76,"rgba(235,228,214,0.55)",60),p(_-2,Q,4,m-Q,"#2a2c30",70);for(const K of[-1,1]){const he=K<0?_-L/2-62:_+L/2+2;p(he,Q+(q?24:0),60,m-Q-(q?24:0),te,150);for(let oe=14;oe<m-Q-16;oe+=24)p(he+4,Q+(q?24:0)+oe,52,9,"rgba(0,0,0,0.28)",112),p(he+4,Q+(q?24:0)+oe+9,52,6,"rgba(255,255,255,0.10)",165);p(he-3,Q+(q?24:0),3,m-Q-(q?24:0),"rgba(0,0,0,0.3)",90)}}else{const K=q?Q+10:Q;for(const he of[-1,1]){const oe=he<0?_-L/2:_;p(oe+2,K,L/2-4,m-K,te,150);for(let re=8;re<m-K-8;re+=24)p(oe+5,K+re,L/2-10,9,"rgba(0,0,0,0.3)",112),p(oe+5,K+re+9,L/2-10,6,"rgba(255,255,255,0.10)",165)}p(_-2,K,4,m-K,"rgba(0,0,0,0.35)",80)}if(p(_-L/2-36,m+4,L+72,22,d,225),p(_-L/2-30,m+26,L+60,16,"rgba(0,0,0,0.20)",100),u===0&&k===1){p(_-L/2-56,m+38,L+112,14,d,230),p(_-L/2-52,m+52,L+104,18,"rgba(0,0,0,0.25)",95);const K=m+38-112;p(_-L/2-52,K,L+104,7,"#1c1c1e",245);for(let he=-L/2-46;he<=L/2+46;he+=34)p(_+he,K,9,112,"#1c1c1e",240);p(_-L/2-52,K+54,L+104,4,"#1c1c1e",238),p(_-L/2-52,K+8,L+104,104,"rgba(0,0,0,0.10)",null)}}}const z=l.createLinearGradient(0,940,0,1024);z.addColorStop(0,"rgba(0,0,0,0)"),z.addColorStop(1,"rgba(60,50,40,0.20)"),l.fillStyle=z,l.fillRect(0,940,1024,84);for(let u=0;u<40;u++)l.fillStyle=`rgba(70,60,50,${.025+g()*.05})`,l.fillRect(g()*1024,g()*600,3+g()*12,120+g()*380);await e();const s=x.getImageData(0,0,1024,1024).data;await e();const h=new Float32Array(1024*1024);for(let u=0;u<1024*1024;u++)h[u]=s[u*4]/255;const y=n(),C=y.getContext("2d"),U=C.createImageData(1024,1024),E=2.2;for(let u=0;u<1024;u++){(u&15)===0&&await e();const A=(u-1+1024)%1024*1024,k=(u+1)%1024*1024,_=u*1024;for(let O=0;O<1024;O++){const q=(O-1+1024)%1024,te=(O+1)%1024,Q=h[_+te]-h[_+q],m=h[k+O]-h[A+O];let L=-Q*E,K=m*E,he=1;const oe=Math.hypot(L,K,he),re=(_+O)*4;U.data[re]=(L/oe*.5+.5)*255,U.data[re+1]=(K/oe*.5+.5)*255,U.data[re+2]=(he/oe*.5+.5)*255,U.data[re+3]=255}}C.putImageData(U,0,0);const M=(u,A)=>{const k=new o.CanvasTexture(u);return k.colorSpace=A?o.SRGBColorSpace:o.NoColorSpace,k.wrapS=k.wrapT=o.RepeatWrapping,k.anisotropy=t,k};return{map:M(r,!0),normal:M(y,!1)}}function js(){const t=[],e=[],a=[],n=[],r=(p,f,v)=>{const d=t.length/3;for(const b of p)v?(t.push(b[0]*.5,1,b[1]*.5),a.push(b[0],b[1],b[2])):(t.push(b[0],b[1],b[2]),a.push(0,0,-1)),e.push(f[0],f[1],f[2]);n.push(d,d+1,d+2,d,d+2,d+3)};[[[[-.5,0,.5],[.5,0,.5],[.5,1,.5],[-.5,1,.5]],[0,0,1]],[[[.5,0,-.5],[-.5,0,-.5],[-.5,1,-.5],[.5,1,-.5]],[0,0,-1]],[[[.5,0,.5],[.5,0,-.5],[.5,1,-.5],[.5,1,.5]],[1,0,0]],[[[-.5,0,-.5],[-.5,0,.5],[-.5,1,.5],[-.5,1,-.5]],[-1,0,0]]].forEach(([p,f])=>r(p,f,!1));const l=n.length;[[[[-1,1,0],[1,1,0],[1,1,1],[-1,1,1]],[0,0,1]],[[[1,-1,0],[-1,-1,0],[-1,-1,1],[1,-1,1]],[0,0,-1]],[[[1,1,0],[1,-1,0],[1,-1,1],[1,1,1]],[1,0,0]],[[[-1,-1,0],[-1,1,0],[-1,1,1],[-1,-1,1]],[-1,0,0]]].forEach(([p,f])=>r(p,f,!0));const g=new o.BufferGeometry;return g.setAttribute("position",new o.Float32BufferAttribute(t,3)),g.setAttribute("normal",new o.Float32BufferAttribute(e,3)),g.setAttribute("aRoof",new o.Float32BufferAttribute(a,3)),g.setIndex(n),g.addGroup(0,l,0),g.addGroup(l,n.length-l,1),g.computeBoundingSphere(),g.boundingSphere.radius+=2,g}const Gs=`
attribute vec3 aRoof;
varying float vSeed;
varying float vHy;
varying float vTop;
varying vec3 vRoofUV;
varying float vFlat;`,$s=`
#ifdef USE_INSTANCING
vec3 isc = vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz));
vSeed = fract(sin(dot(instanceMatrix[3].xyz, vec3(12.9898, 78.233, 37.719))) * 43758.5453);
#else
vec3 isc = vec3(1.0);
vSeed = 0.5;
#endif
float s2 = fract(vSeed * 13.7), s3 = fract(vSeed * 71.3);
float flatRoof = step(s2, 0.3);
vFlat = flatRoof;
float tanP = mix(mix(0.26, 0.46, s3), 0.0, flatRoof);
float eaveOut = mix(0.42, 0.0, flatRoof);
vec2 hf = 0.5 * isc.xz;
float mm = min(hf.x, hf.y);
float cosA = inversesqrt(1.0 + tanP * tanP), sinA = tanP * cosA;
bool isRoofV = aRoof.z > -0.5;
vHy = position.y * isc.y;
vTop = isRoofV ? 0.0 : (1.0 - position.y) * isc.y;
float hz = abs(normal.x) > 0.5 ? position.z * isc.z : position.x * isc.x;
// floors count down from the roof line, so every house ends with a whole storey under its terrace
#ifdef USE_MAP
vMapUv = vec2(hz / 6.8 + 0.5, (position.y - 1.0) * isc.y / 6.4 + 0.92);
#endif
#ifdef USE_NORMALMAP
vNormalMapUv = vec2(hz / 6.8 + 0.5, (position.y - 1.0) * isc.y / 6.4 + 0.92);
#endif
vRoofUV = vec3(0.0);`,Ks=`
if (isRoofV) objectNormal = normalize(vec3(normal.x * sinA, cosA, normal.z * sinA)) * isc;`,Ys=`
if (isRoofV) {
  vec2 eave = (hf + eaveOut) * aRoof.xy;
  vec2 ridge = (hf - mm) * aRoof.xy;
  vec2 xz = mix(eave, ridge, aRoof.z);
  transformed.xz = xz / isc.xz;
  transformed.y = 1.0 + (mm * tanP * aRoof.z) / isc.y;
  bool alongX = abs(normal.z) > abs(normal.x);
  vRoofUV = vec3(alongX ? xz.x : xz.y, aRoof.z * mm / max(cosA, 0.2) + (1.0 - aRoof.z) * 0.0, 1.0);
}`;function $n(t){t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
`+Gs).replace("#include <uv_vertex>",`#include <uv_vertex>
`+$s).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
`+Ks).replace("#include <begin_vertex>",`#include <begin_vertex>
`+Ys)}const Kn=`
varying float vSeed;
varying float vHy;
varying float vTop;
varying vec3 vRoofUV;
varying float vFlat;
float vh(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float vn(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(vh(i), vh(i + vec2(1.0, 0.0)), f.x), mix(vh(i + vec2(0.0, 1.0)), vh(i + vec2(1.0, 1.0)), f.x), f.y);
}`;async function Xs({aniso:t,plastN:e,breathe:a=async()=>{}}){const{map:n,normal:r}=await qs(t,a),c=new o.MeshStandardMaterial({map:n,normalMap:r,normalScale:new o.Vector2(1.5,1.5),roughness:.92,envMapIntensity:.3});c.onBeforeCompile=x=>{x.uniforms.tStucco={value:e},$n(x),x.fragmentShader=x.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D tStucco;
`+Kn).replace("#include <map_fragment>",`
        float wd = length(vViewPosition);
        // Anisotropic filtering takes a handful of taps along the stretched axis; on a wall seen steeply from
        // above, the louvres and window openings alias between them as speckle that crawls as the camera moves.
        // A mip bias that grows with range keeps those taps on a softer level.
        float lodB = mix(0.0, 3.0, smoothstep(5.0, 40.0, wd));
        vec4 sampledDiffuseColor = texture2D(map, vMapUv, lodB);
        vec2 wcell = floor(vMapUv * 2.0);
        float wh = fract(sin(dot(wcell + vSeed * 97.0, vec2(41.3, 289.1))) * 15731.7);
        // no two facades alike: about a third of the bays show blank wall
        sampledDiffuseColor.rgb = mix(sampledDiffuseColor.rgb, vec3(0.96, 0.94, 0.9), step(wh, 0.34));
        diffuseColor *= sampledDiffuseColor;
        float near = 1.0 - smoothstep(25.0, 90.0, wd);
        // lime wash: slow mottling, damp creeping up from the ground, and the shade under the eaves
        float mot = vn(vMapUv * vec2(3.1, 2.7) + vSeed * 40.0) * 0.6 + vn(vMapUv * vec2(11.0, 9.0) + vSeed * 7.0) * 0.4;
        diffuseColor.rgb *= mix(1.0, 0.86 + 0.26 * mot, 0.55 + 0.35 * near);
        diffuseColor.rgb *= mix(0.58, 1.0, smoothstep(0.5, 5.0, vHy)) * (0.9 + 0.2 * vSeed);
        diffuseColor.rgb *= mix(0.4, 1.0, smoothstep(0.0, 0.9, vTop));`).replace("#include <normal_fragment_maps>",`
        vec3 mapN = texture2D(normalMap, vNormalMapUv, lodB + 0.5).xyz * 2.0 - 1.0;
        // relief fades with range: fine louvres and mouldings would only shimmer once they fall below a pixel
        mapN.xy *= normalScale * mix(0.2, 1.0, 1.0 - smoothstep(14.0, 60.0, wd));
        // stucco: a fine plaster normal over the drawn relief, only worth the fetch near the camera
        if (wd < 70.0) {
          vec3 sN = texture2D(tStucco, vMapUv * vec2(2.6, 2.4)).xyz * 2.0 - 1.0;
          mapN.xy += sN.xy * 0.7 * (1.0 - smoothstep(20.0, 70.0, wd));
        }
        normal = normalize(tbn * normalize(mapN));`)},c.customProgramCacheKey=()=>"villaWall";const l=new o.MeshStandardMaterial({color:16777215,roughness:.78,envMapIntensity:.3});return l.onBeforeCompile=x=>{$n(x),x.fragmentShader=x.fragmentShader.replace("#include <common>",`#include <common>
`+Kn).replace("#include <color_fragment>",`
        vec2 ru = vRoofUV.xy;
        float rd = length(vViewPosition);
        float rowH = 0.31, colW = 0.2;
        float row = floor(ru.y / rowH);
        float cu = ru.x / colW + mod(row, 2.0) * 0.5;
        vec2 cell = vec2(floor(cu), row);
        float hh = vh(cell + vSeed * 53.0);
        float fu = fract(cu), fv = fract(ru.y / rowH);
        // clay: orange to brick red, a few dark old tiles, lichen on some; the barrel profile and the lip of
        // the tile above in shadow
        vec3 clay = mix(vec3(0.64, 0.24, 0.12), vec3(0.82, 0.40, 0.22), hh);
        clay *= 0.78 + 0.4 * vh(cell * 1.7 + 3.0);
        clay = mix(clay, vec3(0.38, 0.17, 0.11), step(0.93, vh(cell + 9.0)) * 0.7);
        clay = mix(clay, vec3(0.45, 0.45, 0.28), step(0.96, vh(cell + 21.0)) * 0.5);
        float barrel = sin(fu * 3.14159);
        float lip = smoothstep(0.0, 0.42, fv);
        float shade = mix(0.34, 1.0, 0.2 + 0.8 * barrel) * mix(0.3, 1.0, lip);
        float aa = clamp(1.0 - max(fwidth(cu), fwidth(ru.y / rowH)) * 1.1, 0.0, 1.0);
        vec3 avgClay = vec3(0.5, 0.21, 0.12);
        vec3 tileCol = mix(avgClay, clay * shade, aa);
        // flat terraces: lime plaster with weather stains
        vec3 slab = vec3(0.80, 0.77, 0.70) * (0.84 + 0.2 * vn(ru * 0.7 + vSeed * 30.0));
        diffuseColor.rgb = mix(tileCol, slab, vFlat);
        // each house's tint reaches the clay only a little
        diffuseColor.rgb *= mix(vec3(1.0), vColor.rgb / max(max(vColor.r, vColor.g), max(vColor.b, 0.001)), 0.12);`).replace("#include <normal_fragment_maps>",`
        // tile relief by screen-space bump: the height is the barrel and the step between courses
        float bh = (barrel * 0.5 + lip * 0.5) * aa * (1.0 - vFlat) * (1.0 - smoothstep(30.0, 100.0, rd));
        vec2 dH = vec2(dFdx(bh), dFdy(bh)) * 0.05;
        {
          vec3 q0 = dFdx(-vViewPosition), q1 = dFdy(-vViewPosition);
          vec3 R1 = cross(q1, normal), R2 = cross(normal, q0);
          float fDet = dot(q0, R1) * faceDirection;
          vec3 grad = sign(fDet) * (dH.x * R1 + dH.y * R2);
          normal = normalize(abs(fDet) * normal - grad);
        }`)},l.customProgramCacheKey=()=>"villaRoof",{geo:js(),mat:[c,l]}}const Zs=t=>{let e=(t>>>0)%2147483647||1;return()=>(e=e*16807%2147483647)/2147483647},Xo=(t,e,a)=>{const n=Math.min(1,Math.max(0,(a-t)/(e-t)));return n*n*(3-2*n)},Qs=(t,e,a)=>[t[0]+(e[0]-t[0])*a,t[1]+(e[1]-t[1])*a,t[2]+(e[2]-t[2])*a],Ie=(t,e)=>[t[0]*e,t[1]*e,t[2]*e];class Yn{constructor(e){this.p=[],this.n=[],this.u=[],this.c=[],this.i=[],this.us=e}geometry(){const e=new o.BufferGeometry;return e.setAttribute("position",new o.Float32BufferAttribute(this.p,3)),e.setAttribute("normal",new o.Float32BufferAttribute(this.n,3)),e.setAttribute("uv",new o.Float32BufferAttribute(this.u,2)),e.setAttribute("color",new o.Float32BufferAttribute(this.c,3)),e.setIndex(this.i.length>65e3?new o.Uint32BufferAttribute(this.i,1):new o.Uint16BufferAttribute(this.i,1)),e.computeBoundingSphere(),e}}const zr=(t,e,a,n)=>[t.x+e*t.c+n*t.s,t.y+a,t.z-e*t.s+n*t.c],Ar=(t,e,a,n)=>[e*t.c+n*t.s,a,-e*t.s+n*t.c];function mt(t,e,a,n,r){let c=a,l=Array.isArray(r[0])?r:[r,r,r,r];const x=[c[1][0]-c[0][0],c[1][1]-c[0][1],c[1][2]-c[0][2]],g=[c[2][0]-c[0][0],c[2][1]-c[0][1],c[2][2]-c[0][2]],p=[x[1]*g[2]-x[2]*g[1],x[2]*g[0]-x[0]*g[2],x[0]*g[1]-x[1]*g[0]];p[0]*n[0]+p[1]*n[1]+p[2]*n[2]<0&&(c=[c[0],c[3],c[2],c[1]],l=[l[0],l[3],l[2],l[1]]);const f=t.p.length/3,v=Ar(e,n[0],n[1],n[2]),d=Math.abs(n[0]),b=Math.abs(n[1]),z=Math.abs(n[2]);for(let s=0;s<4;s++){const h=c[s];t.p.push(...zr(e,h[0],h[1],h[2])),t.n.push(...v);const y=b>d&&b>z?[h[0],h[2]]:d>z?[h[2],h[1]]:[h[0],h[1]];t.u.push(y[0]/t.us,y[1]/t.us),t.c.push(...l[s])}t.i.push(f,f+1,f+2,f,f+2,f+3)}function Ea(t,e,a,n,r,c,l,x,g,p=63){const f=c/2,v=l/2,d=x/2,b=a-f,z=a+f,s=n-v,h=n+v,y=r-d,C=r+d;p&1&&mt(t,e,[[z,s,y],[z,h,y],[z,h,C],[z,s,C]],[1,0,0],Ie(g,.88)),p&2&&mt(t,e,[[b,s,y],[b,h,y],[b,h,C],[b,s,C]],[-1,0,0],Ie(g,.84)),p&4&&mt(t,e,[[b,h,y],[z,h,y],[z,h,C],[b,h,C]],[0,1,0],g),p&8&&mt(t,e,[[b,s,y],[z,s,y],[z,s,C],[b,s,C]],[0,-1,0],Ie(g,.5)),p&16&&mt(t,e,[[b,s,C],[z,s,C],[z,h,C],[b,h,C]],[0,0,1],Ie(g,.95)),p&32&&mt(t,e,[[b,s,y],[z,s,y],[z,h,y],[b,h,y]],[0,0,-1],Ie(g,.9))}const Js=t=>[0,1,2.5,t-1.1,t];function e0(t,e,a){const n=Zs(a.seed*7919+13),{w:r,dep:c,ht:l,plinth:x,tint:g}=a,p={x:a.x,y:a.y,z:a.z,c:Math.cos(a.yaw),s:Math.sin(a.yaw)},f=Math.max(2,Math.round(l/2.8)),v=l/f,d=[.86,.82,.72],b=[.05,.05,.055],z=[.022,.028,.038],s=[.86,.84,.78],h=[[.14,.33,.24],[.18,.38,.3],[.28,.42,.5],[.34,.2,.12],[.12,.27,.2]],y=h[Math.floor(n()*h.length)],C=u=>Ie(g,(.62+.38*Xo(0,2.6,u))*(1-.2*Xo(l-1.2,l,u)));{const u=r/2+.3,A=c/2+.3,k=L=>Ie(Qs([.66,.62,.54],[.8,.76,.67],Xo(-x,0,L)),(.5+.5*Xo(-x,-x+3.5,L))*(.72+.28*Xo(0,-1,L))),_=[-x,-x+1.2,-x+3.5,Math.min(-1.3,-x+7),-1,0].filter((L,K,he)=>K===0||L>he[K-1]+.05),O=(L,K,he,oe,re)=>{for(let $=0;$+1<_.length;$++){const j=re==="z"?[[K,_[$],oe],[he,_[$],oe],[he,_[$+1],oe],[K,_[$+1],oe]]:[[oe,_[$],K],[oe,_[$],he],[oe,_[$+1],he],[oe,_[$+1],K]];mt(e,p,j,L,[k(_[$]),k(_[$]),k(_[$+1]),k(_[$+1])])}};O([0,0,1],-u,u,A,"z"),O([0,0,-1],-u,u,-A,"z"),O([1,0,0],-A,A,u,"x"),O([-1,0,0],-A,A,-u,"x"),Ea(e,p,0,-.11,0,u*2+.26,.22,A*2+.26,[.88,.85,.77],55);const q=(L,K,he,oe)=>{const re=L-he/2,$=L+he/2,j=K-oe/2,J=K+oe/2,de=[[re,J,$,J,[0,0,1]],[re,j,$,j,[0,0,-1]],[$,j,$,J,[1,0,0]],[re,j,re,J,[-1,0,0]]];for(const[ve,De,ke,He,We]of de)for(let st=0;st+1<_.length;st++){const Qe=Ie(k(_[st]),1.1),xt=Ie(k(_[st+1]),1.1);mt(e,p,[[ve,_[st],De],[ke,_[st],He],[ke,_[st+1],He],[ve,_[st+1],De]],We,[Qe,Qe,xt,xt])}},te=Math.max(2,Math.round(r/2.9)+1),Q=[];for(let L=0;L<te;L++){const K=-u+.25+(2*u-.5)*L/(te-1);Q.push(K),q(K,A+.11,.5,.22)}const m=Math.max(2,Math.round(c/2.9)+1);for(let L=0;L<m;L++){const K=-A+.25+(2*A-.5)*L/(m-1);q(u+.11,K,.22,.5),q(-u-.11,K,.22,.5)}for(let L=0;L+1<Q.length;L++){const K=Q[L+1]-Q[L]-.5,he=Math.min(K-.5,2.1);if(he<.8)continue;const oe=(Q[L]+Q[L+1])/2;for(let re=0;;re++){const $=-.75-re*3.5,j=$-2.7;if(j<-x+.9)break;const J=he/2,de=$-J,ve=A+.015,De=He=>Ie([.2,.185,.165],.6+.4*Xo(j,$,He));mt(e,p,[[oe-J,j,ve],[oe+J,j,ve],[oe+J,de,ve],[oe-J,de,ve]],[0,0,1],[De(j),De(j),De(de),De(de)]);const ke=8;for(let He=0;He<ke;He++){const We=Math.PI*He/ke,st=Math.PI*(He+1)/ke,Qe=e.p.length/3,xt=[[oe,de,ve],[oe+Math.cos(We)*J,de+Math.sin(We)*J,ve],[oe+Math.cos(st)*J,de+Math.sin(st)*J,ve]],yt=Ar(p,0,0,1);for(const at of xt)e.p.push(...zr(p,at[0],at[1],at[2])),e.n.push(...yt),e.u.push(at[0]/e.us,at[1]/e.us),e.c.push(...De(at[1]));e.i.push(Qe,Qe+1,Qe+2)}Ea(e,p,oe-J-.05,(j+de)/2,ve+.03,.1,de-j,.06,[.8,.77,.69],23),Ea(e,p,oe+J+.05,(j+de)/2,ve+.03,.1,de-j,.06,[.8,.77,.69],23)}}}const U=[{name:"front",O:[0,0,c/2],U:[1,0,0],N:[0,0,1],W:r},{name:"back",O:[0,0,-c/2],U:[-1,0,0],N:[0,0,-1],W:r},{name:"right",O:[r/2,0,0],U:[0,0,-1],N:[1,0,0],W:c},{name:"left",O:[-r/2,0,0],U:[0,0,1],N:[-1,0,0],W:c}],E=(u,A,k,_)=>[u.O[0]+u.U[0]*A+u.N[0]*_,k,u.O[2]+u.U[2]*A+u.N[2]*_],M=(u,A,k,_,O,q,te,Q,m,L=63)=>{const K=E(A,k,_,O);Ea(u,p,K[0],K[1],K[2],Math.abs(A.U[0])*q+Math.abs(A.N[0])*Q,te,Math.abs(A.U[2])*q+Math.abs(A.N[2])*Q,m,L)};for(const u of U){const A=[],k=Math.max(1,Math.round((u.W-(u.name==="front"?1:1.4))/(u.name==="front"?3:3.3))),_=u.W/k,O=Math.floor(n()*k);for(let m=0;m<k;m++){const L=-u.W/2+_*(m+.5);for(let K=0;K<f;K++){if(u.name==="back"&&(K<f-1||n()<.4)||(u.name==="left"||u.name==="right")&&K===0&&n()<.5)continue;const he=u.name==="front",oe=he&&(K===0&&m===O||K>0&&n()<.42),re=he&&oe&&K>0,$=Math.min(oe?1.15:1,_*.42),j=K*v+(oe?.04:.28*v),J=oe?v*.78:v*.56;A.push({u0:L-$/2,u1:L+$/2,y0:j,y1:j+J,u:L,ww:$,wh:J,door:oe,bal:re,fl:K})}}const q=new Set([-u.W/2,u.W/2]);A.forEach(m=>{q.add(m.u0),q.add(m.u1)});const te=[...q].sort((m,L)=>m-L),Q=(m,L,K,he)=>{const oe=[K,...Js(l).filter(re=>re>K+.001&&re<he-.001),he];for(let re=0;re+1<oe.length;re++){const $=oe[re],j=oe[re+1],J=C($),de=C(j);mt(t,p,[E(u,m,$,0),E(u,L,$,0),E(u,L,j,0),E(u,m,j,0)],u.N,[J,J,de,de])}};for(let m=0;m+1<te.length;m++){const L=te[m],K=te[m+1];if(K-L<1e-4)continue;const he=A.filter(re=>re.u0<=L+1e-5&&re.u1>=K-1e-5).sort((re,$)=>re.y0-$.y0);let oe=0;for(const re of he)re.y0>oe+1e-4&&Q(L,K,oe,re.y0),oe=re.y1;l>oe+1e-4&&Q(L,K,oe,l)}for(let m=1;m<f;m++)M(t,u,0,m*v,.05,u.W+.14,.14,.12,Ie(d,.96));M(t,u,0,l-.12,.12,u.W+.3,.24,.26,d);for(const m of A){const L=C(m.y0+m.wh*.5),K=Ie(L,.6);mt(t,p,[E(u,m.u0,m.y0,0),E(u,m.u0,m.y1,0),E(u,m.u0,m.y1,-.3),E(u,m.u0,m.y0,-.3)],u.U,[K,K,Ie(K,.6),Ie(K,.6)]),mt(t,p,[E(u,m.u1,m.y0,0),E(u,m.u1,m.y1,0),E(u,m.u1,m.y1,-.3),E(u,m.u1,m.y0,-.3)],[-u.U[0],0,-u.U[2]],[K,K,Ie(K,.6),Ie(K,.6)]),mt(t,p,[E(u,m.u0,m.y1,0),E(u,m.u1,m.y1,0),E(u,m.u1,m.y1,-.3),E(u,m.u0,m.y1,-.3)],[0,-1,0],Ie(L,.42)),mt(t,p,[E(u,m.u0,m.y0,0),E(u,m.u1,m.y0,0),E(u,m.u1,m.y0,-.3),E(u,m.u0,m.y0,-.3)],[0,1,0],Ie(d,.8)),mt(t,p,[E(u,m.u0,m.y0,-.3),E(u,m.u1,m.y0,-.3),E(u,m.u1,m.y1,-.3),E(u,m.u0,m.y1,-.3)],u.N,z);const he=-.3+.07,oe=.05;M(t,u,m.u,m.y1-oe/2,he,m.ww,oe,.06,s),M(t,u,m.u,m.y0+oe/2,he,m.ww,oe,.06,s),M(t,u,m.u0+oe/2,(m.y0+m.y1)/2,he,oe,m.wh,.06,s),M(t,u,m.u1-oe/2,(m.y0+m.y1)/2,he,oe,m.wh,.06,s),M(t,u,m.u,(m.y0+m.y1)/2,he,.04,m.wh,.06,s),m.door||M(t,u,m.u,m.y0+m.wh*.62,he,m.ww,.035,.06,s),M(t,u,m.u,m.y0-.05,.13,m.ww+.4,.1,.3,Ie(d,.95)),M(t,u,m.u,m.y1+.09,.05,m.ww+.32,.17,.14,Ie(d,.95)),m.door||(M(t,u,m.u0-.08,(m.y0+m.y1)/2,.03,.12,m.wh+.1,.07,Ie(d,.92)),M(t,u,m.u1+.08,(m.y0+m.y1)/2,.03,.12,m.wh+.1,.07,Ie(d,.92)));const re=.82+.2*n(),$=Ie(y,re),j=(J,de,ve,De,ke)=>{for(let We=0;We<5;We++)M(t,u,J,ve+De*(We+.5)/5,ke,de-.1,.04,.025,Ie($,.72),55)};if(n()<.8){const J=m.ww/2+.03;for(const de of[-1,1]){const ve=m.u+de*(m.ww/2+.05+J/2);M(t,u,ve,(m.y0+m.y1)/2,.04,J,m.wh,.05,$),j(ve,J,m.y0,m.wh,.075)}}else{const J=m.ww/2;for(const de of[-1,1]){const ve=m.u+de*J/2;M(t,u,ve,(m.y0+m.y1)/2,.05,J-.01,m.wh,.05,$),j(ve,J,m.y0,m.wh,.085)}}if(m.bal){const J=m.ww+1,de=.9,ve=m.fl*v;M(t,u,m.u,ve-.07,de/2,J,.14,de,d);for(const ke of[-1,1])M(t,u,m.u+ke*(J/2-.2),ve-.38,.28,.14,.42,.5,Ie(d,.85));M(t,u,m.u,ve+1,de-.04,J-.04,.05,.05,b),M(t,u,m.u,ve+.12,de-.04,J-.04,.04,.05,b);const De=Math.round(J/.14);for(let ke=0;ke<=De;ke++)M(t,u,m.u-J/2+.03+(J-.06)*ke/De,ve+.57,de-.04,.025,.9,.025,b,51);for(const ke of[-1,1]){const He=m.u+ke*(J/2-.03);M(t,u,He,ve+1,de/2,.05,.05,de-.04,b),M(t,u,He,ve+.12,de/2,.05,.04,de-.04,b);for(let We=1;We<6;We++)M(t,u,He,ve+.57,(de-.04)*We/6,.025,.9,.025,b,51)}}}}}function t0(t){const e=new Yn(2.2),a=new Yn(3);return t.forEach(n=>e0(e,a,n)),{plaster:e.geometry(),stone:a.geometry()}}const wt=()=>_s();let Cr=performance.now();const Tt=()=>performance.now()-Cr>An(),Ut=async()=>{await Cn(),Cr=performance.now()},o0=new URL(["..","public",""].join("/"),import.meta.url).href,Rr=new URL([".","layout.json"].join("/"),import.meta.url).href,ra=t=>o0+t;matchMedia("(prefers-reduced-motion: reduce)").matches;const Ga=matchMedia("(max-width: 720px)").matches||/Mobi|Android/i.test(navigator.userAgent),it=360,Dt=Math.PI*2/it,Wt=3.6,Zo=1.75,qt=-46,Xn=12,a0=t=>20*Math.sin(Dt*t)+6*Math.sin(2*Dt*t+.8),$a=t=>20*Dt*Math.cos(Dt*t)+12*Dt*Math.cos(2*Dt*t+.8),kr=t=>2.2*Math.sin(Dt*t+1.2),n0=t=>2.2*Dt*Math.cos(Dt*t+1.2),kn=new o.Vector3,zo=new o.Vector3;function Aa(t,e,a,n){e.set(a0(t),kr(t),-t),a.set($a(t),n0(t),-1).normalize(),n.set(1,0,$a(t)).normalize()}const Ka=new o.Vector3;function Lt(t,e,a,n){Aa(t,Ka,kn,zo);const r=o.MathUtils.clamp(e,-Xn,Xn);return n.copy(Ka).addScaledVector(zo,r),n.x+=e-r,n.y+=a,n}function Ca(t,e=6,a=3){let n=t*9973+1;const r=()=>(n=n*16807%2147483647)/2147483647,c=[];let l=a,x=1,g=0;for(let p=0;p<e;p++){const f=Math.max(1,Math.round(l));c.push([f*Dt,f*Dt*(.5+r())*(r()<.5?-1:1),r()*6.283,x]),g+=x,l*=1.93,x*=.56}return(p,f)=>{let v=0;for(const[d,b,z,s]of c)v+=s*Math.sin(d*p+b*f+z);return v/g}}const r0=Ca(1,5,2),_r=Ca(2,6,5),Ra=Ca(3,6,9),Ja=Ca(4,5,4),ya=Ca(5,4,3);function Ma(t,e){if(e<=0)return 0;if(e<=.05)return .14;if(e<=.9)return .14+(e-.05)*.25;const a=e-.9,n=1+.28*r0(t,0);let r=a<7?a*2.1:a<40?14.7+(a-7)*1.15:52.65+(a-40)*.75;r=.35+r*n;const c=Math.min(1,a/2.5);return r+=c*(_r(t,e*.6)*5.5+Ra(t,e*1.3)*2.2+ya(t*1,e*2.1)*.8)*Math.min(1,.35+a/8),r}function Vr(t,e){if(e<.3)return 0;const a=(Ma(t,e+.8)-Ma(t,e-.8))/1.6,n=Ja(t,e*.5),r=.6*(1-o.MathUtils.smoothstep(e,1,5)),c=o.MathUtils.smoothstep,l=o.MathUtils.clamp((2.6-a)*.45+n*1.25+-.27+r-.5*c(e,10,34),0,1);return Math.max(l,.95*(1-c(e,1.6,3.6)))*c(e,.3,.55)}function Fr(t,e){const a=Vr(t,e);if(a<=0)return 0;const n=o.MathUtils.smoothstep,r=.95*(1-n(e,1.6,3.6))*n(e,.3,.55),c=n(.5+.95*Ja(t+23,e*.65)+.25*ya(t+7,e*1.7),.42,.8),l=a*(.2+.8*c)*(1-.45*n(e,30,120));return Math.max(r*(.78+.22*ya(t*3+4,e*1.3)),l)}const Pr=t=>15+5*Math.sin(3*Dt*t+.3)+3*Math.sin(7*Dt*t+2),Tr=(t,e)=>Ra(t+5,e*.7)*Math.min(1.4,Math.max(0,e-2)*.25),Ur=t=>qt-kr(t);function Bt(t,e){if(e<=1.9)return .1;const a=Ur(t),n=Pr(t),r=(e-1.9)/(n-1.9);let c=r<=1?a*Math.pow(r,1.45):a-(e-n)*1.4;const l=o.MathUtils.smoothstep(c-a,2,12);return c+=l*Math.min(1,(e-1.9)/3)*(_r(t+77,e*.5)*2.4+Ra(t+31,e)*.9),c}function Dr(t,e){const a=Bt(t,e);return o.MathUtils.clamp((a+26)/18+Ja(t+50,e*.4)*.7-.05,0,1)}function Lr(t,e){const a=Dr(t,e),n=o.MathUtils.smoothstep;return a*(.2+.8*n(.5+.95*Ja(t+61,e*.5),.5,.84))}const _n=document.createElement("canvas");_n.className="coast-gl";_n.setAttribute("aria-hidden","true");const Ue=new o.WebGLRenderer({canvas:_n,antialias:!1,powerPreference:"high-performance"});Ue.outputColorSpace=o.SRGBColorSpace;Ue.toneMapping=o.ACESFilmicToneMapping;Ue.toneMappingExposure=.95;Ue.shadowMap.enabled=!0;Ue.shadowMap.type=o.PCFSoftShadowMap;const Ya=[{res:1,grass:1,pom:1,steps:14,msaa:4,shadow:2048,far:360},{res:.92,grass:.8,pom:1,steps:8,msaa:2,shadow:1536,far:280},{res:.75,grass:.55,pom:.7,steps:5,msaa:0,shadow:1024,far:210},{res:.62,grass:.35,pom:0,steps:0,msaa:0,shadow:1024,far:160}],Bo=ys.indexOf(Ms(Ga)),Co=Ya[Bo];let Nr=innerWidth*innerHeight;const yn=()=>Math.min(devicePixelRatio,Ga?2.2:1.6,Math.sqrt((Ga?18e5:42e5)/Math.max(1,Nr)));Ue.setPixelRatio(yn()*Co.res);const $e=new o.Scene,s0=new o.Color(12899296);$e.fog=new o.FogExp2(s0,35e-5);const Re=new o.PerspectiveCamera(45,1,.05,3e4),Ot=new o.Vector3(.62,.6,-.5).normalize();{const t=`vec3(${Ot.x.toFixed(4)}, ${Ot.y.toFixed(4)}, ${Ot.z.toFixed(4)})`;o.ShaderChunk.fog_pars_vertex=`#ifdef USE_FOG
 varying float vFogDepth;
 varying vec3 vFogPos;
#endif`,o.ShaderChunk.fog_vertex=`#ifdef USE_FOG
 vFogDepth = - mvPosition.z;
 vFogPos = mvPosition.xyz;
#endif`,o.ShaderChunk.fog_pars_fragment=`#ifdef USE_FOG
    uniform vec3 fogColor;
    varying float vFogDepth;
    varying vec3 vFogPos;
    #ifdef FOG_EXP2
      uniform float fogDensity;
    #else
      uniform float fogNear;
      uniform float fogFar;
    #endif
  #endif`,o.ShaderChunk.fog_fragment=`#ifdef USE_FOG
    #ifdef FOG_EXP2
      float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
    #else
      float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
    #endif
    vec3 fogV = normalize(vFogPos);
    float fogY = cameraPosition.y + dot(fogV, vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1])) * vFogDepth;
    fogFactor = clamp(fogFactor * mix(1.35, 0.8, smoothstep(-10.0, 160.0, fogY)), 0.0, 1.0);
    float fogSun = pow(max(dot(fogV, normalize((viewMatrix * vec4(${t}, 0.0)).xyz)), 0.0), 6.0);
    vec3 fogCol = fogColor + vec3(1.0, 0.72, 0.42) * fogSun * 0.28;
    gl_FragColor.rgb = mix( gl_FragColor.rgb, fogCol, fogFactor );
  #endif`}const Mo={zenith:new o.Color(.035,.15,.48),horizon:new o.Color(.46,.62,.8),haze:new o.Color(.78,.8,.82),sun:new o.Color(1,.93,.8)},Er=new o.ShaderMaterial({side:o.BackSide,depthWrite:!1,fog:!1,uniforms:{uZ:{value:Mo.zenith},uH:{value:Mo.horizon},uHaze:{value:Mo.haze},uSunC:{value:Mo.sun},uSun:{value:Ot}},vertexShader:"varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
    uniform vec3 uZ, uH, uHaze, uSunC, uSun; varying vec3 vDir;
    void main() {
      vec3 d = normalize(vDir);
      float h = d.y;
      vec3 c = mix(uH, uZ, pow(clamp(h, 0.0, 1.0), 0.5));
      c = mix(c, uHaze, exp(-abs(h) * 14.0) * 0.75);
      if (h < 0.0) c = mix(uHaze, uH * 0.8, clamp(-h * 4.0, 0.0, 1.0));
      float sd = max(dot(d, uSun), 0.0);
      c += uSunC * (pow(sd, 2200.0) * 60.0 + pow(sd, 90.0) * 0.6 + pow(sd, 8.0) * 0.18);
      gl_FragColor = vec4(c, 0.0);   // alpha 0: open sky, the near-pass sea may cover it
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`}),en=new o.Mesh(new o.SphereGeometry(2e4,32,16),Er);en.frustumCulled=!1;en.layers.set(1);$e.add(en);const oo=new us({maxFar:Co.far,cascades:Bo>=2?2:3,mode:"practical",parent:$e,shadowMapSize:Co.shadow,lightDirection:Ot.clone().negate(),lightIntensity:3.4,lightColor:new o.Color(16773596),lightMargin:60,camera:Re});oo.fade=!0;oo.lights.forEach(t=>{t.shadow.bias=-25e-5,t.shadow.normalBias=.035});function ka(t){if(!t||t.userData.csm||!t.isMeshStandardMaterial)return;t.userData.csm=!0;const e=t.onBeforeCompile;oo.setupMaterial(t);const a=t.onBeforeCompile;if(t.onBeforeCompile=(n,r)=>{a(n,r),e&&e(n,r)},e){const n=t.customProgramCacheKey;t.customProgramCacheKey=()=>e.toString()+(n?n.call(t):"")}}const Hr=new o.HemisphereLight(12375794,9076072,1.25);$e.add(Hr);[Hr,...oo.lights].forEach(t=>{t.layers.enable(1),t.target&&t.target.layers.enable(1)});let Zn="";function mc(t,e){Nr=t*e;const a=`${t}x${e}@${(yn()*Ya[Bo].res).toFixed(4)}`;if(a===Zn)return;Zn=a,Ue.setPixelRatio(yn()*Ya[Bo].res),Ue.setSize(t,e,!1),Nt.setPixelRatio(Ue.getPixelRatio()),Nt.setSize(t,e);const n=Ue.getPixelRatio();sa.uniforms.uRes.value.set(t*n,e*n),Re.aspect=t/e,Re.updateProjectionMatrix(),oo.updateFrustums()}const ot=new o.WebGLRenderTarget(1,1,{type:o.HalfFloatType,samples:Co.msaa});ot.depthTexture=new o.DepthTexture(1,1);ot.depthTexture.type=o.FloatType;const Vn=1,Nt=new hs(Ue,new o.WebGLRenderTarget(1,1,{type:o.HalfFloatType,depthBuffer:!1})),Qn=new o.ShaderMaterial({uniforms:{tDiffuse:{value:null},tDepth:{value:null},uInvVP:{value:new o.Matrix4},uPrevVP:{value:new o.Matrix4},uCar:{value:new o.Vector3},uAmt:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
    uniform sampler2D tDiffuse, tDepth; uniform mat4 uInvVP, uPrevVP; uniform vec3 uCar; uniform float uAmt;
    varying vec2 vUv;
    void main() {
      vec4 base = texture2D(tDiffuse, vUv);
      // a NaN or Inf from any material (a normalize of nothing, a pow of a negative) would be smeared by the
      // bloom into a black square with flashing edges: replace it here with its neighbours, and cap fireflies
      if (any(isnan(base.rgb)) || any(isinf(base.rgb))) {
        vec2 px = 2.0 / vec2(textureSize(tDiffuse, 0));
        vec3 a = vec3(0.0); float k = 0.0;
        for (int i = 0; i < 4; i++) {
          vec2 o = vec2(i == 0 ? -1.0 : (i == 1 ? 1.0 : 0.0), i == 2 ? -1.0 : (i == 3 ? 1.0 : 0.0)) * px;
          vec3 s = texture2D(tDiffuse, vUv + o).rgb;
          if (!(any(isnan(s)) || any(isinf(s)))) { a += s; k += 1.0; }
        }
        base.rgb = k > 0.0 ? a / k : vec3(0.0);
      }
      base.rgb = min(base.rgb, vec3(64.0));
      float z = texture2D(tDepth, vUv).x;
      // nothing drawn here (sky, or depth cleared for the far pass): the unprojection divides by about zero and
      // returns NaN/Inf, which the blur then smeared into black squares and bloom flashes
      if (z > 0.99995) { gl_FragColor = base; return; }
      vec4 w = uInvVP * vec4(vUv * 2.0 - 1.0, z * 2.0 - 1.0, 1.0);
      if (abs(w.w) < 1e-6) { gl_FragColor = base; return; }
      w /= w.w;
      vec4 pc = uPrevVP * vec4(w.xyz, 1.0);
      vec2 prev = pc.xy / pc.w * 0.5 + 0.5;
      vec2 vel = (vUv - prev) * uAmt;
      if (any(isnan(vel)) || any(isinf(vel))) { gl_FragColor = base; return; }
      // the car (and the air just around it) moves with the camera: keep it crisp
      float car = 1.0 - smoothstep(2.6, 4.2, length((w.xyz - uCar) * vec3(1.0, 1.6, 1.0)));
      vel *= 1.0 - car;
      float len = length(vel);
      if (len > 0.035) vel *= 0.035 / len;
      if (len < 0.0006) { gl_FragColor = base; return; }
      vec3 acc = base.rgb; float n = 1.0;
      for (int i = 1; i < 8; i++) {
        float k = float(i) / 7.0 - 0.5;
        vec3 s = textureLod(tDiffuse, vUv + vel * k, 0.0).rgb;
        if (any(isnan(s)) || any(isinf(s))) s = base.rgb;
        acc += min(s, vec3(64.0)); n += 1.0;
      }
      vec3 outc = acc / n;
      if (any(isnan(outc)) || any(isinf(outc))) outc = base.rgb;
      gl_FragColor = vec4(min(outc, vec3(64.0)), base.a);
    }`});class c0 extends ds{constructor(){super(),this.quad=new ps(Qn),this.uniforms=Qn.uniforms}setSize(e,a){ot.setSize(e,a)}render(e,a){e.setRenderTarget(ot);const n=e.getClearAlpha();e.setClearAlpha(0),e.clear(),e.setClearAlpha(n);const r=e.autoClear;e.autoClear=!1;const c=Re.near;Re.near=10,Re.layers.set(Vn),Re.updateProjectionMatrix();const l=e.shadowMap.autoUpdate;e.shadowMap.autoUpdate=!1,Yt.colorWrite=!1,e.render($e,Re),Yt.colorWrite=!0,e.shadowMap.autoUpdate=l,e.clearDepth(),Re.near=c,Re.layers.set(0),Re.updateProjectionMatrix(),e.render($e,Re),e.autoClear=r,this.uniforms.tDiffuse.value=ot.texture,this.uniforms.tDepth.value=ot.depthTexture,e.setRenderTarget(this.renderToScreen?null:a),this.quad.render(e)}}const ta=new c0;Nt.addPass(ta);const ba=Co.msaa>0&&!location.search.includes("nofold"),na=new(ba?ks:vs)(new o.Vector2(256,256),.22,.45,.92);Nt.addPass(na);ba||Nt.addPass(new gs);const sa=new ms({uniforms:{tDiffuse:{value:null},uTime:{value:0},uRes:{value:new o.Vector2(1,1)},uFxaa:{value:Co.msaa===0?1:0},tBloom:{value:null},toneMappingExposure:{value:Ue.toneMappingExposure}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
    uniform sampler2D tDiffuse; uniform float uTime; varying vec2 vUv;
    ${bs}
    ${ba?`uniform sampler2D tBloom;
    #include <tonemapping_pars_fragment>
    // the finished picture at uv: scene + bloom (the bloom's own blend was additive by its alpha), tone mapped, encoded
    vec3 src(vec2 uv) {
      vec4 bl = texture2D(tBloom, uv);
      vec3 c = texture2D(tDiffuse, uv).rgb + bl.rgb * bl.a;
      return clamp(sRGBTransferOETF(vec4(ACESFilmicToneMapping(c), 1.0)).rgb, 0.0, 1.0);
    }`:""}
    float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
    void main() {
      vec2 dc = vUv - 0.5;
      float ca = 0.0016 * dot(dc, dc) * 4.0;
      vec3 c = ${ba?"vec3(src(vUv + dc * ca).r, src(vUv).g, src(vUv - dc * ca).b)":"vec3(texture2D(tDiffuse, vUv + dc * ca).r, fxaa(tDiffuse, vUv).g, texture2D(tDiffuse, vUv - dc * ca).b)"};
      c *= vec3(1.02, 1.0, 0.97);
      c = mix(c, c * c * (3.0 - 2.0 * c), 0.12);
      float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
      c = mix(vec3(l), c, 1.06);
      vec2 q = dc; q.x *= 1.3;
      c *= 1.0 - 0.24 * smoothstep(0.3, 0.9, length(q));
      c += (hash(vUv * 1000.0 + uTime) - 0.5) * 0.018;
      gl_FragColor = vec4(clamp(c, 0.0, 1.0), 1.0);
    }`});ba&&(sa.material.toneMapped=!1,sa.uniforms.tBloom.value=na.texture);Nt.addPass(sa);const Ha=new o.Matrix4,Jn=new o.Matrix4;location.search.includes("debug")&&(window.__coast={preload:(...t)=>Dn(...t),prepare:(...t)=>oc(...t),setDist(t){Ho=t},setDbgCam(t){wa=t},get placements(){return to},point:Lt,seaH:Bt,shoreE:Pr,ROAD:Wt,SEA:qt,L:it,frame:Aa,setManual:ac,mountainVeg:Fr,mountainH:Ma,seaVeg:Lr,THREE:o,renderer:Ue,scene:$e,camera:Re,composer:Nt,csm:oo,blurPass:ta,bloom:na,grade:sa,sceneRT:ot,get detail(){return fo},get TERRAIN_U(){return qr},get tick(){return rs},get car(){return Te},get level(){return Bo}});let bo=!1;const ht=new o.LoadingManager,er={progress:null};ht.onProgress=(t,e,a)=>er.progress&&er.progress(e/a);let Wa=0;{const t=ht.itemStart.bind(ht),e=ht.itemEnd.bind(ht);ht.itemStart=a=>{Wa++,t(a)},ht.itemEnd=a=>{Wa=Math.max(0,Wa-1),e(a)}}async function i0(){const t=performance.now();for(;Wa>0&&performance.now()-t<3e4;)await new Promise(e=>setTimeout(e,60))}const l0=new fs(ht).setDecoderPath(ra("draco/")),tr=new ls(ht).setDRACOLoader(l0),f0=new o.TextureLoader(ht),u0=new o.ImageLoader,_a=Ue.capabilities.getMaxAnisotropy(),Br={imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"},Ir=typeof createImageBitmap=="function"&&typeof fetch=="function";function ct(t,e=!0,a=1){const n=ra(`tex/amalfi/${t}.webp`);let r;return Ir?(r=new o.Texture,ht.itemStart(n),fetch(n).then(c=>{if(!c.ok)throw new Error(n);return c.blob()}).then(c=>createImageBitmap(c,Br)).then(c=>{r.image=c,r.flipY=!1,r.needsUpdate=!0}).catch(()=>new Promise(c=>new o.ImageLoader().load(n,l=>{r.image=l,r.flipY=!0,r.needsUpdate=!0,c()},void 0,()=>{ht.itemError(n),c()}))).then(()=>ht.itemEnd(n))):r=f0.load(n),r.wrapS=r.wrapT=o.RepeatWrapping,r.colorSpace=e?o.SRGBColorSpace:o.NoColorSpace,r.anisotropy=_a,r.repeat.set(a,a),r}const h0=`self.onmessage = async (e) => {
  const { id, hr, ao, opts } = e.data;
  try {
    const bmp = (u) => fetch(u).then((r) => { if (!r.ok) throw new Error(u); return r.blob(); }).then((b) => createImageBitmap(b, { premultiplyAlpha: "none", colorSpaceConversion: "none" }));
    const [a, b] = await Promise.all([bmp(hr), bmp(ao)]);
    const w = a.width, h = a.height;
    const g = new OffscreenCanvas(w, h).getContext("2d", { willReadFrequently: true });
    g.drawImage(b, 0, 0, w, h);
    const ad = g.getImageData(0, 0, w, h).data;
    g.drawImage(a, 0, 0);
    const d = g.getImageData(0, 0, w, h);
    for (let i = 0; i < ad.length; i += 4) d.data[i + 2] = ad[i];
    const out = await createImageBitmap(d, opts);
    self.postMessage({ id, bmp: out }, [out]);
  } catch (err) { self.postMessage({ id, err: String(err) }); }
};`;let Uo=null,d0=0;const Qo=new Map;function p0(t,e){return new Promise((a,n)=>{if(typeof Worker!="function"||typeof OffscreenCanvas!="function"||!Ir){n(new Error("no worker canvas"));return}Uo||(Uo=new Worker(URL.createObjectURL(new Blob([h0],{type:"text/javascript"}))),Uo.onmessage=c=>{const l=Qo.get(c.data.id);Qo.delete(c.data.id),l&&(c.data.bmp?l.res(c.data.bmp):l.rej(new Error(c.data.err))),Qo.size||(Uo.terminate(),Uo=null)},Uo.onerror=()=>{for(const c of Qo.values())c.rej(new Error("worker"));Qo.clear()});const r=++d0;Qo.set(r,{res:a,rej:n}),Uo.postMessage({id:r,hr:t,ao:e,opts:Br})})}function or(t){const e=new o.Texture;e.wrapS=e.wrapT=o.RepeatWrapping,e.colorSpace=o.NoColorSpace,e.anisotropy=_a;const a=`tex/amalfi/${t}_hr+ao`;ht.itemStart(a);const n=ra(`tex/amalfi/${t}_hr.webp`),r=ra(`tex/amalfi/${t}_ao.webp`),c=()=>{const l=x=>new Promise((g,p)=>u0.load(x,g,void 0,p));return Promise.all([l(n),l(r)]).then(([x,g])=>{const p=x.width,f=x.height,v=document.createElement("canvas");v.width=p,v.height=f;const d=v.getContext("2d",{willReadFrequently:!0});d.drawImage(g,0,0,p,f);const b=d.getImageData(0,0,p,f).data;d.drawImage(x,0,0);const z=d.getImageData(0,0,p,f);for(let s=0;s<b.length;s+=4)z.data[s+2]=b[s];d.putImageData(z,0,0),e.image=v,e.flipY=!0,e.needsUpdate=!0})};return p0(n,r).then(l=>{e.image=l,e.flipY=!1,e.needsUpdate=!0},c).catch(()=>ht.itemError(a)).then(()=>ht.itemEnd(a)),e}const Ee={rockA:ct("rock_a"),rockN:ct("rock_n",!1),rockHR:or("rock"),grassA:ct("grass_a"),grassN:ct("grass_n",!1),grassHR:or("grass"),asphA:ct("asph_a",!0,.25),asphN:ct("asph_n",!1,.25),asphHR:ct("asph_hr",!1,.25),plastA:ct("plast_a"),plastN:ct("plast_n",!1),plastHR:ct("plast_hr",!1),wallA:ct("wall_a"),wallN:ct("wall_n",!1),wallHR:ct("wall_hr",!1),capA:ct("cap_a"),capN:ct("cap_n",!1),capHR:ct("cap_hr",!1),water:ct("water_normal",!1)};async function Wr(t,e,a,n,r){const c=Math.round(it/a)+1,l=t.length,x=new Float32Array(c*l*3),g=new Float32Array(c*l*3),p=new Float32Array(c*l*2),f=new Float32Array(c*l),v=new Float32Array(c*l*3),d={p:new o.Vector3,veg:0,tint:[1,1,1]},b=new o.Vector3,z=new o.Vector3,s=new o.Vector3,h=new o.Vector3,y=new o.Vector3,C=new o.Vector3,U=new o.Vector3,E=(A,k,_)=>(e(A,t[k],d),_.copy(d.p),_);for(let A=0;A<c;A++){Tt()&&await Ut();const k=A*a;let _=0;const O=new o.Vector3;for(let q=0;q<l;q++){const te=A*l+q;e(k,t[q],d),x.set([d.p.x,d.p.y,d.p.z],te*3),q>0&&(_+=d.p.distanceTo(O)),O.copy(d.p),p[te*2]=k/r,p[te*2+1]=_/r,f[te]=d.veg,v.set(d.tint,te*3),E(k+.5,q,b),E(k-.5,q,z),y.subVectors(b,z),E(k,Math.min(l-1,q+1),s),E(k,Math.max(0,q-1),h),C.subVectors(s,h),C.lengthSq()<1e-8&&C.set(0,1,0),U.crossVectors(C,y),U.normalize(),g.set([U.x,U.y,U.z],te*3)}}const M=[];for(let A=0;A<c-1;A++)for(let k=0;k<l-1;k++){const _=A*l+k,O=A*l+k+1,q=(A+1)*l+k,te=(A+1)*l+k+1;M.push(_,O,q,O,te,q)}const u=new o.BufferGeometry;return u.setAttribute("position",new o.BufferAttribute(x,3)),u.setAttribute("normal",new o.BufferAttribute(g,3)),u.setAttribute("uv",new o.BufferAttribute(p,2)),u.setAttribute("aVeg",new o.BufferAttribute(f,1)),u.setAttribute("color",new o.BufferAttribute(v,3)),u.setIndex(M),u.computeBoundingSphere(),u}function Or(t,e,a){const n=ya(t,e*.3),r=o.MathUtils.clamp(n*1.4+.2,0,1);return a[0]=1+r*.04,a[1]=.97-r*.06,a[2]=.93-r*.14,a}function m0(t,e,a){const n=Math.max(0,e-.9),r=n>0?Ra(t+11,e*.7)*Math.min(2.4,n*.35):0;Lt(t,-(Wt+e)-r,Ma(t,e),a.p),a.veg=Fr(t,e),a.soil=Vr(t,e),Or(t,e,a.tint),e<=.3&&(a.tint[0]=a.tint[1]=a.tint[2]=.72)}function v0(t,e,a){const n=Tr(t,e);if(Lt(t,Wt+e+n,Bt(t,e),a.p),a.veg=Lr(t,e),a.soil=Dr(t,e),Or(t+40,e,a.tint),e>=1.5){const r=1-.6*Math.exp(-(e-1.55)/.3);a.tint[0]*=r,a.tint[1]*=r,a.tint[2]*=r}}const ar=[[0,0],[0,.15],[1.2,.15],[1.2,.9],[1.165,.9],[1.165,1],[1.595,1],[1.595,.9],[1.56,.9],[1.56,-2.5]],g0={kerb:[0,1],wall:[2,8],cap:[3,4,5,6,7]};async function Fn(t,e){const a=[];for(const n of g0[t])a.push(await(()=>{const r=ar[n],c=ar[n+1];return Wr(n===1?[0,.012,.025,.04,.055,.075,.12,.17,.22,.27,.32,.37,.42,.47,.52,.57,.62,.7,.8,.9,.96,1]:n===5?[0,.012,.024,.036,.0465,.2,.4,.6,.8,.9535,.964,.976,.988,1]:[0,.06,.14,.26,.42,.62,.8,.9,.96,1],(x,g,p)=>{const f=r[0]+(c[0]-r[0])*g;let v=r[1]+(c[1]-r[1])*g;const d=.06,b=.02;if(n===0)v=(.15-d)*g;else if(n===1&&f<d)v=.15-d+Math.sqrt(Math.max(0,d*d-(d-f)*(d-f)));else if(n===4)v=.9+(1-b-.9)*g;else if(n===6)v=1-b+(.9-(1-b))*g;else if(n===5){const h=Math.min(f-1.165,1.595-f);h<b&&(v=1-b+Math.sqrt(Math.max(0,b*b-(b-h)*(b-h))))}if(Lt(x,Wt+f,v,p.p),p.veg=0,t==="kerb"){Aa(x,Ka,kn,zo);const y=1.165-(Math.max(0,Ot.x*zo.x+Ot.z*zo.z)/Ot.y*.85+.02);p.veg=n===1?1-o.MathUtils.smoothstep(f,y-.02,y+.03):1}const z=h=>Math.exp(-h);let s=1;if(n===0?s=.5+.5*g:n===1?s=(1-.62*z((1.2-f)/.2))*(1-.3*z(f/.07)):n===2?s=(1-.6*z((v-.15)/.13))*(1-.45*z((.9-v)/.05)):n===3?s=.42:n===4?s=.7+.3*g:n===6?s=1-.25*z((1-g)/.2):n===7?s=.55+.45*g:n===8&&(s=(1-.55*z((.9-v)/.1))*(1-.6*z(Math.max(0,v-.1)/.22))),t==="kerb")p.tint=[.8*s,.79*s,.76*s];else if(t==="cap")p.tint=[s,s,s];else{const h=.92+.1*Ra(x*3,1)+.06*ya(x*7,2),y=n===2?o.MathUtils.smoothstep(v,.15,.45):o.MathUtils.smoothstep(v,-2.5,-.5),C=.8+.2*y;p.tint=[h*C*s,h*C*s*(n===8?1:.99),h*C*s*(n===8?.94+.06*y:.97)]}},1.5,!1,e)})());return w0(a)}function w0(t){const e=new o.BufferGeometry;Object.keys(t[0].attributes).forEach(c=>{const l=t[0].attributes[c].itemSize,x=t.reduce((f,v)=>f+v.attributes[c].count,0),g=new Float32Array(x*l);let p=0;t.forEach(f=>{g.set(f.attributes[c].array,p),p+=f.attributes[c].array.length}),e.setAttribute(c,new o.BufferAttribute(g,l))});const n=[];let r=0;return t.forEach(c=>{c.index.array.forEach(l=>n.push(l+r)),r+=c.attributes.position.count}),e.setIndex(n),e.computeBoundingSphere(),e}function x0(){const t=[-Wt,-3,-1.75,-.5,0,.5,1.75,3,Wt];return Wr(t,(e,a,n)=>{Lt(e,a,.035*(1-(a/Wt)**2),n.p),n.veg=0,n.tint=[1,1,1]},1.5,!1,1)}const Sa={value:0},y0=`
  uniform sampler2D tRockA, tRockN, tRockHR, tGrassA, tGrassN, tGrassHR;
  uniform float uRockRep, uGrassRep, uPerU, uPom, uPomSteps;
  uniform vec3 uSunW;
  // value noise on the uv, periodic in u (one road period = uPerU) so the loop never pops
  float th(vec2 c, float per) { c.x = mod(c.x, per); return fract(sin(dot(c, vec2(127.1, 311.7))) * 43758.5453); }
  float pn(vec2 p, float per) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(th(i, per), th(i + vec2(1.0, 0.0), per), f.x), mix(th(i + vec2(0.0, 1.0), per), th(i + vec2(1.0, 1.0), per), f.x), f.y);
  }
  // texture bombing (after Inigo Quilez): each region reads the tile at one of two random offsets,
  // blended along a noise, so the 3 m tile never lines up into a visible grid
  vec3 bomb(vec2 p, float per) {
    float l = pn(p, per) * 7.0;
    float ia = floor(l);
    return vec3(ia, ia + 1.0, fract(l));
  }
  vec2 boff(float i) { return sin(vec2(3.0, 7.0) * i) * vec2(1.0, 0.61); }
  float gTv = 0.0;   // turf potential at this fragment (patch noise vs baked cover, see coast-patch.js)
  // v2: the baked veg is only the cover; the patch field decides where turf stands, the two height maps rag the edge
  float grassW(float veg, float hg, float hr) {
    return smoothstep(0.46, 0.64, (0.708 + gTv * 5.0) * 1.2 + (hg - hr) * 0.5 - 0.3);
  }
  ${Is}
`,qr={tRockA:{value:Ee.rockA},tRockN:{value:Ee.rockN},tRockHR:{value:Ee.rockHR},tGrassA:{value:Ee.grassA},tGrassN:{value:Ee.grassN},tGrassHR:{value:Ee.grassHR},tPatch:{value:Ao},uRockRep:{value:2},uGrassRep:{value:4},uPerU:{value:it/6},uPom:{value:Co.pom},uPomSteps:{value:Co.steps},uSunW:{value:Ot}},jr={value:new o.Vector2(31,62)};function Gr(t=!1){const e=new o.MeshStandardMaterial({map:Ee.rockA,normalMap:Ee.rockN,normalScale:new o.Vector2(1.25,1.25),roughness:1,metalness:0,vertexColors:!0,envMapIntensity:.3}),a={value:0},n={value:0};return e.userData.tf=a,e.userData.td=n,e.defines={},t&&(e.defines.TFADE=""),location.search.includes("skydbg")&&(e.defines.SKYDBG=""),e.onBeforeCompile=r=>{Object.assign(r.uniforms,qr),r.uniforms.uTime=Sa,r.uniforms.uSea={value:qt},r.uniforms.uTf=a,r.uniforms.uTd=n,r.uniforms.uGF=jr,r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
attribute float aVeg;
attribute float aSun;
attribute float aSky;
varying float vVeg;
varying float vSun;
varying float vSky;
varying vec3 vWp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vVeg = aVeg;
vSun = aSun;
vSky = aSky;
vWp = (modelMatrix * vec4(transformed, 1.0)).xyz;`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
uniform float uTime, uSea, uTf, uTd;
uniform vec2 uGF;
varying float vVeg;
varying float vSun;
varying float vSky;
varying vec3 vWp;`).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
        #ifdef TFADE
        {
          float tnz = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
          // uTd 0: the level on its way out (loses pixels as uTf rises); 1: the level coming in (gains them)
          if (uTd < 0.5 ? tnz < uTf : tnz >= uTf) discard;
        }
        #endif`).replace("#include <clipping_planes_pars_fragment>",`#include <clipping_planes_pars_fragment>
        ${y0}
        vec2 gdx, gdy;   // derivatives taken outside the march loop
        vec2 pRo, pGo;   // the dominant bombing offset of each layer, for the march
        // 0: bare rock, 2: full turf, 1: the ragged band between. grassW() saturates once the turf potential is
        // 0.0984 either side of zero, whatever the two height maps say (they move its argument by 0.5 at most), so
        // outside the band the other layer has a weight of exactly 0: it is not read at all
        int gMode = 1;
        float hAt(vec2 b) {
          if (gMode == 0) return textureGrad(tRockHR, b * uRockRep + pRo, gdx * uRockRep, gdy * uRockRep).r;
          if (gMode == 2) return textureGrad(tGrassHR, b * uGrassRep + pGo, gdx * uGrassRep, gdy * uGrassRep).r * 0.45 + 0.3;
          float hr = textureGrad(tRockHR, b * uRockRep + pRo, gdx * uRockRep, gdy * uRockRep).r;
          float hg = textureGrad(tGrassHR, b * uGrassRep + pGo, gdx * uGrassRep, gdy * uGrassRep).r;
          float w = grassW(vVeg, hg, hr);
          return mix(hr, hg * 0.45 + 0.3, w);
        }
        // parallax occlusion: march the view ray into the height field, the surface reads as carved
        vec2 pom(vec2 uv, vec3 V, float depth) {
          if (depth <= 0.0) return uv;
          // fewer steps when looking straight down (little parallax to resolve), all of them at grazing angles
          int N = int(mix(max(3.0, uPomSteps * 0.5), uPomSteps, 1.0 - clamp(V.z, 0.0, 1.0)));
          // the whole march covers this many pixels on screen. Two steps a pixel resolve all there is to see (the
          // height map is read at the mip of one pixel), so with distance, as the travel shrinks, the march shortens;
          // under a twentieth of a pixel there is nothing to march for
          vec2 trav = V.xy / max(V.z, 0.25) * depth;
          float travPx = length(trav) / max(min(length(gdx), length(gdy)), 1e-9);
          if (travPx < 0.05) return uv;
          N = min(N, max(2, int(ceil(travPx * 2.0))));
          float dl = 1.0 / float(N);
          vec2 duv = trav * dl;
          float d = 0.0; vec2 cuv = uv; float h = 1.0 - hAt(cuv);
          for (int i = 0; i < 16; i++) { if (i >= N || d >= h) break; cuv -= duv; h = 1.0 - hAt(cuv); d += dl; }
          // refine the hit by bisection between the last sample above the surface and the first below it: a plain
          // linear step leaves a staircase of ribs where the relief is steep
          vec2 hiUv = cuv + duv, loUv = cuv;
          float hiD = d - dl, loD = d;
          int RK = uPomSteps > 10.0 ? 4 : 2;
          for (int k = 0; k < 4; k++) {
            if (k >= RK) break;
            vec2 mu = (hiUv + loUv) * 0.5; float md = (hiD + loD) * 0.5;
            if (md >= 1.0 - hAt(mu)) { loUv = mu; loD = md; } else { hiUv = mu; hiD = md; }
          }
          return (hiUv + loUv) * 0.5;
        }`).replace("#include <map_fragment>",`
        float camD = length(vViewPosition);
        gTv = turfField(vMapUv, vVeg);
        gMode = gTv < -0.0995 ? 0 : (gTv > 0.0995 ? 2 : 1);
        mat3 ptbn = getTangentFrame(-vViewPosition, normalize(vNormal), vMapUv);
        vec3 Vt = normalize(vec3(dot(ptbn[0], normalize(vViewPosition)), dot(ptbn[1], normalize(vViewPosition)), dot(ptbn[2], normalize(vViewPosition))));
        gdx = dFdx(vMapUv); gdy = dFdy(vMapUv);
        vec3 rk = bomb(vMapUv * 1.6, uPerU * 1.6);
        vec3 gk = bomb(vMapUv * 2.3 + 17.0, uPerU * 2.3);
        vec2 rOa = boff(rk.x), rOb = boff(rk.y), gOa = boff(gk.x + 31.0), gOb = boff(gk.y + 31.0);
        pRo = rk.z < 0.5 ? rOa : rOb;
        pGo = gk.z < 0.5 ? gOa : gOb;
        vec2 b = uPomSteps < 1.0 ? vMapUv : pom(vMapUv, Vt, 0.022 * uPom * (1.0 - smoothstep(14.0, 40.0, camD)));
        vec2 ru = b * uRockRep, gu = b * uGrassRep;
        vec2 rdx = gdx * uRockRep, rdy = gdy * uRockRep, gdx2 = gdx * uGrassRep, gdy2 = gdy * uGrassRep;
        // v2: the second bombing tap (it hides tile repeats) is dropped where the textures are mip-averaged anyway:
        // grass past 140 m, rock past 300 m (a smooth hand-over first), 3 of the 6 fetches per layer saved on far terrain
        float rFar = smoothstep(240.0, 300.0, camD), gFar = smoothstep(100.0, 140.0, camD);
        // (each layer is only read where it has any weight, see gMode)
        vec4 rA = vec4(0.0), gA = vec4(0.0); vec2 rHR = vec2(0.0), gHR = vec2(0.0);
        float rw = 0.0, gw = 0.0, rCav = 0.0;
        if (gMode < 2) {
          vec4 rA1 = textureGrad(tRockA, ru + rOa, rdx, rdy), rA2 = rA1;
          if (rFar < 1.0) rA2 = textureGrad(tRockA, ru + rOb, rdx, rdy);
          rw = smoothstep(0.2, 0.8, rk.z - 0.1 * dot(rA1.rgb - rA2.rgb, vec3(1.0))) * (1.0 - rFar);
          rA = mix(rA1, rA2, rw);
          rHR = textureGrad(tRockHR, ru + rOa, rdx, rdy).rg;
          if (rFar < 1.0) rHR = mix(rHR, textureGrad(tRockHR, ru + rOb, rdx, rdy).rg, rw);
          // pockets at any distance: the height here against the height of its surroundings (the same map three mip
          // levels down). A hollow sits below its surroundings: it sees less sky and, in this sun, catches less light
          float rHb = textureGrad(tRockHR, ru + rOa, rdx * 8.0, rdy * 8.0).r;
          rCav = smoothstep(0.02, 0.22, rHb - rHR.r) * (1.0 - 0.55 * smoothstep(50.0, 220.0, camD));
        }
        if (gMode > 0) {
          vec4 gA1 = textureGrad(tGrassA, gu + gOa, gdx2, gdy2), gA2 = gA1;
          if (gFar < 1.0) gA2 = textureGrad(tGrassA, gu + gOb, gdx2, gdy2);
          gw = smoothstep(0.2, 0.8, gk.z - 0.1 * dot(gA1.rgb - gA2.rgb, vec3(1.0))) * (1.0 - gFar);
          gA = mix(gA1, gA2, gw);
          gHR = textureGrad(tGrassHR, gu + gOa, gdx2, gdy2).rg;
          if (gFar < 1.0) gHR = mix(gHR, textureGrad(tGrassHR, gu + gOb, gdx2, gdy2).rg, gw);
        }
        float wg = gMode == 0 ? 0.0 : (gMode == 2 ? 1.0 : grassW(vVeg, gHR.r, rHR.r));
        // Relief that is not in the mesh, read from the same height field: cavity occlusion (how far the
        // surroundings stand above this point, at 5 cm and 18 cm) and the sun's shadow cast by the relief itself
        // (four taps along the light ray). Near the camera only; the baked vertex AO carries the distance
        float pomAO = 1.0, pomShadow = 1.0;
        if (uPomSteps > 0.5 && camD < 44.0) {
          float fade = 1.0 - smoothstep(16.0, 44.0, camD);
          // the cavity term is (mean height around - height here), at two radii with weights 3.2 and 1.7. On one
          // layer that weighted mean depends on the height map alone, so it is baked into the map's blue channel
          // (tools/relief_ao.py) and arrives with the read of the height itself: one fetch for nine. The band where
          // rock and turf mix keeps the nine reads
          float hC, aoD;
          if (gMode == 0) {
            vec4 t = textureGrad(tRockHR, b * uRockRep + pRo, gdx * uRockRep, gdy * uRockRep);
            hC = t.r; aoD = 4.9 * (t.b - hC);
          } else if (gMode == 2) {
            vec4 t = textureGrad(tGrassHR, b * uGrassRep + pGo, gdx * uGrassRep, gdy * uGrassRep);
            hC = t.r * 0.45 + 0.3; aoD = 4.9 * 0.45 * (t.b - t.r);
          } else {
            hC = hAt(b);
            float a1 = (hAt(b + vec2(0.006, 0.0)) + hAt(b - vec2(0.006, 0.0)) + hAt(b + vec2(0.0, 0.006)) + hAt(b - vec2(0.0, 0.006))) * 0.25;
            float a2 = (hAt(b + vec2(0.02, 0.0)) + hAt(b - vec2(0.02, 0.0)) + hAt(b + vec2(0.0, 0.02)) + hAt(b - vec2(0.0, 0.02))) * 0.25;
            aoD = (a1 - hC) * 3.2 + (a2 - hC) * 1.7;
          }
          pomAO = 1.0 - clamp(aoD, 0.0, 1.0) * 0.85 * fade;
          vec3 Lv = normalize((viewMatrix * vec4(uSunW, 0.0)).xyz);
          vec3 Lt = vec3(dot(ptbn[0], Lv), dot(ptbn[1], Lv), dot(ptbn[2], Lv));
          if (Lt.z > 0.02) {
            vec2 sh = Lt.xy / max(Lt.z, 0.14) * 0.022 * uPom * (1.0 - hC);
            float occ = 0.0;
            for (int i = 1; i <= 4; i++) {
              float f = float(i) * 0.25;
              occ = max(occ, hAt(b + sh * f) - (hC + (1.0 - hC) * f));
            }
            pomShadow = 1.0 - clamp(occ * 10.0, 0.0, 1.0) * fade;
          }
        }
        // colour over the whole face: warm ochre and cool grey regions, iron stains and calcite runs
        // streaking down the rock (narrow along the road, long up the face), crevices holding shadow
        vec3 rock = vec3(0.0), grass = vec3(0.0);
        if (gMode < 2) {
          float macro = pn(b * 0.35 + 5.0, uPerU * 0.35);
          float macro2 = pn(b * 1.1 + 9.0, uPerU * 1.1);
          // Amalfi limestone: the scan's brown pushed to pale cream-grey, detail kept from its luminance
          float rl = dot(rA.rgb, vec3(0.2126, 0.7152, 0.0722));
          // white limestone: a near-white base, the scan only supplies the light and shade of the surface
          rock = vec3(0.88, 0.86, 0.81) * mix(1.0, clamp(rl / 0.3, 0.45, 1.5), 0.6) * mix(0.6, 1.0, vColor.r);
          rock *= mix(vec3(0.95, 0.97, 1.0), vec3(1.07, 0.98, 0.86), smoothstep(0.25, 0.75, macro));
          rock *= mix(0.86, 1.1, macro2);
          float st = pn(vec2(b.x * 9.0, b.y * 0.55), uPerU * 9.0);
          rock *= mix(vec3(1.0), vec3(0.8, 0.66, 0.52), smoothstep(0.7, 0.92, st) * 0.45);
          rock = mix(rock, rock * vec3(1.16, 1.14, 1.1) + 0.03, smoothstep(0.2, 0.05, st) * 0.5);
          rock *= mix(0.68, 1.05, rHR.r) * 0.9;
          rock *= mix(vec3(0.5, 0.45, 0.4), vec3(1.0), pomAO);   // crevices: darker and browner, where dirt collects
          rock = min(rock, vec3(0.93));
        }
        if (gMode > 0) {
          float gm = pn(b * 0.8 + 3.0, uPerU * 0.8);
          grass = gA.rgb * mix(0.65, 1.1, gHR.r) * mix(vec3(1.06, 1.04, 0.74), vec3(0.88, 1.12, 0.8), gm)
            * clamp(dot(vColor, vec3(0.36)), 0.5, 1.1) * vec3(1.08, 1.32, 0.95);
          // past the blades, the flat turf reads brighter and greener (it was a dull olive at range)
          grass = mix(grass, grass * vec3(1.05, 1.2, 0.95) + vec3(0.008, 0.02, 0.0), max(smoothstep(35.0, 200.0, camD), smoothstep(uGF.x * 0.55, uGF.y, camD)));
          // Past the blades, flat turf is broken up so it never reads as a painted plane: clumps of shrub (dark, lit on
          // one side, so they carry relief), straw patches and bare limestone showing through, scaled in metres
          {
            float fm = smoothstep(14.0, 70.0, camD);
            if (fm > 0.0) {
            float c1 = pn(b * 2.6 + 11.0, uPerU * 2.6), c2 = pn(b * 7.5 + 3.0, uPerU * 7.5), c3 = pn(b * 19.0 + 29.0, uPerU * 19.0);
            float lump = c1 * 0.5 + c2 * 0.32 + c3 * 0.18;
            float lumpL = pn(b * 2.6 + 11.0 + vec2(0.06, -0.04), uPerU * 2.6) * 0.5 + pn(b * 7.5 + 3.0 + vec2(0.05, -0.03), uPerU * 7.5) * 0.32 + c3 * 0.18;
            float shrub = smoothstep(0.5, 0.66, lump);
            float lit = clamp(0.75 + (lump - lumpL) * 9.0, 0.45, 1.35);
            vec3 shrubC = vec3(0.07, 0.17, 0.07) * (0.7 + 0.6 * c3) * lit;
            grass = mix(grass, shrubC + grass * 0.18, shrub * 0.6 * fm);
            float straw = smoothstep(0.58, 0.8, pn(b * 1.7 + 40.0, uPerU * 1.7));
            grass = mix(grass, vec3(0.5, 0.42, 0.2) * (0.8 + 0.4 * c2), straw * 0.45 * fm);
            }
          }
        }
        // the rim of a turf patch: dry straw and worn earth on the turf side, a darker soil lip on the rock side
        {
          float fringe = smoothstep(0.2, 0.0, gTv) * smoothstep(-0.03, 0.04, gTv);
          grass = mix(grass, grass * vec3(1.4, 1.14, 0.6) + vec3(0.03, 0.02, 0.0), fringe * 0.6);
          float soilRim = smoothstep(-0.24, -0.02, gTv) * (1.0 - wg);
          rock = mix(rock, rock * vec3(0.74, 0.64, 0.52), soilRim * 0.5);
        }
        diffuseColor.rgb = mix(rock, grass, wg);
        float wet = smoothstep(uSea + 3.5, uSea + 0.3, vWp.y);
        diffuseColor.rgb *= 1.0 - wet * 0.5;
        float fo = smoothstep(uSea + 1.1, uSea + 0.15, vWp.y) * (0.55 + 0.45 * sin(uTime * 1.4 + vWp.x * 0.35 + vWp.z * 0.21));
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.93), fo * 0.85);`).replace("#include <color_fragment>","").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
        float sunBaked = mix(0.04, 1.0, smoothstep(0.0, 0.85, vSun));   // the relief's shadow, baked per vertex
        // baked sky visibility (horizon traced AO): the sky light is what fills shade, so pockets and gullies lose
        // most of it; a little reaches the sun term too, for the cavities finer than the mesh
        float skyAO = clamp(vSky, 0.0, 1.0);
        float skyK = smoothstep(0.3, 0.97, skyAO);
        float cavK = rCav * (1.0 - wg);                  // rock only: turf fills its hollows
        reflectedLight.directDiffuse *= pomShadow * sunBaked * mix(0.55, 1.0, skyK) * (1.0 - 0.5 * cavK);
        reflectedLight.directSpecular *= pomShadow * sunBaked * skyK * (1.0 - cavK);
        reflectedLight.indirectDiffuse *= mix(1.0, pomAO, 0.8) * mix(0.1, 1.0, skyK) * (1.0 - 0.7 * cavK);
        reflectedLight.indirectSpecular *= pomAO * skyK * (1.0 - cavK);
        #ifdef SKYDBG
        reflectedLight.directDiffuse = vec3(0.0); reflectedLight.directSpecular = vec3(0.0); reflectedLight.indirectSpecular = vec3(0.0);
        reflectedLight.indirectDiffuse = vec3(skyK * sunBaked * (1.0 - 0.6 * cavK));
        #endif`).replace("#include <roughnessmap_fragment>","float roughnessFactor = clamp(mix(rHR.g, gHR.g, wg) * 0.85 + 0.15, 0.0, 1.0);").replace("#include <normal_fragment_maps>",`
        vec3 nR = vec3(0.5, 0.5, 1.0), nG = nR;
        if (gMode < 2) {
          nR = textureGrad(tRockN, ru + rOa, rdx, rdy).xyz;
          if (rFar < 1.0) nR = mix(nR, textureGrad(tRockN, ru + rOb, rdx, rdy).xyz, rw);
        }
        if (gMode > 0) {
          nG = textureGrad(tGrassN, gu + gOa, gdx2, gdy2).xyz;
          if (gFar < 1.0) nG = mix(nG, textureGrad(tGrassN, gu + gOb, gdx2, gdy2).xyz, gw);
        }
        nR = nR * 2.0 - 1.0; nG = nG * 2.0 - 1.0;
        vec3 mapN = normalize(mix(nR, nG, wg));
        mapN.xy *= normalScale;
        normal = normalize(tbn * mapN);`)},e}function M0(){const t=new o.MeshStandardMaterial({map:Ee.asphA,normalMap:Ee.asphN,normalScale:new o.Vector2(.9,.9),roughnessMap:Ee.asphHR,roughness:1,metalness:0,envMapIntensity:.45});return t.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
       vec2 rq = vMapUv * 4.0;            // (metres along the road, metres across from the left edge)
       float s = rq.x, u = rq.y - 3.6;
       float aw = fwidth(u) * 1.2;
       float edge = smoothstep(3.32 + aw, 3.32, abs(u)) * smoothstep(3.18 - aw, 3.18, abs(u));
       float dash = step(fract(s / 12.0), 0.45);
       float centre = smoothstep(0.07 + aw, 0.07, abs(u)) * dash;
       float lines = max(edge, centre);
       // tyre tracks: slightly darker and smoother in each wheel path
       float tr = 0.0;
       for (int i = 0; i < 4; i++) {
         float c = (i < 2 ? -1.75 : 1.75) + (mod(float(i), 2.0) < 0.5 ? -0.8 : 0.8);
         tr += smoothstep(0.45, 0.0, abs(u - c));
       }
       diffuseColor.rgb *= 1.0 - tr * 0.1;
       // the verges hold shade: a tight band in the crease against the kerb and the gutter, and a long soft one
       float ed = 3.6 - abs(u);
       float eao = u > 0.0 ? 0.5 : 0.38;
       diffuseColor.rgb *= (1.0 - eao * exp(-ed / 0.22)) * (1.0 - 0.16 * exp(-ed / 1.3));
       diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.80, 0.79, 0.74), lines * 0.92);`)},t}function $r(t,e,a,n,r=""){return t.onBeforeCompile=c=>{c.uniforms.tHR={value:e},c.uniforms.uPomDepth={value:a},c.uniforms.uPomDark={value:n},c.uniforms.uSunW={value:Ot},c.fragmentShader=c.fragmentShader.replace("#include <clipping_planes_pars_fragment>",`#include <clipping_planes_pars_fragment>
        uniform sampler2D tHR;
        uniform float uPomDepth, uPomDark;
        uniform vec3 uSunW;
        vec2 pgx, pgy;
        float pH(vec2 u) { return textureGrad(tHR, u, pgx, pgy).r; }
        vec2 pomUv(vec2 uv, vec3 V, float depth) {
          if (depth <= 0.0) return uv;
          // (steps capped at two per pixel of travel, as on the terrain)
          vec2 trav = V.xy / max(V.z, 0.3) * depth;
          float travPx = length(trav) / max(min(length(pgx), length(pgy)), 1e-9);
          if (travPx < 0.05) return uv;
          int N = min(14, max(2, int(ceil(travPx * 2.0))));
          float dl = 1.0 / float(N);
          vec2 duv = trav * dl;
          float d = 0.0; vec2 c = uv; float h = 1.0 - pH(c);
          for (int i = 0; i < 14; i++) { if (i >= N || d >= h) break; c -= duv; h = 1.0 - pH(c); d += dl; }
          vec2 pv = c + duv;
          float af = h - d, bf = (1.0 - pH(pv)) - d + dl;
          return mix(c, pv, af / (af - bf + 1e-5));
        }`).replace("#include <map_fragment>",`
        pgx = dFdx(vMapUv); pgy = dFdy(vMapUv);
        float pD = length(vViewPosition);
        mat3 pT = getTangentFrame(-vViewPosition, normalize(vNormal), vMapUv);
        vec3 pv = normalize(vViewPosition);
        vec3 pVt = normalize(vec3(dot(pT[0], pv), dot(pT[1], pv), dot(pT[2], pv)));
        vec2 pUv = pomUv(vMapUv, pVt, uPomDepth * (1.0 - smoothstep(9.0, 28.0, pD)));
        diffuseColor *= texture2D(map, pUv);
        diffuseColor.rgb *= mix(1.0 - uPomDark, 1.0, smoothstep(0.0, 0.55, pH(pUv)));
        // joints and hollows hold shade, and each stone shadows its neighbour from the sun (same height field)
        float pAO = 1.0, pSh = 1.0;
        if (uPomDepth > 0.0 && pD < 30.0) {
          float pf = 1.0 - smoothstep(12.0, 30.0, pD);
          float hc = pH(pUv);
          float a1 = (pH(pUv + vec2(0.012, 0.0)) + pH(pUv - vec2(0.012, 0.0)) + pH(pUv + vec2(0.0, 0.012)) + pH(pUv - vec2(0.0, 0.012))) * 0.25;
          float a2 = (pH(pUv + vec2(0.04, 0.0)) + pH(pUv - vec2(0.04, 0.0)) + pH(pUv + vec2(0.0, 0.04)) + pH(pUv - vec2(0.0, 0.04))) * 0.25;
          pAO = 1.0 - clamp((a1 - hc) * 2.6 + (a2 - hc) * 1.5, 0.0, 1.0) * 0.8 * pf;
          vec3 Lv = normalize((viewMatrix * vec4(uSunW, 0.0)).xyz);
          vec3 Lt = vec3(dot(pT[0], Lv), dot(pT[1], Lv), dot(pT[2], Lv));
          if (Lt.z > 0.02) {
            vec2 sh = Lt.xy / max(Lt.z, 0.14) * uPomDepth * (1.0 - hc);
            float occ = 0.0;
            for (int i = 1; i <= 4; i++) {
              float f = float(i) * 0.25;
              occ = max(occ, pH(pUv + sh * f) - (hc + (1.0 - hc) * f));
            }
            pSh = 1.0 - clamp(occ * 9.0, 0.0, 1.0) * pf;
          }
          diffuseColor.rgb *= mix(1.0, pAO, 0.55);
        }
        ${r}`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
        reflectedLight.directDiffuse *= pSh;
        reflectedLight.directSpecular *= pSh;
        reflectedLight.indirectDiffuse *= mix(1.0, pAO, 0.8);
        reflectedLight.indirectSpecular *= pAO;`).replace("#include <roughnessmap_fragment>","float roughnessFactor = roughness * texture2D(roughnessMap, pUv).g;").replace("#include <normal_fragment_maps>",`
        vec3 mapN = texture2D(normalMap, pUv).xyz * 2.0 - 1.0;
        mapN.xy *= normalScale;
        normal = normalize(tbn * mapN);`)},t}const b0=$r(new o.MeshStandardMaterial({map:Ee.wallA,normalMap:Ee.wallN,normalScale:new o.Vector2(1.3,1.3),roughnessMap:Ee.wallHR,roughness:1,vertexColors:!0,envMapIntensity:.35}),Ee.wallHR,.018,.55),S0=$r(new o.MeshStandardMaterial({map:Ee.capA,normalMap:Ee.capN,roughnessMap:Ee.capHR,roughness:1,vertexColors:!0,envMapIntensity:.4}),Ee.capHR,.006,.3,`
        // cut-stone slabs 80 cm long: a joint between each, every slab its own shade
        {
          float sl = vMapUv.x * 2.0, sid = floor(sl), sf = fract(sl);
          float jw = fwidth(sl);
          float joint = 1.0 - smoothstep(0.007, 0.011 + jw, min(sf, 1.0 - sf));
          float shade = 0.9 + 0.2 * fract(sin(sid * 91.7) * 4375.5);
          diffuseColor.rgb *= mix(1.0, 0.28, joint) * shade;
          pAO = min(pAO, 1.0 - 0.6 * joint);
        }`),Pn=new o.MeshStandardMaterial({map:Ee.plastA,normalMap:Ee.plastN,roughnessMap:Ee.plastHR,roughness:1,vertexColors:!0,envMapIntensity:.35});Pn.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute float aVeg;
varying float vKs;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vKs = aVeg;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying float vKs;`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
      reflectedLight.directDiffuse *= vKs;
      reflectedLight.directSpecular *= vKs;`)};Pn.customProgramCacheKey=()=>"kerbShadow";const Oa={...o.UniformsLib.fog,tN:{value:Ee.water},tShore:{value:null},uTime:Sa,uL:{value:it},uShoreX0:{value:0},uShoreW:{value:1},uSun:{value:Ot},uSunCol:{value:Mo.sun},uDeep:{value:new o.Color(407642)},uShallow:{value:new o.Color(2074018)},uFar:{value:new o.Color(5226708)},uZ:{value:Mo.zenith},uH:{value:Mo.horizon},uHaze:{value:Mo.haze}},Yt=new o.ShaderMaterial({uniforms:Oa,fog:!0,vertexShader:`
    varying vec3 vW;
    #include <fog_pars_vertex>
    void main() {
      vec4 wp = modelMatrix * vec4(position, 1.0);
      vW = wp.xyz;
      vec4 mvPosition = viewMatrix * wp;
      gl_Position = projectionMatrix * mvPosition;
      #include <fog_vertex>
    }`,fragmentShader:`
    uniform sampler2D tN, tShore;
    uniform float uTime, uL, uShoreX0, uShoreW;
    uniform vec3 uSun, uSunCol, uDeep, uShallow, uFar, uZ, uH, uHaze;
    varying vec3 vW;
    #include <fog_pars_fragment>
    vec3 tn(vec2 uv) { vec3 t = texture2D(tN, uv).xyz * 2.0 - 1.0; return vec3(t.x, 0.0, t.y); }
    vec3 skyCol(vec3 d) {
      float h = max(d.y, 0.0);
      vec3 c = mix(uH, uZ, pow(h, 0.5));
      return mix(c, uHaze, exp(-h * 14.0) * 0.75);
    }
    void main() {
      vec2 q = vW.xz;
      float dist = length(cameraPosition - vW);
      float t = uTime;
      vec3 d = tn(q / 52.0 + vec2(t * 0.011, t * 0.007))
             + tn(q / 21.0 + vec2(-t * 0.019, t * 0.013)) * 0.7
             + tn(q / 7.3 + vec2(t * 0.031, -t * 0.024)) * 0.4 * (1.0 - smoothstep(20.0, 160.0, dist))
             + tn(q / 140.0 + vec2(t * 0.004, -t * 0.003)) * 0.9;
      // long swell: wavelengths of several hundred metres, so the far sea keeps big slow undulations instead of
      // flattening to a plane (too coarse to alias, so it needs no fade)
      vec3 swell = tn(q / 430.0 + vec2(t * 0.0028, t * 0.0019)) + tn(q / 260.0 + vec2(-t * 0.0036, t * 0.0027)) * 0.8;
      float calm = mix(1.0, 0.22, smoothstep(40.0, 1600.0, dist));
      d += swell * (0.9 + 1.4 * smoothstep(80.0, 900.0, dist));
      vec3 n = normalize(vec3(d.x * calm * 0.5, 1.0, d.z * calm * 0.5));
      vec3 V = normalize(cameraPosition - vW);
      vec3 R = reflect(-V, n);
      R.y = max(R.y, 0.0005);
      float fres = 0.02 + 0.98 * pow(1.0 - max(dot(n, V), 0.0), 5.0);
      vec3 skyc = skyCol(R);
      float g = mix(1.0, 0.22, smoothstep(25.0, 900.0, dist));
      float sd = max(dot(R, uSun), 0.0);
      vec3 spec = uSunCol * (pow(sd, 1800.0 * g) * 80.0 + pow(sd, 180.0 * g) * 1.3 + pow(sd, 14.0) * 0.1);
      float shore = texture2D(tShore, vec2((vW.x - uShoreX0) / uShoreW, fract(-vW.z / uL))).r;
      // turquoise water reaches well out before it turns deep blue, and far away the whole sea is lit light blue
      float deep = smoothstep(2.0, 150.0, shore);
      vec3 body = mix(uShallow, uDeep, deep * deep * (3.0 - 2.0 * deep) * 0.9);
      float farK = smoothstep(250.0, 2600.0, dist);
      body = mix(body, uFar, farK * 0.85);
      body *= 0.7 + 0.5 * max(dot(n, uSun), 0.0);
      // light through the wave faces turned towards the viewer
      float face = clamp(dot(normalize(vec3(-n.x, 0.25, -n.z)), V), 0.0, 1.0);
      body += uShallow * 0.35 * pow(face, 3.0) * clamp(length(d.xz) * 0.7, 0.0, 1.0) * (1.0 - smoothstep(60.0, 600.0, dist));
      vec3 col = mix(body, skyc, fres) + spec;
      float f = texture2D(tN, q / 9.0 + t * 0.02).z;
      // foam hugs the rock in a soft band that breathes slowly; anything faster or finer than this crawled
      // against the cliff as the camera moved
      // a clean wave edge: the water laps a few centimetres up and down the rock very slowly, with a thin bright
      // line right at the contact and a soft wash behind it. No noise in it, so nothing to shimmer
      float lap = 0.25 * sin(t * 0.55 + vW.z * 0.03) + 0.12 * sin(t * 0.9 + vW.z * 0.07);
      float sd2 = shore - lap - 0.15;
      float wash = smoothstep(2.6, 0.0, sd2);
      float edge = smoothstep(0.55, 0.0, sd2) * smoothstep(-0.3, 0.1, sd2 + 0.25);
      col = mix(col, vec3(0.84, 0.92, 0.93), wash * 0.28);
      col = mix(col, vec3(0.97, 0.99, 1.0), edge * 0.85);
      gl_FragColor = vec4(col, 1.0);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      #include <fog_fragment>
    }`}),za=new o.Group;$e.add(za);const Mn=[-2,-1,0,1,2];function tn(t,e,{cast:a=!0,receive:n=!0}={}){Mn.forEach(r=>{const c=new o.Mesh(t,e);c.position.z=-r*it,c.castShadow=a,c.receiveShadow=n,c.matrixAutoUpdate=!1,c.updateMatrix(),za.add(c)})}const Kr=Gr();ka(Kr);const z0=Array.from({length:48},()=>{const t=Gr(!0);return ka(t),t}),A0=z0.slice();tn(await x0(),M0(),{cast:!1});await wt();tn(await Fn("kerb",2.5),Pn);tn(await Fn("wall",3),b0);tn(await Fn("cap",1.6),S0);await wt();await(async function(){const e=[],a=new o.Vector3;for(let h=0;h<it;h+=.5){Tt()&&await Ut();let y=1.9,C=70;const U=Ur(h);for(let E=0;E<22;E++){const M=(y+C)/2;Bt(h,M)>U?y=M:C=M}Lt(h,Wt+y+Tr(h,y),U,a),e.push([a.x,a.z])}let n=1/0;e.forEach(([h])=>n=Math.min(n,h));const r=n-10,c=560,l=280,x=360,g=new Uint16Array(l*x*4),p=o.DataUtils.toHalfFloat,f=p(1),v=[];for(const[h,y]of e)for(const C of[-it,0,it])v.push([h,y+C]);v.sort((h,y)=>h[1]-y[1]);const d=Float64Array.from(v,h=>h[1]),b=Float64Array.from(v,h=>h[0]),z=h=>{let y=0,C=d.length;for(;y<C;){const U=y+C>>1;d[U]<h?y=U+1:C=U}return y};for(let h=0;h<x;h++){Tt()&&await Ut();const y=-((h+.5)/x)*it,C=z(y);for(let U=0;U<l;U++){const E=r+(U+.5)/l*c;let M=1e9;for(let A=C;A<d.length;A++){const k=d[A]-y;if(k*k>=M)break;const _=E-b[A],O=_*_+k*k;O<M&&(M=O)}for(let A=C-1;A>=0;A--){const k=y-d[A];if(k*k>=M)break;const _=E-b[A],O=_*_+k*k;O<M&&(M=O)}const u=p(Math.min(400,Math.sqrt(M)));g.set([u,u,u,f],(h*l+U)*4)}}const s=new o.DataTexture(g,l,x,o.RGBAFormat,o.HalfFloatType);s.wrapS=o.ClampToEdgeWrapping,s.wrapT=o.RepeatWrapping,s.magFilter=s.minFilter=o.LinearFilter,s.needsUpdate=!0,Oa.tShore.value=s,Oa.uShoreX0.value=r,Oa.uShoreW.value=c})();await wt();const ca=new o.Mesh(new o.PlaneGeometry(16e3,16e3,1,1).rotateX(-Math.PI/2),Yt);ca.position.y=qt;ca.layers.enable(Vn);ca.renderOrder=-1;Yt.polygonOffset=!0;Yt.polygonOffsetFactor=2;Yt.polygonOffsetUnits=8;Yt.blending=o.CustomBlending;Yt.blendSrc=o.OneMinusDstAlphaFactor;Yt.blendDst=o.DstAlphaFactor;Yt.blendSrcAlpha=o.OneFactor;Yt.blendDstAlpha=o.OneFactor;$e.add(ca);function Yr(t){let e=t;return()=>(e=e*16807%2147483647)/2147483647}const to={house:[]};await(async function(){const e=Yr(1234),a=new o.Vector3;new o.Matrix4;const n=new o.Quaternion,r=new o.Vector3,c=Jr(1.4),l=[15849896,15645068,15048586,16051420,15910758,15250338,14257250,15782580,13227714,15983288];for(let x=0;x<3e3&&to.house.length<14;x++){Tt()&&await Ut();const g=200+e()*80,p=3+e()*20,f=5.5+e()*4.5,v=4.2+e()*2.2,d=Math.max(Bt(g-f/2,p-v/2),Bt(g,p-v/2),Bt(g+f/2,p-v/2)),b=Math.min(Bt(g-f/2,p+v/2),Bt(g,p+v/2),Bt(g+f/2,p+v/2));if(b<qt+1)continue;const z=d-2,h=(z+3*2.8+1.8<=-1.2&&e()<.5?3:2)*2.8;if(z+h+1.4>-.8||Bt(g,p-v/2-1)>z+h+.6)continue;const y=z-b+1.3;if(y>14)continue;Lt(g,Wt+p,z,a),Aa(g,Ka,kn,zo);const C=Math.atan2(zo.x,zo.z)+(e()-.5)*.16;c(a.x,a.z,f+.8,v+.8,C)&&(n.setFromAxisAngle(new o.Vector3(0,1,0),C),r.set(f,h,v),to.house.push(new o.Matrix4().compose(a.clone(),n.clone(),r.clone())),(to.nearSpec||(to.nearSpec=[])).push({x:a.x,y:a.y,z:a.z,yaw:C,w:f,dep:v,ht:h,plinth:y,seed:x+1,tint:new o.Color(l[Math.floor(e()*l.length)]).toArray()}))}})();const C0=async()=>{Tt()&&await Ut()},{geo:Xr,mat:Zr}=await Xs({aniso:_a,plastN:Ee.plastN,breathe:C0});await wt();{const e=[new o.MeshBasicMaterial({visible:!1}),Zr[1]];Mn.forEach(c=>{const l=new o.InstancedMesh(Xr,e,to.house.length);to.house.forEach((x,g)=>{l.setMatrixAt(g,x),l.setColorAt(g,new o.Color().fromArray(to.nearSpec[g].tint))}),l.position.z=-c*it,l.castShadow=!0,l.receiveShadow=!1,l.matrixAutoUpdate=!1,l.updateMatrix(),l.computeBoundingSphere(),za.add(l)});const a=t0(to.nearSpec||[]),n=new o.MeshStandardMaterial({map:Ee.plastA,normalMap:Ee.plastN,roughnessMap:Ee.plastHR,roughness:1,vertexColors:!0,envMapIntensity:.3}),r=new o.MeshStandardMaterial({map:Ee.wallA,normalMap:Ee.wallN,roughnessMap:Ee.wallHR,roughness:1,vertexColors:!0,envMapIntensity:.25,normalScale:new o.Vector2(1.2,1.2)});Mn.forEach(c=>{[[a.plaster,n],[a.stone,r]].forEach(([l,x])=>{const g=new o.Mesh(l,x);g.position.z=-c*it,g.castShadow=!0,g.receiveShadow=!1,g.matrixAutoUpdate=!1,g.updateMatrix(),za.add(g)})})}const Va=new o.Group;$e.add(Va);const So=(t,e,a)=>{let n=Math.imul(t|0,374761393)+Math.imul(e|0,668265263)+Math.imul(a|0,144665)|0;return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296};function yo(t,e,a,n=0){const r=Math.floor(t),c=Math.floor(e),l=t-r,x=e-c,g=l*l*(3-2*l),p=x*x*(3-2*x),f=s=>n?(s%n+n)%n:s,v=So(f(r),f(c),a),d=So(f(r+1),f(c),a),b=So(f(r),f(c+1),a),z=So(f(r+1),f(c+1),a);return v+(d-v)*g+(b-v)*p+(v-d-b+z)*g*p}function R0(t,e,a){let n=0,r=.55,c=1;for(let l=0;l<5;l++){let x=1-Math.abs(2*yo(t*c,e*c,a+l*17)-1);x*=x,n+=x*r,r*=.5,c*=2.03}return n}const nr=await(async()=>{const e=async x=>{const g=new Uint8Array(262144);for(let f=0;f<256;f++){Tt()&&await Ut();for(let v=0;v<256;v++){const d=(f*256+v)*4,[b,z,s,h]=x(v,f);g[d]=b*255,g[d+1]=z*255,g[d+2]=s*255,g[d+3]=h*255}}const p=new o.DataTexture(g,256,256,o.RGBAFormat);return p.wrapS=p.wrapT=o.RepeatWrapping,p.magFilter=o.LinearFilter,p.minFilter=o.LinearMipmapLinearFilter,p.generateMipmaps=!0,p.anisotropy=_a,p.needsUpdate=!0,p},r=[];for(let x=0;x<16;x++)for(let g=0;g<16;g++)r.push([(g+.15+So(g,x,3)*.7)*16,(x+.15+So(g,x,4)*.7)*16,4.5+So(g,x,5)*5.5,So(g,x,6)]);const c=await e((x,g)=>{const p=.8+.2*(yo(x/24,g/24,9,10.666666666666666)-.5);let f=null,v=9;const d=Math.floor(x/16),b=Math.floor(g/16);for(let y=-1;y<=1;y++)for(let C=-1;C<=1;C++){const U=(d+C+16)%16,E=(b+y+16)%16,M=r[E*16+U];let u=x-(M[0]+C*0+(d+C<0?-256:d+C>=16?256:0)),A=g-(M[1]+(b+y<0?-256:b+y>=16?256:0));const k=Math.hypot(u,A)/M[2];k<v&&(v=k,f=[M,u,A])}let z=p,s=.35,h=[1,.97,.88];if(f&&v<1){const[y,C,U]=f,E=y[2],M=.72+.4*(-(C+U)/(E*2.6));z=(.5+.2*y[3])*M*(1-.35*v*v),s=.5+.5*Math.sqrt(1-v*v),h=y[3]<.35?[.82,1,.78]:[.92,1,.8]}return[Math.min(1,z*h[0]),Math.min(1,z*h[1]),Math.min(1,z*h[2]),s]}),l=await e((x,g)=>{const p=x/256,f=g/256,v=yo(p*5,f*5,21,5)*1.4,d=.5+.5*Math.sin((f*5+v)*Math.PI*2),b=yo(p*18,f*2.5,23,18),z=Math.abs(yo(p*10+v,f*4,25,10)-.5)<.02?.82:1,s=.56+.1*d+.3*(b-.5)+.18*(yo(p*40,f*14,27,40)-.5),h=Math.min(1,s*z);return[Math.min(1,h*1),Math.min(1,h*.96),Math.min(1,h*.88),.35+.45*d*z+.2*b]});return{forest:c,rock:l}})();function k0(){const t=new o.MeshStandardMaterial({vertexColors:!0,roughness:1,envMapIntensity:.2});return t.onBeforeCompile=e=>{e.uniforms.tFor={value:nr.forest},e.uniforms.tRock={value:nr.rock},e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vLp;
varying float vUp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vLp = position;
vUp = normal.y;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D tFor, tRock;
varying vec3 vLp;
varying float vUp;`).replace("#include <color_fragment>",`#include <color_fragment>
        float fd = length(vViewPosition);
        float rockW = smoothstep(0.72, 0.42, vUp);
        vec4 fT = texture2D(tFor, vLp.xz / 150.0);
        vec3 tcol = fT.rgb; float th = fT.a;
        if (rockW > 0.01) {
          vec4 rT = texture2D(tRock, vec2(vLp.x * 0.8 + vLp.z * 0.6, vLp.y * 1.7) / 260.0);
          tcol = mix(tcol, rT.rgb * 0.82, rockW); th = mix(th, rT.a, rockW);
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.6, 0.55, 0.46), rockW * 0.5);
        }
        // the detail dissolves into plain colour with range: no shimmer on the far ridges
        float dk = 1.0 - smoothstep(1500.0, 7000.0, fd);
        diffuseColor.rgb *= mix(vec3(0.9), tcol * 1.28, dk);`).replace("#include <normal_fragment_maps>",`
        {
          vec2 dH = vec2(dFdx(th), dFdy(th)) * (0.35 * dk);
          vec3 q0 = dFdx(-vViewPosition), q1 = dFdy(-vViewPosition);
          vec3 R1 = cross(q1, normal), R2 = cross(normal, q0);
          float fDet = dot(q0, R1) * faceDirection;
          normal = normalize(abs(fDet) * normal - sign(fDet) * (dH.x * R1 + dH.y * R2));
        }`)},t.customProgramCacheKey=()=>"farRidge",t}async function ia({w:t,d:e,h:a,seg:n=110,seed:r=1,tint:c=9409656,sink:l=!0}){const x=new o.PlaneGeometry(t,e,n,n).rotateX(-Math.PI/2),g=x.attributes.position,p=Math.max(120,Math.min(t,e)/5),f=(C,U)=>{const E=C/(t/2),M=U/(e/2),u=Math.max(0,1-Math.pow(Math.abs(E),2.2))*Math.max(0,1-Math.pow(Math.abs(M),1.6)),A=.3+.95*R0(C/p+r*3.1,U/p+r*1.7,r)+.14*yo(C/(p*.12),U/(p*.12),r+9);return a*Math.pow(u,.85)*A-(l?25:0)},v=new Float32Array(g.count*3);for(let C=0;C<g.count;C++)(C&255)===0&&Tt()&&await Ut(),g.setY(C,f(g.getX(C),g.getZ(C)));Tt()&&await Ut(),x.computeVertexNormals(),Tt()&&await Ut();const d=x.attributes.normal,b=new o.Color(c),z=new o.Color(8036426),s=new o.Color(10525802),h=new o.Color;for(let C=0;C<g.count;C++){(C&255)===0&&Tt()&&await Ut();const U=g.getY(C)+(l?25:0),E=o.MathUtils.clamp(U/a,0,1),M=yo(g.getX(C)/(p*.5),g.getZ(C)/(p*.5),r+31);h.copy(z).lerp(s,M*.55).lerp(b,E*.7),h.multiplyScalar(.82+.3*d.getY(C)),v.set([h.r,h.g,h.b],C*3)}x.setAttribute("color",new o.BufferAttribute(v,3));const y=new o.Mesh(x,k0());return y.userData.hAt=f,y}const Fa=await ia({w:1500,d:900,h:330,seed:3});Fa.position.set(520,qt,-1700);await wt();Fa.rotation.y=.5;const Pa=await ia({w:1800,d:1100,h:420,seed:7});Pa.position.set(1250,qt,-3600);await wt();Pa.rotation.y=.3;const on=await ia({w:1400,d:900,h:300,seed:13});on.position.set(520,qt,1900);await wt();on.rotation.y=-.4;const Qr=await ia({w:1600,d:9e3,h:900,seg:170,seed:21,tint:9080184});Qr.position.set(-1100,qt,-1e3);await wt();const an=await ia({w:1800,d:700,h:380,seed:33,tint:10133664});an.position.set(5200,qt,-5200);await wt();an.rotation.y=.9;Va.add(Fa,Pa,on,Qr,an);for(const[t,[e,a,n]]of[[1700,-2e3,70],[1830,-2080,45],[1600,-2140,30]].entries()){const r=await ia({w:n*4,d:n*3,h:n,seg:28,seed:50+t,tint:10262146});r.position.set(e,qt,a),Va.add(r)}const _0=new o.SphereGeometry(1,20,10,0,Math.PI*2,0,Math.PI/2),V0=new o.MeshStandardMaterial({roughness:.28,metalness:0,envMapIntensity:.9}),rr=[14857778,4165482,3104670,14263863,5937786],sr=[16051420,16183266,15849896,15645068,15048586,15910758,15250338,14257250,15782580,15983288,15722194,15181692];function Jr(t){const e=[];return(a,n,r,c,l)=>{const x=Math.cos(l),g=Math.sin(l),p={x:a,z:n,ux:[x,-g],uz:[g,x],hw:r/2+.42+t/2,hd:c/2+.42+t/2};for(const f of e){const v=f.x-p.x,d=f.z-p.z;if(v*v+d*d>(p.hw+p.hd+f.hw+f.hd)**2)continue;let b=!1;for(const z of[p.ux,p.uz,f.ux,f.uz]){const s=p.hw*Math.abs(p.ux[0]*z[0]+p.ux[1]*z[1])+p.hd*Math.abs(p.uz[0]*z[0]+p.uz[1]*z[1]),h=f.hw*Math.abs(f.ux[0]*z[0]+f.ux[1]*z[1])+f.hd*Math.abs(f.uz[0]*z[0]+f.uz[1]*z[1]);if(Math.abs(v*z[0]+d*z[1])>s+h){b=!0;break}}if(!b)return!1}return e.push(p),!0}}async function la(t,{n:e,cx:a,cz:n,rx:r,rz:c,maxH:l=175,seed:x,size:g=1}){const p=Jr(.3),f=Yr(x),v=t.userData.hAt,d=[],b=[],z=[],s=[],h=new o.Quaternion,y=new o.Vector3(0,1,0),C=($,j)=>[(v($+4,j)-v($-4,j))/8,(v($,j+4)-v($,j-4))/8],[U,E]=C(a,n),M=Math.hypot(U,E)||1,u=-U/M,A=-E/M,k=-A,_=u,O=Math.atan2(u,A),q=13*g,te=11.5*g,Q=Math.ceil(r*1.6/q),m=Math.ceil(c*1.6/te),L=new Set,K=[];for(let $=-Q;$<=Q;$++)for(let j=-m;j<=m;j++)K.push([$,j,f()]);K.sort(($,j)=>Math.hypot($[0]*q/r,$[1]*te/c)+$[2]*.55-(Math.hypot(j[0]*q/r,j[1]*te/c)+j[2]*.55));const he=($,j,J,de)=>{let ve=1/0,De=-1/0;for(const[ke,He]of[[-J,-de],[J,-de],[-J,de],[J,de],[0,0]]){const We=v($+k*ke+u*He,j+_*ke+A*He);ve=Math.min(ve,We),De=Math.max(De,We)}return[ve,De]};let oe=0;for(const[$,j]of K){if(Tt()&&await Ut(),oe>=e)break;if(L.has($+","+j))continue;const J=f()<.025&&!L.has($+1+","+j)&&!L.has($+","+(j+1))&&!L.has($+1+","+(j+1)),de=J?$+.5:$,ve=J?j+.5:j,De=a+k*(de*q+j%2*q*.3)+u*ve*te+(f()-.5)*1.2,ke=n+_*(de*q+j%2*q*.3)+A*ve*te+(f()-.5)*1.2,He=v(De,ke);if(He<5||He>l)continue;const[We,st]=C(De,ke);if(Math.hypot(We,st)>1.3)continue;const Qe=O+(f()-.5)*.08;if(h.setFromAxisAngle(y,Qe),J){const lt=15+f()*5;if(!p(De,ke,12,18,Qe))continue;const[Et,Zt]=he(De,ke,12/2,18/2),Qt=Zt+lt;d.push(new o.Matrix4().compose(new o.Vector3(De,Et-1.5,ke),h.clone(),new o.Vector3(12,Qt-Et+1.5,18))),b.push(new o.Color(16183266)),z.push(new o.Matrix4().compose(new o.Vector3(De,Qt,ke),h.clone(),new o.Vector3(5,6.5,5)));const ko=new o.Color(rr[Math.floor(f()*rr.length)]);s.push(ko);const mo=De+k*9.5-u*5,Jt=ke+_*9.5-A*5,[jt]=he(mo,Jt,1.8,1.8);d.push(new o.Matrix4().compose(new o.Vector3(mo,jt-1.5,Jt),h.clone(),new o.Vector3(3.6,Qt+14-jt,3.6))),b.push(new o.Color(15786692)),z.push(new o.Matrix4().compose(new o.Vector3(mo,Qt+12.5,Jt),h.clone(),new o.Vector3(1.9,3.2,1.9))),s.push(ko),[[0,0],[1,0],[0,1],[1,1]].forEach(([ft,no])=>L.add($+ft+","+(j+no))),oe+=4;continue}if(L.add($+","+j),f()<.16+.5*o.MathUtils.clamp((He-50)/(l-50),0,1))continue;const xt=2+(f()<.45?1:0)+(f()<.12?1:0),yt=q*(.62+f()*.3),at=te*(.6+f()*.3);if(!p(De,ke,yt,at,Qe))continue;const[Ro,fa]=he(De,ke,yt/2,at/2),ao=fa+xt*3.2+.6;d.push(new o.Matrix4().compose(new o.Vector3(De,Ro-1.5,ke),h.clone(),new o.Vector3(yt,ao-Ro+1.5,at))),b.push(new o.Color(sr[Math.floor(f()*sr.length)]).multiplyScalar(.92+f()*.12)),oe++}const re=new o.InstancedMesh(Xr,Zr,d.length);if(d.forEach(($,j)=>{re.setMatrixAt(j,$),re.setColorAt(j,b[j])}),re.receiveShadow=!0,t.add(re),z.length){const $=new o.InstancedMesh(_0,V0,z.length);z.forEach((j,J)=>{$.setMatrixAt(J,j),$.setColorAt(J,s[J])}),t.add($)}}await la(Fa,{n:430,cx:-350,cz:270,rx:170,rz:140,seed:77});await wt();await la(Fa,{n:150,cx:-560,cz:-60,rx:80,rz:160,seed:78,size:.9});await wt();await la(Pa,{n:360,cx:-660,cz:220,rx:190,rz:210,seed:79});await wt();await la(Pa,{n:120,cx:-500,cz:-300,rx:120,rz:120,seed:80,size:.9});await wt();await la(on,{n:260,cx:-470,cz:-160,rx:150,rz:150,seed:81});await wt();await la(an,{n:140,cx:-500,cz:80,rx:200,rz:120,seed:82,size:1.2});await wt();Va.traverse(t=>t.layers.set(Vn));const F0=new o.PMREMGenerator(Ue);(function(){const e=new o.Scene,a=new o.Mesh(new o.SphereGeometry(5e3,32,16),Er);e.add(a);const n=new o.Mesh(new o.PlaneGeometry(2e4,2e4).rotateX(-Math.PI/2),new o.MeshBasicMaterial({color:new o.Color(.02,.09,.15)}));n.position.y=-40;const r=new o.Mesh(new o.BoxGeometry(20,300,4e3),new o.MeshBasicMaterial({color:new o.Color(.28,.27,.22)}));r.position.set(-40,100,0);const c=new o.Mesh(new o.PlaneGeometry(14,4e3).rotateX(-Math.PI/2),new o.MeshBasicMaterial({color:new o.Color(.05,.05,.05)}));c.position.y=-1,e.add(n,r,c);const l=F0.fromScene(e,.01,.1,2e4);$e.environment=l.texture})();let Io=null;const P0={svj:"Lamborghini Aventador SVJ",f40:"Ferrari F40"},Ba={},T0={f40:[0,-.05,.58],svj:[0,-.02,.25]},U0=new o.MeshBasicMaterial({colorWrite:!1,depthWrite:!1}),Wo=new o.Group;$e.add(Wo);let Te=null;function D0(t){const n=document.createElement("canvas");n.width=128,n.height=256;const r=n.getContext("2d"),c=(x,g,p,f,v)=>{r.save(),r.translate(x,g),r.scale(p,f);const d=r.createRadialGradient(0,0,0,0,0,1);d.addColorStop(0,`rgba(0,0,0,${v})`),d.addColorStop(.5,`rgba(0,0,0,${v*.5})`),d.addColorStop(1,"rgba(0,0,0,0)"),r.fillStyle=d,r.beginPath(),r.arc(0,0,1,0,Math.PI*2),r.fill(),r.restore()};c(128/2,256/2,128*.5,256*.5,.5),c(128/2,256/2,128*.34,256*.4,.62),t.forEach(([x,g])=>c(x*128,g*256,128*.16,256*.085,.7));const l=new o.CanvasTexture(n);return l.colorSpace=o.SRGBColorSpace,l}const oa=new o.Mesh(new o.PlaneGeometry(1,1).rotateX(-Math.PI/2),new o.MeshBasicMaterial({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));oa.renderOrder=1;Wo.add(oa);const xa={uCarInv:{value:new o.Matrix4},uWh:{value:[new o.Vector3,new o.Vector3,new o.Vector3,new o.Vector3]},uWR:{value:.34},uCarY:{value:new o.Vector2(0,1.2)}};function L0(t){if(!t||t.userData.carAO||!t.isMeshStandardMaterial)return;t.userData.carAO=!0;const e=t.onBeforeCompile;t.onBeforeCompile=(n,r)=>{e&&e(n,r),Object.assign(n.uniforms,xa),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
uniform mat4 uCarInv;
varying vec3 vCarP;
varying vec3 vCarN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vCarP = (uCarInv * modelMatrix * vec4(transformed, 1.0)).xyz;
        vCarN = mat3(uCarInv) * mat3(modelMatrix) * objectNormal;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
        uniform vec3 uWh[4]; uniform float uWR; uniform vec2 uCarY;
        varying vec3 vCarP; varying vec3 vCarN;
        float carAmbient(vec3 p, vec3 n) {
          float ao = 1.0;
          float h = p.y - uCarY.x;
          // low panels sit in the shade of the car and the dark road
          ao *= mix(0.36, 1.0, smoothstep(0.03, 0.5, h));
          // anything facing down sees only the road
          ao *= mix(1.0, 0.28, smoothstep(0.0, -0.8, n.y));
          // wheel arches: the hollow above each wheel, and the shading round its lip
          for (int i = 0; i < 4; i++) {
            vec3 d = p - uWh[i];
            float r = length(d.yz) / uWR;
            float lat = smoothstep(0.75, 0.25, abs(d.x));
            float inside = smoothstep(1.18, 0.9, r) * smoothstep(-0.55, 0.15, d.y / uWR);
            float lip = smoothstep(1.9, 1.15, r);
            ao *= 1.0 - lat * (0.62 * inside + 0.3 * lip);
          }
          return clamp(ao, 0.16, 1.0);
        }`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
        {
          float cao = carAmbient(vCarP, normalize(vCarN));
          reflectedLight.indirectDiffuse *= cao;
          reflectedLight.indirectSpecular *= mix(1.0, cao, 0.85);
          reflectedLight.directDiffuse *= mix(1.0, cao, 0.6);
          reflectedLight.directSpecular *= mix(1.0, cao, 0.5);
          #ifdef USE_CLEARCOAT
          clearcoatSpecularIndirect *= mix(1.0, cao, 0.85);
          #endif
        }`)};const a=t.customProgramCacheKey;t.customProgramCacheKey=()=>"carAO"+(a?a.call(t):"")}async function N0(t){if(Ba[t])return Ba[t];const[e,a]=await Promise.all([tr.loadAsync(ra(`models/${t}.glb`)),tr.loadAsync(ra(`models/${t}.lod2.glb`))]),n=e.scene,r=Io.paint_materials[t],c=[],l=Ss(n);n.traverse(M=>{if(!M.isMesh)return;M.castShadow=!0,M.receiveShadow=!0;const A=(Array.isArray(M.material)?M.material:[M.material]).map(k=>{if(k.envMapIntensity=1.1,k.transmission>0&&(k.transmission=0,k.transparent=!0,k.opacity=.25),k.transparent&&(k.depthWrite=!1),k.name===r){let _=c.find(O=>O.userData.src===k);return _||(_=new o.MeshPhysicalMaterial,o.MeshStandardMaterial.prototype.copy.call(_,k),_.clearcoat=1,_.clearcoatRoughness=.06,_.envMapIntensity=1.25,_.vertexColors=!1,_.map=null,_.userData.src=k,c.push(_)),_}return k});M.material=Array.isArray(M.material)?A:A[0]});const x=new o.Box3().setFromObject(n);let g=0;n.traverse(M=>{if(!M.isMesh||/^wheel_/.test(M.name))return;const u=M.geometry.attributes.position,A=new o.Vector3;M.updateWorldMatrix(!0,!1);for(let k=0;k<u.count;k+=5)A.fromBufferAttribute(u,k).applyMatrix4(M.matrixWorld),Math.abs(A.z)<1.1&&Math.abs(A.x)<.4&&(g=Math.max(g,A.y))});let p=0,f=0;n.traverse(M=>{if(!M.isMesh||/^wheel_/.test(M.name))return;const u=M.geometry.attributes.position,A=new o.Vector3;M.updateWorldMatrix(!0,!1);for(let k=0;k<u.count;k+=7)A.fromBufferAttribute(u,k).applyMatrix4(M.matrixWorld),Math.abs(A.z)<1.1&&Math.abs(A.x)<.4&&A.y>g-.03&&(p+=A.z,f++)}),p=f?p/f:0;const v=T0[t]||[0,0,0],d=new o.Vector3(.37+v[0],g-.17+v[1],p-.12+v[2]),b=[];n.traverse(M=>{M.isMesh&&(Array.isArray(M.material)?M.material:[M.material]).forEach(u=>{u.transparent&&/glass|window/i.test(u.name)&&!b.find(A=>A.m===u)&&b.push({m:u,o:u.opacity})})});const z=l.FL?l.FL.userData.radius:.34,s=l.FL&&l.RL?Math.abs(l.FL.position.z-l.RL.position.z):2.6,h=new Map;n.traverse(M=>{M.isMesh&&!Array.isArray(M.material)&&h.set(M.material.name,M.material)}),location.search.includes("noub")||(await Hn(n,{textured:!0,paintName:r,skip:M=>zs(M)||As(M)}),await Cs(l,{textured:!0,paintName:r})),Rs(l);const y=a.scene;[...y.children].filter(M=>/^wheel_/i.test(M.name)).forEach(M=>y.remove(M)),await Hn(y,{textured:!1,lookup:h,paintName:r});const C=[];y.traverse(M=>{if(!M.isMesh)return;if(M.name==="uber:glass"){C.push(M);return}M.material=U0,M.castShadow=!0,M.receiveShadow=!1;const u=M.geometry.attributes.position,A=M.geometry.attributes.normal;for(let k=0;k<u.count;k++)u.setXYZ(k,u.getX(k)-A.getX(k)*.06,u.getY(k)-A.getY(k)*.06,u.getZ(k)-A.getZ(k)*.06);u.needsUpdate=!0,M.geometry.computeBoundingSphere()}),C.forEach(M=>M.parent.remove(M)),n.add(y);const U=[];y.traverse(M=>{M.isMesh&&U.push(M)}),n.traverse(M=>{M.isMesh&&(M.userData.shadowOnly||(y.getObjectById(M.id)||(M.castShadow=!1,M.receiveShadow=!0),y.getObjectById(M.id)||[].concat(M.material).forEach(u=>{L0(u),ka(u)})))});const E=["FL","FR","RL","RR"].map(M=>l[M]?new o.Box3().setFromObject(l[M]).getCenter(new o.Vector3):new o.Vector3(0,z,99));return Ba[t]={key:t,group:n,wheels:l,paintMats:c,eye:d,radius:z,wheelbase:s,box:x,glass:b,aoWheels:E,hitMeshes:U},Ba[t]}async function E0(t){const e=await N0(t);Te&&Wo.remove(Te.group),Te=e,Wo.add(e.group),e.aoWheels.forEach((a,n)=>xa.uWh.value[n].copy(a)),xa.uWR.value=e.radius,xa.uCarY.value.set(e.box.min.y,e.box.max.y);{const a=e.box.getSize(new o.Vector3),n=e.box.getCenter(new o.Vector3),r=a.x*1.55,c=a.z*1.3;if(!e.contact){const l=["FL","FR","RL","RR"].filter(x=>e.wheels[x]).map(x=>{const g=e.wheels[x];return[(g.position.x-n.x)/r+.5,.5+(g.position.z-n.z)/c*1]});e.contact=D0(l)}oa.material.map=e.contact,oa.material.needsUpdate=!0,oa.scale.set(r,1,c),oa.position.set(n.x,e.box.min.y+.012,n.z)}}let gt=1,Tn=55,No=Tn/3.6,Ho=40;const ho=new o.Vector3,vt=new o.Vector3,mn=new o.Vector3,Xa=new o.Vector3,nn=new o.Vector3(0,0,-1),cr=new o.Matrix4,vn=new o.Vector3,gn=new o.Vector3,Jo=new o.Vector3,ir=new o.Vector3;function es(){return(Ho%it+it)%it}const ts=new o.Vector3(0,1,0),H0=new o.Vector3;function Un(t){const e=Tn/3.6;No+=(e-No)*(1-Math.exp(-t*.8)),Ho+=gt*No*t;const a=es(),n=Te?Te.wheelbase:2.6;Lt(a+gt*n/2,Zo,.035*(1-(Zo/Wt)**2),vn),Lt(a-gt*n/2,Zo,.035*(1-(Zo/Wt)**2),gn),ho.addVectors(vn,gn).multiplyScalar(.5),vt.subVectors(vn,gn).normalize(),mn.crossVectors(vt,ts).normalize(),Xa.crossVectors(mn,vt).normalize();const r=($a(a+4)-$a(a-4))/8,c=gt*o.MathUtils.clamp(-r*No*No*.0016,-.035,.035);if(cr.makeBasis(H0.copy(mn).negate(),Xa,vt),Wo.position.copy(ho),Wo.quaternion.setFromRotationMatrix(cr),Te&&Te.wheels){Te.spin=(Te.spin||0)+No*t/(Te.radius||.34),Lt(a+gt*(3+n/2),Zo,0,Jo),Lt(a+gt*(3-n/2),Zo,0,ir),Jo.sub(ir).normalize();const l=Math.atan2(vt.z*Jo.x-vt.x*Jo.z,vt.x*Jo.x+vt.z*Jo.z),x=Math.atan(n*l/3);Te.steer=(Te.steer||0)+(x-(Te.steer||0))*(1-Math.exp(-t*6)),ws(Te.wheels,Te.spin,o.MathUtils.clamp(Te.steer,-.5,.5))}Te&&(Te.group.rotation.z=c,Te.group.updateWorldMatrix(!0,!1),xa.uCarInv.value.copy(Te.group.matrixWorld).invert()),nn.lerp(vt,1-Math.exp(-t*2.2)).normalize(),Va.position.set(ho.x,0,ho.z)}function B0(){ca.position.x=Re.position.x,ca.position.z=Re.position.z,en.position.copy(Re.position)}const I0=new o.Vector3,W0=new o.Vector3;function Rt(t,e,a=!1){const n=a?nn:vt,r=I0.crossVectors(n,ts).normalize(),c=W0.crossVectors(r,n).normalize();return e.copy(ho).addScaledVector(r,t[0]*gt).addScaledVector(c,t[1]).addScaledVector(n,t[2])}const xo=new o.Vector3,Do=new o.Vector3;let Ye=null;const bn=new o.Vector3,os=new o.Vector3;let as=45;function O0(){const t=Te?Te.eye:new o.Vector3(.37,1,-.3);return[-t.x*gt,t.y,t.z]}const Sn=new o.PointLight(16774374,0,2.6,2);Wo.add(Sn);function rn(t){Te&&(Te.glass.forEach(({m:e,o:a})=>e.opacity=t?Math.min(a,.1):a),Sn.intensity=t?.9:0,Sn.position.set(0,Te.eye.y-.3,Te.eye.z+.45))}const wn=new o.Vector3,lr=new o.Vector3,Ia=new o.Vector3,q0=new o.Vector3(0,1,0);function fr(t){return wn.crossVectors(vt,q0).normalize(),lr.crossVectors(wn,vt).normalize(),Ia.subVectors(t,ho),[Ia.dot(wn)*gt,Ia.dot(lr),Ia.dot(vt)]}const j0=21,G0=(t,e=6)=>Math.log1p(Math.exp(e*t))/e;function $0(t,e,a){const n=Math.PI/2+t/j0*Math.PI*2,r=Math.sin(n),c=5.05+.75*Math.tanh(r*2.5);return Rt([r*c,1.5+1.7*G0(r+.2),Math.cos(n)*6.2],e),Rt([0,.6,0],a),44}const K0=["drone","chase","cockpit","wheel","aerial","roadside"],ns={cockpit:.01,wheel:.02,chase:.15,drone:.25,aerial:.5,roadside:.25};let Oo={name:"drone",t:0},It=null;const qa=[["drone",12],["wheel",7],["chase",8],["aerial",10],["roadside",0],["cockpit",8]];function Y0(t,e,a){const n=Oo;switch(n.t+=t,n.name){case"chase":return Rt([Math.sin(n.t*.31)*.45,1.6,-7.4],e,!0),Rt([0,.75,4],a,!0),50;case"cockpit":{const r=O0(),c=Math.sin(n.t*1.9)*.004+Math.sin(n.t*.7)*.003;return Rt([r[0],r[1]+c,r[2]],e),Rt([r[0]*.55,r[1]-.17,r[2]+14],a),66}case"wheel":return Rt([1.55,.34,2.9],e),Rt([.85,.32,-.7],a),46;case"aerial":{const r=Math.sin(n.t/30*Math.PI*2);return Rt([17+5*r,24+2*Math.sin(n.t*.17),-26+7*r],e),Rt([-1,0,13],a),40}case"roadside":return(n.anchor===void 0||gt*(Ho-n.anchor)>30)&&(n.anchor=Ho+gt*(70+Math.random()*30),n.passes=(n.passes||0)+1,Ye=null,bo=!1),Lt(n.anchor-(Ho-es()),-4.05,1.05,e),a.copy(ho).addScaledVector(Xa,.55),o.MathUtils.clamp(9+e.distanceTo(ho)*.5,14,48);default:return $0(n.t,e,a)}}function zn(t,e){const a=Oo.name;Oo={name:t,t:0},Re.near=ns[t]||.05,Re.updateProjectionMatrix(),rn(t==="cockpit"),e==="blend"&&a!=="roadside"&&t!=="roadside"?Ye={fromL:fr(bn),lookL:fr(os),fov:as,t:0,dur:1.6,local:!0}:(Ye=null,bo=!1)}function vc(t){if(!kt){if(t==="auto"){It={i:0,t:0},zn(qa[0][0],"cut");return}K0.includes(t)&&(It=null,zn(t,"blend"))}}function X0(t){It.t+=t;const[e,a]=qa[It.i];(e==="roadside"?(Oo.passes||0)>=2:It.t>a)&&(It.i=(It.i+1)%qa.length,It.t=0,zn(qa[It.i][0],"cut"))}let wa=null,kt=null;const Za=t=>[-gt*t[0],t[1],t[2]];function Z0(t){const e=(a,n,r)=>{a[n]!==r&&(a[n]=r,(n==="map"||n==="vertexColors")&&(a.needsUpdate=!0))};if(t&&Io.paints[t]){const a=Io.paints[t];Te.paintMats.forEach(n=>{e(n,"map",null),e(n,"vertexColors",!1),n.color.setRGB(...a.color,o.LinearSRGBColorSpace),n.metalness=a.metal,n.roughness=a.rough}),Te.paint=t}else Te.paintMats.forEach(a=>{const n=a.userData.src;e(a,"map",n.map),e(a,"vertexColors",n.vertexColors),a.color.copy(n.color),a.metalness=n.metalness,a.roughness=n.roughness}),Te.paint=null}function ur(t){const e=new Set,a=r=>{r&&r.isTexture&&!r.isRenderTargetTexture&&e.add(r)},n=r=>{r&&(Array.isArray(r.value)?r.value.forEach(a):a(r.value))};return t.traverse(r=>{[].concat(r.material||[]).forEach(c=>{Object.values(c).forEach(a),c.uniforms&&Object.values(c.uniforms).forEach(n);const l=Ue.properties.get(c);l&&l.uniforms&&Object.values(l.uniforms).forEach(n)})}),$e.environment&&a($e.environment),[...e]}let hr=!1;async function Q0(){const t=Ue.getContext();await i0(),await En(Ue,ur($e)),await xs(Ue,$e,Re,$e,ot,3),await J0(),await En(Ue,ur($e)),pr||(pr=!0,await ec());const e=oo.lights,a=hr?1:e.length;hr=!0;for(let n=0;n<a;n++){await gr(t),e.forEach((r,c)=>{r.shadow.autoUpdate=!1,r.shadow.needsUpdate=c===n});try{tc()}finally{e.forEach(r=>{r.shadow.autoUpdate=!0,r.shadow.needsUpdate=!1})}wr(t)}}let dr=!1,pr=!1;async function J0(){if(dr)return;dr=!0;const t=new Set,e=new Set,a=(l,x)=>l&&l.isMaterial&&x.add(l);Nt.passes.forEach((l,x)=>{const g=x===Nt.passes.length-1?e:t;a(l.material,g),l.fsQuad&&a(l.fsQuad.material,g),l.quad&&a(l.quad.material,g);for(const p of Object.values(l))a(p,g),Array.isArray(p)&&p.forEach(f=>a(f,g))});const n=new o.OrthographicCamera(-1,1,1,-1,0,1),r=new o.PlaneGeometry(2,2),c=Ue.getRenderTarget();for(const[l,x]of[[t,Nt.renderTarget1],[e,null]]){if(!l.size)continue;const g=new o.Scene;l.forEach(f=>{const v=new o.Mesh(r,f);v.frustumCulled=!1,g.add(v)}),Ue.setRenderTarget(x);const p=Ue.compileAsync(g,n);Ue.setRenderTarget(c);try{await p}catch{}}r.dispose()}async function ec(){const t=[];$e.traverse(f=>{f.frustumCulled&&(f.isMesh||f.isPoints)&&(f.frustumCulled=!1,t.push(f))}),fo&&fo.showAll();const e=[];$e.traverse(f=>{(f.isMesh||f.isPoints)&&f.visible&&e.push(f)});const a=new o.Vector4,n=new o.Vector4;let r=!1,c=!0;const l=new Set,x=f=>{const v=f.geometry;return(v.index?v.index.count:v.attributes.position?v.attributes.position.count:0)/3*(f.count||1)},g=f=>{e.forEach(v=>v.visible=!f),f&&(a.copy(ot.viewport),n.copy(ot.scissor),r=ot.scissorTest,c=Ue.autoClear),f?(ot.viewport.set(0,0,8,8),ot.scissor.set(0,0,8,8),ot.scissorTest=!0,Ue.autoClear=!0,Re.layers.enableAll()):(ot.viewport.copy(a),ot.scissor.copy(n),ot.scissorTest=r,Ue.autoClear=c,Re.layers.set(0)),oo.lights.forEach((v,d)=>{v.shadow.autoUpdate=!f,v.shadow.needsUpdate=f&&d===0})},p=Ue.getContext();for(let f=0;f<e.length;){await gr(p),g(!0);let v=0,d=0;const b=[],z=Bn()?25e4:12e4,s=Bn()?3:2;for(;f<e.length&&(v<z&&d<s||!b.length);){const h=e[f++];b.push(h),v+=x(h);for(const y of[].concat(h.material||[]))l.has(y)||(l.add(y),d++)}b.forEach(h=>h.visible=!0),Ue.setRenderTarget(ot),Ue.render($e,Re),Ue.setRenderTarget(null),g(!1),wr(p)}t.forEach(f=>f.frustumCulled=!0),fo&&(fo.endShowAll(),fo.update(Re.position))}function tc(){const t=kt;kt=null;const e=[ot,Nt.renderTarget1,Nt.renderTarget2,na.renderTargetBright,...na.renderTargetsHorizontal||[],...na.renderTargetsVertical||[]].filter(Boolean),a=e.map(c=>[c.scissor.clone(),c.scissorTest]);e.forEach(c=>{c.scissor.set(0,0,8,8),c.scissorTest=!0});const n=Ue.getScissor(new o.Vector4),r=Ue.getScissorTest();Ue.setScissor(0,0,4,4),Ue.setScissorTest(!0);try{rs(1/60,!0)}finally{e.forEach((c,l)=>{c.scissor.copy(a[l][0]),c.scissorTest=a[l][1]}),Ue.setScissor(n),Ue.setScissorTest(r),kt=t,bo=!1}}let mr=null,ja=Promise.resolve();function Dn(t,e=null,a=1){const n=`${t}|${e}`;return ja=ja.then(async()=>{if(mr===n){gt=a;return}Io||(Io=await fetch(Rr).then(r=>r.json())),await ss,await E0(t),Z0(e),gt=a,Un(0),nn.copy(vt),await Qa(Te,1),await Qa(Te,-1),await Q0(),mr=n}).catch(r=>console.error(r)),ja}async function oc(t,e,a){return await Dn(t,e,a),gt=a,Ho=40+Math.random()*it,No=Tn/3.6,Un(0),nn.copy(vt),Oo={name:"drone",t:0},It=null,Ye=null,rn(!0),bo=!1,{eye:Te.eye.clone(),box:Te.box.clone(),enter:await Qa(Te,1),exit:await Qa(Te,-1)}}async function Qa(t,e){const a=e>0?"openL":"openR";if(t[a])return t[a];const n=t.group;n.updateWorldMatrix(!0,!0);const r=t.eye,c=.85,l=r.y-.5,x=.03,g=31,p=r.z-1.1,f=.04,v=56,d=new Uint8Array(g*v),b=new o.Matrix4().copy(n.matrixWorld).invert(),z=new o.Matrix4,s=new o.Vector3,h=new o.Vector3,y=new o.Vector3;for(const M of t.hitMeshes){M.updateWorldMatrix(!0,!1),z.multiplyMatrices(b,M.matrixWorld);const u=M.geometry.attributes.position,A=M.geometry.index,k=A?A.count:u.count;for(let _=0;_+2<k;_+=3){_%1536===0&&Tt()&&await Ut();const O=A?A.getX(_):_,q=A?A.getX(_+1):_+1,te=A?A.getX(_+2):_+2;if(s.fromBufferAttribute(u,O).applyMatrix4(z),h.fromBufferAttribute(u,q).applyMatrix4(z),y.fromBufferAttribute(u,te).applyMatrix4(z),Math.max(s.x*e,h.x*e,y.x*e)<c)continue;const Q=Math.min(s.y,h.y,y.y),m=Math.max(s.y,h.y,y.y),L=Math.min(s.z,h.z,y.z),K=Math.max(s.z,h.z,y.z),he=Math.max(0,Math.floor((Q-l)/x)),oe=Math.min(g-1,Math.ceil((m-l)/x)),re=Math.max(0,Math.floor((L-p)/f)),$=Math.min(v-1,Math.ceil((K-p)/f));if(he>oe||re>$)continue;const j=(h.z-y.z)*(s.y-y.y)+(y.y-h.y)*(s.z-y.z);for(let J=he;J<=oe;J++){const de=l+J*x;for(let ve=re;ve<=$;ve++){const De=p+ve*f;if(Math.abs(j)<1e-9){d[J*v+ve]=1;continue}const ke=((h.z-y.z)*(de-y.y)+(y.y-h.y)*(De-y.z))/j,He=((y.z-s.z)*(de-y.y)+(s.y-y.y)*(De-y.z))/j,We=1-ke-He;ke>=-.02&&He>=-.02&&We>=-.02&&(d[J*v+ve]=1)}}}}const C=[];for(let M=0;M<g;M++)for(let u=0;u<v;u++)d[M*v+u]&&C.push([l+M*x,p+u*f]);let U=null,E=-1e9;for(let M=0;M<g;M++)for(let u=0;u<v;u++){if(u===0&&Tt()&&await Ut(),d[M*v+u])continue;const A=l+M*x,k=p+u*f;let _=.3;for(const[q,te]of C){const Q=Math.hypot(A-q,k-te);Q<_&&(_=Q)}const O=Math.min(_,.2)*4-Math.abs(A-r.y)*.5-Math.abs(k-r.z)*.25;O>E&&(E=O,U={y:A,z:k,clear:_,blocked:C.length})}return t[a]=U||{y:r.y,z:r.z,clear:0}}function ac(t,e,a){kt={pos:t,look:e,fov:a},Re.near=.01,Re.updateProjectionMatrix(),rn(!0)}function gc(){const t=kt;kt=null,rn(!1),Oo={name:"drone",t:0},It=null,Re.near=.08,Re.updateProjectionMatrix(),Ye={fromL:Za(t.pos),lookL:Za(t.look),fov:t.fov,t:0,dur:3.6,local:!0}}let vr=0;function rs(t,e=!0){Sa.value+=t,Un(t);let a;if(kt?(Rt(Za(kt.pos),xo),Rt(Za(kt.look),Do),a=kt.fov):(It&&X0(t),a=Y0(t,xo,Do)),Ye&&!kt){Ye.local&&(Rt(Ye.fromL,Ye.from||(Ye.from=new o.Vector3)),Rt(Ye.lookL,Ye.look||(Ye.look=new o.Vector3))),Ye.t+=t;const r=Math.min(1,Ye.t/Ye.dur),c=r*r*r*(r*(r*6-15)+10);xo.lerpVectors(Ye.from,xo,c),Do.lerpVectors(Ye.look,Do,c),a=Ye.fov+(a-Ye.fov)*c,r>=1&&(Ye=null)}wa&&(xo.set(...wa.p),Do.set(...wa.l),a=wa.fov),kt||(Re.near=Ye?.03:ns[Oo.name]||.05);const n=!kt&&Re.aspect<.9?Math.min(80,a*(1+(.9-Re.aspect)*.9)):a;if(Re.position.copy(xo),Re.lookAt(Do),(Math.abs(Re.fov-n)>.01||Re.near!==vr)&&(Re.fov=n,Re.updateProjectionMatrix(),vr=Re.near,oo.updateFrustums()),xo.distanceToSquared(bn)>900&&(bo=!1),bn.copy(xo),os.copy(Do),as=a,!e){bo=!1;return}fo&&fo.update(Re.position),B0(),Re.updateMatrixWorld(),oo.update(),Ha.multiplyMatrices(Re.projectionMatrix,Re.matrixWorldInverse),ta.uniforms.uInvVP.value.copy(Ha).invert(),ta.uniforms.uPrevVP.value.copy(bo?Jn:Ha),ta.uniforms.uAmt.value=t>0?o.MathUtils.clamp(1/120/t,0,1.5):0,ta.uniforms.uCar.value.copy(ho).addScaledVector(Xa,.6),Jn.copy(Ha),bo=!0,sa.uniforms.uTime.value=Sa.value%100,Nt.render(t)}const wc=P0;let fo=null;const ss=Ws({L:it,SEA:qt,ROAD:Wt,point:Lt,frame:Aa,mountainH:Ma,seaH:Bt,mountainFn:m0,seaFn:v0,isMobile:Ga,world:za,csmify:ka,timeU:Sa,terrainMat:Kr,grassFadeU:jr,tFadeFree:A0,aniso:_a,SUN:Ot,densMul:[1,.7,.45,.3][Bo],houses:to.nearSpec||[]}).then(t=>{fo=t,t.setScale(Ya[Bo].grass)});$e.traverse(t=>{t.material&&[].concat(t.material).forEach(ka)});$e.traverse(t=>{t.isLight&&t.layers.enableAll()});async function xc(t,e,a){Io||(Io=await fetch(Rr).then(n=>n.json())),await ss,await Dn(t,e,a),await ja}export{K0 as cameras,_n as canvas,er as hooks,wc as names,Dn as preload,oc as prepare,gc as releaseToOrbit,vc as setCamera,ac as setManual,mc as setSize,rs as tick,xc as warm};
