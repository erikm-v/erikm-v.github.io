import*as o from"three";import{GLTFLoader as ns}from"three/addons/loaders/GLTFLoader.js";import{DRACOLoader as rs}from"three/addons/loaders/DRACOLoader.js";import{CSM as ss}from"three/addons/csm/CSM.js";import{EffectComposer as cs}from"three/addons/postprocessing/EffectComposer.js";import{Pass as is,FullScreenQuad as ls}from"three/addons/postprocessing/Pass.js";import{ShaderPass as fs}from"three/addons/postprocessing/ShaderPass.js";import{UnrealBloomPass as us}from"three/addons/postprocessing/UnrealBloomPass.js";import{OutputPass as hs}from"three/addons/postprocessing/OutputPass.js";import{b as zn,y as An,p as ds,q as qa,T as ps,g as ms,F as vs,r as gs,u as Hn,i as ws,a as xs,c as ys,w as Ms,d as bs}from"./main-CcLfirGc.js";import"three/addons/postprocessing/RenderPass.js";import"three/addons/utils/BufferGeometryUtils.js";const io=(e,t,a)=>Math.min(a,Math.max(t,e)),dt=(e,t,a)=>{const n=io((a-e)/(t-e),0,1);return n*n*(3-2*n)},zt=3,Ae=320,Vt=zt*Ae,Bn=Ae/256,Ye={cypSpray:0,cypBody:1,macchia:2,oleander:3,cistus:4,broom:5,bougain:6,solid:7,agave:8};function aa(e){let t=e*48271%2147483647;return t<=0&&(t+=2147483646),()=>((t=t*16807%2147483647)-1)/2147483646}async function Ss(e){const t=()=>{const s=document.createElement("canvas");return s.width=s.height=Vt,s},a=t(),n=t(),r=a.getContext("2d"),i=n.getContext("2d");i.fillStyle="#000",i.fillRect(0,0,Vt,Vt);const u={0:"#1f3a1c",1:"#17301d",2:"#4f6f34",3:"#3b6a28",4:"#5f7f48",5:"#4f8028",6:"#3b6a28",7:"#ffffff",8:"#6a8a60"};function x(s,h,M,C,U,H){s.beginPath(),s.moveTo(0,0),s.bezierCurveTo(C,-M*.25,C*.85,-M*.75,0,-M),s.bezierCurveTo(-C*.85,-M*.75,-C,-M*.25,0,0),s.closePath(),s.fillStyle=h==="a"?"#fff":U,s.fill(),H&&h==="c"&&(s.strokeStyle=H,s.lineWidth=Math.max(.6,C*.14),s.beginPath(),s.moveTo(0,-M*.04),s.lineTo(0,-M*.92),s.stroke())}const g=(s,h,M)=>{const C=s.map((U,H)=>Math.round(U+(h[H]-U)*M));return`rgb(${C[0]},${C[1]},${C[2]})`};async function d(s,h,M,C,U){const H=aa(C),y=M%zt*Ae,l=Math.floor(M/zt)*Ae;if(s.save(),s.beginPath(),s.rect(y+3,l+3,Ae-6,Ae-6),s.clip(),s.translate(y+Ae/2,l+Ae/2),s.scale(Bn,Bn),U.twig&&h==="c"){s.strokeStyle="#5a4630",s.lineWidth=2;for(let A=0;A<U.twig;A++){const k=H()*6.28;s.beginPath(),s.moveTo(0,0),s.quadraticCurveTo(Math.cos(k)*50,Math.sin(k)*50,Math.cos(k+.3)*96,Math.sin(k+.3)*96),s.stroke()}}for(let A=0;A<U.n;A++){(A&15)===0&&await e();const k=A/U.n,_=Math.sqrt(H())*U.spread,O=H()*6.28;s.save(),s.translate(Math.cos(O)*_,Math.sin(O)*_),s.rotate(O+Math.PI/2+(H()<.28?Math.PI:0)+(H()-.5)*U.scatter);const q=U.len[0]+H()*(U.len[1]-U.len[0]),te=U.wid[0]+H()*(U.wid[1]-U.wid[0]),Q=io(k*.8+H()*.4,0,1)*(U.litScale??1);if(U.needle){s.strokeStyle=h==="a"?"#fff":g(U.dark,U.light,Q),s.lineWidth=te;for(let m=0;m<U.needle;m++){const L=(m/U.needle-.5)*1.5+(H()-.5)*.2;s.beginPath(),s.moveTo(0,0),s.lineTo(Math.sin(L)*q,-Math.cos(L)*q),s.stroke()}}else x(s,h,q,te,g(U.dark,U.light,Q),U.rib?g(U.light,[255,255,220],.35):null);s.restore()}if(U.flowers)for(let A=0;A<U.flowers.n;A++){const k=Math.sqrt(H())*(U.spread*.92),_=H()*6.28,O=Math.cos(_)*k,q=Math.sin(_)*k,te=U.flowers.size*(.7+H()*.6),Q=U.flowers.cols[Math.floor(H()*U.flowers.cols.length)];if(U.flowers.round)s.fillStyle=h==="a"?"#fff":Q,s.beginPath(),s.ellipse(O,q,te,te*U.flowers.round,H()*3,0,6.28),s.fill(),h==="c"&&(s.fillStyle="rgba(255,255,255,0.22)",s.beginPath(),s.ellipse(O-te*.2,q-te*.25,te*.45,te*.3,0,0,6.28),s.fill());else{for(let m=0;m<5;m++){const L=m/5*6.28+O;s.fillStyle=h==="a"?"#fff":Q,s.beginPath(),s.arc(O+Math.cos(L)*te*.62,q+Math.sin(L)*te*.62,te*.6,0,6.28),s.fill()}h==="c"&&U.flowers.eye&&(s.fillStyle=U.flowers.eye,s.beginPath(),s.arc(O,q,te*.3,0,6.28),s.fill())}}s.restore()}const f={[Ye.cypSpray]:{n:90,spread:92,len:[24,44],wid:[2.2,3.2],needle:7,dark:[8,28,16],light:[34,68,32],scatter:2.2},[Ye.macchia]:{n:300,spread:100,len:[22,34],wid:[3.8,5.8],dark:[30,56,32],light:[100,134,76],scatter:2,twig:6},[Ye.oleander]:{n:170,spread:96,len:[32,46],wid:[5.5,8],dark:[22,54,30],light:[78,124,58],scatter:1.5,rib:!0,twig:4,flowers:{n:14,size:13,cols:["#e8588c","#f07aa4","#f7a6c0","#fff0f4"],eye:"#f6d27a"}},[Ye.cistus]:{n:200,spread:96,len:[20,30],wid:[6,9],dark:[66,92,58],light:[146,172,118],scatter:1.8,flowers:{n:20,size:11,cols:["#ffffff","#f6f1f6","#f3dce8"],eye:"#f2c230"}},[Ye.broom]:{n:230,spread:98,len:[30,48],wid:[1.7,2.4],needle:3,dark:[36,90,34],light:[112,164,60],scatter:2,flowers:{n:44,size:7.5,cols:["#f9c80e","#fbd83a","#f5b700"],round:.75}},[Ye.bougain]:{n:140,spread:96,len:[26,36],wid:[8,12],dark:[30,66,28],light:[82,130,50],scatter:1.7,twig:4,flowers:{n:64,size:10,cols:["#c2185b","#d81b78","#e640a0","#b0125a"],round:.8}}};for(const[s,h]of Object.entries(f)){const M=+s,C=M%zt*Ae,U=Math.floor(M/zt)*Ae;r.fillStyle=u[M],r.fillRect(C,U,Ae,Ae),M!==Ye.cypSpray&&await d(r,"c",M,4e3+M*31,{...h,n:Math.round(h.n*7),spread:182,twig:0,litScale:.62,len:h.len.map(y=>y*.4),wid:h.wid.map(y=>y*.4*(h.needle?1.5:1)),flowers:h.flowers?{...h.flowers,size:h.flowers.size*.55,n:Math.round(h.flowers.n*4.5)}:null}),await d(r,"c",M,1e3+M*17,h),await d(i,"a",M,1e3+M*17,h)}{const s=Ye.cypBody,h=s%zt*Ae,M=Math.floor(s/zt)*Ae,C=aa(77);r.save(),r.beginPath(),r.rect(h,M,Ae,Ae),r.clip(),r.fillStyle="#0e2216",r.fillRect(h,M,Ae,Ae);const U=(A,k,_,O,q,te)=>{for(const Q of[0,-Ae,Ae]){const m=A+Q;m<-20||m>Ae+20||(r.strokeStyle=te,r.lineWidth=q,r.lineCap="round",r.beginPath(),r.moveTo(h+m,M+k),r.quadraticCurveTo(h+m+Math.sin(O)*_*.5,M+k-Math.cos(O)*_*.5*.55,h+m+Math.sin(O)*_,M+k-Math.cos(O)*_*.55),r.stroke())}};for(let A=0;A<4200;A++){(A&63)===0&&await e();const k=Math.pow(C(),1.5),_=Math.round(10+k*46),O=Math.round(30+k*62),q=Math.round(18+k*28);U(C()*Ae,C()*Ae,7+C()*12,(C()-.5)*1.6,1.6+C()*2.2,`rgb(${_},${O},${q})`)}for(let A=0;A<260;A++)U(C()*Ae,C()*Ae,6+C()*8,(C()-.5)*1.4,1.4+C()*1.4,`rgba(${86+Math.round(C()*30)},${116+Math.round(C()*24)},50,0.75)`);for(let A=0;A<160;A++){const k=C()*Ae,_=C()*Ae,O=5+C()*12;for(const q of[0,-Ae,Ae])r.fillStyle="rgba(4,12,8,0.38)",r.beginPath(),r.ellipse(h+k+q,M+_,O*.7,O,0,0,6.28),r.fill()}r.restore(),i.fillStyle="#fff",i.fillRect(h,M,Ae,Ae);{const A=Ye.agave,k=A%zt*Ae,_=Math.floor(A/zt)*Ae,O=aa(91);r.fillStyle="#53734f",r.fillRect(k,_,Ae,Ae);for(let q=0;q<70;q++){const te=O()*6.2832,Q=70+O()*90,m=5+O()*6,L=O();r.fillStyle=`rgb(${Math.round(72+L*56)},${Math.round(104+L*56)},${Math.round(74+L*36)})`,r.save(),r.translate(k+Ae/2,_+Ae/2),r.rotate(te),r.beginPath(),r.moveTo(0,0),r.quadraticCurveTo(Q*.5,-m,Q,0),r.quadraticCurveTo(Q*.5,m,0,0),r.fill(),r.restore()}i.fillStyle="#fff",i.fillRect(k,_,Ae,Ae)}const H=Ye.solid,y=H%zt*Ae,l=Math.floor(H/zt)*Ae;r.fillStyle="#fff",r.fillRect(y,l,Ae,Ae),i.fillStyle="#fff",i.fillRect(y,l,Ae,Ae)}await e();const v=r.getImageData(0,0,Vt,Vt).data;await e();const p=i.getImageData(0,0,Vt,Vt).data,b=new Uint8Array(Vt*Vt*4);for(let s=0;s<Vt*Vt;s++)(s&32767)===0&&await e(),b[s*4]=v[s*4],b[s*4+1]=v[s*4+1],b[s*4+2]=v[s*4+2],b[s*4+3]=p[s*4];const S=new o.DataTexture(b,Vt,Vt,o.RGBAFormat);return S.colorSpace=o.SRGBColorSpace,S.generateMipmaps=!0,S.minFilter=o.LinearMipmapLinearFilter,S.magFilter=o.LinearFilter,S.wrapS=S.wrapT=o.ClampToEdgeWrapping,S.anisotropy=4,S.needsUpdate=!0,S}const Ho=e=>{const a=1/zt,n=e%zt*a+.012*a,r=Math.floor(e/zt)*a+.012*a;return[n,r,a*(1-2*.012),a*(1-2*.012)]},Xe=(e,t,a)=>new o.Vector3(e,t,a),La=new o.Vector3,hn=new o.Vector3,dn=new o.Vector3,zs=1,As=.8,Cs=.55;class Cn{constructor(){this.P=[],this.N=[],this.UV=[],this.C=[],this.W=[],this.I=[]}vert(t,a,n,r,i,u){return this.P.push(t.x,t.y,t.z),this.N.push(a.x,a.y,a.z),this.UV.push(n[0],n[1]),this.C.push(r[0],r[1],r[2]),this.W.push(i,u),this.P.length/3-1}quad(t,a,n,r,i,u,x,g,d){const f=this.P.length/3;[t,a,n,r].forEach(s=>{this.P.push(s.x,s.y,s.z),this.N.push(i.x,i.y,i.z),this.C.push(x[0],x[1],x[2]),this.W.push(g,d)});const[v,p,b,S]=u;this.UV.push(v,p,v+b,p,v,p+S,v+b,p+S),this.I.push(f,f+1,f+2,f+1,f+3,f+2)}geo(){const t=new o.BufferGeometry;return t.setAttribute("position",new o.Float32BufferAttribute(this.P,3)),t.setAttribute("normal",new o.Float32BufferAttribute(this.N,3)),t.setAttribute("uv",new o.Float32BufferAttribute(this.UV,2)),t.setAttribute("color",new o.Float32BufferAttribute(this.C,3)),t.setAttribute("aW",new o.Float32BufferAttribute(this.W,2)),t.setIndex(this.I),t.computeBoundingSphere(),t}}function dr(e,t,a,n,r,i,u,x,g,d){dn.set(0,1,0),Math.abs(a.y)>.92&&dn.set(1,0,0),La.crossVectors(dn,a).normalize(),hn.crossVectors(a,La);const f=Math.cos(g),v=Math.sin(g),p=La.clone().multiplyScalar(f).addScaledVector(hn,v),b=hn.clone().multiplyScalar(f).addScaledVector(La,-v);p.multiplyScalar(r/2),b.multiplyScalar(i/2);const S=t.clone().sub(p).sub(b),s=t.clone().add(p).sub(b),h=t.clone().sub(p).add(b),M=t.clone().add(p).add(b);e.quad(S,s,h,M,n,Ho(u),x,d,zs)}function pr(e,t,a,n,r,i,u,x,g=.18){const d=[],f=[];for(let s=0;s<=t;s++){const h=[],M=Xe(0,0,0);for(let C=0;C<=a;C++){const U=n(s,C%a);h.push(U),C<a&&M.add(U)}f.push(M.multiplyScalar(1/a)),d.push(h)}const v=e.P.length/3,p=Xe(0,0,0),b=Xe(),S=Xe();for(let s=0;s<=t;s++)for(let h=0;h<=a;h++){const M=Math.max(0,s-1),C=Math.min(t,s+1),U=(h-1+a)%a,H=(h+1)%a;b.subVectors(d[C][h%a],d[M][h%a]),S.subVectors(d[s][H],d[s][U]),p.crossVectors(S,b),p.lengthSq()<1e-12&&p.set(0,1,0),p.normalize();const y=d[s][h%a],l=y.x-f[s].x,A=y.z-f[s].z;l*l+A*A<1e-8?p.set(0,1,0):p.x*l+p.z*A<0&&p.negate(),p.y+=g,p.normalize(),e.vert(y,p,r(s,h),i(s,h%a),u(s),x)}for(let s=0;s<t;s++)for(let h=0;h<a;h++){const M=v+s*(a+1)+h,C=M+1,U=M+(a+1),H=U+1;e.I.push(M,U,C,C,U,H)}}const mr=10,vr=.78,gr=e=>e<.34?.82+.18*Math.sin(e/.34*Math.PI/2):Math.pow(Math.cos((e-.34)/.66*Math.PI/2),.8);function Rs(e,t){const a=aa(e),n=new Cn,r=t?10:22,i=t?8:16,u=[a()*6.28,a()*6.28,a()*6.28,a()*6.28],x=(a()-.5)*.5,g=(a()-.5)*.5,d=(v,p)=>vr*gr(v)*(1+.13*Math.sin(p*3+u[0]+v*8)+.09*Math.sin(p*5+u[1]-v*13)+.07*Math.sin(v*19+u[2]+p*2)+(t?0:.05*Math.sin(p*9+u[3]+v*31)))*(1+.06*(1-v)),f=(v,p)=>{const b=d(v,p);return Xe(x*v*v+Math.cos(p)*b,mr*v,g*v*v+Math.sin(p)*b)};if(pr(n,r,i,(v,p)=>f(Math.min(1,v/r),p/i*6.2832),(v,p)=>{const b=Ho(Ye.cypBody);return[b[0]+p/i*b[2],b[1]+(1-v/r)*b[3]]},(v,p)=>{const b=v/r,S=(.5+.5*dt(0,.22,b))*(.94+.1*Math.sin(p*2.3+v*1.7+u[3]));return[S*1.04,S*1.04,S*.92]},v=>v/r,Cs,.12),!t)for(let v=0;v<46;v++){const p=.07+.86*a(),b=a()*6.2832,S=f(p,b),s=Xe(Math.cos(b),.15+.5*(1-p),Math.sin(b)).normalize();S.addScaledVector(s,.14);const h=Xe(s.x*.8+(a()-.5)*.7,s.y*.8+(a()-.5)*.7,s.z*.8+(a()-.5)*.7).normalize();s.add(Xe((a()-.5)*.7,(a()-.5)*.7,(a()-.5)*.7)).normalize();const M=(.55+.45*dt(0,.3,p))*(.92+.14*a()),C=.42+a()*.3;dr(n,S,h,s,C,C*1.3,Ye.cypSpray,[M*1.02,M*1.02,M*.9],a()*6.28,p)}return n.geo()}const ks=e=>vr*gr(e),wn=.78;function _s(e,t){const a=aa(e),n=new Cn,r=t?4:8,i=t?8:15,u=[a()*6.28,a()*6.28,a()*6.28],x=(p,b)=>1+.2*Math.sin(b*3+u[0])*Math.sin(p*2+.6)+.12*Math.sin(b*5+u[1]+p*3)+.06*Math.sin(b*8+u[2]-p*4),g=(p,b)=>{const S=p/r*1.78,s=b/i*6.2832;return{th:S,a:s,d:Xe(Math.sin(S)*Math.cos(s),Math.cos(S),Math.sin(S)*Math.sin(s))}},d=(p,b,S,s=1)=>{const h=x(p,b)*s;return Xe(S.x*h,S.y*wn*h,S.z*h)},f=Ho(Ye.macchia);pr(n,r,i,(p,b)=>{const S=g(p,b);return d(S.th,S.a,S.d,.9)},(p,b)=>{const S=g(p,b);return[f[0]+(.5+.5*S.d.x*.94)*f[2],f[1]+(.5+.5*S.d.z*.94)*f[3]]},(p,b)=>{const S=g(p,b),s=.2+.6*dt(0,.8,S.d.y),h=.93+.12*Math.sin(b*1.9+p*2.7+u[1]);return[s*h*1.05*(t?.86:1),s*h*1.04*(t?.86:1),s*h*.92*(t?.84:1)]},p=>.15+.85*(1-p/r)*.6,As,.28);const v=t?10:54;for(let p=0;p<v;p++){const b=p>v-(t?3:20),S=b?.95+a()*.75:.1+a()*1.4,s=a()*6.2832,h=Xe(Math.sin(S)*Math.cos(s),Math.cos(S),Math.sin(S)*Math.sin(s)),M=d(S,s,h),C=Xe(h.x/1,h.y/wn,h.z/1).normalize();C.y+=.28,C.normalize(),M.addScaledVector(C,.03);const U=Xe(C.x*.7+(a()-.5)*.9,C.y*.7+(a()-.5)*.9,C.z*.7+(a()-.5)*.9).normalize();C.add(Xe((a()-.5)*.8,(a()-.5)*.8,(a()-.5)*.8)).normalize();const H=(.5+.5*dt(-.1,.75,h.y))*(.86+.28*a()),y=(t?1:b?.82:.7)*(.8+a()*.4);dr(n,M,U,C,y,y,Ye.macchia,[H*1.05,H*1.04,H*.92],a()*6.28,.3+.4*h.y)}return n.geo()}function Fs(e,t){const a=aa(e),n=new Cn,r=t?8:15,i=Ho(Ye.solid);for(let u=0;u<r;u++){const x=u/r*6.28*1.7+a()*.5,g=.25+a()*1.1,d=.9+a()*.5,f=.17+a()*.05,v=Xe(Math.cos(x),0,Math.sin(x)),p=Xe(-Math.sin(x),0,Math.cos(x)),b=t?2:4,S=[];for(let s=0;s<=b;s++){const h=s/b,M=g*(1-.7*h*h),C=d*h,U=v.clone().multiplyScalar(Math.sin(M)*C*(.7+.3*h)).add(Xe(0,Math.cos(M)*C*.9-.35*h*h*d*(g>.9?1:.3),0)),H=f*Math.sin(Math.PI*Math.min(1,h*1.15+.12))*(1-.1*h),y=[.03+.08*h,.075+.1*h,.07+.06*h],l=Xe(v.x*.5,.85,v.z*.5).normalize(),A=n.P.length/3;for(const k of[-1,1]){const _=U.clone().addScaledVector(p,H*k);n.P.push(_.x,_.y,_.z),n.N.push(l.x,l.y,l.z),n.C.push(y[0],y[1],y[2]),n.W.push(h*.5,.1),n.UV.push(i[0]+.3*i[2],i[1]+.3*i[3])}S.push(A)}for(let s=0;s<b;s++)n.I.push(S[s],S[s]+1,S[s+1],S[s]+1,S[s+1]+1,S[s+1])}return n.geo()}const En={cypress:{make:Rs,vars:2},bush:{make:_s,vars:1},agave:{make:Fs,vars:1}},In={cypress:{group:"cypress",tree:!0},macchia:{group:"bush",cell:Ye.macchia,sx:1,sy:1},oleander:{group:"bush",cell:Ye.oleander,sx:.92,sy:1.5},cistus:{group:"bush",cell:Ye.cistus,sx:.85,sy:.8},broom:{group:"bush",cell:Ye.broom,sx:.88,sy:1.35},bougain:{group:"bush",cell:Ye.bougain,sx:1.05,sy:.95},agave:{group:"agave",sx:.9,sy:.9,farGroup:"bush",farCell:Ye.agave,farSy:.5,farSx:1.1}},Vs=o.ShaderChunk.lights_physical_pars_fragment.replace("reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );",`reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
  {
    // thin leaves pass light: sun behind the foliage as seen from the camera (glow), and sun on the far side of the leaf (wrap)
    float bk = saturate( -dot( geometryViewDir, directLight.direction ) );
    float wr = saturate( -dot( geometryNormal, directLight.direction ) );
    reflectedLight.directDiffuse += directLight.color * material.diffuseColor * vec3( 1.1, 1.0, 0.45 ) * ( pow( bk, 2.2 ) * 1.5 + wr * 0.32 ) * fTrans;
  }`);function Wn(e,t,a){const n=new o.MeshStandardMaterial({map:e,vertexColors:!0,side:o.DoubleSide,roughness:t?.95:.8,metalness:0,envMapIntensity:t?.28:.45,alphaTest:.5});return t&&(n.defines={FLORA_FAR:""}),n.onBeforeCompile=r=>{r.uniforms.uTime=a.time,r.uniforms.uLod=a.lod,r.uniforms.uMax=a.max,r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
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
`+Vs).replace("#include <normal_fragment_begin>",o.ShaderChunk.normal_fragment_begin.replace("gl_FrontFacing ? 1.0 : - 1.0","1.0")).replace("#include <alphatest_fragment>",`
        { float thr = alphaTest * ( 1.0 - 0.4 * smoothstep( 25.0, 150.0, length( vViewPosition ) ) ); if ( vLeaf > 0.9 && diffuseColor.a < thr ) discard; }
        fTrans = vLeaf * smoothstep( 0.28, 0.95, vColor.g ) * 1.0;`)},n}async function Ps(e){const{L:t,SEA:a,ROAD:n,world:r,csmify:i,timeU:u,isMobile:x,DENS:g,sample:d,rng:f,vn:v,breathe:p,SUN:b,grids:S,aniso:s,copies:h,frame:M,houses:C=[]}=e,U=await Ss(p);U.anisotropy=Math.min(4,s||1),await p();const H=x?[90,125]:[115,155],y=x?[200,260]:[330,430],l={time:u,lod:{value:new o.Vector2(H[0],H[1])},max:{value:new o.Vector2(y[0],y[1])}},A=Wn(U,!1,l),k=Wn(U,!0,l);i(A),i(k);const _={},O={},q={};for(const[w,j]of Object.entries(En)){_[w]=[],O[w]=[],q[w]=[];for(let Y=0;Y<j.vars;Y++){const V=101+Y*53+w.length*7,E=j.make(V,!1);_[w].push({near:E,far:j.make(V,!0)});const ee=E.attributes.position.array;let se=0,ie=0;for(let pe=0;pe<ee.length;pe+=3)se=Math.max(se,Math.hypot(ee[pe],ee[pe+2])),ie=Math.max(ie,ee[pe+1]);O[w].push(se),q[w].push(ie)}await p()}const te=[],Q=new o.Vector3,m=new o.Vector3,L=new o.Quaternion,K=new o.Vector3,he=new o.Vector3(0,1,0),oe=new o.Vector3,re=new o.Vector3,$=new o.Vector3,G=new o.Vector3,J=4,de=new Map,ve=(w,j)=>Math.floor(w/J)+","+Math.floor(j/J),Ue=(w,j,Y,V)=>{const E=Math.floor(w/J),ee=Math.floor(j/J);for(let se=-1;se<=1;se++)for(let ie=-1;ie<=1;ie++){const pe=de.get(E+se+","+(ee+ie));if(pe)for(const we of pe){const me=V&&we.tree?.82:V||we.tree?.7:.62,ne=(Y+we.r)*me;if((we.x-w)**2+(we.z-j)**2<ne*ne)return!1}}return!0},ke=C.map(w=>({x:w.x,z:w.z,c:Math.cos(w.yaw),s:Math.sin(w.yaw),hw:w.w/2,hd:w.dep/2})),Be=(w,j,Y)=>{for(const V of ke){const E=w-V.x,ee=j-V.z,se=E*V.c-ee*V.s,ie=E*V.s+ee*V.c;if(Math.abs(se)<V.hw+Y+1.1&&Math.abs(ie)<V.hd+Y+1.1)return!0}return!1},We=1.595,st=.3,Ze=.45,gt=12,wt=(w,j,Y,V)=>{const E=w*Y+j*V;if(Math.abs(E)<=gt)return E;const ee=Math.sign(E)*gt;return ee+(w-Y*ee)},ot=(w,j,Y,V)=>(M(V,re,$,G),wt(w-re.x,j-re.z,G.x,G.z)),Ro=(w,j)=>{let Y=w(),V=0;for(const[E,ee]of j)if(V+=ee,Y<V)return E;return j[j.length-1][0]},fa=[["macchia",.4],["cistus",.18],["broom",.14],["oleander",.12],["agave",.1],["bougain",.06]],oo=[["macchia",.46],["cistus",.16],["broom",.14],["oleander",.08],["agave",.12],["bougain",.04]];new o.Vector3(-b.x,0,-b.z).normalize();const ho=Ho(Ye.macchia),Yt={tried:0,ok:0},lt={wall:0,road:0,house:0,gap:0,slope:0};function Lt(w,j,Y,V,E,ee={}){const se=In[j],ie=En[se.group];if(Y=io(Y,.01,w.NR-.01),V=io(V,0,w.nc-1.01),d(w,Y,V,Q,m),Q.y<a+(se.tree?5:4))return!1;if(m.y<(ee.minNy??.4))return lt.slope++,!1;const pe=Math.floor(E()*ie.vars);let we,me,ne;se.tree?(ne=ee.sy??.6+.72*Math.pow(E(),1.2),me=(.84+.3*E())*(.92+.16*io((ne-.6)/.72,0,1))):(we=(ee.size??1)*(.86+.36*Math.pow(E(),1.4)),me=we*se.sx,ne=we*se.sy);const ye=O[se.group][pe]*me+(se.tree?.22:.1),be=Y*w.ds,Oe=ot(Q.x,Q.z,Q.y,be),Ge=w.flip===!1;if(Ge){if(Oe-n<We+ye+st)return lt.wall++,!1}else if(-Oe-n<Ze+ye)return lt.road++,!1;if(Be(Q.x,Q.z,ye))return lt.house++,!1;if(!Ue(Q.x,Q.z,ye,!!se.tree))return lt.gap++,!1;oe.set(m.x,0,m.z).multiplyScalar(se.tree?0:.3);const c=he.clone().add(oe).normalize();L.setFromUnitVectors(he,c).multiply(new o.Quaternion().setFromAxisAngle(he,E()*6.283)),se.tree&&L.multiply(new o.Quaternion().setFromAxisAngle(Xe(1,0,0),(E()-.5)*.02)),K.set(me*(.95+E()*.1),ne,me*(.95+E()*.1));const R=Q.clone().addScaledVector(he,se.tree?-(.1+(1-m.y)*ye*.9):-(.08*ne+(1-m.y)*ye*.55)),I=new o.Matrix4().compose(R,L,K),F=.86+E()*.28,W=(E()-.5)*.08,T=new o.Color(F*(1+W),F,F*(1-W*1.4));let D=[0,0];if(se.cell!==void 0){const z=Ho(se.cell);D=[z[0]-ho[0],z[1]-ho[1]]}let N=I,P=D;if(se.farGroup){N=new o.Matrix4().compose(R,L,K.clone().multiply(Xe(se.farSx/se.sx,se.farSy/se.sy,se.farSx/se.sx)));const z=Ho(se.farCell);P=[z[0]-ho[0],z[1]-ho[1]]}te.push({mFar:N,cellFar:P,ny:m.y,type:j,group:se.group,v:pe,m:I,col:T,cell:D,s:Y*w.ds,d:w.cols[Math.round(V)],pos:R,rad:ye,G:w,fi:Y,fj:V,sxz:me,sy:ne,tree:!!se.tree,side:Ge?"s":"m"});const B=ve(Q.x,Q.z);return(de.get(B)||de.set(B,[]).get(B)).push({x:Q.x,z:Q.z,r:ye,tree:!!se.tree}),!0}const Xt=(w,j)=>{const Y=w.cols;let V=0,E=Y.length-1;if(j<=Y[0])return 0;if(j>=Y[E])return E-.01;for(;E-V>1;){const ee=V+E>>1;Y[ee]<=j?V=ee:E=ee}return V+(j-Y[V])/(Y[E]-Y[V])},Zt=(w,j,Y,V)=>{const E=io(Math.round(j),0,w.NR),ee=E*w.ds;M(ee,re,$,G);let se=0,ie=w.nc-1;const pe=ne=>{const ye=(E*w.nc+ne)*3;return V*wt(w.pos[ye]-re.x,w.pos[ye+2]-re.z,G.x,G.z)-n};if(pe(se)>=Y)return 0;if(pe(ie)<=Y)return ie-.01;for(;ie-se>1;){const ne=se+ie>>1;pe(ne)<=Y?se=ne:ie=ne}const we=pe(se),me=pe(ie);return se+(Y-we)/Math.max(1e-6,me-we)},ko=8.5,po=4.2,Qt=(x?.75:1)*(.55+.45*Math.min(1,g));function Ot(w,j,Y,V,E,ee,se){const ie=w.ds;if(ee==="cypress"){const ne=1+Math.floor(Math.pow(E(),1.3)*6.5),ye=2+.9*ne,be=E()<.5?1:-1,Oe=.62+.7*E();let Ge=0;for(let c=0;c<ne;c++){const R=(c-(ne-1)/2)*(ye/Math.max(1,ne-1))+(E()-.5)*.7,I=(E()-.5)*(ne>3?2.2:1.2)+(c%2?.55:-.55)*(ne>2?1:0),F=Y+R/ie*be,W=Xt(w,w.cols[Math.round(V)]+I);Lt(w,"cypress",F,W,E,{sy:io(Oe*(.8+.4*E()),.58,1.34)})&&Ge++}return Ge}const pe=Ro(E,se),we=1+Math.floor(Math.pow(E(),1.5)*(pe==="agave"?2.5:3.6));let me=0;for(let ne=0;ne<we;ne++){const ye=E()*6.28,be=ne===0?0:1.2+E()*1.3,Oe=Y+Math.cos(ye)*be/ie,Ge=Xt(w,w.cols[Math.round(V)]+Math.sin(ye)*be);Lt(w,pe,Oe,Ge,E,{size:.9+.2*E()})&&me++}return me}async function ft(w,j,Y){const V=f(Y),{nc:E,NR:ee,cols:se}=w;for(let ie=0;ie<ee;ie++){for(let pe=0;pe<E-1;pe++){const we=se[pe];if(j==="m"&&we<1.2)continue;const me=ie*E+pe,ne=me*3,ye=(me+1)*3,be=(me+E)*3,Oe=w.pos[ye]-w.pos[ne],Ge=w.pos[ye+1]-w.pos[ne+1],c=w.pos[ye+2]-w.pos[ne+2],R=w.pos[be]-w.pos[ne],I=w.pos[be+1]-w.pos[ne+1],F=w.pos[be+2]-w.pos[ne+2],W=Math.hypot(Ge*F-c*I,c*R-Oe*F,Oe*I-Ge*R),T=(w.soil[me]+w.soil[me+1]+w.soil[me+E]+w.soil[me+E+1])/4;if(w.pos[ne+1]<a+4)continue;const D=w.nor[ne+1],N=dt(.3,.7,D),P=ie*w.ds,B=dt(.46,.7,v(P,we,46,34,95)*.7+.3*v(P,we,17,13,96)),z=dt(.5,.66,v(P,we,20,16,97)),X=dt(.15,.6,T);let ce,fe,le=oo;if(j==="m")we<7?(ce=.011*dt(.1,.45,T)*(.35+.9*z),fe=75e-5*dt(.3,.6,T)*dt(2.6,4.2,we)*(.3+1.4*B),le=fa):we<70?(ce=(.011*X+.0015)*z*(.4+.6*N),fe=.0021*dt(.18,.5,T)*N*(.05+2.4*B)):(ce=(.007*X+.001)*z*(.4+.6*N),fe=.0014*dt(.18,.5,T)*N*(.05+2.4*B));else{const Z=dt(5,16,we);ce=.01*X*(.4+.6*Z)*z*(.4+.6*N),fe=.0017*dt(.15,.5,T)*Z*N*(.05+2.4*B)}const Se=W*ce*Qt*ko,ae=W*fe*Qt*po;let ue=Math.floor(Se)+(V()<Se-Math.floor(Se)?1:0),Me=Math.floor(ae)+(V()<ae-Math.floor(ae)?1:0);for(;ue-- >0;)Ot(w,j,ie+V(),pe+V(),V,"bush",le);for(;Me-- >0;)Ot(w,j,ie+V(),pe+V(),V,"cypress",null)}ie%40===0&&await p()}}await ft(S.m,"m",31),await ft(S.s,"s",32);{const w=f(77),j=S.s,Y=(V,E)=>{let ee=-E;for(let we=0;we<5;we++){const me=(ee%t+t)%t,ne=ee-me;M(me,re,$,G);const ye=re.z-ne,be=((V-re.x)*$.x+(E-ye)*$.z)*Math.abs($.z);if(ee+=be,Math.abs(be)<.02)break}{let we=(ee%t+t)%t;if(M(we,re,$,G),Math.abs((V-re.x)*G.x+(E-(re.z-(ee-we)))*G.z)>gt){const me=Math.sign((V-re.x)*G.x+(E-(re.z-(ee-we)))*G.z);for(let ne=0;ne<6;ne++)we=(ee%t+t)%t,M(we,re,$,G),ee=-E+G.z*gt*me}}const se=(ee%t+t)%t;M(se,re,$,G);const ie=wt(V-re.x,E-(re.z-(ee-se)),G.x,G.z)-n,pe=se/j.ds;return{fi:pe,fj:Zt(j,pe,ie,1)}};for(const V of C){const E=Xe(Math.cos(V.yaw),0,-Math.sin(V.yaw)),ee=Xe(Math.sin(V.yaw),0,Math.cos(V.yaw)),se=[],ie=w()<.5?1:-1;se.push({lx:ie*(V.w/2+3.7),z0:-V.dep/2-.5,z1:V.dep/2+3.5}),w()<.55&&se.push({lx:-ie*(V.w/2+4),z0:-V.dep/2,z1:V.dep/2+1.5});for(const pe of se){const we=3+Math.floor(w()*4),me=2.1+w()*.5,ne=.78+.35*w(),ye=pe.z0+w()*Math.max(0,pe.z1-pe.z0-we*me);for(let be=0;be<we;be++){const Oe=ye+be*me+(w()-.5)*.25,Ge=pe.lx+(w()-.5)*.3,c=V.x+E.x*Ge+ee.x*Oe,R=V.z+E.z*Ge+ee.z*Oe,{fi:I,fj:F}=Y(c,R);Yt.tried++;const W={...lt};if(Lt(j,"cypress",I,F,w,{sy:io(ne*(.88+.24*w()),.6,1.3),minNy:.25}))Yt.ok++;else for(const T in lt)lt[T]!==W[T]&&(Yt[T]=(Yt[T]||0)+1)}}}}await p();const ao=w=>{if(w.group==="cypress"){const Y=mr*w.sy;return{H:Y,R:V=>V<=0||V>=Y?0:ks(V/Y)*w.sxz*.92}}if(w.group==="agave")return{H:.7*w.sy,R:Y=>Y<=0||Y>=.7*w.sy?0:.95*w.sxz*Math.sqrt(Math.max(0,1-(Y/(.7*w.sy))**2))};const j=wn*1.1*w.sy;return{H:j,R:Y=>Y<=0||Y>=j?0:1.02*w.sxz*Math.sqrt(Math.max(0,1-(Y/j)**2))}},ua=Math.hypot(b.x,b.z),mo=b.y;let qo=0;for(const w of te){await p();const j=w.G,{nc:Y,NR:V,cols:E,ds:ee}=j,se=ao(w),ie=se.H*(ua/mo)+w.rad+.6,pe=Math.floor(w.fi-ie/ee),we=Math.ceil(w.fi+ie/ee),me=w.d;let ne=0,ye=Y-1;for(;ne<Y-1&&E[ne+1]<me-ie;)ne++;for(;ye>0&&E[ye-1]>me+ie;)ye--;const be=w.pos.x,Oe=w.pos.z,Ge=w.pos.y+.1,c=w.group==="cypress"?.92:w.group==="agave"?.7:.85,R=1.45*w.rad;for(let I=pe;I<=we;I++){(I&7)===0&&await p();const F=Math.floor(I/V),W=I-F*V;for(let T=ne;T<=ye;T++){const D=(W*Y+T)*3,N=j.pos[D],P=j.pos[D+1],B=j.pos[D+2]-F*t,z=N-be,X=B-Oe,ce=Math.hypot(z,X);if(ce>ie)continue;if(ce<R&&Math.abs(P-Ge)<.7+w.rad*.5){const Z=1-ce/R,ze=1-.6*Z*Z*(w.group==="cypress"?.8:1);j.col[D]*=ze,j.col[D+1]*=ze,j.col[D+2]*=ze}const fe=(w.group==="cypress"?2.2:1.9)*w.rad+.3;if(j.sky&&ce<fe&&Math.abs(P-Ge)<1.2+w.rad){const Z=1-ce/fe;j.sky[W*Y+T]*=1-.7*Z*Z}const le=P-Ge,Se=Math.max(.02,-le/mo),ae=(se.H-le)/mo;if(ae<=Se)continue;let ue=0;const Me=9;for(let Z=0;Z<Me;Z++){const ze=Se+(ae-Se)*((Z+.5)/Me),Le=le+mo*ze,ht=se.R(Le);if(ht<=0)continue;const qt=N+b.x*ze-be,Nt=B+b.z*ze-Oe,Gt=Math.hypot(qt,Nt);if(ue=Math.max(ue,io((ht-Gt)/(.4*ht+.08),0,1)),ue>=1)break}if(ue>0){const Z=1-c*ue;j.sun[W*Y+T]*=Z,qo++}}}}for(const w of[S.m,S.s]){const{nc:j,NR:Y}=w;for(let V=0;V<j;V++){const E=V*3,ee=(Y*j+V)*3;w.col[ee]=w.col[E],w.col[ee+1]=w.col[E+1],w.col[ee+2]=w.col[E+2],w.sun[Y*j+V]=w.sun[V],w.sky&&(w.sky[Y*j+V]=w.sky[V])}}await p();const ha=165,da=64,rn=90,pa=180,Ta=(w,j)=>j?w<28?0:1:w<50?0:w<ha?1:2,Go=new Map,no=(w,j)=>{(Go.get(w)||Go.set(w,[]).get(w)).push(j)};for(const w of te){const j=(w.s%t+t)%t,Y=Ta(w.d,!1);no("f|"+Math.floor(j/(Y===2?pa:rn))+"|"+Y+"|"+(In[w.type].farGroup||w.group),w),w.d<ha&&no("n|"+Math.floor(j/da)+"|"+Ta(w.d,!0)+"|"+w.group,w)}const vo=[],Ua=(w,j)=>{const Y=f(j);for(let V=w.length-1;V>0;V--){const E=Math.floor(Y()*(V+1));[w[V],w[E]]=[w[E],w[V]]}};let Da=0;for(const[w,j]of Go){const[Y,V,,E]=w.split("|"),ee=Y==="n";Ua(j,7+Da++);const se=new Map;for(const ie of j){const pe=ee?ie.v:0;(se.get(pe)||se.set(pe,[]).get(pe)).push(ie)}for(const[ie,pe]of se){const me=_[E][ie][ee?"near":"far"].clone();me.setAttribute("aCell",new o.InstancedBufferAttribute(new Float32Array(pe.flatMap(ye=>ee?ye.cell:ye.cellFar)),2));const ne=new o.InstancedMesh(me,ee?A:k,pe.length);pe.forEach((ye,be)=>{ne.setMatrixAt(be,ee?ye.m:ye.mFar),ne.setColorAt(be,ye.col)}),ne.castShadow=!1,ne.receiveShadow=!0,ne.matrixAutoUpdate=!1,ne.frustumCulled=!0,ne.computeBoundingSphere(),h.forEach(ye=>{const be=ye===h[0]?ne:new o.InstancedMesh(me,ee?A:k,pe.length);be!==ne&&(be.instanceMatrix=ne.instanceMatrix,be.instanceColor=ne.instanceColor,be.castShadow=!1,be.receiveShadow=!0,be.matrixAutoUpdate=!1,be.boundingSphere=ne.boundingSphere.clone()),be.position.z=-ye*t,be.updateMatrix(),r.add(be);const Oe=ne.boundingSphere.center.clone().applyMatrix4(be.matrix);vo.push({mesh:be,c:Oe,r:ne.boundingSphere.radius,near:ee,full:pe.length,thin:!0,group:E})})}await p()}let ma=1;function sn(w){const j=l.lod.value,Y=l.max.value;for(const V of vo){const E=w.distanceTo(V.c),ee=V.near?E-V.r<j.y:E+V.r>j.x&&E-V.r<Y.y;V.mesh.visible=ee,ee&&V.near?V.mesh.count=V.full:ee&&(V.mesh.count=Math.max(1,Math.round(V.full*(1-.35*(1-ma)))))}}function cn(w={}){const j=w.margin??0,Y=.06,V={plants:0,verts:0,violations:0,tight:0,minGapSea:1/0,minGapMountain:1/0,worst:[],rejects:{...lt}},E=new o.Vector3,ee=new o.Vector3,se=new o.Vector3;new o.Matrix4;for(const ie of te){const pe=ot(ie.pos.x,ie.pos.z,ie.pos.y,ie.s);if(Math.abs(pe)-n>8+ie.rad)continue;V.plants++;const we=_[ie.group][ie.v].near.attributes.position.array,me=ie.m.elements;let ne=0,ye=0;for(let be=0;be<we.length;be+=3){const Oe=we[be],Ge=we[be+1],c=we[be+2],R=me[0]*Oe+me[4]*Ge+me[8]*c+me[12],I=me[1]*Oe+me[5]*Ge+me[9]*c+me[13],F=me[2]*Oe+me[6]*Ge+me[10]*c+me[14];M(ie.s,E,ee,se);let W=ie.s+((R-E.x)*ee.x+(I-E.y)*ee.y+(F-E.z)*ee.z)*Math.abs(ee.z);M(W,E,ee,se);const T=(R-E.x)*se.x+(F-E.z)*se.z,D=I-E.y;if(V.verts++,T>0){const N=T-n,P=B=>N>1.165-B&&N<1.595+B&&D>.9-B&&D<1+B||N>1.2-B&&N<1.56+B&&D<.9+B&&D>-2.6||N>-B&&N<1.2+B&&D<.15+B&&D>-.5||N<B&&D<4.5;P(j)?ne++:P(Y)&&ye++,D<1&&(V.minGapSea=Math.min(V.minGapSea,N-We))}else{const N=-T-n;N<j+.02&&D<5?ne++:N<Y+.02&&D<5&&ye++,V.minGapMountain=Math.min(V.minGapMountain,N)}}ne&&(V.violations+=ne,V.worst.length<12&&V.worst.push({type:ie.type,s:+ie.s.toFixed(1),lat:+pe.toFixed(2),rad:+ie.rad.toFixed(2),bad:ne})),V.tight+=ye}return V.minGapSea=+V.minGapSea.toFixed(3),V.minGapMountain=+V.minGapMountain.toFixed(3),V}const _o={};for(const w of te)_o[w.type]=(_o[w.type]||0)+1;return{update:sn,tiles:vo,plants:te,fade:l,atlas:U,checkWall:cn,setScale(w){ma=w;const j=.62+.38*w;l.lod.value.set(H[0]*j,H[1]*j),l.max.value.set(y[0]*j,y[1]*j)},showAll(){for(const w of vo)w.mesh.visible=!0},stats:{plants:te.length,tiles:vo.length,trees:te.filter(w=>w.tree).length,counts:_o,bakedVerts:qo,rejects:lt,villaStat:Yt}}}const rt=256,On=e=>e*e*e*(e*(e*6-15)+10);function Na(e,t,a){let n=Math.imul(e|0,374761393)+Math.imul(t|0,668265263)+Math.imul(a|0,1274126177)|0;return n=Math.imul(n^n>>>13,1274126177),n^=n>>>16,(n>>>0)/4294967296}function co(e,t,a,n){const r=e/rt*a,i=t/rt*a,u=Math.floor(r),x=Math.floor(i),g=On(r-u),d=On(i-x),f=s=>(s%a+a)%a,v=Na(f(u),f(x),n),p=Na(f(u+1),f(x),n),b=Na(f(u),f(x+1),n),S=Na(f(u+1),f(x+1),n);return v+(p-v)*g+(b-v)*d+(v-p-b+S)*g*d}const ea={r:1,g:3,b:9,warp:1},Lo={cover:.72,stretch:2.4,warp:.09,wR:.5,wG:.3,wB:.2},fo=new Uint8Array(rt*rt*4);let qn=performance.now();for(let e=0;e<rt;e++){performance.now()-qn>zn()&&(await An(),qn=performance.now());for(let t=0;t<rt;t++){const a=(e*rt+t)*4,n=co(t,e,3,1)*.62+co(t,e,7,2)*.38,r=co(t,e,6,3)*.6+co(t,e,13,4)*.4,i=co(t,e,11,5)*.5+co(t,e,23,6)*.32+co(t,e,47,7)*.18,u=co(t,e,5,8)*.7+co(t,e,14,9)*.3;fo[a]=Math.round(Math.min(1,Math.max(0,n))*255),fo[a+1]=Math.round(Math.min(1,Math.max(0,r))*255),fo[a+2]=Math.round(Math.min(1,Math.max(0,i))*255),fo[a+3]=Math.round(Math.min(1,Math.max(0,u))*255)}}const zo=new o.DataTexture(fo,rt,rt,o.RGBAFormat);zo.wrapS=zo.wrapT=o.RepeatWrapping;zo.magFilter=o.LinearFilter;zo.minFilter=o.LinearMipmapLinearFilter;zo.generateMipmaps=!0;zo.colorSpace=o.NoColorSpace;zo.needsUpdate=!0;function ga(e,t,a){const n=e*rt-.5,r=t*rt-.5,i=Math.floor(n),u=Math.floor(r),x=n-i,g=r-u,d=C=>(C%rt+rt)%rt,f=d(i),v=d(i+1),p=d(u),b=d(u+1),S=fo[(p*rt+f)*4+a],s=fo[(p*rt+v)*4+a],h=fo[(b*rt+f)*4+a],M=fo[(b*rt+v)*4+a];return((S+(s-S)*x)*(1-g)+(h+(M-h)*x)*g)/255}function Ts(e,t,a){const n=Lo,r=ea,i=e+(ga(e*r.warp,t*r.warp,3)-.5)*n.warp*2,u=t+(ga(e*r.warp+.37,t*r.warp+.61,3)-.5)*n.warp*2,x=n.wR*ga(i*r.r,u*r.r,0)+n.wG*ga(i*r.g,u*r.g,1)+n.wB*ga(i*r.b,u*r.b,2),g=Math.min(1,Math.max(0,(x-.5)*n.stretch+.5));return Math.min(1,Math.max(0,a))*n.cover-g}const Us=`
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
`,Jt=(e,t,a)=>{const n=Math.min(1,Math.max(0,(a-e)/(t-e)));return n*n*(3-2*n)},St=(e,t,a)=>Math.min(a,Math.max(t,e));function To(e,t){let a=Math.imul(e|0,374761393)+Math.imul(t|0,668265263)|0;return a=Math.imul(a^a>>>13,1274126177),a^=a>>>16,(a>>>0)/4294967296}function Yo(e){let t=e*48271%2147483647;return t<=0&&(t+=2147483646),()=>((t=t*16807%2147483647)-1)/2147483646}async function Ds(e){const{L:t,SEA:a,ROAD:n,point:r,frame:i,mountainH:u,seaH:x,mountainFn:g,seaFn:d,isMobile:f,world:v,csmify:p,timeU:b,terrainMat:S,tFadeFree:s,aniso:h,SUN:M}=e,C=f?1.45:1,U=(f?.55:1)*(e.densMul??1),H=[-1,0,1],y=[-2,-1,0,1,2],l=performance.now();let A=0,k=0,_=performance.now();const O=async()=>{performance.now()-_>zn()&&(A+=performance.now()-_,await An(),_=performance.now())};function q(c,R,I,F,W){const T=Math.max(1,Math.round(t/I)),D=c/t*T,N=R/F;let P=Math.floor(D);const B=Math.floor(N),z=D-P,X=N-B;P=(P%T+T)%T;const ce=(P+1)%T,fe=z*z*(3-2*z),le=X*X*(3-2*X),Se=W*7919,ae=To(P+Se,B),ue=To(ce+Se,B),Me=To(P+Se,B+1),Z=To(ce+Se,B+1);return ae+(ue-ae)*fe+(Me-ae)*le+(ae-ue-Me+Z)*fe*le}const te=Math.round(t/1.7);function Q(c,R,I,F){let W=(q(c,R,8,6,F)-.5)*1.25+(q(c,R,2.8,2.2,F+1)-.5)*.42+(q(c,R,1,.9,F+2)-.5)*.14;if(W*=.45+.55*I,I>.02){const N=(R+(q(c,0,30,1,F+3)-.5)*7)/2.2,P=Math.floor(N),B=N-P,z=.3+.7*To(P,F+11),X=Jt(0,.22,B)*(1-.35*B)*(1-Jt(.78,1,B)),ce=c/t*te+To(P,F+5)*te,fe=Math.floor(ce),le=ce-fe,Se=(To((fe%te+te)%te,P*31+F)-.5)*.55,ae=Jt(0,.09,le)*(1-Jt(.91,1,le));W+=I*X*(z*1+Se*ae-(1-ae)*.15)}return W}function m(c,R,I,F){const W=c.slice();let T=R;const D=24;for(;T<I-1e-6;){let N=0,P=0;for(let X=0;X<D;X++){const ce=(X+.5)*t/D,fe=Math.max(R,T-.05);N+=Math.abs(F(ce,T+.05)-F(ce,fe))/(T+.05-fe)/D,P+=F(ce,T)/D}N*=1.25;const B=Math.abs(P);let z=(.3+.018*B+6e-4*B*B)*C;P<a-2&&(z=Math.max(z,4)),T+=Math.max(.05,z/Math.sqrt(1+N*N)),W.push(Math.min(T,I))}return W}async function L({cols:c,base:R,flip:I,uScale:F,ramp:W,seed:T}){const D=Math.round(t/(.5*C)),N=t/D,P=2,B=D+1+2*P,z=c.length,X=new Float32Array(B*z*3),ce=new Float32Array(B*z),fe=new Float32Array(B*z),le=new Float32Array(B*z*3),Se=c.map(W),ae={p:new o.Vector3,veg:0,soil:0,tint:[1,1,1]};for(let ge=0;ge<B;ge++){const Pe=(ge-P)*N;for(let xe=0;xe<z;xe++){R(Pe,c[xe],ae);const Ce=ge*z+xe;X[Ce*3]=ae.p.x,X[Ce*3+1]=ae.p.y,X[Ce*3+2]=ae.p.z,ce[Ce]=ae.veg,fe[Ce]=ae.soil,le[Ce*3]=ae.tint[0],le[Ce*3+1]=ae.tint[1],le[Ce*3+2]=ae.tint[2]}await O()}const ue=(ge,Pe)=>{for(let xe=0;xe<B;xe++){const Ce=Math.max(0,xe-1),Ve=Math.min(B-1,xe+1);for(let _e=0;_e<z;_e++){const Fe=Math.max(0,_e-1),Ne=Math.min(z-1,_e+1),je=(Ve*z+_e)*3,qe=(Ce*z+_e)*3,Je=(xe*z+Ne)*3,$e=(xe*z+Fe)*3,tt=ge[je]-ge[qe],Ee=ge[je+1]-ge[qe+1],jt=ge[je+2]-ge[qe+2];let Mt=ge[Je]-ge[$e],kt=ge[Je+1]-ge[$e+1],_t=ge[Je+2]-ge[$e+2];Mt*Mt+kt*kt+_t*_t<1e-10&&(Mt=0,kt=1,_t=0);let ut,Ft,bt;I?(ut=Ee*_t-jt*kt,Ft=jt*Mt-tt*_t,bt=tt*kt-Ee*Mt):(ut=kt*jt-_t*Ee,Ft=_t*tt-Mt*jt,bt=Mt*Ee-kt*tt);const so=Math.hypot(ut,Ft,bt)||1,go=(xe*z+_e)*3;Pe[go]=ut/so,Pe[go+1]=Ft/so,Pe[go+2]=bt/so}}},Me=new Float32Array(X.length);ue(X,Me);const Z=new Float32Array(X.length);for(let ge=0;ge<B;ge++){const Pe=(ge-P)*N;for(let xe=0;xe<z;xe++){const Ce=ge*z+xe,Ve=Ce*3,_e=X[Ve+1];let Fe=0;if(Se[xe]>0&&_e>a-3){const Ne=St(1-(ce[Ce]-.3)*1.6,0,1);Fe=Q(Pe,_e,Ne,T)*Se[xe]*Jt(a+1,a+6,_e)}Z[Ve]=X[Ve]+Me[Ve]*Fe,Z[Ve+1]=X[Ve+1]+Me[Ve+1]*Fe,Z[Ve+2]=X[Ve+2]+Me[Ve+2]*Fe}await O()}const ze=new Float32Array(Z.length);ue(Z,ze);const Le=D+1,ht=Z.slice(P*z*3,(P+Le)*z*3),qt=ze.slice(P*z*3,(P+Le)*z*3),Nt=ce.slice(P*z,(P+Le)*z),Gt=fe.slice(P*z,(P+Le)*z),at=new Float32Array(Le*z*3),Fo=new Float32Array(Le*z*2),ro=new Float32Array(B*z);let Vo=null;{const ge=new o.Vector3,Pe=new o.Vector3,xe=new o.Vector3,Ce=!I,Ve=Ce?1:-1,_e=(Fe,Ne)=>{let je=Fe/N;je=(je%D+D)%D+P;const qe=Math.floor(je),Je=je-qe;if(Ne<c[0])return Ce?Ne>1.1?1:Ne>0?.15:-1e9:-1e9;let $e=0,tt=z-1;if(Ne>=c[tt]){const ut=(qe*z+tt)*3+1;return Z[ut]*(1-Je)+Z[ut+z*3]*Je}for(;tt-$e>1;){const ut=$e+tt>>1;c[ut]<=Ne?$e=ut:tt=ut}const Ee=(Ne-c[$e])/(c[tt]-c[$e]),jt=(qe*z+$e)*3+1,Mt=(qe*z+tt)*3+1,kt=Z[jt]*(1-Ee)+Z[Mt]*Ee,_t=Z[jt+z*3]*(1-Ee)+Z[Mt+z*3]*Ee;return kt*(1-Je)+_t*Je};Vo=_e;for(let Fe=0;Fe<B;Fe++){const Ne=(Fe-P)*N;i((Ne%t+t)%t,ge,Pe,xe);const je=M.dot(Pe),qe=M.dot(xe)*Ve,Je=M.y;for(let $e=0;$e<z;$e++){const tt=Fe*z+$e,Ee=tt*3,jt=ze[Ee]*Pe.x+ze[Ee+1]*Pe.y+ze[Ee+2]*Pe.z,Mt=(ze[Ee]*xe.x+ze[Ee+1]*xe.y+ze[Ee+2]*xe.z)*Ve,kt=Ne+jt*.1,_t=c[$e]+Mt*.1,ut=Z[Ee+1]+ze[Ee+1]*.1;let Ft=0,bt=.35;for(let so=0;so<16;so++){const go=kt+je*bt,ln=_t+qe*bt*1,va=ut+Je*bt,Po=_e(go,ln);if(Ft=Math.max(Ft,St((Po-va)/(.18+.1*bt),0,1)),Ft>=1)break;bt*=1.3}ro[tt]=1-Ft}await O()}}const jo=new Float32Array(B*z);performance.now();const $o=A;{const ge=new o.Vector3,Pe=new o.Vector3,xe=new o.Vector3,Ce=!I,Ve=Ce?1:-1,_e=8,Fe=24,Ne=[];for(let qe=0;qe<_e;qe++){const Je=(qe+.5)*(Math.PI*2/_e);Ne.push([Math.cos(Je),Math.sin(Je)])}const je=Vo;for(let qe=0;qe<B;qe++){const Je=(qe-P)*N;i((Je%t+t)%t,ge,Pe,xe);for(let $e=0;$e<z;$e++){const tt=qe*z+$e,Ee=tt*3,jt=ze[Ee],Mt=Math.max(.05,ze[Ee+1]),kt=ze[Ee+2],_t=Z[Ee+1]+.05;let ut=0;for(const[Ft,bt]of Ne){const so=Pe.x*Ft+xe.x*Ve*bt,go=Pe.z*Ft+xe.z*Ve*bt,ln=Math.hypot(so,go)||1,va=-(jt*so+kt*go)/ln/Mt,Po=St(va/Math.sqrt(1+va*va),-.95,.95);let fn=Po,Ko=.35;for(;Ko<Fe;){const Ln=je(Je+Ft*Ko,c[$e]+bt*Ko);if(Ln>-1e8){const un=(Ln-_t)/Ko,os=un/Math.sqrt(1+un*un),as=1-Ko/Fe,Nn=Po+(os-Po)*as;Nn>fn&&(fn=Nn)}Ko*=1.32}ut+=St((fn-Po)/(1-Po),0,1)}jo[tt]=1-ut/_e}await O()}}k+=A-$o;const xt=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]],Qe=[[2,.9,2.6,.38],[6,.8,1.15,.5],[16,.7,.5,.62]],yt=(ge,Pe,xe,Ce)=>{let Ve=0,_e=0,Fe=0;for(const[Ne,je]of xt){const qe=ge-P+Ne*Ce,Je=Math.floor(qe/D),$e=qe-Je*D+P,tt=St(Pe+je*Ce,0,z-1),Ee=($e*z+tt)*3;Ve+=Z[Ee],_e+=Z[Ee+1],Fe+=Z[Ee+2]-Je*t}return Ve=Ve/8-Z[xe],_e=_e/8-Z[xe+1],Fe=Fe/8-Z[xe+2],Ve*ze[xe]+_e*ze[xe+1]+Fe*ze[xe+2]};for(let ge=0;ge<Le;ge++){const Pe=ge+P;let xe=0;for(let Ce=0;Ce<z;Ce++){const Ve=Pe*z+Ce,_e=Ve*3;let Fe=1;for(const[je,,qe,Je]of Qe)Fe*=St(1-yt(Pe,Ce,_e,je)*qe,Je,1.04);Fe=St(Fe,.24,1.06);const Ne=(ge*z+Ce)*3;if(at[Ne]=le[_e]*Fe,at[Ne+1]=le[_e+1]*Fe,at[Ne+2]=le[_e+2]*Fe,Ce>0){const je=(Pe*z+Ce-1)*3;xe+=Math.hypot(Z[_e]-Z[je],Z[_e+1]-Z[je+1],Z[_e+2]-Z[je+2])}Fo[(ge*z+Ce)*2]=ge*N/F,Fo[(ge*z+Ce)*2+1]=xe/F}await O()}return{NR:D,nc:z,ds:N,cols:c,pos:ht,nor:qt,uv:Fo,veg:Nt,soil:Gt,col:at,flip:I,sun:ro.slice(P*z,(P+Le)*z),sky:jo.slice(P*z,(P+Le)*z)}}function K(c,R,I,F=1){const{nc:W}=c,T=[];for(let ae=R;ae<I;ae+=F)T.push(ae);T.push(I);const D=T.length*W,N=new Float32Array(D*3),P=new Float32Array(D*3),B=new Float32Array(D*2),z=new Float32Array(D),X=new Float32Array(D*3),ce=new Float32Array(D),fe=new Float32Array(D);T.forEach((ae,ue)=>{const Me=ae*W,Z=ue*W;N.set(c.pos.subarray(Me*3,(Me+W)*3),Z*3),P.set(c.nor.subarray(Me*3,(Me+W)*3),Z*3),B.set(c.uv.subarray(Me*2,(Me+W)*2),Z*2),z.set(c.veg.subarray(Me,Me+W),Z),ce.set(c.sun.subarray(Me,Me+W),Z),fe.set(c.sky.subarray(Me,Me+W),Z),X.set(c.col.subarray(Me*3,(Me+W)*3),Z*3)});const le=new o.BufferGeometry;le.setAttribute("position",new o.BufferAttribute(N,3)),le.setAttribute("normal",new o.BufferAttribute(P,3)),le.setAttribute("uv",new o.BufferAttribute(B,2)),le.setAttribute("aVeg",new o.BufferAttribute(z,1)),le.setAttribute("aSun",new o.BufferAttribute(ce,1)),le.setAttribute("aSky",new o.BufferAttribute(fe,1)),le.setAttribute("color",new o.BufferAttribute(X,3));const Se=[];for(let ae=0;ae<T.length-1;ae++)for(let ue=0;ue<W-1;ue++){const Me=ae*W+ue,Z=ae*W+ue+1,ze=(ae+1)*W+ue,Le=(ae+1)*W+ue+1;c.flip?Se.push(Me,ze,Z,Z,ze,Le):Se.push(Me,Z,ze,Z,Le,ze)}return le.setIndex(Se),le.computeBoundingSphere(),le}new o.Vector3,new o.Vector3;const he=[0,0];function oe(c,R,I,F,W){const{nc:T,NR:D}=c;R=St(R,0,D-1e-4),I=St(I,0,T-1-1e-4);const N=Math.floor(R),P=Math.floor(I),B=R-N,z=I-P,X=[(1-B)*(1-z),(1-B)*z,B*(1-z),B*z],ce=[N*T+P,N*T+P+1,(N+1)*T+P,(N+1)*T+P+1];F.set(0,0,0),W.set(0,0,0);let fe=0,le=0,Se=0;for(let ae=0;ae<4;ae++){const ue=ce[ae];le+=c.uv[ue*2]*X[ae],Se+=c.uv[ue*2+1]*X[ae],F.x+=c.pos[ue*3]*X[ae],F.y+=c.pos[ue*3+1]*X[ae],F.z+=c.pos[ue*3+2]*X[ae],W.x+=c.nor[ue*3]*X[ae],W.y+=c.nor[ue*3+1]*X[ae],W.z+=c.nor[ue*3+2]*X[ae],fe+=c.veg[ue]*X[ae]}return W.normalize(),he[0]=le,he[1]=Se,fe}function re(c,R,I){const F=St(Math.round(R),0,c.NR),W=St(Math.floor(I),0,c.nc-2),T=(F*c.nc+W)*3,D=T+3;return Math.hypot(c.pos[D]-c.pos[T],c.pos[D+1]-c.pos[T+1],c.pos[D+2]-c.pos[T+2])||.3}const $=m([0,.05,.3,.45,.6,.75,.9],.9,320,u),G=m([1.55],1.9,60,x),J=await L({cols:$,base:g,flip:!0,uScale:6,seed:1,ramp:c=>Jt(.3,.9,c)}),de=await L({cols:G,base:d,flip:!1,uScale:6,seed:9,ramp:c=>Jt(1.6,2.5,c)}),ve=await Ps({L:t,SEA:a,ROAD:n,world:v,csmify:p,timeU:b,isMobile:f,DENS:U,sample:oe,rng:Yo,vn:q,breathe:O,SUN:M,aniso:h,copies:H,frame:i,houses:e.houses||[],grids:{m:J,s:de}}),Ue=Math.round(30/J.ds),ke=S;let Be=0;const We=[1,3,6],st=new o.MeshBasicMaterial({colorWrite:!1,depthWrite:!1}),Ze=[];for(const c of[J,de])for(let R=0;R<c.NR;R+=Ue){const I=Math.min(c.NR,R+Ue),F=We.map(W=>K(c,R,I,Math.min(W,I-R)));Be+=F[0].index.count/3,y.forEach(W=>{const T=F.map((P,B)=>{const z=new o.Mesh(P,ke);return z.renderOrder=1,z.position.z=-W*t,z.castShadow=!1,z.receiveShadow=!0,z.matrixAutoUpdate=!1,z.updateMatrix(),z.visible=B===0,v.add(z),z}),D=new o.Mesh(F[2],st);D.position.set(0,-.04,-W*t),D.castShadow=!0,D.receiveShadow=!1,D.matrixAutoUpdate=!1,D.updateMatrix(),v.add(D);const N=F[0].boundingSphere;Ze.push({m:T,proxy:D,c:N.center.clone().add(new o.Vector3(0,0,-W*t)),r:N.radius,lvl:0})}),await O()}const gt=[75,165],wt=24,ot=[];function Ro(c,R,I,F){ot.push({mesh:c,c:R.clone(),maxD:I,full:c.count??0,thin:F})}function fa(c){return St(Math.floor((-c%t+t)%t/wt),0,Math.ceil(t/wt)-1)}const oo=Math.ceil(t/wt),ho=c=>St(Math.floor((c%t+t)%t/wt),0,oo-1);function Yt(c,R,I,F=null,W=.1){const T=Yo(R),D=[],N=[],P=[],B=[],z=[],X=new o.Vector3(0,1,0);for(let fe=0;fe<c;fe++){const le=T()*Math.PI*2,Se=Math.sqrt(T())*.13,ae=Math.cos(le)*Se,ue=Math.sin(le)*Se,Me=T()<W,Z=Me?.5+T()*.3:.16+T()*.3,ze=Me?.006:.011+T()*.012,Le=T()*Math.PI*2,ht=new o.Vector3(Math.cos(Le),0,Math.sin(Le)),qt=new o.Vector3(ae+(T()-.5)*.08,0,ue+(T()-.5)*.08).normalize(),Nt=Me?.12:.18+T()*.42,Gt=new o.Vector3().crossVectors(ht,X).normalize();Gt.dot(qt)<0&&Gt.negate();const at=Gt.clone().multiplyScalar(.45).add(X).normalize(),Fo=[0,.55,1],ro=[1,.62,0],Vo=I>T(),jo=Vo?[.36,.35,.17]:[.12,.24,.07],$o=Vo?[.84,.78,.46]:[.46,.7,.24],xt=D.length/3;if(Fo.forEach((Qe,yt)=>{const ge=ae+qt.x*Nt*Z*Qe*Qe,Pe=ue+qt.z*Nt*Z*Qe*Qe,xe=Z*(Qe-.18*Nt*Qe*Qe),Ce=jo.map((Ve,_e)=>Ve+($o[_e]-Ve)*Math.pow(Qe,.8));if(yt<2){const Ve=ze*ro[yt]/2;D.push(ge-ht.x*Ve,xe,Pe-ht.z*Ve,ge+ht.x*Ve,xe,Pe+ht.z*Ve),N.push(at.x,at.y,at.z,at.x,at.y,at.z),P.push(...Ce,...Ce),B.push(Qe,Qe)}else D.push(ge,xe,Pe),N.push(at.x,at.y,at.z),P.push(...Ce),B.push(Qe)}),z.push(xt,xt+1,xt+2,xt+1,xt+3,xt+2,xt+2,xt+3,xt+4),F&&Me){const Qe=ae+qt.x*Nt*Z,yt=ue+qt.z*Nt*Z,ge=Z*(1-.18*Nt),Pe=.014+T()*.014,xe=F[Math.floor(T()*F.length)];for(let Ce=0;Ce<2;Ce++){const Ve=T()*Math.PI+Ce*Math.PI/2,_e=Math.cos(Ve)*Pe,Fe=Math.sin(Ve)*Pe,Ne=D.length/3;D.push(Qe-_e,ge-Pe*.6,yt-Fe,Qe+_e,ge-Pe*.6,yt+Fe,Qe-_e,ge+Pe*.6,yt-Fe,Qe+_e,ge+Pe*.6,yt+Fe);for(let je=0;je<4;je++)N.push(0,1,0),P.push(...xe),B.push(1);z.push(Ne,Ne+1,Ne+2,Ne+1,Ne+3,Ne+2)}}}const ce=new o.BufferGeometry;return ce.setAttribute("position",new o.Float32BufferAttribute(D,3)),ce.setAttribute("normal",new o.Float32BufferAttribute(N,3)),ce.setAttribute("color",new o.Float32BufferAttribute(P,3)),ce.setAttribute("aH",new o.Float32BufferAttribute(B,1)),ce.setIndex(z),ce}const lt=[Yt(13,3,.15),Yt(9,7,.4),Yt(10,21,.25,[[1,.78,.08],[1,.85,.15],[.95,.95,.9],[.62,.48,.85]],.4)],Lt=f?36:62,Xt=f?70:110,Zt=e.grassFadeU;Zt.value.set(Lt*.35,Lt);const ko={value:new o.Vector2(Xt*.55,Xt)},po=`
    float fdd = length(vViewPosition);
    float fdf = smoothstep(uFade.x, uFade.y, fdd);
    if (fdf > fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))))) discard;`,Qt=new o.MeshStandardMaterial({vertexColors:!0,side:o.DoubleSide,roughness:.82,metalness:0,envMapIntensity:.35});Qt.onBeforeCompile=c=>{c.uniforms.uTime=b,c.uniforms.uFade=Zt,c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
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
        transformed.z += cos(uTime * 1.7 + ip.z * 1.9) * 0.03 * aH * aH;`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
