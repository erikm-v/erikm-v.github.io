import*as o from"three";import{GLTFLoader as jr}from"three/addons/loaders/GLTFLoader.js";import{DRACOLoader as $r}from"three/addons/loaders/DRACOLoader.js";import{CSM as Kr}from"three/addons/csm/CSM.js";import{EffectComposer as Yr}from"three/addons/postprocessing/EffectComposer.js";import{Pass as Xr,FullScreenQuad as Zr}from"three/addons/postprocessing/Pass.js";import{ShaderPass as Qr}from"three/addons/postprocessing/ShaderPass.js";import{UnrealBloomPass as Jr}from"three/addons/postprocessing/UnrealBloomPass.js";import{OutputPass as es}from"three/addons/postprocessing/OutputPass.js";import{b as ts,y as os,p as as,q as Na,T as ns,g as rs,F as ss,r as cs,u as Fn,i as is,a as ls,c as fs,w as us,d as hs}from"./main-BReJLY4X.js";import"three/addons/postprocessing/RenderPass.js";import"three/addons/utils/BufferGeometryUtils.js";const ao=(e,t,n)=>Math.min(n,Math.max(t,e)),ht=(e,t,n)=>{const a=ao((n-e)/(t-e),0,1);return a*a*(3-2*a)},St=3,Ae=320,Ft=St*Ae,Vn=Ae/256,Ye={cypSpray:0,cypBody:1,macchia:2,oleander:3,cistus:4,broom:5,bougain:6,solid:7,agave:8};function Qo(e){let t=e*48271%2147483647;return t<=0&&(t+=2147483646),()=>((t=t*16807%2147483647)-1)/2147483646}function ds(){const e=()=>{const c=document.createElement("canvas");return c.width=c.height=Ft,c},t=e(),n=e(),a=t.getContext("2d"),r=n.getContext("2d");r.fillStyle="#000",r.fillRect(0,0,Ft,Ft);const i={0:"#1f3a1c",1:"#17301d",2:"#4f6f34",3:"#3b6a28",4:"#5f7f48",5:"#4f8028",6:"#3b6a28",7:"#ffffff",8:"#6a8a60"};function p(c,u,f,M,S,E){c.beginPath(),c.moveTo(0,0),c.bezierCurveTo(M,-f*.25,M*.85,-f*.75,0,-f),c.bezierCurveTo(-M*.85,-f*.75,-M,-f*.25,0,0),c.closePath(),c.fillStyle=u==="a"?"#fff":S,c.fill(),E&&u==="c"&&(c.strokeStyle=E,c.lineWidth=Math.max(.6,M*.14),c.beginPath(),c.moveTo(0,-f*.04),c.lineTo(0,-f*.92),c.stroke())}const C=(c,u,f)=>{const M=c.map((S,E)=>Math.round(S+(u[E]-S)*f));return`rgb(${M[0]},${M[1]},${M[2]})`};function v(c,u,f,M,S){const E=Qo(M),I=f%St*Ae,d=Math.floor(f/St)*Ae;if(c.save(),c.beginPath(),c.rect(I+3,d+3,Ae-6,Ae-6),c.clip(),c.translate(I+Ae/2,d+Ae/2),c.scale(Vn,Vn),S.twig&&u==="c"){c.strokeStyle="#5a4630",c.lineWidth=2;for(let l=0;l<S.twig;l++){const A=E()*6.28;c.beginPath(),c.moveTo(0,0),c.quadraticCurveTo(Math.cos(A)*50,Math.sin(A)*50,Math.cos(A+.3)*96,Math.sin(A+.3)*96),c.stroke()}}for(let l=0;l<S.n;l++){const A=l/S.n,k=Math.sqrt(E())*S.spread,F=E()*6.28;c.save(),c.translate(Math.cos(F)*k,Math.sin(F)*k),c.rotate(F+Math.PI/2+(E()<.28?Math.PI:0)+(E()-.5)*S.scatter);const W=S.len[0]+E()*(S.len[1]-S.len[0]),Q=S.wid[0]+E()*(S.wid[1]-S.wid[0]),G=ao(A*.8+E()*.4,0,1)*(S.litScale??1);if(S.needle){c.strokeStyle=u==="a"?"#fff":C(S.dark,S.light,G),c.lineWidth=Q;for(let j=0;j<S.needle;j++){const h=(j/S.needle-.5)*1.5+(E()-.5)*.2;c.beginPath(),c.moveTo(0,0),c.lineTo(Math.sin(h)*W,-Math.cos(h)*W),c.stroke()}}else p(c,u,W,Q,C(S.dark,S.light,G),S.rib?C(S.light,[255,255,220],.35):null);c.restore()}if(S.flowers)for(let l=0;l<S.flowers.n;l++){const A=Math.sqrt(E())*(S.spread*.92),k=E()*6.28,F=Math.cos(k)*A,W=Math.sin(k)*A,Q=S.flowers.size*(.7+E()*.6),G=S.flowers.cols[Math.floor(E()*S.flowers.cols.length)];if(S.flowers.round)c.fillStyle=u==="a"?"#fff":G,c.beginPath(),c.ellipse(F,W,Q,Q*S.flowers.round,E()*3,0,6.28),c.fill(),u==="c"&&(c.fillStyle="rgba(255,255,255,0.22)",c.beginPath(),c.ellipse(F-Q*.2,W-Q*.25,Q*.45,Q*.3,0,0,6.28),c.fill());else{for(let j=0;j<5;j++){const h=j/5*6.28+F;c.fillStyle=u==="a"?"#fff":G,c.beginPath(),c.arc(F+Math.cos(h)*Q*.62,W+Math.sin(h)*Q*.62,Q*.6,0,6.28),c.fill()}u==="c"&&S.flowers.eye&&(c.fillStyle=S.flowers.eye,c.beginPath(),c.arc(F,W,Q*.3,0,6.28),c.fill())}}c.restore()}const y={[Ye.cypSpray]:{n:90,spread:92,len:[24,44],wid:[2.2,3.2],needle:7,dark:[8,28,16],light:[34,68,32],scatter:2.2},[Ye.macchia]:{n:300,spread:100,len:[22,34],wid:[3.8,5.8],dark:[30,56,32],light:[100,134,76],scatter:2,twig:6},[Ye.oleander]:{n:170,spread:96,len:[32,46],wid:[5.5,8],dark:[22,54,30],light:[78,124,58],scatter:1.5,rib:!0,twig:4,flowers:{n:14,size:13,cols:["#e8588c","#f07aa4","#f7a6c0","#fff0f4"],eye:"#f6d27a"}},[Ye.cistus]:{n:200,spread:96,len:[20,30],wid:[6,9],dark:[66,92,58],light:[146,172,118],scatter:1.8,flowers:{n:20,size:11,cols:["#ffffff","#f6f1f6","#f3dce8"],eye:"#f2c230"}},[Ye.broom]:{n:230,spread:98,len:[30,48],wid:[1.7,2.4],needle:3,dark:[36,90,34],light:[112,164,60],scatter:2,flowers:{n:44,size:7.5,cols:["#f9c80e","#fbd83a","#f5b700"],round:.75}},[Ye.bougain]:{n:140,spread:96,len:[26,36],wid:[8,12],dark:[30,66,28],light:[82,130,50],scatter:1.7,twig:4,flowers:{n:64,size:10,cols:["#c2185b","#d81b78","#e640a0","#b0125a"],round:.8}}};for(const[c,u]of Object.entries(y)){const f=+c,M=f%St*Ae,S=Math.floor(f/St)*Ae;a.fillStyle=i[f],a.fillRect(M,S,Ae,Ae),f!==Ye.cypSpray&&v(a,"c",f,4e3+f*31,{...u,n:Math.round(u.n*7),spread:182,twig:0,litScale:.62,len:u.len.map(I=>I*.4),wid:u.wid.map(I=>I*.4*(u.needle?1.5:1)),flowers:u.flowers?{...u.flowers,size:u.flowers.size*.55,n:Math.round(u.flowers.n*4.5)}:null}),v(a,"c",f,1e3+f*17,u),v(r,"a",f,1e3+f*17,u)}{const c=Ye.cypBody,u=c%St*Ae,f=Math.floor(c/St)*Ae,M=Qo(77);a.save(),a.beginPath(),a.rect(u,f,Ae,Ae),a.clip(),a.fillStyle="#0e2216",a.fillRect(u,f,Ae,Ae);const S=(l,A,k,F,W,Q)=>{for(const G of[0,-Ae,Ae]){const j=l+G;j<-20||j>Ae+20||(a.strokeStyle=Q,a.lineWidth=W,a.lineCap="round",a.beginPath(),a.moveTo(u+j,f+A),a.quadraticCurveTo(u+j+Math.sin(F)*k*.5,f+A-Math.cos(F)*k*.5*.55,u+j+Math.sin(F)*k,f+A-Math.cos(F)*k*.55),a.stroke())}};for(let l=0;l<4200;l++){const A=Math.pow(M(),1.5),k=Math.round(10+A*46),F=Math.round(30+A*62),W=Math.round(18+A*28);S(M()*Ae,M()*Ae,7+M()*12,(M()-.5)*1.6,1.6+M()*2.2,`rgb(${k},${F},${W})`)}for(let l=0;l<260;l++)S(M()*Ae,M()*Ae,6+M()*8,(M()-.5)*1.4,1.4+M()*1.4,`rgba(${86+Math.round(M()*30)},${116+Math.round(M()*24)},50,0.75)`);for(let l=0;l<160;l++){const A=M()*Ae,k=M()*Ae,F=5+M()*12;for(const W of[0,-Ae,Ae])a.fillStyle="rgba(4,12,8,0.38)",a.beginPath(),a.ellipse(u+A+W,f+k,F*.7,F,0,0,6.28),a.fill()}a.restore(),r.fillStyle="#fff",r.fillRect(u,f,Ae,Ae);{const l=Ye.agave,A=l%St*Ae,k=Math.floor(l/St)*Ae,F=Qo(91);a.fillStyle="#53734f",a.fillRect(A,k,Ae,Ae);for(let W=0;W<70;W++){const Q=F()*6.2832,G=70+F()*90,j=5+F()*6,h=F();a.fillStyle=`rgb(${Math.round(72+h*56)},${Math.round(104+h*56)},${Math.round(74+h*36)})`,a.save(),a.translate(A+Ae/2,k+Ae/2),a.rotate(Q),a.beginPath(),a.moveTo(0,0),a.quadraticCurveTo(G*.5,-j,G,0),a.quadraticCurveTo(G*.5,j,0,0),a.fill(),a.restore()}r.fillStyle="#fff",r.fillRect(A,k,Ae,Ae)}const E=Ye.solid,I=E%St*Ae,d=Math.floor(E/St)*Ae;a.fillStyle="#fff",a.fillRect(I,d,Ae,Ae),r.fillStyle="#fff",r.fillRect(I,d,Ae,Ae)}const g=a.getImageData(0,0,Ft,Ft).data,w=r.getImageData(0,0,Ft,Ft).data,m=new Uint8Array(Ft*Ft*4);for(let c=0;c<Ft*Ft;c++)m[c*4]=g[c*4],m[c*4+1]=g[c*4+1],m[c*4+2]=g[c*4+2],m[c*4+3]=w[c*4];const b=new o.DataTexture(m,Ft,Ft,o.RGBAFormat);return b.colorSpace=o.SRGBColorSpace,b.generateMipmaps=!0,b.minFilter=o.LinearMipmapLinearFilter,b.magFilter=o.LinearFilter,b.wrapS=b.wrapT=o.ClampToEdgeWrapping,b.anisotropy=4,b.needsUpdate=!0,b}const Uo=e=>{const n=1/St,a=e%St*n+.012*n,r=Math.floor(e/St)*n+.012*n;return[a,r,n*(1-2*.012),n*(1-2*.012)]},Xe=(e,t,n)=>new o.Vector3(e,t,n),Va=new o.Vector3,nn=new o.Vector3,rn=new o.Vector3,ps=1,ms=.8,vs=.55;class gn{constructor(){this.P=[],this.N=[],this.UV=[],this.C=[],this.W=[],this.I=[]}vert(t,n,a,r,i,p){return this.P.push(t.x,t.y,t.z),this.N.push(n.x,n.y,n.z),this.UV.push(a[0],a[1]),this.C.push(r[0],r[1],r[2]),this.W.push(i,p),this.P.length/3-1}quad(t,n,a,r,i,p,C,v,y){const g=this.P.length/3;[t,n,a,r].forEach(u=>{this.P.push(u.x,u.y,u.z),this.N.push(i.x,i.y,i.z),this.C.push(C[0],C[1],C[2]),this.W.push(v,y)});const[w,m,b,c]=p;this.UV.push(w,m,w+b,m,w,m+c,w+b,m+c),this.I.push(g,g+1,g+2,g+1,g+3,g+2)}geo(){const t=new o.BufferGeometry;return t.setAttribute("position",new o.Float32BufferAttribute(this.P,3)),t.setAttribute("normal",new o.Float32BufferAttribute(this.N,3)),t.setAttribute("uv",new o.Float32BufferAttribute(this.UV,2)),t.setAttribute("color",new o.Float32BufferAttribute(this.C,3)),t.setAttribute("aW",new o.Float32BufferAttribute(this.W,2)),t.setIndex(this.I),t.computeBoundingSphere(),t}}function ar(e,t,n,a,r,i,p,C,v,y){rn.set(0,1,0),Math.abs(n.y)>.92&&rn.set(1,0,0),Va.crossVectors(rn,n).normalize(),nn.crossVectors(n,Va);const g=Math.cos(v),w=Math.sin(v),m=Va.clone().multiplyScalar(g).addScaledVector(nn,w),b=nn.clone().multiplyScalar(g).addScaledVector(Va,-w);m.multiplyScalar(r/2),b.multiplyScalar(i/2);const c=t.clone().sub(m).sub(b),u=t.clone().add(m).sub(b),f=t.clone().sub(m).add(b),M=t.clone().add(m).add(b);e.quad(c,u,f,M,a,Uo(p),C,y,ps)}function nr(e,t,n,a,r,i,p,C,v=.18){const y=[],g=[];for(let u=0;u<=t;u++){const f=[],M=Xe(0,0,0);for(let S=0;S<=n;S++){const E=a(u,S%n);f.push(E),S<n&&M.add(E)}g.push(M.multiplyScalar(1/n)),y.push(f)}const w=e.P.length/3,m=Xe(0,0,0),b=Xe(),c=Xe();for(let u=0;u<=t;u++)for(let f=0;f<=n;f++){const M=Math.max(0,u-1),S=Math.min(t,u+1),E=(f-1+n)%n,I=(f+1)%n;b.subVectors(y[S][f%n],y[M][f%n]),c.subVectors(y[u][I],y[u][E]),m.crossVectors(c,b),m.lengthSq()<1e-12&&m.set(0,1,0),m.normalize();const d=y[u][f%n],l=d.x-g[u].x,A=d.z-g[u].z;l*l+A*A<1e-8?m.set(0,1,0):m.x*l+m.z*A<0&&m.negate(),m.y+=v,m.normalize(),e.vert(d,m,r(u,f),i(u,f%n),p(u),C)}for(let u=0;u<t;u++)for(let f=0;f<n;f++){const M=w+u*(n+1)+f,S=M+1,E=M+(n+1),I=E+1;e.I.push(M,E,S,S,E,I)}}const rr=10,sr=.78,cr=e=>e<.34?.82+.18*Math.sin(e/.34*Math.PI/2):Math.pow(Math.cos((e-.34)/.66*Math.PI/2),.8);function gs(e,t){const n=Qo(e),a=new gn,r=t?10:22,i=t?8:16,p=[n()*6.28,n()*6.28,n()*6.28,n()*6.28],C=(n()-.5)*.5,v=(n()-.5)*.5,y=(w,m)=>sr*cr(w)*(1+.13*Math.sin(m*3+p[0]+w*8)+.09*Math.sin(m*5+p[1]-w*13)+.07*Math.sin(w*19+p[2]+m*2)+(t?0:.05*Math.sin(m*9+p[3]+w*31)))*(1+.06*(1-w)),g=(w,m)=>{const b=y(w,m);return Xe(C*w*w+Math.cos(m)*b,rr*w,v*w*w+Math.sin(m)*b)};if(nr(a,r,i,(w,m)=>g(Math.min(1,w/r),m/i*6.2832),(w,m)=>{const b=Uo(Ye.cypBody);return[b[0]+m/i*b[2],b[1]+(1-w/r)*b[3]]},(w,m)=>{const b=w/r,c=(.5+.5*ht(0,.22,b))*(.94+.1*Math.sin(m*2.3+w*1.7+p[3]));return[c*1.04,c*1.04,c*.92]},w=>w/r,vs,.12),!t)for(let w=0;w<46;w++){const m=.07+.86*n(),b=n()*6.2832,c=g(m,b),u=Xe(Math.cos(b),.15+.5*(1-m),Math.sin(b)).normalize();c.addScaledVector(u,.14);const f=Xe(u.x*.8+(n()-.5)*.7,u.y*.8+(n()-.5)*.7,u.z*.8+(n()-.5)*.7).normalize();u.add(Xe((n()-.5)*.7,(n()-.5)*.7,(n()-.5)*.7)).normalize();const M=(.55+.45*ht(0,.3,m))*(.92+.14*n()),S=.42+n()*.3;ar(a,c,f,u,S,S*1.3,Ye.cypSpray,[M*1.02,M*1.02,M*.9],n()*6.28,m)}return a.geo()}const ws=e=>sr*cr(e),hn=.78;function xs(e,t){const n=Qo(e),a=new gn,r=t?4:8,i=t?8:15,p=[n()*6.28,n()*6.28,n()*6.28],C=(m,b)=>1+.2*Math.sin(b*3+p[0])*Math.sin(m*2+.6)+.12*Math.sin(b*5+p[1]+m*3)+.06*Math.sin(b*8+p[2]-m*4),v=(m,b)=>{const c=m/r*1.78,u=b/i*6.2832;return{th:c,a:u,d:Xe(Math.sin(c)*Math.cos(u),Math.cos(c),Math.sin(c)*Math.sin(u))}},y=(m,b,c,u=1)=>{const f=C(m,b)*u;return Xe(c.x*f,c.y*hn*f,c.z*f)},g=Uo(Ye.macchia);nr(a,r,i,(m,b)=>{const c=v(m,b);return y(c.th,c.a,c.d,.9)},(m,b)=>{const c=v(m,b);return[g[0]+(.5+.5*c.d.x*.94)*g[2],g[1]+(.5+.5*c.d.z*.94)*g[3]]},(m,b)=>{const c=v(m,b),u=.2+.6*ht(0,.8,c.d.y),f=.93+.12*Math.sin(b*1.9+m*2.7+p[1]);return[u*f*1.05*(t?.86:1),u*f*1.04*(t?.86:1),u*f*.92*(t?.84:1)]},m=>.15+.85*(1-m/r)*.6,ms,.28);const w=t?10:54;for(let m=0;m<w;m++){const b=m>w-(t?3:20),c=b?.95+n()*.75:.1+n()*1.4,u=n()*6.2832,f=Xe(Math.sin(c)*Math.cos(u),Math.cos(c),Math.sin(c)*Math.sin(u)),M=y(c,u,f),S=Xe(f.x/1,f.y/hn,f.z/1).normalize();S.y+=.28,S.normalize(),M.addScaledVector(S,.03);const E=Xe(S.x*.7+(n()-.5)*.9,S.y*.7+(n()-.5)*.9,S.z*.7+(n()-.5)*.9).normalize();S.add(Xe((n()-.5)*.8,(n()-.5)*.8,(n()-.5)*.8)).normalize();const I=(.5+.5*ht(-.1,.75,f.y))*(.86+.28*n()),d=(t?1:b?.82:.7)*(.8+n()*.4);ar(a,M,E,S,d,d,Ye.macchia,[I*1.05,I*1.04,I*.92],n()*6.28,.3+.4*f.y)}return a.geo()}function ys(e,t){const n=Qo(e),a=new gn,r=t?8:15,i=Uo(Ye.solid);for(let p=0;p<r;p++){const C=p/r*6.28*1.7+n()*.5,v=.25+n()*1.1,y=.9+n()*.5,g=.17+n()*.05,w=Xe(Math.cos(C),0,Math.sin(C)),m=Xe(-Math.sin(C),0,Math.cos(C)),b=t?2:4,c=[];for(let u=0;u<=b;u++){const f=u/b,M=v*(1-.7*f*f),S=y*f,E=w.clone().multiplyScalar(Math.sin(M)*S*(.7+.3*f)).add(Xe(0,Math.cos(M)*S*.9-.35*f*f*y*(v>.9?1:.3),0)),I=g*Math.sin(Math.PI*Math.min(1,f*1.15+.12))*(1-.1*f),d=[.03+.08*f,.075+.1*f,.07+.06*f],l=Xe(w.x*.5,.85,w.z*.5).normalize(),A=a.P.length/3;for(const k of[-1,1]){const F=E.clone().addScaledVector(m,I*k);a.P.push(F.x,F.y,F.z),a.N.push(l.x,l.y,l.z),a.C.push(d[0],d[1],d[2]),a.W.push(f*.5,.1),a.UV.push(i[0]+.3*i[2],i[1]+.3*i[3])}c.push(A)}for(let u=0;u<b;u++)a.I.push(c[u],c[u]+1,c[u+1],c[u]+1,c[u+1]+1,c[u+1])}return a.geo()}const Pn={cypress:{make:gs,vars:2},bush:{make:xs,vars:1},agave:{make:ys,vars:1}},Tn={cypress:{group:"cypress",tree:!0},macchia:{group:"bush",cell:Ye.macchia,sx:1,sy:1},oleander:{group:"bush",cell:Ye.oleander,sx:.92,sy:1.5},cistus:{group:"bush",cell:Ye.cistus,sx:.85,sy:.8},broom:{group:"bush",cell:Ye.broom,sx:.88,sy:1.35},bougain:{group:"bush",cell:Ye.bougain,sx:1.05,sy:.95},agave:{group:"agave",sx:.9,sy:.9,farGroup:"bush",farCell:Ye.agave,farSy:.5,farSx:1.1}},Ms=o.ShaderChunk.lights_physical_pars_fragment.replace("reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );",`reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
  {
    // thin leaves pass light: sun behind the foliage as seen from the camera (glow), and sun on the far side of the leaf (wrap)
    float bk = saturate( -dot( geometryViewDir, directLight.direction ) );
    float wr = saturate( -dot( geometryNormal, directLight.direction ) );
    reflectedLight.directDiffuse += directLight.color * material.diffuseColor * vec3( 1.1, 1.0, 0.45 ) * ( pow( bk, 2.2 ) * 1.5 + wr * 0.32 ) * fTrans;
  }`);function Dn(e,t,n){const a=new o.MeshStandardMaterial({map:e,vertexColors:!0,side:o.DoubleSide,roughness:t?.95:.8,metalness:0,envMapIntensity:t?.28:.45,alphaTest:.5});return t&&(a.defines={FLORA_FAR:""}),a.onBeforeCompile=r=>{r.uniforms.uTime=n.time,r.uniforms.uLod=n.lod,r.uniforms.uMax=n.max,r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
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
`+Ms).replace("#include <normal_fragment_begin>",o.ShaderChunk.normal_fragment_begin.replace("gl_FrontFacing ? 1.0 : - 1.0","1.0")).replace("#include <alphatest_fragment>",`
        { float thr = alphaTest * ( 1.0 - 0.4 * smoothstep( 25.0, 150.0, length( vViewPosition ) ) ); if ( vLeaf > 0.9 && diffuseColor.a < thr ) discard; }
        fTrans = vLeaf * smoothstep( 0.28, 0.95, vColor.g ) * 1.0;`)},a}async function bs(e){const{L:t,SEA:n,ROAD:a,world:r,csmify:i,timeU:p,isMobile:C,DENS:v,sample:y,rng:g,vn:w,breathe:m,SUN:b,grids:c,aniso:u,copies:f,frame:M,houses:S=[]}=e,E=ds();E.anisotropy=Math.min(4,u||1),await m();const I=C?[90,125]:[115,155],d=C?[200,260]:[330,430],l={time:p,lod:{value:new o.Vector2(I[0],I[1])},max:{value:new o.Vector2(d[0],d[1])}},A=Dn(E,!1,l),k=Dn(E,!0,l);i(A),i(k);const F={},W={},Q={};for(const[x,q]of Object.entries(Pn)){F[x]=[],W[x]=[],Q[x]=[];for(let Y=0;Y<q.vars;Y++){const V=101+Y*53+x.length*7,N=q.make(V,!1);F[x].push({near:N,far:q.make(V,!0)});const te=N.attributes.position.array;let re=0,ce=0;for(let pe=0;pe<te.length;pe+=3)re=Math.max(re,Math.hypot(te[pe],te[pe+2])),ce=Math.max(ce,te[pe+1]);W[x].push(re),Q[x].push(ce)}await m()}const G=[],j=new o.Vector3,h=new o.Vector3,K=new o.Quaternion,J=new o.Vector3,he=new o.Vector3(0,1,0),ae=new o.Vector3,le=new o.Vector3,$=new o.Vector3,O=new o.Vector3,ee=4,de=new Map,ve=(x,q)=>Math.floor(x/ee)+","+Math.floor(q/ee),Te=(x,q,Y,V)=>{const N=Math.floor(x/ee),te=Math.floor(q/ee);for(let re=-1;re<=1;re++)for(let ce=-1;ce<=1;ce++){const pe=de.get(N+re+","+(te+ce));if(pe)for(const we of pe){const me=V&&we.tree?.82:V||we.tree?.7:.62,ne=(Y+we.r)*me;if((we.x-x)**2+(we.z-q)**2<ne*ne)return!1}}return!0},ke=S.map(x=>({x:x.x,z:x.z,c:Math.cos(x.yaw),s:Math.sin(x.yaw),hw:x.w/2,hd:x.dep/2})),He=(x,q,Y)=>{for(const V of ke){const N=x-V.x,te=q-V.z,re=N*V.c-te*V.s,ce=N*V.s+te*V.c;if(Math.abs(re)<V.hw+Y+1.1&&Math.abs(ce)<V.hd+Y+1.1)return!0}return!1},Ie=1.595,rt=.3,Ze=.45,vt=12,gt=(x,q,Y,V)=>{const N=x*Y+q*V;if(Math.abs(N)<=vt)return N;const te=Math.sign(N)*vt;return te+(x-Y*te)},ot=(x,q,Y,V)=>(M(V,le,$,O),gt(x-le.x,q-le.z,O.x,O.z)),Ao=(x,q)=>{let Y=x(),V=0;for(const[N,te]of q)if(V+=te,Y<V)return N;return q[q.length-1][0]},na=[["macchia",.4],["cistus",.18],["broom",.14],["oleander",.12],["agave",.1],["bougain",.06]],Zt=[["macchia",.46],["cistus",.16],["broom",.14],["oleander",.08],["agave",.12],["bougain",.04]];new o.Vector3(-b.x,0,-b.z).normalize();const io=Uo(Ye.macchia),Gt={tried:0,ok:0},it={wall:0,road:0,house:0,gap:0,slope:0};function Tt(x,q,Y,V,N,te={}){const re=Tn[q],ce=Pn[re.group];if(Y=ao(Y,.01,x.NR-.01),V=ao(V,0,x.nc-1.01),y(x,Y,V,j,h),j.y<n+(re.tree?5:4))return!1;if(h.y<(te.minNy??.4))return it.slope++,!1;const pe=Math.floor(N()*ce.vars);let we,me,ne;re.tree?(ne=te.sy??.6+.72*Math.pow(N(),1.2),me=(.84+.3*N())*(.92+.16*ao((ne-.6)/.72,0,1))):(we=(te.size??1)*(.86+.36*Math.pow(N(),1.4)),me=we*re.sx,ne=we*re.sy);const ye=W[re.group][pe]*me+(re.tree?.22:.1),be=Y*x.ds,Oe=ot(j.x,j.z,j.y,be),Ge=x.flip===!1;if(Ge){if(Oe-a<Ie+ye+rt)return it.wall++,!1}else if(-Oe-a<Ze+ye)return it.road++,!1;if(He(j.x,j.z,ye))return it.house++,!1;if(!Te(j.x,j.z,ye,!!re.tree))return it.gap++,!1;ae.set(h.x,0,h.z).multiplyScalar(re.tree?0:.3);const s=he.clone().add(ae).normalize();K.setFromUnitVectors(he,s).multiply(new o.Quaternion().setFromAxisAngle(he,N()*6.283)),re.tree&&K.multiply(new o.Quaternion().setFromAxisAngle(Xe(1,0,0),(N()-.5)*.02)),J.set(me*(.95+N()*.1),ne,me*(.95+N()*.1));const R=j.clone().addScaledVector(he,re.tree?-(.1+(1-h.y)*ye*.9):-(.08*ne+(1-h.y)*ye*.55)),B=new o.Matrix4().compose(R,K,J),_=.86+N()*.28,H=(N()-.5)*.08,T=new o.Color(_*(1+H),_,_*(1-H*1.4));let D=[0,0];if(re.cell!==void 0){const z=Uo(re.cell);D=[z[0]-io[0],z[1]-io[1]]}let U=B,P=D;if(re.farGroup){U=new o.Matrix4().compose(R,K,J.clone().multiply(Xe(re.farSx/re.sx,re.farSy/re.sy,re.farSx/re.sx)));const z=Uo(re.farCell);P=[z[0]-io[0],z[1]-io[1]]}G.push({mFar:U,cellFar:P,ny:h.y,type:q,group:re.group,v:pe,m:B,col:T,cell:D,s:Y*x.ds,d:x.cols[Math.round(V)],pos:R,rad:ye,G:x,fi:Y,fj:V,sxz:me,sy:ne,tree:!!re.tree,side:Ge?"s":"m"});const L=ve(j.x,j.z);return(de.get(L)||de.set(L,[]).get(L)).push({x:j.x,z:j.z,r:ye,tree:!!re.tree}),!0}const jt=(x,q)=>{const Y=x.cols;let V=0,N=Y.length-1;if(q<=Y[0])return 0;if(q>=Y[N])return N-.01;for(;N-V>1;){const te=V+N>>1;Y[te]<=q?V=te:N=te}return V+(q-Y[V])/(Y[N]-Y[V])},$t=(x,q,Y,V)=>{const N=ao(Math.round(q),0,x.NR),te=N*x.ds;M(te,le,$,O);let re=0,ce=x.nc-1;const pe=ne=>{const ye=(N*x.nc+ne)*3;return V*gt(x.pos[ye]-le.x,x.pos[ye+2]-le.z,O.x,O.z)-a};if(pe(re)>=Y)return 0;if(pe(ce)<=Y)return ce-.01;for(;ce-re>1;){const ne=re+ce>>1;pe(ne)<=Y?re=ne:ce=ne}const we=pe(re),me=pe(ce);return re+(Y-we)/Math.max(1e-6,me-we)},Co=8.5,lo=4.2,Kt=(C?.75:1)*(.55+.45*Math.min(1,v));function Et(x,q,Y,V,N,te,re){const ce=x.ds;if(te==="cypress"){const ne=1+Math.floor(Math.pow(N(),1.3)*6.5),ye=2+.9*ne,be=N()<.5?1:-1,Oe=.62+.7*N();let Ge=0;for(let s=0;s<ne;s++){const R=(s-(ne-1)/2)*(ye/Math.max(1,ne-1))+(N()-.5)*.7,B=(N()-.5)*(ne>3?2.2:1.2)+(s%2?.55:-.55)*(ne>2?1:0),_=Y+R/ce*be,H=jt(x,x.cols[Math.round(V)]+B);Tt(x,"cypress",_,H,N,{sy:ao(Oe*(.8+.4*N()),.58,1.34)})&&Ge++}return Ge}const pe=Ao(N,re),we=1+Math.floor(Math.pow(N(),1.5)*(pe==="agave"?2.5:3.6));let me=0;for(let ne=0;ne<we;ne++){const ye=N()*6.28,be=ne===0?0:1.2+N()*1.3,Oe=Y+Math.cos(ye)*be/ce,Ge=jt(x,x.cols[Math.round(V)]+Math.sin(ye)*be);Tt(x,pe,Oe,Ge,N,{size:.9+.2*N()})&&me++}return me}async function lt(x,q,Y){const V=g(Y),{nc:N,NR:te,cols:re}=x;for(let ce=0;ce<te;ce++){for(let pe=0;pe<N-1;pe++){const we=re[pe];if(q==="m"&&we<1.2)continue;const me=ce*N+pe,ne=me*3,ye=(me+1)*3,be=(me+N)*3,Oe=x.pos[ye]-x.pos[ne],Ge=x.pos[ye+1]-x.pos[ne+1],s=x.pos[ye+2]-x.pos[ne+2],R=x.pos[be]-x.pos[ne],B=x.pos[be+1]-x.pos[ne+1],_=x.pos[be+2]-x.pos[ne+2],H=Math.hypot(Ge*_-s*B,s*R-Oe*_,Oe*B-Ge*R),T=(x.soil[me]+x.soil[me+1]+x.soil[me+N]+x.soil[me+N+1])/4;if(x.pos[ne+1]<n+4)continue;const D=x.nor[ne+1],U=ht(.3,.7,D),P=ce*x.ds,L=ht(.46,.7,w(P,we,46,34,95)*.7+.3*w(P,we,17,13,96)),z=ht(.5,.66,w(P,we,20,16,97)),X=ht(.15,.6,T);let se,fe,ie=Zt;if(q==="m")we<7?(se=.011*ht(.1,.45,T)*(.35+.9*z),fe=75e-5*ht(.3,.6,T)*ht(2.6,4.2,we)*(.3+1.4*L),ie=na):we<70?(se=(.011*X+.0015)*z*(.4+.6*U),fe=.0021*ht(.18,.5,T)*U*(.05+2.4*L)):(se=(.007*X+.001)*z*(.4+.6*U),fe=.0014*ht(.18,.5,T)*U*(.05+2.4*L));else{const Z=ht(5,16,we);se=.01*X*(.4+.6*Z)*z*(.4+.6*U),fe=.0017*ht(.15,.5,T)*Z*U*(.05+2.4*L)}const Se=H*se*Kt*Co,oe=H*fe*Kt*lo;let ue=Math.floor(Se)+(V()<Se-Math.floor(Se)?1:0),Me=Math.floor(oe)+(V()<oe-Math.floor(oe)?1:0);for(;ue-- >0;)Et(x,q,ce+V(),pe+V(),V,"bush",ie);for(;Me-- >0;)Et(x,q,ce+V(),pe+V(),V,"cypress",null)}ce%40===0&&await m()}}await lt(c.m,"m",31),await lt(c.s,"s",32);{const x=g(77),q=c.s,Y=(V,N)=>{let te=-N;for(let we=0;we<5;we++){const me=(te%t+t)%t,ne=te-me;M(me,le,$,O);const ye=le.z-ne,be=((V-le.x)*$.x+(N-ye)*$.z)*Math.abs($.z);if(te+=be,Math.abs(be)<.02)break}{let we=(te%t+t)%t;if(M(we,le,$,O),Math.abs((V-le.x)*O.x+(N-(le.z-(te-we)))*O.z)>vt){const me=Math.sign((V-le.x)*O.x+(N-(le.z-(te-we)))*O.z);for(let ne=0;ne<6;ne++)we=(te%t+t)%t,M(we,le,$,O),te=-N+O.z*vt*me}}const re=(te%t+t)%t;M(re,le,$,O);const ce=gt(V-le.x,N-(le.z-(te-re)),O.x,O.z)-a,pe=re/q.ds;return{fi:pe,fj:$t(q,pe,ce,1)}};for(const V of S){const N=Xe(Math.cos(V.yaw),0,-Math.sin(V.yaw)),te=Xe(Math.sin(V.yaw),0,Math.cos(V.yaw)),re=[],ce=x()<.5?1:-1;re.push({lx:ce*(V.w/2+3.7),z0:-V.dep/2-.5,z1:V.dep/2+3.5}),x()<.55&&re.push({lx:-ce*(V.w/2+4),z0:-V.dep/2,z1:V.dep/2+1.5});for(const pe of re){const we=3+Math.floor(x()*4),me=2.1+x()*.5,ne=.78+.35*x(),ye=pe.z0+x()*Math.max(0,pe.z1-pe.z0-we*me);for(let be=0;be<we;be++){const Oe=ye+be*me+(x()-.5)*.25,Ge=pe.lx+(x()-.5)*.3,s=V.x+N.x*Ge+te.x*Oe,R=V.z+N.z*Ge+te.z*Oe,{fi:B,fj:_}=Y(s,R);Gt.tried++;const H={...it};if(Tt(q,"cypress",B,_,x,{sy:ao(ne*(.88+.24*x()),.6,1.3),minNy:.25}))Gt.ok++;else for(const T in it)it[T]!==H[T]&&(Gt[T]=(Gt[T]||0)+1)}}}}await m();const Qt=x=>{if(x.group==="cypress"){const Y=rr*x.sy;return{H:Y,R:V=>V<=0||V>=Y?0:ws(V/Y)*x.sxz*.92}}if(x.group==="agave")return{H:.7*x.sy,R:Y=>Y<=0||Y>=.7*x.sy?0:.95*x.sxz*Math.sqrt(Math.max(0,1-(Y/(.7*x.sy))**2))};const q=hn*1.1*x.sy;return{H:q,R:Y=>Y<=0||Y>=q?0:1.02*x.sxz*Math.sqrt(Math.max(0,1-(Y/q)**2))}},ra=Math.hypot(b.x,b.z),fo=b.y;let Eo=0;for(const x of G){const q=x.G,{nc:Y,NR:V,cols:N,ds:te}=q,re=Qt(x),ce=re.H*(ra/fo)+x.rad+.6,pe=Math.floor(x.fi-ce/te),we=Math.ceil(x.fi+ce/te),me=x.d;let ne=0,ye=Y-1;for(;ne<Y-1&&N[ne+1]<me-ce;)ne++;for(;ye>0&&N[ye-1]>me+ce;)ye--;const be=x.pos.x,Oe=x.pos.z,Ge=x.pos.y+.1,s=x.group==="cypress"?.92:x.group==="agave"?.7:.85,R=1.45*x.rad;for(let B=pe;B<=we;B++){const _=Math.floor(B/V),H=B-_*V;for(let T=ne;T<=ye;T++){const D=(H*Y+T)*3,U=q.pos[D],P=q.pos[D+1],L=q.pos[D+2]-_*t,z=U-be,X=L-Oe,se=Math.hypot(z,X);if(se>ce)continue;if(se<R&&Math.abs(P-Ge)<.7+x.rad*.5){const Z=1-se/R,ze=1-.6*Z*Z*(x.group==="cypress"?.8:1);q.col[D]*=ze,q.col[D+1]*=ze,q.col[D+2]*=ze}const fe=(x.group==="cypress"?2.2:1.9)*x.rad+.3;if(q.sky&&se<fe&&Math.abs(P-Ge)<1.2+x.rad){const Z=1-se/fe;q.sky[H*Y+T]*=1-.7*Z*Z}const ie=P-Ge,Se=Math.max(.02,-ie/fo),oe=(re.H-ie)/fo;if(oe<=Se)continue;let ue=0;const Me=9;for(let Z=0;Z<Me;Z++){const ze=Se+(oe-Se)*((Z+.5)/Me),Ue=ie+fo*ze,ut=re.R(Ue);if(ut<=0)continue;const Wt=U+b.x*ze-be,Dt=L+b.z*ze-Oe,It=Math.hypot(Wt,Dt);if(ue=Math.max(ue,ao((ut-It)/(.4*ut+.08),0,1)),ue>=1)break}if(ue>0){const Z=1-s*ue;q.sun[H*Y+T]*=Z,Eo++}}}}for(const x of[c.m,c.s]){const{nc:q,NR:Y}=x;for(let V=0;V<q;V++){const N=V*3,te=(Y*q+V)*3;x.col[te]=x.col[N],x.col[te+1]=x.col[N+1],x.col[te+2]=x.col[N+2],x.sun[Y*q+V]=x.sun[V],x.sky&&(x.sky[Y*q+V]=x.sky[V])}}await m();const sa=165,ca=64,Qa=90,ia=180,ka=(x,q)=>q?x<28?0:1:x<50?0:x<sa?1:2,Wo=new Map,Jt=(x,q)=>{(Wo.get(x)||Wo.set(x,[]).get(x)).push(q)};for(const x of G){const q=(x.s%t+t)%t,Y=ka(x.d,!1);Jt("f|"+Math.floor(q/(Y===2?ia:Qa))+"|"+Y+"|"+(Tn[x.type].farGroup||x.group),x),x.d<sa&&Jt("n|"+Math.floor(q/ca)+"|"+ka(x.d,!0)+"|"+x.group,x)}const uo=[],_a=(x,q)=>{const Y=g(q);for(let V=x.length-1;V>0;V--){const N=Math.floor(Y()*(V+1));[x[V],x[N]]=[x[N],x[V]]}};let Fa=0;for(const[x,q]of Wo){const[Y,V,,N]=x.split("|"),te=Y==="n";_a(q,7+Fa++);const re=new Map;for(const ce of q){const pe=te?ce.v:0;(re.get(pe)||re.set(pe,[]).get(pe)).push(ce)}for(const[ce,pe]of re){const me=F[N][ce][te?"near":"far"].clone();me.setAttribute("aCell",new o.InstancedBufferAttribute(new Float32Array(pe.flatMap(ye=>te?ye.cell:ye.cellFar)),2));const ne=new o.InstancedMesh(me,te?A:k,pe.length);pe.forEach((ye,be)=>{ne.setMatrixAt(be,te?ye.m:ye.mFar),ne.setColorAt(be,ye.col)}),ne.castShadow=!1,ne.receiveShadow=!0,ne.matrixAutoUpdate=!1,ne.frustumCulled=!0,ne.computeBoundingSphere(),f.forEach(ye=>{const be=ye===f[0]?ne:new o.InstancedMesh(me,te?A:k,pe.length);be!==ne&&(be.instanceMatrix=ne.instanceMatrix,be.instanceColor=ne.instanceColor,be.castShadow=!1,be.receiveShadow=!0,be.matrixAutoUpdate=!1,be.boundingSphere=ne.boundingSphere.clone()),be.position.z=-ye*t,be.updateMatrix(),r.add(be);const Oe=ne.boundingSphere.center.clone().applyMatrix4(be.matrix);uo.push({mesh:be,c:Oe,r:ne.boundingSphere.radius,near:te,full:pe.length,thin:!0,group:N})})}await m()}let la=1;function Ja(x){const q=l.lod.value,Y=l.max.value;for(const V of uo){const N=x.distanceTo(V.c),te=V.near?N-V.r<q.y:N+V.r>q.x&&N-V.r<Y.y;V.mesh.visible=te,te&&V.near?V.mesh.count=V.full:te&&(V.mesh.count=Math.max(1,Math.round(V.full*(1-.35*(1-la)))))}}function en(x={}){const q=x.margin??0,Y=.06,V={plants:0,verts:0,violations:0,tight:0,minGapSea:1/0,minGapMountain:1/0,worst:[],rejects:{...it}},N=new o.Vector3,te=new o.Vector3,re=new o.Vector3;new o.Matrix4;for(const ce of G){const pe=ot(ce.pos.x,ce.pos.z,ce.pos.y,ce.s);if(Math.abs(pe)-a>8+ce.rad)continue;V.plants++;const we=F[ce.group][ce.v].near.attributes.position.array,me=ce.m.elements;let ne=0,ye=0;for(let be=0;be<we.length;be+=3){const Oe=we[be],Ge=we[be+1],s=we[be+2],R=me[0]*Oe+me[4]*Ge+me[8]*s+me[12],B=me[1]*Oe+me[5]*Ge+me[9]*s+me[13],_=me[2]*Oe+me[6]*Ge+me[10]*s+me[14];M(ce.s,N,te,re);let H=ce.s+((R-N.x)*te.x+(B-N.y)*te.y+(_-N.z)*te.z)*Math.abs(te.z);M(H,N,te,re);const T=(R-N.x)*re.x+(_-N.z)*re.z,D=B-N.y;if(V.verts++,T>0){const U=T-a,P=L=>U>1.165-L&&U<1.595+L&&D>.9-L&&D<1+L||U>1.2-L&&U<1.56+L&&D<.9+L&&D>-2.6||U>-L&&U<1.2+L&&D<.15+L&&D>-.5||U<L&&D<4.5;P(q)?ne++:P(Y)&&ye++,D<1&&(V.minGapSea=Math.min(V.minGapSea,U-Ie))}else{const U=-T-a;U<q+.02&&D<5?ne++:U<Y+.02&&D<5&&ye++,V.minGapMountain=Math.min(V.minGapMountain,U)}}ne&&(V.violations+=ne,V.worst.length<12&&V.worst.push({type:ce.type,s:+ce.s.toFixed(1),lat:+pe.toFixed(2),rad:+ce.rad.toFixed(2),bad:ne})),V.tight+=ye}return V.minGapSea=+V.minGapSea.toFixed(3),V.minGapMountain=+V.minGapMountain.toFixed(3),V}const Ro={};for(const x of G)Ro[x.type]=(Ro[x.type]||0)+1;return{update:Ja,tiles:uo,plants:G,fade:l,atlas:E,checkWall:en,setScale(x){la=x;const q=.62+.38*x;l.lod.value.set(I[0]*q,I[1]*q),l.max.value.set(d[0]*q,d[1]*q)},showAll(){for(const x of uo)x.mesh.visible=!0},stats:{plants:G.length,tiles:uo.length,trees:G.filter(x=>x.tree).length,counts:Ro,bakedVerts:Eo,rejects:it,villaStat:Gt}}}const nt=256,Un=e=>e*e*e*(e*(e*6-15)+10);function Pa(e,t,n){let a=Math.imul(e|0,374761393)+Math.imul(t|0,668265263)+Math.imul(n|0,1274126177)|0;return a=Math.imul(a^a>>>13,1274126177),a^=a>>>16,(a>>>0)/4294967296}function oo(e,t,n,a){const r=e/nt*n,i=t/nt*n,p=Math.floor(r),C=Math.floor(i),v=Un(r-p),y=Un(i-C),g=u=>(u%n+n)%n,w=Pa(g(p),g(C),a),m=Pa(g(p+1),g(C),a),b=Pa(g(p),g(C+1),a),c=Pa(g(p+1),g(C+1),a);return w+(m-w)*v+(b-w)*y+(w-m-b+c)*v*y}const Yo={r:1,g:3,b:9,warp:1},To={cover:.72,stretch:2.4,warp:.09,wR:.5,wG:.3,wB:.2},ro=new Uint8Array(nt*nt*4);for(let e=0;e<nt;e++)for(let t=0;t<nt;t++){const n=(e*nt+t)*4,a=oo(t,e,3,1)*.62+oo(t,e,7,2)*.38,r=oo(t,e,6,3)*.6+oo(t,e,13,4)*.4,i=oo(t,e,11,5)*.5+oo(t,e,23,6)*.32+oo(t,e,47,7)*.18,p=oo(t,e,5,8)*.7+oo(t,e,14,9)*.3;ro[n]=Math.round(Math.min(1,Math.max(0,a))*255),ro[n+1]=Math.round(Math.min(1,Math.max(0,r))*255),ro[n+2]=Math.round(Math.min(1,Math.max(0,i))*255),ro[n+3]=Math.round(Math.min(1,Math.max(0,p))*255)}const Mo=new o.DataTexture(ro,nt,nt,o.RGBAFormat);Mo.wrapS=Mo.wrapT=o.RepeatWrapping;Mo.magFilter=o.LinearFilter;Mo.minFilter=o.LinearMipmapLinearFilter;Mo.generateMipmaps=!0;Mo.colorSpace=o.NoColorSpace;Mo.needsUpdate=!0;function ua(e,t,n){const a=e*nt-.5,r=t*nt-.5,i=Math.floor(a),p=Math.floor(r),C=a-i,v=r-p,y=S=>(S%nt+nt)%nt,g=y(i),w=y(i+1),m=y(p),b=y(p+1),c=ro[(m*nt+g)*4+n],u=ro[(m*nt+w)*4+n],f=ro[(b*nt+g)*4+n],M=ro[(b*nt+w)*4+n];return((c+(u-c)*C)*(1-v)+(f+(M-f)*C)*v)/255}function Ss(e,t,n){const a=To,r=Yo,i=e+(ua(e*r.warp,t*r.warp,3)-.5)*a.warp*2,p=t+(ua(e*r.warp+.37,t*r.warp+.61,3)-.5)*a.warp*2,C=a.wR*ua(i*r.r,p*r.r,0)+a.wG*ua(i*r.g,p*r.g,1)+a.wB*ua(i*r.b,p*r.b,2),v=Math.min(1,Math.max(0,(C-.5)*a.stretch+.5));return Math.min(1,Math.max(0,n))*a.cover-v}const zs=`
  uniform sampler2D tPatch;
  // turf potential tv: > 0 turf, < 0 rock. The same maths as turfCPU() in coast-patch.js
  float turfField(vec2 uv, float veg) {
    vec2 wp = (vec2(texture2D(tPatch, uv * ${Yo.warp.toFixed(3)}).a, texture2D(tPatch, uv * ${Yo.warp.toFixed(3)} + vec2(0.37, 0.61)).a) - 0.5) * ${(To.warp*2).toFixed(4)};
    vec2 q = uv + wp;
    float m = ${To.wR.toFixed(3)} * texture2D(tPatch, q * ${Yo.r.toFixed(3)}).r
            + ${To.wG.toFixed(3)} * texture2D(tPatch, q * ${Yo.g.toFixed(3)}).g
            + ${To.wB.toFixed(3)} * texture2D(tPatch, q * ${Yo.b.toFixed(3)}).b;
    float ms = clamp((m - 0.5) * ${To.stretch.toFixed(3)} + 0.5, 0.0, 1.0);
    return clamp(veg, 0.0, 1.0) * ${To.cover.toFixed(3)} - ms;
  }
`,Yt=(e,t,n)=>{const a=Math.min(1,Math.max(0,(n-e)/(t-e)));return a*a*(3-2*a)},bt=(e,t,n)=>Math.min(n,Math.max(t,e));function Vo(e,t){let n=Math.imul(e|0,374761393)+Math.imul(t|0,668265263)|0;return n=Math.imul(n^n>>>13,1274126177),n^=n>>>16,(n>>>0)/4294967296}function Go(e){let t=e*48271%2147483647;return t<=0&&(t+=2147483646),()=>((t=t*16807%2147483647)-1)/2147483646}async function As(e){const{L:t,SEA:n,ROAD:a,point:r,frame:i,mountainH:p,seaH:C,mountainFn:v,seaFn:y,isMobile:g,world:w,csmify:m,timeU:b,terrainMat:c,tFadeFree:u,aniso:f,SUN:M}=e,S=g?1.45:1,E=(g?.55:1)*(e.densMul??1),I=[-1,0,1],d=[-2,-1,0,1,2],l=performance.now();let A=0,k=0,F=performance.now();const W=async()=>{performance.now()-F>ts()&&(A+=performance.now()-F,await os(),F=performance.now())};function Q(s,R,B,_,H){const T=Math.max(1,Math.round(t/B)),D=s/t*T,U=R/_;let P=Math.floor(D);const L=Math.floor(U),z=D-P,X=U-L;P=(P%T+T)%T;const se=(P+1)%T,fe=z*z*(3-2*z),ie=X*X*(3-2*X),Se=H*7919,oe=Vo(P+Se,L),ue=Vo(se+Se,L),Me=Vo(P+Se,L+1),Z=Vo(se+Se,L+1);return oe+(ue-oe)*fe+(Me-oe)*ie+(oe-ue-Me+Z)*fe*ie}const G=Math.round(t/1.7);function j(s,R,B,_){let H=(Q(s,R,8,6,_)-.5)*1.25+(Q(s,R,2.8,2.2,_+1)-.5)*.42+(Q(s,R,1,.9,_+2)-.5)*.14;if(H*=.45+.55*B,B>.02){const U=(R+(Q(s,0,30,1,_+3)-.5)*7)/2.2,P=Math.floor(U),L=U-P,z=.3+.7*Vo(P,_+11),X=Yt(0,.22,L)*(1-.35*L)*(1-Yt(.78,1,L)),se=s/t*G+Vo(P,_+5)*G,fe=Math.floor(se),ie=se-fe,Se=(Vo((fe%G+G)%G,P*31+_)-.5)*.55,oe=Yt(0,.09,ie)*(1-Yt(.91,1,ie));H+=B*X*(z*1+Se*oe-(1-oe)*.15)}return H}function h(s,R,B,_){const H=s.slice();let T=R;const D=24;for(;T<B-1e-6;){let U=0,P=0;for(let X=0;X<D;X++){const se=(X+.5)*t/D,fe=Math.max(R,T-.05);U+=Math.abs(_(se,T+.05)-_(se,fe))/(T+.05-fe)/D,P+=_(se,T)/D}U*=1.25;const L=Math.abs(P);let z=(.3+.018*L+6e-4*L*L)*S;P<n-2&&(z=Math.max(z,4)),T+=Math.max(.05,z/Math.sqrt(1+U*U)),H.push(Math.min(T,B))}return H}async function K({cols:s,base:R,flip:B,uScale:_,ramp:H,seed:T}){const D=Math.round(t/(.5*S)),U=t/D,P=2,L=D+1+2*P,z=s.length,X=new Float32Array(L*z*3),se=new Float32Array(L*z),fe=new Float32Array(L*z),ie=new Float32Array(L*z*3),Se=s.map(H),oe={p:new o.Vector3,veg:0,soil:0,tint:[1,1,1]};for(let ge=0;ge<L;ge++){const Pe=(ge-P)*U;for(let xe=0;xe<z;xe++){R(Pe,s[xe],oe);const Ce=ge*z+xe;X[Ce*3]=oe.p.x,X[Ce*3+1]=oe.p.y,X[Ce*3+2]=oe.p.z,se[Ce]=oe.veg,fe[Ce]=oe.soil,ie[Ce*3]=oe.tint[0],ie[Ce*3+1]=oe.tint[1],ie[Ce*3+2]=oe.tint[2]}await W()}const ue=(ge,Pe)=>{for(let xe=0;xe<L;xe++){const Ce=Math.max(0,xe-1),Ve=Math.min(L-1,xe+1);for(let _e=0;_e<z;_e++){const Fe=Math.max(0,_e-1),Le=Math.min(z-1,_e+1),je=(Ve*z+_e)*3,qe=(Ce*z+_e)*3,Je=(xe*z+Le)*3,$e=(xe*z+Fe)*3,et=ge[je]-ge[qe],Be=ge[je+1]-ge[qe+1],Ot=ge[je+2]-ge[qe+2];let yt=ge[Je]-ge[$e],Rt=ge[Je+1]-ge[$e+1],kt=ge[Je+2]-ge[$e+2];yt*yt+Rt*Rt+kt*kt<1e-10&&(yt=0,Rt=1,kt=0);let ft,_t,Mt;B?(ft=Be*kt-Ot*Rt,_t=Ot*yt-et*kt,Mt=et*Rt-Be*yt):(ft=Rt*Ot-kt*Be,_t=kt*et-yt*Ot,Mt=yt*Be-Rt*et);const to=Math.hypot(ft,_t,Mt)||1,ho=(xe*z+_e)*3;Pe[ho]=ft/to,Pe[ho+1]=_t/to,Pe[ho+2]=Mt/to}}},Me=new Float32Array(X.length);ue(X,Me);const Z=new Float32Array(X.length);for(let ge=0;ge<L;ge++){const Pe=(ge-P)*U;for(let xe=0;xe<z;xe++){const Ce=ge*z+xe,Ve=Ce*3,_e=X[Ve+1];let Fe=0;if(Se[xe]>0&&_e>n-3){const Le=bt(1-(se[Ce]-.3)*1.6,0,1);Fe=j(Pe,_e,Le,T)*Se[xe]*Yt(n+1,n+6,_e)}Z[Ve]=X[Ve]+Me[Ve]*Fe,Z[Ve+1]=X[Ve+1]+Me[Ve+1]*Fe,Z[Ve+2]=X[Ve+2]+Me[Ve+2]*Fe}await W()}const ze=new Float32Array(Z.length);ue(Z,ze);const Ue=D+1,ut=Z.slice(P*z*3,(P+Ue)*z*3),Wt=ze.slice(P*z*3,(P+Ue)*z*3),Dt=se.slice(P*z,(P+Ue)*z),It=fe.slice(P*z,(P+Ue)*z),at=new Float32Array(Ue*z*3),ko=new Float32Array(Ue*z*2),eo=new Float32Array(L*z);let _o=null;{const ge=new o.Vector3,Pe=new o.Vector3,xe=new o.Vector3,Ce=!B,Ve=Ce?1:-1,_e=(Fe,Le)=>{let je=Fe/U;je=(je%D+D)%D+P;const qe=Math.floor(je),Je=je-qe;if(Le<s[0])return Ce?Le>1.1?1:Le>0?.15:-1e9:-1e9;let $e=0,et=z-1;if(Le>=s[et]){const ft=(qe*z+et)*3+1;return Z[ft]*(1-Je)+Z[ft+z*3]*Je}for(;et-$e>1;){const ft=$e+et>>1;s[ft]<=Le?$e=ft:et=ft}const Be=(Le-s[$e])/(s[et]-s[$e]),Ot=(qe*z+$e)*3+1,yt=(qe*z+et)*3+1,Rt=Z[Ot]*(1-Be)+Z[yt]*Be,kt=Z[Ot+z*3]*(1-Be)+Z[yt+z*3]*Be;return Rt*(1-Je)+kt*Je};_o=_e;for(let Fe=0;Fe<L;Fe++){const Le=(Fe-P)*U;i((Le%t+t)%t,ge,Pe,xe);const je=M.dot(Pe),qe=M.dot(xe)*Ve,Je=M.y;for(let $e=0;$e<z;$e++){const et=Fe*z+$e,Be=et*3,Ot=ze[Be]*Pe.x+ze[Be+1]*Pe.y+ze[Be+2]*Pe.z,yt=(ze[Be]*xe.x+ze[Be+1]*xe.y+ze[Be+2]*xe.z)*Ve,Rt=Le+Ot*.1,kt=s[$e]+yt*.1,ft=Z[Be+1]+ze[Be+1]*.1;let _t=0,Mt=.35;for(let to=0;to<16;to++){const ho=Rt+je*Mt,tn=kt+qe*Mt*1,fa=ft+Je*Mt,Fo=_e(ho,tn);if(_t=Math.max(_t,bt((Fo-fa)/(.18+.1*Mt),0,1)),_t>=1)break;Mt*=1.3}eo[et]=1-_t}await W()}}const Io=new Float32Array(L*z);performance.now();const Oo=A;{const ge=new o.Vector3,Pe=new o.Vector3,xe=new o.Vector3,Ce=!B,Ve=Ce?1:-1,_e=8,Fe=24,Le=[];for(let qe=0;qe<_e;qe++){const Je=(qe+.5)*(Math.PI*2/_e);Le.push([Math.cos(Je),Math.sin(Je)])}const je=_o;for(let qe=0;qe<L;qe++){const Je=(qe-P)*U;i((Je%t+t)%t,ge,Pe,xe);for(let $e=0;$e<z;$e++){const et=qe*z+$e,Be=et*3,Ot=ze[Be],yt=Math.max(.05,ze[Be+1]),Rt=ze[Be+2],kt=Z[Be+1]+.05;let ft=0;for(const[_t,Mt]of Le){const to=Pe.x*_t+xe.x*Ve*Mt,ho=Pe.z*_t+xe.z*Ve*Mt,tn=Math.hypot(to,ho)||1,fa=-(Ot*to+Rt*ho)/tn/yt,Fo=bt(fa/Math.sqrt(1+fa*fa),-.95,.95);let on=Fo,qo=.35;for(;qo<Fe;){const kn=je(Je+_t*qo,s[$e]+Mt*qo);if(kn>-1e8){const an=(kn-kt)/qo,qr=an/Math.sqrt(1+an*an),Gr=1-qo/Fe,_n=Fo+(qr-Fo)*Gr;_n>on&&(on=_n)}qo*=1.32}ft+=bt((on-Fo)/(1-Fo),0,1)}Io[et]=1-ft/_e}await W()}}k+=A-Oo;const wt=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]],Qe=[[2,.9,2.6,.38],[6,.8,1.15,.5],[16,.7,.5,.62]],xt=(ge,Pe,xe,Ce)=>{let Ve=0,_e=0,Fe=0;for(const[Le,je]of wt){const qe=ge-P+Le*Ce,Je=Math.floor(qe/D),$e=qe-Je*D+P,et=bt(Pe+je*Ce,0,z-1),Be=($e*z+et)*3;Ve+=Z[Be],_e+=Z[Be+1],Fe+=Z[Be+2]-Je*t}return Ve=Ve/8-Z[xe],_e=_e/8-Z[xe+1],Fe=Fe/8-Z[xe+2],Ve*ze[xe]+_e*ze[xe+1]+Fe*ze[xe+2]};for(let ge=0;ge<Ue;ge++){const Pe=ge+P;let xe=0;for(let Ce=0;Ce<z;Ce++){const Ve=Pe*z+Ce,_e=Ve*3;let Fe=1;for(const[je,,qe,Je]of Qe)Fe*=bt(1-xt(Pe,Ce,_e,je)*qe,Je,1.04);Fe=bt(Fe,.24,1.06);const Le=(ge*z+Ce)*3;if(at[Le]=ie[_e]*Fe,at[Le+1]=ie[_e+1]*Fe,at[Le+2]=ie[_e+2]*Fe,Ce>0){const je=(Pe*z+Ce-1)*3;xe+=Math.hypot(Z[_e]-Z[je],Z[_e+1]-Z[je+1],Z[_e+2]-Z[je+2])}ko[(ge*z+Ce)*2]=ge*U/_,ko[(ge*z+Ce)*2+1]=xe/_}await W()}return{NR:D,nc:z,ds:U,cols:s,pos:ut,nor:Wt,uv:ko,veg:Dt,soil:It,col:at,flip:B,sun:eo.slice(P*z,(P+Ue)*z),sky:Io.slice(P*z,(P+Ue)*z)}}function J(s,R,B,_=1){const{nc:H}=s,T=[];for(let oe=R;oe<B;oe+=_)T.push(oe);T.push(B);const D=T.length*H,U=new Float32Array(D*3),P=new Float32Array(D*3),L=new Float32Array(D*2),z=new Float32Array(D),X=new Float32Array(D*3),se=new Float32Array(D),fe=new Float32Array(D);T.forEach((oe,ue)=>{const Me=oe*H,Z=ue*H;U.set(s.pos.subarray(Me*3,(Me+H)*3),Z*3),P.set(s.nor.subarray(Me*3,(Me+H)*3),Z*3),L.set(s.uv.subarray(Me*2,(Me+H)*2),Z*2),z.set(s.veg.subarray(Me,Me+H),Z),se.set(s.sun.subarray(Me,Me+H),Z),fe.set(s.sky.subarray(Me,Me+H),Z),X.set(s.col.subarray(Me*3,(Me+H)*3),Z*3)});const ie=new o.BufferGeometry;ie.setAttribute("position",new o.BufferAttribute(U,3)),ie.setAttribute("normal",new o.BufferAttribute(P,3)),ie.setAttribute("uv",new o.BufferAttribute(L,2)),ie.setAttribute("aVeg",new o.BufferAttribute(z,1)),ie.setAttribute("aSun",new o.BufferAttribute(se,1)),ie.setAttribute("aSky",new o.BufferAttribute(fe,1)),ie.setAttribute("color",new o.BufferAttribute(X,3));const Se=[];for(let oe=0;oe<T.length-1;oe++)for(let ue=0;ue<H-1;ue++){const Me=oe*H+ue,Z=oe*H+ue+1,ze=(oe+1)*H+ue,Ue=(oe+1)*H+ue+1;s.flip?Se.push(Me,ze,Z,Z,ze,Ue):Se.push(Me,Z,ze,Z,Ue,ze)}return ie.setIndex(Se),ie.computeBoundingSphere(),ie}new o.Vector3,new o.Vector3;const he=[0,0];function ae(s,R,B,_,H){const{nc:T,NR:D}=s;R=bt(R,0,D-1e-4),B=bt(B,0,T-1-1e-4);const U=Math.floor(R),P=Math.floor(B),L=R-U,z=B-P,X=[(1-L)*(1-z),(1-L)*z,L*(1-z),L*z],se=[U*T+P,U*T+P+1,(U+1)*T+P,(U+1)*T+P+1];_.set(0,0,0),H.set(0,0,0);let fe=0,ie=0,Se=0;for(let oe=0;oe<4;oe++){const ue=se[oe];ie+=s.uv[ue*2]*X[oe],Se+=s.uv[ue*2+1]*X[oe],_.x+=s.pos[ue*3]*X[oe],_.y+=s.pos[ue*3+1]*X[oe],_.z+=s.pos[ue*3+2]*X[oe],H.x+=s.nor[ue*3]*X[oe],H.y+=s.nor[ue*3+1]*X[oe],H.z+=s.nor[ue*3+2]*X[oe],fe+=s.veg[ue]*X[oe]}return H.normalize(),he[0]=ie,he[1]=Se,fe}function le(s,R,B){const _=bt(Math.round(R),0,s.NR),H=bt(Math.floor(B),0,s.nc-2),T=(_*s.nc+H)*3,D=T+3;return Math.hypot(s.pos[D]-s.pos[T],s.pos[D+1]-s.pos[T+1],s.pos[D+2]-s.pos[T+2])||.3}const $=h([0,.05,.3,.45,.6,.75,.9],.9,320,p),O=h([1.55],1.9,60,C),ee=await K({cols:$,base:v,flip:!0,uScale:6,seed:1,ramp:s=>Yt(.3,.9,s)}),de=await K({cols:O,base:y,flip:!1,uScale:6,seed:9,ramp:s=>Yt(1.6,2.5,s)}),ve=await bs({L:t,SEA:n,ROAD:a,world:w,csmify:m,timeU:b,isMobile:g,DENS:E,sample:ae,rng:Go,vn:Q,breathe:W,SUN:M,aniso:f,copies:I,frame:i,houses:e.houses||[],grids:{m:ee,s:de}}),Te=Math.round(30/ee.ds),ke=c;let He=0;const Ie=[1,3,6],rt=new o.MeshBasicMaterial({colorWrite:!1,depthWrite:!1}),Ze=[];for(const s of[ee,de])for(let R=0;R<s.NR;R+=Te){const B=Math.min(s.NR,R+Te),_=Ie.map(H=>J(s,R,B,Math.min(H,B-R)));He+=_[0].index.count/3,d.forEach(H=>{const T=_.map((P,L)=>{const z=new o.Mesh(P,ke);return z.renderOrder=1,z.position.z=-H*t,z.castShadow=!1,z.receiveShadow=!0,z.matrixAutoUpdate=!1,z.updateMatrix(),z.visible=L===0,w.add(z),z}),D=new o.Mesh(_[2],rt);D.position.set(0,-.04,-H*t),D.castShadow=!0,D.receiveShadow=!1,D.matrixAutoUpdate=!1,D.updateMatrix(),w.add(D);const U=_[0].boundingSphere;Ze.push({m:T,proxy:D,c:U.center.clone().add(new o.Vector3(0,0,-H*t)),r:U.radius,lvl:0})}),await W()}const vt=[75,165],gt=24,ot=[];function Ao(s,R,B,_){ot.push({mesh:s,c:R.clone(),maxD:B,full:s.count??0,thin:_})}function na(s){return bt(Math.floor((-s%t+t)%t/gt),0,Math.ceil(t/gt)-1)}const Zt=Math.ceil(t/gt),io=s=>bt(Math.floor((s%t+t)%t/gt),0,Zt-1);function Gt(s,R,B,_=null,H=.1){const T=Go(R),D=[],U=[],P=[],L=[],z=[],X=new o.Vector3(0,1,0);for(let fe=0;fe<s;fe++){const ie=T()*Math.PI*2,Se=Math.sqrt(T())*.13,oe=Math.cos(ie)*Se,ue=Math.sin(ie)*Se,Me=T()<H,Z=Me?.5+T()*.3:.16+T()*.3,ze=Me?.006:.011+T()*.012,Ue=T()*Math.PI*2,ut=new o.Vector3(Math.cos(Ue),0,Math.sin(Ue)),Wt=new o.Vector3(oe+(T()-.5)*.08,0,ue+(T()-.5)*.08).normalize(),Dt=Me?.12:.18+T()*.42,It=new o.Vector3().crossVectors(ut,X).normalize();It.dot(Wt)<0&&It.negate();const at=It.clone().multiplyScalar(.45).add(X).normalize(),ko=[0,.55,1],eo=[1,.62,0],_o=B>T(),Io=_o?[.36,.35,.17]:[.12,.24,.07],Oo=_o?[.84,.78,.46]:[.46,.7,.24],wt=D.length/3;if(ko.forEach((Qe,xt)=>{const ge=oe+Wt.x*Dt*Z*Qe*Qe,Pe=ue+Wt.z*Dt*Z*Qe*Qe,xe=Z*(Qe-.18*Dt*Qe*Qe),Ce=Io.map((Ve,_e)=>Ve+(Oo[_e]-Ve)*Math.pow(Qe,.8));if(xt<2){const Ve=ze*eo[xt]/2;D.push(ge-ut.x*Ve,xe,Pe-ut.z*Ve,ge+ut.x*Ve,xe,Pe+ut.z*Ve),U.push(at.x,at.y,at.z,at.x,at.y,at.z),P.push(...Ce,...Ce),L.push(Qe,Qe)}else D.push(ge,xe,Pe),U.push(at.x,at.y,at.z),P.push(...Ce),L.push(Qe)}),z.push(wt,wt+1,wt+2,wt+1,wt+3,wt+2,wt+2,wt+3,wt+4),_&&Me){const Qe=oe+Wt.x*Dt*Z,xt=ue+Wt.z*Dt*Z,ge=Z*(1-.18*Dt),Pe=.014+T()*.014,xe=_[Math.floor(T()*_.length)];for(let Ce=0;Ce<2;Ce++){const Ve=T()*Math.PI+Ce*Math.PI/2,_e=Math.cos(Ve)*Pe,Fe=Math.sin(Ve)*Pe,Le=D.length/3;D.push(Qe-_e,ge-Pe*.6,xt-Fe,Qe+_e,ge-Pe*.6,xt+Fe,Qe-_e,ge+Pe*.6,xt-Fe,Qe+_e,ge+Pe*.6,xt+Fe);for(let je=0;je<4;je++)U.push(0,1,0),P.push(...xe),L.push(1);z.push(Le,Le+1,Le+2,Le+1,Le+3,Le+2)}}}const se=new o.BufferGeometry;return se.setAttribute("position",new o.Float32BufferAttribute(D,3)),se.setAttribute("normal",new o.Float32BufferAttribute(U,3)),se.setAttribute("color",new o.Float32BufferAttribute(P,3)),se.setAttribute("aH",new o.Float32BufferAttribute(L,1)),se.setIndex(z),se}const it=[Gt(13,3,.15),Gt(9,7,.4),Gt(10,21,.25,[[1,.78,.08],[1,.85,.15],[.95,.95,.9],[.62,.48,.85]],.4)],Tt=g?36:62,jt=g?70:110,$t=e.grassFadeU;$t.value.set(Tt*.35,Tt);const Co={value:new o.Vector2(jt*.55,jt)},lo=`
    float fdd = length(vViewPosition);
    float fdf = smoothstep(uFade.x, uFade.y, fdd);
    if (fdf > fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))))) discard;`,Kt=new o.MeshStandardMaterial({vertexColors:!0,side:o.DoubleSide,roughness:.82,metalness:0,envMapIntensity:.35});Kt.onBeforeCompile=s=>{s.uniforms.uTime=b,s.uniforms.uFade=$t,s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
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
        transformed.z += cos(uTime * 1.7 + ip.z * 1.9) * 0.03 * aH * aH;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying float vH;
uniform vec2 uFade;`).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
`+lo).replace("#include <color_fragment>",`#include <color_fragment>
        diffuseColor.rgb *= 0.65 + 0.35 * vH;
        diffuseColor.rgb *= 1.0 + 0.25 * step(0.999, vH);`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
        reflectedLight.indirectDiffuse += diffuseColor.rgb * vec3(0.3, 0.42, 0.12) * vH;`)},m(Kt);const Et=Array.from({length:Zt},()=>[[],[],[]]),lt=new o.Vector3,Qt=new o.Vector3,ra=new o.Quaternion,fo=new o.Vector3,Eo=new o.Vector3(0,1,0),sa=new o.Vector3,ca=new o.Vector3,Qa=new o.Vector3,ia=new o.Vector3,ka=it.map(s=>{const R=s.attributes.position.array;let B=0;for(let _=0;_<R.length;_+=3)B=Math.max(B,Math.hypot(R[_],R[_+2]));return B}),Wo=1.595,Jt={tried:0,onTurf:0,kept:0,wall:0,road:0};function uo(s,R,B,_,H){const T=Go(_),{nc:D,NR:U,cols:P}=s,L=!H;for(let z=0;z<U;z++)for(let X=0;X<D-1;X++){const se=P[X];if(se<R||se>B)continue;const fe=z*D+X,ie=fe*3,Se=(fe+1)*3,oe=(fe+D)*3,ue=s.pos[Se]-s.pos[ie],Me=s.pos[Se+1]-s.pos[ie+1],Z=s.pos[Se+2]-s.pos[ie+2],ze=s.pos[oe]-s.pos[ie],Ue=s.pos[oe+1]-s.pos[ie+1],ut=s.pos[oe+2]-s.pos[ie+2],Wt=Math.hypot(Me*ut-Z*Ue,Z*ze-ue*ut,ue*Ue-Me*ze),Dt=(s.veg[fe]+s.veg[fe+1]+s.veg[fe+D]+s.veg[fe+D+1])/4;let It;H&&se<.3?It=0:It=7*Yt(.22,.6,Dt);let at=Wt*It*E,ko=Math.floor(at)+(T()<at-Math.floor(at)?1:0);for(;ko-- >0;){const eo=z+T(),_o=X+T(),Io=ae(s,eo,_o,lt,Qt);if(lt.y<n+3)continue;Jt.tried++;const Oo=Ss(he[0],he[1],Io);if(Oo<.03)continue;Jt.onTurf++;const wt=Yt(.03,.26,Oo);if(T()>.3+.7*wt)continue;const Qe=T(),xt=Qe<.55?0:Qe<.86?1:2,ge=((H&&se<.9?.45:.7)+T()*.65)*(.55+.45*wt);i(eo*s.ds,ca,Qa,ia);const Pe=(lt.x-ca.x)*ia.x+(lt.z-ca.z)*ia.z,xe=ka[xt]*ge;if(L){if(Pe-a<Wo+xe+.05){Jt.wall++;continue}}else if(-Pe-a<.05+xe*.85){Jt.road++;continue}sa.copy(Eo).lerp(Qt,.3).normalize(),ra.setFromUnitVectors(Eo,sa);const Ce=new o.Quaternion().setFromAxisAngle(Eo,T()*Math.PI*2);ra.multiply(Ce),fo.set(ge,ge*(.8+T()*.5),ge),lt.addScaledVector(Qt,-.02);const Ve=new o.Matrix4().compose(lt,ra,fo),_e=io(eo*s.ds),Fe=T(),Le=xt===0?new o.Color(.85+Fe*.3,.9+Fe*.25,.8+Fe*.2):xt===1?new o.Color(1.05+Fe*.15,.95+Fe*.1,.8):new o.Color(.95+Fe*.1,1,.9);Et[_e][xt].push([Ve,Le,eo*s.ds]),Jt.kept++}}}uo(ee,.3,30,11,!0),await W(),uo(de,1.55,30,12,!1),await W();function _a(){const s={clumps:0,verts:0,violations:0,minGapSea:1/0,minGapMountain:1/0},R=new o.Vector3,B=new o.Vector3,_=new o.Vector3;for(const H of Et)H.forEach((T,D)=>{const U=it[D].attributes.position.array;for(const[P,,L]of T){const z=P.elements;i(L,R,B,_);const X=(z[12]-R.x)*_.x+(z[14]-R.z)*_.z;if(!(Math.abs(X)-a>3.5)){s.clumps++;for(let se=0;se<U.length;se+=3){const fe=U[se],ie=U[se+1],Se=U[se+2],oe=z[0]*fe+z[4]*ie+z[8]*Se+z[12],ue=z[1]*fe+z[5]*ie+z[9]*Se+z[13],Me=z[2]*fe+z[6]*ie+z[10]*Se+z[14],Z=(oe-R.x)*_.x+(Me-R.z)*_.z,ze=ue-R.y;if(s.verts++,Z>0){const Ue=Z-a;(Ue>1.165&&Ue<1.595&&ze>.9&&ze<1||Ue>1.2&&Ue<1.56&&ze<.9&&ze>-2.6||Ue>0&&Ue<1.2&&ze<.15&&ze>-.5||Ue<0&&ze<4.5)&&s.violations++,ze<1&&(s.minGapSea=Math.min(s.minGapSea,Ue-Wo))}else{const Ue=-Z-a;Ue<0&&ze<5&&s.violations++,s.minGapMountain=Math.min(s.minGapMountain,Ue)}}}}});return s.minGapSea=+s.minGapSea.toFixed(3),s.minGapMountain=+s.minGapMountain.toFixed(3),s}function Fa(s,R,B,_,H,T,D){if(!B.length)return;const U=Go(B.length*13+_);for(let z=B.length-1;z>0;z--){const X=Math.floor(U()*(z+1));[B[z],B[X]]=[B[X],B[z]]}const P=new o.InstancedMesh(s,R,B.length);B.forEach(([z,X],se)=>{P.setMatrixAt(se,z),X&&P.setColorAt(se,X)}),P.position.z=-_*t,P.castShadow=!1,P.receiveShadow=!0,P.matrixAutoUpdate=!1,P.updateMatrix(),P.computeBoundingSphere(),w.add(P);const L=P.boundingSphere.center.clone().applyMatrix4(P.matrix);Ao(P,L,H,T)}let la=0;for(let s=0;s<Zt;s++){for(let R=0;R<3;R++)la+=Et[s][R].length,I.forEach(B=>Fa(it[R],Kt,Et[s][R].slice(),B,Tt,!0));await W()}const Ja=(()=>{const B=document.createElement("canvas");B.width=B.height=512;const _=B.getContext("2d"),H=Go(5);function T(U,P,L){_.save(),_.translate(U,P);const z=256*.42,X=L===0?[[0,1,.55],[-.95,.62,.42],[.95,.62,.42],[-1.6,.35,.3],[1.6,.35,.3]]:L===1?[[0,1,.6],[-.9,.62,.45],[.9,.62,.45]]:L===2?[[0,.95,.62]]:[[-.25,.9,.38],[.3,.75,.34]],se=_.createLinearGradient(0,0,0,-z*1.9);se.addColorStop(0,"#34501d"),se.addColorStop(.6,"#4a6d2a"),se.addColorStop(1,"#628b38"),_.fillStyle=se,_.beginPath(),X.forEach(([fe,ie,Se])=>{const oe=Math.cos(fe*.55),ue=Math.sin(fe*.55),Me=z*Se*.8,Z=-z*ie;_.moveTo(Me*oe-Z*ue,Me*ue+Z*oe),_.ellipse(-Z*ue,Z*oe,Me,z*ie,fe*.55,0,Math.PI*2)}),_.fill(),_.save(),_.clip(),_.strokeStyle="rgba(170,190,120,0.55)",_.lineWidth=2.2,X.forEach(([fe,ie])=>{_.save(),_.rotate(fe*.55),_.beginPath(),_.moveTo(0,0),_.quadraticCurveTo(z*.08,-z*ie,0,-z*ie*1.75),_.stroke(),_.restore()});for(let fe=0;fe<40;fe++)_.fillStyle=`rgba(${H()<.5?"20,35,10":"120,140,70"},${.05+H()*.08})`,_.beginPath(),_.arc((H()-.5)*z*1.6,-H()*z*1.8,3+H()*9,0,6.3),_.fill();_.restore(),_.restore()}for(let U=0;U<4;U++)T(U%2*256+256/2,Math.floor(U/2)*256+256*.96,U);const D=new o.CanvasTexture(B);return D.colorSpace=o.SRGBColorSpace,D.anisotropy=f,D})(),en=new o.PlaneGeometry(1,1).translate(0,.5,0),Ro=new o.MeshStandardMaterial({map:Ja,alphaTest:.5,alphaToCoverage:!g,side:o.DoubleSide,roughness:.48,metalness:0,envMapIntensity:.55});Ro.onBeforeCompile=s=>{s.uniforms.uTime=b,s.uniforms.uFade=Co,s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 aCell;
uniform float uTime;`).replace("#include <uv_vertex>",`#include <uv_vertex>
vMapUv = vMapUv * 0.5 + aCell;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        #ifdef USE_INSTANCING
        vec3 lp = instanceMatrix[3].xyz;
        transformed.z += sin(uTime * 2.4 + lp.x * 3.1 + lp.z * 2.3 + lp.y * 1.7) * 0.07 * uv.y;
        #endif`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
uniform vec2 uFade;`).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
`+lo).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
      reflectedLight.indirectDiffuse += diffuseColor.rgb * vec3(0.08, 0.1, 0.04);`)},m(Ro);const x=new o.MeshStandardMaterial({color:3878946,roughness:.9,side:o.DoubleSide});m(x);const q=Array.from({length:Zt},()=>({leaves:[],cells:[],stems:[]})),Y=new o.Vector3,V=new o.Vector3,N=new o.Vector3,te=new o.Vector3,re=new o.Vector3(0,-1,0),ce=new o.Vector3,pe=new o.Matrix4;function we(s,R,B=1){if(s.length<3)return;const _=q[s.s!==void 0?io(s.s):na(s[0].p.z)],H=[];for(let T=0;T<s.length;T++){const{p:D,n:U}=s[T],P=s[Math.min(s.length-1,T+1)].p,L=s[Math.max(0,T-1)].p;Y.subVectors(P,L).normalize(),V.crossVectors(Y,U).normalize(),H.push([D.clone().addScaledVector(U,.012),V.clone(),U.clone()]);const z=1+(R()<.75?1:0)+(R()<.35?1:0);for(let X=0;X<z;X++){const se=(.085+R()*.075)*B*(.8+.4*(1-T/s.length));lt.copy(D).addScaledVector(U,.015+R()*.05).addScaledVector(V,(R()-.5)*.16),N.copy(U).add(new o.Vector3(R()-.5,R()-.5+.25,R()-.5).multiplyScalar(.9)).normalize(),te.copy(re).add(new o.Vector3(R()-.5,R()*.5,R()-.5).multiplyScalar(1.6)).addScaledVector(U,.6),te.addScaledVector(N,-te.dot(N)).normalize(),ce.crossVectors(te,N).normalize(),pe.makeBasis(ce,te,N).scale(fo.set(se,se,se)).setPosition(lt);const fe=.95+R()*.55,ie=R()<.07?new o.Color(1.35,1.2,.7):new o.Color(fe*(.92+R()*.1),fe,fe*(.85+R()*.15));_.leaves.push([pe.clone(),ie]);const Se=R(),oe=Se<.45?0:Se<.8?1:Se<.92?2:3;_.cells.push(oe%2*.5,(1-Math.floor(oe/2))*.5)}}_.stems.push(H)}function me(s,R,B,_,H,T,D){const U=[];U.s=R*s.ds;let P=(D()-.5)*.5;for(let L=0;L<H;L+=.06){const z=ae(s,R,B,lt,Qt);if(lt.y<n+1.5||(U.push({p:lt.clone(),n:Qt.clone(),veg:z}),B+=_*.06/le(s,R,B),P+=(D()-.5)*.25,P*=.92,R+=P*.06/s.ds,B<0||B>s.nc-1.001||R<0||R>s.NR)||s.cols[Math.floor(B)]<T)break}return U}function ne(s,R,B){const _=bt(Math.round(R),0,s.NR),H=s.pos[_*s.nc*3+1];for(let T=1;T<s.nc;T++)if(s.pos[(_*s.nc+T)*3+1]-H>B)return T;return s.nc-2}{const s=Go(77),R=Math.round(72*E);for(let P=0;P<R;P++){const L=s()*ee.NR,z=ne(ee,L,2.5+s()*12),X=9+Math.floor(s()*10),se=1.2+s()*2.6;for(let fe=0;fe<X;fe++){const ie=me(ee,L+(s()-.5)*se/ee.ds,z+(s()-.5)*4,-1,1.5+s()*7,1.15,s);we(ie,s)}await W()}const B=Math.round(24*E);for(let P=0;P<B;P++){const L=s()*de.NR,z=6+Math.floor(s()*7);for(let X=0;X<z;X++){const se=me(de,L+(s()-.5)*2.4/de.ds,1+s()*2,1,2+s()*6,-1,s);we(se,s)}}const _=new o.Vector3,H=new o.Vector3,T=new o.Vector3,D=new o.Vector3,U=new o.Vector3(0,1,0);for(let P=6;P<t;P+=10+s()*16){if(s()<.35)continue;const L=1+Math.floor(s()*3);for(let z=0;z<L;z++){let X=P+(s()-.5)*1.5;const se=[],fe=s()<.55,ie=(ue,Me,Z)=>{r(X,a+ue,Me,_),i(X,H,T,D);const ze=Z===0?U.clone():D.clone().multiplyScalar(Z);se.push({p:_.clone(),n:ze})};let Se=(s()-.5)*.4;const oe=()=>{Se+=(s()-.5)*.2,Se*=.9,X+=Se*.06};for(let ue=-2.3+s()*1.5;ue<.9;ue+=.06)ie(1.565,ue,1),oe();if(ie(1.6,.95,1),fe){for(let ue=1.59;ue>1.17+(s()<.5?.2:0);ue-=.06)ie(ue,1.008,0),oe();if(s()<.6)for(let ue=.98;ue>.55+s()*.3;ue-=.06)ie(1.155,ue,-1),oe()}we(se,s,.9)}}}let ye=0;for(let s=0;s<Zt;s++){const R=q[s];if(!R.leaves.length)continue;ye+=R.leaves.length;const B=en.clone();B.setAttribute("aCell",new o.InstancedBufferAttribute(new Float32Array(R.cells),2)),I.forEach(U=>Fa(B,Ro,R.leaves.slice(),U,jt,!1));const _=[],H=[],T=[];R.stems.forEach(U=>{const P=_.length/3;U.forEach(([L,z,X])=>{_.push(L.x-z.x*.004,L.y-z.y*.004,L.z-z.z*.004,L.x+z.x*.004,L.y+z.y*.004,L.z+z.z*.004),H.push(X.x,X.y,X.z,X.x,X.y,X.z)});for(let L=0;L<U.length-1;L++){const z=P+L*2;T.push(z,z+1,z+2,z+1,z+3,z+2)}});const D=new o.BufferGeometry;D.setAttribute("position",new o.Float32BufferAttribute(_,3)),D.setAttribute("normal",new o.Float32BufferAttribute(H,3)),D.setIndex(T),D.computeBoundingSphere(),I.forEach(U=>{const P=new o.Mesh(D,x);P.position.z=-U*t,P.matrixAutoUpdate=!1,P.updateMatrix(),P.receiveShadow=!0,w.add(P),Ao(P,D.boundingSphere.center.clone().applyMatrix4(P.matrix),g?45:70,!1)}),await W()}let be=1;function Oe(s){const R=s.fade;s.m[R.from].material=ke,s.m[R.to].material=ke,s.m[R.from].visible=R.from===s.lvl,u.push(R.a,R.b),s.fade=null}function Ge(s){ve.update(s);for(const R of Ze){const B=s.distanceTo(R.c)-R.r*.6;let _=R.lvl;if(_>0&&B<vt[_-1]-12?_--:_<2&&B>vt[_]+12&&_++,_!==R.lvl||R.first===void 0){const H=R.lvl,T=R.first===void 0;if(R.first=!0,R.lvl=_,R.m.forEach((D,U)=>{D.visible=U===_,D.castShadow=U===_&&_===2}),R.proxy.visible=_!==2,!T&&H!==_&&u.length>=2&&!R.fade){const D=u.pop(),U=u.pop();D.userData.tf.value=0,D.userData.td.value=0,U.userData.tf.value=0,U.userData.td.value=1,R.m[H].material=D,R.m[H].visible=!0,R.m[_].material=U,R.fade={from:H,to:_,a:D,b:U,t0:performance.now()}}else R.fade&&Oe(R)}if(R.fade){const H=(performance.now()-R.fade.t0)/450;H>=1?Oe(R):(R.fade.a.userData.tf.value=H,R.fade.b.userData.tf.value=H)}}for(const R of ot){const B=s.distanceTo(R.c)-(R.mesh.geometry.boundingSphere,0),_=R.maxD*be,H=B<_+34;R.mesh.visible=H,H&&R.thin&&(R.mesh.count=Math.max(1,Math.round(R.full*(1-.6*Yt(.55,1.05,B/_)))))}}return{update:Ge,tiles:ot,terrain:Ze,setScale(s){be=s,ve.setScale(s),$t.value.set(Tt*.35*s,Tt*s),Co.value.set(jt*.55*s,jt*s)},showAll(){ve.showAll();for(const s of ot)s.mesh.visible=!0,s.thin&&(s.mesh.count=s.full);for(const s of Ze)s.m.forEach(R=>R.visible=!0),s.proxy.visible=!0,s.first=void 0;Ze[0]&&u.length&&(Ze[0].m[1].material=u[0])},endShowAll(){Ze[0]&&(Ze[0].m[1].material=ke)},flora:ve,checkGrass:_a,checkAll(){return{flora:ve.checkWall(),grass:_a()}},stats:{flora:ve.stats,grassStat:Jt,perTile:Et.map(s=>s.map(R=>R.length)),wallMs:Math.round(performance.now()-l),busyMs:Math.round(A),skyMs:Math.round(k),terrainTris:He,grass:la,leaves:ye,cols:[$.length,O.length]}}}const Cs=e=>{let t=e;return()=>(t=t*16807%2147483647)/2147483647};function Rs(e){const n=()=>{const d=document.createElement("canvas");return d.width=d.height=1024,d},a=n(),r=n(),i=a.getContext("2d"),p=r.getContext("2d",{willReadFrequently:!0}),C=Cs(41);i.fillStyle="#ffffff",i.fillRect(0,0,1024,1024),p.fillStyle="rgb(128,128,128)",p.fillRect(0,0,1024,1024);const v=(d,l,A,k,F,W)=>{F&&(i.fillStyle=F,i.fillRect(d,l,A,k)),W!=null&&(p.fillStyle=`rgb(${W},${W},${W})`,p.fillRect(d,l,A,k))},y=(d,l,A,k,F,W)=>{const Q=A/2,G=j=>{j.beginPath(),j.moveTo(d-Q,k),j.lineTo(d-Q,l+Q),j.arc(d,l+Q,Q,Math.PI,0),j.lineTo(d+Q,k),j.closePath()};F&&(G(i),i.fillStyle=F,i.fill()),W!=null&&(G(p),p.fillStyle=`rgb(${W},${W},${W})`,p.fill())},g=["#2e5b45","#3b6b57","#5a7f8a","#6b4a35"],w="#efe8d8",m=512;for(let d=0;d<2;d++){const l=d*m;v(0,l+478,1024,22,w,175),v(0,l+500,1024,6,"rgba(0,0,0,0.22)",90);for(let A=0;A<2;A++){const k=256+A*512,F=(d+A)%2===0,W=(d*2+A)%3!==1,Q=g[Math.floor(C()*g.length)],G=l+96,j=l+372,h=128;if(W?y(k,G-30,h+60,j+6,"rgba(0,0,0,0.14)",null):v(k-h/2-30,G-28,h+60,j-G+34,"rgba(0,0,0,0.14)",null),W?y(k,G-24,h+48,j+4,w,205):v(k-h/2-24,G-22,h+48,j-G+26,w,205),W?y(k,G,h,j,"#15171b",28):v(k-h/2,G,h,j-G,"#15171b",28),F){v(k-h/2+6,G+70,18,j-G-76,"rgba(235,228,214,0.55)",60),v(k-2,G,4,j-G,"#2a2c30",70);for(const K of[-1,1]){const J=K<0?k-h/2-62:k+h/2+2;v(J,G+(W?24:0),60,j-G-(W?24:0),Q,150);for(let he=14;he<j-G-16;he+=24)v(J+4,G+(W?24:0)+he,52,9,"rgba(0,0,0,0.28)",112),v(J+4,G+(W?24:0)+he+9,52,6,"rgba(255,255,255,0.10)",165);v(J-3,G+(W?24:0),3,j-G-(W?24:0),"rgba(0,0,0,0.3)",90)}}else{const K=W?G+10:G;for(const J of[-1,1]){const he=J<0?k-h/2:k;v(he+2,K,h/2-4,j-K,Q,150);for(let ae=8;ae<j-K-8;ae+=24)v(he+5,K+ae,h/2-10,9,"rgba(0,0,0,0.3)",112),v(he+5,K+ae+9,h/2-10,6,"rgba(255,255,255,0.10)",165)}v(k-2,K,4,j-K,"rgba(0,0,0,0.35)",80)}if(v(k-h/2-36,j+4,h+72,22,w,225),v(k-h/2-30,j+26,h+60,16,"rgba(0,0,0,0.20)",100),d===0&&A===1){v(k-h/2-56,j+38,h+112,14,w,230),v(k-h/2-52,j+52,h+104,18,"rgba(0,0,0,0.25)",95);const K=j+38-112;v(k-h/2-52,K,h+104,7,"#1c1c1e",245);for(let J=-h/2-46;J<=h/2+46;J+=34)v(k+J,K,9,112,"#1c1c1e",240);v(k-h/2-52,K+54,h+104,4,"#1c1c1e",238),v(k-h/2-52,K+8,h+104,104,"rgba(0,0,0,0.10)",null)}}}const b=i.createLinearGradient(0,940,0,1024);b.addColorStop(0,"rgba(0,0,0,0)"),b.addColorStop(1,"rgba(60,50,40,0.20)"),i.fillStyle=b,i.fillRect(0,940,1024,84);for(let d=0;d<40;d++)i.fillStyle=`rgba(70,60,50,${.025+C()*.05})`,i.fillRect(C()*1024,C()*600,3+C()*12,120+C()*380);const c=p.getImageData(0,0,1024,1024).data,u=new Float32Array(1024*1024);for(let d=0;d<1024*1024;d++)u[d]=c[d*4]/255;const f=n(),M=f.getContext("2d"),S=M.createImageData(1024,1024),E=2.2;for(let d=0;d<1024;d++){const l=(d-1+1024)%1024*1024,A=(d+1)%1024*1024,k=d*1024;for(let F=0;F<1024;F++){const W=(F-1+1024)%1024,Q=(F+1)%1024,G=u[k+Q]-u[k+W],j=u[A+F]-u[l+F];let h=-G*E,K=j*E,J=1;const he=Math.hypot(h,K,J),ae=(k+F)*4;S.data[ae]=(h/he*.5+.5)*255,S.data[ae+1]=(K/he*.5+.5)*255,S.data[ae+2]=(J/he*.5+.5)*255,S.data[ae+3]=255}}M.putImageData(S,0,0);const I=(d,l)=>{const A=new o.CanvasTexture(d);return A.colorSpace=l?o.SRGBColorSpace:o.NoColorSpace,A.wrapS=A.wrapT=o.RepeatWrapping,A.anisotropy=e,A};return{map:I(a,!0),normal:I(f,!1)}}function ks(){const e=[],t=[],n=[],a=[],r=(y,g,w)=>{const m=e.length/3;for(const b of y)w?(e.push(b[0]*.5,1,b[1]*.5),n.push(b[0],b[1],b[2])):(e.push(b[0],b[1],b[2]),n.push(0,0,-1)),t.push(g[0],g[1],g[2]);a.push(m,m+1,m+2,m,m+2,m+3)};[[[[-.5,0,.5],[.5,0,.5],[.5,1,.5],[-.5,1,.5]],[0,0,1]],[[[.5,0,-.5],[-.5,0,-.5],[-.5,1,-.5],[.5,1,-.5]],[0,0,-1]],[[[.5,0,.5],[.5,0,-.5],[.5,1,-.5],[.5,1,.5]],[1,0,0]],[[[-.5,0,-.5],[-.5,0,.5],[-.5,1,.5],[-.5,1,-.5]],[-1,0,0]]].forEach(([y,g])=>r(y,g,!1));const p=a.length;[[[[-1,1,0],[1,1,0],[1,1,1],[-1,1,1]],[0,0,1]],[[[1,-1,0],[-1,-1,0],[-1,-1,1],[1,-1,1]],[0,0,-1]],[[[1,1,0],[1,-1,0],[1,-1,1],[1,1,1]],[1,0,0]],[[[-1,-1,0],[-1,1,0],[-1,1,1],[-1,-1,1]],[-1,0,0]]].forEach(([y,g])=>r(y,g,!0));const v=new o.BufferGeometry;return v.setAttribute("position",new o.Float32BufferAttribute(e,3)),v.setAttribute("normal",new o.Float32BufferAttribute(t,3)),v.setAttribute("aRoof",new o.Float32BufferAttribute(n,3)),v.setIndex(a),v.addGroup(0,p,0),v.addGroup(p,a.length-p,1),v.computeBoundingSphere(),v.boundingSphere.radius+=2,v}const _s=`
