import*as o from"three";import{GLTFLoader as ys}from"three/addons/loaders/GLTFLoader.js";import{DRACOLoader as Ms}from"three/addons/loaders/DRACOLoader.js";import{CSM as bs}from"three/addons/csm/CSM.js";import{EffectComposer as Ss}from"three/addons/postprocessing/EffectComposer.js";import{Pass as zs,FullScreenQuad as As}from"three/addons/postprocessing/Pass.js";import{ShaderPass as Cs}from"three/addons/postprocessing/ShaderPass.js";import{UnrealBloomPass as Rs}from"three/addons/postprocessing/UnrealBloomPass.js";import{OutputPass as ks}from"three/addons/postprocessing/OutputPass.js";import{b as Fn,y as Pn,p as _s,u as qn,c as Vs,g as Cr,a as Rr,T as Fs,d as Ps,F as Ts,r as Us,e as Gn,i as Ds,f as Ls,h as Ns,w as Bs,j as Es,k as jn,q as Hs}from"./main-MO1giT7p.js";import"three/addons/postprocessing/RenderPass.js";import"three/addons/utils/BufferGeometryUtils.js";const ho=(t,e,a)=>Math.min(a,Math.max(e,t)),mt=(t,e,a)=>{const n=ho((a-t)/(e-t),0,1);return n*n*(3-2*n)},Rt=3,Ae=320,Ut=Rt*Ae,$n=Ae/256,Xe={cypSpray:0,cypBody:1,macchia:2,oleander:3,cistus:4,broom:5,bougain:6,solid:7,agave:8};function ra(t){let e=t*48271%2147483647;return e<=0&&(e+=2147483646),()=>((e=e*16807%2147483647)-1)/2147483646}async function Is(t){const e=()=>{const s=document.createElement("canvas");return s.width=s.height=Ut,s},a=e(),n=e(),r=a.getContext("2d"),c=n.getContext("2d");c.fillStyle="#000",c.fillRect(0,0,Ut,Ut);const l={0:"#1f3a1c",1:"#17301d",2:"#4f6f34",3:"#3b6a28",4:"#5f7f48",5:"#4f8028",6:"#3b6a28",7:"#ffffff",8:"#6a8a60"};function w(s,h,y,C,U,B){s.beginPath(),s.moveTo(0,0),s.bezierCurveTo(C,-y*.25,C*.85,-y*.75,0,-y),s.bezierCurveTo(-C*.85,-y*.75,-C,-y*.25,0,0),s.closePath(),s.fillStyle=h==="a"?"#fff":U,s.fill(),B&&h==="c"&&(s.strokeStyle=B,s.lineWidth=Math.max(.6,C*.14),s.beginPath(),s.moveTo(0,-y*.04),s.lineTo(0,-y*.92),s.stroke())}const g=(s,h,y)=>{const C=s.map((U,B)=>Math.round(U+(h[B]-U)*y));return`rgb(${C[0]},${C[1]},${C[2]})`};async function d(s,h,y,C,U){const B=ra(C),M=y%Rt*Ae,u=Math.floor(y/Rt)*Ae;if(s.save(),s.beginPath(),s.rect(M+3,u+3,Ae-6,Ae-6),s.clip(),s.translate(M+Ae/2,u+Ae/2),s.scale($n,$n),U.twig&&h==="c"){s.strokeStyle="#5a4630",s.lineWidth=2;for(let A=0;A<U.twig;A++){const k=B()*6.28;s.beginPath(),s.moveTo(0,0),s.quadraticCurveTo(Math.cos(k)*50,Math.sin(k)*50,Math.cos(k+.3)*96,Math.sin(k+.3)*96),s.stroke()}}for(let A=0;A<U.n;A++){(A&15)===0&&await t();const k=A/U.n,_=Math.sqrt(B())*U.spread,O=B()*6.28;s.save(),s.translate(Math.cos(O)*_,Math.sin(O)*_),s.rotate(O+Math.PI/2+(B()<.28?Math.PI:0)+(B()-.5)*U.scatter);const q=U.len[0]+B()*(U.len[1]-U.len[0]),te=U.wid[0]+B()*(U.wid[1]-U.wid[0]),Q=ho(k*.8+B()*.4,0,1)*(U.litScale??1);if(U.needle){s.strokeStyle=h==="a"?"#fff":g(U.dark,U.light,Q),s.lineWidth=te;for(let v=0;v<U.needle;v++){const L=(v/U.needle-.5)*1.5+(B()-.5)*.2;s.beginPath(),s.moveTo(0,0),s.lineTo(Math.sin(L)*q,-Math.cos(L)*q),s.stroke()}}else w(s,h,q,te,g(U.dark,U.light,Q),U.rib?g(U.light,[255,255,220],.35):null);s.restore()}if(U.flowers)for(let A=0;A<U.flowers.n;A++){const k=Math.sqrt(B())*(U.spread*.92),_=B()*6.28,O=Math.cos(_)*k,q=Math.sin(_)*k,te=U.flowers.size*(.7+B()*.6),Q=U.flowers.cols[Math.floor(B()*U.flowers.cols.length)];if(U.flowers.round)s.fillStyle=h==="a"?"#fff":Q,s.beginPath(),s.ellipse(O,q,te,te*U.flowers.round,B()*3,0,6.28),s.fill(),h==="c"&&(s.fillStyle="rgba(255,255,255,0.22)",s.beginPath(),s.ellipse(O-te*.2,q-te*.25,te*.45,te*.3,0,0,6.28),s.fill());else{for(let v=0;v<5;v++){const L=v/5*6.28+O;s.fillStyle=h==="a"?"#fff":Q,s.beginPath(),s.arc(O+Math.cos(L)*te*.62,q+Math.sin(L)*te*.62,te*.6,0,6.28),s.fill()}h==="c"&&U.flowers.eye&&(s.fillStyle=U.flowers.eye,s.beginPath(),s.arc(O,q,te*.3,0,6.28),s.fill())}}s.restore()}const f={[Xe.cypSpray]:{n:90,spread:92,len:[24,44],wid:[2.2,3.2],needle:7,dark:[8,28,16],light:[34,68,32],scatter:2.2},[Xe.macchia]:{n:300,spread:100,len:[22,34],wid:[3.8,5.8],dark:[30,56,32],light:[100,134,76],scatter:2,twig:6},[Xe.oleander]:{n:170,spread:96,len:[32,46],wid:[5.5,8],dark:[22,54,30],light:[78,124,58],scatter:1.5,rib:!0,twig:4,flowers:{n:14,size:13,cols:["#e8588c","#f07aa4","#f7a6c0","#fff0f4"],eye:"#f6d27a"}},[Xe.cistus]:{n:200,spread:96,len:[20,30],wid:[6,9],dark:[66,92,58],light:[146,172,118],scatter:1.8,flowers:{n:20,size:11,cols:["#ffffff","#f6f1f6","#f3dce8"],eye:"#f2c230"}},[Xe.broom]:{n:230,spread:98,len:[30,48],wid:[1.7,2.4],needle:3,dark:[36,90,34],light:[112,164,60],scatter:2,flowers:{n:44,size:7.5,cols:["#f9c80e","#fbd83a","#f5b700"],round:.75}},[Xe.bougain]:{n:140,spread:96,len:[26,36],wid:[8,12],dark:[30,66,28],light:[82,130,50],scatter:1.7,twig:4,flowers:{n:64,size:10,cols:["#c2185b","#d81b78","#e640a0","#b0125a"],round:.8}}};for(const[s,h]of Object.entries(f)){const y=+s,C=y%Rt*Ae,U=Math.floor(y/Rt)*Ae;r.fillStyle=l[y],r.fillRect(C,U,Ae,Ae),y!==Xe.cypSpray&&await d(r,"c",y,4e3+y*31,{...h,n:Math.round(h.n*7),spread:182,twig:0,litScale:.62,len:h.len.map(M=>M*.4),wid:h.wid.map(M=>M*.4*(h.needle?1.5:1)),flowers:h.flowers?{...h.flowers,size:h.flowers.size*.55,n:Math.round(h.flowers.n*4.5)}:null}),await d(r,"c",y,1e3+y*17,h),await d(c,"a",y,1e3+y*17,h)}{const s=Xe.cypBody,h=s%Rt*Ae,y=Math.floor(s/Rt)*Ae,C=ra(77);r.save(),r.beginPath(),r.rect(h,y,Ae,Ae),r.clip(),r.fillStyle="#0e2216",r.fillRect(h,y,Ae,Ae);const U=(A,k,_,O,q,te)=>{for(const Q of[0,-Ae,Ae]){const v=A+Q;v<-20||v>Ae+20||(r.strokeStyle=te,r.lineWidth=q,r.lineCap="round",r.beginPath(),r.moveTo(h+v,y+k),r.quadraticCurveTo(h+v+Math.sin(O)*_*.5,y+k-Math.cos(O)*_*.5*.55,h+v+Math.sin(O)*_,y+k-Math.cos(O)*_*.55),r.stroke())}};for(let A=0;A<4200;A++){(A&63)===0&&await t();const k=Math.pow(C(),1.5),_=Math.round(10+k*46),O=Math.round(30+k*62),q=Math.round(18+k*28);U(C()*Ae,C()*Ae,7+C()*12,(C()-.5)*1.6,1.6+C()*2.2,`rgb(${_},${O},${q})`)}for(let A=0;A<260;A++)U(C()*Ae,C()*Ae,6+C()*8,(C()-.5)*1.4,1.4+C()*1.4,`rgba(${86+Math.round(C()*30)},${116+Math.round(C()*24)},50,0.75)`);for(let A=0;A<160;A++){const k=C()*Ae,_=C()*Ae,O=5+C()*12;for(const q of[0,-Ae,Ae])r.fillStyle="rgba(4,12,8,0.38)",r.beginPath(),r.ellipse(h+k+q,y+_,O*.7,O,0,0,6.28),r.fill()}r.restore(),c.fillStyle="#fff",c.fillRect(h,y,Ae,Ae);{const A=Xe.agave,k=A%Rt*Ae,_=Math.floor(A/Rt)*Ae,O=ra(91);r.fillStyle="#53734f",r.fillRect(k,_,Ae,Ae);for(let q=0;q<70;q++){const te=O()*6.2832,Q=70+O()*90,v=5+O()*6,L=O();r.fillStyle=`rgb(${Math.round(72+L*56)},${Math.round(104+L*56)},${Math.round(74+L*36)})`,r.save(),r.translate(k+Ae/2,_+Ae/2),r.rotate(te),r.beginPath(),r.moveTo(0,0),r.quadraticCurveTo(Q*.5,-v,Q,0),r.quadraticCurveTo(Q*.5,v,0,0),r.fill(),r.restore()}c.fillStyle="#fff",c.fillRect(k,_,Ae,Ae)}const B=Xe.solid,M=B%Rt*Ae,u=Math.floor(B/Rt)*Ae;r.fillStyle="#fff",r.fillRect(M,u,Ae,Ae),c.fillStyle="#fff",c.fillRect(M,u,Ae,Ae)}await t();const m=r.getImageData(0,0,Ut,Ut).data;await t();const p=c.getImageData(0,0,Ut,Ut).data,b=new Uint8Array(Ut*Ut*4);for(let s=0;s<Ut*Ut;s++)(s&32767)===0&&await t(),b[s*4]=m[s*4],b[s*4+1]=m[s*4+1],b[s*4+2]=m[s*4+2],b[s*4+3]=p[s*4];const z=new o.DataTexture(b,Ut,Ut,o.RGBAFormat);return z.colorSpace=o.SRGBColorSpace,z.generateMipmaps=!0,z.minFilter=o.LinearMipmapLinearFilter,z.magFilter=o.LinearFilter,z.wrapS=z.wrapT=o.ClampToEdgeWrapping,z.anisotropy=4,z.needsUpdate=!0,z}const Ho=t=>{const a=1/Rt,n=t%Rt*a+.012*a,r=Math.floor(t/Rt)*a+.012*a;return[n,r,a*(1-2*.012),a*(1-2*.012)]},Ze=(t,e,a)=>new o.Vector3(t,e,a),Ha=new o.Vector3,wn=new o.Vector3,xn=new o.Vector3,Ws=1,Os=.8,qs=.55;class Tn{constructor(){this.P=[],this.N=[],this.UV=[],this.C=[],this.W=[],this.I=[]}vert(e,a,n,r,c,l){return this.P.push(e.x,e.y,e.z),this.N.push(a.x,a.y,a.z),this.UV.push(n[0],n[1]),this.C.push(r[0],r[1],r[2]),this.W.push(c,l),this.P.length/3-1}quad(e,a,n,r,c,l,w,g,d){const f=this.P.length/3;[e,a,n,r].forEach(s=>{this.P.push(s.x,s.y,s.z),this.N.push(c.x,c.y,c.z),this.C.push(w[0],w[1],w[2]),this.W.push(g,d)});const[m,p,b,z]=l;this.UV.push(m,p,m+b,p,m,p+z,m+b,p+z),this.I.push(f,f+1,f+2,f+1,f+3,f+2)}geo(){const e=new o.BufferGeometry;return e.setAttribute("position",new o.Float32BufferAttribute(this.P,3)),e.setAttribute("normal",new o.Float32BufferAttribute(this.N,3)),e.setAttribute("uv",new o.Float32BufferAttribute(this.UV,2)),e.setAttribute("color",new o.Float32BufferAttribute(this.C,3)),e.setAttribute("aW",new o.Float32BufferAttribute(this.W,2)),e.setIndex(this.I),e.computeBoundingSphere(),e}}function kr(t,e,a,n,r,c,l,w,g,d){xn.set(0,1,0),Math.abs(a.y)>.92&&xn.set(1,0,0),Ha.crossVectors(xn,a).normalize(),wn.crossVectors(a,Ha);const f=Math.cos(g),m=Math.sin(g),p=Ha.clone().multiplyScalar(f).addScaledVector(wn,m),b=wn.clone().multiplyScalar(f).addScaledVector(Ha,-m);p.multiplyScalar(r/2),b.multiplyScalar(c/2);const z=e.clone().sub(p).sub(b),s=e.clone().add(p).sub(b),h=e.clone().sub(p).add(b),y=e.clone().add(p).add(b);t.quad(z,s,h,y,n,Ho(l),w,d,Ws)}function _r(t,e,a,n,r,c,l,w,g=.18){const d=[],f=[];for(let s=0;s<=e;s++){const h=[],y=Ze(0,0,0);for(let C=0;C<=a;C++){const U=n(s,C%a);h.push(U),C<a&&y.add(U)}f.push(y.multiplyScalar(1/a)),d.push(h)}const m=t.P.length/3,p=Ze(0,0,0),b=Ze(),z=Ze();for(let s=0;s<=e;s++)for(let h=0;h<=a;h++){const y=Math.max(0,s-1),C=Math.min(e,s+1),U=(h-1+a)%a,B=(h+1)%a;b.subVectors(d[C][h%a],d[y][h%a]),z.subVectors(d[s][B],d[s][U]),p.crossVectors(z,b),p.lengthSq()<1e-12&&p.set(0,1,0),p.normalize();const M=d[s][h%a],u=M.x-f[s].x,A=M.z-f[s].z;u*u+A*A<1e-8?p.set(0,1,0):p.x*u+p.z*A<0&&p.negate(),p.y+=g,p.normalize(),t.vert(M,p,r(s,h),c(s,h%a),l(s),w)}for(let s=0;s<e;s++)for(let h=0;h<a;h++){const y=m+s*(a+1)+h,C=y+1,U=y+(a+1),B=U+1;t.I.push(y,U,C,C,U,B)}}const Vr=10,Fr=.78,Pr=t=>t<.34?.82+.18*Math.sin(t/.34*Math.PI/2):Math.pow(Math.cos((t-.34)/.66*Math.PI/2),.8);function Gs(t,e){const a=ra(t),n=new Tn,r=e?10:22,c=e?8:16,l=[a()*6.28,a()*6.28,a()*6.28,a()*6.28],w=(a()-.5)*.5,g=(a()-.5)*.5,d=(m,p)=>Fr*Pr(m)*(1+.13*Math.sin(p*3+l[0]+m*8)+.09*Math.sin(p*5+l[1]-m*13)+.07*Math.sin(m*19+l[2]+p*2)+(e?0:.05*Math.sin(p*9+l[3]+m*31)))*(1+.06*(1-m)),f=(m,p)=>{const b=d(m,p);return Ze(w*m*m+Math.cos(p)*b,Vr*m,g*m*m+Math.sin(p)*b)};if(_r(n,r,c,(m,p)=>f(Math.min(1,m/r),p/c*6.2832),(m,p)=>{const b=Ho(Xe.cypBody);return[b[0]+p/c*b[2],b[1]+(1-m/r)*b[3]]},(m,p)=>{const b=m/r,z=(.5+.5*mt(0,.22,b))*(.94+.1*Math.sin(p*2.3+m*1.7+l[3]));return[z*1.04,z*1.04,z*.92]},m=>m/r,qs,.12),!e)for(let m=0;m<46;m++){const p=.07+.86*a(),b=a()*6.2832,z=f(p,b),s=Ze(Math.cos(b),.15+.5*(1-p),Math.sin(b)).normalize();z.addScaledVector(s,.14);const h=Ze(s.x*.8+(a()-.5)*.7,s.y*.8+(a()-.5)*.7,s.z*.8+(a()-.5)*.7).normalize();s.add(Ze((a()-.5)*.7,(a()-.5)*.7,(a()-.5)*.7)).normalize();const y=(.55+.45*mt(0,.3,p))*(.92+.14*a()),C=.42+a()*.3;kr(n,z,h,s,C,C*1.3,Xe.cypSpray,[y*1.02,y*1.02,y*.9],a()*6.28,p)}return n.geo()}const js=t=>Fr*Pr(t),zn=.78;function $s(t,e){const a=ra(t),n=new Tn,r=e?4:8,c=e?8:15,l=[a()*6.28,a()*6.28,a()*6.28],w=(p,b)=>1+.2*Math.sin(b*3+l[0])*Math.sin(p*2+.6)+.12*Math.sin(b*5+l[1]+p*3)+.06*Math.sin(b*8+l[2]-p*4),g=(p,b)=>{const z=p/r*1.78,s=b/c*6.2832;return{th:z,a:s,d:Ze(Math.sin(z)*Math.cos(s),Math.cos(z),Math.sin(z)*Math.sin(s))}},d=(p,b,z,s=1)=>{const h=w(p,b)*s;return Ze(z.x*h,z.y*zn*h,z.z*h)},f=Ho(Xe.macchia);_r(n,r,c,(p,b)=>{const z=g(p,b);return d(z.th,z.a,z.d,.9)},(p,b)=>{const z=g(p,b);return[f[0]+(.5+.5*z.d.x*.94)*f[2],f[1]+(.5+.5*z.d.z*.94)*f[3]]},(p,b)=>{const z=g(p,b),s=.2+.6*mt(0,.8,z.d.y),h=.93+.12*Math.sin(b*1.9+p*2.7+l[1]);return[s*h*1.05*(e?.86:1),s*h*1.04*(e?.86:1),s*h*.92*(e?.84:1)]},p=>.15+.85*(1-p/r)*.6,Os,.28);const m=e?10:54;for(let p=0;p<m;p++){const b=p>m-(e?3:20),z=b?.95+a()*.75:.1+a()*1.4,s=a()*6.2832,h=Ze(Math.sin(z)*Math.cos(s),Math.cos(z),Math.sin(z)*Math.sin(s)),y=d(z,s,h),C=Ze(h.x/1,h.y/zn,h.z/1).normalize();C.y+=.28,C.normalize(),y.addScaledVector(C,.03);const U=Ze(C.x*.7+(a()-.5)*.9,C.y*.7+(a()-.5)*.9,C.z*.7+(a()-.5)*.9).normalize();C.add(Ze((a()-.5)*.8,(a()-.5)*.8,(a()-.5)*.8)).normalize();const B=(.5+.5*mt(-.1,.75,h.y))*(.86+.28*a()),M=(e?1:b?.82:.7)*(.8+a()*.4);kr(n,y,U,C,M,M,Xe.macchia,[B*1.05,B*1.04,B*.92],a()*6.28,.3+.4*h.y)}return n.geo()}function Ks(t,e){const a=ra(t),n=new Tn,r=e?8:15,c=Ho(Xe.solid);for(let l=0;l<r;l++){const w=l/r*6.28*1.7+a()*.5,g=.25+a()*1.1,d=.9+a()*.5,f=.17+a()*.05,m=Ze(Math.cos(w),0,Math.sin(w)),p=Ze(-Math.sin(w),0,Math.cos(w)),b=e?2:4,z=[];for(let s=0;s<=b;s++){const h=s/b,y=g*(1-.7*h*h),C=d*h,U=m.clone().multiplyScalar(Math.sin(y)*C*(.7+.3*h)).add(Ze(0,Math.cos(y)*C*.9-.35*h*h*d*(g>.9?1:.3),0)),B=f*Math.sin(Math.PI*Math.min(1,h*1.15+.12))*(1-.1*h),M=[.03+.08*h,.075+.1*h,.07+.06*h],u=Ze(m.x*.5,.85,m.z*.5).normalize(),A=n.P.length/3;for(const k of[-1,1]){const _=U.clone().addScaledVector(p,B*k);n.P.push(_.x,_.y,_.z),n.N.push(u.x,u.y,u.z),n.C.push(M[0],M[1],M[2]),n.W.push(h*.5,.1),n.UV.push(c[0]+.3*c[2],c[1]+.3*c[3])}z.push(A)}for(let s=0;s<b;s++)n.I.push(z[s],z[s]+1,z[s+1],z[s]+1,z[s+1]+1,z[s+1])}return n.geo()}const Kn={cypress:{make:Gs,vars:2},bush:{make:$s,vars:1},agave:{make:Ks,vars:1}},Yn={cypress:{group:"cypress",tree:!0},macchia:{group:"bush",cell:Xe.macchia,sx:1,sy:1},oleander:{group:"bush",cell:Xe.oleander,sx:.92,sy:1.5},cistus:{group:"bush",cell:Xe.cistus,sx:.85,sy:.8},broom:{group:"bush",cell:Xe.broom,sx:.88,sy:1.35},bougain:{group:"bush",cell:Xe.bougain,sx:1.05,sy:.95},agave:{group:"agave",sx:.9,sy:.9,farGroup:"bush",farCell:Xe.agave,farSy:.5,farSx:1.1}},Ys=o.ShaderChunk.lights_physical_pars_fragment.replace("reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );",`reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
  {
    // thin leaves pass light: sun behind the foliage as seen from the camera (glow), and sun on the far side of the leaf (wrap)
    float bk = saturate( -dot( geometryViewDir, directLight.direction ) );
    float wr = saturate( -dot( geometryNormal, directLight.direction ) );
    reflectedLight.directDiffuse += directLight.color * material.diffuseColor * vec3( 1.1, 1.0, 0.45 ) * ( pow( bk, 2.2 ) * 1.5 + wr * 0.32 ) * fTrans;
  }`);function Xn(t,e,a){const n=new o.MeshStandardMaterial({map:t,vertexColors:!0,side:o.DoubleSide,roughness:e?.95:.8,metalness:0,envMapIntensity:e?.28:.45,alphaTest:.5});return e&&(n.defines={FLORA_FAR:""}),n.onBeforeCompile=r=>{r.uniforms.uTime=a.time,r.uniforms.uLod=a.lod,r.uniforms.uMax=a.max,r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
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
`+Ys).replace("#include <normal_fragment_begin>",o.ShaderChunk.normal_fragment_begin.replace("gl_FrontFacing ? 1.0 : - 1.0","1.0")).replace("#include <alphatest_fragment>",`
        { float thr = alphaTest * ( 1.0 - 0.4 * smoothstep( 25.0, 150.0, length( vViewPosition ) ) ); if ( vLeaf > 0.9 && diffuseColor.a < thr ) discard; }
        fTrans = vLeaf * smoothstep( 0.28, 0.95, vColor.g ) * 1.0;`)},n}async function Xs(t){const{L:e,SEA:a,ROAD:n,world:r,csmify:c,timeU:l,isMobile:w,DENS:g,sample:d,rng:f,vn:m,breathe:p,SUN:b,grids:z,aniso:s,copies:h,frame:y,houses:C=[]}=t,U=await Is(p);U.anisotropy=Math.min(4,s||1),await p();const B=w?[90,125]:[115,155],M=w?[200,260]:[330,430],u={time:l,lod:{value:new o.Vector2(B[0],B[1])},max:{value:new o.Vector2(M[0],M[1])}},A=Xn(U,!1,u),k=Xn(U,!0,u);c(A),c(k);const _={},O={},q={};for(const[x,j]of Object.entries(Kn)){_[x]=[],O[x]=[],q[x]=[];for(let Y=0;Y<j.vars;Y++){const F=101+Y*53+x.length*7,H=j.make(F,!1);_[x].push({near:H,far:j.make(F,!0)});const ee=H.attributes.position.array;let se=0,ie=0;for(let pe=0;pe<ee.length;pe+=3)se=Math.max(se,Math.hypot(ee[pe],ee[pe+2])),ie=Math.max(ie,ee[pe+1]);O[x].push(se),q[x].push(ie)}await p()}const te=[],Q=new o.Vector3,v=new o.Vector3,L=new o.Quaternion,K=new o.Vector3,he=new o.Vector3(0,1,0),oe=new o.Vector3,re=new o.Vector3,$=new o.Vector3,G=new o.Vector3,J=4,de=new Map,ve=(x,j)=>Math.floor(x/J)+","+Math.floor(j/J),De=(x,j,Y,F)=>{const H=Math.floor(x/J),ee=Math.floor(j/J);for(let se=-1;se<=1;se++)for(let ie=-1;ie<=1;ie++){const pe=de.get(H+se+","+(ee+ie));if(pe)for(const we of pe){const me=F&&we.tree?.82:F||we.tree?.7:.62,ne=(Y+we.r)*me;if((we.x-x)**2+(we.z-j)**2<ne*ne)return!1}}return!0},ke=C.map(x=>({x:x.x,z:x.z,c:Math.cos(x.yaw),s:Math.sin(x.yaw),hw:x.w/2,hd:x.dep/2})),Ee=(x,j,Y)=>{for(const F of ke){const H=x-F.x,ee=j-F.z,se=H*F.c-ee*F.s,ie=H*F.s+ee*F.c;if(Math.abs(se)<F.hw+Y+1.1&&Math.abs(ie)<F.hd+Y+1.1)return!0}return!1},We=1.595,ct=.3,Qe=.45,yt=12,Mt=(x,j,Y,F)=>{const H=x*Y+j*F;if(Math.abs(H)<=yt)return H;const ee=Math.sign(H)*yt;return ee+(x-Y*ee)},nt=(x,j,Y,F)=>(y(F,re,$,G),Mt(x-re.x,j-re.z,G.x,G.z)),_o=(x,j)=>{let Y=x(),F=0;for(const[H,ee]of j)if(F+=ee,Y<F)return H;return j[j.length-1][0]},ha=[["macchia",.4],["cistus",.18],["broom",.14],["oleander",.12],["agave",.1],["bougain",.06]],so=[["macchia",.46],["cistus",.16],["broom",.14],["oleander",.08],["agave",.12],["bougain",.04]];new o.Vector3(-b.x,0,-b.z).normalize();const vo=Ho(Xe.macchia),Jt={tried:0,ok:0},ft={wall:0,road:0,house:0,gap:0,slope:0};function Ht(x,j,Y,F,H,ee={}){const se=Yn[j],ie=Kn[se.group];if(Y=ho(Y,.01,x.NR-.01),F=ho(F,0,x.nc-1.01),d(x,Y,F,Q,v),Q.y<a+(se.tree?5:4))return!1;if(v.y<(ee.minNy??.4))return ft.slope++,!1;const pe=Math.floor(H()*ie.vars);let we,me,ne;se.tree?(ne=ee.sy??.6+.72*Math.pow(H(),1.2),me=(.84+.3*H())*(.92+.16*ho((ne-.6)/.72,0,1))):(we=(ee.size??1)*(.86+.36*Math.pow(H(),1.4)),me=we*se.sx,ne=we*se.sy);const ye=O[se.group][pe]*me+(se.tree?.22:.1),be=Y*x.ds,Oe=nt(Q.x,Q.z,Q.y,be),Ge=x.flip===!1;if(Ge){if(Oe-n<We+ye+ct)return ft.wall++,!1}else if(-Oe-n<Qe+ye)return ft.road++,!1;if(Ee(Q.x,Q.z,ye))return ft.house++,!1;if(!De(Q.x,Q.z,ye,!!se.tree))return ft.gap++,!1;oe.set(v.x,0,v.z).multiplyScalar(se.tree?0:.3);const i=he.clone().add(oe).normalize();L.setFromUnitVectors(he,i).multiply(new o.Quaternion().setFromAxisAngle(he,H()*6.283)),se.tree&&L.multiply(new o.Quaternion().setFromAxisAngle(Ze(1,0,0),(H()-.5)*.02)),K.set(me*(.95+H()*.1),ne,me*(.95+H()*.1));const R=Q.clone().addScaledVector(he,se.tree?-(.1+(1-v.y)*ye*.9):-(.08*ne+(1-v.y)*ye*.55)),I=new o.Matrix4().compose(R,L,K),V=.86+H()*.28,W=(H()-.5)*.08,T=new o.Color(V*(1+W),V,V*(1-W*1.4));let D=[0,0];if(se.cell!==void 0){const S=Ho(se.cell);D=[S[0]-vo[0],S[1]-vo[1]]}let N=I,P=D;if(se.farGroup){N=new o.Matrix4().compose(R,L,K.clone().multiply(Ze(se.farSx/se.sx,se.farSy/se.sy,se.farSx/se.sx)));const S=Ho(se.farCell);P=[S[0]-vo[0],S[1]-vo[1]]}te.push({mFar:N,cellFar:P,ny:v.y,type:j,group:se.group,v:pe,m:I,col:T,cell:D,s:Y*x.ds,d:x.cols[Math.round(F)],pos:R,rad:ye,G:x,fi:Y,fj:F,sxz:me,sy:ne,tree:!!se.tree,side:Ge?"s":"m"});const E=ve(Q.x,Q.z);return(de.get(E)||de.set(E,[]).get(E)).push({x:Q.x,z:Q.z,r:ye,tree:!!se.tree}),!0}const eo=(x,j)=>{const Y=x.cols;let F=0,H=Y.length-1;if(j<=Y[0])return 0;if(j>=Y[H])return H-.01;for(;H-F>1;){const ee=F+H>>1;Y[ee]<=j?F=ee:H=ee}return F+(j-Y[F])/(Y[H]-Y[F])},to=(x,j,Y,F)=>{const H=ho(Math.round(j),0,x.NR),ee=H*x.ds;y(ee,re,$,G);let se=0,ie=x.nc-1;const pe=ne=>{const ye=(H*x.nc+ne)*3;return F*Mt(x.pos[ye]-re.x,x.pos[ye+2]-re.z,G.x,G.z)-n};if(pe(se)>=Y)return 0;if(pe(ie)<=Y)return ie-.01;for(;ie-se>1;){const ne=se+ie>>1;pe(ne)<=Y?se=ne:ie=ne}const we=pe(se),me=pe(ie);return se+(Y-we)/Math.max(1e-6,me-we)},Vo=8.5,go=4.2,oo=(w?.75:1)*(.55+.45*Math.min(1,g));function Kt(x,j,Y,F,H,ee,se){const ie=x.ds;if(ee==="cypress"){const ne=1+Math.floor(Math.pow(H(),1.3)*6.5),ye=2+.9*ne,be=H()<.5?1:-1,Oe=.62+.7*H();let Ge=0;for(let i=0;i<ne;i++){const R=(i-(ne-1)/2)*(ye/Math.max(1,ne-1))+(H()-.5)*.7,I=(H()-.5)*(ne>3?2.2:1.2)+(i%2?.55:-.55)*(ne>2?1:0),V=Y+R/ie*be,W=eo(x,x.cols[Math.round(F)]+I);Ht(x,"cypress",V,W,H,{sy:ho(Oe*(.8+.4*H()),.58,1.34)})&&Ge++}return Ge}const pe=_o(H,se),we=1+Math.floor(Math.pow(H(),1.5)*(pe==="agave"?2.5:3.6));let me=0;for(let ne=0;ne<we;ne++){const ye=H()*6.28,be=ne===0?0:1.2+H()*1.3,Oe=Y+Math.cos(ye)*be/ie,Ge=eo(x,x.cols[Math.round(F)]+Math.sin(ye)*be);Ht(x,pe,Oe,Ge,H,{size:.9+.2*H()})&&me++}return me}async function ut(x,j,Y){const F=f(Y),{nc:H,NR:ee,cols:se}=x;for(let ie=0;ie<ee;ie++){for(let pe=0;pe<H-1;pe++){const we=se[pe];if(j==="m"&&we<1.2)continue;const me=ie*H+pe,ne=me*3,ye=(me+1)*3,be=(me+H)*3,Oe=x.pos[ye]-x.pos[ne],Ge=x.pos[ye+1]-x.pos[ne+1],i=x.pos[ye+2]-x.pos[ne+2],R=x.pos[be]-x.pos[ne],I=x.pos[be+1]-x.pos[ne+1],V=x.pos[be+2]-x.pos[ne+2],W=Math.hypot(Ge*V-i*I,i*R-Oe*V,Oe*I-Ge*R),T=(x.soil[me]+x.soil[me+1]+x.soil[me+H]+x.soil[me+H+1])/4;if(x.pos[ne+1]<a+4)continue;const D=x.nor[ne+1],N=mt(.3,.7,D),P=ie*x.ds,E=mt(.46,.7,m(P,we,46,34,95)*.7+.3*m(P,we,17,13,96)),S=mt(.5,.66,m(P,we,20,16,97)),X=mt(.15,.6,T);let ce,fe,le=so;if(j==="m")we<7?(ce=.011*mt(.1,.45,T)*(.35+.9*S),fe=75e-5*mt(.3,.6,T)*mt(2.6,4.2,we)*(.3+1.4*E),le=ha):we<70?(ce=(.011*X+.0015)*S*(.4+.6*N),fe=.0021*mt(.18,.5,T)*N*(.05+2.4*E)):(ce=(.007*X+.001)*S*(.4+.6*N),fe=.0014*mt(.18,.5,T)*N*(.05+2.4*E));else{const Z=mt(5,16,we);ce=.01*X*(.4+.6*Z)*S*(.4+.6*N),fe=.0017*mt(.15,.5,T)*Z*N*(.05+2.4*E)}const Se=W*ce*oo*Vo,ae=W*fe*oo*go;let ue=Math.floor(Se)+(F()<Se-Math.floor(Se)?1:0),Me=Math.floor(ae)+(F()<ae-Math.floor(ae)?1:0);for(;ue-- >0;)Kt(x,j,ie+F(),pe+F(),F,"bush",le);for(;Me-- >0;)Kt(x,j,ie+F(),pe+F(),F,"cypress",null)}ie%40===0&&await p()}}await ut(z.m,"m",31),await ut(z.s,"s",32);{const x=f(77),j=z.s,Y=(F,H)=>{let ee=-H;for(let we=0;we<5;we++){const me=(ee%e+e)%e,ne=ee-me;y(me,re,$,G);const ye=re.z-ne,be=((F-re.x)*$.x+(H-ye)*$.z)*Math.abs($.z);if(ee+=be,Math.abs(be)<.02)break}{let we=(ee%e+e)%e;if(y(we,re,$,G),Math.abs((F-re.x)*G.x+(H-(re.z-(ee-we)))*G.z)>yt){const me=Math.sign((F-re.x)*G.x+(H-(re.z-(ee-we)))*G.z);for(let ne=0;ne<6;ne++)we=(ee%e+e)%e,y(we,re,$,G),ee=-H+G.z*yt*me}}const se=(ee%e+e)%e;y(se,re,$,G);const ie=Mt(F-re.x,H-(re.z-(ee-se)),G.x,G.z)-n,pe=se/j.ds;return{fi:pe,fj:to(j,pe,ie,1)}};for(const F of C){const H=Ze(Math.cos(F.yaw),0,-Math.sin(F.yaw)),ee=Ze(Math.sin(F.yaw),0,Math.cos(F.yaw)),se=[],ie=x()<.5?1:-1;se.push({lx:ie*(F.w/2+3.7),z0:-F.dep/2-.5,z1:F.dep/2+3.5}),x()<.55&&se.push({lx:-ie*(F.w/2+4),z0:-F.dep/2,z1:F.dep/2+1.5});for(const pe of se){const we=3+Math.floor(x()*4),me=2.1+x()*.5,ne=.78+.35*x(),ye=pe.z0+x()*Math.max(0,pe.z1-pe.z0-we*me);for(let be=0;be<we;be++){const Oe=ye+be*me+(x()-.5)*.25,Ge=pe.lx+(x()-.5)*.3,i=F.x+H.x*Ge+ee.x*Oe,R=F.z+H.z*Ge+ee.z*Oe,{fi:I,fj:V}=Y(i,R);Jt.tried++;const W={...ft};if(Ht(j,"cypress",I,V,x,{sy:ho(ne*(.88+.24*x()),.6,1.3),minNy:.25}))Jt.ok++;else for(const T in ft)ft[T]!==W[T]&&(Jt[T]=(Jt[T]||0)+1)}}}}await p();const co=x=>{if(x.group==="cypress"){const Y=Vr*x.sy;return{H:Y,R:F=>F<=0||F>=Y?0:js(F/Y)*x.sxz*.92}}if(x.group==="agave")return{H:.7*x.sy,R:Y=>Y<=0||Y>=.7*x.sy?0:.95*x.sxz*Math.sqrt(Math.max(0,1-(Y/(.7*x.sy))**2))};const j=zn*1.1*x.sy;return{H:j,R:Y=>Y<=0||Y>=j?0:1.02*x.sxz*Math.sqrt(Math.max(0,1-(Y/j)**2))}},da=Math.hypot(b.x,b.z),wo=b.y;let jo=0;for(const x of te){await p();const j=x.G,{nc:Y,NR:F,cols:H,ds:ee}=j,se=co(x),ie=se.H*(da/wo)+x.rad+.6,pe=Math.floor(x.fi-ie/ee),we=Math.ceil(x.fi+ie/ee),me=x.d;let ne=0,ye=Y-1;for(;ne<Y-1&&H[ne+1]<me-ie;)ne++;for(;ye>0&&H[ye-1]>me+ie;)ye--;const be=x.pos.x,Oe=x.pos.z,Ge=x.pos.y+.1,i=x.group==="cypress"?.92:x.group==="agave"?.7:.85,R=1.45*x.rad;for(let I=pe;I<=we;I++){(I&7)===0&&await p();const V=Math.floor(I/F),W=I-V*F;for(let T=ne;T<=ye;T++){const D=(W*Y+T)*3,N=j.pos[D],P=j.pos[D+1],E=j.pos[D+2]-V*e,S=N-be,X=E-Oe,ce=Math.hypot(S,X);if(ce>ie)continue;if(ce<R&&Math.abs(P-Ge)<.7+x.rad*.5){const Z=1-ce/R,ze=1-.6*Z*Z*(x.group==="cypress"?.8:1);j.col[D]*=ze,j.col[D+1]*=ze,j.col[D+2]*=ze}const fe=(x.group==="cypress"?2.2:1.9)*x.rad+.3;if(j.sky&&ce<fe&&Math.abs(P-Ge)<1.2+x.rad){const Z=1-ce/fe;j.sky[W*Y+T]*=1-.7*Z*Z}const le=P-Ge,Se=Math.max(.02,-le/wo),ae=(se.H-le)/wo;if(ae<=Se)continue;let ue=0;const Me=9;for(let Z=0;Z<Me;Z++){const ze=Se+(ae-Se)*((Z+.5)/Me),Le=le+wo*ze,pt=se.R(Le);if(pt<=0)continue;const Yt=N+b.x*ze-be,It=E+b.z*ze-Oe,Xt=Math.hypot(Yt,It);if(ue=Math.max(ue,ho((pt-Xt)/(.4*pt+.08),0,1)),ue>=1)break}if(ue>0){const Z=1-i*ue;j.sun[W*Y+T]*=Z,jo++}}}}for(const x of[z.m,z.s]){const{nc:j,NR:Y}=x;for(let F=0;F<j;F++){const H=F*3,ee=(Y*j+F)*3;x.col[ee]=x.col[H],x.col[ee+1]=x.col[H+1],x.col[ee+2]=x.col[H+2],x.sun[Y*j+F]=x.sun[F],x.sky&&(x.sky[Y*j+F]=x.sky[F])}}await p();const pa=165,ma=64,hn=90,va=180,Na=(x,j)=>j?x<28?0:1:x<50?0:x<pa?1:2,$o=new Map,io=(x,j)=>{($o.get(x)||$o.set(x,[]).get(x)).push(j)};for(const x of te){const j=(x.s%e+e)%e,Y=Na(x.d,!1);io("f|"+Math.floor(j/(Y===2?va:hn))+"|"+Y+"|"+(Yn[x.type].farGroup||x.group),x),x.d<pa&&io("n|"+Math.floor(j/ma)+"|"+Na(x.d,!0)+"|"+x.group,x)}const xo=[],Ba=(x,j)=>{const Y=f(j);for(let F=x.length-1;F>0;F--){const H=Math.floor(Y()*(F+1));[x[F],x[H]]=[x[H],x[F]]}};let Ea=0;for(const[x,j]of $o){const[Y,F,,H]=x.split("|"),ee=Y==="n";Ba(j,7+Ea++);const se=new Map;for(const ie of j){const pe=ee?ie.v:0;(se.get(pe)||se.set(pe,[]).get(pe)).push(ie)}for(const[ie,pe]of se){const me=_[H][ie][ee?"near":"far"].clone();me.setAttribute("aCell",new o.InstancedBufferAttribute(new Float32Array(pe.flatMap(ye=>ee?ye.cell:ye.cellFar)),2));const ne=new o.InstancedMesh(me,ee?A:k,pe.length);pe.forEach((ye,be)=>{ne.setMatrixAt(be,ee?ye.m:ye.mFar),ne.setColorAt(be,ye.col)}),ne.castShadow=!1,ne.receiveShadow=!0,ne.matrixAutoUpdate=!1,ne.frustumCulled=!0,ne.computeBoundingSphere(),h.forEach(ye=>{const be=ye===h[0]?ne:new o.InstancedMesh(me,ee?A:k,pe.length);be!==ne&&(be.instanceMatrix=ne.instanceMatrix,be.instanceColor=ne.instanceColor,be.castShadow=!1,be.receiveShadow=!0,be.matrixAutoUpdate=!1,be.boundingSphere=ne.boundingSphere.clone()),be.position.z=-ye*e,be.updateMatrix(),r.add(be);const Oe=ne.boundingSphere.center.clone().applyMatrix4(be.matrix);xo.push({mesh:be,c:Oe,r:ne.boundingSphere.radius,near:ee,full:pe.length,thin:!0,group:H})})}await p()}let ga=1;function dn(x){const j=u.lod.value,Y=u.max.value;for(const F of xo){const H=x.distanceTo(F.c),ee=F.near?H-F.r<j.y:H+F.r>j.x&&H-F.r<Y.y;F.mesh.visible=ee,ee&&F.near?F.mesh.count=F.full:ee&&(F.mesh.count=Math.max(1,Math.round(F.full*(1-.35*(1-ga)))))}}function pn(x={}){const j=x.margin??0,Y=.06,F={plants:0,verts:0,violations:0,tight:0,minGapSea:1/0,minGapMountain:1/0,worst:[],rejects:{...ft}},H=new o.Vector3,ee=new o.Vector3,se=new o.Vector3;new o.Matrix4;for(const ie of te){const pe=nt(ie.pos.x,ie.pos.z,ie.pos.y,ie.s);if(Math.abs(pe)-n>8+ie.rad)continue;F.plants++;const we=_[ie.group][ie.v].near.attributes.position.array,me=ie.m.elements;let ne=0,ye=0;for(let be=0;be<we.length;be+=3){const Oe=we[be],Ge=we[be+1],i=we[be+2],R=me[0]*Oe+me[4]*Ge+me[8]*i+me[12],I=me[1]*Oe+me[5]*Ge+me[9]*i+me[13],V=me[2]*Oe+me[6]*Ge+me[10]*i+me[14];y(ie.s,H,ee,se);let W=ie.s+((R-H.x)*ee.x+(I-H.y)*ee.y+(V-H.z)*ee.z)*Math.abs(ee.z);y(W,H,ee,se);const T=(R-H.x)*se.x+(V-H.z)*se.z,D=I-H.y;if(F.verts++,T>0){const N=T-n,P=E=>N>1.165-E&&N<1.595+E&&D>.9-E&&D<1+E||N>1.2-E&&N<1.56+E&&D<.9+E&&D>-2.6||N>-E&&N<1.2+E&&D<.15+E&&D>-.5||N<E&&D<4.5;P(j)?ne++:P(Y)&&ye++,D<1&&(F.minGapSea=Math.min(F.minGapSea,N-We))}else{const N=-T-n;N<j+.02&&D<5?ne++:N<Y+.02&&D<5&&ye++,F.minGapMountain=Math.min(F.minGapMountain,N)}}ne&&(F.violations+=ne,F.worst.length<12&&F.worst.push({type:ie.type,s:+ie.s.toFixed(1),lat:+pe.toFixed(2),rad:+ie.rad.toFixed(2),bad:ne})),F.tight+=ye}return F.minGapSea=+F.minGapSea.toFixed(3),F.minGapMountain=+F.minGapMountain.toFixed(3),F}const Fo={};for(const x of te)Fo[x.type]=(Fo[x.type]||0)+1;return{update:dn,tiles:xo,plants:te,fade:u,atlas:U,checkWall:pn,setScale(x){ga=x;const j=.62+.38*x;u.lod.value.set(B[0]*j,B[1]*j),u.max.value.set(M[0]*j,M[1]*j)},showAll(){for(const x of xo)x.mesh.visible=!0},stats:{plants:te.length,tiles:xo.length,trees:te.filter(x=>x.tree).length,counts:Fo,bakedVerts:jo,rejects:ft,villaStat:Jt}}}const st=256,Zn=t=>t*t*t*(t*(t*6-15)+10);function Ia(t,e,a){let n=Math.imul(t|0,374761393)+Math.imul(e|0,668265263)+Math.imul(a|0,1274126177)|0;return n=Math.imul(n^n>>>13,1274126177),n^=n>>>16,(n>>>0)/4294967296}function uo(t,e,a,n){const r=t/st*a,c=e/st*a,l=Math.floor(r),w=Math.floor(c),g=Zn(r-l),d=Zn(c-w),f=s=>(s%a+a)%a,m=Ia(f(l),f(w),n),p=Ia(f(l+1),f(w),n),b=Ia(f(l),f(w+1),n),z=Ia(f(l+1),f(w+1),n);return m+(p-m)*g+(b-m)*d+(m-p-b+z)*g*d}const oa={r:1,g:3,b:9,warp:1},Bo={cover:.72,stretch:2.4,warp:.09,wR:.5,wG:.3,wB:.2},mo=new Uint8Array(st*st*4);let Qn=performance.now();for(let t=0;t<st;t++){performance.now()-Qn>Fn()&&(await Pn(),Qn=performance.now());for(let e=0;e<st;e++){const a=(t*st+e)*4,n=uo(e,t,3,1)*.62+uo(e,t,7,2)*.38,r=uo(e,t,6,3)*.6+uo(e,t,13,4)*.4,c=uo(e,t,11,5)*.5+uo(e,t,23,6)*.32+uo(e,t,47,7)*.18,l=uo(e,t,5,8)*.7+uo(e,t,14,9)*.3;mo[a]=Math.round(Math.min(1,Math.max(0,n))*255),mo[a+1]=Math.round(Math.min(1,Math.max(0,r))*255),mo[a+2]=Math.round(Math.min(1,Math.max(0,c))*255),mo[a+3]=Math.round(Math.min(1,Math.max(0,l))*255)}}const Ro=new o.DataTexture(mo,st,st,o.RGBAFormat);Ro.wrapS=Ro.wrapT=o.RepeatWrapping;Ro.magFilter=o.LinearFilter;Ro.minFilter=o.LinearMipmapLinearFilter;Ro.generateMipmaps=!0;Ro.colorSpace=o.NoColorSpace;Ro.needsUpdate=!0;function xa(t,e,a){const n=t*st-.5,r=e*st-.5,c=Math.floor(n),l=Math.floor(r),w=n-c,g=r-l,d=C=>(C%st+st)%st,f=d(c),m=d(c+1),p=d(l),b=d(l+1),z=mo[(p*st+f)*4+a],s=mo[(p*st+m)*4+a],h=mo[(b*st+f)*4+a],y=mo[(b*st+m)*4+a];return((z+(s-z)*w)*(1-g)+(h+(y-h)*w)*g)/255}function Zs(t,e,a){const n=Bo,r=oa,c=t+(xa(t*r.warp,e*r.warp,3)-.5)*n.warp*2,l=e+(xa(t*r.warp+.37,e*r.warp+.61,3)-.5)*n.warp*2,w=n.wR*xa(c*r.r,l*r.r,0)+n.wG*xa(c*r.g,l*r.g,1)+n.wB*xa(c*r.b,l*r.b,2),g=Math.min(1,Math.max(0,(w-.5)*n.stretch+.5));return Math.min(1,Math.max(0,a))*n.cover-g}const Qs=`
  uniform sampler2D tPatch;
  // turf potential tv: > 0 turf, < 0 rock. The same maths as turfCPU() in coast-patch.js
  float turfField(vec2 uv, float veg) {
    vec2 wp = (vec2(texture2D(tPatch, uv * ${oa.warp.toFixed(3)}).a, texture2D(tPatch, uv * ${oa.warp.toFixed(3)} + vec2(0.37, 0.61)).a) - 0.5) * ${(Bo.warp*2).toFixed(4)};
    vec2 q = uv + wp;
    float m = ${Bo.wR.toFixed(3)} * texture2D(tPatch, q * ${oa.r.toFixed(3)}).r
            + ${Bo.wG.toFixed(3)} * texture2D(tPatch, q * ${oa.g.toFixed(3)}).g
            + ${Bo.wB.toFixed(3)} * texture2D(tPatch, q * ${oa.b.toFixed(3)}).b;
    float ms = clamp((m - 0.5) * ${Bo.stretch.toFixed(3)} + 0.5, 0.0, 1.0);
    return clamp(veg, 0.0, 1.0) * ${Bo.cover.toFixed(3)} - ms;
  }
`,ao=(t,e,a)=>{const n=Math.min(1,Math.max(0,(a-t)/(e-t)));return n*n*(3-2*n)},Ct=(t,e,a)=>Math.min(a,Math.max(e,t));function Do(t,e){let a=Math.imul(t|0,374761393)+Math.imul(e|0,668265263)|0;return a=Math.imul(a^a>>>13,1274126177),a^=a>>>16,(a>>>0)/4294967296}function Zo(t){let e=t*48271%2147483647;return e<=0&&(e+=2147483646),()=>((e=e*16807%2147483647)-1)/2147483646}async function Js(t){const{L:e,SEA:a,ROAD:n,point:r,frame:c,mountainH:l,seaH:w,mountainFn:g,seaFn:d,isMobile:f,world:m,csmify:p,timeU:b,terrainMat:z,tFadeFree:s,aniso:h,SUN:y}=t,C=f?1.45:1,U=(f?.55:1)*(t.densMul??1),B=[-1,0,1],M=[-2,-1,0,1,2],u=performance.now();let A=0,k=0,_=performance.now();const O=async()=>{performance.now()-_>Fn()&&(A+=performance.now()-_,await Pn(),_=performance.now())};function q(i,R,I,V,W){const T=Math.max(1,Math.round(e/I)),D=i/e*T,N=R/V;let P=Math.floor(D);const E=Math.floor(N),S=D-P,X=N-E;P=(P%T+T)%T;const ce=(P+1)%T,fe=S*S*(3-2*S),le=X*X*(3-2*X),Se=W*7919,ae=Do(P+Se,E),ue=Do(ce+Se,E),Me=Do(P+Se,E+1),Z=Do(ce+Se,E+1);return ae+(ue-ae)*fe+(Me-ae)*le+(ae-ue-Me+Z)*fe*le}const te=Math.round(e/1.7);function Q(i,R,I,V){let W=(q(i,R,8,6,V)-.5)*1.25+(q(i,R,2.8,2.2,V+1)-.5)*.42+(q(i,R,1,.9,V+2)-.5)*.14;if(W*=.45+.55*I,I>.02){const N=(R+(q(i,0,30,1,V+3)-.5)*7)/2.2,P=Math.floor(N),E=N-P,S=.3+.7*Do(P,V+11),X=ao(0,.22,E)*(1-.35*E)*(1-ao(.78,1,E)),ce=i/e*te+Do(P,V+5)*te,fe=Math.floor(ce),le=ce-fe,Se=(Do((fe%te+te)%te,P*31+V)-.5)*.55,ae=ao(0,.09,le)*(1-ao(.91,1,le));W+=I*X*(S*1+Se*ae-(1-ae)*.15)}return W}function v(i,R,I,V){const W=i.slice();let T=R;const D=24;for(;T<I-1e-6;){let N=0,P=0;for(let X=0;X<D;X++){const ce=(X+.5)*e/D,fe=Math.max(R,T-.05);N+=Math.abs(V(ce,T+.05)-V(ce,fe))/(T+.05-fe)/D,P+=V(ce,T)/D}N*=1.25;const E=Math.abs(P);let S=(.3+.018*E+6e-4*E*E)*C;P<a-2&&(S=Math.max(S,4)),T+=Math.max(.05,S/Math.sqrt(1+N*N)),W.push(Math.min(T,I))}return W}async function L({cols:i,base:R,flip:I,uScale:V,ramp:W,seed:T}){const D=Math.round(e/(.5*C)),N=e/D,P=2,E=D+1+2*P,S=i.length,X=new Float32Array(E*S*3),ce=new Float32Array(E*S),fe=new Float32Array(E*S),le=new Float32Array(E*S*3),Se=i.map(W),ae={p:new o.Vector3,veg:0,soil:0,tint:[1,1,1]};for(let ge=0;ge<E;ge++){const Te=(ge-P)*N;for(let xe=0;xe<S;xe++){R(Te,i[xe],ae);const Re=ge*S+xe;X[Re*3]=ae.p.x,X[Re*3+1]=ae.p.y,X[Re*3+2]=ae.p.z,ce[Re]=ae.veg,fe[Re]=ae.soil,le[Re*3]=ae.tint[0],le[Re*3+1]=ae.tint[1],le[Re*3+2]=ae.tint[2]}await O()}const ue=(ge,Te)=>{for(let xe=0;xe<E;xe++){const Re=Math.max(0,xe-1),Fe=Math.min(E-1,xe+1);for(let _e=0;_e<S;_e++){const Ve=Math.max(0,_e-1),Ne=Math.min(S-1,_e+1),je=(Fe*S+_e)*3,qe=(Re*S+_e)*3,et=(xe*S+Ne)*3,Ke=(xe*S+Ve)*3,tt=ge[je]-ge[qe],He=ge[je+1]-ge[qe+1],Zt=ge[je+2]-ge[qe+2];let zt=ge[et]-ge[Ke],Ft=ge[et+1]-ge[Ke+1],Pt=ge[et+2]-ge[Ke+2];zt*zt+Ft*Ft+Pt*Pt<1e-10&&(zt=0,Ft=1,Pt=0);let ht,Tt,At;I?(ht=He*Pt-Zt*Ft,Tt=Zt*zt-tt*Pt,At=tt*Ft-He*zt):(ht=Ft*Zt-Pt*He,Tt=Pt*tt-zt*Zt,At=zt*He-Ft*tt);const fo=Math.hypot(ht,Tt,At)||1,yo=(xe*S+_e)*3;Te[yo]=ht/fo,Te[yo+1]=Tt/fo,Te[yo+2]=At/fo}}},Me=new Float32Array(X.length);ue(X,Me);const Z=new Float32Array(X.length);for(let ge=0;ge<E;ge++){const Te=(ge-P)*N;for(let xe=0;xe<S;xe++){const Re=ge*S+xe,Fe=Re*3,_e=X[Fe+1];let Ve=0;if(Se[xe]>0&&_e>a-3){const Ne=Ct(1-(ce[Re]-.3)*1.6,0,1);Ve=Q(Te,_e,Ne,T)*Se[xe]*ao(a+1,a+6,_e)}Z[Fe]=X[Fe]+Me[Fe]*Ve,Z[Fe+1]=X[Fe+1]+Me[Fe+1]*Ve,Z[Fe+2]=X[Fe+2]+Me[Fe+2]*Ve}await O()}const ze=new Float32Array(Z.length);ue(Z,ze);const Le=D+1,pt=Z.slice(P*S*3,(P+Le)*S*3),Yt=ze.slice(P*S*3,(P+Le)*S*3),It=ce.slice(P*S,(P+Le)*S),Xt=fe.slice(P*S,(P+Le)*S),rt=new Float32Array(Le*S*3),Po=new Float32Array(Le*S*2),lo=new Float32Array(E*S);let To=null;{const ge=new o.Vector3,Te=new o.Vector3,xe=new o.Vector3,Re=!I,Fe=Re?1:-1,_e=(Ve,Ne)=>{let je=Ve/N;je=(je%D+D)%D+P;const qe=Math.floor(je),et=je-qe;if(Ne<i[0])return Re?Ne>1.1?1:Ne>0?.15:-1e9:-1e9;let Ke=0,tt=S-1;if(Ne>=i[tt]){const ht=(qe*S+tt)*3+1;return Z[ht]*(1-et)+Z[ht+S*3]*et}for(;tt-Ke>1;){const ht=Ke+tt>>1;i[ht]<=Ne?Ke=ht:tt=ht}const He=(Ne-i[Ke])/(i[tt]-i[Ke]),Zt=(qe*S+Ke)*3+1,zt=(qe*S+tt)*3+1,Ft=Z[Zt]*(1-He)+Z[zt]*He,Pt=Z[Zt+S*3]*(1-He)+Z[zt+S*3]*He;return Ft*(1-et)+Pt*et};To=_e;for(let Ve=0;Ve<E;Ve++){const Ne=(Ve-P)*N;c((Ne%e+e)%e,ge,Te,xe);const je=y.dot(Te),qe=y.dot(xe)*Fe,et=y.y;for(let Ke=0;Ke<S;Ke++){const tt=Ve*S+Ke,He=tt*3,Zt=ze[He]*Te.x+ze[He+1]*Te.y+ze[He+2]*Te.z,zt=(ze[He]*xe.x+ze[He+1]*xe.y+ze[He+2]*xe.z)*Fe,Ft=Ne+Zt*.1,Pt=i[Ke]+zt*.1,ht=Z[He+1]+ze[He+1]*.1;let Tt=0,At=.35;for(let fo=0;fo<16;fo++){const yo=Ft+je*At,mn=Pt+qe*At*1,wa=ht+et*At,Uo=_e(yo,mn);if(Tt=Math.max(Tt,Ct((Uo-wa)/(.18+.1*At),0,1)),Tt>=1)break;At*=1.3}lo[tt]=1-Tt}await O()}}const Ko=new Float32Array(E*S);performance.now();const Yo=A;{const ge=new o.Vector3,Te=new o.Vector3,xe=new o.Vector3,Re=!I,Fe=Re?1:-1,_e=8,Ve=24,Ne=[];for(let qe=0;qe<_e;qe++){const et=(qe+.5)*(Math.PI*2/_e);Ne.push([Math.cos(et),Math.sin(et)])}const je=To;for(let qe=0;qe<E;qe++){const et=(qe-P)*N;c((et%e+e)%e,ge,Te,xe);for(let Ke=0;Ke<S;Ke++){const tt=qe*S+Ke,He=tt*3,Zt=ze[He],zt=Math.max(.05,ze[He+1]),Ft=ze[He+2],Pt=Z[He+1]+.05;let ht=0;for(const[Tt,At]of Ne){const fo=Te.x*Tt+xe.x*Fe*At,yo=Te.z*Tt+xe.z*Fe*At,mn=Math.hypot(fo,yo)||1,wa=-(Zt*fo+Ft*yo)/mn/zt,Uo=Ct(wa/Math.sqrt(1+wa*wa),-.95,.95);let vn=Uo,Xo=.35;for(;Xo<Ve;){const Wn=je(et+Tt*Xo,i[Ke]+At*Xo);if(Wn>-1e8){const gn=(Wn-Pt)/Xo,ws=gn/Math.sqrt(1+gn*gn),xs=1-Xo/Ve,On=Uo+(ws-Uo)*xs;On>vn&&(vn=On)}Xo*=1.32}ht+=Ct((vn-Uo)/(1-Uo),0,1)}Ko[tt]=1-ht/_e}await O()}}k+=A-Yo;const bt=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]],Je=[[2,.9,2.6,.38],[6,.8,1.15,.5],[16,.7,.5,.62]],St=(ge,Te,xe,Re)=>{let Fe=0,_e=0,Ve=0;for(const[Ne,je]of bt){const qe=ge-P+Ne*Re,et=Math.floor(qe/D),Ke=qe-et*D+P,tt=Ct(Te+je*Re,0,S-1),He=(Ke*S+tt)*3;Fe+=Z[He],_e+=Z[He+1],Ve+=Z[He+2]-et*e}return Fe=Fe/8-Z[xe],_e=_e/8-Z[xe+1],Ve=Ve/8-Z[xe+2],Fe*ze[xe]+_e*ze[xe+1]+Ve*ze[xe+2]};for(let ge=0;ge<Le;ge++){const Te=ge+P;let xe=0;for(let Re=0;Re<S;Re++){const Fe=Te*S+Re,_e=Fe*3;let Ve=1;for(const[je,,qe,et]of Je)Ve*=Ct(1-St(Te,Re,_e,je)*qe,et,1.04);Ve=Ct(Ve,.24,1.06);const Ne=(ge*S+Re)*3;if(rt[Ne]=le[_e]*Ve,rt[Ne+1]=le[_e+1]*Ve,rt[Ne+2]=le[_e+2]*Ve,Re>0){const je=(Te*S+Re-1)*3;xe+=Math.hypot(Z[_e]-Z[je],Z[_e+1]-Z[je+1],Z[_e+2]-Z[je+2])}Po[(ge*S+Re)*2]=ge*N/V,Po[(ge*S+Re)*2+1]=xe/V}await O()}return{NR:D,nc:S,ds:N,cols:i,pos:pt,nor:Yt,uv:Po,veg:It,soil:Xt,col:rt,flip:I,sun:lo.slice(P*S,(P+Le)*S),sky:Ko.slice(P*S,(P+Le)*S)}}function K(i,R,I,V=1){const{nc:W}=i,T=[];for(let ae=R;ae<I;ae+=V)T.push(ae);T.push(I);const D=T.length*W,N=new Float32Array(D*3),P=new Float32Array(D*3),E=new Float32Array(D*2),S=new Float32Array(D),X=new Float32Array(D*3),ce=new Float32Array(D),fe=new Float32Array(D);T.forEach((ae,ue)=>{const Me=ae*W,Z=ue*W;N.set(i.pos.subarray(Me*3,(Me+W)*3),Z*3),P.set(i.nor.subarray(Me*3,(Me+W)*3),Z*3),E.set(i.uv.subarray(Me*2,(Me+W)*2),Z*2),S.set(i.veg.subarray(Me,Me+W),Z),ce.set(i.sun.subarray(Me,Me+W),Z),fe.set(i.sky.subarray(Me,Me+W),Z),X.set(i.col.subarray(Me*3,(Me+W)*3),Z*3)});const le=new o.BufferGeometry;le.setAttribute("position",new o.BufferAttribute(N,3)),le.setAttribute("normal",new o.BufferAttribute(P,3)),le.setAttribute("uv",new o.BufferAttribute(E,2)),le.setAttribute("aVeg",new o.BufferAttribute(S,1)),le.setAttribute("aSun",new o.BufferAttribute(ce,1)),le.setAttribute("aSky",new o.BufferAttribute(fe,1)),le.setAttribute("color",new o.BufferAttribute(X,3));const Se=[];for(let ae=0;ae<T.length-1;ae++)for(let ue=0;ue<W-1;ue++){const Me=ae*W+ue,Z=ae*W+ue+1,ze=(ae+1)*W+ue,Le=(ae+1)*W+ue+1;i.flip?Se.push(Me,ze,Z,Z,ze,Le):Se.push(Me,Z,ze,Z,Le,ze)}return le.setIndex(Se),le.computeBoundingSphere(),le}new o.Vector3,new o.Vector3;const he=[0,0];function oe(i,R,I,V,W){const{nc:T,NR:D}=i;R=Ct(R,0,D-1e-4),I=Ct(I,0,T-1-1e-4);const N=Math.floor(R),P=Math.floor(I),E=R-N,S=I-P,X=[(1-E)*(1-S),(1-E)*S,E*(1-S),E*S],ce=[N*T+P,N*T+P+1,(N+1)*T+P,(N+1)*T+P+1];V.set(0,0,0),W.set(0,0,0);let fe=0,le=0,Se=0;for(let ae=0;ae<4;ae++){const ue=ce[ae];le+=i.uv[ue*2]*X[ae],Se+=i.uv[ue*2+1]*X[ae],V.x+=i.pos[ue*3]*X[ae],V.y+=i.pos[ue*3+1]*X[ae],V.z+=i.pos[ue*3+2]*X[ae],W.x+=i.nor[ue*3]*X[ae],W.y+=i.nor[ue*3+1]*X[ae],W.z+=i.nor[ue*3+2]*X[ae],fe+=i.veg[ue]*X[ae]}return W.normalize(),he[0]=le,he[1]=Se,fe}function re(i,R,I){const V=Ct(Math.round(R),0,i.NR),W=Ct(Math.floor(I),0,i.nc-2),T=(V*i.nc+W)*3,D=T+3;return Math.hypot(i.pos[D]-i.pos[T],i.pos[D+1]-i.pos[T+1],i.pos[D+2]-i.pos[T+2])||.3}const $=v([0,.05,.3,.45,.6,.75,.9],.9,320,l),G=v([1.55],1.9,60,w),J=await L({cols:$,base:g,flip:!0,uScale:6,seed:1,ramp:i=>ao(.3,.9,i)}),de=await L({cols:G,base:d,flip:!1,uScale:6,seed:9,ramp:i=>ao(1.6,2.5,i)}),ve=await Xs({L:e,SEA:a,ROAD:n,world:m,csmify:p,timeU:b,isMobile:f,DENS:U,sample:oe,rng:Zo,vn:q,breathe:O,SUN:y,aniso:h,copies:B,frame:c,houses:t.houses||[],grids:{m:J,s:de}}),De=Math.round(30/J.ds),ke=z;let Ee=0;const We=[1,3,6],ct=new o.MeshBasicMaterial({colorWrite:!1,depthWrite:!1}),Qe=[];for(const i of[J,de])for(let R=0;R<i.NR;R+=De){const I=Math.min(i.NR,R+De),V=We.map(W=>K(i,R,I,Math.min(W,I-R)));Ee+=V[0].index.count/3,M.forEach(W=>{const T=V.map((P,E)=>{const S=new o.Mesh(P,ke);return S.renderOrder=1,S.position.z=-W*e,S.castShadow=!1,S.receiveShadow=!0,S.matrixAutoUpdate=!1,S.updateMatrix(),S.visible=E===0,m.add(S),S}),D=new o.Mesh(V[2],ct);D.position.set(0,-.04,-W*e),D.castShadow=!0,D.receiveShadow=!1,D.matrixAutoUpdate=!1,D.updateMatrix(),m.add(D);const N=V[0].boundingSphere;Qe.push({m:T,proxy:D,c:N.center.clone().add(new o.Vector3(0,0,-W*e)),r:N.radius,lvl:0})}),await O()}const yt=[75,165],Mt=24,nt=[];function _o(i,R,I,V){nt.push({mesh:i,c:R.clone(),maxD:I,full:i.count??0,thin:V})}function ha(i){return Ct(Math.floor((-i%e+e)%e/Mt),0,Math.ceil(e/Mt)-1)}const so=Math.ceil(e/Mt),vo=i=>Ct(Math.floor((i%e+e)%e/Mt),0,so-1);function Jt(i,R,I,V=null,W=.1){const T=Zo(R),D=[],N=[],P=[],E=[],S=[],X=new o.Vector3(0,1,0);for(let fe=0;fe<i;fe++){const le=T()*Math.PI*2,Se=Math.sqrt(T())*.13,ae=Math.cos(le)*Se,ue=Math.sin(le)*Se,Me=T()<W,Z=Me?.5+T()*.3:.16+T()*.3,ze=Me?.006:.011+T()*.012,Le=T()*Math.PI*2,pt=new o.Vector3(Math.cos(Le),0,Math.sin(Le)),Yt=new o.Vector3(ae+(T()-.5)*.08,0,ue+(T()-.5)*.08).normalize(),It=Me?.12:.18+T()*.42,Xt=new o.Vector3().crossVectors(pt,X).normalize();Xt.dot(Yt)<0&&Xt.negate();const rt=Xt.clone().multiplyScalar(.45).add(X).normalize(),Po=[0,.55,1],lo=[1,.62,0],To=I>T(),Ko=To?[.36,.35,.17]:[.12,.24,.07],Yo=To?[.84,.78,.46]:[.46,.7,.24],bt=D.length/3;if(Po.forEach((Je,St)=>{const ge=ae+Yt.x*It*Z*Je*Je,Te=ue+Yt.z*It*Z*Je*Je,xe=Z*(Je-.18*It*Je*Je),Re=Ko.map((Fe,_e)=>Fe+(Yo[_e]-Fe)*Math.pow(Je,.8));if(St<2){const Fe=ze*lo[St]/2;D.push(ge-pt.x*Fe,xe,Te-pt.z*Fe,ge+pt.x*Fe,xe,Te+pt.z*Fe),N.push(rt.x,rt.y,rt.z,rt.x,rt.y,rt.z),P.push(...Re,...Re),E.push(Je,Je)}else D.push(ge,xe,Te),N.push(rt.x,rt.y,rt.z),P.push(...Re),E.push(Je)}),S.push(bt,bt+1,bt+2,bt+1,bt+3,bt+2,bt+2,bt+3,bt+4),V&&Me){const Je=ae+Yt.x*It*Z,St=ue+Yt.z*It*Z,ge=Z*(1-.18*It),Te=.014+T()*.014,xe=V[Math.floor(T()*V.length)];for(let Re=0;Re<2;Re++){const Fe=T()*Math.PI+Re*Math.PI/2,_e=Math.cos(Fe)*Te,Ve=Math.sin(Fe)*Te,Ne=D.length/3;D.push(Je-_e,ge-Te*.6,St-Ve,Je+_e,ge-Te*.6,St+Ve,Je-_e,ge+Te*.6,St-Ve,Je+_e,ge+Te*.6,St+Ve);for(let je=0;je<4;je++)N.push(0,1,0),P.push(...xe),E.push(1);S.push(Ne,Ne+1,Ne+2,Ne+1,Ne+3,Ne+2)}}}const ce=new o.BufferGeometry;return ce.setAttribute("position",new o.Float32BufferAttribute(D,3)),ce.setAttribute("normal",new o.Float32BufferAttribute(N,3)),ce.setAttribute("color",new o.Float32BufferAttribute(P,3)),ce.setAttribute("aH",new o.Float32BufferAttribute(E,1)),ce.setIndex(S),ce}const ft=[Jt(13,3,.15),Jt(9,7,.4),Jt(10,21,.25,[[1,.78,.08],[1,.85,.15],[.95,.95,.9],[.62,.48,.85]],.4)],Ht=f?36:62,eo=f?70:110,to=t.grassFadeU;to.value.set(Ht*.35,Ht);const Vo={value:new o.Vector2(eo*.55,eo)},go=`
    float fdd = length(vViewPosition);
    float fdf = smoothstep(uFade.x, uFade.y, fdd);
    if (fdf > fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))))) discard;`,oo=new o.MeshStandardMaterial({vertexColors:!0,side:o.DoubleSide,roughness:.82,metalness:0,envMapIntensity:.35});oo.onBeforeCompile=i=>{i.uniforms.uTime=b,i.uniforms.uFade=to,i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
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
`+go).replace("#include <color_fragment>",`#include <color_fragment>
        diffuseColor.rgb *= 0.65 + 0.35 * vH;
        diffuseColor.rgb *= 1.0 + 0.25 * step(0.999, vH);`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
        reflectedLight.indirectDiffuse += diffuseColor.rgb * vec3(0.3, 0.42, 0.12) * vH;`)},p(oo);const Kt=Array.from({length:so},()=>[[],[],[]]),ut=new o.Vector3,co=new o.Vector3,da=new o.Quaternion,wo=new o.Vector3,jo=new o.Vector3(0,1,0),pa=new o.Vector3,ma=new o.Vector3,hn=new o.Vector3,va=new o.Vector3,Na=ft.map(i=>{const R=i.attributes.position.array;let I=0;for(let V=0;V<R.length;V+=3)I=Math.max(I,Math.hypot(R[V],R[V+2]));return I}),$o=1.595,io={tried:0,onTurf:0,kept:0,wall:0,road:0};function xo(i,R,I,V,W){const T=Zo(V),{nc:D,NR:N,cols:P}=i,E=!W;for(let S=0;S<N;S++)for(let X=0;X<D-1;X++){const ce=P[X];if(ce<R||ce>I)continue;const fe=S*D+X,le=fe*3,Se=(fe+1)*3,ae=(fe+D)*3,ue=i.pos[Se]-i.pos[le],Me=i.pos[Se+1]-i.pos[le+1],Z=i.pos[Se+2]-i.pos[le+2],ze=i.pos[ae]-i.pos[le],Le=i.pos[ae+1]-i.pos[le+1],pt=i.pos[ae+2]-i.pos[le+2],Yt=Math.hypot(Me*pt-Z*Le,Z*ze-ue*pt,ue*Le-Me*ze),It=(i.veg[fe]+i.veg[fe+1]+i.veg[fe+D]+i.veg[fe+D+1])/4;let Xt;W&&ce<.3?Xt=0:Xt=7*ao(.22,.6,It);let rt=Yt*Xt*U,Po=Math.floor(rt)+(T()<rt-Math.floor(rt)?1:0);for(;Po-- >0;){const lo=S+T(),To=X+T(),Ko=oe(i,lo,To,ut,co);if(ut.y<a+3)continue;io.tried++;const Yo=Zs(he[0],he[1],Ko);if(Yo<.03)continue;io.onTurf++;const bt=ao(.03,.26,Yo);if(T()>.3+.7*bt)continue;const Je=T(),St=Je<.55?0:Je<.86?1:2,ge=((W&&ce<.9?.45:.7)+T()*.65)*(.55+.45*bt);c(lo*i.ds,ma,hn,va);const Te=(ut.x-ma.x)*va.x+(ut.z-ma.z)*va.z,xe=Na[St]*ge;if(E){if(Te-n<$o+xe+.05){io.wall++;continue}}else if(-Te-n<.05+xe*.85){io.road++;continue}pa.copy(jo).lerp(co,.3).normalize(),da.setFromUnitVectors(jo,pa);const Re=new o.Quaternion().setFromAxisAngle(jo,T()*Math.PI*2);da.multiply(Re),wo.set(ge,ge*(.8+T()*.5),ge),ut.addScaledVector(co,-.02);const Fe=new o.Matrix4().compose(ut,da,wo),_e=vo(lo*i.ds),Ve=T(),Ne=St===0?new o.Color(.85+Ve*.3,.9+Ve*.25,.8+Ve*.2):St===1?new o.Color(1.05+Ve*.15,.95+Ve*.1,.8):new o.Color(.95+Ve*.1,1,.9);Kt[_e][St].push([Fe,Ne,lo*i.ds]),io.kept++}}}xo(J,.3,30,11,!0),await O(),xo(de,1.55,30,12,!1),await O();function Ba(){const i={clumps:0,verts:0,violations:0,minGapSea:1/0,minGapMountain:1/0},R=new o.Vector3,I=new o.Vector3,V=new o.Vector3;for(const W of Kt)W.forEach((T,D)=>{const N=ft[D].attributes.position.array;for(const[P,,E]of T){const S=P.elements;c(E,R,I,V);const X=(S[12]-R.x)*V.x+(S[14]-R.z)*V.z;if(!(Math.abs(X)-n>3.5)){i.clumps++;for(let ce=0;ce<N.length;ce+=3){const fe=N[ce],le=N[ce+1],Se=N[ce+2],ae=S[0]*fe+S[4]*le+S[8]*Se+S[12],ue=S[1]*fe+S[5]*le+S[9]*Se+S[13],Me=S[2]*fe+S[6]*le+S[10]*Se+S[14],Z=(ae-R.x)*V.x+(Me-R.z)*V.z,ze=ue-R.y;if(i.verts++,Z>0){const Le=Z-n;(Le>1.165&&Le<1.595&&ze>.9&&ze<1||Le>1.2&&Le<1.56&&ze<.9&&ze>-2.6||Le>0&&Le<1.2&&ze<.15&&ze>-.5||Le<0&&ze<4.5)&&i.violations++,ze<1&&(i.minGapSea=Math.min(i.minGapSea,Le-$o))}else{const Le=-Z-n;Le<0&&ze<5&&i.violations++,i.minGapMountain=Math.min(i.minGapMountain,Le)}}}}});return i.minGapSea=+i.minGapSea.toFixed(3),i.minGapMountain=+i.minGapMountain.toFixed(3),i}function Ea(i,R,I,V,W,T,D){if(!I.length)return;const N=Zo(I.length*13+V);for(let S=I.length-1;S>0;S--){const X=Math.floor(N()*(S+1));[I[S],I[X]]=[I[X],I[S]]}const P=new o.InstancedMesh(i,R,I.length);I.forEach(([S,X],ce)=>{P.setMatrixAt(ce,S),X&&P.setColorAt(ce,X)}),P.position.z=-V*e,P.castShadow=!1,P.receiveShadow=!0,P.matrixAutoUpdate=!1,P.updateMatrix(),P.computeBoundingSphere(),m.add(P);const E=P.boundingSphere.center.clone().applyMatrix4(P.matrix);_o(P,E,W,T)}let ga=0;for(let i=0;i<so;i++){for(let R=0;R<3;R++){ga+=Kt[i][R].length;for(const I of B)Ea(ft[R],oo,Kt[i][R].slice(),I,Ht,!0),await O()}await O()}const dn=(()=>{const I=document.createElement("canvas");I.width=I.height=512;const V=I.getContext("2d"),W=Zo(5);function T(N,P,E){V.save(),V.translate(N,P);const S=256*.42,X=E===0?[[0,1,.55],[-.95,.62,.42],[.95,.62,.42],[-1.6,.35,.3],[1.6,.35,.3]]:E===1?[[0,1,.6],[-.9,.62,.45],[.9,.62,.45]]:E===2?[[0,.95,.62]]:[[-.25,.9,.38],[.3,.75,.34]],ce=V.createLinearGradient(0,0,0,-S*1.9);ce.addColorStop(0,"#34501d"),ce.addColorStop(.6,"#4a6d2a"),ce.addColorStop(1,"#628b38"),V.fillStyle=ce,V.beginPath(),X.forEach(([fe,le,Se])=>{const ae=Math.cos(fe*.55),ue=Math.sin(fe*.55),Me=S*Se*.8,Z=-S*le;V.moveTo(Me*ae-Z*ue,Me*ue+Z*ae),V.ellipse(-Z*ue,Z*ae,Me,S*le,fe*.55,0,Math.PI*2)}),V.fill(),V.save(),V.clip(),V.strokeStyle="rgba(170,190,120,0.55)",V.lineWidth=2.2,X.forEach(([fe,le])=>{V.save(),V.rotate(fe*.55),V.beginPath(),V.moveTo(0,0),V.quadraticCurveTo(S*.08,-S*le,0,-S*le*1.75),V.stroke(),V.restore()});for(let fe=0;fe<40;fe++)V.fillStyle=`rgba(${W()<.5?"20,35,10":"120,140,70"},${.05+W()*.08})`,V.beginPath(),V.arc((W()-.5)*S*1.6,-W()*S*1.8,3+W()*9,0,6.3),V.fill();V.restore(),V.restore()}for(let N=0;N<4;N++)T(N%2*256+256/2,Math.floor(N/2)*256+256*.96,N);const D=new o.CanvasTexture(I);return D.colorSpace=o.SRGBColorSpace,D.anisotropy=h,D})(),pn=new o.PlaneGeometry(1,1).translate(0,.5,0),Fo=new o.MeshStandardMaterial({map:dn,alphaTest:.5,alphaToCoverage:!f,side:o.DoubleSide,roughness:.48,metalness:0,envMapIntensity:.55});Fo.onBeforeCompile=i=>{i.uniforms.uTime=b,i.uniforms.uFade=Vo,i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 aCell;
uniform float uTime;`).replace("#include <uv_vertex>",`#include <uv_vertex>
vMapUv = vMapUv * 0.5 + aCell;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        #ifdef USE_INSTANCING
        vec3 lp = instanceMatrix[3].xyz;
        transformed.z += sin(uTime * 2.4 + lp.x * 3.1 + lp.z * 2.3 + lp.y * 1.7) * 0.07 * uv.y;
        #endif`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
uniform vec2 uFade;`).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
`+go).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
      reflectedLight.indirectDiffuse += diffuseColor.rgb * vec3(0.08, 0.1, 0.04);`)},p(Fo);const x=new o.MeshStandardMaterial({color:3878946,roughness:.9,side:o.DoubleSide});p(x);const j=Array.from({length:so},()=>({leaves:[],cells:[],stems:[]})),Y=new o.Vector3,F=new o.Vector3,H=new o.Vector3,ee=new o.Vector3,se=new o.Vector3(0,-1,0),ie=new o.Vector3,pe=new o.Matrix4;function we(i,R,I=1){if(i.length<3)return;const V=j[i.s!==void 0?vo(i.s):ha(i[0].p.z)],W=[];for(let T=0;T<i.length;T++){const{p:D,n:N}=i[T],P=i[Math.min(i.length-1,T+1)].p,E=i[Math.max(0,T-1)].p;Y.subVectors(P,E).normalize(),F.crossVectors(Y,N).normalize(),W.push([D.clone().addScaledVector(N,.012),F.clone(),N.clone()]);const S=1+(R()<.75?1:0)+(R()<.35?1:0);for(let X=0;X<S;X++){const ce=(.085+R()*.075)*I*(.8+.4*(1-T/i.length));ut.copy(D).addScaledVector(N,.015+R()*.05).addScaledVector(F,(R()-.5)*.16),H.copy(N).add(new o.Vector3(R()-.5,R()-.5+.25,R()-.5).multiplyScalar(.9)).normalize(),ee.copy(se).add(new o.Vector3(R()-.5,R()*.5,R()-.5).multiplyScalar(1.6)).addScaledVector(N,.6),ee.addScaledVector(H,-ee.dot(H)).normalize(),ie.crossVectors(ee,H).normalize(),pe.makeBasis(ie,ee,H).scale(wo.set(ce,ce,ce)).setPosition(ut);const fe=.95+R()*.55,le=R()<.07?new o.Color(1.35,1.2,.7):new o.Color(fe*(.92+R()*.1),fe,fe*(.85+R()*.15));V.leaves.push([pe.clone(),le]);const Se=R(),ae=Se<.45?0:Se<.8?1:Se<.92?2:3;V.cells.push(ae%2*.5,(1-Math.floor(ae/2))*.5)}}V.stems.push(W)}function me(i,R,I,V,W,T,D){const N=[];N.s=R*i.ds;let P=(D()-.5)*.5;for(let E=0;E<W;E+=.06){const S=oe(i,R,I,ut,co);if(ut.y<a+1.5||(N.push({p:ut.clone(),n:co.clone(),veg:S}),I+=V*.06/re(i,R,I),P+=(D()-.5)*.25,P*=.92,R+=P*.06/i.ds,I<0||I>i.nc-1.001||R<0||R>i.NR)||i.cols[Math.floor(I)]<T)break}return N}function ne(i,R,I){const V=Ct(Math.round(R),0,i.NR),W=i.pos[V*i.nc*3+1];for(let T=1;T<i.nc;T++)if(i.pos[(V*i.nc+T)*3+1]-W>I)return T;return i.nc-2}{const i=Zo(77),R=Math.round(72*U);for(let P=0;P<R;P++){const E=i()*J.NR,S=ne(J,E,2.5+i()*12),X=9+Math.floor(i()*10),ce=1.2+i()*2.6;for(let fe=0;fe<X;fe++){const le=me(J,E+(i()-.5)*ce/J.ds,S+(i()-.5)*4,-1,1.5+i()*7,1.15,i);we(le,i),await O()}await O()}const I=Math.round(24*U);for(let P=0;P<I;P++){const E=i()*de.NR,S=6+Math.floor(i()*7);for(let X=0;X<S;X++){const ce=me(de,E+(i()-.5)*2.4/de.ds,1+i()*2,1,2+i()*6,-1,i);we(ce,i)}}const V=new o.Vector3,W=new o.Vector3,T=new o.Vector3,D=new o.Vector3,N=new o.Vector3(0,1,0);for(let P=6;P<e;P+=10+i()*16){if(i()<.35)continue;const E=1+Math.floor(i()*3);for(let S=0;S<E;S++){let X=P+(i()-.5)*1.5;const ce=[],fe=i()<.55,le=(ue,Me,Z)=>{r(X,n+ue,Me,V),c(X,W,T,D);const ze=Z===0?N.clone():D.clone().multiplyScalar(Z);ce.push({p:V.clone(),n:ze})};let Se=(i()-.5)*.4;const ae=()=>{Se+=(i()-.5)*.2,Se*=.9,X+=Se*.06};for(let ue=-2.3+i()*1.5;ue<.9;ue+=.06)le(1.565,ue,1),ae();if(le(1.6,.95,1),fe){for(let ue=1.59;ue>1.17+(i()<.5?.2:0);ue-=.06)le(ue,1.008,0),ae();if(i()<.6)for(let ue=.98;ue>.55+i()*.3;ue-=.06)le(1.155,ue,-1),ae()}we(ce,i,.9)}}}let ye=0;for(let i=0;i<so;i++){const R=j[i];if(!R.leaves.length)continue;ye+=R.leaves.length;const I=pn.clone();I.setAttribute("aCell",new o.InstancedBufferAttribute(new Float32Array(R.cells),2));for(const N of B)Ea(I,Fo,R.leaves.slice(),N,eo,!1),await O();const V=[],W=[],T=[];R.stems.forEach(N=>{const P=V.length/3;N.forEach(([E,S,X])=>{V.push(E.x-S.x*.004,E.y-S.y*.004,E.z-S.z*.004,E.x+S.x*.004,E.y+S.y*.004,E.z+S.z*.004),W.push(X.x,X.y,X.z,X.x,X.y,X.z)});for(let E=0;E<N.length-1;E++){const S=P+E*2;T.push(S,S+1,S+2,S+1,S+3,S+2)}});const D=new o.BufferGeometry;D.setAttribute("position",new o.Float32BufferAttribute(V,3)),D.setAttribute("normal",new o.Float32BufferAttribute(W,3)),D.setIndex(T),D.computeBoundingSphere(),B.forEach(N=>{const P=new o.Mesh(D,x);P.position.z=-N*e,P.matrixAutoUpdate=!1,P.updateMatrix(),P.receiveShadow=!0,m.add(P),_o(P,D.boundingSphere.center.clone().applyMatrix4(P.matrix),f?45:70,!1)}),await O()}let be=1;function Oe(i){const R=i.fade;i.m[R.from].material=ke,i.m[R.to].material=ke,i.m[R.from].visible=R.from===i.lvl,s.push(R.a,R.b),i.fade=null}function Ge(i){ve.update(i);for(const R of Qe){const I=i.distanceTo(R.c)-R.r*.6;let V=R.lvl;if(V>0&&I<yt[V-1]-12?V--:V<2&&I>yt[V]+12&&V++,V!==R.lvl||R.first===void 0){const W=R.lvl,T=R.first===void 0;if(R.first=!0,R.lvl=V,R.m.forEach((D,N)=>{D.visible=N===V,D.castShadow=N===V&&V===2}),R.proxy.visible=V!==2,!T&&W!==V&&s.length>=2&&!R.fade){const D=s.pop(),N=s.pop();D.userData.tf.value=0,D.userData.td.value=0,N.userData.tf.value=0,N.userData.td.value=1,R.m[W].material=D,R.m[W].visible=!0,R.m[V].material=N,R.fade={from:W,to:V,a:D,b:N,t0:performance.now()}}else R.fade&&Oe(R)}if(R.fade){const W=(performance.now()-R.fade.t0)/450;W>=1?Oe(R):(R.fade.a.userData.tf.value=W,R.fade.b.userData.tf.value=W)}}for(const R of nt){const I=i.distanceTo(R.c)-(R.mesh.geometry.boundingSphere,0),V=R.maxD*be,W=I<V+34;R.mesh.visible=W,W&&R.thin&&(R.mesh.count=Math.max(1,Math.round(R.full*(1-.6*ao(.55,1.05,I/V)))))}}return{update:Ge,tiles:nt,terrain:Qe,setScale(i){be=i,ve.setScale(i),to.value.set(Ht*.35*i,Ht*i),Vo.value.set(eo*.55*i,eo*i)},showAll(){ve.showAll();for(const i of nt)i.mesh.visible=!0,i.thin&&(i.mesh.count=i.full);for(const i of Qe)i.m.forEach(R=>R.visible=!0),i.proxy.visible=!0,i.first=void 0;Qe[0]&&s.length&&(Qe[0].m[1].material=s[0])},endShowAll(){Qe[0]&&(Qe[0].m[1].material=ke)},flora:ve,checkGrass:Ba,checkAll(){return{flora:ve.checkWall(),grass:Ba()}},stats:{flora:ve.stats,grassStat:io,perTile:Kt.map(i=>i.map(R=>R.length)),wallMs:Math.round(performance.now()-u),busyMs:Math.round(A),skyMs:Math.round(k),terrainTris:Ee,grass:ga,leaves:ye,cols:[$.length,G.length]}}}const e0=t=>{let e=t;return()=>(e=e*16807%2147483647)/2147483647};async function t0(t,e){const n=()=>{const u=document.createElement("canvas");return u.width=u.height=1024,u},r=n(),c=n(),l=r.getContext("2d"),w=c.getContext("2d",{willReadFrequently:!0}),g=e0(41);l.fillStyle="#ffffff",l.fillRect(0,0,1024,1024),w.fillStyle="rgb(128,128,128)",w.fillRect(0,0,1024,1024);const d=(u,A,k,_,O,q)=>{O&&(l.fillStyle=O,l.fillRect(u,A,k,_)),q!=null&&(w.fillStyle=`rgb(${q},${q},${q})`,w.fillRect(u,A,k,_))},f=(u,A,k,_,O,q)=>{const te=k/2,Q=v=>{v.beginPath(),v.moveTo(u-te,_),v.lineTo(u-te,A+te),v.arc(u,A+te,te,Math.PI,0),v.lineTo(u+te,_),v.closePath()};O&&(Q(l),l.fillStyle=O,l.fill()),q!=null&&(Q(w),w.fillStyle=`rgb(${q},${q},${q})`,w.fill())},m=["#2e5b45","#3b6b57","#5a7f8a","#6b4a35"],p="#efe8d8",b=512;for(let u=0;u<2;u++){const A=u*b;d(0,A+478,1024,22,p,175),d(0,A+500,1024,6,"rgba(0,0,0,0.22)",90);for(let k=0;k<2;k++){const _=256+k*512,O=(u+k)%2===0,q=(u*2+k)%3!==1,te=m[Math.floor(g()*m.length)],Q=A+96,v=A+372,L=128;if(q?f(_,Q-30,L+60,v+6,"rgba(0,0,0,0.14)",null):d(_-L/2-30,Q-28,L+60,v-Q+34,"rgba(0,0,0,0.14)",null),q?f(_,Q-24,L+48,v+4,p,205):d(_-L/2-24,Q-22,L+48,v-Q+26,p,205),q?f(_,Q,L,v,"#15171b",28):d(_-L/2,Q,L,v-Q,"#15171b",28),O){d(_-L/2+6,Q+70,18,v-Q-76,"rgba(235,228,214,0.55)",60),d(_-2,Q,4,v-Q,"#2a2c30",70);for(const K of[-1,1]){const he=K<0?_-L/2-62:_+L/2+2;d(he,Q+(q?24:0),60,v-Q-(q?24:0),te,150);for(let oe=14;oe<v-Q-16;oe+=24)d(he+4,Q+(q?24:0)+oe,52,9,"rgba(0,0,0,0.28)",112),d(he+4,Q+(q?24:0)+oe+9,52,6,"rgba(255,255,255,0.10)",165);d(he-3,Q+(q?24:0),3,v-Q-(q?24:0),"rgba(0,0,0,0.3)",90)}}else{const K=q?Q+10:Q;for(const he of[-1,1]){const oe=he<0?_-L/2:_;d(oe+2,K,L/2-4,v-K,te,150);for(let re=8;re<v-K-8;re+=24)d(oe+5,K+re,L/2-10,9,"rgba(0,0,0,0.3)",112),d(oe+5,K+re+9,L/2-10,6,"rgba(255,255,255,0.10)",165)}d(_-2,K,4,v-K,"rgba(0,0,0,0.35)",80)}if(d(_-L/2-36,v+4,L+72,22,p,225),d(_-L/2-30,v+26,L+60,16,"rgba(0,0,0,0.20)",100),u===0&&k===1){d(_-L/2-56,v+38,L+112,14,p,230),d(_-L/2-52,v+52,L+104,18,"rgba(0,0,0,0.25)",95);const K=v+38-112;d(_-L/2-52,K,L+104,7,"#1c1c1e",245);for(let he=-L/2-46;he<=L/2+46;he+=34)d(_+he,K,9,112,"#1c1c1e",240);d(_-L/2-52,K+54,L+104,4,"#1c1c1e",238),d(_-L/2-52,K+8,L+104,104,"rgba(0,0,0,0.10)",null)}}}const z=l.createLinearGradient(0,940,0,1024);z.addColorStop(0,"rgba(0,0,0,0)"),z.addColorStop(1,"rgba(60,50,40,0.20)"),l.fillStyle=z,l.fillRect(0,940,1024,84);for(let u=0;u<40;u++)l.fillStyle=`rgba(70,60,50,${.025+g()*.05})`,l.fillRect(g()*1024,g()*600,3+g()*12,120+g()*380);await e();const s=w.getImageData(0,0,1024,1024).data;await e();const h=new Float32Array(1024*1024);for(let u=0;u<1024*1024;u++)h[u]=s[u*4]/255;const y=n(),C=y.getContext("2d"),U=C.createImageData(1024,1024),B=2.2;for(let u=0;u<1024;u++){(u&15)===0&&await e();const A=(u-1+1024)%1024*1024,k=(u+1)%1024*1024,_=u*1024;for(let O=0;O<1024;O++){const q=(O-1+1024)%1024,te=(O+1)%1024,Q=h[_+te]-h[_+q],v=h[k+O]-h[A+O];let L=-Q*B,K=v*B,he=1;const oe=Math.hypot(L,K,he),re=(_+O)*4;U.data[re]=(L/oe*.5+.5)*255,U.data[re+1]=(K/oe*.5+.5)*255,U.data[re+2]=(he/oe*.5+.5)*255,U.data[re+3]=255}}C.putImageData(U,0,0);const M=(u,A)=>{const k=new o.CanvasTexture(u);return k.colorSpace=A?o.SRGBColorSpace:o.NoColorSpace,k.wrapS=k.wrapT=o.RepeatWrapping,k.anisotropy=t,k};return{map:M(r,!0),normal:M(y,!1)}}function o0(){const t=[],e=[],a=[],n=[],r=(d,f,m)=>{const p=t.length/3;for(const b of d)m?(t.push(b[0]*.5,1,b[1]*.5),a.push(b[0],b[1],b[2])):(t.push(b[0],b[1],b[2]),a.push(0,0,-1)),e.push(f[0],f[1],f[2]);n.push(p,p+1,p+2,p,p+2,p+3)};[[[[-.5,0,.5],[.5,0,.5],[.5,1,.5],[-.5,1,.5]],[0,0,1]],[[[.5,0,-.5],[-.5,0,-.5],[-.5,1,-.5],[.5,1,-.5]],[0,0,-1]],[[[.5,0,.5],[.5,0,-.5],[.5,1,-.5],[.5,1,.5]],[1,0,0]],[[[-.5,0,-.5],[-.5,0,.5],[-.5,1,.5],[-.5,1,-.5]],[-1,0,0]]].forEach(([d,f])=>r(d,f,!1));const l=n.length;[[[[-1,1,0],[1,1,0],[1,1,1],[-1,1,1]],[0,0,1]],[[[1,-1,0],[-1,-1,0],[-1,-1,1],[1,-1,1]],[0,0,-1]],[[[1,1,0],[1,-1,0],[1,-1,1],[1,1,1]],[1,0,0]],[[[-1,-1,0],[-1,1,0],[-1,1,1],[-1,-1,1]],[-1,0,0]]].forEach(([d,f])=>r(d,f,!0));const g=new o.BufferGeometry;return g.setAttribute("position",new o.Float32BufferAttribute(t,3)),g.setAttribute("normal",new o.Float32BufferAttribute(e,3)),g.setAttribute("aRoof",new o.Float32BufferAttribute(a,3)),g.setIndex(n),g.addGroup(0,l,0),g.addGroup(l,n.length-l,1),g.computeBoundingSphere(),g.boundingSphere.radius+=2,g}const a0=`