varying float vH;
uniform vec2 uFade;`).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
`+po).replace("#include <color_fragment>",`#include <color_fragment>
        diffuseColor.rgb *= 0.65 + 0.35 * vH;
        diffuseColor.rgb *= 1.0 + 0.25 * step(0.999, vH);`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
        reflectedLight.indirectDiffuse += diffuseColor.rgb * vec3(0.3, 0.42, 0.12) * vH;`)},p(Qt);const Ot=Array.from({length:oo},()=>[[],[],[]]),ft=new o.Vector3,ao=new o.Vector3,ua=new o.Quaternion,mo=new o.Vector3,qo=new o.Vector3(0,1,0),ha=new o.Vector3,da=new o.Vector3,rn=new o.Vector3,pa=new o.Vector3,Ta=lt.map(c=>{const R=c.attributes.position.array;let I=0;for(let F=0;F<R.length;F+=3)I=Math.max(I,Math.hypot(R[F],R[F+2]));return I}),Go=1.595,no={tried:0,onTurf:0,kept:0,wall:0,road:0};function vo(c,R,I,F,W){const T=Yo(F),{nc:D,NR:N,cols:P}=c,B=!W;for(let z=0;z<N;z++)for(let X=0;X<D-1;X++){const ce=P[X];if(ce<R||ce>I)continue;const fe=z*D+X,le=fe*3,Se=(fe+1)*3,ae=(fe+D)*3,ue=c.pos[Se]-c.pos[le],Me=c.pos[Se+1]-c.pos[le+1],Z=c.pos[Se+2]-c.pos[le+2],ze=c.pos[ae]-c.pos[le],Le=c.pos[ae+1]-c.pos[le+1],ht=c.pos[ae+2]-c.pos[le+2],qt=Math.hypot(Me*ht-Z*Le,Z*ze-ue*ht,ue*Le-Me*ze),Nt=(c.veg[fe]+c.veg[fe+1]+c.veg[fe+D]+c.veg[fe+D+1])/4;let Gt;W&&ce<.3?Gt=0:Gt=7*Jt(.22,.6,Nt);let at=qt*Gt*U,Fo=Math.floor(at)+(T()<at-Math.floor(at)?1:0);for(;Fo-- >0;){const ro=z+T(),Vo=X+T(),jo=oe(c,ro,Vo,ft,ao);if(ft.y<a+3)continue;no.tried++;const $o=Ts(he[0],he[1],jo);if($o<.03)continue;no.onTurf++;const xt=Jt(.03,.26,$o);if(T()>.3+.7*xt)continue;const Qe=T(),yt=Qe<.55?0:Qe<.86?1:2,ge=((W&&ce<.9?.45:.7)+T()*.65)*(.55+.45*xt);i(ro*c.ds,da,rn,pa);const Pe=(ft.x-da.x)*pa.x+(ft.z-da.z)*pa.z,xe=Ta[yt]*ge;if(B){if(Pe-n<Go+xe+.05){no.wall++;continue}}else if(-Pe-n<.05+xe*.85){no.road++;continue}ha.copy(qo).lerp(ao,.3).normalize(),ua.setFromUnitVectors(qo,ha);const Ce=new o.Quaternion().setFromAxisAngle(qo,T()*Math.PI*2);ua.multiply(Ce),mo.set(ge,ge*(.8+T()*.5),ge),ft.addScaledVector(ao,-.02);const Ve=new o.Matrix4().compose(ft,ua,mo),_e=ho(ro*c.ds),Fe=T(),Ne=yt===0?new o.Color(.85+Fe*.3,.9+Fe*.25,.8+Fe*.2):yt===1?new o.Color(1.05+Fe*.15,.95+Fe*.1,.8):new o.Color(.95+Fe*.1,1,.9);Ot[_e][yt].push([Ve,Ne,ro*c.ds]),no.kept++}}}vo(J,.3,30,11,!0),await O(),vo(de,1.55,30,12,!1),await O();function Ua(){const c={clumps:0,verts:0,violations:0,minGapSea:1/0,minGapMountain:1/0},R=new o.Vector3,I=new o.Vector3,F=new o.Vector3;for(const W of Ot)W.forEach((T,D)=>{const N=lt[D].attributes.position.array;for(const[P,,B]of T){const z=P.elements;i(B,R,I,F);const X=(z[12]-R.x)*F.x+(z[14]-R.z)*F.z;if(!(Math.abs(X)-n>3.5)){c.clumps++;for(let ce=0;ce<N.length;ce+=3){const fe=N[ce],le=N[ce+1],Se=N[ce+2],ae=z[0]*fe+z[4]*le+z[8]*Se+z[12],ue=z[1]*fe+z[5]*le+z[9]*Se+z[13],Me=z[2]*fe+z[6]*le+z[10]*Se+z[14],Z=(ae-R.x)*F.x+(Me-R.z)*F.z,ze=ue-R.y;if(c.verts++,Z>0){const Le=Z-n;(Le>1.165&&Le<1.595&&ze>.9&&ze<1||Le>1.2&&Le<1.56&&ze<.9&&ze>-2.6||Le>0&&Le<1.2&&ze<.15&&ze>-.5||Le<0&&ze<4.5)&&c.violations++,ze<1&&(c.minGapSea=Math.min(c.minGapSea,Le-Go))}else{const Le=-Z-n;Le<0&&ze<5&&c.violations++,c.minGapMountain=Math.min(c.minGapMountain,Le)}}}}});return c.minGapSea=+c.minGapSea.toFixed(3),c.minGapMountain=+c.minGapMountain.toFixed(3),c}function Da(c,R,I,F,W,T,D){if(!I.length)return;const N=Yo(I.length*13+F);for(let z=I.length-1;z>0;z--){const X=Math.floor(N()*(z+1));[I[z],I[X]]=[I[X],I[z]]}const P=new o.InstancedMesh(c,R,I.length);I.forEach(([z,X],ce)=>{P.setMatrixAt(ce,z),X&&P.setColorAt(ce,X)}),P.position.z=-F*t,P.castShadow=!1,P.receiveShadow=!0,P.matrixAutoUpdate=!1,P.updateMatrix(),P.computeBoundingSphere(),v.add(P);const B=P.boundingSphere.center.clone().applyMatrix4(P.matrix);Ro(P,B,W,T)}let ma=0;for(let c=0;c<oo;c++){for(let R=0;R<3;R++){ma+=Ot[c][R].length;for(const I of H)Da(lt[R],Qt,Ot[c][R].slice(),I,Lt,!0),await O()}await O()}const sn=(()=>{const I=document.createElement("canvas");I.width=I.height=512;const F=I.getContext("2d"),W=Yo(5);function T(N,P,B){F.save(),F.translate(N,P);const z=256*.42,X=B===0?[[0,1,.55],[-.95,.62,.42],[.95,.62,.42],[-1.6,.35,.3],[1.6,.35,.3]]:B===1?[[0,1,.6],[-.9,.62,.45],[.9,.62,.45]]:B===2?[[0,.95,.62]]:[[-.25,.9,.38],[.3,.75,.34]],ce=F.createLinearGradient(0,0,0,-z*1.9);ce.addColorStop(0,"#34501d"),ce.addColorStop(.6,"#4a6d2a"),ce.addColorStop(1,"#628b38"),F.fillStyle=ce,F.beginPath(),X.forEach(([fe,le,Se])=>{const ae=Math.cos(fe*.55),ue=Math.sin(fe*.55),Me=z*Se*.8,Z=-z*le;F.moveTo(Me*ae-Z*ue,Me*ue+Z*ae),F.ellipse(-Z*ue,Z*ae,Me,z*le,fe*.55,0,Math.PI*2)}),F.fill(),F.save(),F.clip(),F.strokeStyle="rgba(170,190,120,0.55)",F.lineWidth=2.2,X.forEach(([fe,le])=>{F.save(),F.rotate(fe*.55),F.beginPath(),F.moveTo(0,0),F.quadraticCurveTo(z*.08,-z*le,0,-z*le*1.75),F.stroke(),F.restore()});for(let fe=0;fe<40;fe++)F.fillStyle=`rgba(${W()<.5?"20,35,10":"120,140,70"},${.05+W()*.08})`,F.beginPath(),F.arc((W()-.5)*z*1.6,-W()*z*1.8,3+W()*9,0,6.3),F.fill();F.restore(),F.restore()}for(let N=0;N<4;N++)T(N%2*256+256/2,Math.floor(N/2)*256+256*.96,N);const D=new o.CanvasTexture(I);return D.colorSpace=o.SRGBColorSpace,D.anisotropy=h,D})(),cn=new o.PlaneGeometry(1,1).translate(0,.5,0),_o=new o.MeshStandardMaterial({map:sn,alphaTest:.5,alphaToCoverage:!f,side:o.DoubleSide,roughness:.48,metalness:0,envMapIntensity:.55});_o.onBeforeCompile=c=>{c.uniforms.uTime=b,c.uniforms.uFade=ko,c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 aCell;
uniform float uTime;`).replace("#include <uv_vertex>",`#include <uv_vertex>
vMapUv = vMapUv * 0.5 + aCell;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        #ifdef USE_INSTANCING
        vec3 lp = instanceMatrix[3].xyz;
        transformed.z += sin(uTime * 2.4 + lp.x * 3.1 + lp.z * 2.3 + lp.y * 1.7) * 0.07 * uv.y;
        #endif`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
uniform vec2 uFade;`).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
`+po).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
      reflectedLight.indirectDiffuse += diffuseColor.rgb * vec3(0.08, 0.1, 0.04);`)},p(_o);const w=new o.MeshStandardMaterial({color:3878946,roughness:.9,side:o.DoubleSide});p(w);const j=Array.from({length:oo},()=>({leaves:[],cells:[],stems:[]})),Y=new o.Vector3,V=new o.Vector3,E=new o.Vector3,ee=new o.Vector3,se=new o.Vector3(0,-1,0),ie=new o.Vector3,pe=new o.Matrix4;function we(c,R,I=1){if(c.length<3)return;const F=j[c.s!==void 0?ho(c.s):fa(c[0].p.z)],W=[];for(let T=0;T<c.length;T++){const{p:D,n:N}=c[T],P=c[Math.min(c.length-1,T+1)].p,B=c[Math.max(0,T-1)].p;Y.subVectors(P,B).normalize(),V.crossVectors(Y,N).normalize(),W.push([D.clone().addScaledVector(N,.012),V.clone(),N.clone()]);const z=1+(R()<.75?1:0)+(R()<.35?1:0);for(let X=0;X<z;X++){const ce=(.085+R()*.075)*I*(.8+.4*(1-T/c.length));ft.copy(D).addScaledVector(N,.015+R()*.05).addScaledVector(V,(R()-.5)*.16),E.copy(N).add(new o.Vector3(R()-.5,R()-.5+.25,R()-.5).multiplyScalar(.9)).normalize(),ee.copy(se).add(new o.Vector3(R()-.5,R()*.5,R()-.5).multiplyScalar(1.6)).addScaledVector(N,.6),ee.addScaledVector(E,-ee.dot(E)).normalize(),ie.crossVectors(ee,E).normalize(),pe.makeBasis(ie,ee,E).scale(mo.set(ce,ce,ce)).setPosition(ft);const fe=.95+R()*.55,le=R()<.07?new o.Color(1.35,1.2,.7):new o.Color(fe*(.92+R()*.1),fe,fe*(.85+R()*.15));F.leaves.push([pe.clone(),le]);const Se=R(),ae=Se<.45?0:Se<.8?1:Se<.92?2:3;F.cells.push(ae%2*.5,(1-Math.floor(ae/2))*.5)}}F.stems.push(W)}function me(c,R,I,F,W,T,D){const N=[];N.s=R*c.ds;let P=(D()-.5)*.5;for(let B=0;B<W;B+=.06){const z=oe(c,R,I,ft,ao);if(ft.y<a+1.5||(N.push({p:ft.clone(),n:ao.clone(),veg:z}),I+=F*.06/re(c,R,I),P+=(D()-.5)*.25,P*=.92,R+=P*.06/c.ds,I<0||I>c.nc-1.001||R<0||R>c.NR)||c.cols[Math.floor(I)]<T)break}return N}function ne(c,R,I){const F=St(Math.round(R),0,c.NR),W=c.pos[F*c.nc*3+1];for(let T=1;T<c.nc;T++)if(c.pos[(F*c.nc+T)*3+1]-W>I)return T;return c.nc-2}{const c=Yo(77),R=Math.round(72*U);for(let P=0;P<R;P++){const B=c()*J.NR,z=ne(J,B,2.5+c()*12),X=9+Math.floor(c()*10),ce=1.2+c()*2.6;for(let fe=0;fe<X;fe++){const le=me(J,B+(c()-.5)*ce/J.ds,z+(c()-.5)*4,-1,1.5+c()*7,1.15,c);we(le,c),await O()}await O()}const I=Math.round(24*U);for(let P=0;P<I;P++){const B=c()*de.NR,z=6+Math.floor(c()*7);for(let X=0;X<z;X++){const ce=me(de,B+(c()-.5)*2.4/de.ds,1+c()*2,1,2+c()*6,-1,c);we(ce,c)}}const F=new o.Vector3,W=new o.Vector3,T=new o.Vector3,D=new o.Vector3,N=new o.Vector3(0,1,0);for(let P=6;P<t;P+=10+c()*16){if(c()<.35)continue;const B=1+Math.floor(c()*3);for(let z=0;z<B;z++){let X=P+(c()-.5)*1.5;const ce=[],fe=c()<.55,le=(ue,Me,Z)=>{r(X,n+ue,Me,F),i(X,W,T,D);const ze=Z===0?N.clone():D.clone().multiplyScalar(Z);ce.push({p:F.clone(),n:ze})};let Se=(c()-.5)*.4;const ae=()=>{Se+=(c()-.5)*.2,Se*=.9,X+=Se*.06};for(let ue=-2.3+c()*1.5;ue<.9;ue+=.06)le(1.565,ue,1),ae();if(le(1.6,.95,1),fe){for(let ue=1.59;ue>1.17+(c()<.5?.2:0);ue-=.06)le(ue,1.008,0),ae();if(c()<.6)for(let ue=.98;ue>.55+c()*.3;ue-=.06)le(1.155,ue,-1),ae()}we(ce,c,.9)}}}let ye=0;for(let c=0;c<oo;c++){const R=j[c];if(!R.leaves.length)continue;ye+=R.leaves.length;const I=cn.clone();I.setAttribute("aCell",new o.InstancedBufferAttribute(new Float32Array(R.cells),2));for(const N of H)Da(I,_o,R.leaves.slice(),N,Xt,!1),await O();const F=[],W=[],T=[];R.stems.forEach(N=>{const P=F.length/3;N.forEach(([B,z,X])=>{F.push(B.x-z.x*.004,B.y-z.y*.004,B.z-z.z*.004,B.x+z.x*.004,B.y+z.y*.004,B.z+z.z*.004),W.push(X.x,X.y,X.z,X.x,X.y,X.z)});for(let B=0;B<N.length-1;B++){const z=P+B*2;T.push(z,z+1,z+2,z+1,z+3,z+2)}});const D=new o.BufferGeometry;D.setAttribute("position",new o.Float32BufferAttribute(F,3)),D.setAttribute("normal",new o.Float32BufferAttribute(W,3)),D.setIndex(T),D.computeBoundingSphere(),H.forEach(N=>{const P=new o.Mesh(D,w);P.position.z=-N*t,P.matrixAutoUpdate=!1,P.updateMatrix(),P.receiveShadow=!0,v.add(P),Ro(P,D.boundingSphere.center.clone().applyMatrix4(P.matrix),f?45:70,!1)}),await O()}let be=1;function Oe(c){const R=c.fade;c.m[R.from].material=ke,c.m[R.to].material=ke,c.m[R.from].visible=R.from===c.lvl,s.push(R.a,R.b),c.fade=null}function Ge(c){ve.update(c);for(const R of Ze){const I=c.distanceTo(R.c)-R.r*.6;let F=R.lvl;if(F>0&&I<gt[F-1]-12?F--:F<2&&I>gt[F]+12&&F++,F!==R.lvl||R.first===void 0){const W=R.lvl,T=R.first===void 0;if(R.first=!0,R.lvl=F,R.m.forEach((D,N)=>{D.visible=N===F,D.castShadow=N===F&&F===2}),R.proxy.visible=F!==2,!T&&W!==F&&s.length>=2&&!R.fade){const D=s.pop(),N=s.pop();D.userData.tf.value=0,D.userData.td.value=0,N.userData.tf.value=0,N.userData.td.value=1,R.m[W].material=D,R.m[W].visible=!0,R.m[F].material=N,R.fade={from:W,to:F,a:D,b:N,t0:performance.now()}}else R.fade&&Oe(R)}if(R.fade){const W=(performance.now()-R.fade.t0)/450;W>=1?Oe(R):(R.fade.a.userData.tf.value=W,R.fade.b.userData.tf.value=W)}}for(const R of ot){const I=c.distanceTo(R.c)-(R.mesh.geometry.boundingSphere,0),F=R.maxD*be,W=I<F+34;R.mesh.visible=W,W&&R.thin&&(R.mesh.count=Math.max(1,Math.round(R.full*(1-.6*Jt(.55,1.05,I/F)))))}}return{update:Ge,tiles:ot,terrain:Ze,setScale(c){be=c,ve.setScale(c),Zt.value.set(Lt*.35*c,Lt*c),ko.value.set(Xt*.55*c,Xt*c)},showAll(){ve.showAll();for(const c of ot)c.mesh.visible=!0,c.thin&&(c.mesh.count=c.full);for(const c of Ze)c.m.forEach(R=>R.visible=!0),c.proxy.visible=!0,c.first=void 0;Ze[0]&&s.length&&(Ze[0].m[1].material=s[0])},endShowAll(){Ze[0]&&(Ze[0].m[1].material=ke)},flora:ve,checkGrass:Ua,checkAll(){return{flora:ve.checkWall(),grass:Ua()}},stats:{flora:ve.stats,grassStat:no,perTile:Ot.map(c=>c.map(R=>R.length)),wallMs:Math.round(performance.now()-l),busyMs:Math.round(A),skyMs:Math.round(k),terrainTris:Be,grass:ma,leaves:ye,cols:[$.length,G.length]}}}const Ls=e=>{let t=e;return()=>(t=t*16807%2147483647)/2147483647};async function Ns(e,t){const n=()=>{const l=document.createElement("canvas");return l.width=l.height=1024,l},r=n(),i=n(),u=r.getContext("2d"),x=i.getContext("2d",{willReadFrequently:!0}),g=Ls(41);u.fillStyle="#ffffff",u.fillRect(0,0,1024,1024),x.fillStyle="rgb(128,128,128)",x.fillRect(0,0,1024,1024);const d=(l,A,k,_,O,q)=>{O&&(u.fillStyle=O,u.fillRect(l,A,k,_)),q!=null&&(x.fillStyle=`rgb(${q},${q},${q})`,x.fillRect(l,A,k,_))},f=(l,A,k,_,O,q)=>{const te=k/2,Q=m=>{m.beginPath(),m.moveTo(l-te,_),m.lineTo(l-te,A+te),m.arc(l,A+te,te,Math.PI,0),m.lineTo(l+te,_),m.closePath()};O&&(Q(u),u.fillStyle=O,u.fill()),q!=null&&(Q(x),x.fillStyle=`rgb(${q},${q},${q})`,x.fill())},v=["#2e5b45","#3b6b57","#5a7f8a","#6b4a35"],p="#efe8d8",b=512;for(let l=0;l<2;l++){const A=l*b;d(0,A+478,1024,22,p,175),d(0,A+500,1024,6,"rgba(0,0,0,0.22)",90);for(let k=0;k<2;k++){const _=256+k*512,O=(l+k)%2===0,q=(l*2+k)%3!==1,te=v[Math.floor(g()*v.length)],Q=A+96,m=A+372,L=128;if(q?f(_,Q-30,L+60,m+6,"rgba(0,0,0,0.14)",null):d(_-L/2-30,Q-28,L+60,m-Q+34,"rgba(0,0,0,0.14)",null),q?f(_,Q-24,L+48,m+4,p,205):d(_-L/2-24,Q-22,L+48,m-Q+26,p,205),q?f(_,Q,L,m,"#15171b",28):d(_-L/2,Q,L,m-Q,"#15171b",28),O){d(_-L/2+6,Q+70,18,m-Q-76,"rgba(235,228,214,0.55)",60),d(_-2,Q,4,m-Q,"#2a2c30",70);for(const K of[-1,1]){const he=K<0?_-L/2-62:_+L/2+2;d(he,Q+(q?24:0),60,m-Q-(q?24:0),te,150);for(let oe=14;oe<m-Q-16;oe+=24)d(he+4,Q+(q?24:0)+oe,52,9,"rgba(0,0,0,0.28)",112),d(he+4,Q+(q?24:0)+oe+9,52,6,"rgba(255,255,255,0.10)",165);d(he-3,Q+(q?24:0),3,m-Q-(q?24:0),"rgba(0,0,0,0.3)",90)}}else{const K=q?Q+10:Q;for(const he of[-1,1]){const oe=he<0?_-L/2:_;d(oe+2,K,L/2-4,m-K,te,150);for(let re=8;re<m-K-8;re+=24)d(oe+5,K+re,L/2-10,9,"rgba(0,0,0,0.3)",112),d(oe+5,K+re+9,L/2-10,6,"rgba(255,255,255,0.10)",165)}d(_-2,K,4,m-K,"rgba(0,0,0,0.35)",80)}if(d(_-L/2-36,m+4,L+72,22,p,225),d(_-L/2-30,m+26,L+60,16,"rgba(0,0,0,0.20)",100),l===0&&k===1){d(_-L/2-56,m+38,L+112,14,p,230),d(_-L/2-52,m+52,L+104,18,"rgba(0,0,0,0.25)",95);const K=m+38-112;d(_-L/2-52,K,L+104,7,"#1c1c1e",245);for(let he=-L/2-46;he<=L/2+46;he+=34)d(_+he,K,9,112,"#1c1c1e",240);d(_-L/2-52,K+54,L+104,4,"#1c1c1e",238),d(_-L/2-52,K+8,L+104,104,"rgba(0,0,0,0.10)",null)}}}const S=u.createLinearGradient(0,940,0,1024);S.addColorStop(0,"rgba(0,0,0,0)"),S.addColorStop(1,"rgba(60,50,40,0.20)"),u.fillStyle=S,u.fillRect(0,940,1024,84);for(let l=0;l<40;l++)u.fillStyle=`rgba(70,60,50,${.025+g()*.05})`,u.fillRect(g()*1024,g()*600,3+g()*12,120+g()*380);await t();const s=x.getImageData(0,0,1024,1024).data;await t();const h=new Float32Array(1024*1024);for(let l=0;l<1024*1024;l++)h[l]=s[l*4]/255;const M=n(),C=M.getContext("2d"),U=C.createImageData(1024,1024),H=2.2;for(let l=0;l<1024;l++){(l&15)===0&&await t();const A=(l-1+1024)%1024*1024,k=(l+1)%1024*1024,_=l*1024;for(let O=0;O<1024;O++){const q=(O-1+1024)%1024,te=(O+1)%1024,Q=h[_+te]-h[_+q],m=h[k+O]-h[A+O];let L=-Q*H,K=m*H,he=1;const oe=Math.hypot(L,K,he),re=(_+O)*4;U.data[re]=(L/oe*.5+.5)*255,U.data[re+1]=(K/oe*.5+.5)*255,U.data[re+2]=(he/oe*.5+.5)*255,U.data[re+3]=255}}C.putImageData(U,0,0);const y=(l,A)=>{const k=new o.CanvasTexture(l);return k.colorSpace=A?o.SRGBColorSpace:o.NoColorSpace,k.wrapS=k.wrapT=o.RepeatWrapping,k.anisotropy=e,k};return{map:y(r,!0),normal:y(M,!1)}}function Hs(){const e=[],t=[],a=[],n=[],r=(d,f,v)=>{const p=e.length/3;for(const b of d)v?(e.push(b[0]*.5,1,b[1]*.5),a.push(b[0],b[1],b[2])):(e.push(b[0],b[1],b[2]),a.push(0,0,-1)),t.push(f[0],f[1],f[2]);n.push(p,p+1,p+2,p,p+2,p+3)};[[[[-.5,0,.5],[.5,0,.5],[.5,1,.5],[-.5,1,.5]],[0,0,1]],[[[.5,0,-.5],[-.5,0,-.5],[-.5,1,-.5],[.5,1,-.5]],[0,0,-1]],[[[.5,0,.5],[.5,0,-.5],[.5,1,-.5],[.5,1,.5]],[1,0,0]],[[[-.5,0,-.5],[-.5,0,.5],[-.5,1,.5],[-.5,1,-.5]],[-1,0,0]]].forEach(([d,f])=>r(d,f,!1));const u=n.length;[[[[-1,1,0],[1,1,0],[1,1,1],[-1,1,1]],[0,0,1]],[[[1,-1,0],[-1,-1,0],[-1,-1,1],[1,-1,1]],[0,0,-1]],[[[1,1,0],[1,-1,0],[1,-1,1],[1,1,1]],[1,0,0]],[[[-1,-1,0],[-1,1,0],[-1,1,1],[-1,-1,1]],[-1,0,0]]].forEach(([d,f])=>r(d,f,!0));const g=new o.BufferGeometry;return g.setAttribute("position",new o.Float32BufferAttribute(e,3)),g.setAttribute("normal",new o.Float32BufferAttribute(t,3)),g.setAttribute("aRoof",new o.Float32BufferAttribute(a,3)),g.setIndex(n),g.addGroup(0,u,0),g.addGroup(u,n.length-u,1),g.computeBoundingSphere(),g.boundingSphere.radius+=2,g}const Bs=`