attribute vec3 aRoof;
varying float vSeed;
varying float vHy;
varying float vTop;
varying vec3 vRoofUV;
varying float vFlat;`,Fs=`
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
vRoofUV = vec3(0.0);`,Vs=`
if (isRoofV) objectNormal = normalize(vec3(normal.x * sinA, cosA, normal.z * sinA)) * isc;`,Ps=`
if (isRoofV) {
  vec2 eave = (hf + eaveOut) * aRoof.xy;
  vec2 ridge = (hf - mm) * aRoof.xy;
  vec2 xz = mix(eave, ridge, aRoof.z);
  transformed.xz = xz / isc.xz;
  transformed.y = 1.0 + (mm * tanP * aRoof.z) / isc.y;
  bool alongX = abs(normal.z) > abs(normal.x);
  vRoofUV = vec3(alongX ? xz.x : xz.y, aRoof.z * mm / max(cosA, 0.2) + (1.0 - aRoof.z) * 0.0, 1.0);
}`;function Ln(e){e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
`+_s).replace("#include <uv_vertex>",`#include <uv_vertex>
`+Fs).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
`+Vs).replace("#include <begin_vertex>",`#include <begin_vertex>
`+Ps)}const Nn=`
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
}`;function Ts({aniso:e,plastN:t}){const{map:n,normal:a}=Rs(e),r=new o.MeshStandardMaterial({map:n,normalMap:a,normalScale:new o.Vector2(1.5,1.5),roughness:.92,envMapIntensity:.3});r.onBeforeCompile=p=>{p.uniforms.tStucco={value:t},Ln(p),p.fragmentShader=p.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D tStucco;
`+Nn).replace("#include <map_fragment>",`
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
        normal = normalize(tbn * normalize(mapN));`)},r.customProgramCacheKey=()=>"villaWall";const i=new o.MeshStandardMaterial({color:16777215,roughness:.78,envMapIntensity:.3});return i.onBeforeCompile=p=>{Ln(p),p.fragmentShader=p.fragmentShader.replace("#include <common>",`#include <common>
`+Nn).replace("#include <color_fragment>",`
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
        }`)},i.customProgramCacheKey=()=>"villaRoof",{geo:ks(),mat:[r,i]}}const Ds=e=>{let t=(e>>>0)%2147483647||1;return()=>(t=t*16807%2147483647)/2147483647},jo=(e,t,n)=>{const a=Math.min(1,Math.max(0,(n-e)/(t-e)));return a*a*(3-2*a)},Us=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],We=(e,t)=>[e[0]*t,e[1]*t,e[2]*t];class Hn{constructor(t){this.p=[],this.n=[],this.u=[],this.c=[],this.i=[],this.us=t}geometry(){const t=new o.BufferGeometry;return t.setAttribute("position",new o.Float32BufferAttribute(this.p,3)),t.setAttribute("normal",new o.Float32BufferAttribute(this.n,3)),t.setAttribute("uv",new o.Float32BufferAttribute(this.u,2)),t.setAttribute("color",new o.Float32BufferAttribute(this.c,3)),t.setIndex(this.i.length>65e3?new o.Uint32BufferAttribute(this.i,1):new o.Uint16BufferAttribute(this.i,1)),t.computeBoundingSphere(),t}}const ir=(e,t,n,a)=>[e.x+t*e.c+a*e.s,e.y+n,e.z-t*e.s+a*e.c],lr=(e,t,n,a)=>[t*e.c+a*e.s,n,-t*e.s+a*e.c];function dt(e,t,n,a,r){let i=n,p=Array.isArray(r[0])?r:[r,r,r,r];const C=[i[1][0]-i[0][0],i[1][1]-i[0][1],i[1][2]-i[0][2]],v=[i[2][0]-i[0][0],i[2][1]-i[0][1],i[2][2]-i[0][2]],y=[C[1]*v[2]-C[2]*v[1],C[2]*v[0]-C[0]*v[2],C[0]*v[1]-C[1]*v[0]];y[0]*a[0]+y[1]*a[1]+y[2]*a[2]<0&&(i=[i[0],i[3],i[2],i[1]],p=[p[0],p[3],p[2],p[1]]);const g=e.p.length/3,w=lr(t,a[0],a[1],a[2]),m=Math.abs(a[0]),b=Math.abs(a[1]),c=Math.abs(a[2]);for(let u=0;u<4;u++){const f=i[u];e.p.push(...ir(t,f[0],f[1],f[2])),e.n.push(...w);const M=b>m&&b>c?[f[0],f[2]]:m>c?[f[2],f[1]]:[f[0],f[1]];e.u.push(M[0]/e.us,M[1]/e.us),e.c.push(...p[u])}e.i.push(g,g+1,g+2,g,g+2,g+3)}function Ta(e,t,n,a,r,i,p,C,v,y=63){const g=i/2,w=p/2,m=C/2,b=n-g,c=n+g,u=a-w,f=a+w,M=r-m,S=r+m;y&1&&dt(e,t,[[c,u,M],[c,f,M],[c,f,S],[c,u,S]],[1,0,0],We(v,.88)),y&2&&dt(e,t,[[b,u,M],[b,f,M],[b,f,S],[b,u,S]],[-1,0,0],We(v,.84)),y&4&&dt(e,t,[[b,f,M],[c,f,M],[c,f,S],[b,f,S]],[0,1,0],v),y&8&&dt(e,t,[[b,u,M],[c,u,M],[c,u,S],[b,u,S]],[0,-1,0],We(v,.5)),y&16&&dt(e,t,[[b,u,S],[c,u,S],[c,f,S],[b,f,S]],[0,0,1],We(v,.95)),y&32&&dt(e,t,[[b,u,M],[c,u,M],[c,f,M],[b,f,M]],[0,0,-1],We(v,.9))}const Ls=e=>[0,1,2.5,e-1.1,e];function Ns(e,t,n){const a=Ds(n.seed*7919+13),{w:r,dep:i,ht:p,plinth:C,tint:v}=n,y={x:n.x,y:n.y,z:n.z,c:Math.cos(n.yaw),s:Math.sin(n.yaw)},g=Math.max(2,Math.round(p/2.8)),w=p/g,m=[.86,.82,.72],b=[.05,.05,.055],c=[.022,.028,.038],u=[.86,.84,.78],f=[[.14,.33,.24],[.18,.38,.3],[.28,.42,.5],[.34,.2,.12],[.12,.27,.2]],M=f[Math.floor(a()*f.length)],S=l=>We(v,(.62+.38*jo(0,2.6,l))*(1-.2*jo(p-1.2,p,l)));{const l=r/2+.3,A=i/2+.3,k=K=>We(Us([.66,.62,.54],[.8,.76,.67],jo(-C,0,K)),(.5+.5*jo(-C,-C+3.5,K))*(.72+.28*jo(0,-1,K))),F=[-C,-C+1.2,-C+3.5,Math.min(-1.3,-C+7),-1,0].filter((K,J,he)=>J===0||K>he[J-1]+.05),W=(K,J,he,ae,le)=>{for(let $=0;$+1<F.length;$++){const O=le==="z"?[[J,F[$],ae],[he,F[$],ae],[he,F[$+1],ae],[J,F[$+1],ae]]:[[ae,F[$],J],[ae,F[$],he],[ae,F[$+1],he],[ae,F[$+1],J]];dt(t,y,O,K,[k(F[$]),k(F[$]),k(F[$+1]),k(F[$+1])])}};W([0,0,1],-l,l,A,"z"),W([0,0,-1],-l,l,-A,"z"),W([1,0,0],-A,A,l,"x"),W([-1,0,0],-A,A,-l,"x"),Ta(t,y,0,-.11,0,l*2+.26,.22,A*2+.26,[.88,.85,.77],55);const Q=(K,J,he,ae)=>{const le=K-he/2,$=K+he/2,O=J-ae/2,ee=J+ae/2,de=[[le,ee,$,ee,[0,0,1]],[le,O,$,O,[0,0,-1]],[$,O,$,ee,[1,0,0]],[le,O,le,ee,[-1,0,0]]];for(const[ve,Te,ke,He,Ie]of de)for(let rt=0;rt+1<F.length;rt++){const Ze=We(k(F[rt]),1.1),vt=We(k(F[rt+1]),1.1);dt(t,y,[[ve,F[rt],Te],[ke,F[rt],He],[ke,F[rt+1],He],[ve,F[rt+1],Te]],Ie,[Ze,Ze,vt,vt])}},G=Math.max(2,Math.round(r/2.9)+1),j=[];for(let K=0;K<G;K++){const J=-l+.25+(2*l-.5)*K/(G-1);j.push(J),Q(J,A+.11,.5,.22)}const h=Math.max(2,Math.round(i/2.9)+1);for(let K=0;K<h;K++){const J=-A+.25+(2*A-.5)*K/(h-1);Q(l+.11,J,.22,.5),Q(-l-.11,J,.22,.5)}for(let K=0;K+1<j.length;K++){const J=j[K+1]-j[K]-.5,he=Math.min(J-.5,2.1);if(he<.8)continue;const ae=(j[K]+j[K+1])/2;for(let le=0;;le++){const $=-.75-le*3.5,O=$-2.7;if(O<-C+.9)break;const ee=he/2,de=$-ee,ve=A+.015,Te=He=>We([.2,.185,.165],.6+.4*jo(O,$,He));dt(t,y,[[ae-ee,O,ve],[ae+ee,O,ve],[ae+ee,de,ve],[ae-ee,de,ve]],[0,0,1],[Te(O),Te(O),Te(de),Te(de)]);const ke=8;for(let He=0;He<ke;He++){const Ie=Math.PI*He/ke,rt=Math.PI*(He+1)/ke,Ze=t.p.length/3,vt=[[ae,de,ve],[ae+Math.cos(Ie)*ee,de+Math.sin(Ie)*ee,ve],[ae+Math.cos(rt)*ee,de+Math.sin(rt)*ee,ve]],gt=lr(y,0,0,1);for(const ot of vt)t.p.push(...ir(y,ot[0],ot[1],ot[2])),t.n.push(...gt),t.u.push(ot[0]/t.us,ot[1]/t.us),t.c.push(...Te(ot[1]));t.i.push(Ze,Ze+1,Ze+2)}Ta(t,y,ae-ee-.05,(O+de)/2,ve+.03,.1,de-O,.06,[.8,.77,.69],23),Ta(t,y,ae+ee+.05,(O+de)/2,ve+.03,.1,de-O,.06,[.8,.77,.69],23)}}}const E=[{name:"front",O:[0,0,i/2],U:[1,0,0],N:[0,0,1],W:r},{name:"back",O:[0,0,-i/2],U:[-1,0,0],N:[0,0,-1],W:r},{name:"right",O:[r/2,0,0],U:[0,0,-1],N:[1,0,0],W:i},{name:"left",O:[-r/2,0,0],U:[0,0,1],N:[-1,0,0],W:i}],I=(l,A,k,F)=>[l.O[0]+l.U[0]*A+l.N[0]*F,k,l.O[2]+l.U[2]*A+l.N[2]*F],d=(l,A,k,F,W,Q,G,j,h,K=63)=>{const J=I(A,k,F,W);Ta(l,y,J[0],J[1],J[2],Math.abs(A.U[0])*Q+Math.abs(A.N[0])*j,G,Math.abs(A.U[2])*Q+Math.abs(A.N[2])*j,h,K)};for(const l of E){const A=[],k=Math.max(1,Math.round((l.W-(l.name==="front"?1:1.4))/(l.name==="front"?3:3.3))),F=l.W/k,W=Math.floor(a()*k);for(let h=0;h<k;h++){const K=-l.W/2+F*(h+.5);for(let J=0;J<g;J++){if(l.name==="back"&&(J<g-1||a()<.4)||(l.name==="left"||l.name==="right")&&J===0&&a()<.5)continue;const he=l.name==="front",ae=he&&(J===0&&h===W||J>0&&a()<.42),le=he&&ae&&J>0,$=Math.min(ae?1.15:1,F*.42),O=J*w+(ae?.04:.28*w),ee=ae?w*.78:w*.56;A.push({u0:K-$/2,u1:K+$/2,y0:O,y1:O+ee,u:K,ww:$,wh:ee,door:ae,bal:le,fl:J})}}const Q=new Set([-l.W/2,l.W/2]);A.forEach(h=>{Q.add(h.u0),Q.add(h.u1)});const G=[...Q].sort((h,K)=>h-K),j=(h,K,J,he)=>{const ae=[J,...Ls(p).filter(le=>le>J+.001&&le<he-.001),he];for(let le=0;le+1<ae.length;le++){const $=ae[le],O=ae[le+1],ee=S($),de=S(O);dt(e,y,[I(l,h,$,0),I(l,K,$,0),I(l,K,O,0),I(l,h,O,0)],l.N,[ee,ee,de,de])}};for(let h=0;h+1<G.length;h++){const K=G[h],J=G[h+1];if(J-K<1e-4)continue;const he=A.filter(le=>le.u0<=K+1e-5&&le.u1>=J-1e-5).sort((le,$)=>le.y0-$.y0);let ae=0;for(const le of he)le.y0>ae+1e-4&&j(K,J,ae,le.y0),ae=le.y1;p>ae+1e-4&&j(K,J,ae,p)}for(let h=1;h<g;h++)d(e,l,0,h*w,.05,l.W+.14,.14,.12,We(m,.96));d(e,l,0,p-.12,.12,l.W+.3,.24,.26,m);for(const h of A){const K=S(h.y0+h.wh*.5),J=We(K,.6);dt(e,y,[I(l,h.u0,h.y0,0),I(l,h.u0,h.y1,0),I(l,h.u0,h.y1,-.3),I(l,h.u0,h.y0,-.3)],l.U,[J,J,We(J,.6),We(J,.6)]),dt(e,y,[I(l,h.u1,h.y0,0),I(l,h.u1,h.y1,0),I(l,h.u1,h.y1,-.3),I(l,h.u1,h.y0,-.3)],[-l.U[0],0,-l.U[2]],[J,J,We(J,.6),We(J,.6)]),dt(e,y,[I(l,h.u0,h.y1,0),I(l,h.u1,h.y1,0),I(l,h.u1,h.y1,-.3),I(l,h.u0,h.y1,-.3)],[0,-1,0],We(K,.42)),dt(e,y,[I(l,h.u0,h.y0,0),I(l,h.u1,h.y0,0),I(l,h.u1,h.y0,-.3),I(l,h.u0,h.y0,-.3)],[0,1,0],We(m,.8)),dt(e,y,[I(l,h.u0,h.y0,-.3),I(l,h.u1,h.y0,-.3),I(l,h.u1,h.y1,-.3),I(l,h.u0,h.y1,-.3)],l.N,c);const he=-.3+.07,ae=.05;d(e,l,h.u,h.y1-ae/2,he,h.ww,ae,.06,u),d(e,l,h.u,h.y0+ae/2,he,h.ww,ae,.06,u),d(e,l,h.u0+ae/2,(h.y0+h.y1)/2,he,ae,h.wh,.06,u),d(e,l,h.u1-ae/2,(h.y0+h.y1)/2,he,ae,h.wh,.06,u),d(e,l,h.u,(h.y0+h.y1)/2,he,.04,h.wh,.06,u),h.door||d(e,l,h.u,h.y0+h.wh*.62,he,h.ww,.035,.06,u),d(e,l,h.u,h.y0-.05,.13,h.ww+.4,.1,.3,We(m,.95)),d(e,l,h.u,h.y1+.09,.05,h.ww+.32,.17,.14,We(m,.95)),h.door||(d(e,l,h.u0-.08,(h.y0+h.y1)/2,.03,.12,h.wh+.1,.07,We(m,.92)),d(e,l,h.u1+.08,(h.y0+h.y1)/2,.03,.12,h.wh+.1,.07,We(m,.92)));const le=.82+.2*a(),$=We(M,le),O=(ee,de,ve,Te,ke)=>{for(let Ie=0;Ie<5;Ie++)d(e,l,ee,ve+Te*(Ie+.5)/5,ke,de-.1,.04,.025,We($,.72),55)};if(a()<.8){const ee=h.ww/2+.03;for(const de of[-1,1]){const ve=h.u+de*(h.ww/2+.05+ee/2);d(e,l,ve,(h.y0+h.y1)/2,.04,ee,h.wh,.05,$),O(ve,ee,h.y0,h.wh,.075)}}else{const ee=h.ww/2;for(const de of[-1,1]){const ve=h.u+de*ee/2;d(e,l,ve,(h.y0+h.y1)/2,.05,ee-.01,h.wh,.05,$),O(ve,ee,h.y0,h.wh,.085)}}if(h.bal){const ee=h.ww+1,de=.9,ve=h.fl*w;d(e,l,h.u,ve-.07,de/2,ee,.14,de,m);for(const ke of[-1,1])d(e,l,h.u+ke*(ee/2-.2),ve-.38,.28,.14,.42,.5,We(m,.85));d(e,l,h.u,ve+1,de-.04,ee-.04,.05,.05,b),d(e,l,h.u,ve+.12,de-.04,ee-.04,.04,.05,b);const Te=Math.round(ee/.14);for(let ke=0;ke<=Te;ke++)d(e,l,h.u-ee/2+.03+(ee-.06)*ke/Te,ve+.57,de-.04,.025,.9,.025,b,51);for(const ke of[-1,1]){const He=h.u+ke*(ee/2-.03);d(e,l,He,ve+1,de/2,.05,.05,de-.04,b),d(e,l,He,ve+.12,de/2,.05,.04,de-.04,b);for(let Ie=1;Ie<6;Ie++)d(e,l,He,ve+.57,(de-.04)*Ie/6,.025,.9,.025,b,51)}}}}}function Hs(e){const t=new Hn(2.2),n=new Hn(3);return e.forEach(a=>Ns(t,n,a)),{plaster:t.geometry(),stone:n.geometry()}}const mt=()=>Na(),Bs=new URL(["..","public",""].join("/"),import.meta.url).href,fr=new URL([".","layout.json"].join("/"),import.meta.url).href,pa=e=>Bs+e;matchMedia("(prefers-reduced-motion: reduce)").matches;const Ea=matchMedia("(max-width: 720px)").matches||/Mobi|Android/i.test(navigator.userAgent),ct=360,Vt=Math.PI*2/ct,Nt=3.6,$o=1.75,Bt=-46,Bn=12,Es=e=>20*Math.sin(Vt*e)+6*Math.sin(2*Vt*e+.8),Wa=e=>20*Vt*Math.cos(Vt*e)+12*Vt*Math.cos(2*Vt*e+.8),ur=e=>2.2*Math.sin(Vt*e+1.2),Ws=e=>2.2*Vt*Math.cos(Vt*e+1.2),wn=new o.Vector3,yo=new o.Vector3;function ya(e,t,n,a){t.set(Es(e),ur(e),-e),n.set(Wa(e),Ws(e),-1).normalize(),a.set(1,0,Wa(e)).normalize()}const Ia=new o.Vector3;function Pt(e,t,n,a){ya(e,Ia,wn,yo);const r=o.MathUtils.clamp(t,-Bn,Bn);return a.copy(Ia).addScaledVector(yo,r),a.x+=t-r,a.y+=n,a}function Ma(e,t=6,n=3){let a=e*9973+1;const r=()=>(a=a*16807%2147483647)/2147483647,i=[];let p=n,C=1,v=0;for(let y=0;y<t;y++){const g=Math.max(1,Math.round(p));i.push([g*Vt,g*Vt*(.5+r())*(r()<.5?-1:1),r()*6.283,C]),v+=C,p*=1.93,C*=.56}return(y,g)=>{let w=0;for(const[m,b,c,u]of i)w+=u*Math.sin(m*y+b*g+c);return w/v}}const Is=Ma(1,5,2),hr=Ma(2,6,5),ba=Ma(3,6,9),Ga=Ma(4,5,4),ma=Ma(5,4,3);function va(e,t){if(t<=0)return 0;if(t<=.05)return .14;if(t<=.9)return .14+(t-.05)*.25;const n=t-.9,a=1+.28*Is(e,0);let r=n<7?n*2.1:n<40?14.7+(n-7)*1.15:52.65+(n-40)*.75;r=.35+r*a;const i=Math.min(1,n/2.5);return r+=i*(hr(e,t*.6)*5.5+ba(e,t*1.3)*2.2+ma(e*1,t*2.1)*.8)*Math.min(1,.35+n/8),r}function dr(e,t){if(t<.3)return 0;const n=(va(e,t+.8)-va(e,t-.8))/1.6,a=Ga(e,t*.5),r=.6*(1-o.MathUtils.smoothstep(t,1,5)),i=o.MathUtils.smoothstep,p=o.MathUtils.clamp((2.6-n)*.45+a*1.25+-.27+r-.5*i(t,10,34),0,1);return Math.max(p,.95*(1-i(t,1.6,3.6)))*i(t,.3,.55)}function pr(e,t){const n=dr(e,t);if(n<=0)return 0;const a=o.MathUtils.smoothstep,r=.95*(1-a(t,1.6,3.6))*a(t,.3,.55),i=a(.5+.95*Ga(e+23,t*.65)+.25*ma(e+7,t*1.7),.42,.8),p=n*(.2+.8*i)*(1-.45*a(t,30,120));return Math.max(r*(.78+.22*ma(e*3+4,t*1.3)),p)}const mr=e=>15+5*Math.sin(3*Vt*e+.3)+3*Math.sin(7*Vt*e+2),vr=(e,t)=>ba(e+5,t*.7)*Math.min(1.4,Math.max(0,t-2)*.25),gr=e=>Bt-ur(e);function Ut(e,t){if(t<=1.9)return .1;const n=gr(e),a=mr(e),r=(t-1.9)/(a-1.9);let i=r<=1?n*Math.pow(r,1.45):n-(t-a)*1.4;const p=o.MathUtils.smoothstep(i-n,2,12);return i+=p*Math.min(1,(t-1.9)/3)*(hr(e+77,t*.5)*2.4+ba(e+31,t)*.9),i}function wr(e,t){const n=Ut(e,t);return o.MathUtils.clamp((n+26)/18+Ga(e+50,t*.4)*.7-.05,0,1)}function xr(e,t){const n=wr(e,t),a=o.MathUtils.smoothstep;return n*(.2+.8*a(.5+.95*Ga(e+61,t*.5),.5,.84))}const xn=document.createElement("canvas");xn.className="coast-gl";xn.setAttribute("aria-hidden","true");const Ee=new o.WebGLRenderer({canvas:xn,antialias:!1,powerPreference:"high-performance"});Ee.outputColorSpace=o.SRGBColorSpace;Ee.toneMapping=o.ACESFilmicToneMapping;Ee.toneMappingExposure=.95;Ee.shadowMap.enabled=!0;Ee.shadowMap.type=o.PCFSoftShadowMap;const yn=[{res:1,grass:1,pom:1,steps:14,msaa:4,shadow:2048,far:360},{res:.92,grass:.8,pom:1,steps:8,msaa:2,shadow:1536,far:280},{res:.75,grass:.55,pom:.7,steps:5,msaa:0,shadow:1024,far:210},{res:.62,grass:.35,pom:0,steps:0,msaa:0,shadow:1024,far:160}],Jo=ns.indexOf(rs(Ea)),bo=yn[Jo];let yr=innerWidth*innerHeight;const Mr=()=>Math.min(devicePixelRatio,Ea?2.2:1.6,Math.sqrt((Ea?18e5:42e5)/Math.max(1,yr)));Ee.setPixelRatio(Mr()*bo.res);const tt=new o.Scene,Os=new o.Color(12899296);tt.fog=new o.FogExp2(Os,35e-5);const Re=new o.PerspectiveCamera(45,1,.05,3e4),Ht=new o.Vector3(.62,.6,-.5).normalize();{const e=`vec3(${Ht.x.toFixed(4)}, ${Ht.y.toFixed(4)}, ${Ht.z.toFixed(4)})`;o.ShaderChunk.fog_pars_vertex=`#ifdef USE_FOG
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
    float fogSun = pow(max(dot(fogV, normalize((viewMatrix * vec4(${e}, 0.0)).xyz)), 0.0), 6.0);
    vec3 fogCol = fogColor + vec3(1.0, 0.72, 0.42) * fogSun * 0.28;
    gl_FragColor.rgb = mix( gl_FragColor.rgb, fogCol, fogFactor );
  #endif`}const vo={zenith:new o.Color(.035,.15,.48),horizon:new o.Color(.46,.62,.8),haze:new o.Color(.78,.8,.82),sun:new o.Color(1,.93,.8)},br=new o.ShaderMaterial({side:o.BackSide,depthWrite:!1,fog:!1,uniforms:{uZ:{value:vo.zenith},uH:{value:vo.horizon},uHaze:{value:vo.haze},uSunC:{value:vo.sun},uSun:{value:Ht}},vertexShader:"varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
    }`}),ja=new o.Mesh(new o.SphereGeometry(2e4,32,16),br);ja.frustumCulled=!1;ja.layers.set(1);tt.add(ja);const So=new Kr({maxFar:bo.far,cascades:Jo>=2?2:3,mode:"practical",parent:tt,shadowMapSize:bo.shadow,lightDirection:Ht.clone().negate(),lightIntensity:3.4,lightColor:new o.Color(16773596),lightMargin:60,camera:Re});So.fade=!0;So.lights.forEach(e=>{e.shadow.bias=-25e-5,e.shadow.normalBias=.035});function Sa(e){if(!e||e.userData.csm||!e.isMeshStandardMaterial)return;e.userData.csm=!0;const t=e.onBeforeCompile;So.setupMaterial(e);const n=e.onBeforeCompile;if(e.onBeforeCompile=(a,r)=>{n(a,r),t&&t(a,r)},t){const a=e.customProgramCacheKey;e.customProgramCacheKey=()=>t.toString()+(a?a.call(e):"")}}const Sr=new o.HemisphereLight(12375794,9076072,1.25);tt.add(Sr);[Sr,...So.lights].forEach(e=>{e.layers.enable(1),e.target&&e.target.layers.enable(1)});function j0(e,t){yr=e*t,Ee.setPixelRatio(Mr()*yn[Jo].res),Ee.setSize(e,t,!1),zo.setPixelRatio(Ee.getPixelRatio()),zo.setSize(e,t);const n=Ee.getPixelRatio();ea.uniforms.uRes.value.set(e*n,t*n),Re.aspect=e/t,Re.updateProjectionMatrix(),So.updateFrustums()}const so=new o.WebGLRenderTarget(1,1,{type:o.HalfFloatType,samples:bo.msaa});so.depthTexture=new o.DepthTexture(1,1);so.depthTexture.type=o.FloatType;const Mn=1,zo=new Yr(Ee,new o.WebGLRenderTarget(1,1,{type:o.HalfFloatType,depthBuffer:!1})),En=new o.ShaderMaterial({uniforms:{tDiffuse:{value:null},tDepth:{value:null},uInvVP:{value:new o.Matrix4},uPrevVP:{value:new o.Matrix4},uCar:{value:new o.Vector3},uAmt:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
    }`});class qs extends Xr{constructor(){super(),this.quad=new Zr(En),this.uniforms=En.uniforms}setSize(t,n){so.setSize(t,n)}render(t,n){t.setRenderTarget(so);const a=t.getClearAlpha();t.setClearAlpha(0),t.clear(),t.setClearAlpha(a);const r=t.autoClear;t.autoClear=!1;const i=Re.near;Re.near=10,Re.layers.set(Mn),Re.updateProjectionMatrix();const p=t.shadowMap.autoUpdate;t.shadowMap.autoUpdate=!1,qt.colorWrite=!1,t.render(tt,Re),qt.colorWrite=!0,t.shadowMap.autoUpdate=p,t.clearDepth(),Re.near=i,Re.layers.set(0),Re.updateProjectionMatrix(),t.render(tt,Re),t.autoClear=r,this.uniforms.tDiffuse.value=so.texture,this.uniforms.tDepth.value=so.depthTexture,t.setRenderTarget(this.renderToScreen?null:n),this.quad.render(t)}}const Xo=new qs;zo.addPass(Xo);const ga=bo.msaa>0&&!location.search.includes("nofold"),bn=new(ga?hs:Jr)(new o.Vector2(256,256),.22,.45,.92);zo.addPass(bn);ga||zo.addPass(new es);const ea=new Qr({uniforms:{tDiffuse:{value:null},uTime:{value:0},uRes:{value:new o.Vector2(1,1)},uFxaa:{value:bo.msaa===0?1:0},tBloom:{value:null},toneMappingExposure:{value:Ee.toneMappingExposure}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
    uniform sampler2D tDiffuse; uniform float uTime; varying vec2 vUv;
    ${ss}
    ${ga?`uniform sampler2D tBloom;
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
      vec3 c = ${ga?"vec3(src(vUv + dc * ca).r, src(vUv).g, src(vUv - dc * ca).b)":"vec3(texture2D(tDiffuse, vUv + dc * ca).r, fxaa(tDiffuse, vUv).g, texture2D(tDiffuse, vUv - dc * ca).b)"};
      c *= vec3(1.02, 1.0, 0.97);
      c = mix(c, c * c * (3.0 - 2.0 * c), 0.12);
      float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
      c = mix(vec3(l), c, 1.06);
      vec2 q = dc; q.x *= 1.3;
      c *= 1.0 - 0.24 * smoothstep(0.3, 0.9, length(q));
      c += (hash(vUv * 1000.0 + uTime) - 0.5) * 0.018;
      gl_FragColor = vec4(clamp(c, 0.0, 1.0), 1.0);
    }`});ga&&(ea.material.toneMapped=!1,ea.uniforms.tBloom.value=bn.texture);zo.addPass(ea);const Da=new o.Matrix4,Wn=new o.Matrix4;location.search.includes("debug")&&(window.__coast={preload:(...e)=>Rn(...e),prepare:(...e)=>T0(...e),setDist(e){Lo=e},setDbgCam(e){ha=e},get placements(){return Xt},point:Pt,seaH:Ut,shoreE:mr,ROAD:Nt,SEA:Bt,L:ct,frame:ya,setManual:D0,mountainVeg:pr,mountainH:va,seaVeg:xr,THREE:o,renderer:Ee,scene:tt,camera:Re,composer:zo,csm:So,blurPass:Xo,bloom:bn,grade:ea,sceneRT:so,get detail(){return no},get TERRAIN_U(){return Cr},get tick(){return Ir},get car(){return De},get level(){return Jo}});let go=!1;const wo=new o.LoadingManager,In={progress:null};wo.onProgress=(e,t,n)=>In.progress&&In.progress(t/n);const Gs=new $r(wo).setDecoderPath(pa("draco/")),On=new jr(wo).setDRACOLoader(Gs),js=new o.TextureLoader(wo),$s=new o.ImageLoader,za=Ee.capabilities.getMaxAnisotropy();function st(e,t=!0,n=1){const a=js.load(pa(`tex/amalfi/${e}.webp`));return a.wrapS=a.wrapT=o.RepeatWrapping,a.colorSpace=t?o.SRGBColorSpace:o.NoColorSpace,a.anisotropy=za,a.repeat.set(n,n),a}function qn(e){const t=new o.Texture;t.wrapS=t.wrapT=o.RepeatWrapping,t.colorSpace=o.NoColorSpace,t.anisotropy=za;const n=`tex/amalfi/${e}_hr+ao`;wo.itemStart(n);const a=r=>new Promise((i,p)=>$s.load(pa(`tex/amalfi/${r}.webp`),i,void 0,p));return Promise.all([a(`${e}_hr`),a(`${e}_ao`)]).then(([r,i])=>{const p=r.width,C=r.height,v=document.createElement("canvas");v.width=p,v.height=C;const y=v.getContext("2d",{willReadFrequently:!0});y.drawImage(i,0,0,p,C);const g=y.getImageData(0,0,p,C).data;y.drawImage(r,0,0);const w=y.getImageData(0,0,p,C);for(let m=0;m<g.length;m+=4)w.data[m+2]=g[m];y.putImageData(w,0,0),t.image=v,t.needsUpdate=!0,wo.itemEnd(n)}).catch(()=>{wo.itemError(n),wo.itemEnd(n)}),t}const Ne={rockA:st("rock_a"),rockN:st("rock_n",!1),rockHR:qn("rock"),grassA:st("grass_a"),grassN:st("grass_n",!1),grassHR:qn("grass"),asphA:st("asph_a",!0,.25),asphN:st("asph_n",!1,.25),asphHR:st("asph_hr",!1,.25),plastA:st("plast_a"),plastN:st("plast_n",!1),plastHR:st("plast_hr",!1),wallA:st("wall_a"),wallN:st("wall_n",!1),wallHR:st("wall_hr",!1),capA:st("cap_a"),capN:st("cap_n",!1),capHR:st("cap_hr",!1),water:st("water_normal",!1)};function zr(e,t,n,a,r){const i=Math.round(ct/n)+1,p=e.length,C=new Float32Array(i*p*3),v=new Float32Array(i*p*3),y=new Float32Array(i*p*2),g=new Float32Array(i*p),w=new Float32Array(i*p*3),m={p:new o.Vector3,veg:0,tint:[1,1,1]},b=new o.Vector3,c=new o.Vector3,u=new o.Vector3,f=new o.Vector3,M=new o.Vector3,S=new o.Vector3,E=new o.Vector3,I=(A,k,F)=>(t(A,e[k],m),F.copy(m.p),F);for(let A=0;A<i;A++){const k=A*n;let F=0;const W=new o.Vector3;for(let Q=0;Q<p;Q++){const G=A*p+Q;t(k,e[Q],m),C.set([m.p.x,m.p.y,m.p.z],G*3),Q>0&&(F+=m.p.distanceTo(W)),W.copy(m.p),y[G*2]=k/r,y[G*2+1]=F/r,g[G]=m.veg,w.set(m.tint,G*3),I(k+.5,Q,b),I(k-.5,Q,c),M.subVectors(b,c),I(k,Math.min(p-1,Q+1),u),I(k,Math.max(0,Q-1),f),S.subVectors(u,f),S.lengthSq()<1e-8&&S.set(0,1,0),E.crossVectors(S,M),E.normalize(),v.set([E.x,E.y,E.z],G*3)}}const d=[];for(let A=0;A<i-1;A++)for(let k=0;k<p-1;k++){const F=A*p+k,W=A*p+k+1,Q=(A+1)*p+k,G=(A+1)*p+k+1;d.push(F,W,Q,W,G,Q)}const l=new o.BufferGeometry;return l.setAttribute("position",new o.BufferAttribute(C,3)),l.setAttribute("normal",new o.BufferAttribute(v,3)),l.setAttribute("uv",new o.BufferAttribute(y,2)),l.setAttribute("aVeg",new o.BufferAttribute(g,1)),l.setAttribute("color",new o.BufferAttribute(w,3)),l.setIndex(d),l.computeBoundingSphere(),l}function Ar(e,t,n){const a=ma(e,t*.3),r=o.MathUtils.clamp(a*1.4+.2,0,1);return n[0]=1+r*.04,n[1]=.97-r*.06,n[2]=.93-r*.14,n}function Ks(e,t,n){const a=Math.max(0,t-.9),r=a>0?ba(e+11,t*.7)*Math.min(2.4,a*.35):0;Pt(e,-(Nt+t)-r,va(e,t),n.p),n.veg=pr(e,t),n.soil=dr(e,t),Ar(e,t,n.tint),t<=.3&&(n.tint[0]=n.tint[1]=n.tint[2]=.72)}function Ys(e,t,n){const a=vr(e,t);if(Pt(e,Nt+t+a,Ut(e,t),n.p),n.veg=xr(e,t),n.soil=wr(e,t),Ar(e+40,t,n.tint),t>=1.5){const r=1-.6*Math.exp(-(t-1.55)/.3);n.tint[0]*=r,n.tint[1]*=r,n.tint[2]*=r}}const Gn=[[0,0],[0,.15],[1.2,.15],[1.2,.9],[1.165,.9],[1.165,1],[1.595,1],[1.595,.9],[1.56,.9],[1.56,-2.5]],Xs={kerb:[0,1],wall:[2,8],cap:[3,4,5,6,7]};function Sn(e,t){const n=Xs[e].map(a=>{const r=Gn[a],i=Gn[a+1];return zr(a===1?[0,.012,.025,.04,.055,.075,.12,.17,.22,.27,.32,.37,.42,.47,.52,.57,.62,.7,.8,.9,.96,1]:a===5?[0,.012,.024,.036,.0465,.2,.4,.6,.8,.9535,.964,.976,.988,1]:[0,.06,.14,.26,.42,.62,.8,.9,.96,1],(C,v,y)=>{const g=r[0]+(i[0]-r[0])*v;let w=r[1]+(i[1]-r[1])*v;const m=.06,b=.02;if(a===0)w=(.15-m)*v;else if(a===1&&g<m)w=.15-m+Math.sqrt(Math.max(0,m*m-(m-g)*(m-g)));else if(a===4)w=.9+(1-b-.9)*v;else if(a===6)w=1-b+(.9-(1-b))*v;else if(a===5){const f=Math.min(g-1.165,1.595-g);f<b&&(w=1-b+Math.sqrt(Math.max(0,b*b-(b-f)*(b-f))))}if(Pt(C,Nt+g,w,y.p),y.veg=0,e==="kerb"){ya(C,Ia,wn,yo);const M=1.165-(Math.max(0,Ht.x*yo.x+Ht.z*yo.z)/Ht.y*.85+.02);y.veg=a===1?1-o.MathUtils.smoothstep(g,M-.02,M+.03):1}const c=f=>Math.exp(-f);let u=1;if(a===0?u=.5+.5*v:a===1?u=(1-.62*c((1.2-g)/.2))*(1-.3*c(g/.07)):a===2?u=(1-.6*c((w-.15)/.13))*(1-.45*c((.9-w)/.05)):a===3?u=.42:a===4?u=.7+.3*v:a===6?u=1-.25*c((1-v)/.2):a===7?u=.55+.45*v:a===8&&(u=(1-.55*c((.9-w)/.1))*(1-.6*c(Math.max(0,w-.1)/.22))),e==="kerb")y.tint=[.8*u,.79*u,.76*u];else if(e==="cap")y.tint=[u,u,u];else{const f=.92+.1*ba(C*3,1)+.06*ma(C*7,2),M=a===2?o.MathUtils.smoothstep(w,.15,.45):o.MathUtils.smoothstep(w,-2.5,-.5),S=.8+.2*M;y.tint=[f*S*u,f*S*u*(a===8?1:.99),f*S*u*(a===8?.94+.06*M:.97)]}},1.5,!1,t)});return Zs(n)}function Zs(e){const t=new o.BufferGeometry;Object.keys(e[0].attributes).forEach(i=>{const p=e[0].attributes[i].itemSize,C=e.reduce((g,w)=>g+w.attributes[i].count,0),v=new Float32Array(C*p);let y=0;e.forEach(g=>{v.set(g.attributes[i].array,y),y+=g.attributes[i].array.length}),t.setAttribute(i,new o.BufferAttribute(v,p))});const a=[];let r=0;return e.forEach(i=>{i.index.array.forEach(p=>a.push(p+r)),r+=i.attributes.position.count}),t.setIndex(a),t.computeBoundingSphere(),t}function Qs(){const e=[-Nt,-3,-1.75,-.5,0,.5,1.75,3,Nt];return zr(e,(t,n,a)=>{Pt(t,n,.035*(1-(n/Nt)**2),a.p),a.veg=0,a.tint=[1,1,1]},1.5,!1,1)}const wa={value:0},Js=`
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
  ${zs}
`,Cr={tRockA:{value:Ne.rockA},tRockN:{value:Ne.rockN},tRockHR:{value:Ne.rockHR},tGrassA:{value:Ne.grassA},tGrassN:{value:Ne.grassN},tGrassHR:{value:Ne.grassHR},tPatch:{value:Mo},uRockRep:{value:2},uGrassRep:{value:4},uPerU:{value:ct/6},uPom:{value:bo.pom},uPomSteps:{value:bo.steps},uSunW:{value:Ht}},Rr={value:new o.Vector2(31,62)};function kr(e=!1){const t=new o.MeshStandardMaterial({map:Ne.rockA,normalMap:Ne.rockN,normalScale:new o.Vector2(1.25,1.25),roughness:1,metalness:0,vertexColors:!0,envMapIntensity:.3}),n={value:0},a={value:0};return t.userData.tf=n,t.userData.td=a,t.defines={},e&&(t.defines.TFADE=""),location.search.includes("skydbg")&&(t.defines.SKYDBG=""),t.onBeforeCompile=r=>{Object.assign(r.uniforms,Cr),r.uniforms.uTime=wa,r.uniforms.uSea={value:Bt},r.uniforms.uTf=n,r.uniforms.uTd=a,r.uniforms.uGF=Rr,r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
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
        ${Js}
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
        normal = normalize(tbn * mapN);`)},t}function e0(){const e=new o.MeshStandardMaterial({map:Ne.asphA,normalMap:Ne.asphN,normalScale:new o.Vector2(.9,.9),roughnessMap:Ne.asphHR,roughness:1,metalness:0,envMapIntensity:.45});return e.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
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
       diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.80, 0.79, 0.74), lines * 0.92);`)},e}function _r(e,t,n,a,r=""){return e.onBeforeCompile=i=>{i.uniforms.tHR={value:t},i.uniforms.uPomDepth={value:n},i.uniforms.uPomDark={value:a},i.uniforms.uSunW={value:Ht},i.fragmentShader=i.fragmentShader.replace("#include <clipping_planes_pars_fragment>",`#include <clipping_planes_pars_fragment>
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
        normal = normalize(tbn * mapN);`)},e}const t0=_r(new o.MeshStandardMaterial({map:Ne.wallA,normalMap:Ne.wallN,normalScale:new o.Vector2(1.3,1.3),roughnessMap:Ne.wallHR,roughness:1,vertexColors:!0,envMapIntensity:.35}),Ne.wallHR,.018,.55),o0=_r(new o.MeshStandardMaterial({map:Ne.capA,normalMap:Ne.capN,roughnessMap:Ne.capHR,roughness:1,vertexColors:!0,envMapIntensity:.4}),Ne.capHR,.006,.3,`
        // cut-stone slabs 80 cm long: a joint between each, every slab its own shade
        {
          float sl = vMapUv.x * 2.0, sid = floor(sl), sf = fract(sl);
          float jw = fwidth(sl);
          float joint = 1.0 - smoothstep(0.007, 0.011 + jw, min(sf, 1.0 - sf));
          float shade = 0.9 + 0.2 * fract(sin(sid * 91.7) * 4375.5);
          diffuseColor.rgb *= mix(1.0, 0.28, joint) * shade;
          pAO = min(pAO, 1.0 - 0.6 * joint);
        }`),zn=new o.MeshStandardMaterial({map:Ne.plastA,normalMap:Ne.plastN,roughnessMap:Ne.plastHR,roughness:1,vertexColors:!0,envMapIntensity:.35});zn.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute float aVeg;
varying float vKs;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vKs = aVeg;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying float vKs;`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
      reflectedLight.directDiffuse *= vKs;
      reflectedLight.directSpecular *= vKs;`)};zn.customProgramCacheKey=()=>"kerbShadow";const Ha={...o.UniformsLib.fog,tN:{value:Ne.water},tShore:{value:null},uTime:wa,uL:{value:ct},uShoreX0:{value:0},uShoreW:{value:1},uSun:{value:Ht},uSunCol:{value:vo.sun},uDeep:{value:new o.Color(407642)},uShallow:{value:new o.Color(2074018)},uFar:{value:new o.Color(5226708)},uZ:{value:vo.zenith},uH:{value:vo.horizon},uHaze:{value:vo.haze}},qt=new o.ShaderMaterial({uniforms:Ha,fog:!0,vertexShader:`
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
    }`}),xa=new o.Group;tt.add(xa);const dn=[-2,-1,0,1,2];function $a(e,t,{cast:n=!0,receive:a=!0}={}){dn.forEach(r=>{const i=new o.Mesh(e,t);i.position.z=-r*ct,i.castShadow=n,i.receiveShadow=a,i.matrixAutoUpdate=!1,i.updateMatrix(),xa.add(i)})}const Fr=kr();Sa(Fr);const a0=Array.from({length:48},()=>{const e=kr(!0);return Sa(e),e}),n0=a0.slice();$a(Qs(),e0(),{cast:!1});await mt();$a(Sn("kerb",2.5),zn);$a(Sn("wall",3),t0);$a(Sn("cap",1.6),o0);await mt();(function(){const t=[],n=new o.Vector3;for(let f=0;f<ct;f+=.5){let M=1.9,S=70;const E=gr(f);for(let I=0;I<22;I++){const d=(M+S)/2;Ut(f,d)>E?M=d:S=d}Pt(f,Nt+M+vr(f,M),E,n),t.push([n.x,n.z])}let a=1/0;t.forEach(([f])=>a=Math.min(a,f));const r=a-10,i=560,p=280,C=360,v=new Uint16Array(p*C*4),y=o.DataUtils.toHalfFloat,g=y(1),w=[];for(const[f,M]of t)for(const S of[-ct,0,ct])w.push([f,M+S]);w.sort((f,M)=>f[1]-M[1]);const m=Float64Array.from(w,f=>f[1]),b=Float64Array.from(w,f=>f[0]),c=f=>{let M=0,S=m.length;for(;M<S;){const E=M+S>>1;m[E]<f?M=E+1:S=E}return M};for(let f=0;f<C;f++){const M=-((f+.5)/C)*ct,S=c(M);for(let E=0;E<p;E++){const I=r+(E+.5)/p*i;let d=1e9;for(let A=S;A<m.length;A++){const k=m[A]-M;if(k*k>=d)break;const F=I-b[A],W=F*F+k*k;W<d&&(d=W)}for(let A=S-1;A>=0;A--){const k=M-m[A];if(k*k>=d)break;const F=I-b[A],W=F*F+k*k;W<d&&(d=W)}const l=y(Math.min(400,Math.sqrt(d)));v.set([l,l,l,g],(f*p+E)*4)}}const u=new o.DataTexture(v,p,C,o.RGBAFormat,o.HalfFloatType);u.wrapS=o.ClampToEdgeWrapping,u.wrapT=o.RepeatWrapping,u.magFilter=u.minFilter=o.LinearFilter,u.needsUpdate=!0,Ha.tShore.value=u,Ha.uShoreX0.value=r,Ha.uShoreW.value=i})();await mt();const ta=new o.Mesh(new o.PlaneGeometry(16e3,16e3,1,1).rotateX(-Math.PI/2),qt);ta.position.y=Bt;ta.layers.enable(Mn);ta.renderOrder=-1;qt.polygonOffset=!0;qt.polygonOffsetFactor=2;qt.polygonOffsetUnits=8;qt.blending=o.CustomBlending;qt.blendSrc=o.OneMinusDstAlphaFactor;qt.blendDst=o.DstAlphaFactor;qt.blendSrcAlpha=o.OneFactor;qt.blendDstAlpha=o.OneFactor;tt.add(ta);function Vr(e){let t=e;return()=>(t=t*16807%2147483647)/2147483647}const Xt={house:[]};(function(){const t=Vr(1234),n=new o.Vector3;new o.Matrix4;const a=new o.Quaternion,r=new o.Vector3,i=Ur(1.4),p=[15849896,15645068,15048586,16051420,15910758,15250338,14257250,15782580,13227714,15983288];for(let C=0;C<3e3&&Xt.house.length<14;C++){const v=200+t()*80,y=3+t()*20,g=5.5+t()*4.5,w=4.2+t()*2.2,m=Math.max(Ut(v-g/2,y-w/2),Ut(v,y-w/2),Ut(v+g/2,y-w/2)),b=Math.min(Ut(v-g/2,y+w/2),Ut(v,y+w/2),Ut(v+g/2,y+w/2));if(b<Bt+1)continue;const c=m-2,f=(c+3*2.8+1.8<=-1.2&&t()<.5?3:2)*2.8;if(c+f+1.4>-.8||Ut(v,y-w/2-1)>c+f+.6)continue;const M=c-b+1.3;if(M>14)continue;Pt(v,Nt+y,c,n),ya(v,Ia,wn,yo);const S=Math.atan2(yo.x,yo.z)+(t()-.5)*.16;i(n.x,n.z,g+.8,w+.8,S)&&(a.setFromAxisAngle(new o.Vector3(0,1,0),S),r.set(g,f,w),Xt.house.push(new o.Matrix4().compose(n.clone(),a.clone(),r.clone())),(Xt.nearSpec||(Xt.nearSpec=[])).push({x:n.x,y:n.y,z:n.z,yaw:S,w:g,dep:w,ht:f,plinth:M,seed:C+1,tint:new o.Color(p[Math.floor(t()*p.length)]).toArray()}))}})();const{geo:Pr,mat:Tr}=Ts({aniso:za,plastN:Ne.plastN});await mt();{const t=[new o.MeshBasicMaterial({visible:!1}),Tr[1]];dn.forEach(i=>{const p=new o.InstancedMesh(Pr,t,Xt.house.length);Xt.house.forEach((C,v)=>{p.setMatrixAt(v,C),p.setColorAt(v,new o.Color().fromArray(Xt.nearSpec[v].tint))}),p.position.z=-i*ct,p.castShadow=!0,p.receiveShadow=!1,p.matrixAutoUpdate=!1,p.updateMatrix(),p.computeBoundingSphere(),xa.add(p)});const n=Hs(Xt.nearSpec||[]),a=new o.MeshStandardMaterial({map:Ne.plastA,normalMap:Ne.plastN,roughnessMap:Ne.plastHR,roughness:1,vertexColors:!0,envMapIntensity:.3}),r=new o.MeshStandardMaterial({map:Ne.wallA,normalMap:Ne.wallN,roughnessMap:Ne.wallHR,roughness:1,vertexColors:!0,envMapIntensity:.25,normalScale:new o.Vector2(1.2,1.2)});dn.forEach(i=>{[[n.plaster,a],[n.stone,r]].forEach(([p,C])=>{const v=new o.Mesh(p,C);v.position.z=-i*ct,v.castShadow=!0,v.receiveShadow=!1,v.matrixAutoUpdate=!1,v.updateMatrix(),xa.add(v)})})}const Aa=new o.Group;tt.add(Aa);const xo=(e,t,n)=>{let a=Math.imul(e|0,374761393)+Math.imul(t|0,668265263)+Math.imul(n|0,144665)|0;return a=Math.imul(a^a>>>13,1274126177),((a^a>>>16)>>>0)/4294967296};function mo(e,t,n,a=0){const r=Math.floor(e),i=Math.floor(t),p=e-r,C=t-i,v=p*p*(3-2*p),y=C*C*(3-2*C),g=u=>a?(u%a+a)%a:u,w=xo(g(r),g(i),n),m=xo(g(r+1),g(i),n),b=xo(g(r),g(i+1),n),c=xo(g(r+1),g(i+1),n);return w+(m-w)*v+(b-w)*y+(w-m-b+c)*v*y}function r0(e,t,n){let a=0,r=.55,i=1;for(let p=0;p<5;p++){let C=1-Math.abs(2*mo(e*i,t*i,n+p*17)-1);C*=C,a+=C*r,r*=.5,i*=2.03}return a}const jn=(()=>{const t=C=>{const v=new Uint8Array(262144);for(let g=0;g<256;g++)for(let w=0;w<256;w++){const m=(g*256+w)*4,[b,c,u,f]=C(w,g);v[m]=b*255,v[m+1]=c*255,v[m+2]=u*255,v[m+3]=f*255}const y=new o.DataTexture(v,256,256,o.RGBAFormat);return y.wrapS=y.wrapT=o.RepeatWrapping,y.magFilter=o.LinearFilter,y.minFilter=o.LinearMipmapLinearFilter,y.generateMipmaps=!0,y.anisotropy=za,y.needsUpdate=!0,y},r=[];for(let C=0;C<16;C++)for(let v=0;v<16;v++)r.push([(v+.15+xo(v,C,3)*.7)*16,(C+.15+xo(v,C,4)*.7)*16,4.5+xo(v,C,5)*5.5,xo(v,C,6)]);const i=t((C,v)=>{const y=.8+.2*(mo(C/24,v/24,9,10.666666666666666)-.5);let g=null,w=9;const m=Math.floor(C/16),b=Math.floor(v/16);for(let M=-1;M<=1;M++)for(let S=-1;S<=1;S++){const E=(m+S+16)%16,I=(b+M+16)%16,d=r[I*16+E];let l=C-(d[0]+S*0+(m+S<0?-256:m+S>=16?256:0)),A=v-(d[1]+(b+M<0?-256:b+M>=16?256:0));const k=Math.hypot(l,A)/d[2];k<w&&(w=k,g=[d,l,A])}let c=y,u=.35,f=[1,.97,.88];if(g&&w<1){const[M,S,E]=g,I=M[2],d=.72+.4*(-(S+E)/(I*2.6));c=(.5+.2*M[3])*d*(1-.35*w*w),u=.5+.5*Math.sqrt(1-w*w),f=M[3]<.35?[.82,1,.78]:[.92,1,.8]}return[Math.min(1,c*f[0]),Math.min(1,c*f[1]),Math.min(1,c*f[2]),u]}),p=t((C,v)=>{const y=C/256,g=v/256,w=mo(y*5,g*5,21,5)*1.4,m=.5+.5*Math.sin((g*5+w)*Math.PI*2),b=mo(y*18,g*2.5,23,18),c=Math.abs(mo(y*10+w,g*4,25,10)-.5)<.02?.82:1,u=.56+.1*m+.3*(b-.5)+.18*(mo(y*40,g*14,27,40)-.5),f=Math.min(1,u*c);return[Math.min(1,f*1),Math.min(1,f*.96),Math.min(1,f*.88),.35+.45*m*c+.2*b]});return{forest:i,rock:p}})();function s0(){const e=new o.MeshStandardMaterial({vertexColors:!0,roughness:1,envMapIntensity:.2});return e.onBeforeCompile=t=>{t.uniforms.tFor={value:jn.forest},t.uniforms.tRock={value:jn.rock},t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vLp;
varying float vUp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vLp = position;
vUp = normal.y;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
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
        }`)},e.customProgramCacheKey=()=>"farRidge",e}function oa({w:e,d:t,h:n,seg:a=110,seed:r=1,tint:i=9409656,sink:p=!0}){const C=new o.PlaneGeometry(e,t,a,a).rotateX(-Math.PI/2),v=C.attributes.position,y=Math.max(120,Math.min(e,t)/5),g=(S,E)=>{const I=S/(e/2),d=E/(t/2),l=Math.max(0,1-Math.pow(Math.abs(I),2.2))*Math.max(0,1-Math.pow(Math.abs(d),1.6)),A=.3+.95*r0(S/y+r*3.1,E/y+r*1.7,r)+.14*mo(S/(y*.12),E/(y*.12),r+9);return n*Math.pow(l,.85)*A-(p?25:0)},w=new Float32Array(v.count*3);for(let S=0;S<v.count;S++)v.setY(S,g(v.getX(S),v.getZ(S)));C.computeVertexNormals();const m=C.attributes.normal,b=new o.Color(i),c=new o.Color(8036426),u=new o.Color(10525802),f=new o.Color;for(let S=0;S<v.count;S++){const E=v.getY(S)+(p?25:0),I=o.MathUtils.clamp(E/n,0,1),d=mo(v.getX(S)/(y*.5),v.getZ(S)/(y*.5),r+31);f.copy(c).lerp(u,d*.55).lerp(b,I*.7),f.multiplyScalar(.82+.3*m.getY(S)),w.set([f.r,f.g,f.b],S*3)}C.setAttribute("color",new o.BufferAttribute(w,3));const M=new o.Mesh(C,s0());return M.userData.hAt=g,M}const Ca=oa({w:1500,d:900,h:330,seed:3});Ca.position.set(520,Bt,-1700);await mt();Ca.rotation.y=.5;const Ra=oa({w:1800,d:1100,h:420,seed:7});Ra.position.set(1250,Bt,-3600);await mt();Ra.rotation.y=.3;const Ka=oa({w:1400,d:900,h:300,seed:13});Ka.position.set(520,Bt,1900);await mt();Ka.rotation.y=-.4;const Dr=oa({w:1600,d:9e3,h:900,seg:170,seed:21,tint:9080184});Dr.position.set(-1100,Bt,-1e3);await mt();const Ya=oa({w:1800,d:700,h:380,seed:33,tint:10133664});Ya.position.set(5200,Bt,-5200);await mt();Ya.rotation.y=.9;Aa.add(Ca,Ra,Ka,Dr,Ya);[[1700,-2e3,70],[1830,-2080,45],[1600,-2140,30]].forEach(([e,t,n],a)=>{const r=oa({w:n*4,d:n*3,h:n,seg:28,seed:50+a,tint:10262146});r.position.set(e,Bt,t),Aa.add(r)});const c0=new o.SphereGeometry(1,20,10,0,Math.PI*2,0,Math.PI/2),i0=new o.MeshStandardMaterial({roughness:.28,metalness:0,envMapIntensity:.9}),$n=[14857778,4165482,3104670,14263863,5937786],Kn=[16051420,16183266,15849896,15645068,15048586,15910758,15250338,14257250,15782580,15983288,15722194,15181692];function Ur(e){const t=[];return(n,a,r,i,p)=>{const C=Math.cos(p),v=Math.sin(p),y={x:n,z:a,ux:[C,-v],uz:[v,C],hw:r/2+.42+e/2,hd:i/2+.42+e/2};for(const g of t){const w=g.x-y.x,m=g.z-y.z;if(w*w+m*m>(y.hw+y.hd+g.hw+g.hd)**2)continue;let b=!1;for(const c of[y.ux,y.uz,g.ux,g.uz]){const u=y.hw*Math.abs(y.ux[0]*c[0]+y.ux[1]*c[1])+y.hd*Math.abs(y.uz[0]*c[0]+y.uz[1]*c[1]),f=g.hw*Math.abs(g.ux[0]*c[0]+g.ux[1]*c[1])+g.hd*Math.abs(g.uz[0]*c[0]+g.uz[1]*c[1]);if(Math.abs(w*c[0]+m*c[1])>u+f){b=!0;break}}if(!b)return!1}return t.push(y),!0}}function aa(e,{n:t,cx:n,cz:a,rx:r,rz:i,maxH:p=175,seed:C,size:v=1}){const y=Ur(.3),g=Vr(C),w=e.userData.hAt,m=[],b=[],c=[],u=[],f=new o.Quaternion,M=new o.Vector3(0,1,0),S=($,O)=>[(w($+4,O)-w($-4,O))/8,(w($,O+4)-w($,O-4))/8],[E,I]=S(n,a),d=Math.hypot(E,I)||1,l=-E/d,A=-I/d,k=-A,F=l,W=Math.atan2(l,A),Q=13*v,G=11.5*v,j=Math.ceil(r*1.6/Q),h=Math.ceil(i*1.6/G),K=new Set,J=[];for(let $=-j;$<=j;$++)for(let O=-h;O<=h;O++)J.push([$,O,g()]);J.sort(($,O)=>Math.hypot($[0]*Q/r,$[1]*G/i)+$[2]*.55-(Math.hypot(O[0]*Q/r,O[1]*G/i)+O[2]*.55));const he=($,O,ee,de)=>{let ve=1/0,Te=-1/0;for(const[ke,He]of[[-ee,-de],[ee,-de],[-ee,de],[ee,de],[0,0]]){const Ie=w($+k*ke+l*He,O+F*ke+A*He);ve=Math.min(ve,Ie),Te=Math.max(Te,Ie)}return[ve,Te]};let ae=0;for(const[$,O]of J){if(ae>=t)break;if(K.has($+","+O))continue;const ee=g()<.025&&!K.has($+1+","+O)&&!K.has($+","+(O+1))&&!K.has($+1+","+(O+1)),de=ee?$+.5:$,ve=ee?O+.5:O,Te=n+k*(de*Q+O%2*Q*.3)+l*ve*G+(g()-.5)*1.2,ke=a+F*(de*Q+O%2*Q*.3)+A*ve*G+(g()-.5)*1.2,He=w(Te,ke);if(He<5||He>p)continue;const[Ie,rt]=S(Te,ke);if(Math.hypot(Ie,rt)>1.3)continue;const Ze=W+(g()-.5)*.08;if(f.setFromAxisAngle(M,Ze),ee){const it=15+g()*5;if(!y(Te,ke,12,18,Ze))continue;const[Tt,jt]=he(Te,ke,12/2,18/2),$t=jt+it;m.push(new o.Matrix4().compose(new o.Vector3(Te,Tt-1.5,ke),f.clone(),new o.Vector3(12,$t-Tt+1.5,18))),b.push(new o.Color(16183266)),c.push(new o.Matrix4().compose(new o.Vector3(Te,$t,ke),f.clone(),new o.Vector3(5,6.5,5)));const Co=new o.Color($n[Math.floor(g()*$n.length)]);u.push(Co);const lo=Te+k*9.5-l*5,Kt=ke+F*9.5-A*5,[Et]=he(lo,Kt,1.8,1.8);m.push(new o.Matrix4().compose(new o.Vector3(lo,Et-1.5,Kt),f.clone(),new o.Vector3(3.6,$t+14-Et,3.6))),b.push(new o.Color(15786692)),c.push(new o.Matrix4().compose(new o.Vector3(lo,$t+12.5,Kt),f.clone(),new o.Vector3(1.9,3.2,1.9))),u.push(Co),[[0,0],[1,0],[0,1],[1,1]].forEach(([lt,Qt])=>K.add($+lt+","+(O+Qt))),ae+=4;continue}if(K.add($+","+O),g()<.16+.5*o.MathUtils.clamp((He-50)/(p-50),0,1))continue;const vt=2+(g()<.45?1:0)+(g()<.12?1:0),gt=Q*(.62+g()*.3),ot=G*(.6+g()*.3);if(!y(Te,ke,gt,ot,Ze))continue;const[Ao,na]=he(Te,ke,gt/2,ot/2),Zt=na+vt*3.2+.6;m.push(new o.Matrix4().compose(new o.Vector3(Te,Ao-1.5,ke),f.clone(),new o.Vector3(gt,Zt-Ao+1.5,ot))),b.push(new o.Color(Kn[Math.floor(g()*Kn.length)]).multiplyScalar(.92+g()*.12)),ae++}const le=new o.InstancedMesh(Pr,Tr,m.length);if(m.forEach(($,O)=>{le.setMatrixAt(O,$),le.setColorAt(O,b[O])}),le.receiveShadow=!0,e.add(le),c.length){const $=new o.InstancedMesh(c0,i0,c.length);c.forEach((O,ee)=>{$.setMatrixAt(ee,O),$.setColorAt(ee,u[ee])}),e.add($)}}aa(Ca,{n:430,cx:-350,cz:270,rx:170,rz:140,seed:77});await mt();aa(Ca,{n:150,cx:-560,cz:-60,rx:80,rz:160,seed:78,size:.9});await mt();aa(Ra,{n:360,cx:-660,cz:220,rx:190,rz:210,seed:79});await mt();aa(Ra,{n:120,cx:-500,cz:-300,rx:120,rz:120,seed:80,size:.9});await mt();aa(Ka,{n:260,cx:-470,cz:-160,rx:150,rz:150,seed:81});await mt();aa(Ya,{n:140,cx:-500,cz:80,rx:200,rz:120,seed:82,size:1.2});await mt();Aa.traverse(e=>e.layers.set(Mn));const l0=new o.PMREMGenerator(Ee);(function(){const t=new o.Scene,n=new o.Mesh(new o.SphereGeometry(5e3,32,16),br);t.add(n);const a=new o.Mesh(new o.PlaneGeometry(2e4,2e4).rotateX(-Math.PI/2),new o.MeshBasicMaterial({color:new o.Color(.02,.09,.15)}));a.position.y=-40;const r=new o.Mesh(new o.BoxGeometry(20,300,4e3),new o.MeshBasicMaterial({color:new o.Color(.28,.27,.22)}));r.position.set(-40,100,0);const i=new o.Mesh(new o.PlaneGeometry(14,4e3).rotateX(-Math.PI/2),new o.MeshBasicMaterial({color:new o.Color(.05,.05,.05)}));i.position.y=-1,t.add(a,r,i);const p=l0.fromScene(t,.01,.1,2e4);tt.environment=p.texture})();let No=null;const f0={svj:"Lamborghini Aventador SVJ",f40:"Ferrari F40"},Ua={},u0={f40:[0,-.05,.58],svj:[0,-.02,.25]},h0=new o.MeshBasicMaterial({colorWrite:!1,depthWrite:!1}),Ho=new o.Group;tt.add(Ho);let De=null;function d0(e){const a=document.createElement("canvas");a.width=128,a.height=256;const r=a.getContext("2d"),i=(C,v,y,g,w)=>{r.save(),r.translate(C,v),r.scale(y,g);const m=r.createRadialGradient(0,0,0,0,0,1);m.addColorStop(0,`rgba(0,0,0,${w})`),m.addColorStop(.5,`rgba(0,0,0,${w*.5})`),m.addColorStop(1,"rgba(0,0,0,0)"),r.fillStyle=m,r.beginPath(),r.arc(0,0,1,0,Math.PI*2),r.fill(),r.restore()};i(128/2,256/2,128*.5,256*.5,.5),i(128/2,256/2,128*.34,256*.4,.62),e.forEach(([C,v])=>i(C*128,v*256,128*.16,256*.085,.7));const p=new o.CanvasTexture(a);return p.colorSpace=o.SRGBColorSpace,p}const Zo=new o.Mesh(new o.PlaneGeometry(1,1).rotateX(-Math.PI/2),new o.MeshBasicMaterial({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));Zo.renderOrder=1;Ho.add(Zo);const da={uCarInv:{value:new o.Matrix4},uWh:{value:[new o.Vector3,new o.Vector3,new o.Vector3,new o.Vector3]},uWR:{value:.34},uCarY:{value:new o.Vector2(0,1.2)}};function p0(e){if(!e||e.userData.carAO||!e.isMeshStandardMaterial)return;e.userData.carAO=!0;const t=e.onBeforeCompile;e.onBeforeCompile=(a,r)=>{t&&t(a,r),Object.assign(a.uniforms,da),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
uniform mat4 uCarInv;
varying vec3 vCarP;
varying vec3 vCarN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vCarP = (uCarInv * modelMatrix * vec4(transformed, 1.0)).xyz;
        vCarN = mat3(uCarInv) * mat3(modelMatrix) * objectNormal;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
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
        }`)};const n=e.customProgramCacheKey;e.customProgramCacheKey=()=>"carAO"+(n?n.call(e):"")}async function m0(e){if(Ua[e])return Ua[e];const[t,n]=await Promise.all([On.loadAsync(pa(`models/${e}.glb`)),On.loadAsync(pa(`models/${e}.lod2.glb`))]),a=t.scene,r=No.paint_materials[e],i=[],p=cs(a);a.traverse(d=>{if(!d.isMesh)return;d.castShadow=!0,d.receiveShadow=!0;const A=(Array.isArray(d.material)?d.material:[d.material]).map(k=>{if(k.envMapIntensity=1.1,k.transmission>0&&(k.transmission=0,k.transparent=!0,k.opacity=.25),k.transparent&&(k.depthWrite=!1),k.name===r){let F=i.find(W=>W.userData.src===k);return F||(F=new o.MeshPhysicalMaterial,o.MeshStandardMaterial.prototype.copy.call(F,k),F.clearcoat=1,F.clearcoatRoughness=.06,F.envMapIntensity=1.25,F.vertexColors=!1,F.map=null,F.userData.src=k,i.push(F)),F}return k});d.material=Array.isArray(d.material)?A:A[0]});const C=new o.Box3().setFromObject(a);let v=0;a.traverse(d=>{if(!d.isMesh||/^wheel_/.test(d.name))return;const l=d.geometry.attributes.position,A=new o.Vector3;d.updateWorldMatrix(!0,!1);for(let k=0;k<l.count;k+=5)A.fromBufferAttribute(l,k).applyMatrix4(d.matrixWorld),Math.abs(A.z)<1.1&&Math.abs(A.x)<.4&&(v=Math.max(v,A.y))});let y=0,g=0;a.traverse(d=>{if(!d.isMesh||/^wheel_/.test(d.name))return;const l=d.geometry.attributes.position,A=new o.Vector3;d.updateWorldMatrix(!0,!1);for(let k=0;k<l.count;k+=7)A.fromBufferAttribute(l,k).applyMatrix4(d.matrixWorld),Math.abs(A.z)<1.1&&Math.abs(A.x)<.4&&A.y>v-.03&&(y+=A.z,g++)}),y=g?y/g:0;const w=u0[e]||[0,0,0],m=new o.Vector3(.37+w[0],v-.17+w[1],y-.12+w[2]),b=[];a.traverse(d=>{d.isMesh&&(Array.isArray(d.material)?d.material:[d.material]).forEach(l=>{l.transparent&&/glass|window/i.test(l.name)&&!b.find(A=>A.m===l)&&b.push({m:l,o:l.opacity})})});const c=p.FL?p.FL.userData.radius:.34,u=p.FL&&p.RL?Math.abs(p.FL.position.z-p.RL.position.z):2.6,f=new Map;a.traverse(d=>{d.isMesh&&!Array.isArray(d.material)&&f.set(d.material.name,d.material)}),location.search.includes("noub")||(Fn(a,{textured:!0,paintName:r,skip:d=>is(d)||ls(d)}),fs(p,{textured:!0,paintName:r})),us(p);const M=n.scene;[...M.children].filter(d=>/^wheel_/i.test(d.name)).forEach(d=>M.remove(d)),Fn(M,{textured:!1,lookup:f,paintName:r});const S=[];M.traverse(d=>{if(!d.isMesh)return;if(d.name==="uber:glass"){S.push(d);return}d.material=h0,d.castShadow=!0,d.receiveShadow=!1;const l=d.geometry.attributes.position,A=d.geometry.attributes.normal;for(let k=0;k<l.count;k++)l.setXYZ(k,l.getX(k)-A.getX(k)*.06,l.getY(k)-A.getY(k)*.06,l.getZ(k)-A.getZ(k)*.06);l.needsUpdate=!0,d.geometry.computeBoundingSphere()}),S.forEach(d=>d.parent.remove(d)),a.add(M);const E=[];M.traverse(d=>{d.isMesh&&E.push(d)}),a.traverse(d=>{d.isMesh&&(d.userData.shadowOnly||(M.getObjectById(d.id)||(d.castShadow=!1,d.receiveShadow=!0),M.getObjectById(d.id)||[].concat(d.material).forEach(l=>{p0(l),Sa(l)})))});const I=["FL","FR","RL","RR"].map(d=>p[d]?new o.Box3().setFromObject(p[d]).getCenter(new o.Vector3):new o.Vector3(0,c,99));return Ua[e]={key:e,group:a,wheels:p,paintMats:i,eye:m,radius:c,wheelbase:u,box:C,glass:b,aoWheels:I,hitMeshes:E},Ua[e]}async function v0(e){const t=await m0(e);De&&Ho.remove(De.group),De=t,Ho.add(t.group),t.aoWheels.forEach((n,a)=>da.uWh.value[a].copy(n)),da.uWR.value=t.radius,da.uCarY.value.set(t.box.min.y,t.box.max.y);{const n=t.box.getSize(new o.Vector3),a=t.box.getCenter(new o.Vector3),r=n.x*1.55,i=n.z*1.3;if(!t.contact){const p=["FL","FR","RL","RR"].filter(C=>t.wheels[C]).map(C=>{const v=t.wheels[C];return[(v.position.x-a.x)/r+.5,.5+(v.position.z-a.z)/i*1]});t.contact=d0(p)}Zo.material.map=t.contact,Zo.material.needsUpdate=!0,Zo.scale.set(r,1,i),Zo.position.set(a.x,t.box.min.y+.012,a.z)}}let Ct=1,An=55,Do=An/3.6,Lo=40;const co=new o.Vector3,pt=new o.Vector3,sn=new o.Vector3,Oa=new o.Vector3,Xa=new o.Vector3(0,0,-1),Yn=new o.Matrix4,cn=new o.Vector3,ln=new o.Vector3,Ko=new o.Vector3,Xn=new o.Vector3;function Lr(){return(Lo%ct+ct)%ct}const Nr=new o.Vector3(0,1,0),g0=new o.Vector3;function Cn(e){const t=An/3.6;Do+=(t-Do)*(1-Math.exp(-e*.8)),Lo+=Ct*Do*e;const n=Lr(),a=De?De.wheelbase:2.6;Pt(n+Ct*a/2,$o,.035*(1-($o/Nt)**2),cn),Pt(n-Ct*a/2,$o,.035*(1-($o/Nt)**2),ln),co.addVectors(cn,ln).multiplyScalar(.5),pt.subVectors(cn,ln).normalize(),sn.crossVectors(pt,Nr).normalize(),Oa.crossVectors(sn,pt).normalize();const r=(Wa(n+4)-Wa(n-4))/8,i=Ct*o.MathUtils.clamp(-r*Do*Do*.0016,-.035,.035);if(Yn.makeBasis(g0.copy(sn).negate(),Oa,pt),Ho.position.copy(co),Ho.quaternion.setFromRotationMatrix(Yn),De&&De.wheels){De.spin=(De.spin||0)+Do*e/(De.radius||.34),Pt(n+Ct*(3+a/2),$o,0,Ko),Pt(n+Ct*(3-a/2),$o,0,Xn),Ko.sub(Xn).normalize();const p=Math.atan2(pt.z*Ko.x-pt.x*Ko.z,pt.x*Ko.x+pt.z*Ko.z),C=Math.atan(a*p/3);De.steer=(De.steer||0)+(C-(De.steer||0))*(1-Math.exp(-e*6)),as(De.wheels,De.spin,o.MathUtils.clamp(De.steer,-.5,.5))}De&&(De.group.rotation.z=i,De.group.updateWorldMatrix(!0,!1),da.uCarInv.value.copy(De.group.matrixWorld).invert()),Xa.lerp(pt,1-Math.exp(-e*2.2)).normalize(),Aa.position.set(co.x,0,co.z)}function w0(){ta.position.x=Re.position.x,ta.position.z=Re.position.z,ja.position.copy(Re.position)}const x0=new o.Vector3,y0=new o.Vector3;function zt(e,t,n=!1){const a=n?Xa:pt,r=x0.crossVectors(a,Nr).normalize(),i=y0.crossVectors(r,a).normalize();return t.copy(co).addScaledVector(r,e[0]*Ct).addScaledVector(i,e[1]).addScaledVector(a,e[2])}const po=new o.Vector3,Po=new o.Vector3;let Ke=null;const pn=new o.Vector3,Hr=new o.Vector3;let Br=45;function M0(){const e=De?De.eye:new o.Vector3(.37,1,-.3);return[-e.x*Ct,e.y,e.z]}const mn=new o.PointLight(16774374,0,2.6,2);Ho.add(mn);function Za(e){De&&(De.glass.forEach(({m:t,o:n})=>t.opacity=e?Math.min(n,.1):n),mn.intensity=e?.9:0,mn.position.set(0,De.eye.y-.3,De.eye.z+.45))}const fn=new o.Vector3,Zn=new o.Vector3,La=new o.Vector3,b0=new o.Vector3(0,1,0);function Qn(e){return fn.crossVectors(pt,b0).normalize(),Zn.crossVectors(fn,pt).normalize(),La.subVectors(e,co),[La.dot(fn)*Ct,La.dot(Zn),La.dot(pt)]}const S0=21,z0=(e,t=6)=>Math.log1p(Math.exp(t*e))/t;function A0(e,t,n){const a=Math.PI/2+e/S0*Math.PI*2,r=Math.sin(a),i=5.05+.75*Math.tanh(r*2.5);return zt([r*i,1.5+1.7*z0(r+.2),Math.cos(a)*6.2],t),zt([0,.6,0],n),44}const C0=["drone","chase","cockpit","wheel","aerial","roadside"],Er={cockpit:.01,wheel:.02,chase:.15,drone:.25,aerial:.5,roadside:.25};let Bo={name:"drone",t:0},Lt=null;const Ba=[["drone",12],["wheel",7],["chase",8],["aerial",10],["roadside",0],["cockpit",8]];function R0(e,t,n){const a=Bo;switch(a.t+=e,a.name){case"chase":return zt([Math.sin(a.t*.31)*.45,1.6,-7.4],t,!0),zt([0,.75,4],n,!0),50;case"cockpit":{const r=M0(),i=Math.sin(a.t*1.9)*.004+Math.sin(a.t*.7)*.003;return zt([r[0],r[1]+i,r[2]],t),zt([r[0]*.55,r[1]-.17,r[2]+14],n),66}case"wheel":return zt([1.55,.34,2.9],t),zt([.85,.32,-.7],n),46;case"aerial":{const r=Math.sin(a.t/30*Math.PI*2);return zt([17+5*r,24+2*Math.sin(a.t*.17),-26+7*r],t),zt([-1,0,13],n),40}case"roadside":return(a.anchor===void 0||Ct*(Lo-a.anchor)>30)&&(a.anchor=Lo+Ct*(70+Math.random()*30),a.passes=(a.passes||0)+1,Ke=null,go=!1),Pt(a.anchor-(Lo-Lr()),-4.05,1.05,t),n.copy(co).addScaledVector(Oa,.55),o.MathUtils.clamp(9+t.distanceTo(co)*.5,14,48);default:return A0(a.t,t,n)}}function vn(e,t){const n=Bo.name;Bo={name:e,t:0},Re.near=Er[e]||.05,Re.updateProjectionMatrix(),Za(e==="cockpit"),t==="blend"&&n!=="roadside"&&e!=="roadside"?Ke={fromL:Qn(pn),lookL:Qn(Hr),fov:Br,t:0,dur:1.6,local:!0}:(Ke=null,go=!1)}function $0(e){if(!At){if(e==="auto"){Lt={i:0,t:0},vn(Ba[0][0],"cut");return}C0.includes(e)&&(Lt=null,vn(e,"blend"))}}function k0(e){Lt.t+=e;const[t,n]=Ba[Lt.i];(t==="roadside"?(Bo.passes||0)>=2:Lt.t>n)&&(Lt.i=(Lt.i+1)%Ba.length,Lt.t=0,vn(Ba[Lt.i][0],"cut"))}let ha=null,At=null;const qa=e=>[-Ct*e[0],e[1],e[2]];function _0(e){const t=(n,a,r)=>{n[a]!==r&&(n[a]=r,(a==="map"||a==="vertexColors")&&(n.needsUpdate=!0))};if(e&&No.paints[e]){const n=No.paints[e];De.paintMats.forEach(a=>{t(a,"map",null),t(a,"vertexColors",!1),a.color.setRGB(...n.color,o.LinearSRGBColorSpace),a.metalness=n.metal,a.roughness=n.rough}),De.paint=e}else De.paintMats.forEach(n=>{const a=n.userData.src;t(n,"map",a.map),t(n,"vertexColors",a.vertexColors),n.color.copy(a.color),n.metalness=a.metalness,n.roughness=a.roughness}),De.paint=null}const Jn=()=>new Promise(e=>requestAnimationFrame(()=>e()));function F0(e){const t=new Set,n=a=>{a&&a.isTexture&&!a.isRenderTargetTexture&&t.add(a)};return e.traverse(a=>{[].concat(a.material||[]).forEach(r=>{Object.values(r).forEach(n),r.uniforms&&Object.values(r.uniforms).forEach(i=>i&&n(i.value))})}),tt.environment&&n(tt.environment),[...t]}async function Wr(e=2,t=!1){const n=F0(tt);for(let i=0;i<n.length;i++)await Na(),Ee.initTexture(n[i]);const a=Ee.getRenderTarget();Ee.setRenderTarget(so);const r=Ee.compileAsync(tt,Re);Ee.setRenderTarget(a),await r,t&&(await Na(),V0(),await Jn());for(let i=0;i<e;i++)await Na(),P0(),await Jn()}function V0(){const e=[];tt.traverse(n=>{n.frustumCulled&&(n.isMesh||n.isPoints)&&(n.frustumCulled=!1,e.push(n))}),no&&no.showAll(),Ee.setRenderTarget(so);const t=Ee.autoClear;Ee.autoClear=!0,Re.layers.enableAll(),Ee.render(tt,Re),Re.layers.set(0),Ee.autoClear=t,Ee.setRenderTarget(null),e.forEach(n=>n.frustumCulled=!0),no&&(no.endShowAll(),no.update(Re.position))}function P0(){const e=At;At=null,Ir(1/60,!0),At=e,go=!1}let er=null,un=Promise.resolve();function Rn(e,t=null,n=1){const a=`${e}|${t}|${n}`;return un=un.then(async()=>{er!==a&&(No||(No=await fetch(fr).then(r=>r.json())),await Or,await v0(e),_0(t),Ct=n,Cn(0),Xa.copy(pt),await Wr(1),er=a)}).catch(r=>console.error(r)),un}async function T0(e,t,n){return await Rn(e,t,n),Ct=n,Lo=40+Math.random()*ct,Do=An/3.6,Cn(0),Xa.copy(pt),Bo={name:"drone",t:0},Lt=null,Ke=null,Za(!0),go=!1,{eye:De.eye.clone(),box:De.box.clone(),enter:tr(De,1),exit:tr(De,-1)}}function tr(e,t){const n=t>0?"openL":"openR";if(e[n])return e[n];const a=e.group;a.updateWorldMatrix(!0,!0);const r=e.eye,i=.85,p=r.y-.5,C=.03,v=31,y=r.z-1.1,g=.04,w=56,m=new Uint8Array(v*w),b=new o.Matrix4().copy(a.matrixWorld).invert(),c=new o.Matrix4,u=new o.Vector3,f=new o.Vector3,M=new o.Vector3;for(const d of e.hitMeshes){d.updateWorldMatrix(!0,!1),c.multiplyMatrices(b,d.matrixWorld);const l=d.geometry.attributes.position,A=d.geometry.index,k=A?A.count:l.count;for(let F=0;F+2<k;F+=3){const W=A?A.getX(F):F,Q=A?A.getX(F+1):F+1,G=A?A.getX(F+2):F+2;if(u.fromBufferAttribute(l,W).applyMatrix4(c),f.fromBufferAttribute(l,Q).applyMatrix4(c),M.fromBufferAttribute(l,G).applyMatrix4(c),Math.max(u.x*t,f.x*t,M.x*t)<i)continue;const j=Math.min(u.y,f.y,M.y),h=Math.max(u.y,f.y,M.y),K=Math.min(u.z,f.z,M.z),J=Math.max(u.z,f.z,M.z),he=Math.max(0,Math.floor((j-p)/C)),ae=Math.min(v-1,Math.ceil((h-p)/C)),le=Math.max(0,Math.floor((K-y)/g)),$=Math.min(w-1,Math.ceil((J-y)/g));if(he>ae||le>$)continue;const O=(f.z-M.z)*(u.y-M.y)+(M.y-f.y)*(u.z-M.z);for(let ee=he;ee<=ae;ee++){const de=p+ee*C;for(let ve=le;ve<=$;ve++){const Te=y+ve*g;if(Math.abs(O)<1e-9){m[ee*w+ve]=1;continue}const ke=((f.z-M.z)*(de-M.y)+(M.y-f.y)*(Te-M.z))/O,He=((M.z-u.z)*(de-M.y)+(u.y-M.y)*(Te-M.z))/O,Ie=1-ke-He;ke>=-.02&&He>=-.02&&Ie>=-.02&&(m[ee*w+ve]=1)}}}}const S=[];for(let d=0;d<v;d++)for(let l=0;l<w;l++)m[d*w+l]&&S.push([p+d*C,y+l*g]);let E=null,I=-1e9;for(let d=0;d<v;d++)for(let l=0;l<w;l++){if(m[d*w+l])continue;const A=p+d*C,k=y+l*g;let F=.3;for(const[Q,G]of S){const j=Math.hypot(A-Q,k-G);j<F&&(F=j)}const W=Math.min(F,.2)*4-Math.abs(A-r.y)*.5-Math.abs(k-r.z)*.25;W>I&&(I=W,E={y:A,z:k,clear:F,blocked:S.length})}return e[n]=E||{y:r.y,z:r.z,clear:0}}function D0(e,t,n){At={pos:e,look:t,fov:n},Re.near=.01,Re.updateProjectionMatrix(),Za(!0)}function K0(){const e=At;At=null,Za(!1),Bo={name:"drone",t:0},Lt=null,Re.near=.08,Re.updateProjectionMatrix(),Ke={fromL:qa(e.pos),lookL:qa(e.look),fov:e.fov,t:0,dur:3.6,local:!0}}let or=0;function Ir(e,t=!0){wa.value+=e,Cn(e);let n;if(At?(zt(qa(At.pos),po),zt(qa(At.look),Po),n=At.fov):(Lt&&k0(e),n=R0(e,po,Po)),Ke&&!At){Ke.local&&(zt(Ke.fromL,Ke.from||(Ke.from=new o.Vector3)),zt(Ke.lookL,Ke.look||(Ke.look=new o.Vector3))),Ke.t+=e;const r=Math.min(1,Ke.t/Ke.dur),i=r*r*r*(r*(r*6-15)+10);po.lerpVectors(Ke.from,po,i),Po.lerpVectors(Ke.look,Po,i),n=Ke.fov+(n-Ke.fov)*i,r>=1&&(Ke=null)}ha&&(po.set(...ha.p),Po.set(...ha.l),n=ha.fov),At||(Re.near=Ke?.03:Er[Bo.name]||.05);const a=!At&&Re.aspect<.9?Math.min(80,n*(1+(.9-Re.aspect)*.9)):n;if(Re.position.copy(po),Re.lookAt(Po),(Math.abs(Re.fov-a)>.01||Re.near!==or)&&(Re.fov=a,Re.updateProjectionMatrix(),or=Re.near,So.updateFrustums()),po.distanceToSquared(pn)>900&&(go=!1),pn.copy(po),Hr.copy(Po),Br=n,!t){go=!1;return}no&&no.update(Re.position),w0(),Re.updateMatrixWorld(),So.update(),Da.multiplyMatrices(Re.projectionMatrix,Re.matrixWorldInverse),Xo.uniforms.uInvVP.value.copy(Da).invert(),Xo.uniforms.uPrevVP.value.copy(go?Wn:Da),Xo.uniforms.uAmt.value=e>0?o.MathUtils.clamp(1/120/e,0,1.5):0,Xo.uniforms.uCar.value.copy(co).addScaledVector(Oa,.6),Wn.copy(Da),go=!0,ea.uniforms.uTime.value=wa.value%100,zo.render(e)}const Y0=f0;let no=null;const Or=As({L:ct,SEA:Bt,ROAD:Nt,point:Pt,frame:ya,mountainH:va,seaH:Ut,mountainFn:Ks,seaFn:Ys,isMobile:Ea,world:xa,csmify:Sa,timeU:wa,terrainMat:Fr,grassFadeU:Rr,tFadeFree:n0,aniso:za,SUN:Ht,densMul:[1,.7,.45,.3][Jo],houses:Xt.nearSpec||[]}).then(e=>{no=e,e.setScale(yn[Jo].grass)});tt.traverse(e=>{e.material&&[].concat(e.material).forEach(Sa)});tt.traverse(e=>{e.isLight&&e.layers.enableAll()});async function X0(e,t,n){No||(No=await fetch(fr).then(a=>a.json())),await Or,await Rn(e,t,n),await Wr(2,!0)}export{C0 as cameras,xn as canvas,In as hooks,Y0 as names,Rn as preload,T0 as prepare,K0 as releaseToOrbit,$0 as setCamera,D0 as setManual,j0 as setSize,Ir as tick,X0 as warm};