attribute vec3 aRoof;
varying float vSeed;
varying float vHy;
varying float vTop;
varying vec3 vRoofUV;
varying float vFlat;`,n0=`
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
vRoofUV = vec3(0.0);`,r0=`
if (isRoofV) objectNormal = normalize(vec3(normal.x * sinA, cosA, normal.z * sinA)) * isc;`,s0=`
if (isRoofV) {
  vec2 eave = (hf + eaveOut) * aRoof.xy;
  vec2 ridge = (hf - mm) * aRoof.xy;
  vec2 xz = mix(eave, ridge, aRoof.z);
  transformed.xz = xz / isc.xz;
  transformed.y = 1.0 + (mm * tanP * aRoof.z) / isc.y;
  bool alongX = abs(normal.z) > abs(normal.x);
  vRoofUV = vec3(alongX ? xz.x : xz.y, aRoof.z * mm / max(cosA, 0.2) + (1.0 - aRoof.z) * 0.0, 1.0);
}`;function Jn(t){t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
`+a0).replace("#include <uv_vertex>",`#include <uv_vertex>
`+n0).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
`+r0).replace("#include <begin_vertex>",`#include <begin_vertex>
`+s0)}const er=`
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
}`;async function c0({aniso:t,plastN:e,breathe:a=async()=>{}}){const{map:n,normal:r}=await t0(t,a),c=new o.MeshStandardMaterial({map:n,normalMap:r,normalScale:new o.Vector2(1.5,1.5),roughness:.92,envMapIntensity:.3});c.onBeforeCompile=w=>{w.uniforms.tStucco={value:e},Jn(w),w.fragmentShader=w.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D tStucco;
`+er).replace("#include <map_fragment>",`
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
        normal = normalize(tbn * normalize(mapN));`)},c.customProgramCacheKey=()=>"villaWall";const l=new o.MeshStandardMaterial({color:16777215,roughness:.78,envMapIntensity:.3});return l.onBeforeCompile=w=>{Jn(w),w.fragmentShader=w.fragmentShader.replace("#include <common>",`#include <common>
`+er).replace("#include <color_fragment>",`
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
        }`)},l.customProgramCacheKey=()=>"villaRoof",{geo:o0(),mat:[c,l]}}const i0=t=>{let e=(t>>>0)%2147483647||1;return()=>(e=e*16807%2147483647)/2147483647},Qo=(t,e,a)=>{const n=Math.min(1,Math.max(0,(a-t)/(e-t)));return n*n*(3-2*n)},l0=(t,e,a)=>[t[0]+(e[0]-t[0])*a,t[1]+(e[1]-t[1])*a,t[2]+(e[2]-t[2])*a],Ie=(t,e)=>[t[0]*e,t[1]*e,t[2]*e];class tr{constructor(e){this.p=[],this.n=[],this.u=[],this.c=[],this.i=[],this.us=e}geometry(){const e=new o.BufferGeometry;return e.setAttribute("position",new o.Float32BufferAttribute(this.p,3)),e.setAttribute("normal",new o.Float32BufferAttribute(this.n,3)),e.setAttribute("uv",new o.Float32BufferAttribute(this.u,2)),e.setAttribute("color",new o.Float32BufferAttribute(this.c,3)),e.setIndex(this.i.length>65e3?new o.Uint32BufferAttribute(this.i,1):new o.Uint16BufferAttribute(this.i,1)),e.computeBoundingSphere(),e}}const Tr=(t,e,a,n)=>[t.x+e*t.c+n*t.s,t.y+a,t.z-e*t.s+n*t.c],Ur=(t,e,a,n)=>[e*t.c+n*t.s,a,-e*t.s+n*t.c];function vt(t,e,a,n,r){let c=a,l=Array.isArray(r[0])?r:[r,r,r,r];const w=[c[1][0]-c[0][0],c[1][1]-c[0][1],c[1][2]-c[0][2]],g=[c[2][0]-c[0][0],c[2][1]-c[0][1],c[2][2]-c[0][2]],d=[w[1]*g[2]-w[2]*g[1],w[2]*g[0]-w[0]*g[2],w[0]*g[1]-w[1]*g[0]];d[0]*n[0]+d[1]*n[1]+d[2]*n[2]<0&&(c=[c[0],c[3],c[2],c[1]],l=[l[0],l[3],l[2],l[1]]);const f=t.p.length/3,m=Ur(e,n[0],n[1],n[2]),p=Math.abs(n[0]),b=Math.abs(n[1]),z=Math.abs(n[2]);for(let s=0;s<4;s++){const h=c[s];t.p.push(...Tr(e,h[0],h[1],h[2])),t.n.push(...m);const y=b>p&&b>z?[h[0],h[2]]:p>z?[h[2],h[1]]:[h[0],h[1]];t.u.push(y[0]/t.us,y[1]/t.us),t.c.push(...l[s])}t.i.push(f,f+1,f+2,f,f+2,f+3)}function Wa(t,e,a,n,r,c,l,w,g,d=63){const f=c/2,m=l/2,p=w/2,b=a-f,z=a+f,s=n-m,h=n+m,y=r-p,C=r+p;d&1&&vt(t,e,[[z,s,y],[z,h,y],[z,h,C],[z,s,C]],[1,0,0],Ie(g,.88)),d&2&&vt(t,e,[[b,s,y],[b,h,y],[b,h,C],[b,s,C]],[-1,0,0],Ie(g,.84)),d&4&&vt(t,e,[[b,h,y],[z,h,y],[z,h,C],[b,h,C]],[0,1,0],g),d&8&&vt(t,e,[[b,s,y],[z,s,y],[z,s,C],[b,s,C]],[0,-1,0],Ie(g,.5)),d&16&&vt(t,e,[[b,s,C],[z,s,C],[z,h,C],[b,h,C]],[0,0,1],Ie(g,.95)),d&32&&vt(t,e,[[b,s,y],[z,s,y],[z,h,y],[b,h,y]],[0,0,-1],Ie(g,.9))}const f0=t=>[0,1,2.5,t-1.1,t];function u0(t,e,a){const n=i0(a.seed*7919+13),{w:r,dep:c,ht:l,plinth:w,tint:g}=a,d={x:a.x,y:a.y,z:a.z,c:Math.cos(a.yaw),s:Math.sin(a.yaw)},f=Math.max(2,Math.round(l/2.8)),m=l/f,p=[.86,.82,.72],b=[.05,.05,.055],z=[.022,.028,.038],s=[.86,.84,.78],h=[[.14,.33,.24],[.18,.38,.3],[.28,.42,.5],[.34,.2,.12],[.12,.27,.2]],y=h[Math.floor(n()*h.length)],C=u=>Ie(g,(.62+.38*Qo(0,2.6,u))*(1-.2*Qo(l-1.2,l,u)));{const u=r/2+.3,A=c/2+.3,k=L=>Ie(l0([.66,.62,.54],[.8,.76,.67],Qo(-w,0,L)),(.5+.5*Qo(-w,-w+3.5,L))*(.72+.28*Qo(0,-1,L))),_=[-w,-w+1.2,-w+3.5,Math.min(-1.3,-w+7),-1,0].filter((L,K,he)=>K===0||L>he[K-1]+.05),O=(L,K,he,oe,re)=>{for(let $=0;$+1<_.length;$++){const G=re==="z"?[[K,_[$],oe],[he,_[$],oe],[he,_[$+1],oe],[K,_[$+1],oe]]:[[oe,_[$],K],[oe,_[$],he],[oe,_[$+1],he],[oe,_[$+1],K]];vt(e,d,G,L,[k(_[$]),k(_[$]),k(_[$+1]),k(_[$+1])])}};O([0,0,1],-u,u,A,"z"),O([0,0,-1],-u,u,-A,"z"),O([1,0,0],-A,A,u,"x"),O([-1,0,0],-A,A,-u,"x"),Wa(e,d,0,-.11,0,u*2+.26,.22,A*2+.26,[.88,.85,.77],55);const q=(L,K,he,oe)=>{const re=L-he/2,$=L+he/2,G=K-oe/2,J=K+oe/2,de=[[re,J,$,J,[0,0,1]],[re,G,$,G,[0,0,-1]],[$,G,$,J,[1,0,0]],[re,G,re,J,[-1,0,0]]];for(const[ve,De,ke,Ee,We]of de)for(let ct=0;ct+1<_.length;ct++){const Qe=Ie(k(_[ct]),1.1),yt=Ie(k(_[ct+1]),1.1);vt(e,d,[[ve,_[ct],De],[ke,_[ct],Ee],[ke,_[ct+1],Ee],[ve,_[ct+1],De]],We,[Qe,Qe,yt,yt])}},te=Math.max(2,Math.round(r/2.9)+1),Q=[];for(let L=0;L<te;L++){const K=-u+.25+(2*u-.5)*L/(te-1);Q.push(K),q(K,A+.11,.5,.22)}const v=Math.max(2,Math.round(c/2.9)+1);for(let L=0;L<v;L++){const K=-A+.25+(2*A-.5)*L/(v-1);q(u+.11,K,.22,.5),q(-u-.11,K,.22,.5)}for(let L=0;L+1<Q.length;L++){const K=Q[L+1]-Q[L]-.5,he=Math.min(K-.5,2.1);if(he<.8)continue;const oe=(Q[L]+Q[L+1])/2;for(let re=0;;re++){const $=-.75-re*3.5,G=$-2.7;if(G<-w+.9)break;const J=he/2,de=$-J,ve=A+.015,De=Ee=>Ie([.2,.185,.165],.6+.4*Qo(G,$,Ee));vt(e,d,[[oe-J,G,ve],[oe+J,G,ve],[oe+J,de,ve],[oe-J,de,ve]],[0,0,1],[De(G),De(G),De(de),De(de)]);const ke=8;for(let Ee=0;Ee<ke;Ee++){const We=Math.PI*Ee/ke,ct=Math.PI*(Ee+1)/ke,Qe=e.p.length/3,yt=[[oe,de,ve],[oe+Math.cos(We)*J,de+Math.sin(We)*J,ve],[oe+Math.cos(ct)*J,de+Math.sin(ct)*J,ve]],Mt=Ur(d,0,0,1);for(const nt of yt)e.p.push(...Tr(d,nt[0],nt[1],nt[2])),e.n.push(...Mt),e.u.push(nt[0]/e.us,nt[1]/e.us),e.c.push(...De(nt[1]));e.i.push(Qe,Qe+1,Qe+2)}Wa(e,d,oe-J-.05,(G+de)/2,ve+.03,.1,de-G,.06,[.8,.77,.69],23),Wa(e,d,oe+J+.05,(G+de)/2,ve+.03,.1,de-G,.06,[.8,.77,.69],23)}}}const U=[{name:"front",O:[0,0,c/2],U:[1,0,0],N:[0,0,1],W:r},{name:"back",O:[0,0,-c/2],U:[-1,0,0],N:[0,0,-1],W:r},{name:"right",O:[r/2,0,0],U:[0,0,-1],N:[1,0,0],W:c},{name:"left",O:[-r/2,0,0],U:[0,0,1],N:[-1,0,0],W:c}],B=(u,A,k,_)=>[u.O[0]+u.U[0]*A+u.N[0]*_,k,u.O[2]+u.U[2]*A+u.N[2]*_],M=(u,A,k,_,O,q,te,Q,v,L=63)=>{const K=B(A,k,_,O);Wa(u,d,K[0],K[1],K[2],Math.abs(A.U[0])*q+Math.abs(A.N[0])*Q,te,Math.abs(A.U[2])*q+Math.abs(A.N[2])*Q,v,L)};for(const u of U){const A=[],k=Math.max(1,Math.round((u.W-(u.name==="front"?1:1.4))/(u.name==="front"?3:3.3))),_=u.W/k,O=Math.floor(n()*k);for(let v=0;v<k;v++){const L=-u.W/2+_*(v+.5);for(let K=0;K<f;K++){if(u.name==="back"&&(K<f-1||n()<.4)||(u.name==="left"||u.name==="right")&&K===0&&n()<.5)continue;const he=u.name==="front",oe=he&&(K===0&&v===O||K>0&&n()<.42),re=he&&oe&&K>0,$=Math.min(oe?1.15:1,_*.42),G=K*m+(oe?.04:.28*m),J=oe?m*.78:m*.56;A.push({u0:L-$/2,u1:L+$/2,y0:G,y1:G+J,u:L,ww:$,wh:J,door:oe,bal:re,fl:K})}}const q=new Set([-u.W/2,u.W/2]);A.forEach(v=>{q.add(v.u0),q.add(v.u1)});const te=[...q].sort((v,L)=>v-L),Q=(v,L,K,he)=>{const oe=[K,...f0(l).filter(re=>re>K+.001&&re<he-.001),he];for(let re=0;re+1<oe.length;re++){const $=oe[re],G=oe[re+1],J=C($),de=C(G);vt(t,d,[B(u,v,$,0),B(u,L,$,0),B(u,L,G,0),B(u,v,G,0)],u.N,[J,J,de,de])}};for(let v=0;v+1<te.length;v++){const L=te[v],K=te[v+1];if(K-L<1e-4)continue;const he=A.filter(re=>re.u0<=L+1e-5&&re.u1>=K-1e-5).sort((re,$)=>re.y0-$.y0);let oe=0;for(const re of he)re.y0>oe+1e-4&&Q(L,K,oe,re.y0),oe=re.y1;l>oe+1e-4&&Q(L,K,oe,l)}for(let v=1;v<f;v++)M(t,u,0,v*m,.05,u.W+.14,.14,.12,Ie(p,.96));M(t,u,0,l-.12,.12,u.W+.3,.24,.26,p);for(const v of A){const L=C(v.y0+v.wh*.5),K=Ie(L,.6);vt(t,d,[B(u,v.u0,v.y0,0),B(u,v.u0,v.y1,0),B(u,v.u0,v.y1,-.3),B(u,v.u0,v.y0,-.3)],u.U,[K,K,Ie(K,.6),Ie(K,.6)]),vt(t,d,[B(u,v.u1,v.y0,0),B(u,v.u1,v.y1,0),B(u,v.u1,v.y1,-.3),B(u,v.u1,v.y0,-.3)],[-u.U[0],0,-u.U[2]],[K,K,Ie(K,.6),Ie(K,.6)]),vt(t,d,[B(u,v.u0,v.y1,0),B(u,v.u1,v.y1,0),B(u,v.u1,v.y1,-.3),B(u,v.u0,v.y1,-.3)],[0,-1,0],Ie(L,.42)),vt(t,d,[B(u,v.u0,v.y0,0),B(u,v.u1,v.y0,0),B(u,v.u1,v.y0,-.3),B(u,v.u0,v.y0,-.3)],[0,1,0],Ie(p,.8)),vt(t,d,[B(u,v.u0,v.y0,-.3),B(u,v.u1,v.y0,-.3),B(u,v.u1,v.y1,-.3),B(u,v.u0,v.y1,-.3)],u.N,z);const he=-.3+.07,oe=.05;M(t,u,v.u,v.y1-oe/2,he,v.ww,oe,.06,s),M(t,u,v.u,v.y0+oe/2,he,v.ww,oe,.06,s),M(t,u,v.u0+oe/2,(v.y0+v.y1)/2,he,oe,v.wh,.06,s),M(t,u,v.u1-oe/2,(v.y0+v.y1)/2,he,oe,v.wh,.06,s),M(t,u,v.u,(v.y0+v.y1)/2,he,.04,v.wh,.06,s),v.door||M(t,u,v.u,v.y0+v.wh*.62,he,v.ww,.035,.06,s),M(t,u,v.u,v.y0-.05,.13,v.ww+.4,.1,.3,Ie(p,.95)),M(t,u,v.u,v.y1+.09,.05,v.ww+.32,.17,.14,Ie(p,.95)),v.door||(M(t,u,v.u0-.08,(v.y0+v.y1)/2,.03,.12,v.wh+.1,.07,Ie(p,.92)),M(t,u,v.u1+.08,(v.y0+v.y1)/2,.03,.12,v.wh+.1,.07,Ie(p,.92)));const re=.82+.2*n(),$=Ie(y,re),G=(J,de,ve,De,ke)=>{for(let We=0;We<5;We++)M(t,u,J,ve+De*(We+.5)/5,ke,de-.1,.04,.025,Ie($,.72),55)};if(n()<.8){const J=v.ww/2+.03;for(const de of[-1,1]){const ve=v.u+de*(v.ww/2+.05+J/2);M(t,u,ve,(v.y0+v.y1)/2,.04,J,v.wh,.05,$),G(ve,J,v.y0,v.wh,.075)}}else{const J=v.ww/2;for(const de of[-1,1]){const ve=v.u+de*J/2;M(t,u,ve,(v.y0+v.y1)/2,.05,J-.01,v.wh,.05,$),G(ve,J,v.y0,v.wh,.085)}}if(v.bal){const J=v.ww+1,de=.9,ve=v.fl*m;M(t,u,v.u,ve-.07,de/2,J,.14,de,p);for(const ke of[-1,1])M(t,u,v.u+ke*(J/2-.2),ve-.38,.28,.14,.42,.5,Ie(p,.85));M(t,u,v.u,ve+1,de-.04,J-.04,.05,.05,b),M(t,u,v.u,ve+.12,de-.04,J-.04,.04,.05,b);const De=Math.round(J/.14);for(let ke=0;ke<=De;ke++)M(t,u,v.u-J/2+.03+(J-.06)*ke/De,ve+.57,de-.04,.025,.9,.025,b,51);for(const ke of[-1,1]){const Ee=v.u+ke*(J/2-.03);M(t,u,Ee,ve+1,de/2,.05,.05,de-.04,b),M(t,u,Ee,ve+.12,de/2,.05,.04,de-.04,b);for(let We=1;We<6;We++)M(t,u,Ee,ve+.57,(de-.04)*We/6,.025,.9,.025,b,51)}}}}}function h0(t){const e=new tr(2.2),a=new tr(3);return t.forEach(n=>u0(e,a,n)),{plaster:e.geometry(),stone:a.geometry()}}const xt=()=>Hs();let Dr=performance.now();const Lt=()=>performance.now()-Dr>Fn(),Nt=async()=>{await Pn(),Dr=performance.now()},d0=new URL(["..","public",""].join("/"),import.meta.url).href,Lr=new URL([".","layout.json"].join("/"),import.meta.url).href,ca=t=>d0+t;matchMedia("(prefers-reduced-motion: reduce)").matches;const Za=matchMedia("(max-width: 720px)").matches||/Mobi|Android/i.test(navigator.userAgent),lt=360,Bt=Math.PI*2/lt,Gt=3.6,Jo=1.75,$t=-46,or=12,p0=t=>20*Math.sin(Bt*t)+6*Math.sin(2*Bt*t+.8),Qa=t=>20*Bt*Math.cos(Bt*t)+12*Bt*Math.cos(2*Bt*t+.8),Nr=t=>2.2*Math.sin(Bt*t+1.2),m0=t=>2.2*Bt*Math.cos(Bt*t+1.2),Un=new o.Vector3,Co=new o.Vector3;function _a(t,e,a,n){e.set(p0(t),Nr(t),-t),a.set(Qa(t),m0(t),-1).normalize(),n.set(1,0,Qa(t)).normalize()}const Ja=new o.Vector3;function Et(t,e,a,n){_a(t,Ja,Un,Co);const r=o.MathUtils.clamp(e,-or,or);return n.copy(Ja).addScaledVector(Co,r),n.x+=e-r,n.y+=a,n}function Va(t,e=6,a=3){let n=t*9973+1;const r=()=>(n=n*16807%2147483647)/2147483647,c=[];let l=a,w=1,g=0;for(let d=0;d<e;d++){const f=Math.max(1,Math.round(l));c.push([f*Bt,f*Bt*(.5+r())*(r()<.5?-1:1),r()*6.283,w]),g+=w,l*=1.93,w*=.56}return(d,f)=>{let m=0;for(const[p,b,z,s]of c)m+=s*Math.sin(p*d+b*f+z);return m/g}}const v0=Va(1,5,2),Br=Va(2,6,5),Fa=Va(3,6,9),nn=Va(4,5,4),za=Va(5,4,3);function Aa(t,e){if(e<=0)return 0;if(e<=.05)return .14;if(e<=.9)return .14+(e-.05)*.25;const a=e-.9,n=1+.28*v0(t,0);let r=a<7?a*2.1:a<40?14.7+(a-7)*1.15:52.65+(a-40)*.75;r=.35+r*n;const c=Math.min(1,a/2.5);return r+=c*(Br(t,e*.6)*5.5+Fa(t,e*1.3)*2.2+za(t*1,e*2.1)*.8)*Math.min(1,.35+a/8),r}function Er(t,e){if(e<.3)return 0;const a=(Aa(t,e+.8)-Aa(t,e-.8))/1.6,n=nn(t,e*.5),r=.6*(1-o.MathUtils.smoothstep(e,1,5)),c=o.MathUtils.smoothstep,l=o.MathUtils.clamp((2.6-a)*.45+n*1.25+-.27+r-.5*c(e,10,34),0,1);return Math.max(l,.95*(1-c(e,1.6,3.6)))*c(e,.3,.55)}function Hr(t,e){const a=Er(t,e);if(a<=0)return 0;const n=o.MathUtils.smoothstep,r=.95*(1-n(e,1.6,3.6))*n(e,.3,.55),c=n(.5+.95*nn(t+23,e*.65)+.25*za(t+7,e*1.7),.42,.8),l=a*(.2+.8*c)*(1-.45*n(e,30,120));return Math.max(r*(.78+.22*za(t*3+4,e*1.3)),l)}const Ir=t=>15+5*Math.sin(3*Bt*t+.3)+3*Math.sin(7*Bt*t+2),Wr=(t,e)=>Fa(t+5,e*.7)*Math.min(1.4,Math.max(0,e-2)*.25),Or=t=>$t-Nr(t);function Ot(t,e){if(e<=1.9)return .1;const a=Or(t),n=Ir(t),r=(e-1.9)/(n-1.9);let c=r<=1?a*Math.pow(r,1.45):a-(e-n)*1.4;const l=o.MathUtils.smoothstep(c-a,2,12);return c+=l*Math.min(1,(e-1.9)/3)*(Br(t+77,e*.5)*2.4+Fa(t+31,e)*.9),c}function qr(t,e){const a=Ot(t,e);return o.MathUtils.clamp((a+26)/18+nn(t+50,e*.4)*.7-.05,0,1)}function Gr(t,e){const a=qr(t,e),n=o.MathUtils.smoothstep;return a*(.2+.8*n(.5+.95*nn(t+61,e*.5),.5,.84))}const Dn=document.createElement("canvas");Dn.className="coast-gl";Dn.setAttribute("aria-hidden","true");const Pe=new o.WebGLRenderer({canvas:Dn,antialias:!1,powerPreference:"high-performance"});Pe.outputColorSpace=o.SRGBColorSpace;Pe.toneMapping=o.ACESFilmicToneMapping;Pe.toneMappingExposure=.95;Pe.shadowMap.enabled=!0;Pe.shadowMap.type=o.PCFSoftShadowMap;const en=[{res:1,grass:1,pom:1,steps:14,msaa:4,shadow:2048,far:360},{res:.92,grass:.8,pom:1,steps:8,msaa:2,shadow:1536,far:280},{res:.75,grass:.55,pom:.7,steps:5,msaa:0,shadow:1024,far:210},{res:.62,grass:.35,pom:0,steps:0,msaa:0,shadow:1024,far:160}],Wo=Fs.indexOf(Ps(Za)),ko=en[Wo];let jr=innerWidth*innerHeight;const An=()=>Math.min(devicePixelRatio,Za?2.2:1.6,Math.sqrt((Za?18e5:42e5)/Math.max(1,jr)));Pe.setPixelRatio(An()*ko.res);const $e=new o.Scene,g0=new o.Color(12899296);$e.fog=new o.FogExp2(g0,35e-5);const Ce=new o.PerspectiveCamera(45,1,.05,3e4),jt=new o.Vector3(.62,.6,-.5).normalize();{const t=`vec3(${jt.x.toFixed(4)}, ${jt.y.toFixed(4)}, ${jt.z.toFixed(4)})`;o.ShaderChunk.fog_pars_vertex=`#ifdef USE_FOG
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
  #endif`}const So={zenith:new o.Color(.035,.15,.48),horizon:new o.Color(.46,.62,.8),haze:new o.Color(.78,.8,.82),sun:new o.Color(1,.93,.8)},$r=new o.ShaderMaterial({side:o.BackSide,depthWrite:!1,fog:!1,uniforms:{uZ:{value:So.zenith},uH:{value:So.horizon},uHaze:{value:So.haze},uSunC:{value:So.sun},uSun:{value:jt}},vertexShader:"varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
    }`}),rn=new o.Mesh(new o.SphereGeometry(2e4,32,16),$r);rn.frustumCulled=!1;rn.layers.set(1);$e.add(rn);const ot=new bs({maxFar:ko.far,cascades:Wo>=2?2:3,mode:"practical",parent:$e,shadowMapSize:ko.shadow,lightDirection:jt.clone().negate(),lightIntensity:3.4,lightColor:new o.Color(16773596),lightMargin:60,camera:Ce});ot.fade=!0;ot.lights.forEach(t=>{t.shadow.bias=-25e-5,t.shadow.normalBias=.035});function Pa(t){if(!t||t.userData.csm||!t.isMeshStandardMaterial)return;t.userData.csm=!0;const e=t.onBeforeCompile;ot.setupMaterial(t);const a=t.onBeforeCompile;if(t.onBeforeCompile=(n,r)=>{a(n,r),e&&e(n,r)},e){const n=t.customProgramCacheKey;t.customProgramCacheKey=()=>e.toString()+(n?n.call(t):"")}}const Kr=new o.HemisphereLight(12375794,9076072,1.25);$e.add(Kr);[Kr,...ot.lights].forEach(t=>{t.layers.enable(1),t.target&&t.target.layers.enable(1)});let ar="";function Vc(t,e){jr=t*e;const a=`${t}x${e}@${(An()*en[Wo].res).toFixed(4)}`;if(a===ar)return;ar=a,Pe.setPixelRatio(An()*en[Wo].res),Pe.setSize(t,e,!1),Vt.setPixelRatio(Pe.getPixelRatio()),Vt.setSize(t,e);const n=Pe.getPixelRatio();ia.uniforms.uRes.value.set(t*n,e*n),Ce.aspect=t/e,Ce.updateProjectionMatrix(),ot.updateFrustums()}const w0=!location.search.includes("csmfull"),x0=14,Yr=new o.Matrix4().lookAt(new o.Vector3,ot.lightDirection,new o.Vector3(0,1,0)),nr=Yr.clone().invert(),rr=new o.Matrix4,Dt=new o.Box3,Wt=new o.Vector3,ya=new o.Vector3,Xr=[];let Oa=null,sr=0,Cn=0,ba=-1;function y0(){Oa??=new ot.frustums[0].constructor,rr.multiplyMatrices(nr,Ce.matrixWorld),ya.copy(ro).applyMatrix4(nr),sr++,Cn=0;for(let t=0;t<ot.lights.length;t++){const e=ot.lights[t],a=e.shadow.camera;if(e.shadow.autoUpdate=!1,ba>=0&&t!==ba){e.shadow.needsUpdate=!1;continue}const n=a.right-a.left,r=n/2,c=n/ot.shadowMapSize;ot.frustums[t].toSpace(rr,Oa),Dt.makeEmpty();for(let d=0;d<4;d++)Dt.expandByPoint(Oa.vertices.near[d]),Dt.expandByPoint(Oa.vertices.far[d]);const l=Xr[t]??={ok:!1,x:0,y:0,z:0,half:0},w=Dt.max.z+ot.lightMargin;let g=!1;if(t>0&&w0&&ba<0&&l.ok&&l.half===r&&(sr+t)%2===1){const d=ya.x>Dt.min.x-10&&ya.x<Dt.max.x+10&&ya.y>Dt.min.y-10&&ya.y<Dt.max.y+10,f=Dt.min.x>=l.x-r&&Dt.max.x<=l.x+r&&Dt.min.y>=l.y-r&&Dt.max.y<=l.y+r,m=l.z>=w&&l.z<=w+120;if(g=!d&&f&&m,window.__csmStat){const p=window.__csmStat;p.turn++,d&&p.car++,f||p.box++,m||p.z++,g&&p.kept++}}if(e.shadow.needsUpdate=!g,g){Cn++;continue}Dt.getCenter(Wt),Wt.z=w+(t>0?x0:0),Wt.x=Math.floor(Wt.x/c)*c,Wt.y=Math.floor(Wt.y/c)*c,l.ok=!0,l.x=Wt.x,l.y=Wt.y,l.z=Wt.z,l.half=r,Wt.applyMatrix4(Yr),e.position.copy(Wt),e.target.position.copy(Wt).add(ot.lightDirection)}}function M0(t){const e=Pe.getContext(),a=e.drawingBufferWidth,n=e.drawingBufferHeight,r=new Uint8Array(a*n*4),c=new Uint8Array(a*n*4);e.readPixels(0,0,a,n,e.RGBA,e.UNSIGNED_BYTE,r);const l=Cn;ot.update(),ot.lights.forEach(f=>{f.shadow.needsUpdate=!0}),Xr.forEach(f=>f.ok=!1),Vt.render(t),e.readPixels(0,0,a,n,e.RGBA,e.UNSIGNED_BYTE,c);let w=0,g=0,d=0;for(let f=0;f<r.length;f++){const m=Math.abs(r[f]-c[f]);m>w&&(w=m),m>0&&g++,m>2&&d++}return{kept:l,cascades:ot.lights.length,px:a*n,max:w,differing:g,over2:d}}const at=new o.WebGLRenderTarget(1,1,{type:o.HalfFloatType,samples:ko.msaa});at.depthTexture=new o.DepthTexture(1,1);at.depthTexture.type=o.FloatType;const Ln=1,Vt=new Ss(Pe,new o.WebGLRenderTarget(1,1,{type:o.HalfFloatType,depthBuffer:!1})),cr=new o.ShaderMaterial({uniforms:{tDiffuse:{value:null},tDepth:{value:null},uInvVP:{value:new o.Matrix4},uPrevVP:{value:new o.Matrix4},uCar:{value:new o.Vector3},uAmt:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
    }`});class b0 extends zs{constructor(){super(),this.quad=new As(cr),this.uniforms=cr.uniforms}setSize(e,a){at.setSize(e,a)}render(e,a){e.setRenderTarget(at);const n=e.getClearAlpha();e.setClearAlpha(0),e.clear(),e.setClearAlpha(n);const r=e.autoClear;e.autoClear=!1;const c=Ce.near;Ce.near=10,Ce.layers.set(Ln),Ce.updateProjectionMatrix();const l=e.shadowMap.autoUpdate;e.shadowMap.autoUpdate=!1,Qt.colorWrite=!1,e.render($e,Ce),Qt.colorWrite=!0,e.shadowMap.autoUpdate=l,e.clearDepth(),Ce.near=c,Ce.layers.set(0),Ce.updateProjectionMatrix(),e.render($e,Ce),e.autoClear=r,this.uniforms.tDiffuse.value=at.texture,this.uniforms.tDepth.value=at.depthTexture,e.setRenderTarget(this.renderToScreen?null:a),this.quad.render(e)}}const aa=new b0;Vt.addPass(aa);const Ca=ko.msaa>0&&!location.search.includes("nofold"),sa=new(Ca?Es:Rs)(new o.Vector2(256,256),.22,.45,.92);Vt.addPass(sa);Ca||Vt.addPass(new ks);const ia=new Cs({uniforms:{tDiffuse:{value:null},uTime:{value:0},uRes:{value:new o.Vector2(1,1)},uFxaa:{value:ko.msaa===0?1:0},tBloom:{value:null},toneMappingExposure:{value:Pe.toneMappingExposure}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
    uniform sampler2D tDiffuse; uniform float uTime; varying vec2 vUv;
    ${Ts}
    ${Ca?`uniform sampler2D tBloom;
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
      vec3 c = ${Ca?"vec3(src(vUv + dc * ca).r, src(vUv).g, src(vUv - dc * ca).b)":"vec3(texture2D(tDiffuse, vUv + dc * ca).r, fxaa(tDiffuse, vUv).g, texture2D(tDiffuse, vUv - dc * ca).b)"};
      c *= vec3(1.02, 1.0, 0.97);
      c = mix(c, c * c * (3.0 - 2.0 * c), 0.12);
      float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
      c = mix(vec3(l), c, 1.06);
      vec2 q = dc; q.x *= 1.3;
      c *= 1.0 - 0.24 * smoothstep(0.3, 0.9, length(q));
      c += (hash(vUv * 1000.0 + uTime) - 0.5) * 0.018;
      gl_FragColor = vec4(clamp(c, 0.0, 1.0), 1.0);
    }`});Ca&&(ia.material.toneMapped=!1,ia.uniforms.tBloom.value=sa.texture);Vt.addPass(ia);const qa=new o.Matrix4,ir=new o.Matrix4;location.search.includes("debug")&&(window.__coast={preload:(...t)=>In(...t),prepare:(...t)=>gc(...t),setDist(t){Io=t},setDbgCam(t){Ma=t},get placements(){return no},point:Et,seaH:Ot,shoreE:Ir,ROAD:Gt,SEA:$t,L:lt,frame:_a,setManual:wc,mountainVeg:Hr,mountainH:Aa,seaVeg:Gr,THREE:o,renderer:Pe,scene:$e,camera:Ce,composer:Vt,csm:ot,blurPass:aa,bloom:sa,grade:ia,sceneRT:at,get detail(){return po},get TERRAIN_U(){return ts},get tick(){return vs},get car(){return Ue},get level(){return Wo}});let zo=!1;const dt=new o.LoadingManager,lr={progress:null};dt.onProgress=(t,e,a)=>lr.progress&&lr.progress(e/a);let $a=0;{const t=dt.itemStart.bind(dt),e=dt.itemEnd.bind(dt);dt.itemStart=a=>{$a++,t(a)},dt.itemEnd=a=>{$a=Math.max(0,$a-1),e(a)}}async function S0(){const t=performance.now();for(;$a>0&&performance.now()-t<3e4;)await new Promise(e=>setTimeout(e,60))}const z0=new Ms(dt).setDecoderPath(ca("draco/")),fr=new ys(dt).setDRACOLoader(z0),A0=new o.TextureLoader(dt),C0=new o.ImageLoader,Ta=Pe.capabilities.getMaxAnisotropy(),Zr={imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"},Qr=typeof createImageBitmap=="function"&&typeof fetch=="function";function it(t,e=!0,a=1){const n=ca(`tex/amalfi/${t}.webp`);let r;return Qr?(r=new o.Texture,dt.itemStart(n),fetch(n).then(c=>{if(!c.ok)throw new Error(n);return c.blob()}).then(c=>createImageBitmap(c,Zr)).then(c=>{r.image=c,r.flipY=!1,r.needsUpdate=!0}).catch(()=>new Promise(c=>new o.ImageLoader().load(n,l=>{r.image=l,r.flipY=!0,r.needsUpdate=!0,c()},void 0,()=>{dt.itemError(n),c()}))).then(()=>dt.itemEnd(n))):r=A0.load(n),r.wrapS=r.wrapT=o.RepeatWrapping,r.colorSpace=e?o.SRGBColorSpace:o.NoColorSpace,r.anisotropy=Ta,r.repeat.set(a,a),r}const R0=`self.onmessage = async (e) => {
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
};`;let Lo=null,k0=0;const ea=new Map;function _0(t,e){return new Promise((a,n)=>{if(typeof Worker!="function"||typeof OffscreenCanvas!="function"||!Qr){n(new Error("no worker canvas"));return}Lo||(Lo=new Worker(URL.createObjectURL(new Blob([R0],{type:"text/javascript"}))),Lo.onmessage=c=>{const l=ea.get(c.data.id);ea.delete(c.data.id),l&&(c.data.bmp?l.res(c.data.bmp):l.rej(new Error(c.data.err))),ea.size||(Lo.terminate(),Lo=null)},Lo.onerror=()=>{for(const c of ea.values())c.rej(new Error("worker"));ea.clear()});const r=++k0;ea.set(r,{res:a,rej:n}),Lo.postMessage({id:r,hr:t,ao:e,opts:Zr})})}function ur(t){const e=new o.Texture;e.wrapS=e.wrapT=o.RepeatWrapping,e.colorSpace=o.NoColorSpace,e.anisotropy=Ta;const a=`tex/amalfi/${t}_hr+ao`;dt.itemStart(a);const n=ca(`tex/amalfi/${t}_hr.webp`),r=ca(`tex/amalfi/${t}_ao.webp`),c=()=>{const l=w=>new Promise((g,d)=>C0.load(w,g,void 0,d));return Promise.all([l(n),l(r)]).then(([w,g])=>{const d=w.width,f=w.height,m=document.createElement("canvas");m.width=d,m.height=f;const p=m.getContext("2d",{willReadFrequently:!0});p.drawImage(g,0,0,d,f);const b=p.getImageData(0,0,d,f).data;p.drawImage(w,0,0);const z=p.getImageData(0,0,d,f);for(let s=0;s<b.length;s+=4)z.data[s+2]=b[s];p.putImageData(z,0,0),e.image=m,e.flipY=!0,e.needsUpdate=!0})};return _0(n,r).then(l=>{e.image=l,e.flipY=!1,e.needsUpdate=!0},c).catch(()=>dt.itemError(a)).then(()=>dt.itemEnd(a)),e}const Be={rockA:it("rock_a"),rockN:it("rock_n",!1),rockHR:ur("rock"),grassA:it("grass_a"),grassN:it("grass_n",!1),grassHR:ur("grass"),asphA:it("asph_a",!0,.25),asphN:it("asph_n",!1,.25),asphHR:it("asph_hr",!1,.25),plastA:it("plast_a"),plastN:it("plast_n",!1),plastHR:it("plast_hr",!1),wallA:it("wall_a"),wallN:it("wall_n",!1),wallHR:it("wall_hr",!1),capA:it("cap_a"),capN:it("cap_n",!1),capHR:it("cap_hr",!1),water:it("water_normal",!1)};async function Jr(t,e,a,n,r){const c=Math.round(lt/a)+1,l=t.length,w=new Float32Array(c*l*3),g=new Float32Array(c*l*3),d=new Float32Array(c*l*2),f=new Float32Array(c*l),m=new Float32Array(c*l*3),p={p:new o.Vector3,veg:0,tint:[1,1,1]},b=new o.Vector3,z=new o.Vector3,s=new o.Vector3,h=new o.Vector3,y=new o.Vector3,C=new o.Vector3,U=new o.Vector3,B=(A,k,_)=>(e(A,t[k],p),_.copy(p.p),_);for(let A=0;A<c;A++){Lt()&&await Nt();const k=A*a;let _=0;const O=new o.Vector3;for(let q=0;q<l;q++){const te=A*l+q;e(k,t[q],p),w.set([p.p.x,p.p.y,p.p.z],te*3),q>0&&(_+=p.p.distanceTo(O)),O.copy(p.p),d[te*2]=k/r,d[te*2+1]=_/r,f[te]=p.veg,m.set(p.tint,te*3),B(k+.5,q,b),B(k-.5,q,z),y.subVectors(b,z),B(k,Math.min(l-1,q+1),s),B(k,Math.max(0,q-1),h),C.subVectors(s,h),C.lengthSq()<1e-8&&C.set(0,1,0),U.crossVectors(C,y),U.normalize(),g.set([U.x,U.y,U.z],te*3)}}const M=[];for(let A=0;A<c-1;A++)for(let k=0;k<l-1;k++){const _=A*l+k,O=A*l+k+1,q=(A+1)*l+k,te=(A+1)*l+k+1;M.push(_,O,q,O,te,q)}const u=new o.BufferGeometry;return u.setAttribute("position",new o.BufferAttribute(w,3)),u.setAttribute("normal",new o.BufferAttribute(g,3)),u.setAttribute("uv",new o.BufferAttribute(d,2)),u.setAttribute("aVeg",new o.BufferAttribute(f,1)),u.setAttribute("color",new o.BufferAttribute(m,3)),u.setIndex(M),u.computeBoundingSphere(),u}function es(t,e,a){const n=za(t,e*.3),r=o.MathUtils.clamp(n*1.4+.2,0,1);return a[0]=1+r*.04,a[1]=.97-r*.06,a[2]=.93-r*.14,a}function V0(t,e,a){const n=Math.max(0,e-.9),r=n>0?Fa(t+11,e*.7)*Math.min(2.4,n*.35):0;Et(t,-(Gt+e)-r,Aa(t,e),a.p),a.veg=Hr(t,e),a.soil=Er(t,e),es(t,e,a.tint),e<=.3&&(a.tint[0]=a.tint[1]=a.tint[2]=.72)}function F0(t,e,a){const n=Wr(t,e);if(Et(t,Gt+e+n,Ot(t,e),a.p),a.veg=Gr(t,e),a.soil=qr(t,e),es(t+40,e,a.tint),e>=1.5){const r=1-.6*Math.exp(-(e-1.55)/.3);a.tint[0]*=r,a.tint[1]*=r,a.tint[2]*=r}}const hr=[[0,0],[0,.15],[1.2,.15],[1.2,.9],[1.165,.9],[1.165,1],[1.595,1],[1.595,.9],[1.56,.9],[1.56,-2.5]],P0={kerb:[0,1],wall:[2,8],cap:[3,4,5,6,7]};async function Nn(t,e){const a=[];for(const n of P0[t])a.push(await(()=>{const r=hr[n],c=hr[n+1];return Jr(n===1?[0,.012,.025,.04,.055,.075,.12,.17,.22,.27,.32,.37,.42,.47,.52,.57,.62,.7,.8,.9,.96,1]:n===5?[0,.012,.024,.036,.0465,.2,.4,.6,.8,.9535,.964,.976,.988,1]:[0,.06,.14,.26,.42,.62,.8,.9,.96,1],(w,g,d)=>{const f=r[0]+(c[0]-r[0])*g;let m=r[1]+(c[1]-r[1])*g;const p=.06,b=.02;if(n===0)m=(.15-p)*g;else if(n===1&&f<p)m=.15-p+Math.sqrt(Math.max(0,p*p-(p-f)*(p-f)));else if(n===4)m=.9+(1-b-.9)*g;else if(n===6)m=1-b+(.9-(1-b))*g;else if(n===5){const h=Math.min(f-1.165,1.595-f);h<b&&(m=1-b+Math.sqrt(Math.max(0,b*b-(b-h)*(b-h))))}if(Et(w,Gt+f,m,d.p),d.veg=0,t==="kerb"){_a(w,Ja,Un,Co);const y=1.165-(Math.max(0,jt.x*Co.x+jt.z*Co.z)/jt.y*.85+.02);d.veg=n===1?1-o.MathUtils.smoothstep(f,y-.02,y+.03):1}const z=h=>Math.exp(-h);let s=1;if(n===0?s=.5+.5*g:n===1?s=(1-.62*z((1.2-f)/.2))*(1-.3*z(f/.07)):n===2?s=(1-.6*z((m-.15)/.13))*(1-.45*z((.9-m)/.05)):n===3?s=.42:n===4?s=.7+.3*g:n===6?s=1-.25*z((1-g)/.2):n===7?s=.55+.45*g:n===8&&(s=(1-.55*z((.9-m)/.1))*(1-.6*z(Math.max(0,m-.1)/.22))),t==="kerb")d.tint=[.8*s,.79*s,.76*s];else if(t==="cap")d.tint=[s,s,s];else{const h=.92+.1*Fa(w*3,1)+.06*za(w*7,2),y=n===2?o.MathUtils.smoothstep(m,.15,.45):o.MathUtils.smoothstep(m,-2.5,-.5),C=.8+.2*y;d.tint=[h*C*s,h*C*s*(n===8?1:.99),h*C*s*(n===8?.94+.06*y:.97)]}},1.5,!1,e)})());return T0(a)}function T0(t){const e=new o.BufferGeometry;Object.keys(t[0].attributes).forEach(c=>{const l=t[0].attributes[c].itemSize,w=t.reduce((f,m)=>f+m.attributes[c].count,0),g=new Float32Array(w*l);let d=0;t.forEach(f=>{g.set(f.attributes[c].array,d),d+=f.attributes[c].array.length}),e.setAttribute(c,new o.BufferAttribute(g,l))});const n=[];let r=0;return t.forEach(c=>{c.index.array.forEach(l=>n.push(l+r)),r+=c.attributes.position.count}),e.setIndex(n),e.computeBoundingSphere(),e}function U0(){const t=[-Gt,-3,-1.75,-.5,0,.5,1.75,3,Gt];return Jr(t,(e,a,n)=>{Et(e,a,.035*(1-(a/Gt)**2),n.p),n.veg=0,n.tint=[1,1,1]},1.5,!1,1)}const Ra={value:0},D0=`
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
  ${Qs}
`,ts={tRockA:{value:Be.rockA},tRockN:{value:Be.rockN},tRockHR:{value:Be.rockHR},tGrassA:{value:Be.grassA},tGrassN:{value:Be.grassN},tGrassHR:{value:Be.grassHR},tPatch:{value:Ro},uRockRep:{value:2},uGrassRep:{value:4},uPerU:{value:lt/6},uPom:{value:ko.pom},uPomSteps:{value:ko.steps},uSunW:{value:jt}},os={value:new o.Vector2(31,62)};function as(t=!1){const e=new o.MeshStandardMaterial({map:Be.rockA,normalMap:Be.rockN,normalScale:new o.Vector2(1.25,1.25),roughness:1,metalness:0,vertexColors:!0,envMapIntensity:.3}),a={value:0},n={value:0};return e.userData.tf=a,e.userData.td=n,e.defines={},t&&(e.defines.TFADE=""),location.search.includes("skydbg")&&(e.defines.SKYDBG=""),e.onBeforeCompile=r=>{Object.assign(r.uniforms,ts),r.uniforms.uTime=Ra,r.uniforms.uSea={value:$t},r.uniforms.uTf=a,r.uniforms.uTd=n,r.uniforms.uGF=os,r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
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
        ${D0}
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
        normal = normalize(tbn * mapN);`)},e}function L0(){const t=new o.MeshStandardMaterial({map:Be.asphA,normalMap:Be.asphN,normalScale:new o.Vector2(.9,.9),roughnessMap:Be.asphHR,roughness:1,metalness:0,envMapIntensity:.45});return t.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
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
       diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.80, 0.79, 0.74), lines * 0.92);`)},t}function ns(t,e,a,n,r=""){return t.onBeforeCompile=c=>{c.uniforms.tHR={value:e},c.uniforms.uPomDepth={value:a},c.uniforms.uPomDark={value:n},c.uniforms.uSunW={value:jt},c.fragmentShader=c.fragmentShader.replace("#include <clipping_planes_pars_fragment>",`#include <clipping_planes_pars_fragment>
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
        normal = normalize(tbn * mapN);`)},t}const N0=ns(new o.MeshStandardMaterial({map:Be.wallA,normalMap:Be.wallN,normalScale:new o.Vector2(1.3,1.3),roughnessMap:Be.wallHR,roughness:1,vertexColors:!0,envMapIntensity:.35}),Be.wallHR,.018,.55),B0=ns(new o.MeshStandardMaterial({map:Be.capA,normalMap:Be.capN,roughnessMap:Be.capHR,roughness:1,vertexColors:!0,envMapIntensity:.4}),Be.capHR,.006,.3,`
        // cut-stone slabs 80 cm long: a joint between each, every slab its own shade
        {
          float sl = vMapUv.x * 2.0, sid = floor(sl), sf = fract(sl);
          float jw = fwidth(sl);
          float joint = 1.0 - smoothstep(0.007, 0.011 + jw, min(sf, 1.0 - sf));
          float shade = 0.9 + 0.2 * fract(sin(sid * 91.7) * 4375.5);
          diffuseColor.rgb *= mix(1.0, 0.28, joint) * shade;
          pAO = min(pAO, 1.0 - 0.6 * joint);
        }`),Bn=new o.MeshStandardMaterial({map:Be.plastA,normalMap:Be.plastN,roughnessMap:Be.plastHR,roughness:1,vertexColors:!0,envMapIntensity:.35});Bn.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute float aVeg;
varying float vKs;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vKs = aVeg;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying float vKs;`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
      reflectedLight.directDiffuse *= vKs;
      reflectedLight.directSpecular *= vKs;`)};Bn.customProgramCacheKey=()=>"kerbShadow";const Ka={...o.UniformsLib.fog,tN:{value:Be.water},tShore:{value:null},uTime:Ra,uL:{value:lt},uShoreX0:{value:0},uShoreW:{value:1},uSun:{value:jt},uSunCol:{value:So.sun},uDeep:{value:new o.Color(407642)},uShallow:{value:new o.Color(2074018)},uFar:{value:new o.Color(5226708)},uZ:{value:So.zenith},uH:{value:So.horizon},uHaze:{value:So.haze}},Qt=new o.ShaderMaterial({uniforms:Ka,fog:!0,vertexShader:`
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
    }`}),ka=new o.Group;$e.add(ka);const Rn=[-2,-1,0,1,2];function sn(t,e,{cast:a=!0,receive:n=!0}={}){Rn.forEach(r=>{const c=new o.Mesh(t,e);c.position.z=-r*lt,c.castShadow=a,c.receiveShadow=n,c.matrixAutoUpdate=!1,c.updateMatrix(),ka.add(c)})}const rs=as();Pa(rs);const E0=Array.from({length:48},()=>{const t=as(!0);return Pa(t),t}),H0=E0.slice();sn(await U0(),L0(),{cast:!1});await xt();sn(await Nn("kerb",2.5),Bn);sn(await Nn("wall",3),N0);sn(await Nn("cap",1.6),B0);await xt();await(async function(){const e=[],a=new o.Vector3;for(let h=0;h<lt;h+=.5){Lt()&&await Nt();let y=1.9,C=70;const U=Or(h);for(let B=0;B<22;B++){const M=(y+C)/2;Ot(h,M)>U?y=M:C=M}Et(h,Gt+y+Wr(h,y),U,a),e.push([a.x,a.z])}let n=1/0;e.forEach(([h])=>n=Math.min(n,h));const r=n-10,c=560,l=280,w=360,g=new Uint16Array(l*w*4),d=o.DataUtils.toHalfFloat,f=d(1),m=[];for(const[h,y]of e)for(const C of[-lt,0,lt])m.push([h,y+C]);m.sort((h,y)=>h[1]-y[1]);const p=Float64Array.from(m,h=>h[1]),b=Float64Array.from(m,h=>h[0]),z=h=>{let y=0,C=p.length;for(;y<C;){const U=y+C>>1;p[U]<h?y=U+1:C=U}return y};for(let h=0;h<w;h++){Lt()&&await Nt();const y=-((h+.5)/w)*lt,C=z(y);for(let U=0;U<l;U++){const B=r+(U+.5)/l*c;let M=1e9;for(let A=C;A<p.length;A++){const k=p[A]-y;if(k*k>=M)break;const _=B-b[A],O=_*_+k*k;O<M&&(M=O)}for(let A=C-1;A>=0;A--){const k=y-p[A];if(k*k>=M)break;const _=B-b[A],O=_*_+k*k;O<M&&(M=O)}const u=d(Math.min(400,Math.sqrt(M)));g.set([u,u,u,f],(h*l+U)*4)}}const s=new o.DataTexture(g,l,w,o.RGBAFormat,o.HalfFloatType);s.wrapS=o.ClampToEdgeWrapping,s.wrapT=o.RepeatWrapping,s.magFilter=s.minFilter=o.LinearFilter,s.needsUpdate=!0,Ka.tShore.value=s,Ka.uShoreX0.value=r,Ka.uShoreW.value=c})();await xt();const la=new o.Mesh(new o.PlaneGeometry(16e3,16e3,1,1).rotateX(-Math.PI/2),Qt);la.position.y=$t;la.layers.enable(Ln);la.renderOrder=-1;Qt.polygonOffset=!0;Qt.polygonOffsetFactor=2;Qt.polygonOffsetUnits=8;Qt.blending=o.CustomBlending;Qt.blendSrc=o.OneMinusDstAlphaFactor;Qt.blendDst=o.DstAlphaFactor;Qt.blendSrcAlpha=o.OneFactor;Qt.blendDstAlpha=o.OneFactor;$e.add(la);function ss(t){let e=t;return()=>(e=e*16807%2147483647)/2147483647}const no={house:[]};await(async function(){const e=ss(1234),a=new o.Vector3;new o.Matrix4;const n=new o.Quaternion,r=new o.Vector3,c=fs(1.4),l=[15849896,15645068,15048586,16051420,15910758,15250338,14257250,15782580,13227714,15983288];for(let w=0;w<3e3&&no.house.length<14;w++){Lt()&&await Nt();const g=200+e()*80,d=3+e()*20,f=5.5+e()*4.5,m=4.2+e()*2.2,p=Math.max(Ot(g-f/2,d-m/2),Ot(g,d-m/2),Ot(g+f/2,d-m/2)),b=Math.min(Ot(g-f/2,d+m/2),Ot(g,d+m/2),Ot(g+f/2,d+m/2));if(b<$t+1)continue;const z=p-2,h=(z+3*2.8+1.8<=-1.2&&e()<.5?3:2)*2.8;if(z+h+1.4>-.8||Ot(g,d-m/2-1)>z+h+.6)continue;const y=z-b+1.3;if(y>14)continue;Et(g,Gt+d,z,a),_a(g,Ja,Un,Co);const C=Math.atan2(Co.x,Co.z)+(e()-.5)*.16;c(a.x,a.z,f+.8,m+.8,C)&&(n.setFromAxisAngle(new o.Vector3(0,1,0),C),r.set(f,h,m),no.house.push(new o.Matrix4().compose(a.clone(),n.clone(),r.clone())),(no.nearSpec||(no.nearSpec=[])).push({x:a.x,y:a.y,z:a.z,yaw:C,w:f,dep:m,ht:h,plinth:y,seed:w+1,tint:new o.Color(l[Math.floor(e()*l.length)]).toArray()}))}})();const I0=async()=>{Lt()&&await Nt()},{geo:cs,mat:is}=await c0({aniso:Ta,plastN:Be.plastN,breathe:I0});await xt();{const e=[new o.MeshBasicMaterial({visible:!1}),is[1]];Rn.forEach(c=>{const l=new o.InstancedMesh(cs,e,no.house.length);no.house.forEach((w,g)=>{l.setMatrixAt(g,w),l.setColorAt(g,new o.Color().fromArray(no.nearSpec[g].tint))}),l.position.z=-c*lt,l.castShadow=!0,l.receiveShadow=!1,l.matrixAutoUpdate=!1,l.updateMatrix(),l.computeBoundingSphere(),ka.add(l)});const a=h0(no.nearSpec||[]),n=new o.MeshStandardMaterial({map:Be.plastA,normalMap:Be.plastN,roughnessMap:Be.plastHR,roughness:1,vertexColors:!0,envMapIntensity:.3}),r=new o.MeshStandardMaterial({map:Be.wallA,normalMap:Be.wallN,roughnessMap:Be.wallHR,roughness:1,vertexColors:!0,envMapIntensity:.25,normalScale:new o.Vector2(1.2,1.2)});Rn.forEach(c=>{[[a.plaster,n],[a.stone,r]].forEach(([l,w])=>{const g=new o.Mesh(l,w);g.position.z=-c*lt,g.castShadow=!0,g.receiveShadow=!1,g.matrixAutoUpdate=!1,g.updateMatrix(),ka.add(g)})})}const Ua=new o.Group;$e.add(Ua);const Ao=(t,e,a)=>{let n=Math.imul(t|0,374761393)+Math.imul(e|0,668265263)+Math.imul(a|0,144665)|0;return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296};function bo(t,e,a,n=0){const r=Math.floor(t),c=Math.floor(e),l=t-r,w=e-c,g=l*l*(3-2*l),d=w*w*(3-2*w),f=s=>n?(s%n+n)%n:s,m=Ao(f(r),f(c),a),p=Ao(f(r+1),f(c),a),b=Ao(f(r),f(c+1),a),z=Ao(f(r+1),f(c+1),a);return m+(p-m)*g+(b-m)*d+(m-p-b+z)*g*d}function W0(t,e,a){let n=0,r=.55,c=1;for(let l=0;l<5;l++){let w=1-Math.abs(2*bo(t*c,e*c,a+l*17)-1);w*=w,n+=w*r,r*=.5,c*=2.03}return n}const dr=await(async()=>{const e=async w=>{const g=new Uint8Array(262144);for(let f=0;f<256;f++){Lt()&&await Nt();for(let m=0;m<256;m++){const p=(f*256+m)*4,[b,z,s,h]=w(m,f);g[p]=b*255,g[p+1]=z*255,g[p+2]=s*255,g[p+3]=h*255}}const d=new o.DataTexture(g,256,256,o.RGBAFormat);return d.wrapS=d.wrapT=o.RepeatWrapping,d.magFilter=o.LinearFilter,d.minFilter=o.LinearMipmapLinearFilter,d.generateMipmaps=!0,d.anisotropy=Ta,d.needsUpdate=!0,d},r=[];for(let w=0;w<16;w++)for(let g=0;g<16;g++)r.push([(g+.15+Ao(g,w,3)*.7)*16,(w+.15+Ao(g,w,4)*.7)*16,4.5+Ao(g,w,5)*5.5,Ao(g,w,6)]);const c=await e((w,g)=>{const d=.8+.2*(bo(w/24,g/24,9,10.666666666666666)-.5);let f=null,m=9;const p=Math.floor(w/16),b=Math.floor(g/16);for(let y=-1;y<=1;y++)for(let C=-1;C<=1;C++){const U=(p+C+16)%16,B=(b+y+16)%16,M=r[B*16+U];let u=w-(M[0]+C*0+(p+C<0?-256:p+C>=16?256:0)),A=g-(M[1]+(b+y<0?-256:b+y>=16?256:0));const k=Math.hypot(u,A)/M[2];k<m&&(m=k,f=[M,u,A])}let z=d,s=.35,h=[1,.97,.88];if(f&&m<1){const[y,C,U]=f,B=y[2],M=.72+.4*(-(C+U)/(B*2.6));z=(.5+.2*y[3])*M*(1-.35*m*m),s=.5+.5*Math.sqrt(1-m*m),h=y[3]<.35?[.82,1,.78]:[.92,1,.8]}return[Math.min(1,z*h[0]),Math.min(1,z*h[1]),Math.min(1,z*h[2]),s]}),l=await e((w,g)=>{const d=w/256,f=g/256,m=bo(d*5,f*5,21,5)*1.4,p=.5+.5*Math.sin((f*5+m)*Math.PI*2),b=bo(d*18,f*2.5,23,18),z=Math.abs(bo(d*10+m,f*4,25,10)-.5)<.02?.82:1,s=.56+.1*p+.3*(b-.5)+.18*(bo(d*40,f*14,27,40)-.5),h=Math.min(1,s*z);return[Math.min(1,h*1),Math.min(1,h*.96),Math.min(1,h*.88),.35+.45*p*z+.2*b]});return{forest:c,rock:l}})();function O0(){const t=new o.MeshStandardMaterial({vertexColors:!0,roughness:1,envMapIntensity:.2});return t.onBeforeCompile=e=>{e.uniforms.tFor={value:dr.forest},e.uniforms.tRock={value:dr.rock},e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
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
        }`)},t.customProgramCacheKey=()=>"farRidge",t}async function fa({w:t,d:e,h:a,seg:n=110,seed:r=1,tint:c=9409656,sink:l=!0}){const w=new o.PlaneGeometry(t,e,n,n).rotateX(-Math.PI/2),g=w.attributes.position,d=Math.max(120,Math.min(t,e)/5),f=(C,U)=>{const B=C/(t/2),M=U/(e/2),u=Math.max(0,1-Math.pow(Math.abs(B),2.2))*Math.max(0,1-Math.pow(Math.abs(M),1.6)),A=.3+.95*W0(C/d+r*3.1,U/d+r*1.7,r)+.14*bo(C/(d*.12),U/(d*.12),r+9);return a*Math.pow(u,.85)*A-(l?25:0)},m=new Float32Array(g.count*3);for(let C=0;C<g.count;C++)(C&255)===0&&Lt()&&await Nt(),g.setY(C,f(g.getX(C),g.getZ(C)));Lt()&&await Nt(),w.computeVertexNormals(),Lt()&&await Nt();const p=w.attributes.normal,b=new o.Color(c),z=new o.Color(8036426),s=new o.Color(10525802),h=new o.Color;for(let C=0;C<g.count;C++){(C&255)===0&&Lt()&&await Nt();const U=g.getY(C)+(l?25:0),B=o.MathUtils.clamp(U/a,0,1),M=bo(g.getX(C)/(d*.5),g.getZ(C)/(d*.5),r+31);h.copy(z).lerp(s,M*.55).lerp(b,B*.7),h.multiplyScalar(.82+.3*p.getY(C)),m.set([h.r,h.g,h.b],C*3)}w.setAttribute("color",new o.BufferAttribute(m,3));const y=new o.Mesh(w,O0());return y.userData.hAt=f,y}const Da=await fa({w:1500,d:900,h:330,seed:3});Da.position.set(520,$t,-1700);await xt();Da.rotation.y=.5;const La=await fa({w:1800,d:1100,h:420,seed:7});La.position.set(1250,$t,-3600);await xt();La.rotation.y=.3;const cn=await fa({w:1400,d:900,h:300,seed:13});cn.position.set(520,$t,1900);await xt();cn.rotation.y=-.4;const ls=await fa({w:1600,d:9e3,h:900,seg:170,seed:21,tint:9080184});ls.position.set(-1100,$t,-1e3);await xt();const ln=await fa({w:1800,d:700,h:380,seed:33,tint:10133664});ln.position.set(5200,$t,-5200);await xt();ln.rotation.y=.9;Ua.add(Da,La,cn,ls,ln);for(const[t,[e,a,n]]of[[1700,-2e3,70],[1830,-2080,45],[1600,-2140,30]].entries()){const r=await fa({w:n*4,d:n*3,h:n,seg:28,seed:50+t,tint:10262146});r.position.set(e,$t,a),Ua.add(r)}const q0=new o.SphereGeometry(1,20,10,0,Math.PI*2,0,Math.PI/2),G0=new o.MeshStandardMaterial({roughness:.28,metalness:0,envMapIntensity:.9}),pr=[14857778,4165482,3104670,14263863,5937786],mr=[16051420,16183266,15849896,15645068,15048586,15910758,15250338,14257250,15782580,15983288,15722194,15181692];function fs(t){const e=[];return(a,n,r,c,l)=>{const w=Math.cos(l),g=Math.sin(l),d={x:a,z:n,ux:[w,-g],uz:[g,w],hw:r/2+.42+t/2,hd:c/2+.42+t/2};for(const f of e){const m=f.x-d.x,p=f.z-d.z;if(m*m+p*p>(d.hw+d.hd+f.hw+f.hd)**2)continue;let b=!1;for(const z of[d.ux,d.uz,f.ux,f.uz]){const s=d.hw*Math.abs(d.ux[0]*z[0]+d.ux[1]*z[1])+d.hd*Math.abs(d.uz[0]*z[0]+d.uz[1]*z[1]),h=f.hw*Math.abs(f.ux[0]*z[0]+f.ux[1]*z[1])+f.hd*Math.abs(f.uz[0]*z[0]+f.uz[1]*z[1]);if(Math.abs(m*z[0]+p*z[1])>s+h){b=!0;break}}if(!b)return!1}return e.push(d),!0}}async function ua(t,{n:e,cx:a,cz:n,rx:r,rz:c,maxH:l=175,seed:w,size:g=1}){const d=fs(.3),f=ss(w),m=t.userData.hAt,p=[],b=[],z=[],s=[],h=new o.Quaternion,y=new o.Vector3(0,1,0),C=($,G)=>[(m($+4,G)-m($-4,G))/8,(m($,G+4)-m($,G-4))/8],[U,B]=C(a,n),M=Math.hypot(U,B)||1,u=-U/M,A=-B/M,k=-A,_=u,O=Math.atan2(u,A),q=13*g,te=11.5*g,Q=Math.ceil(r*1.6/q),v=Math.ceil(c*1.6/te),L=new Set,K=[];for(let $=-Q;$<=Q;$++)for(let G=-v;G<=v;G++)K.push([$,G,f()]);K.sort(($,G)=>Math.hypot($[0]*q/r,$[1]*te/c)+$[2]*.55-(Math.hypot(G[0]*q/r,G[1]*te/c)+G[2]*.55));const he=($,G,J,de)=>{let ve=1/0,De=-1/0;for(const[ke,Ee]of[[-J,-de],[J,-de],[-J,de],[J,de],[0,0]]){const We=m($+k*ke+u*Ee,G+_*ke+A*Ee);ve=Math.min(ve,We),De=Math.max(De,We)}return[ve,De]};let oe=0;for(const[$,G]of K){if(Lt()&&await Nt(),oe>=e)break;if(L.has($+","+G))continue;const J=f()<.025&&!L.has($+1+","+G)&&!L.has($+","+(G+1))&&!L.has($+1+","+(G+1)),de=J?$+.5:$,ve=J?G+.5:G,De=a+k*(de*q+G%2*q*.3)+u*ve*te+(f()-.5)*1.2,ke=n+_*(de*q+G%2*q*.3)+A*ve*te+(f()-.5)*1.2,Ee=m(De,ke);if(Ee<5||Ee>l)continue;const[We,ct]=C(De,ke);if(Math.hypot(We,ct)>1.3)continue;const Qe=O+(f()-.5)*.08;if(h.setFromAxisAngle(y,Qe),J){const ft=15+f()*5;if(!d(De,ke,12,18,Qe))continue;const[Ht,eo]=he(De,ke,12/2,18/2),to=eo+ft;p.push(new o.Matrix4().compose(new o.Vector3(De,Ht-1.5,ke),h.clone(),new o.Vector3(12,to-Ht+1.5,18))),b.push(new o.Color(16183266)),z.push(new o.Matrix4().compose(new o.Vector3(De,to,ke),h.clone(),new o.Vector3(5,6.5,5)));const Vo=new o.Color(pr[Math.floor(f()*pr.length)]);s.push(Vo);const go=De+k*9.5-u*5,oo=ke+_*9.5-A*5,[Kt]=he(go,oo,1.8,1.8);p.push(new o.Matrix4().compose(new o.Vector3(go,Kt-1.5,oo),h.clone(),new o.Vector3(3.6,to+14-Kt,3.6))),b.push(new o.Color(15786692)),z.push(new o.Matrix4().compose(new o.Vector3(go,to+12.5,oo),h.clone(),new o.Vector3(1.9,3.2,1.9))),s.push(Vo),[[0,0],[1,0],[0,1],[1,1]].forEach(([ut,co])=>L.add($+ut+","+(G+co))),oe+=4;continue}if(L.add($+","+G),f()<.16+.5*o.MathUtils.clamp((Ee-50)/(l-50),0,1))continue;const yt=2+(f()<.45?1:0)+(f()<.12?1:0),Mt=q*(.62+f()*.3),nt=te*(.6+f()*.3);if(!d(De,ke,Mt,nt,Qe))continue;const[_o,ha]=he(De,ke,Mt/2,nt/2),so=ha+yt*3.2+.6;p.push(new o.Matrix4().compose(new o.Vector3(De,_o-1.5,ke),h.clone(),new o.Vector3(Mt,so-_o+1.5,nt))),b.push(new o.Color(mr[Math.floor(f()*mr.length)]).multiplyScalar(.92+f()*.12)),oe++}const re=new o.InstancedMesh(cs,is,p.length);if(p.forEach(($,G)=>{re.setMatrixAt(G,$),re.setColorAt(G,b[G])}),re.receiveShadow=!0,t.add(re),z.length){const $=new o.InstancedMesh(q0,G0,z.length);z.forEach((G,J)=>{$.setMatrixAt(J,G),$.setColorAt(J,s[J])}),t.add($)}}await ua(Da,{n:430,cx:-350,cz:270,rx:170,rz:140,seed:77});await xt();await ua(Da,{n:150,cx:-560,cz:-60,rx:80,rz:160,seed:78,size:.9});await xt();await ua(La,{n:360,cx:-660,cz:220,rx:190,rz:210,seed:79});await xt();await ua(La,{n:120,cx:-500,cz:-300,rx:120,rz:120,seed:80,size:.9});await xt();await ua(cn,{n:260,cx:-470,cz:-160,rx:150,rz:150,seed:81});await xt();await ua(ln,{n:140,cx:-500,cz:80,rx:200,rz:120,seed:82,size:1.2});await xt();Ua.traverse(t=>t.layers.set(Ln));const j0=new o.PMREMGenerator(Pe);(function(){const e=new o.Scene,a=new o.Mesh(new o.SphereGeometry(5e3,32,16),$r);e.add(a);const n=new o.Mesh(new o.PlaneGeometry(2e4,2e4).rotateX(-Math.PI/2),new o.MeshBasicMaterial({color:new o.Color(.02,.09,.15)}));n.position.y=-40;const r=new o.Mesh(new o.BoxGeometry(20,300,4e3),new o.MeshBasicMaterial({color:new o.Color(.28,.27,.22)}));r.position.set(-40,100,0);const c=new o.Mesh(new o.PlaneGeometry(14,4e3).rotateX(-Math.PI/2),new o.MeshBasicMaterial({color:new o.Color(.05,.05,.05)}));c.position.y=-1,e.add(n,r,c);const l=j0.fromScene(e,.01,.1,2e4);$e.environment=l.texture})();let Oo=null;const $0={svj:"Lamborghini Aventador SVJ",f40:"Ferrari F40"},Ga={},K0={f40:[0,-.05,.58],svj:[0,-.02,.25]},Y0=new o.MeshBasicMaterial({colorWrite:!1,depthWrite:!1}),qo=new o.Group;$e.add(qo);let Ue=null;function X0(t){const n=document.createElement("canvas");n.width=128,n.height=256;const r=n.getContext("2d"),c=(w,g,d,f,m)=>{r.save(),r.translate(w,g),r.scale(d,f);const p=r.createRadialGradient(0,0,0,0,0,1);p.addColorStop(0,`rgba(0,0,0,${m})`),p.addColorStop(.5,`rgba(0,0,0,${m*.5})`),p.addColorStop(1,"rgba(0,0,0,0)"),r.fillStyle=p,r.beginPath(),r.arc(0,0,1,0,Math.PI*2),r.fill(),r.restore()};c(128/2,256/2,128*.5,256*.5,.5),c(128/2,256/2,128*.34,256*.4,.62),t.forEach(([w,g])=>c(w*128,g*256,128*.16,256*.085,.7));const l=new o.CanvasTexture(n);return l.colorSpace=o.SRGBColorSpace,l}const na=new o.Mesh(new o.PlaneGeometry(1,1).rotateX(-Math.PI/2),new o.MeshBasicMaterial({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));na.renderOrder=1;qo.add(na);const Sa={uCarInv:{value:new o.Matrix4},uWh:{value:[new o.Vector3,new o.Vector3,new o.Vector3,new o.Vector3]},uWR:{value:.34},uCarY:{value:new o.Vector2(0,1.2)}};function Z0(t){if(!t||t.userData.carAO||!t.isMeshStandardMaterial)return;t.userData.carAO=!0;const e=t.onBeforeCompile;t.onBeforeCompile=(n,r)=>{e&&e(n,r),Object.assign(n.uniforms,Sa),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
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
        }`)};const a=t.customProgramCacheKey;t.customProgramCacheKey=()=>"carAO"+(a?a.call(t):"")}async function Q0(t){if(Ga[t])return Ga[t];const[e,a]=await Promise.all([fr.loadAsync(ca(`models/${t}.glb`)),fr.loadAsync(ca(`models/${t}.lod2.glb`))]),n=e.scene,r=Oo.paint_materials[t],c=[],l=Us(n);n.traverse(M=>{if(!M.isMesh)return;M.castShadow=!0,M.receiveShadow=!0;const A=(Array.isArray(M.material)?M.material:[M.material]).map(k=>{if(k.envMapIntensity=1.1,k.transmission>0&&(k.transmission=0,k.transparent=!0,k.opacity=.25),k.transparent&&(k.depthWrite=!1),k.name===r){let _=c.find(O=>O.userData.src===k);return _||(_=new o.MeshPhysicalMaterial,o.MeshStandardMaterial.prototype.copy.call(_,k),_.clearcoat=1,_.clearcoatRoughness=.06,_.envMapIntensity=1.25,_.vertexColors=!1,_.map=null,_.userData.src=k,c.push(_)),_}return k});M.material=Array.isArray(M.material)?A:A[0]});const w=new o.Box3().setFromObject(n);let g=0;n.traverse(M=>{if(!M.isMesh||/^wheel_/.test(M.name))return;const u=M.geometry.attributes.position,A=new o.Vector3;M.updateWorldMatrix(!0,!1);for(let k=0;k<u.count;k+=5)A.fromBufferAttribute(u,k).applyMatrix4(M.matrixWorld),Math.abs(A.z)<1.1&&Math.abs(A.x)<.4&&(g=Math.max(g,A.y))});let d=0,f=0;n.traverse(M=>{if(!M.isMesh||/^wheel_/.test(M.name))return;const u=M.geometry.attributes.position,A=new o.Vector3;M.updateWorldMatrix(!0,!1);for(let k=0;k<u.count;k+=7)A.fromBufferAttribute(u,k).applyMatrix4(M.matrixWorld),Math.abs(A.z)<1.1&&Math.abs(A.x)<.4&&A.y>g-.03&&(d+=A.z,f++)}),d=f?d/f:0;const m=K0[t]||[0,0,0],p=new o.Vector3(.37+m[0],g-.17+m[1],d-.12+m[2]),b=[];n.traverse(M=>{M.isMesh&&(Array.isArray(M.material)?M.material:[M.material]).forEach(u=>{u.transparent&&/glass|window/i.test(u.name)&&!b.find(A=>A.m===u)&&b.push({m:u,o:u.opacity})})});const z=l.FL?l.FL.userData.radius:.34,s=l.FL&&l.RL?Math.abs(l.FL.position.z-l.RL.position.z):2.6,h=new Map;n.traverse(M=>{M.isMesh&&!Array.isArray(M.material)&&h.set(M.material.name,M.material)}),location.search.includes("noub")||(await Gn(n,{textured:!0,paintName:r,skip:M=>Ds(M)||Ls(M)}),await Ns(l,{textured:!0,paintName:r})),Bs(l);const y=a.scene;[...y.children].filter(M=>/^wheel_/i.test(M.name)).forEach(M=>y.remove(M)),await Gn(y,{textured:!1,lookup:h,paintName:r});const C=[];y.traverse(M=>{if(!M.isMesh)return;if(M.name==="uber:glass"){C.push(M);return}M.material=Y0,M.castShadow=!0,M.receiveShadow=!1;const u=M.geometry.attributes.position,A=M.geometry.attributes.normal;for(let k=0;k<u.count;k++)u.setXYZ(k,u.getX(k)-A.getX(k)*.06,u.getY(k)-A.getY(k)*.06,u.getZ(k)-A.getZ(k)*.06);u.needsUpdate=!0,M.geometry.computeBoundingSphere()}),C.forEach(M=>M.parent.remove(M)),n.add(y);const U=[];y.traverse(M=>{M.isMesh&&U.push(M)}),n.traverse(M=>{M.isMesh&&(M.userData.shadowOnly||(y.getObjectById(M.id)||(M.castShadow=!1,M.receiveShadow=!0),y.getObjectById(M.id)||[].concat(M.material).forEach(u=>{Z0(u),Pa(u)})))});const B=["FL","FR","RL","RR"].map(M=>l[M]?new o.Box3().setFromObject(l[M]).getCenter(new o.Vector3):new o.Vector3(0,z,99));return Ga[t]={key:t,group:n,wheels:l,paintMats:c,eye:p,radius:z,wheelbase:s,box:w,glass:b,aoWheels:B,hitMeshes:U},Ga[t]}async function J0(t){const e=await Q0(t);Ue&&qo.remove(Ue.group),Ue=e,qo.add(e.group),e.aoWheels.forEach((a,n)=>Sa.uWh.value[n].copy(a)),Sa.uWR.value=e.radius,Sa.uCarY.value.set(e.box.min.y,e.box.max.y);{const a=e.box.getSize(new o.Vector3),n=e.box.getCenter(new o.Vector3),r=a.x*1.55,c=a.z*1.3;if(!e.contact){const l=["FL","FR","RL","RR"].filter(w=>e.wheels[w]).map(w=>{const g=e.wheels[w];return[(g.position.x-n.x)/r+.5,.5+(g.position.z-n.z)/c*1]});e.contact=X0(l)}na.material.map=e.contact,na.material.needsUpdate=!0,na.scale.set(r,1,c),na.position.set(n.x,e.box.min.y+.012,n.z)}}let wt=1,En=55,Eo=En/3.6,Io=40;const ro=new o.Vector3,gt=new o.Vector3,yn=new o.Vector3,tn=new o.Vector3,fn=new o.Vector3(0,0,-1),vr=new o.Matrix4,Mn=new o.Vector3,bn=new o.Vector3,ta=new o.Vector3,gr=new o.Vector3;function us(){return(Io%lt+lt)%lt}const hs=new o.Vector3(0,1,0),ec=new o.Vector3;function Hn(t){const e=En/3.6;Eo+=(e-Eo)*(1-Math.exp(-t*.8)),Io+=wt*Eo*t;const a=us(),n=Ue?Ue.wheelbase:2.6;Et(a+wt*n/2,Jo,.035*(1-(Jo/Gt)**2),Mn),Et(a-wt*n/2,Jo,.035*(1-(Jo/Gt)**2),bn),ro.addVectors(Mn,bn).multiplyScalar(.5),gt.subVectors(Mn,bn).normalize(),yn.crossVectors(gt,hs).normalize(),tn.crossVectors(yn,gt).normalize();const r=(Qa(a+4)-Qa(a-4))/8,c=wt*o.MathUtils.clamp(-r*Eo*Eo*.0016,-.035,.035);if(vr.makeBasis(ec.copy(yn).negate(),tn,gt),qo.position.copy(ro),qo.quaternion.setFromRotationMatrix(vr),Ue&&Ue.wheels){Ue.spin=(Ue.spin||0)+Eo*t/(Ue.radius||.34),Et(a+wt*(3+n/2),Jo,0,ta),Et(a+wt*(3-n/2),Jo,0,gr),ta.sub(gr).normalize();const l=Math.atan2(gt.z*ta.x-gt.x*ta.z,gt.x*ta.x+gt.z*ta.z),w=Math.atan(n*l/3);Ue.steer=(Ue.steer||0)+(w-(Ue.steer||0))*(1-Math.exp(-t*6)),_s(Ue.wheels,Ue.spin,o.MathUtils.clamp(Ue.steer,-.5,.5))}Ue&&(Ue.group.rotation.z=c,Ue.group.updateWorldMatrix(!0,!1),Sa.uCarInv.value.copy(Ue.group.matrixWorld).invert()),fn.lerp(gt,1-Math.exp(-t*2.2)).normalize(),Ua.position.set(ro.x,0,ro.z)}function tc(){la.position.x=Ce.position.x,la.position.z=Ce.position.z,rn.position.copy(Ce.position)}const oc=new o.Vector3,ac=new o.Vector3;function kt(t,e,a=!1){const n=a?fn:gt,r=oc.crossVectors(n,hs).normalize(),c=ac.crossVectors(r,n).normalize();return e.copy(ro).addScaledVector(r,t[0]*wt).addScaledVector(c,t[1]).addScaledVector(n,t[2])}const Mo=new o.Vector3,No=new o.Vector3;let Ye=null;const kn=new o.Vector3,ds=new o.Vector3;let ps=45;function nc(){const t=Ue?Ue.eye:new o.Vector3(.37,1,-.3);return[-t.x*wt,t.y,t.z]}const _n=new o.PointLight(16774374,0,2.6,2);qo.add(_n);function un(t){Ue&&(Ue.glass.forEach(({m:e,o:a})=>e.opacity=t?Math.min(a,.1):a),_n.intensity=t?.9:0,_n.position.set(0,Ue.eye.y-.3,Ue.eye.z+.45))}const Sn=new o.Vector3,wr=new o.Vector3,ja=new o.Vector3,rc=new o.Vector3(0,1,0);function xr(t){return Sn.crossVectors(gt,rc).normalize(),wr.crossVectors(Sn,gt).normalize(),ja.subVectors(t,ro),[ja.dot(Sn)*wt,ja.dot(wr),ja.dot(gt)]}const sc=21,cc=(t,e=6)=>Math.log1p(Math.exp(e*t))/e;function ic(t,e,a){const n=Math.PI/2+t/sc*Math.PI*2,r=Math.sin(n),c=5.05+.75*Math.tanh(r*2.5);return kt([r*c,1.5+1.7*cc(r+.2),Math.cos(n)*6.2],e),kt([0,.6,0],a),44}const lc=["drone","chase","cockpit","wheel","aerial","roadside"],ms={cockpit:.01,wheel:.02,chase:.15,drone:.25,aerial:.5,roadside:.25};let Go={name:"drone",t:0},qt=null;const Ya=[["drone",12],["wheel",7],["chase",8],["aerial",10],["roadside",0],["cockpit",8]];function fc(t,e,a){const n=Go;switch(n.t+=t,n.name){case"chase":return kt([Math.sin(n.t*.31)*.45,1.6,-7.4],e,!0),kt([0,.75,4],a,!0),50;case"cockpit":{const r=nc(),c=Math.sin(n.t*1.9)*.004+Math.sin(n.t*.7)*.003;return kt([r[0],r[1]+c,r[2]],e),kt([r[0]*.55,r[1]-.17,r[2]+14],a),66}case"wheel":return kt([1.55,.34,2.9],e),kt([.85,.32,-.7],a),46;case"aerial":{const r=Math.sin(n.t/30*Math.PI*2);return kt([17+5*r,24+2*Math.sin(n.t*.17),-26+7*r],e),kt([-1,0,13],a),40}case"roadside":return(n.anchor===void 0||wt*(Io-n.anchor)>30)&&(n.anchor=Io+wt*(70+Math.random()*30),n.passes=(n.passes||0)+1,Ye=null,zo=!1),Et(n.anchor-(Io-us()),-4.05,1.05,e),a.copy(ro).addScaledVector(tn,.55),o.MathUtils.clamp(9+e.distanceTo(ro)*.5,14,48);default:return ic(n.t,e,a)}}function Vn(t,e){const a=Go.name;Go={name:t,t:0},Ce.near=ms[t]||.05,Ce.updateProjectionMatrix(),un(t==="cockpit"),e==="blend"&&a!=="roadside"&&t!=="roadside"?Ye={fromL:xr(kn),lookL:xr(ds),fov:ps,t:0,dur:1.6,local:!0}:(Ye=null,zo=!1)}function Fc(t){if(!_t){if(t==="auto"){qt={i:0,t:0},Vn(Ya[0][0],"cut");return}lc.includes(t)&&(qt=null,Vn(t,"blend"))}}function uc(t){qt.t+=t;const[e,a]=Ya[qt.i];(e==="roadside"?(Go.passes||0)>=2:qt.t>a)&&(qt.i=(qt.i+1)%Ya.length,qt.t=0,Vn(Ya[qt.i][0],"cut"))}let Ma=null,_t=null;const on=t=>[-wt*t[0],t[1],t[2]];function hc(t){const e=(a,n,r)=>{a[n]!==r&&(a[n]=r,(n==="map"||n==="vertexColors")&&(a.needsUpdate=!0))};if(t&&Oo.paints[t]){const a=Oo.paints[t];Ue.paintMats.forEach(n=>{e(n,"map",null),e(n,"vertexColors",!1),n.color.setRGB(...a.color,o.LinearSRGBColorSpace),n.metalness=a.metal,n.roughness=a.rough}),Ue.paint=t}else Ue.paintMats.forEach(a=>{const n=a.userData.src;e(a,"map",n.map),e(a,"vertexColors",n.vertexColors),a.color.copy(n.color),a.metalness=n.metalness,a.roughness=n.roughness}),Ue.paint=null}function yr(t){const e=new Set,a=r=>{r&&r.isTexture&&!r.isRenderTargetTexture&&e.add(r)},n=r=>{r&&(Array.isArray(r.value)?r.value.forEach(a):a(r.value))};return t.traverse(r=>{[].concat(r.material||[]).forEach(c=>{Object.values(c).forEach(a),c.uniforms&&Object.values(c.uniforms).forEach(n);const l=Pe.properties.get(c);l&&l.uniforms&&Object.values(l.uniforms).forEach(n)})}),$e.environment&&a($e.environment),[...e]}let Mr=!1;async function dc(){const t=Pe.getContext();await S0(),await qn(Pe,yr($e)),await Vs(Pe,$e,Ce,$e,at,3),await pc(),await qn(Pe,yr($e)),Sr||(Sr=!0,await mc());const e=ot.lights,a=Mr?1:e.length;Mr=!0;for(let n=0;n<a;n++){await Cr(t),ba=n;try{vc()}finally{ba=-1}Rr(t)}}let br=!1,Sr=!1;async function pc(){if(br)return;br=!0;const t=new Set,e=new Set,a=(l,w)=>l&&l.isMaterial&&w.add(l);Vt.passes.forEach((l,w)=>{const g=w===Vt.passes.length-1?e:t;a(l.material,g),l.fsQuad&&a(l.fsQuad.material,g),l.quad&&a(l.quad.material,g);for(const d of Object.values(l))a(d,g),Array.isArray(d)&&d.forEach(f=>a(f,g))});const n=new o.OrthographicCamera(-1,1,1,-1,0,1),r=new o.PlaneGeometry(2,2),c=Pe.getRenderTarget();for(const[l,w]of[[t,Vt.renderTarget1],[e,null]]){if(!l.size)continue;const g=new o.Scene;l.forEach(f=>{const m=new o.Mesh(r,f);m.frustumCulled=!1,g.add(m)}),Pe.setRenderTarget(w);const d=Pe.compileAsync(g,n);Pe.setRenderTarget(c);try{await d}catch{}}r.dispose()}async function mc(){const t=[];$e.traverse(f=>{f.frustumCulled&&(f.isMesh||f.isPoints)&&(f.frustumCulled=!1,t.push(f))}),po&&po.showAll();const e=[];$e.traverse(f=>{(f.isMesh||f.isPoints)&&f.visible&&e.push(f)});const a=new o.Vector4,n=new o.Vector4;let r=!1,c=!0;const l=new Set,w=f=>{const m=f.geometry;return(m.index?m.index.count:m.attributes.position?m.attributes.position.count:0)/3*(f.count||1)},g=f=>{e.forEach(m=>m.visible=!f),f&&(a.copy(at.viewport),n.copy(at.scissor),r=at.scissorTest,c=Pe.autoClear),f?(at.viewport.set(0,0,8,8),at.scissor.set(0,0,8,8),at.scissorTest=!0,Pe.autoClear=!0,Ce.layers.enableAll()):(at.viewport.copy(a),at.scissor.copy(n),at.scissorTest=r,Pe.autoClear=c,Ce.layers.set(0)),ot.lights.forEach((m,p)=>{m.shadow.autoUpdate=!f,m.shadow.needsUpdate=f&&p===0})},d=Pe.getContext();for(let f=0;f<e.length;){await Cr(d),g(!0);let m=0,p=0;const b=[],z=jn()?25e4:12e4,s=jn()?3:2;for(;f<e.length&&(m<z&&p<s||!b.length);){const h=e[f++];b.push(h),m+=w(h);for(const y of[].concat(h.material||[]))l.has(y)||(l.add(y),p++)}b.forEach(h=>h.visible=!0),Pe.setRenderTarget(at),Pe.render($e,Ce),Pe.setRenderTarget(null),g(!1),Rr(d)}t.forEach(f=>f.frustumCulled=!0),po&&(po.endShowAll(),po.update(Ce.position))}function vc(){const t=_t;_t=null;const e=[at,Vt.renderTarget1,Vt.renderTarget2,sa.renderTargetBright,...sa.renderTargetsHorizontal||[],...sa.renderTargetsVertical||[]].filter(Boolean),a=e.map(c=>[c.scissor.clone(),c.scissorTest]);e.forEach(c=>{c.scissor.set(0,0,8,8),c.scissorTest=!0});const n=Pe.getScissor(new o.Vector4),r=Pe.getScissorTest();Pe.setScissor(0,0,4,4),Pe.setScissorTest(!0);try{vs(1/60,!0)}finally{e.forEach((c,l)=>{c.scissor.copy(a[l][0]),c.scissorTest=a[l][1]}),Pe.setScissor(n),Pe.setScissorTest(r),_t=t,zo=!1}}let zr=null,Xa=Promise.resolve();function In(t,e=null,a=1){const n=`${t}|${e}`;return Xa=Xa.then(async()=>{if(zr===n){wt=a;return}Oo||(Oo=await fetch(Lr).then(r=>r.json())),await gs,await J0(t),hc(e),wt=a,Hn(0),fn.copy(gt),await an(Ue,1),await an(Ue,-1),await dc(),zr=n}).catch(r=>console.error(r)),Xa}async function gc(t,e,a){return await In(t,e,a),wt=a,Io=40+Math.random()*lt,Eo=En/3.6,Hn(0),fn.copy(gt),Go={name:"drone",t:0},qt=null,Ye=null,un(!0),zo=!1,{eye:Ue.eye.clone(),box:Ue.box.clone(),enter:await an(Ue,1),exit:await an(Ue,-1)}}async function an(t,e){const a=e>0?"openL":"openR";if(t[a])return t[a];const n=t.group;n.updateWorldMatrix(!0,!0);const r=t.eye,c=.85,l=r.y-.5,w=.03,g=31,d=r.z-1.1,f=.04,m=56,p=new Uint8Array(g*m),b=new o.Matrix4().copy(n.matrixWorld).invert(),z=new o.Matrix4,s=new o.Vector3,h=new o.Vector3,y=new o.Vector3;for(const M of t.hitMeshes){M.updateWorldMatrix(!0,!1),z.multiplyMatrices(b,M.matrixWorld);const u=M.geometry.attributes.position,A=M.geometry.index,k=A?A.count:u.count;for(let _=0;_+2<k;_+=3){_%1536===0&&Lt()&&await Nt();const O=A?A.getX(_):_,q=A?A.getX(_+1):_+1,te=A?A.getX(_+2):_+2;if(s.fromBufferAttribute(u,O).applyMatrix4(z),h.fromBufferAttribute(u,q).applyMatrix4(z),y.fromBufferAttribute(u,te).applyMatrix4(z),Math.max(s.x*e,h.x*e,y.x*e)<c)continue;const Q=Math.min(s.y,h.y,y.y),v=Math.max(s.y,h.y,y.y),L=Math.min(s.z,h.z,y.z),K=Math.max(s.z,h.z,y.z),he=Math.max(0,Math.floor((Q-l)/w)),oe=Math.min(g-1,Math.ceil((v-l)/w)),re=Math.max(0,Math.floor((L-d)/f)),$=Math.min(m-1,Math.ceil((K-d)/f));if(he>oe||re>$)continue;const G=(h.z-y.z)*(s.y-y.y)+(y.y-h.y)*(s.z-y.z);for(let J=he;J<=oe;J++){const de=l+J*w;for(let ve=re;ve<=$;ve++){const De=d+ve*f;if(Math.abs(G)<1e-9){p[J*m+ve]=1;continue}const ke=((h.z-y.z)*(de-y.y)+(y.y-h.y)*(De-y.z))/G,Ee=((y.z-s.z)*(de-y.y)+(s.y-y.y)*(De-y.z))/G,We=1-ke-Ee;ke>=-.02&&Ee>=-.02&&We>=-.02&&(p[J*m+ve]=1)}}}}const C=[];for(let M=0;M<g;M++)for(let u=0;u<m;u++)p[M*m+u]&&C.push([l+M*w,d+u*f]);let U=null,B=-1e9;for(let M=0;M<g;M++)for(let u=0;u<m;u++){if(u===0&&Lt()&&await Nt(),p[M*m+u])continue;const A=l+M*w,k=d+u*f;let _=.3;for(const[q,te]of C){const Q=Math.hypot(A-q,k-te);Q<_&&(_=Q)}const O=Math.min(_,.2)*4-Math.abs(A-r.y)*.5-Math.abs(k-r.z)*.25;O>B&&(B=O,U={y:A,z:k,clear:_,blocked:C.length})}return t[a]=U||{y:r.y,z:r.z,clear:0}}function wc(t,e,a){_t={pos:t,look:e,fov:a},Ce.near=.01,Ce.updateProjectionMatrix(),un(!0)}function Pc(){const t=_t;_t=null,un(!1),Go={name:"drone",t:0},qt=null,Ce.near=.08,Ce.updateProjectionMatrix(),Ye={fromL:on(t.pos),lookL:on(t.look),fov:t.fov,t:0,dur:3.6,local:!0}}let Ar=0;function vs(t,e=!0){Ra.value+=t,Hn(t);let a;if(_t?(kt(on(_t.pos),Mo),kt(on(_t.look),No),a=_t.fov):(qt&&uc(t),a=fc(t,Mo,No)),Ye&&!_t){Ye.local&&(kt(Ye.fromL,Ye.from||(Ye.from=new o.Vector3)),kt(Ye.lookL,Ye.look||(Ye.look=new o.Vector3))),Ye.t+=t;const r=Math.min(1,Ye.t/Ye.dur),c=r*r*r*(r*(r*6-15)+10);Mo.lerpVectors(Ye.from,Mo,c),No.lerpVectors(Ye.look,No,c),a=Ye.fov+(a-Ye.fov)*c,r>=1&&(Ye=null)}Ma&&(Mo.set(...Ma.p),No.set(...Ma.l),a=Ma.fov),_t||(Ce.near=Ye?.03:ms[Go.name]||.05);const n=!_t&&Ce.aspect<.9?Math.min(80,a*(1+(.9-Ce.aspect)*.9)):a;if(Ce.position.copy(Mo),Ce.lookAt(No),(Math.abs(Ce.fov-n)>.01||Ce.near!==Ar)&&(Ce.fov=n,Ce.updateProjectionMatrix(),Ar=Ce.near,ot.updateFrustums()),Mo.distanceToSquared(kn)>900&&(zo=!1),kn.copy(Mo),ds.copy(No),ps=a,!e){zo=!1;return}po&&po.update(Ce.position),tc(),Ce.updateMatrixWorld(),y0(),qa.multiplyMatrices(Ce.projectionMatrix,Ce.matrixWorldInverse),aa.uniforms.uInvVP.value.copy(qa).invert(),aa.uniforms.uPrevVP.value.copy(zo?ir:qa),aa.uniforms.uAmt.value=t>0?o.MathUtils.clamp(1/120/t,0,1.5):0,aa.uniforms.uCar.value.copy(ro).addScaledVector(tn,.6),ir.copy(qa),zo=!0,ia.uniforms.uTime.value=Ra.value%100,Vt.render(t),window.__csmAB&&(window.__csmAB=0,(window.__csmABres||=[]).push(M0(t)))}const Tc=$0;let po=null;const gs=Js({L:lt,SEA:$t,ROAD:Gt,point:Et,frame:_a,mountainH:Aa,seaH:Ot,mountainFn:V0,seaFn:F0,isMobile:Za,world:ka,csmify:Pa,timeU:Ra,terrainMat:rs,grassFadeU:os,tFadeFree:H0,aniso:Ta,SUN:jt,densMul:[1,.7,.45,.3][Wo],houses:no.nearSpec||[]}).then(t=>{po=t,t.setScale(en[Wo].grass)});$e.traverse(t=>{t.material&&[].concat(t.material).forEach(Pa)});$e.traverse(t=>{t.isLight&&t.layers.enableAll()});async function Uc(t,e,a){Oo||(Oo=await fetch(Lr).then(n=>n.json())),await gs,await In(t,e,a),await Xa}export{lc as cameras,Dn as canvas,lr as hooks,Tc as names,In as preload,gc as prepare,Pc as releaseToOrbit,Fc as setCamera,wc as setManual,Vc as setSize,vs as tick,Uc as warm};