attribute vec3 aRoof;
varying float vSeed;
varying float vHy;
varying float vTop;
varying vec3 vRoofUV;
varying float vFlat;`,Es=`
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
vRoofUV = vec3(0.0);`,Is=`
if (isRoofV) objectNormal = normalize(vec3(normal.x * sinA, cosA, normal.z * sinA)) * isc;`,Ws=`
if (isRoofV) {
  vec2 eave = (hf + eaveOut) * aRoof.xy;
  vec2 ridge = (hf - mm) * aRoof.xy;
  vec2 xz = mix(eave, ridge, aRoof.z);
  transformed.xz = xz / isc.xz;
  transformed.y = 1.0 + (mm * tanP * aRoof.z) / isc.y;
  bool alongX = abs(normal.z) > abs(normal.x);
  vRoofUV = vec3(alongX ? xz.x : xz.y, aRoof.z * mm / max(cosA, 0.2) + (1.0 - aRoof.z) * 0.0, 1.0);
}`;function Gn(e){e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
`+Bs).replace("#include <uv_vertex>",`#include <uv_vertex>
`+Es).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
`+Is).replace("#include <begin_vertex>",`#include <begin_vertex>
`+Ws)}const jn=`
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
}`;async function Os({aniso:e,plastN:t,breathe:a=async()=>{}}){const{map:n,normal:r}=await Ns(e,a),i=new o.MeshStandardMaterial({map:n,normalMap:r,normalScale:new o.Vector2(1.5,1.5),roughness:.92,envMapIntensity:.3});i.onBeforeCompile=x=>{x.uniforms.tStucco={value:t},Gn(x),x.fragmentShader=x.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D tStucco;
`+jn).replace("#include <map_fragment>",`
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
        normal = normalize(tbn * normalize(mapN));`)},i.customProgramCacheKey=()=>"villaWall";const u=new o.MeshStandardMaterial({color:16777215,roughness:.78,envMapIntensity:.3});return u.onBeforeCompile=x=>{Gn(x),x.fragmentShader=x.fragmentShader.replace("#include <common>",`#include <common>
`+jn).replace("#include <color_fragment>",`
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
        }`)},u.customProgramCacheKey=()=>"villaRoof",{geo:Hs(),mat:[i,u]}}const qs=e=>{let t=(e>>>0)%2147483647||1;return()=>(t=t*16807%2147483647)/2147483647},Xo=(e,t,a)=>{const n=Math.min(1,Math.max(0,(a-e)/(t-e)));return n*n*(3-2*n)},Gs=(e,t,a)=>[e[0]+(t[0]-e[0])*a,e[1]+(t[1]-e[1])*a,e[2]+(t[2]-e[2])*a],Ie=(e,t)=>[e[0]*t,e[1]*t,e[2]*t];class $n{constructor(t){this.p=[],this.n=[],this.u=[],this.c=[],this.i=[],this.us=t}geometry(){const t=new o.BufferGeometry;return t.setAttribute("position",new o.Float32BufferAttribute(this.p,3)),t.setAttribute("normal",new o.Float32BufferAttribute(this.n,3)),t.setAttribute("uv",new o.Float32BufferAttribute(this.u,2)),t.setAttribute("color",new o.Float32BufferAttribute(this.c,3)),t.setIndex(this.i.length>65e3?new o.Uint32BufferAttribute(this.i,1):new o.Uint16BufferAttribute(this.i,1)),t.computeBoundingSphere(),t}}const wr=(e,t,a,n)=>[e.x+t*e.c+n*e.s,e.y+a,e.z-t*e.s+n*e.c],xr=(e,t,a,n)=>[t*e.c+n*e.s,a,-t*e.s+n*e.c];function pt(e,t,a,n,r){let i=a,u=Array.isArray(r[0])?r:[r,r,r,r];const x=[i[1][0]-i[0][0],i[1][1]-i[0][1],i[1][2]-i[0][2]],g=[i[2][0]-i[0][0],i[2][1]-i[0][1],i[2][2]-i[0][2]],d=[x[1]*g[2]-x[2]*g[1],x[2]*g[0]-x[0]*g[2],x[0]*g[1]-x[1]*g[0]];d[0]*n[0]+d[1]*n[1]+d[2]*n[2]<0&&(i=[i[0],i[3],i[2],i[1]],u=[u[0],u[3],u[2],u[1]]);const f=e.p.length/3,v=xr(t,n[0],n[1],n[2]),p=Math.abs(n[0]),b=Math.abs(n[1]),S=Math.abs(n[2]);for(let s=0;s<4;s++){const h=i[s];e.p.push(...wr(t,h[0],h[1],h[2])),e.n.push(...v);const M=b>p&&b>S?[h[0],h[2]]:p>S?[h[2],h[1]]:[h[0],h[1]];e.u.push(M[0]/e.us,M[1]/e.us),e.c.push(...u[s])}e.i.push(f,f+1,f+2,f,f+2,f+3)}function Ha(e,t,a,n,r,i,u,x,g,d=63){const f=i/2,v=u/2,p=x/2,b=a-f,S=a+f,s=n-v,h=n+v,M=r-p,C=r+p;d&1&&pt(e,t,[[S,s,M],[S,h,M],[S,h,C],[S,s,C]],[1,0,0],Ie(g,.88)),d&2&&pt(e,t,[[b,s,M],[b,h,M],[b,h,C],[b,s,C]],[-1,0,0],Ie(g,.84)),d&4&&pt(e,t,[[b,h,M],[S,h,M],[S,h,C],[b,h,C]],[0,1,0],g),d&8&&pt(e,t,[[b,s,M],[S,s,M],[S,s,C],[b,s,C]],[0,-1,0],Ie(g,.5)),d&16&&pt(e,t,[[b,s,C],[S,s,C],[S,h,C],[b,h,C]],[0,0,1],Ie(g,.95)),d&32&&pt(e,t,[[b,s,M],[S,s,M],[S,h,M],[b,h,M]],[0,0,-1],Ie(g,.9))}const js=e=>[0,1,2.5,e-1.1,e];function $s(e,t,a){const n=qs(a.seed*7919+13),{w:r,dep:i,ht:u,plinth:x,tint:g}=a,d={x:a.x,y:a.y,z:a.z,c:Math.cos(a.yaw),s:Math.sin(a.yaw)},f=Math.max(2,Math.round(u/2.8)),v=u/f,p=[.86,.82,.72],b=[.05,.05,.055],S=[.022,.028,.038],s=[.86,.84,.78],h=[[.14,.33,.24],[.18,.38,.3],[.28,.42,.5],[.34,.2,.12],[.12,.27,.2]],M=h[Math.floor(n()*h.length)],C=l=>Ie(g,(.62+.38*Xo(0,2.6,l))*(1-.2*Xo(u-1.2,u,l)));{const l=r/2+.3,A=i/2+.3,k=L=>Ie(Gs([.66,.62,.54],[.8,.76,.67],Xo(-x,0,L)),(.5+.5*Xo(-x,-x+3.5,L))*(.72+.28*Xo(0,-1,L))),_=[-x,-x+1.2,-x+3.5,Math.min(-1.3,-x+7),-1,0].filter((L,K,he)=>K===0||L>he[K-1]+.05),O=(L,K,he,oe,re)=>{for(let $=0;$+1<_.length;$++){const G=re==="z"?[[K,_[$],oe],[he,_[$],oe],[he,_[$+1],oe],[K,_[$+1],oe]]:[[oe,_[$],K],[oe,_[$],he],[oe,_[$+1],he],[oe,_[$+1],K]];pt(t,d,G,L,[k(_[$]),k(_[$]),k(_[$+1]),k(_[$+1])])}};O([0,0,1],-l,l,A,"z"),O([0,0,-1],-l,l,-A,"z"),O([1,0,0],-A,A,l,"x"),O([-1,0,0],-A,A,-l,"x"),Ha(t,d,0,-.11,0,l*2+.26,.22,A*2+.26,[.88,.85,.77],55);const q=(L,K,he,oe)=>{const re=L-he/2,$=L+he/2,G=K-oe/2,J=K+oe/2,de=[[re,J,$,J,[0,0,1]],[re,G,$,G,[0,0,-1]],[$,G,$,J,[1,0,0]],[re,G,re,J,[-1,0,0]]];for(const[ve,Ue,ke,Be,We]of de)for(let st=0;st+1<_.length;st++){const Ze=Ie(k(_[st]),1.1),gt=Ie(k(_[st+1]),1.1);pt(t,d,[[ve,_[st],Ue],[ke,_[st],Be],[ke,_[st+1],Be],[ve,_[st+1],Ue]],We,[Ze,Ze,gt,gt])}},te=Math.max(2,Math.round(r/2.9)+1),Q=[];for(let L=0;L<te;L++){const K=-l+.25+(2*l-.5)*L/(te-1);Q.push(K),q(K,A+.11,.5,.22)}const m=Math.max(2,Math.round(i/2.9)+1);for(let L=0;L<m;L++){const K=-A+.25+(2*A-.5)*L/(m-1);q(l+.11,K,.22,.5),q(-l-.11,K,.22,.5)}for(let L=0;L+1<Q.length;L++){const K=Q[L+1]-Q[L]-.5,he=Math.min(K-.5,2.1);if(he<.8)continue;const oe=(Q[L]+Q[L+1])/2;for(let re=0;;re++){const $=-.75-re*3.5,G=$-2.7;if(G<-x+.9)break;const J=he/2,de=$-J,ve=A+.015,Ue=Be=>Ie([.2,.185,.165],.6+.4*Xo(G,$,Be));pt(t,d,[[oe-J,G,ve],[oe+J,G,ve],[oe+J,de,ve],[oe-J,de,ve]],[0,0,1],[Ue(G),Ue(G),Ue(de),Ue(de)]);const ke=8;for(let Be=0;Be<ke;Be++){const We=Math.PI*Be/ke,st=Math.PI*(Be+1)/ke,Ze=t.p.length/3,gt=[[oe,de,ve],[oe+Math.cos(We)*J,de+Math.sin(We)*J,ve],[oe+Math.cos(st)*J,de+Math.sin(st)*J,ve]],wt=xr(d,0,0,1);for(const ot of gt)t.p.push(...wr(d,ot[0],ot[1],ot[2])),t.n.push(...wt),t.u.push(ot[0]/t.us,ot[1]/t.us),t.c.push(...Ue(ot[1]));t.i.push(Ze,Ze+1,Ze+2)}Ha(t,d,oe-J-.05,(G+de)/2,ve+.03,.1,de-G,.06,[.8,.77,.69],23),Ha(t,d,oe+J+.05,(G+de)/2,ve+.03,.1,de-G,.06,[.8,.77,.69],23)}}}const U=[{name:"front",O:[0,0,i/2],U:[1,0,0],N:[0,0,1],W:r},{name:"back",O:[0,0,-i/2],U:[-1,0,0],N:[0,0,-1],W:r},{name:"right",O:[r/2,0,0],U:[0,0,-1],N:[1,0,0],W:i},{name:"left",O:[-r/2,0,0],U:[0,0,1],N:[-1,0,0],W:i}],H=(l,A,k,_)=>[l.O[0]+l.U[0]*A+l.N[0]*_,k,l.O[2]+l.U[2]*A+l.N[2]*_],y=(l,A,k,_,O,q,te,Q,m,L=63)=>{const K=H(A,k,_,O);Ha(l,d,K[0],K[1],K[2],Math.abs(A.U[0])*q+Math.abs(A.N[0])*Q,te,Math.abs(A.U[2])*q+Math.abs(A.N[2])*Q,m,L)};for(const l of U){const A=[],k=Math.max(1,Math.round((l.W-(l.name==="front"?1:1.4))/(l.name==="front"?3:3.3))),_=l.W/k,O=Math.floor(n()*k);for(let m=0;m<k;m++){const L=-l.W/2+_*(m+.5);for(let K=0;K<f;K++){if(l.name==="back"&&(K<f-1||n()<.4)||(l.name==="left"||l.name==="right")&&K===0&&n()<.5)continue;const he=l.name==="front",oe=he&&(K===0&&m===O||K>0&&n()<.42),re=he&&oe&&K>0,$=Math.min(oe?1.15:1,_*.42),G=K*v+(oe?.04:.28*v),J=oe?v*.78:v*.56;A.push({u0:L-$/2,u1:L+$/2,y0:G,y1:G+J,u:L,ww:$,wh:J,door:oe,bal:re,fl:K})}}const q=new Set([-l.W/2,l.W/2]);A.forEach(m=>{q.add(m.u0),q.add(m.u1)});const te=[...q].sort((m,L)=>m-L),Q=(m,L,K,he)=>{const oe=[K,...js(u).filter(re=>re>K+.001&&re<he-.001),he];for(let re=0;re+1<oe.length;re++){const $=oe[re],G=oe[re+1],J=C($),de=C(G);pt(e,d,[H(l,m,$,0),H(l,L,$,0),H(l,L,G,0),H(l,m,G,0)],l.N,[J,J,de,de])}};for(let m=0;m+1<te.length;m++){const L=te[m],K=te[m+1];if(K-L<1e-4)continue;const he=A.filter(re=>re.u0<=L+1e-5&&re.u1>=K-1e-5).sort((re,$)=>re.y0-$.y0);let oe=0;for(const re of he)re.y0>oe+1e-4&&Q(L,K,oe,re.y0),oe=re.y1;u>oe+1e-4&&Q(L,K,oe,u)}for(let m=1;m<f;m++)y(e,l,0,m*v,.05,l.W+.14,.14,.12,Ie(p,.96));y(e,l,0,u-.12,.12,l.W+.3,.24,.26,p);for(const m of A){const L=C(m.y0+m.wh*.5),K=Ie(L,.6);pt(e,d,[H(l,m.u0,m.y0,0),H(l,m.u0,m.y1,0),H(l,m.u0,m.y1,-.3),H(l,m.u0,m.y0,-.3)],l.U,[K,K,Ie(K,.6),Ie(K,.6)]),pt(e,d,[H(l,m.u1,m.y0,0),H(l,m.u1,m.y1,0),H(l,m.u1,m.y1,-.3),H(l,m.u1,m.y0,-.3)],[-l.U[0],0,-l.U[2]],[K,K,Ie(K,.6),Ie(K,.6)]),pt(e,d,[H(l,m.u0,m.y1,0),H(l,m.u1,m.y1,0),H(l,m.u1,m.y1,-.3),H(l,m.u0,m.y1,-.3)],[0,-1,0],Ie(L,.42)),pt(e,d,[H(l,m.u0,m.y0,0),H(l,m.u1,m.y0,0),H(l,m.u1,m.y0,-.3),H(l,m.u0,m.y0,-.3)],[0,1,0],Ie(p,.8)),pt(e,d,[H(l,m.u0,m.y0,-.3),H(l,m.u1,m.y0,-.3),H(l,m.u1,m.y1,-.3),H(l,m.u0,m.y1,-.3)],l.N,S);const he=-.3+.07,oe=.05;y(e,l,m.u,m.y1-oe/2,he,m.ww,oe,.06,s),y(e,l,m.u,m.y0+oe/2,he,m.ww,oe,.06,s),y(e,l,m.u0+oe/2,(m.y0+m.y1)/2,he,oe,m.wh,.06,s),y(e,l,m.u1-oe/2,(m.y0+m.y1)/2,he,oe,m.wh,.06,s),y(e,l,m.u,(m.y0+m.y1)/2,he,.04,m.wh,.06,s),m.door||y(e,l,m.u,m.y0+m.wh*.62,he,m.ww,.035,.06,s),y(e,l,m.u,m.y0-.05,.13,m.ww+.4,.1,.3,Ie(p,.95)),y(e,l,m.u,m.y1+.09,.05,m.ww+.32,.17,.14,Ie(p,.95)),m.door||(y(e,l,m.u0-.08,(m.y0+m.y1)/2,.03,.12,m.wh+.1,.07,Ie(p,.92)),y(e,l,m.u1+.08,(m.y0+m.y1)/2,.03,.12,m.wh+.1,.07,Ie(p,.92)));const re=.82+.2*n(),$=Ie(M,re),G=(J,de,ve,Ue,ke)=>{for(let We=0;We<5;We++)y(e,l,J,ve+Ue*(We+.5)/5,ke,de-.1,.04,.025,Ie($,.72),55)};if(n()<.8){const J=m.ww/2+.03;for(const de of[-1,1]){const ve=m.u+de*(m.ww/2+.05+J/2);y(e,l,ve,(m.y0+m.y1)/2,.04,J,m.wh,.05,$),G(ve,J,m.y0,m.wh,.075)}}else{const J=m.ww/2;for(const de of[-1,1]){const ve=m.u+de*J/2;y(e,l,ve,(m.y0+m.y1)/2,.05,J-.01,m.wh,.05,$),G(ve,J,m.y0,m.wh,.085)}}if(m.bal){const J=m.ww+1,de=.9,ve=m.fl*v;y(e,l,m.u,ve-.07,de/2,J,.14,de,p);for(const ke of[-1,1])y(e,l,m.u+ke*(J/2-.2),ve-.38,.28,.14,.42,.5,Ie(p,.85));y(e,l,m.u,ve+1,de-.04,J-.04,.05,.05,b),y(e,l,m.u,ve+.12,de-.04,J-.04,.04,.05,b);const Ue=Math.round(J/.14);for(let ke=0;ke<=Ue;ke++)y(e,l,m.u-J/2+.03+(J-.06)*ke/Ue,ve+.57,de-.04,.025,.9,.025,b,51);for(const ke of[-1,1]){const Be=m.u+ke*(J/2-.03);y(e,l,Be,ve+1,de/2,.05,.05,de-.04,b),y(e,l,Be,ve+.12,de/2,.05,.04,de-.04,b);for(let We=1;We<6;We++)y(e,l,Be,ve+.57,(de-.04)*We/6,.025,.9,.025,b,51)}}}}}function Ks(e){const t=new $n(2.2),a=new $n(3);return e.forEach(n=>$s(t,a,n)),{plaster:t.geometry(),stone:a.geometry()}}const vt=()=>qa();let yr=performance.now();const Pt=()=>performance.now()-yr>zn(),Tt=async()=>{await An(),yr=performance.now()},Ys=new URL(["..","public",""].join("/"),import.meta.url).href,Mr=new URL([".","layout.json"].join("/"),import.meta.url).href,ra=e=>Ys+e;matchMedia("(prefers-reduced-motion: reduce)").matches;const Ga=matchMedia("(max-width: 720px)").matches||/Mobi|Android/i.test(navigator.userAgent),it=360,Ut=Math.PI*2/it,Et=3.6,Zo=1.75,Wt=-46,Kn=12,Xs=e=>20*Math.sin(Ut*e)+6*Math.sin(2*Ut*e+.8),ja=e=>20*Ut*Math.cos(Ut*e)+12*Ut*Math.cos(2*Ut*e+.8),br=e=>2.2*Math.sin(Ut*e+1.2),Zs=e=>2.2*Ut*Math.cos(Ut*e+1.2),Rn=new o.Vector3,So=new o.Vector3;function Aa(e,t,a,n){t.set(Xs(e),br(e),-e),a.set(ja(e),Zs(e),-1).normalize(),n.set(1,0,ja(e)).normalize()}const $a=new o.Vector3;function Dt(e,t,a,n){Aa(e,$a,Rn,So);const r=o.MathUtils.clamp(t,-Kn,Kn);return n.copy($a).addScaledVector(So,r),n.x+=t-r,n.y+=a,n}function Ca(e,t=6,a=3){let n=e*9973+1;const r=()=>(n=n*16807%2147483647)/2147483647,i=[];let u=a,x=1,g=0;for(let d=0;d<t;d++){const f=Math.max(1,Math.round(u));i.push([f*Ut,f*Ut*(.5+r())*(r()<.5?-1:1),r()*6.283,x]),g+=x,u*=1.93,x*=.56}return(d,f)=>{let v=0;for(const[p,b,S,s]of i)v+=s*Math.sin(p*d+b*f+S);return v/g}}const Qs=Ca(1,5,2),Sr=Ca(2,6,5),Ra=Ca(3,6,9),Qa=Ca(4,5,4),ya=Ca(5,4,3);function Ma(e,t){if(t<=0)return 0;if(t<=.05)return .14;if(t<=.9)return .14+(t-.05)*.25;const a=t-.9,n=1+.28*Qs(e,0);let r=a<7?a*2.1:a<40?14.7+(a-7)*1.15:52.65+(a-40)*.75;r=.35+r*n;const i=Math.min(1,a/2.5);return r+=i*(Sr(e,t*.6)*5.5+Ra(e,t*1.3)*2.2+ya(e*1,t*2.1)*.8)*Math.min(1,.35+a/8),r}function zr(e,t){if(t<.3)return 0;const a=(Ma(e,t+.8)-Ma(e,t-.8))/1.6,n=Qa(e,t*.5),r=.6*(1-o.MathUtils.smoothstep(t,1,5)),i=o.MathUtils.smoothstep,u=o.MathUtils.clamp((2.6-a)*.45+n*1.25+-.27+r-.5*i(t,10,34),0,1);return Math.max(u,.95*(1-i(t,1.6,3.6)))*i(t,.3,.55)}function Ar(e,t){const a=zr(e,t);if(a<=0)return 0;const n=o.MathUtils.smoothstep,r=.95*(1-n(t,1.6,3.6))*n(t,.3,.55),i=n(.5+.95*Qa(e+23,t*.65)+.25*ya(e+7,t*1.7),.42,.8),u=a*(.2+.8*i)*(1-.45*n(t,30,120));return Math.max(r*(.78+.22*ya(e*3+4,t*1.3)),u)}const Cr=e=>15+5*Math.sin(3*Ut*e+.3)+3*Math.sin(7*Ut*e+2),Rr=(e,t)=>Ra(e+5,t*.7)*Math.min(1.4,Math.max(0,t-2)*.25),kr=e=>Wt-br(e);function Ht(e,t){if(t<=1.9)return .1;const a=kr(e),n=Cr(e),r=(t-1.9)/(n-1.9);let i=r<=1?a*Math.pow(r,1.45):a-(t-n)*1.4;const u=o.MathUtils.smoothstep(i-a,2,12);return i+=u*Math.min(1,(t-1.9)/3)*(Sr(e+77,t*.5)*2.4+Ra(e+31,t)*.9),i}function _r(e,t){const a=Ht(e,t);return o.MathUtils.clamp((a+26)/18+Qa(e+50,t*.4)*.7-.05,0,1)}function Fr(e,t){const a=_r(e,t),n=o.MathUtils.smoothstep;return a*(.2+.8*n(.5+.95*Qa(e+61,t*.5),.5,.84))}const kn=document.createElement("canvas");kn.className="coast-gl";kn.setAttribute("aria-hidden","true");const De=new o.WebGLRenderer({canvas:kn,antialias:!1,powerPreference:"high-performance"});De.outputColorSpace=o.SRGBColorSpace;De.toneMapping=o.ACESFilmicToneMapping;De.toneMappingExposure=.95;De.shadowMap.enabled=!0;De.shadowMap.type=o.PCFSoftShadowMap;const Ka=[{res:1,grass:1,pom:1,steps:14,msaa:4,shadow:2048,far:360},{res:.92,grass:.8,pom:1,steps:8,msaa:2,shadow:1536,far:280},{res:.75,grass:.55,pom:.7,steps:5,msaa:0,shadow:1024,far:210},{res:.62,grass:.35,pom:0,steps:0,msaa:0,shadow:1024,far:160}],Eo=ps.indexOf(ms(Ga)),Ao=Ka[Eo];let Vr=innerWidth*innerHeight;const xn=()=>Math.min(devicePixelRatio,Ga?2.2:1.6,Math.sqrt((Ga?18e5:42e5)/Math.max(1,Vr)));De.setPixelRatio(xn()*Ao.res);const et=new o.Scene,Js=new o.Color(12899296);et.fog=new o.FogExp2(Js,35e-5);const Re=new o.PerspectiveCamera(45,1,.05,3e4),It=new o.Vector3(.62,.6,-.5).normalize();{const e=`vec3(${It.x.toFixed(4)}, ${It.y.toFixed(4)}, ${It.z.toFixed(4)})`;o.ShaderChunk.fog_pars_vertex=`#ifdef USE_FOG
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
  #endif`}const yo={zenith:new o.Color(.035,.15,.48),horizon:new o.Color(.46,.62,.8),haze:new o.Color(.78,.8,.82),sun:new o.Color(1,.93,.8)},Pr=new o.ShaderMaterial({side:o.BackSide,depthWrite:!1,fog:!1,uniforms:{uZ:{value:yo.zenith},uH:{value:yo.horizon},uHaze:{value:yo.haze},uSunC:{value:yo.sun},uSun:{value:It}},vertexShader:"varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
    }`}),Ja=new o.Mesh(new o.SphereGeometry(2e4,32,16),Pr);Ja.frustumCulled=!1;Ja.layers.set(1);et.add(Ja);const Co=new ss({maxFar:Ao.far,cascades:Eo>=2?2:3,mode:"practical",parent:et,shadowMapSize:Ao.shadow,lightDirection:It.clone().negate(),lightIntensity:3.4,lightColor:new o.Color(16773596),lightMargin:60,camera:Re});Co.fade=!0;Co.lights.forEach(e=>{e.shadow.bias=-25e-5,e.shadow.normalBias=.035});function ka(e){if(!e||e.userData.csm||!e.isMeshStandardMaterial)return;e.userData.csm=!0;const t=e.onBeforeCompile;Co.setupMaterial(e);const a=e.onBeforeCompile;if(e.onBeforeCompile=(n,r)=>{a(n,r),t&&t(n,r)},t){const n=e.customProgramCacheKey;e.customProgramCacheKey=()=>t.toString()+(n?n.call(e):"")}}const Tr=new o.HemisphereLight(12375794,9076072,1.25);et.add(Tr);[Tr,...Co.lights].forEach(e=>{e.layers.enable(1),e.target&&e.target.layers.enable(1)});let Yn="";function ic(e,t){Vr=e*t;const a=`${e}x${t}@${(xn()*Ka[Eo].res).toFixed(4)}`;if(a===Yn)return;Yn=a,De.setPixelRatio(xn()*Ka[Eo].res),De.setSize(e,t,!1),$t.setPixelRatio(De.getPixelRatio()),$t.setSize(e,t);const n=De.getPixelRatio();sa.uniforms.uRes.value.set(e*n,t*n),Re.aspect=e/t,Re.updateProjectionMatrix(),Co.updateFrustums()}const nt=new o.WebGLRenderTarget(1,1,{type:o.HalfFloatType,samples:Ao.msaa});nt.depthTexture=new o.DepthTexture(1,1);nt.depthTexture.type=o.FloatType;const _n=1,$t=new cs(De,new o.WebGLRenderTarget(1,1,{type:o.HalfFloatType,depthBuffer:!1})),Xn=new o.ShaderMaterial({uniforms:{tDiffuse:{value:null},tDepth:{value:null},uInvVP:{value:new o.Matrix4},uPrevVP:{value:new o.Matrix4},uCar:{value:new o.Vector3},uAmt:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
    }`});class e0 extends is{constructor(){super(),this.quad=new ls(Xn),this.uniforms=Xn.uniforms}setSize(t,a){nt.setSize(t,a)}render(t,a){t.setRenderTarget(nt);const n=t.getClearAlpha();t.setClearAlpha(0),t.clear(),t.setClearAlpha(n);const r=t.autoClear;t.autoClear=!1;const i=Re.near;Re.near=10,Re.layers.set(_n),Re.updateProjectionMatrix();const u=t.shadowMap.autoUpdate;t.shadowMap.autoUpdate=!1,Kt.colorWrite=!1,t.render(et,Re),Kt.colorWrite=!0,t.shadowMap.autoUpdate=u,t.clearDepth(),Re.near=i,Re.layers.set(0),Re.updateProjectionMatrix(),t.render(et,Re),t.autoClear=r,this.uniforms.tDiffuse.value=nt.texture,this.uniforms.tDepth.value=nt.depthTexture,t.setRenderTarget(this.renderToScreen?null:a),this.quad.render(t)}}const ta=new e0;$t.addPass(ta);const ba=Ao.msaa>0&&!location.search.includes("nofold"),Fn=new(ba?bs:us)(new o.Vector2(256,256),.22,.45,.92);$t.addPass(Fn);ba||$t.addPass(new hs);const sa=new fs({uniforms:{tDiffuse:{value:null},uTime:{value:0},uRes:{value:new o.Vector2(1,1)},uFxaa:{value:Ao.msaa===0?1:0},tBloom:{value:null},toneMappingExposure:{value:De.toneMappingExposure}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
    uniform sampler2D tDiffuse; uniform float uTime; varying vec2 vUv;
    ${vs}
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
    }`});ba&&(sa.material.toneMapped=!1,sa.uniforms.tBloom.value=Fn.texture);$t.addPass(sa);const Ba=new o.Matrix4,Zn=new o.Matrix4;location.search.includes("debug")&&(window.__coast={preload:(...e)=>Dn(...e),prepare:(...e)=>Y0(...e),setDist(e){Bo=e},setDbgCam(e){wa=e},get placements(){return eo},point:Dt,seaH:Ht,shoreE:Cr,ROAD:Et,SEA:Wt,L:it,frame:Aa,setManual:X0,mountainVeg:Ar,mountainH:Ma,seaVeg:Fr,THREE:o,renderer:De,scene:et,camera:Re,composer:$t,csm:Co,blurPass:ta,bloom:Fn,grade:sa,sceneRT:nt,get detail(){return lo},get TERRAIN_U(){return Hr},get tick(){return es},get car(){return Te},get level(){return Eo}});let Mo=!1;const to=new o.LoadingManager,Qn={progress:null};to.onProgress=(e,t,a)=>Qn.progress&&Qn.progress(t/a);const t0=new rs(to).setDecoderPath(ra("draco/")),Jn=new ns(to).setDRACOLoader(t0),o0=new o.TextureLoader(to),a0=new o.ImageLoader,_a=De.capabilities.getMaxAnisotropy(),Ur={imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"},Dr=typeof createImageBitmap=="function"&&typeof fetch=="function";function ct(e,t=!0,a=1){const n=ra(`tex/amalfi/${e}.webp`);let r;return Dr?(r=new o.Texture,to.itemStart(n),fetch(n).then(i=>{if(!i.ok)throw new Error(n);return i.blob()}).then(i=>createImageBitmap(i,Ur)).then(i=>{r.image=i,r.flipY=!1,r.needsUpdate=!0}).catch(()=>new Promise(i=>new o.ImageLoader().load(n,u=>{r.image=u,r.flipY=!0,r.needsUpdate=!0,i()},void 0,()=>{to.itemError(n),i()}))).then(()=>to.itemEnd(n))):r=o0.load(n),r.wrapS=r.wrapT=o.RepeatWrapping,r.colorSpace=t?o.SRGBColorSpace:o.NoColorSpace,r.anisotropy=_a,r.repeat.set(a,a),r}const n0=`self.onmessage = async (e) => {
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
};`;let Uo=null,r0=0;const Qo=new Map;function s0(e,t){return new Promise((a,n)=>{if(typeof Worker!="function"||typeof OffscreenCanvas!="function"||!Dr){n(new Error("no worker canvas"));return}Uo||(Uo=new Worker(URL.createObjectURL(new Blob([n0],{type:"text/javascript"}))),Uo.onmessage=i=>{const u=Qo.get(i.data.id);Qo.delete(i.data.id),u&&(i.data.bmp?u.res(i.data.bmp):u.rej(new Error(i.data.err))),Qo.size||(Uo.terminate(),Uo=null)},Uo.onerror=()=>{for(const i of Qo.values())i.rej(new Error("worker"));Qo.clear()});const r=++r0;Qo.set(r,{res:a,rej:n}),Uo.postMessage({id:r,hr:e,ao:t,opts:Ur})})}function er(e){const t=new o.Texture;t.wrapS=t.wrapT=o.RepeatWrapping,t.colorSpace=o.NoColorSpace,t.anisotropy=_a;const a=`tex/amalfi/${e}_hr+ao`;to.itemStart(a);const n=ra(`tex/amalfi/${e}_hr.webp`),r=ra(`tex/amalfi/${e}_ao.webp`),i=()=>{const u=x=>new Promise((g,d)=>a0.load(x,g,void 0,d));return Promise.all([u(n),u(r)]).then(([x,g])=>{const d=x.width,f=x.height,v=document.createElement("canvas");v.width=d,v.height=f;const p=v.getContext("2d",{willReadFrequently:!0});p.drawImage(g,0,0,d,f);const b=p.getImageData(0,0,d,f).data;p.drawImage(x,0,0);const S=p.getImageData(0,0,d,f);for(let s=0;s<b.length;s+=4)S.data[s+2]=b[s];p.putImageData(S,0,0),t.image=v,t.flipY=!0,t.needsUpdate=!0})};return s0(n,r).then(u=>{t.image=u,t.flipY=!1,t.needsUpdate=!0},i).catch(()=>to.itemError(a)).then(()=>to.itemEnd(a)),t}const He={rockA:ct("rock_a"),rockN:ct("rock_n",!1),rockHR:er("rock"),grassA:ct("grass_a"),grassN:ct("grass_n",!1),grassHR:er("grass"),asphA:ct("asph_a",!0,.25),asphN:ct("asph_n",!1,.25),asphHR:ct("asph_hr",!1,.25),plastA:ct("plast_a"),plastN:ct("plast_n",!1),plastHR:ct("plast_hr",!1),wallA:ct("wall_a"),wallN:ct("wall_n",!1),wallHR:ct("wall_hr",!1),capA:ct("cap_a"),capN:ct("cap_n",!1),capHR:ct("cap_hr",!1),water:ct("water_normal",!1)};async function Lr(e,t,a,n,r){const i=Math.round(it/a)+1,u=e.length,x=new Float32Array(i*u*3),g=new Float32Array(i*u*3),d=new Float32Array(i*u*2),f=new Float32Array(i*u),v=new Float32Array(i*u*3),p={p:new o.Vector3,veg:0,tint:[1,1,1]},b=new o.Vector3,S=new o.Vector3,s=new o.Vector3,h=new o.Vector3,M=new o.Vector3,C=new o.Vector3,U=new o.Vector3,H=(A,k,_)=>(t(A,e[k],p),_.copy(p.p),_);for(let A=0;A<i;A++){Pt()&&await Tt();const k=A*a;let _=0;const O=new o.Vector3;for(let q=0;q<u;q++){const te=A*u+q;t(k,e[q],p),x.set([p.p.x,p.p.y,p.p.z],te*3),q>0&&(_+=p.p.distanceTo(O)),O.copy(p.p),d[te*2]=k/r,d[te*2+1]=_/r,f[te]=p.veg,v.set(p.tint,te*3),H(k+.5,q,b),H(k-.5,q,S),M.subVectors(b,S),H(k,Math.min(u-1,q+1),s),H(k,Math.max(0,q-1),h),C.subVectors(s,h),C.lengthSq()<1e-8&&C.set(0,1,0),U.crossVectors(C,M),U.normalize(),g.set([U.x,U.y,U.z],te*3)}}const y=[];for(let A=0;A<i-1;A++)for(let k=0;k<u-1;k++){const _=A*u+k,O=A*u+k+1,q=(A+1)*u+k,te=(A+1)*u+k+1;y.push(_,O,q,O,te,q)}const l=new o.BufferGeometry;return l.setAttribute("position",new o.BufferAttribute(x,3)),l.setAttribute("normal",new o.BufferAttribute(g,3)),l.setAttribute("uv",new o.BufferAttribute(d,2)),l.setAttribute("aVeg",new o.BufferAttribute(f,1)),l.setAttribute("color",new o.BufferAttribute(v,3)),l.setIndex(y),l.computeBoundingSphere(),l}function Nr(e,t,a){const n=ya(e,t*.3),r=o.MathUtils.clamp(n*1.4+.2,0,1);return a[0]=1+r*.04,a[1]=.97-r*.06,a[2]=.93-r*.14,a}function c0(e,t,a){const n=Math.max(0,t-.9),r=n>0?Ra(e+11,t*.7)*Math.min(2.4,n*.35):0;Dt(e,-(Et+t)-r,Ma(e,t),a.p),a.veg=Ar(e,t),a.soil=zr(e,t),Nr(e,t,a.tint),t<=.3&&(a.tint[0]=a.tint[1]=a.tint[2]=.72)}function i0(e,t,a){const n=Rr(e,t);if(Dt(e,Et+t+n,Ht(e,t),a.p),a.veg=Fr(e,t),a.soil=_r(e,t),Nr(e+40,t,a.tint),t>=1.5){const r=1-.6*Math.exp(-(t-1.55)/.3);a.tint[0]*=r,a.tint[1]*=r,a.tint[2]*=r}}const tr=[[0,0],[0,.15],[1.2,.15],[1.2,.9],[1.165,.9],[1.165,1],[1.595,1],[1.595,.9],[1.56,.9],[1.56,-2.5]],l0={kerb:[0,1],wall:[2,8],cap:[3,4,5,6,7]};async function Vn(e,t){const a=[];for(const n of l0[e])a.push(await(()=>{const r=tr[n],i=tr[n+1];return Lr(n===1?[0,.012,.025,.04,.055,.075,.12,.17,.22,.27,.32,.37,.42,.47,.52,.57,.62,.7,.8,.9,.96,1]:n===5?[0,.012,.024,.036,.0465,.2,.4,.6,.8,.9535,.964,.976,.988,1]:[0,.06,.14,.26,.42,.62,.8,.9,.96,1],(x,g,d)=>{const f=r[0]+(i[0]-r[0])*g;let v=r[1]+(i[1]-r[1])*g;const p=.06,b=.02;if(n===0)v=(.15-p)*g;else if(n===1&&f<p)v=.15-p+Math.sqrt(Math.max(0,p*p-(p-f)*(p-f)));else if(n===4)v=.9+(1-b-.9)*g;else if(n===6)v=1-b+(.9-(1-b))*g;else if(n===5){const h=Math.min(f-1.165,1.595-f);h<b&&(v=1-b+Math.sqrt(Math.max(0,b*b-(b-h)*(b-h))))}if(Dt(x,Et+f,v,d.p),d.veg=0,e==="kerb"){Aa(x,$a,Rn,So);const M=1.165-(Math.max(0,It.x*So.x+It.z*So.z)/It.y*.85+.02);d.veg=n===1?1-o.MathUtils.smoothstep(f,M-.02,M+.03):1}const S=h=>Math.exp(-h);let s=1;if(n===0?s=.5+.5*g:n===1?s=(1-.62*S((1.2-f)/.2))*(1-.3*S(f/.07)):n===2?s=(1-.6*S((v-.15)/.13))*(1-.45*S((.9-v)/.05)):n===3?s=.42:n===4?s=.7+.3*g:n===6?s=1-.25*S((1-g)/.2):n===7?s=.55+.45*g:n===8&&(s=(1-.55*S((.9-v)/.1))*(1-.6*S(Math.max(0,v-.1)/.22))),e==="kerb")d.tint=[.8*s,.79*s,.76*s];else if(e==="cap")d.tint=[s,s,s];else{const h=.92+.1*Ra(x*3,1)+.06*ya(x*7,2),M=n===2?o.MathUtils.smoothstep(v,.15,.45):o.MathUtils.smoothstep(v,-2.5,-.5),C=.8+.2*M;d.tint=[h*C*s,h*C*s*(n===8?1:.99),h*C*s*(n===8?.94+.06*M:.97)]}},1.5,!1,t)})());return f0(a)}function f0(e){const t=new o.BufferGeometry;Object.keys(e[0].attributes).forEach(i=>{const u=e[0].attributes[i].itemSize,x=e.reduce((f,v)=>f+v.attributes[i].count,0),g=new Float32Array(x*u);let d=0;e.forEach(f=>{g.set(f.attributes[i].array,d),d+=f.attributes[i].array.length}),t.setAttribute(i,new o.BufferAttribute(g,u))});const n=[];let r=0;return e.forEach(i=>{i.index.array.forEach(u=>n.push(u+r)),r+=i.attributes.position.count}),t.setIndex(n),t.computeBoundingSphere(),t}function u0(){const e=[-Et,-3,-1.75,-.5,0,.5,1.75,3,Et];return Lr(e,(t,a,n)=>{Dt(t,a,.035*(1-(a/Et)**2),n.p),n.veg=0,n.tint=[1,1,1]},1.5,!1,1)}const Sa={value:0},h0=`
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
  ${Us}
`,Hr={tRockA:{value:He.rockA},tRockN:{value:He.rockN},tRockHR:{value:He.rockHR},tGrassA:{value:He.grassA},tGrassN:{value:He.grassN},tGrassHR:{value:He.grassHR},tPatch:{value:zo},uRockRep:{value:2},uGrassRep:{value:4},uPerU:{value:it/6},uPom:{value:Ao.pom},uPomSteps:{value:Ao.steps},uSunW:{value:It}},Br={value:new o.Vector2(31,62)};function Er(e=!1){const t=new o.MeshStandardMaterial({map:He.rockA,normalMap:He.rockN,normalScale:new o.Vector2(1.25,1.25),roughness:1,metalness:0,vertexColors:!0,envMapIntensity:.3}),a={value:0},n={value:0};return t.userData.tf=a,t.userData.td=n,t.defines={},e&&(t.defines.TFADE=""),location.search.includes("skydbg")&&(t.defines.SKYDBG=""),t.onBeforeCompile=r=>{Object.assign(r.uniforms,Hr),r.uniforms.uTime=Sa,r.uniforms.uSea={value:Wt},r.uniforms.uTf=a,r.uniforms.uTd=n,r.uniforms.uGF=Br,r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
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
        ${h0}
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
        normal = normalize(tbn * mapN);`)},t}function d0(){const e=new o.MeshStandardMaterial({map:He.asphA,normalMap:He.asphN,normalScale:new o.Vector2(.9,.9),roughnessMap:He.asphHR,roughness:1,metalness:0,envMapIntensity:.45});return e.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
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
       diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.80, 0.79, 0.74), lines * 0.92);`)},e}function Ir(e,t,a,n,r=""){return e.onBeforeCompile=i=>{i.uniforms.tHR={value:t},i.uniforms.uPomDepth={value:a},i.uniforms.uPomDark={value:n},i.uniforms.uSunW={value:It},i.fragmentShader=i.fragmentShader.replace("#include <clipping_planes_pars_fragment>",`#include <clipping_planes_pars_fragment>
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
        normal = normalize(tbn * mapN);`)},e}const p0=Ir(new o.MeshStandardMaterial({map:He.wallA,normalMap:He.wallN,normalScale:new o.Vector2(1.3,1.3),roughnessMap:He.wallHR,roughness:1,vertexColors:!0,envMapIntensity:.35}),He.wallHR,.018,.55),m0=Ir(new o.MeshStandardMaterial({map:He.capA,normalMap:He.capN,roughnessMap:He.capHR,roughness:1,vertexColors:!0,envMapIntensity:.4}),He.capHR,.006,.3,`
        // cut-stone slabs 80 cm long: a joint between each, every slab its own shade
        {
          float sl = vMapUv.x * 2.0, sid = floor(sl), sf = fract(sl);
          float jw = fwidth(sl);
          float joint = 1.0 - smoothstep(0.007, 0.011 + jw, min(sf, 1.0 - sf));
          float shade = 0.9 + 0.2 * fract(sin(sid * 91.7) * 4375.5);
          diffuseColor.rgb *= mix(1.0, 0.28, joint) * shade;
          pAO = min(pAO, 1.0 - 0.6 * joint);
        }`),Pn=new o.MeshStandardMaterial({map:He.plastA,normalMap:He.plastN,roughnessMap:He.plastHR,roughness:1,vertexColors:!0,envMapIntensity:.35});Pn.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute float aVeg;
varying float vKs;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vKs = aVeg;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying float vKs;`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
      reflectedLight.directDiffuse *= vKs;
      reflectedLight.directSpecular *= vKs;`)};Pn.customProgramCacheKey=()=>"kerbShadow";const Wa={...o.UniformsLib.fog,tN:{value:He.water},tShore:{value:null},uTime:Sa,uL:{value:it},uShoreX0:{value:0},uShoreW:{value:1},uSun:{value:It},uSunCol:{value:yo.sun},uDeep:{value:new o.Color(407642)},uShallow:{value:new o.Color(2074018)},uFar:{value:new o.Color(5226708)},uZ:{value:yo.zenith},uH:{value:yo.horizon},uHaze:{value:yo.haze}},Kt=new o.ShaderMaterial({uniforms:Wa,fog:!0,vertexShader:`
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
    }`}),za=new o.Group;et.add(za);const yn=[-2,-1,0,1,2];function en(e,t,{cast:a=!0,receive:n=!0}={}){yn.forEach(r=>{const i=new o.Mesh(e,t);i.position.z=-r*it,i.castShadow=a,i.receiveShadow=n,i.matrixAutoUpdate=!1,i.updateMatrix(),za.add(i)})}const Wr=Er();ka(Wr);const v0=Array.from({length:48},()=>{const e=Er(!0);return ka(e),e}),g0=v0.slice();en(await u0(),d0(),{cast:!1});await vt();en(await Vn("kerb",2.5),Pn);en(await Vn("wall",3),p0);en(await Vn("cap",1.6),m0);await vt();await(async function(){const t=[],a=new o.Vector3;for(let h=0;h<it;h+=.5){Pt()&&await Tt();let M=1.9,C=70;const U=kr(h);for(let H=0;H<22;H++){const y=(M+C)/2;Ht(h,y)>U?M=y:C=y}Dt(h,Et+M+Rr(h,M),U,a),t.push([a.x,a.z])}let n=1/0;t.forEach(([h])=>n=Math.min(n,h));const r=n-10,i=560,u=280,x=360,g=new Uint16Array(u*x*4),d=o.DataUtils.toHalfFloat,f=d(1),v=[];for(const[h,M]of t)for(const C of[-it,0,it])v.push([h,M+C]);v.sort((h,M)=>h[1]-M[1]);const p=Float64Array.from(v,h=>h[1]),b=Float64Array.from(v,h=>h[0]),S=h=>{let M=0,C=p.length;for(;M<C;){const U=M+C>>1;p[U]<h?M=U+1:C=U}return M};for(let h=0;h<x;h++){Pt()&&await Tt();const M=-((h+.5)/x)*it,C=S(M);for(let U=0;U<u;U++){const H=r+(U+.5)/u*i;let y=1e9;for(let A=C;A<p.length;A++){const k=p[A]-M;if(k*k>=y)break;const _=H-b[A],O=_*_+k*k;O<y&&(y=O)}for(let A=C-1;A>=0;A--){const k=M-p[A];if(k*k>=y)break;const _=H-b[A],O=_*_+k*k;O<y&&(y=O)}const l=d(Math.min(400,Math.sqrt(y)));g.set([l,l,l,f],(h*u+U)*4)}}const s=new o.DataTexture(g,u,x,o.RGBAFormat,o.HalfFloatType);s.wrapS=o.ClampToEdgeWrapping,s.wrapT=o.RepeatWrapping,s.magFilter=s.minFilter=o.LinearFilter,s.needsUpdate=!0,Wa.tShore.value=s,Wa.uShoreX0.value=r,Wa.uShoreW.value=i})();await vt();const ca=new o.Mesh(new o.PlaneGeometry(16e3,16e3,1,1).rotateX(-Math.PI/2),Kt);ca.position.y=Wt;ca.layers.enable(_n);ca.renderOrder=-1;Kt.polygonOffset=!0;Kt.polygonOffsetFactor=2;Kt.polygonOffsetUnits=8;Kt.blending=o.CustomBlending;Kt.blendSrc=o.OneMinusDstAlphaFactor;Kt.blendDst=o.DstAlphaFactor;Kt.blendSrcAlpha=o.OneFactor;Kt.blendDstAlpha=o.OneFactor;et.add(ca);function Or(e){let t=e;return()=>(t=t*16807%2147483647)/2147483647}const eo={house:[]};await(async function(){const t=Or(1234),a=new o.Vector3;new o.Matrix4;const n=new o.Quaternion,r=new o.Vector3,i=$r(1.4),u=[15849896,15645068,15048586,16051420,15910758,15250338,14257250,15782580,13227714,15983288];for(let x=0;x<3e3&&eo.house.length<14;x++){Pt()&&await Tt();const g=200+t()*80,d=3+t()*20,f=5.5+t()*4.5,v=4.2+t()*2.2,p=Math.max(Ht(g-f/2,d-v/2),Ht(g,d-v/2),Ht(g+f/2,d-v/2)),b=Math.min(Ht(g-f/2,d+v/2),Ht(g,d+v/2),Ht(g+f/2,d+v/2));if(b<Wt+1)continue;const S=p-2,h=(S+3*2.8+1.8<=-1.2&&t()<.5?3:2)*2.8;if(S+h+1.4>-.8||Ht(g,d-v/2-1)>S+h+.6)continue;const M=S-b+1.3;if(M>14)continue;Dt(g,Et+d,S,a),Aa(g,$a,Rn,So);const C=Math.atan2(So.x,So.z)+(t()-.5)*.16;i(a.x,a.z,f+.8,v+.8,C)&&(n.setFromAxisAngle(new o.Vector3(0,1,0),C),r.set(f,h,v),eo.house.push(new o.Matrix4().compose(a.clone(),n.clone(),r.clone())),(eo.nearSpec||(eo.nearSpec=[])).push({x:a.x,y:a.y,z:a.z,yaw:C,w:f,dep:v,ht:h,plinth:M,seed:x+1,tint:new o.Color(u[Math.floor(t()*u.length)]).toArray()}))}})();const w0=async()=>{Pt()&&await Tt()},{geo:qr,mat:Gr}=await Os({aniso:_a,plastN:He.plastN,breathe:w0});await vt();{const t=[new o.MeshBasicMaterial({visible:!1}),Gr[1]];yn.forEach(i=>{const u=new o.InstancedMesh(qr,t,eo.house.length);eo.house.forEach((x,g)=>{u.setMatrixAt(g,x),u.setColorAt(g,new o.Color().fromArray(eo.nearSpec[g].tint))}),u.position.z=-i*it,u.castShadow=!0,u.receiveShadow=!1,u.matrixAutoUpdate=!1,u.updateMatrix(),u.computeBoundingSphere(),za.add(u)});const a=Ks(eo.nearSpec||[]),n=new o.MeshStandardMaterial({map:He.plastA,normalMap:He.plastN,roughnessMap:He.plastHR,roughness:1,vertexColors:!0,envMapIntensity:.3}),r=new o.MeshStandardMaterial({map:He.wallA,normalMap:He.wallN,roughnessMap:He.wallHR,roughness:1,vertexColors:!0,envMapIntensity:.25,normalScale:new o.Vector2(1.2,1.2)});yn.forEach(i=>{[[a.plaster,n],[a.stone,r]].forEach(([u,x])=>{const g=new o.Mesh(u,x);g.position.z=-i*it,g.castShadow=!0,g.receiveShadow=!1,g.matrixAutoUpdate=!1,g.updateMatrix(),za.add(g)})})}const Fa=new o.Group;et.add(Fa);const bo=(e,t,a)=>{let n=Math.imul(e|0,374761393)+Math.imul(t|0,668265263)+Math.imul(a|0,144665)|0;return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296};function xo(e,t,a,n=0){const r=Math.floor(e),i=Math.floor(t),u=e-r,x=t-i,g=u*u*(3-2*u),d=x*x*(3-2*x),f=s=>n?(s%n+n)%n:s,v=bo(f(r),f(i),a),p=bo(f(r+1),f(i),a),b=bo(f(r),f(i+1),a),S=bo(f(r+1),f(i+1),a);return v+(p-v)*g+(b-v)*d+(v-p-b+S)*g*d}function x0(e,t,a){let n=0,r=.55,i=1;for(let u=0;u<5;u++){let x=1-Math.abs(2*xo(e*i,t*i,a+u*17)-1);x*=x,n+=x*r,r*=.5,i*=2.03}return n}const or=await(async()=>{const t=async x=>{const g=new Uint8Array(262144);for(let f=0;f<256;f++){Pt()&&await Tt();for(let v=0;v<256;v++){const p=(f*256+v)*4,[b,S,s,h]=x(v,f);g[p]=b*255,g[p+1]=S*255,g[p+2]=s*255,g[p+3]=h*255}}const d=new o.DataTexture(g,256,256,o.RGBAFormat);return d.wrapS=d.wrapT=o.RepeatWrapping,d.magFilter=o.LinearFilter,d.minFilter=o.LinearMipmapLinearFilter,d.generateMipmaps=!0,d.anisotropy=_a,d.needsUpdate=!0,d},r=[];for(let x=0;x<16;x++)for(let g=0;g<16;g++)r.push([(g+.15+bo(g,x,3)*.7)*16,(x+.15+bo(g,x,4)*.7)*16,4.5+bo(g,x,5)*5.5,bo(g,x,6)]);const i=await t((x,g)=>{const d=.8+.2*(xo(x/24,g/24,9,10.666666666666666)-.5);let f=null,v=9;const p=Math.floor(x/16),b=Math.floor(g/16);for(let M=-1;M<=1;M++)for(let C=-1;C<=1;C++){const U=(p+C+16)%16,H=(b+M+16)%16,y=r[H*16+U];let l=x-(y[0]+C*0+(p+C<0?-256:p+C>=16?256:0)),A=g-(y[1]+(b+M<0?-256:b+M>=16?256:0));const k=Math.hypot(l,A)/y[2];k<v&&(v=k,f=[y,l,A])}let S=d,s=.35,h=[1,.97,.88];if(f&&v<1){const[M,C,U]=f,H=M[2],y=.72+.4*(-(C+U)/(H*2.6));S=(.5+.2*M[3])*y*(1-.35*v*v),s=.5+.5*Math.sqrt(1-v*v),h=M[3]<.35?[.82,1,.78]:[.92,1,.8]}return[Math.min(1,S*h[0]),Math.min(1,S*h[1]),Math.min(1,S*h[2]),s]}),u=await t((x,g)=>{const d=x/256,f=g/256,v=xo(d*5,f*5,21,5)*1.4,p=.5+.5*Math.sin((f*5+v)*Math.PI*2),b=xo(d*18,f*2.5,23,18),S=Math.abs(xo(d*10+v,f*4,25,10)-.5)<.02?.82:1,s=.56+.1*p+.3*(b-.5)+.18*(xo(d*40,f*14,27,40)-.5),h=Math.min(1,s*S);return[Math.min(1,h*1),Math.min(1,h*.96),Math.min(1,h*.88),.35+.45*p*S+.2*b]});return{forest:i,rock:u}})();function y0(){const e=new o.MeshStandardMaterial({vertexColors:!0,roughness:1,envMapIntensity:.2});return e.onBeforeCompile=t=>{t.uniforms.tFor={value:or.forest},t.uniforms.tRock={value:or.rock},t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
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
        }`)},e.customProgramCacheKey=()=>"farRidge",e}async function ia({w:e,d:t,h:a,seg:n=110,seed:r=1,tint:i=9409656,sink:u=!0}){const x=new o.PlaneGeometry(e,t,n,n).rotateX(-Math.PI/2),g=x.attributes.position,d=Math.max(120,Math.min(e,t)/5),f=(C,U)=>{const H=C/(e/2),y=U/(t/2),l=Math.max(0,1-Math.pow(Math.abs(H),2.2))*Math.max(0,1-Math.pow(Math.abs(y),1.6)),A=.3+.95*x0(C/d+r*3.1,U/d+r*1.7,r)+.14*xo(C/(d*.12),U/(d*.12),r+9);return a*Math.pow(l,.85)*A-(u?25:0)},v=new Float32Array(g.count*3);for(let C=0;C<g.count;C++)(C&255)===0&&Pt()&&await Tt(),g.setY(C,f(g.getX(C),g.getZ(C)));Pt()&&await Tt(),x.computeVertexNormals(),Pt()&&await Tt();const p=x.attributes.normal,b=new o.Color(i),S=new o.Color(8036426),s=new o.Color(10525802),h=new o.Color;for(let C=0;C<g.count;C++){(C&255)===0&&Pt()&&await Tt();const U=g.getY(C)+(u?25:0),H=o.MathUtils.clamp(U/a,0,1),y=xo(g.getX(C)/(d*.5),g.getZ(C)/(d*.5),r+31);h.copy(S).lerp(s,y*.55).lerp(b,H*.7),h.multiplyScalar(.82+.3*p.getY(C)),v.set([h.r,h.g,h.b],C*3)}x.setAttribute("color",new o.BufferAttribute(v,3));const M=new o.Mesh(x,y0());return M.userData.hAt=f,M}const Va=await ia({w:1500,d:900,h:330,seed:3});Va.position.set(520,Wt,-1700);await vt();Va.rotation.y=.5;const Pa=await ia({w:1800,d:1100,h:420,seed:7});Pa.position.set(1250,Wt,-3600);await vt();Pa.rotation.y=.3;const tn=await ia({w:1400,d:900,h:300,seed:13});tn.position.set(520,Wt,1900);await vt();tn.rotation.y=-.4;const jr=await ia({w:1600,d:9e3,h:900,seg:170,seed:21,tint:9080184});jr.position.set(-1100,Wt,-1e3);await vt();const on=await ia({w:1800,d:700,h:380,seed:33,tint:10133664});on.position.set(5200,Wt,-5200);await vt();on.rotation.y=.9;Fa.add(Va,Pa,tn,jr,on);for(const[e,[t,a,n]]of[[1700,-2e3,70],[1830,-2080,45],[1600,-2140,30]].entries()){const r=await ia({w:n*4,d:n*3,h:n,seg:28,seed:50+e,tint:10262146});r.position.set(t,Wt,a),Fa.add(r)}const M0=new o.SphereGeometry(1,20,10,0,Math.PI*2,0,Math.PI/2),b0=new o.MeshStandardMaterial({roughness:.28,metalness:0,envMapIntensity:.9}),ar=[14857778,4165482,3104670,14263863,5937786],nr=[16051420,16183266,15849896,15645068,15048586,15910758,15250338,14257250,15782580,15983288,15722194,15181692];function $r(e){const t=[];return(a,n,r,i,u)=>{const x=Math.cos(u),g=Math.sin(u),d={x:a,z:n,ux:[x,-g],uz:[g,x],hw:r/2+.42+e/2,hd:i/2+.42+e/2};for(const f of t){const v=f.x-d.x,p=f.z-d.z;if(v*v+p*p>(d.hw+d.hd+f.hw+f.hd)**2)continue;let b=!1;for(const S of[d.ux,d.uz,f.ux,f.uz]){const s=d.hw*Math.abs(d.ux[0]*S[0]+d.ux[1]*S[1])+d.hd*Math.abs(d.uz[0]*S[0]+d.uz[1]*S[1]),h=f.hw*Math.abs(f.ux[0]*S[0]+f.ux[1]*S[1])+f.hd*Math.abs(f.uz[0]*S[0]+f.uz[1]*S[1]);if(Math.abs(v*S[0]+p*S[1])>s+h){b=!0;break}}if(!b)return!1}return t.push(d),!0}}async function la(e,{n:t,cx:a,cz:n,rx:r,rz:i,maxH:u=175,seed:x,size:g=1}){const d=$r(.3),f=Or(x),v=e.userData.hAt,p=[],b=[],S=[],s=[],h=new o.Quaternion,M=new o.Vector3(0,1,0),C=($,G)=>[(v($+4,G)-v($-4,G))/8,(v($,G+4)-v($,G-4))/8],[U,H]=C(a,n),y=Math.hypot(U,H)||1,l=-U/y,A=-H/y,k=-A,_=l,O=Math.atan2(l,A),q=13*g,te=11.5*g,Q=Math.ceil(r*1.6/q),m=Math.ceil(i*1.6/te),L=new Set,K=[];for(let $=-Q;$<=Q;$++)for(let G=-m;G<=m;G++)K.push([$,G,f()]);K.sort(($,G)=>Math.hypot($[0]*q/r,$[1]*te/i)+$[2]*.55-(Math.hypot(G[0]*q/r,G[1]*te/i)+G[2]*.55));const he=($,G,J,de)=>{let ve=1/0,Ue=-1/0;for(const[ke,Be]of[[-J,-de],[J,-de],[-J,de],[J,de],[0,0]]){const We=v($+k*ke+l*Be,G+_*ke+A*Be);ve=Math.min(ve,We),Ue=Math.max(Ue,We)}return[ve,Ue]};let oe=0;for(const[$,G]of K){if(Pt()&&await Tt(),oe>=t)break;if(L.has($+","+G))continue;const J=f()<.025&&!L.has($+1+","+G)&&!L.has($+","+(G+1))&&!L.has($+1+","+(G+1)),de=J?$+.5:$,ve=J?G+.5:G,Ue=a+k*(de*q+G%2*q*.3)+l*ve*te+(f()-.5)*1.2,ke=n+_*(de*q+G%2*q*.3)+A*ve*te+(f()-.5)*1.2,Be=v(Ue,ke);if(Be<5||Be>u)continue;const[We,st]=C(Ue,ke);if(Math.hypot(We,st)>1.3)continue;const Ze=O+(f()-.5)*.08;if(h.setFromAxisAngle(M,Ze),J){const lt=15+f()*5;if(!d(Ue,ke,12,18,Ze))continue;const[Lt,Xt]=he(Ue,ke,12/2,18/2),Zt=Xt+lt;p.push(new o.Matrix4().compose(new o.Vector3(Ue,Lt-1.5,ke),h.clone(),new o.Vector3(12,Zt-Lt+1.5,18))),b.push(new o.Color(16183266)),S.push(new o.Matrix4().compose(new o.Vector3(Ue,Zt,ke),h.clone(),new o.Vector3(5,6.5,5)));const ko=new o.Color(ar[Math.floor(f()*ar.length)]);s.push(ko);const po=Ue+k*9.5-l*5,Qt=ke+_*9.5-A*5,[Ot]=he(po,Qt,1.8,1.8);p.push(new o.Matrix4().compose(new o.Vector3(po,Ot-1.5,Qt),h.clone(),new o.Vector3(3.6,Zt+14-Ot,3.6))),b.push(new o.Color(15786692)),S.push(new o.Matrix4().compose(new o.Vector3(po,Zt+12.5,Qt),h.clone(),new o.Vector3(1.9,3.2,1.9))),s.push(ko),[[0,0],[1,0],[0,1],[1,1]].forEach(([ft,ao])=>L.add($+ft+","+(G+ao))),oe+=4;continue}if(L.add($+","+G),f()<.16+.5*o.MathUtils.clamp((Be-50)/(u-50),0,1))continue;const gt=2+(f()<.45?1:0)+(f()<.12?1:0),wt=q*(.62+f()*.3),ot=te*(.6+f()*.3);if(!d(Ue,ke,wt,ot,Ze))continue;const[Ro,fa]=he(Ue,ke,wt/2,ot/2),oo=fa+gt*3.2+.6;p.push(new o.Matrix4().compose(new o.Vector3(Ue,Ro-1.5,ke),h.clone(),new o.Vector3(wt,oo-Ro+1.5,ot))),b.push(new o.Color(nr[Math.floor(f()*nr.length)]).multiplyScalar(.92+f()*.12)),oe++}const re=new o.InstancedMesh(qr,Gr,p.length);if(p.forEach(($,G)=>{re.setMatrixAt(G,$),re.setColorAt(G,b[G])}),re.receiveShadow=!0,e.add(re),S.length){const $=new o.InstancedMesh(M0,b0,S.length);S.forEach((G,J)=>{$.setMatrixAt(J,G),$.setColorAt(J,s[J])}),e.add($)}}await la(Va,{n:430,cx:-350,cz:270,rx:170,rz:140,seed:77});await vt();await la(Va,{n:150,cx:-560,cz:-60,rx:80,rz:160,seed:78,size:.9});await vt();await la(Pa,{n:360,cx:-660,cz:220,rx:190,rz:210,seed:79});await vt();await la(Pa,{n:120,cx:-500,cz:-300,rx:120,rz:120,seed:80,size:.9});await vt();await la(tn,{n:260,cx:-470,cz:-160,rx:150,rz:150,seed:81});await vt();await la(on,{n:140,cx:-500,cz:80,rx:200,rz:120,seed:82,size:1.2});await vt();Fa.traverse(e=>e.layers.set(_n));const S0=new o.PMREMGenerator(De);(function(){const t=new o.Scene,a=new o.Mesh(new o.SphereGeometry(5e3,32,16),Pr);t.add(a);const n=new o.Mesh(new o.PlaneGeometry(2e4,2e4).rotateX(-Math.PI/2),new o.MeshBasicMaterial({color:new o.Color(.02,.09,.15)}));n.position.y=-40;const r=new o.Mesh(new o.BoxGeometry(20,300,4e3),new o.MeshBasicMaterial({color:new o.Color(.28,.27,.22)}));r.position.set(-40,100,0);const i=new o.Mesh(new o.PlaneGeometry(14,4e3).rotateX(-Math.PI/2),new o.MeshBasicMaterial({color:new o.Color(.05,.05,.05)}));i.position.y=-1,t.add(n,r,i);const u=S0.fromScene(t,.01,.1,2e4);et.environment=u.texture})();let Io=null;const z0={svj:"Lamborghini Aventador SVJ",f40:"Ferrari F40"},Ea={},A0={f40:[0,-.05,.58],svj:[0,-.02,.25]},C0=new o.MeshBasicMaterial({colorWrite:!1,depthWrite:!1}),Wo=new o.Group;et.add(Wo);let Te=null;function R0(e){const n=document.createElement("canvas");n.width=128,n.height=256;const r=n.getContext("2d"),i=(x,g,d,f,v)=>{r.save(),r.translate(x,g),r.scale(d,f);const p=r.createRadialGradient(0,0,0,0,0,1);p.addColorStop(0,`rgba(0,0,0,${v})`),p.addColorStop(.5,`rgba(0,0,0,${v*.5})`),p.addColorStop(1,"rgba(0,0,0,0)"),r.fillStyle=p,r.beginPath(),r.arc(0,0,1,0,Math.PI*2),r.fill(),r.restore()};i(128/2,256/2,128*.5,256*.5,.5),i(128/2,256/2,128*.34,256*.4,.62),e.forEach(([x,g])=>i(x*128,g*256,128*.16,256*.085,.7));const u=new o.CanvasTexture(n);return u.colorSpace=o.SRGBColorSpace,u}const oa=new o.Mesh(new o.PlaneGeometry(1,1).rotateX(-Math.PI/2),new o.MeshBasicMaterial({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));oa.renderOrder=1;Wo.add(oa);const xa={uCarInv:{value:new o.Matrix4},uWh:{value:[new o.Vector3,new o.Vector3,new o.Vector3,new o.Vector3]},uWR:{value:.34},uCarY:{value:new o.Vector2(0,1.2)}};function k0(e){if(!e||e.userData.carAO||!e.isMeshStandardMaterial)return;e.userData.carAO=!0;const t=e.onBeforeCompile;e.onBeforeCompile=(n,r)=>{t&&t(n,r),Object.assign(n.uniforms,xa),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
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
        }`)};const a=e.customProgramCacheKey;e.customProgramCacheKey=()=>"carAO"+(a?a.call(e):"")}async function _0(e){if(Ea[e])return Ea[e];const[t,a]=await Promise.all([Jn.loadAsync(ra(`models/${e}.glb`)),Jn.loadAsync(ra(`models/${e}.lod2.glb`))]),n=t.scene,r=Io.paint_materials[e],i=[],u=gs(n);n.traverse(y=>{if(!y.isMesh)return;y.castShadow=!0,y.receiveShadow=!0;const A=(Array.isArray(y.material)?y.material:[y.material]).map(k=>{if(k.envMapIntensity=1.1,k.transmission>0&&(k.transmission=0,k.transparent=!0,k.opacity=.25),k.transparent&&(k.depthWrite=!1),k.name===r){let _=i.find(O=>O.userData.src===k);return _||(_=new o.MeshPhysicalMaterial,o.MeshStandardMaterial.prototype.copy.call(_,k),_.clearcoat=1,_.clearcoatRoughness=.06,_.envMapIntensity=1.25,_.vertexColors=!1,_.map=null,_.userData.src=k,i.push(_)),_}return k});y.material=Array.isArray(y.material)?A:A[0]});const x=new o.Box3().setFromObject(n);let g=0;n.traverse(y=>{if(!y.isMesh||/^wheel_/.test(y.name))return;const l=y.geometry.attributes.position,A=new o.Vector3;y.updateWorldMatrix(!0,!1);for(let k=0;k<l.count;k+=5)A.fromBufferAttribute(l,k).applyMatrix4(y.matrixWorld),Math.abs(A.z)<1.1&&Math.abs(A.x)<.4&&(g=Math.max(g,A.y))});let d=0,f=0;n.traverse(y=>{if(!y.isMesh||/^wheel_/.test(y.name))return;const l=y.geometry.attributes.position,A=new o.Vector3;y.updateWorldMatrix(!0,!1);for(let k=0;k<l.count;k+=7)A.fromBufferAttribute(l,k).applyMatrix4(y.matrixWorld),Math.abs(A.z)<1.1&&Math.abs(A.x)<.4&&A.y>g-.03&&(d+=A.z,f++)}),d=f?d/f:0;const v=A0[e]||[0,0,0],p=new o.Vector3(.37+v[0],g-.17+v[1],d-.12+v[2]),b=[];n.traverse(y=>{y.isMesh&&(Array.isArray(y.material)?y.material:[y.material]).forEach(l=>{l.transparent&&/glass|window/i.test(l.name)&&!b.find(A=>A.m===l)&&b.push({m:l,o:l.opacity})})});const S=u.FL?u.FL.userData.radius:.34,s=u.FL&&u.RL?Math.abs(u.FL.position.z-u.RL.position.z):2.6,h=new Map;n.traverse(y=>{y.isMesh&&!Array.isArray(y.material)&&h.set(y.material.name,y.material)}),location.search.includes("noub")||(await Hn(n,{textured:!0,paintName:r,skip:y=>ws(y)||xs(y)}),await ys(u,{textured:!0,paintName:r})),Ms(u);const M=a.scene;[...M.children].filter(y=>/^wheel_/i.test(y.name)).forEach(y=>M.remove(y)),await Hn(M,{textured:!1,lookup:h,paintName:r});const C=[];M.traverse(y=>{if(!y.isMesh)return;if(y.name==="uber:glass"){C.push(y);return}y.material=C0,y.castShadow=!0,y.receiveShadow=!1;const l=y.geometry.attributes.position,A=y.geometry.attributes.normal;for(let k=0;k<l.count;k++)l.setXYZ(k,l.getX(k)-A.getX(k)*.06,l.getY(k)-A.getY(k)*.06,l.getZ(k)-A.getZ(k)*.06);l.needsUpdate=!0,y.geometry.computeBoundingSphere()}),C.forEach(y=>y.parent.remove(y)),n.add(M);const U=[];M.traverse(y=>{y.isMesh&&U.push(y)}),n.traverse(y=>{y.isMesh&&(y.userData.shadowOnly||(M.getObjectById(y.id)||(y.castShadow=!1,y.receiveShadow=!0),M.getObjectById(y.id)||[].concat(y.material).forEach(l=>{k0(l),ka(l)})))});const H=["FL","FR","RL","RR"].map(y=>u[y]?new o.Box3().setFromObject(u[y]).getCenter(new o.Vector3):new o.Vector3(0,S,99));return Ea[e]={key:e,group:n,wheels:u,paintMats:i,eye:p,radius:S,wheelbase:s,box:x,glass:b,aoWheels:H,hitMeshes:U},Ea[e]}async function F0(e){const t=await _0(e);Te&&Wo.remove(Te.group),Te=t,Wo.add(t.group),t.aoWheels.forEach((a,n)=>xa.uWh.value[n].copy(a)),xa.uWR.value=t.radius,xa.uCarY.value.set(t.box.min.y,t.box.max.y);{const a=t.box.getSize(new o.Vector3),n=t.box.getCenter(new o.Vector3),r=a.x*1.55,i=a.z*1.3;if(!t.contact){const u=["FL","FR","RL","RR"].filter(x=>t.wheels[x]).map(x=>{const g=t.wheels[x];return[(g.position.x-n.x)/r+.5,.5+(g.position.z-n.z)/i*1]});t.contact=R0(u)}oa.material.map=t.contact,oa.material.needsUpdate=!0,oa.scale.set(r,1,i),oa.position.set(n.x,t.box.min.y+.012,n.z)}}let Rt=1,Tn=55,No=Tn/3.6,Bo=40;const uo=new o.Vector3,mt=new o.Vector3,pn=new o.Vector3,Ya=new o.Vector3,an=new o.Vector3(0,0,-1),rr=new o.Matrix4,mn=new o.Vector3,vn=new o.Vector3,Jo=new o.Vector3,sr=new o.Vector3;function Kr(){return(Bo%it+it)%it}const Yr=new o.Vector3(0,1,0),V0=new o.Vector3;function Un(e){const t=Tn/3.6;No+=(t-No)*(1-Math.exp(-e*.8)),Bo+=Rt*No*e;const a=Kr(),n=Te?Te.wheelbase:2.6;Dt(a+Rt*n/2,Zo,.035*(1-(Zo/Et)**2),mn),Dt(a-Rt*n/2,Zo,.035*(1-(Zo/Et)**2),vn),uo.addVectors(mn,vn).multiplyScalar(.5),mt.subVectors(mn,vn).normalize(),pn.crossVectors(mt,Yr).normalize(),Ya.crossVectors(pn,mt).normalize();const r=(ja(a+4)-ja(a-4))/8,i=Rt*o.MathUtils.clamp(-r*No*No*.0016,-.035,.035);if(rr.makeBasis(V0.copy(pn).negate(),Ya,mt),Wo.position.copy(uo),Wo.quaternion.setFromRotationMatrix(rr),Te&&Te.wheels){Te.spin=(Te.spin||0)+No*e/(Te.radius||.34),Dt(a+Rt*(3+n/2),Zo,0,Jo),Dt(a+Rt*(3-n/2),Zo,0,sr),Jo.sub(sr).normalize();const u=Math.atan2(mt.z*Jo.x-mt.x*Jo.z,mt.x*Jo.x+mt.z*Jo.z),x=Math.atan(n*u/3);Te.steer=(Te.steer||0)+(x-(Te.steer||0))*(1-Math.exp(-e*6)),ds(Te.wheels,Te.spin,o.MathUtils.clamp(Te.steer,-.5,.5))}Te&&(Te.group.rotation.z=i,Te.group.updateWorldMatrix(!0,!1),xa.uCarInv.value.copy(Te.group.matrixWorld).invert()),an.lerp(mt,1-Math.exp(-e*2.2)).normalize(),Fa.position.set(uo.x,0,uo.z)}function P0(){ca.position.x=Re.position.x,ca.position.z=Re.position.z,Ja.position.copy(Re.position)}const T0=new o.Vector3,U0=new o.Vector3;function At(e,t,a=!1){const n=a?an:mt,r=T0.crossVectors(n,Yr).normalize(),i=U0.crossVectors(r,n).normalize();return t.copy(uo).addScaledVector(r,e[0]*Rt).addScaledVector(i,e[1]).addScaledVector(n,e[2])}const wo=new o.Vector3,Do=new o.Vector3;let Ke=null;const Mn=new o.Vector3,Xr=new o.Vector3;let Zr=45;function D0(){const e=Te?Te.eye:new o.Vector3(.37,1,-.3);return[-e.x*Rt,e.y,e.z]}const bn=new o.PointLight(16774374,0,2.6,2);Wo.add(bn);function nn(e){Te&&(Te.glass.forEach(({m:t,o:a})=>t.opacity=e?Math.min(a,.1):a),bn.intensity=e?.9:0,bn.position.set(0,Te.eye.y-.3,Te.eye.z+.45))}const gn=new o.Vector3,cr=new o.Vector3,Ia=new o.Vector3,L0=new o.Vector3(0,1,0);function ir(e){return gn.crossVectors(mt,L0).normalize(),cr.crossVectors(gn,mt).normalize(),Ia.subVectors(e,uo),[Ia.dot(gn)*Rt,Ia.dot(cr),Ia.dot(mt)]}const N0=21,H0=(e,t=6)=>Math.log1p(Math.exp(t*e))/t;function B0(e,t,a){const n=Math.PI/2+e/N0*Math.PI*2,r=Math.sin(n),i=5.05+.75*Math.tanh(r*2.5);return At([r*i,1.5+1.7*H0(r+.2),Math.cos(n)*6.2],t),At([0,.6,0],a),44}const E0=["drone","chase","cockpit","wheel","aerial","roadside"],Qr={cockpit:.01,wheel:.02,chase:.15,drone:.25,aerial:.5,roadside:.25};let Oo={name:"drone",t:0},Bt=null;const Oa=[["drone",12],["wheel",7],["chase",8],["aerial",10],["roadside",0],["cockpit",8]];function I0(e,t,a){const n=Oo;switch(n.t+=e,n.name){case"chase":return At([Math.sin(n.t*.31)*.45,1.6,-7.4],t,!0),At([0,.75,4],a,!0),50;case"cockpit":{const r=D0(),i=Math.sin(n.t*1.9)*.004+Math.sin(n.t*.7)*.003;return At([r[0],r[1]+i,r[2]],t),At([r[0]*.55,r[1]-.17,r[2]+14],a),66}case"wheel":return At([1.55,.34,2.9],t),At([.85,.32,-.7],a),46;case"aerial":{const r=Math.sin(n.t/30*Math.PI*2);return At([17+5*r,24+2*Math.sin(n.t*.17),-26+7*r],t),At([-1,0,13],a),40}case"roadside":return(n.anchor===void 0||Rt*(Bo-n.anchor)>30)&&(n.anchor=Bo+Rt*(70+Math.random()*30),n.passes=(n.passes||0)+1,Ke=null,Mo=!1),Dt(n.anchor-(Bo-Kr()),-4.05,1.05,t),a.copy(uo).addScaledVector(Ya,.55),o.MathUtils.clamp(9+t.distanceTo(uo)*.5,14,48);default:return B0(n.t,t,a)}}function Sn(e,t){const a=Oo.name;Oo={name:e,t:0},Re.near=Qr[e]||.05,Re.updateProjectionMatrix(),nn(e==="cockpit"),t==="blend"&&a!=="roadside"&&e!=="roadside"?Ke={fromL:ir(Mn),lookL:ir(Xr),fov:Zr,t:0,dur:1.6,local:!0}:(Ke=null,Mo=!1)}function lc(e){if(!Ct){if(e==="auto"){Bt={i:0,t:0},Sn(Oa[0][0],"cut");return}E0.includes(e)&&(Bt=null,Sn(e,"blend"))}}function W0(e){Bt.t+=e;const[t,a]=Oa[Bt.i];(t==="roadside"?(Oo.passes||0)>=2:Bt.t>a)&&(Bt.i=(Bt.i+1)%Oa.length,Bt.t=0,Sn(Oa[Bt.i][0],"cut"))}let wa=null,Ct=null;const Xa=e=>[-Rt*e[0],e[1],e[2]];function O0(e){const t=(a,n,r)=>{a[n]!==r&&(a[n]=r,(n==="map"||n==="vertexColors")&&(a.needsUpdate=!0))};if(e&&Io.paints[e]){const a=Io.paints[e];Te.paintMats.forEach(n=>{t(n,"map",null),t(n,"vertexColors",!1),n.color.setRGB(...a.color,o.LinearSRGBColorSpace),n.metalness=a.metal,n.roughness=a.rough}),Te.paint=e}else Te.paintMats.forEach(a=>{const n=a.userData.src;t(a,"map",n.map),t(a,"vertexColors",n.vertexColors),a.color.copy(n.color),a.metalness=n.metalness,a.roughness=n.roughness}),Te.paint=null}const q0=()=>new Promise(e=>requestAnimationFrame(()=>e()));function G0(e){const t=new Set,a=n=>{n&&n.isTexture&&!n.isRenderTargetTexture&&t.add(n)};return e.traverse(n=>{[].concat(n.material||[]).forEach(r=>{Object.values(r).forEach(a),r.uniforms&&Object.values(r.uniforms).forEach(i=>i&&a(i.value))})}),et.environment&&a(et.environment),[...t]}async function Jr(e=2,t=!1){const a=G0(et);for(let i=0;i<a.length;i++)await qa(),De.initTexture(a[i]);const n=De.getRenderTarget();De.setRenderTarget(nt);const r=De.compileAsync(et,Re);De.setRenderTarget(n),await r,await j0(),(t||!fr)&&(fr=!0,await $0());for(let i=0;i<e;i++)await qa(),K0(),await q0()}let lr=!1,fr=!1;async function j0(){if(lr)return;lr=!0;const e=new Set,t=new Set,a=(u,x)=>u&&u.isMaterial&&x.add(u);$t.passes.forEach((u,x)=>{const g=x===$t.passes.length-1?t:e;a(u.material,g),u.fsQuad&&a(u.fsQuad.material,g),u.quad&&a(u.quad.material,g);for(const d of Object.values(u))a(d,g),Array.isArray(d)&&d.forEach(f=>a(f,g))});const n=new o.OrthographicCamera(-1,1,1,-1,0,1),r=new o.PlaneGeometry(2,2),i=De.getRenderTarget();for(const[u,x]of[[e,$t.renderTarget1],[t,null]]){if(!u.size)continue;const g=new o.Scene;u.forEach(f=>{const v=new o.Mesh(r,f);v.frustumCulled=!1,g.add(v)}),De.setRenderTarget(x);const d=De.compileAsync(g,n);De.setRenderTarget(i);try{await d}catch{}}r.dispose()}async function $0(){const e=[];et.traverse(f=>{f.frustumCulled&&(f.isMesh||f.isPoints)&&(f.frustumCulled=!1,e.push(f))}),lo&&lo.showAll();const t=[];et.traverse(f=>{(f.isMesh||f.isPoints)&&f.visible&&t.push(f)});const a=new o.Vector4,n=new o.Vector4;let r=!1,i=!0,u=!0;const x=new Set,g=f=>{const v=f.geometry;return(v.index?v.index.count:v.attributes.position?v.attributes.position.count:0)/3*(f.count||1)},d=f=>{t.forEach(v=>v.visible=!f),f&&(a.copy(nt.viewport),n.copy(nt.scissor),r=nt.scissorTest,i=De.shadowMap.autoUpdate,u=De.autoClear),f?(nt.viewport.set(0,0,8,8),nt.scissor.set(0,0,8,8),nt.scissorTest=!0,De.shadowMap.autoUpdate=!1,De.autoClear=!0,Re.layers.enableAll()):(nt.viewport.copy(a),nt.scissor.copy(n),nt.scissorTest=r,De.shadowMap.autoUpdate=i,De.autoClear=u,Re.layers.set(0))};for(let f=0;f<t.length;){await qa(),d(!0);let v=0,p=0;const b=[];for(;f<t.length&&(v<25e4&&p<3||!b.length);){const S=t[f++];b.push(S),v+=g(S);for(const s of[].concat(S.material||[]))x.has(s)||(x.add(s),p++)}b.forEach(S=>S.visible=!0),De.setRenderTarget(nt),De.render(et,Re),De.setRenderTarget(null),d(!1)}e.forEach(f=>f.frustumCulled=!0),lo&&(lo.endShowAll(),lo.update(Re.position))}function K0(){const e=Ct;Ct=null,es(1/60,!0),Ct=e,Mo=!1}let ur=null,na=Promise.resolve();function Dn(e,t=null,a=1){const n=`${e}|${t}|${a}`;return na=na.then(async()=>{ur!==n&&(Io||(Io=await fetch(Mr).then(r=>r.json())),await ts,await F0(e),O0(t),Rt=a,Un(0),an.copy(mt),await Za(Te,1),await Za(Te,-1),await Jr(1),ur=n)}).catch(r=>console.error(r)),na}async function Y0(e,t,a){return await Dn(e,t,a),Rt=a,Bo=40+Math.random()*it,No=Tn/3.6,Un(0),an.copy(mt),Oo={name:"drone",t:0},Bt=null,Ke=null,nn(!0),Mo=!1,{eye:Te.eye.clone(),box:Te.box.clone(),enter:await Za(Te,1),exit:await Za(Te,-1)}}async function Za(e,t){const a=t>0?"openL":"openR";if(e[a])return e[a];const n=e.group;n.updateWorldMatrix(!0,!0);const r=e.eye,i=.85,u=r.y-.5,x=.03,g=31,d=r.z-1.1,f=.04,v=56,p=new Uint8Array(g*v),b=new o.Matrix4().copy(n.matrixWorld).invert(),S=new o.Matrix4,s=new o.Vector3,h=new o.Vector3,M=new o.Vector3;for(const y of e.hitMeshes){y.updateWorldMatrix(!0,!1),S.multiplyMatrices(b,y.matrixWorld);const l=y.geometry.attributes.position,A=y.geometry.index,k=A?A.count:l.count;for(let _=0;_+2<k;_+=3){_%1536===0&&Pt()&&await Tt();const O=A?A.getX(_):_,q=A?A.getX(_+1):_+1,te=A?A.getX(_+2):_+2;if(s.fromBufferAttribute(l,O).applyMatrix4(S),h.fromBufferAttribute(l,q).applyMatrix4(S),M.fromBufferAttribute(l,te).applyMatrix4(S),Math.max(s.x*t,h.x*t,M.x*t)<i)continue;const Q=Math.min(s.y,h.y,M.y),m=Math.max(s.y,h.y,M.y),L=Math.min(s.z,h.z,M.z),K=Math.max(s.z,h.z,M.z),he=Math.max(0,Math.floor((Q-u)/x)),oe=Math.min(g-1,Math.ceil((m-u)/x)),re=Math.max(0,Math.floor((L-d)/f)),$=Math.min(v-1,Math.ceil((K-d)/f));if(he>oe||re>$)continue;const G=(h.z-M.z)*(s.y-M.y)+(M.y-h.y)*(s.z-M.z);for(let J=he;J<=oe;J++){const de=u+J*x;for(let ve=re;ve<=$;ve++){const Ue=d+ve*f;if(Math.abs(G)<1e-9){p[J*v+ve]=1;continue}const ke=((h.z-M.z)*(de-M.y)+(M.y-h.y)*(Ue-M.z))/G,Be=((M.z-s.z)*(de-M.y)+(s.y-M.y)*(Ue-M.z))/G,We=1-ke-Be;ke>=-.02&&Be>=-.02&&We>=-.02&&(p[J*v+ve]=1)}}}}const C=[];for(let y=0;y<g;y++)for(let l=0;l<v;l++)p[y*v+l]&&C.push([u+y*x,d+l*f]);let U=null,H=-1e9;for(let y=0;y<g;y++)for(let l=0;l<v;l++){if(l===0&&Pt()&&await Tt(),p[y*v+l])continue;const A=u+y*x,k=d+l*f;let _=.3;for(const[q,te]of C){const Q=Math.hypot(A-q,k-te);Q<_&&(_=Q)}const O=Math.min(_,.2)*4-Math.abs(A-r.y)*.5-Math.abs(k-r.z)*.25;O>H&&(H=O,U={y:A,z:k,clear:_,blocked:C.length})}return e[a]=U||{y:r.y,z:r.z,clear:0}}function X0(e,t,a){Ct={pos:e,look:t,fov:a},Re.near=.01,Re.updateProjectionMatrix(),nn(!0)}function fc(){const e=Ct;Ct=null,nn(!1),Oo={name:"drone",t:0},Bt=null,Re.near=.08,Re.updateProjectionMatrix(),Ke={fromL:Xa(e.pos),lookL:Xa(e.look),fov:e.fov,t:0,dur:3.6,local:!0}}let hr=0;function es(e,t=!0){Sa.value+=e,Un(e);let a;if(Ct?(At(Xa(Ct.pos),wo),At(Xa(Ct.look),Do),a=Ct.fov):(Bt&&W0(e),a=I0(e,wo,Do)),Ke&&!Ct){Ke.local&&(At(Ke.fromL,Ke.from||(Ke.from=new o.Vector3)),At(Ke.lookL,Ke.look||(Ke.look=new o.Vector3))),Ke.t+=e;const r=Math.min(1,Ke.t/Ke.dur),i=r*r*r*(r*(r*6-15)+10);wo.lerpVectors(Ke.from,wo,i),Do.lerpVectors(Ke.look,Do,i),a=Ke.fov+(a-Ke.fov)*i,r>=1&&(Ke=null)}wa&&(wo.set(...wa.p),Do.set(...wa.l),a=wa.fov),Ct||(Re.near=Ke?.03:Qr[Oo.name]||.05);const n=!Ct&&Re.aspect<.9?Math.min(80,a*(1+(.9-Re.aspect)*.9)):a;if(Re.position.copy(wo),Re.lookAt(Do),(Math.abs(Re.fov-n)>.01||Re.near!==hr)&&(Re.fov=n,Re.updateProjectionMatrix(),hr=Re.near,Co.updateFrustums()),wo.distanceToSquared(Mn)>900&&(Mo=!1),Mn.copy(wo),Xr.copy(Do),Zr=a,!t){Mo=!1;return}lo&&lo.update(Re.position),P0(),Re.updateMatrixWorld(),Co.update(),Ba.multiplyMatrices(Re.projectionMatrix,Re.matrixWorldInverse),ta.uniforms.uInvVP.value.copy(Ba).invert(),ta.uniforms.uPrevVP.value.copy(Mo?Zn:Ba),ta.uniforms.uAmt.value=e>0?o.MathUtils.clamp(1/120/e,0,1.5):0,ta.uniforms.uCar.value.copy(uo).addScaledVector(Ya,.6),Zn.copy(Ba),Mo=!0,sa.uniforms.uTime.value=Sa.value%100,$t.render(e)}const uc=z0;let lo=null;const ts=Ds({L:it,SEA:Wt,ROAD:Et,point:Dt,frame:Aa,mountainH:Ma,seaH:Ht,mountainFn:c0,seaFn:i0,isMobile:Ga,world:za,csmify:ka,timeU:Sa,terrainMat:Wr,grassFadeU:Br,tFadeFree:g0,aniso:_a,SUN:It,densMul:[1,.7,.45,.3][Eo],houses:eo.nearSpec||[]}).then(e=>{lo=e,e.setScale(Ka[Eo].grass)});et.traverse(e=>{e.material&&[].concat(e.material).forEach(ka)});et.traverse(e=>{e.isLight&&e.layers.enableAll()});async function hc(e,t,a){Io||(Io=await fetch(Mr).then(n=>n.json())),await ts,await Dn(e,t,a),na=na.then(()=>Jr(2)).catch(n=>console.error(n)),await na}export{E0 as cameras,kn as canvas,Qn as hooks,uc as names,Dn as preload,Y0 as prepare,fc as releaseToOrbit,lc as setCamera,X0 as setManual,ic as setSize,es as tick,hc as warm};
