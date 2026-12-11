import*as o from"three";import{GLTFLoader as lr}from"three/addons/loaders/GLTFLoader.js";import{DRACOLoader as fr}from"three/addons/loaders/DRACOLoader.js";import{CSM as ur}from"three/addons/csm/CSM.js";import{EffectComposer as hr}from"three/addons/postprocessing/EffectComposer.js";import{Pass as dr,FullScreenQuad as pr}from"three/addons/postprocessing/Pass.js";import{ShaderPass as mr}from"three/addons/postprocessing/ShaderPass.js";import{UnrealBloomPass as vr}from"three/addons/postprocessing/UnrealBloomPass.js";import{OutputPass as gr}from"three/addons/postprocessing/OutputPass.js";import{F as wr,T as xr,g as yr,u as tn}from"./main-np7HWXcX.js";import"three/addons/objects/Reflector.js";import"three/addons/postprocessing/RenderPass.js";import"three/addons/utils/BufferGeometryUtils.js";const va=(e,t,n)=>Math.min(n,Math.max(t,e)),wt=(e,t,n)=>{const a=va((n-e)/(t-e),0,1);return a*a*(3-2*a)},yt=4,Ne=256,ht=yt*Ne,Ue={broad:0,olive:1,pine:2,cypress:3,oleander:4,cistus:5,broom:6,bougain:7,bark:8,macchia:9,lemon:10,solid:11};function so(e){let t=e*48271%2147483647;return t<=0&&(t+=2147483646),()=>((t=t*16807%2147483647)-1)/2147483646}function br(){const e=()=>{const l=document.createElement("canvas");return l.width=l.height=ht,l},t=e(),n=e(),a=t.getContext("2d"),r=n.getContext("2d");r.fillStyle="#000",r.fillRect(0,0,ht,ht);const c={0:"#3b6a26",1:"#7b8a5c",2:"#3a5a2c",3:"#25421f",4:"#4a7a30",5:"#6a8a50",6:"#5a8a30",7:"#4a7a30",8:"#6b5a49",9:"#6a8a45",10:"#3b6a26",11:"#ffffff"};function h(l,g,y,A,x,W){l.beginPath(),l.moveTo(0,0),l.bezierCurveTo(A,-y*.25,A*.85,-y*.75,0,-y),l.bezierCurveTo(-A*.85,-y*.75,-A,-y*.25,0,0),l.closePath(),l.fillStyle=g==="a"?"#fff":x,l.fill(),W&&g==="c"&&(l.strokeStyle=W,l.lineWidth=Math.max(.6,A*.14),l.beginPath(),l.moveTo(0,-y*.04),l.lineTo(0,-y*.92),l.stroke())}const w=(l,g,y)=>{const A=l.map((x,W)=>Math.round(x+(g[W]-x)*y));return`rgb(${A[0]},${A[1]},${A[2]})`};function u(l,g,y,A,x){const W=so(A),N=y%yt*Ne,p=Math.floor(y/yt)*Ne;if(l.save(),l.beginPath(),l.rect(N+3,p+3,Ne-6,Ne-6),l.clip(),l.translate(N+Ne/2,p+Ne/2),x.twig&&g==="c"){l.strokeStyle="#5a4630",l.lineWidth=2;for(let i=0;i<x.twig;i++){const S=W()*6.28;l.beginPath(),l.moveTo(0,0),l.quadraticCurveTo(Math.cos(S)*50,Math.sin(S)*50,Math.cos(S+.3)*96,Math.sin(S+.3)*96),l.stroke()}}for(let i=0;i<x.n;i++){const S=i/x.n,R=Math.sqrt(W())*x.spread,_=W()*6.28;l.save(),l.translate(Math.cos(_)*R,Math.sin(_)*R),l.rotate(_+Math.PI/2+(W()<.28?Math.PI:0)+(W()-.5)*x.scatter);const B=x.len[0]+W()*(x.len[1]-x.len[0]),H=x.wid[0]+W()*(x.wid[1]-x.wid[0]),X=va(S*.8+W()*.4,0,1);if(x.needle){g==="a"?l.strokeStyle="#fff":l.strokeStyle=w(x.dark,x.light,X),l.lineWidth=H;for(let K=0;K<x.needle;K++){const d=(K/x.needle-.5)*1.5+(W()-.5)*.2;l.beginPath(),l.moveTo(0,0),l.lineTo(Math.sin(d)*B,-Math.cos(d)*B),l.stroke()}}else l.scale(1,1),h(l,g,B,H,w(x.dark,x.light,X),x.rib?w(x.light,[255,255,220],.35):null),x.silver&&W()<x.silver&&g==="c"&&(l.globalAlpha=.55,h(l,g,B,H*.9,"rgb(206,214,190)",null),l.globalAlpha=1);l.restore()}if(x.flowers)for(let i=0;i<x.flowers.n;i++){const S=Math.sqrt(W())*(x.spread*.92),R=W()*6.28,_=Math.cos(R)*S,B=Math.sin(R)*S,H=x.flowers.size*(.7+W()*.6),X=x.flowers.cols[Math.floor(W()*x.flowers.cols.length)];if(x.flowers.round)l.fillStyle=g==="a"?"#fff":X,l.beginPath(),l.ellipse(_,B,H,H*x.flowers.round,W()*3,0,6.28),l.fill(),g==="c"&&(l.fillStyle="rgba(255,255,255,0.28)",l.beginPath(),l.ellipse(_-H*.2,B-H*.25,H*.45,H*.3,0,0,6.28),l.fill());else{for(let K=0;K<5;K++){const d=K/5*6.28+_;l.fillStyle=g==="a"?"#fff":X,l.beginPath(),l.arc(_+Math.cos(d)*H*.62,B+Math.sin(d)*H*.62,H*.6,0,6.28),l.fill()}g==="c"&&x.flowers.eye&&(l.fillStyle=x.flowers.eye,l.beginPath(),l.arc(_,B,H*.3,0,6.28),l.fill())}}l.restore()}const v={[Ue.broad]:{n:230,spread:98,len:[26,40],wid:[8,13],dark:[18,46,24],light:[76,124,58],scatter:1.6,rib:!0,twig:6},[Ue.olive]:{n:280,spread:100,len:[34,50],wid:[4.5,7],dark:[54,74,54],light:[124,148,108],scatter:1.9,silver:.45,twig:8},[Ue.pine]:{n:80,spread:90,len:[50,74],wid:[1.5,2.1],needle:16,dark:[18,42,30],light:[74,112,58],scatter:1.7},[Ue.cypress]:{n:420,spread:96,len:[14,22],wid:[5,8],dark:[11,28,19],light:[42,70,38],scatter:2.4},[Ue.oleander]:{n:170,spread:96,len:[32,46],wid:[5.5,8],dark:[24,58,32],light:[78,124,58],scatter:1.5,rib:!0,twig:4,flowers:{n:15,size:13,cols:["#e8588c","#f07aa4","#f7a6c0","#fff0f4"],eye:"#f6d27a"}},[Ue.cistus]:{n:200,spread:96,len:[20,30],wid:[6,9],dark:[70,96,62],light:[150,176,120],scatter:1.8,flowers:{n:22,size:11,cols:["#ffffff","#f6f1f6","#f3dce8"],eye:"#f2c230"}},[Ue.broom]:{n:230,spread:98,len:[30,48],wid:[1.7,2.4],needle:3,dark:[40,96,36],light:[112,164,60],scatter:2,flowers:{n:46,size:7.5,cols:["#f9c80e","#fbd83a","#f5b700"],round:.75}},[Ue.bougain]:{n:140,spread:96,len:[26,36],wid:[8,12],dark:[32,70,30],light:[82,130,50],scatter:1.7,twig:4,flowers:{n:60,size:10,cols:["#c2185b","#d81b78","#e640a0","#b0125a"],round:.8}},[Ue.macchia]:{n:300,spread:100,len:[22,34],wid:[3.6,5.6],dark:[46,70,46],light:[112,142,86],scatter:2,twig:6},[Ue.lemon]:{n:200,spread:98,len:[30,44],wid:[10,15],dark:[16,46,22],light:[66,116,44],scatter:1.5,rib:!0,twig:5,flowers:{n:9,size:15,cols:["#f1d02a","#e8c21c","#f4dc50"],round:1.25}}};for(const[l,g]of Object.entries(v))for(const[y,A]of[[a,"c"],[r,"a"]]){const x=+l,W=x%yt*Ne,N=Math.floor(x/yt)*Ne;A==="c"&&(y.fillStyle=c[x],y.fillRect(W,N,Ne,Ne)),u(y,A,x,1e3+x*17,g)}{const l=Ue.bark,g=l%yt*Ne,y=Math.floor(l/yt)*Ne,A=so(77);a.fillStyle="#74634f",a.fillRect(g,y,Ne,Ne);for(let p=0;p<90;p++){const i=g+A()*Ne,S=2+A()*7,R=40+A()*160,_=y+A()*(Ne-R);a.fillStyle=A()<.55?`rgba(40,30,22,${.25+A()*.3})`:`rgba(190,175,150,${.15+A()*.25})`,a.fillRect(i,_,S,R)}r.fillStyle="#fff",r.fillRect(g,y,Ne,Ne);const x=Ue.solid,W=x%yt*Ne,N=Math.floor(x/yt)*Ne;a.fillStyle="#fff",a.fillRect(W,N,Ne,Ne),r.fillStyle="#fff",r.fillRect(W,N,Ne,Ne)}const f=a.getImageData(0,0,ht,ht).data,m=r.getImageData(0,0,ht,ht).data,b=new Uint8Array(ht*ht*4);for(let l=0;l<ht*ht;l++)b[l*4]=f[l*4],b[l*4+1]=f[l*4+1],b[l*4+2]=f[l*4+2],b[l*4+3]=m[l*4];const M=new o.DataTexture(b,ht,ht,o.RGBAFormat);return M.colorSpace=o.SRGBColorSpace,M.generateMipmaps=!0,M.minFilter=o.LinearMipmapLinearFilter,M.magFilter=o.LinearFilter,M.wrapS=M.wrapT=o.ClampToEdgeWrapping,M.anisotropy=4,M.needsUpdate=!0,M}const qo=e=>{const n=1/yt,a=e%yt*n+.012*n,r=Math.floor(e/yt)*n+.012*n;return[a,r,n*(1-2*.012),n*(1-2*.012)]};class No{constructor(){this.P=[],this.N=[],this.UV=[],this.C=[],this.W=[],this.I=[]}quad(t,n,a,r,c,h,w,u,v){const f=this.P.length/3;[t,n,a,r].forEach((g,y)=>{this.P.push(g.x,g.y,g.z),this.N.push(c.x,c.y,c.z),this.C.push(w[0],w[1],w[2]),this.W.push(u,v)});const[m,b,M,l]=h;this.UV.push(m,b,m+M,b,m,b+l,m+M,b+l),this.I.push(f,f+1,f+2,f+1,f+3,f+2)}geo(){const t=new o.BufferGeometry;return t.setAttribute("position",new o.Float32BufferAttribute(this.P,3)),t.setAttribute("normal",new o.Float32BufferAttribute(this.N,3)),t.setAttribute("uv",new o.Float32BufferAttribute(this.UV,2)),t.setAttribute("color",new o.Float32BufferAttribute(this.C,3)),t.setAttribute("aW",new o.Float32BufferAttribute(this.W,2)),t.setIndex(this.I),t.computeBoundingSphere(),t}}const rt=(e,t,n)=>new o.Vector3(e,t,n),ia=new o.Vector3,Ta=new o.Vector3;new o.Vector3;const To=new o.Vector3;function Mr(e,t,n,a,r,c,h,w,u,v){To.set(0,1,0),Math.abs(n.y)>.92&&To.set(1,0,0),ia.crossVectors(To,n).normalize(),Ta.crossVectors(n,ia);const f=Math.cos(u),m=Math.sin(u),b=ia.clone().multiplyScalar(f).addScaledVector(Ta,m),M=Ta.clone().multiplyScalar(f).addScaledVector(ia,-m);b.multiplyScalar(r/2),M.multiplyScalar(c/2);const l=t.clone().sub(b).sub(M),g=t.clone().add(b).sub(M),y=t.clone().sub(b).add(M),A=t.clone().add(b).add(M);e.quad(l,g,y,A,a,qo(h),w,v,1)}function Ko(e,t,n,a){for(const r of n){const[c,h,w]=r.c,[u,v,f]=r.r;for(let m=0;m<r.n;m++){const b=t()*Math.PI*2;let M=t()*2-1;a.topOnly&&(M=Math.abs(M)*.9+.1),a.flatBottom&&M<-.35&&(M=-.35+t()*.5);const l=Math.sqrt(1-M*M),g=rt(l*Math.cos(b),M,l*Math.sin(b)),y=Math.pow(t(),1.7)*(a.depth??.55),A=rt(c+g.x*u*(1-y),h+g.y*v*(1-y),w+g.z*f*(1-y)),x=rt(g.x/u,g.y/v+(a.up??.18)/Math.max(v,.3),g.z/f).normalize(),W=rt(x.x*.75+(t()-.5),x.y*.75+(t()-.5),x.z*.75+(t()-.5)).normalize(),N=.5+.5*g.y,p=va((1-y*1.25)*(.62+.38*N)*(.92+t()*.16),.36,1.08),i=.5+.5*g.y,S=[p*(1+.07*i),p*(1+.02*i),p*(1-.1*i)],R=a.size*(.75+t()*.55);Mr(e,A,W,x,R*(a.aspectW??1),R*(a.aspectH??1),r.cell??a.cell,S,t()*6.28,va(.35+.65*(A.y/(a.H||4)),0,1))}}}function Go(e,t,n,a,r,c=Ue.bark){const h=t.length,w=qo(c),u=[];let v=0;for(let f=0;f<h;f++){const m=t[f],b=t[Math.min(h-1,f+1)].clone().sub(t[Math.max(0,f-1)]).normalize();To.set(1,0,0),Math.abs(b.x)>.9&&To.set(0,0,1);const M=new o.Vector3().crossVectors(b,To).normalize(),l=new o.Vector3().crossVectors(b,M);f>0&&(v+=m.distanceTo(t[f-1]));const g=[];for(let y=0;y<=a;y++){const A=y/a*Math.PI*2,x=M.clone().multiplyScalar(Math.cos(A)).addScaledVector(l,Math.sin(A)),W=m.clone().addScaledVector(x,n[f]);e.P.push(W.x,W.y,W.z),e.N.push(x.x,x.y,x.z),e.C.push(r,r*.92,r*.82),e.W.push(f===0?0:.12,0),e.UV.push(w[0]+y/a*w[2],w[1]+v*.35%1*w[3]),g.push(e.P.length/3-1)}u.push(g)}for(let f=0;f<h-1;f++)for(let m=0;m<a;m++){const b=u[f][m],M=u[f][m+1],l=u[f+1][m],g=u[f+1][m+1];e.I.push(b,M,l,M,g,l)}}const zn=(e,t,n,a=5,r=.18)=>{const c=e()*6.28,h=Math.cos(c)*n,w=Math.sin(c)*n,u=e()*6,v=[];for(let f=0;f<a;f++){const m=f/(a-1);v.push(rt(h*m*m+Math.sin(u+m*5)*r*m,t*m,w*m*m+Math.cos(u+m*4)*r*m))}return v};function Sr(e,t){const n=so(e),a=new No,r=7.5+n()*4,c=zn(n,r,.5+n()*1.3,t?3:6,.25);Go(a,c,c.map((v,f)=>(.46-f*.045)*(f===0?1.35:1)),t?4:7,.8);const h=c[c.length-1],w=t?3:4,u=[];for(let v=0;v<w;v++){const f=v/w*6.28+n(),m=v===0?0:2.2+n()*1.5;if(u.push({c:[h.x+Math.cos(f)*m,h.y-.3+n()*1+(v===0?.4:0),h.z+Math.sin(f)*m],r:[3+n()*1.1,.95+n()*.4,3+n()*1.1],n:t?8:34,cell:Ue.pine}),v>0&&!t){const b=[h.clone(),rt(h.x+Math.cos(f)*m*.5,h.y-.1,h.z+Math.sin(f)*m*.5),rt(h.x+Math.cos(f)*m,u[v].c[1]-.3,h.z+Math.sin(f)*m)];Go(a,b,[.1,.07,.05],4,.7)}}return Ko(a,n,u,{size:t?4.2:2,H:h.y+1,depth:.45,up:.55,cell:Ue.pine,flatBottom:!0}),a.geo()}function zr(e,t){const n=so(e),a=new No,r=8+n()*4.5,c=.62+n()*.3;return Ko(a,n,[{c:[0,r*.5+.2,0],r:[c,r*.5,c],n:t?10:70,cell:Ue.cypress}],{size:t?2.6:1.15,aspectH:t?1.7:1.35,H:r,depth:.5,up:.05}),a.geo()}function Ar(e,t){const n=so(e),a=new No,r=[],c=3;for(let h=0;h<c;h++){const w=h/c*6.28+n()*.8,u=.9+n()*.8,v=2.1+n()*.8,f=[rt(0,0,0),rt(Math.cos(w)*.2,.9,Math.sin(w)*.2),rt(Math.cos(w)*u*.6,v*.7,Math.sin(w)*u*.6),rt(Math.cos(w)*u,v,Math.sin(w)*u)];t?h===0&&Go(a,f,[.2,.15,.1,.06],3,.8):Go(a,f,[.2-h*.02,.15,.1,.06],6,.8),r.push({c:[Math.cos(w)*u,v+.45,Math.sin(w)*u],r:[1.6+n()*.5,1+n()*.3,1.6+n()*.5],n:t?5:20,cell:Ue.olive})}return Ko(a,n,r,{size:t?2.4:.95,H:3.5,depth:.5,up:.2,flatBottom:!0}),a.geo()}function Cr(e,t){const n=so(e),a=new No,r=zn(n,1.5,.2,t?3:4,.1);Go(a,r,r.map((h,w)=>.17-w*.02),t?4:6,.8);const c=r[r.length-1];return Ko(a,n,[{c:[c.x,c.y+1.35,c.z],r:[1.7,1.5,1.7],n:t?12:56,cell:Ue.lemon}],{size:t?2.3:.9,H:3.5,depth:.55,up:.25,flatBottom:!0}),a.geo()}function Rr(e,t,n,a=1){const r=so(e),c=new No,h=(1+r()*.7)*a,w=(.55+r()*.35)*a,u=[{c:[0,w*.82,0],r:[h,w,h*(.8+r()*.3)],n:t?5:26,cell:n}];return!t&&r()<.6&&u.push({c:[h*.6,w*.65,h*.3],r:[h*.6,w*.7,h*.6],n:12,cell:n}),Ko(c,r,u,{size:(t?1.7:.72)*a,H:2,depth:.5,up:.25,flatBottom:!0}),c.geo()}function _r(e,t){const n=so(e),a=new No,r=t?7:16,c=qo(Ue.solid);for(let h=0;h<r;h++){const w=h/r*6.28*1.7+n()*.5,u=.25+n()*1.1,v=.9+n()*.5,f=.17+n()*.05,m=rt(Math.cos(w),0,Math.sin(w)),b=rt(-Math.sin(w),0,Math.cos(w)),M=t?2:4,l=[];for(let g=0;g<=M;g++){const y=g/M,A=u*(1-.7*y*y),x=v*y,W=m.clone().multiplyScalar(Math.sin(A)*x*(.7+.3*y)).add(rt(0,Math.cos(A)*x*.9-.35*y*y*v*(u>.9?1:.3),0)),N=f*Math.sin(Math.PI*Math.min(1,y*1.15+.12))*(1-.1*y),p=[.022+.07*y,.05+.085*y,.04+.05*y],i=rt(m.x*.5,.85,m.z*.5).normalize(),S=a.P.length/3;for(const R of[-1,1]){const _=W.clone().addScaledVector(b,N*R);a.P.push(_.x,_.y,_.z),a.N.push(i.x,i.y,i.z),a.C.push(p[0],p[1],p[2]),a.W.push(y*.5,.1),a.UV.push(c[0]+.3*c[2],c[1]+.3*c[3])}l.push(S)}for(let g=0;g<M;g++)a.I.push(l[g],l[g]+1,l[g+1],l[g]+1,l[g+1]+1,l[g+1])}return a.geo()}const on={pine:{make:Sr,vars:2},cypress:{make:zr,vars:1},olive:{make:Ar,vars:2},lemon:{make:Cr,vars:1},bush:{make:(e,t)=>Rr(e,t,Ue.broad,1),vars:2},agave:{make:_r,vars:2}},an={pine:{group:"pine",rad:3.3,tree:!0},cypress:{group:"cypress",rad:1.2,tree:!0},olive:{group:"olive",rad:2.6,tree:!0},lemon:{group:"lemon",rad:2.2,tree:!0},macchia:{group:"bush",cell:Ue.macchia,size:1,rad:1.5},broadb:{group:"bush",cell:Ue.broad,size:.95,rad:1.4},oleander:{group:"bush",cell:Ue.oleander,size:1.05,rad:1.6},cistus:{group:"bush",cell:Ue.cistus,size:.8,rad:1.1},broom:{group:"bush",cell:Ue.broom,size:.95,rad:1.3},bougain:{group:"bush",cell:Ue.bougain,size:.9,rad:1.4},agave:{group:"agave",rad:1.1}},Vr=o.ShaderChunk.lights_physical_pars_fragment.replace("reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );",`reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
  {
    // thin leaves pass light: sun behind the foliage as seen from the camera (glow), and sun on the far side of the leaf (wrap)
    float bk = saturate( -dot( geometryViewDir, directLight.direction ) );
    float wr = saturate( -dot( geometryNormal, directLight.direction ) );
    reflectedLight.directDiffuse += directLight.color * material.diffuseColor * vec3( 1.1, 1.0, 0.45 ) * ( pow( bk, 2.2 ) * 1.5 + wr * 0.32 ) * fTrans;
  }`);function nn(e,t,n){const a=new o.MeshStandardMaterial({map:e,vertexColors:!0,side:o.DoubleSide,roughness:.78,metalness:0,envMapIntensity:.45,alphaTest:.5});return t&&(a.defines={FLORA_FAR:""}),a.onBeforeCompile=r=>{r.uniforms.uTime=n.time,r.uniforms.uLod=n.lod,r.uniforms.uMax=n.max,r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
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
`+Vr).replace("#include <normal_fragment_begin>",o.ShaderChunk.normal_fragment_begin.replace("gl_FrontFacing ? 1.0 : - 1.0","1.0")).replace("#include <alphatest_fragment>",`
        { float thr = alphaTest * ( 1.0 - 0.4 * smoothstep( 25.0, 150.0, length( vViewPosition ) ) ); if ( diffuseColor.a < thr ) discard; }
        fTrans = vLeaf * smoothstep( 0.28, 0.95, vColor.g ) * 1.0;`)},a}async function kr(e){const{L:t,SEA:n,world:a,csmify:r,timeU:c,isMobile:h,DENS:w,sample:u,rng:v,vn:f,breathe:m,SUN:b,grids:M,aniso:l,copies:g,register:y}=e,A=br();A.anisotropy=Math.min(4,l||1),await m();const x={time:c,lod:{value:new o.Vector2(58,80)},max:{value:new o.Vector2(h?190:300,h?250:380)}},W=nn(A,!1,x),N=nn(A,!0,x);r(W),r(N);const p={};for(const[F,Z]of Object.entries(on)){p[F]=[];for(let xe=0;xe<Z.vars;xe++)p[F].push({near:Z.make(101+xe*53+F.length*7,!1),far:Z.make(101+xe*53+F.length*7,!0)});await m()}const i=[],S=new o.Vector3,R=new o.Vector3,_=new o.Quaternion,B=new o.Vector3,H=new o.Vector3(0,1,0),X=new o.Vector3,K=new Map,d=3.4,E=(F,Z)=>{const xe=Math.floor(F.x/d),he=Math.floor(F.z/d);for(let ve=-1;ve<=1;ve++)for(let ze=-1;ze<=1;ze++){const je=K.get(xe+ve+","+(he+ze));if(je){for(const Te of je)if((Te.x-F.x)**2+(Te.z-F.z)**2<Z*Z)return!1}}return!0},D=(F,Z)=>{let xe=F(),he=0;for(const[ve,ze]of Z)if(he+=ze,xe<he)return ve;return Z[Z.length-1][0]},ee=[["macchia",.3],["broadb",.16],["cistus",.14],["broom",.11],["oleander",.1],["agave",.1],["bougain",.09]],q=[["macchia",.38],["broadb",.2],["cistus",.13],["broom",.1],["oleander",.07],["agave",.12]],ue=[["cypress",.38],["pine",.24],["olive",.22],["lemon",.16]],U=[["pine",.32],["cypress",.28],["olive",.24],["lemon",.16]],j=[["pine",.42],["cypress",.18],["olive",.28],["lemon",.12]],$=new o.Vector3(-b.x,0,-b.z).normalize(),te=qo(Ue.broad);function oe(F,Z,xe,he,ve,ze,je,Te,Ve){const pe=an[Z],Fe=on[pe.group],ye=Math.floor(ve()*Fe.vars),De=ze*(pe.size??1)*(pe.tree?.78+ve()*.55:.7+ve()*.85);X.set(he.x,0,he.z).multiplyScalar(pe.tree?.12:.05);const Pe=H.clone().add(X).normalize();_.setFromUnitVectors(H,Pe).multiply(new o.Quaternion().setFromAxisAngle(H,ve()*6.283)),B.set(De*(.9+ve()*.2),De*(.85+ve()*.3),De*(.9+ve()*.2));const mt=S.clone().addScaledVector(he,-.12*De),Vt=new o.Matrix4().compose(mt,_,B),lt=.82+ve()*.32,at=(ve()-.5)*.12,Wt=new o.Color(lt*(1+at),lt,lt*(1-at*1.4));let Ht=[0,0];if(pe.cell!==void 0){const tt=qo(pe.cell);Ht=[tt[0]-te[0],tt[1]-te[1]]}if(i.push({type:Z,group:pe.group,v:ye,m:Vt,col:Wt,cell:Ht,s:je*F.ds,d:Ve,pos:mt,rad:pe.rad*De,G:F,fi:je,fj:Te}),pe.tree){const tt=Math.floor(xe.x/d)+","+Math.floor(xe.z/d);(K.get(tt)||K.set(tt,[]).get(tt)).push({x:xe.x,z:xe.z})}}async function ge(F,Z,xe){const he=v(xe),{nc:ve,NR:ze,cols:je}=F;for(let Te=0;Te<ze;Te++){for(let Ve=0;Ve<ve-1;Ve++){const pe=je[Ve];if(Z==="m"&&pe<1)continue;const Fe=Te*ve+Ve,ye=Fe*3,De=(Fe+1)*3,Pe=(Fe+ve)*3,mt=F.pos[De]-F.pos[ye],Vt=F.pos[De+1]-F.pos[ye+1],lt=F.pos[De+2]-F.pos[ye+2],at=F.pos[Pe]-F.pos[ye],Wt=F.pos[Pe+1]-F.pos[ye+1],Ht=F.pos[Pe+2]-F.pos[ye+2],tt=Math.hypot(Vt*Ht-lt*Wt,lt*at-mt*Ht,mt*Wt-Vt*at),ft=(F.soil[Fe]+F.soil[Fe+1]+F.soil[Fe+ve]+F.soil[Fe+ve+1])/4;if(F.pos[ye+1]<n+4)continue;const Kt=F.nor[ye+1],Mo=wt(.18,.62,Kt),lo=Te*F.ds;let kt,Ft,fo,Zt;const uo=wt(.38,.72,f(lo,pe,46,34,95)*.7+.3*f(lo,pe,17,13,96)),Qt=.25+1.5*wt(.3,.7,f(lo,pe,20,16,97)),So=wt(.12,.6,ft);if(Z==="m")pe<7?(kt=.16*wt(.1,.45,ft)*(.6+.8*Qt),Ft=.0048*wt(.3,.6,ft)*wt(2.4,3.8,pe)*(.4+1.4*uo),fo=ee,Zt=ue):pe<70?(kt=(.11*So+.02)*Qt,Ft=.016*wt(.18,.5,ft)*(.35+.65*Mo)*(.1+2.6*uo),fo=q,Zt=U):(kt=(.06*So+.01)*Qt,Ft=.011*wt(.18,.5,ft)*(.3+.7*Mo)*(.1+2.6*uo),fo=q,Zt=U);else{const s=wt(5,16,pe);kt=.1*So*(.4+.6*s)*Qt,Ft=.011*wt(.15,.5,ft)*s*(.3+.7*Mo)*(.1+2.4*uo),fo=q,Zt=j}const Eo=tt*kt*w,zo=tt*Ft*w;let ra=Math.floor(Eo)+(he()<Eo-Math.floor(Eo)?1:0),sa=Math.floor(zo)+(he()<zo-Math.floor(zo)?1:0);const ca=wt(25,200,pe);for(;ra-- >0;){const s=Te+he(),C=Ve+he();u(F,s,C,S,R),!(S.y<n+4)&&(Z==="s"&&pe<6&&he()<.5||oe(F,D(he,fo),S,R,he,1+1.3*ca,s,C,pe))}for(;sa-- >0;){const s=Te+he(),C=Ve+he();u(F,s,C,S,R),!(S.y<n+5||R.y<.2)&&E(S,d)&&oe(F,D(he,Zt),S,R,he,1+1*ca,s,C,pe)}}Te%40===0&&await m()}}await ge(M.m,"m",31),await ge(M.s,"s",32);for(const F of i){const Z=F.G,{nc:xe,NR:he,cols:ve}=Z,ze=F.rad*1.15,je=F.pos.x+$.x*ze*.35,Te=F.pos.z+$.z*ze*.35,Ve=Math.max(0,Math.floor(F.fi-ze*1.8/Z.ds)),pe=Math.min(he,Math.ceil(F.fi+ze*1.8/Z.ds));let Fe=0,ye=xe-1;const De=F.d-ze*1.8,Pe=F.d+ze*1.8;for(;Fe<xe-1&&ve[Fe+1]<De;)Fe++;for(;ye>0&&ve[ye-1]>Pe;)ye--;const mt=F.type==="agave"?.5:1;for(let Vt=Ve;Vt<=pe;Vt++)for(let lt=Fe;lt<=ye;lt++){const at=(Vt*xe+lt)*3,Wt=Z.pos[at]-je,Ht=(Z.pos[at+1]-F.pos.y)*.5,tt=Z.pos[at+2]-Te,ft=Math.sqrt(Wt*Wt+Ht*Ht+tt*tt)/ze;if(ft>=1)continue;const Kt=1-.55*(1-ft)*(1-ft)*mt;Z.col[at]*=Kt,Z.col[at+1]*=Kt,Z.col[at+2]*=Kt}}await m();const we=85,ke=40,Ce=180,Ge=new Map,Ze=(F,Z)=>{(Ge.get(F)||Ge.set(F,[]).get(F)).push(Z)};for(const F of i){const Z=(F.s%t+t)%t;Ze("f|"+Math.floor(Z/Ce)+"|"+F.group,F),F.d<we&&Ze("n|"+Math.floor(Z/ke)+"|"+F.group,F)}const Qe=[],Bt=(F,Z)=>{const xe=v(Z);for(let he=F.length-1;he>0;he--){const ve=Math.floor(xe()*(he+1));[F[he],F[ve]]=[F[ve],F[he]]}};let st=0;for(const[F,Z]of Ge){const[xe,he,ve]=F.split("|"),ze=xe==="n";Bt(Z,7+st++);const je=new Map;for(const Te of Z){const Ve=ze?Te.v:0;(je.get(Ve)||je.set(Ve,[]).get(Ve)).push(Te)}for(const[Te,Ve]of je){const Fe=p[ve][Te][ze?"near":"far"].clone();Fe.setAttribute("aCell",new o.InstancedBufferAttribute(new Float32Array(Ve.flatMap(De=>De.cell)),2));const ye=new o.InstancedMesh(Fe,ze?W:N,Ve.length);Ve.forEach((De,Pe)=>{ye.setMatrixAt(Pe,De.m),ye.setColorAt(Pe,De.col)}),ye.castShadow=!1,ye.receiveShadow=!0,ye.matrixAutoUpdate=!1,ye.frustumCulled=!0,ye.computeBoundingSphere(),g.forEach(De=>{const Pe=De===g[0]?ye:new o.InstancedMesh(Fe,ze?W:N,Ve.length);Pe!==ye&&(Pe.instanceMatrix=ye.instanceMatrix,Pe.instanceColor=ye.instanceColor,Pe.castShadow=!1,Pe.receiveShadow=!0,Pe.matrixAutoUpdate=!1,Pe.boundingSphere=ye.boundingSphere.clone()),Pe.position.z=-De*t,Pe.updateMatrix(),a.add(Pe);const mt=ye.boundingSphere.center.clone().applyMatrix4(Pe.matrix);Qe.push({mesh:Pe,c:mt,r:ye.boundingSphere.radius,near:ze,full:Ve.length,thin:!0})})}await m()}let _t=1;function bo(F){for(const Z of Qe){const xe=F.distanceTo(Z.c),he=x.lod.value,ve=x.max.value,ze=Z.near?xe-Z.r<he.y:xe+Z.r>he.x&&xe-Z.r<ve.y;Z.mesh.visible=ze,ze&&Z.near?Z.mesh.count=Z.full:ze&&(Z.mesh.count=Math.max(1,Math.round(Z.full*(1-.35*(1-_t)))))}}return{update:bo,tiles:Qe,plants:i,fade:x,atlas:A,setScale(F){_t=F;const Z=.62+.38*F;x.lod.value.set(58*Z,80*Z);const xe=1;x.max.value.set((h?190:300)*Z*xe,(h?250:380)*Z*xe)},showAll(){for(const F of Qe)F.mesh.visible=!0},stats:{plants:i.length,tiles:Qe.length,trees:i.filter(F=>an[F.type].tree).length}}}const $t=(e,t,n)=>{const a=Math.min(1,Math.max(0,(n-e)/(t-e)));return a*a*(3-2*a)},xt=(e,t,n)=>Math.min(n,Math.max(t,e));function po(e,t){let n=Math.imul(e|0,374761393)+Math.imul(t|0,668265263)|0;return n=Math.imul(n^n>>>13,1274126177),n^=n>>>16,(n>>>0)/4294967296}function _o(e){let t=e*48271%2147483647;return t<=0&&(t+=2147483646),()=>((t=t*16807%2147483647)-1)/2147483646}async function Fr(e){const{L:t,SEA:n,ROAD:a,point:r,frame:c,mountainH:h,seaH:w,mountainFn:u,seaFn:v,isMobile:f,world:m,csmify:b,timeU:M,terrainMat:l,tFadeFree:g,aniso:y,SUN:A}=e,x=f?1.45:1,W=(f?.55:1)*(e.densMul??1),N=[-1,0,1],p=[-2,-1,0,1,2],i=performance.now();let S=0,R=performance.now();const _=async()=>{performance.now()-R>8&&(S+=performance.now()-R,await new Promise(s=>setTimeout(s,0)),R=performance.now())};function B(s,C,G,V,L){const P=Math.max(1,Math.round(t/G)),T=s/t*P,I=C/V;let k=Math.floor(T);const O=Math.floor(I),z=T-k,Y=I-O;k=(k%P+P)%P;const Q=(k+1)%P,J=z*z*(3-2*z),ne=Y*Y*(3-2*Y),re=L*7919,fe=po(k+re,O),se=po(Q+re,O),Me=po(k+re,O+1),ae=po(Q+re,O+1);return fe+(se-fe)*J+(Me-fe)*ne+(fe-se-Me+ae)*J*ne}const H=Math.round(t/1.7);function X(s,C,G,V){let L=(B(s,C,8,6,V)-.5)*1.25+(B(s,C,2.8,2.2,V+1)-.5)*.42+(B(s,C,1,.9,V+2)-.5)*.14;if(L*=.45+.55*G,G>.02){const I=(C+(B(s,0,30,1,V+3)-.5)*7)/2.2,k=Math.floor(I),O=I-k,z=.3+.7*po(k,V+11),Y=$t(0,.22,O)*(1-.35*O)*(1-$t(.78,1,O)),Q=s/t*H+po(k,V+5)*H,J=Math.floor(Q),ne=Q-J,re=(po((J%H+H)%H,k*31+V)-.5)*.55,fe=$t(0,.09,ne)*(1-$t(.91,1,ne));L+=G*Y*(z*1+re*fe-(1-fe)*.15)}return L}function K(s,C,G,V){const L=s.slice();let P=C;const T=24;for(;P<G-1e-6;){let I=0,k=0;for(let Y=0;Y<T;Y++){const Q=(Y+.5)*t/T,J=Math.max(C,P-.05);I+=Math.abs(V(Q,P+.05)-V(Q,J))/(P+.05-J)/T,k+=V(Q,P)/T}I*=1.25;const O=Math.abs(k);let z=(.3+.018*O+6e-4*O*O)*x;k<n-2&&(z=Math.max(z,4)),P+=Math.max(.05,z/Math.sqrt(1+I*I)),L.push(Math.min(P,G))}return L}async function d({cols:s,base:C,flip:G,uScale:V,ramp:L,seed:P}){const T=Math.round(t/(.5*x)),I=t/T,k=2,O=T+1+2*k,z=s.length,Y=new Float32Array(O*z*3),Q=new Float32Array(O*z),J=new Float32Array(O*z),ne=new Float32Array(O*z*3),re=s.map(L),fe={p:new o.Vector3,veg:0,soil:0,tint:[1,1,1]};for(let ce=0;ce<O;ce++){const me=(ce-k)*I;for(let ie=0;ie<z;ie++){C(me,s[ie],fe);const le=ce*z+ie;Y[le*3]=fe.p.x,Y[le*3+1]=fe.p.y,Y[le*3+2]=fe.p.z,Q[le]=fe.veg,J[le]=fe.soil,ne[le*3]=fe.tint[0],ne[le*3+1]=fe.tint[1],ne[le*3+2]=fe.tint[2]}await _()}const se=(ce,me)=>{for(let ie=0;ie<O;ie++){const le=Math.max(0,ie-1),be=Math.min(O-1,ie+1);for(let Ae=0;Ae<z;Ae++){const Se=Math.max(0,Ae-1),Re=Math.min(z-1,Ae+1),Le=(be*z+Ae)*3,$e=(le*z+Ae)*3,Ie=(ie*z+Re)*3,Xe=(ie*z+Se)*3,Je=ce[Le]-ce[$e],Oe=ce[Le+1]-ce[$e+1],qt=ce[Le+2]-ce[$e+2];let gt=ce[Ie]-ce[Xe],Pt=ce[Ie+1]-ce[Xe+1],Ut=ce[Ie+2]-ce[Xe+2];gt*gt+Pt*Pt+Ut*Ut<1e-10&&(gt=0,Pt=1,Ut=0);let ut,Gt,Et;G?(ut=Oe*Ut-qt*Pt,Gt=qt*gt-Je*Ut,Et=Je*Pt-Oe*gt):(ut=Pt*qt-Ut*Oe,Gt=Ut*Je-gt*qt,Et=gt*Oe-Pt*Je);const Ro=Math.hypot(ut,Gt,Et)||1,Io=(ie*z+Ae)*3;me[Io]=ut/Ro,me[Io+1]=Gt/Ro,me[Io+2]=Et/Ro}}},Me=new Float32Array(Y.length);se(Y,Me);const ae=new Float32Array(Y.length);for(let ce=0;ce<O;ce++){const me=(ce-k)*I;for(let ie=0;ie<z;ie++){const le=ce*z+ie,be=le*3,Ae=Y[be+1];let Se=0;if(re[ie]>0&&Ae>n-3){const Re=xt(1-(Q[le]-.3)*1.6,0,1);Se=X(me,Ae,Re,P)*re[ie]*$t(n+1,n+6,Ae)}ae[be]=Y[be]+Me[be]*Se,ae[be+1]=Y[be+1]+Me[be+1]*Se,ae[be+2]=Y[be+2]+Me[be+2]*Se}await _()}const We=new Float32Array(ae.length);se(ae,We);const ct=T+1,It=ae.slice(k*z*3,(k+ct)*z*3),Ot=We.slice(k*z*3,(k+ct)*z*3),vt=Q.slice(k*z,(k+ct)*z),jt=J.slice(k*z,(k+ct)*z),ot=new Float32Array(ct*z*3),Jt=new Float32Array(ct*z*2),Ao=new Float32Array(O*z);{const ce=new o.Vector3,me=new o.Vector3,ie=new o.Vector3,le=!G,be=le?1:-1,Ae=(Se,Re)=>{let Le=Se/I;Le=(Le%T+T)%T+k;const $e=Math.floor(Le),Ie=Le-$e;if(Re<s[0])return le?Re>1.1?1:Re>0?.15:-1e9:-1e9;let Xe=0,Je=z-1;if(Re>=s[Je]){const ut=($e*z+Je)*3+1;return ae[ut]*(1-Ie)+ae[ut+z*3]*Ie}for(;Je-Xe>1;){const ut=Xe+Je>>1;s[ut]<=Re?Xe=ut:Je=ut}const Oe=(Re-s[Xe])/(s[Je]-s[Xe]),qt=($e*z+Xe)*3+1,gt=($e*z+Je)*3+1,Pt=ae[qt]*(1-Oe)+ae[gt]*Oe,Ut=ae[qt+z*3]*(1-Oe)+ae[gt+z*3]*Oe;return Pt*(1-Ie)+Ut*Ie};for(let Se=0;Se<O;Se++){const Re=(Se-k)*I;c((Re%t+t)%t,ce,me,ie);const Le=A.dot(me),$e=A.dot(ie)*be,Ie=A.y;for(let Xe=0;Xe<z;Xe++){const Je=Se*z+Xe,Oe=Je*3,qt=We[Oe]*me.x+We[Oe+1]*me.y+We[Oe+2]*me.z,gt=(We[Oe]*ie.x+We[Oe+1]*ie.y+We[Oe+2]*ie.z)*be,Pt=Re+qt*.1,Ut=s[Xe]+gt*.1,ut=ae[Oe+1]+We[Oe+1]*.1;let Gt=0,Et=.35;for(let Ro=0;Ro<16;Ro++){const Io=Pt+Le*Et,sr=Ut+$e*Et*1,cr=ut+Ie*Et,ir=Ae(Io,sr);if(Gt=Math.max(Gt,xt((ir-cr)/(.18+.1*Et),0,1)),Gt>=1)break;Et*=1.3}Ao[Je]=1-Gt}await _()}}const Co=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]],ho=[[2,.9,2.6,.38],[6,.8,1.15,.5],[16,.7,.5,.62]],Wo=(ce,me,ie,le)=>{let be=0,Ae=0,Se=0;for(const[Re,Le]of Co){const $e=ce-k+Re*le,Ie=Math.floor($e/T),Xe=$e-Ie*T+k,Je=xt(me+Le*le,0,z-1),Oe=(Xe*z+Je)*3;be+=ae[Oe],Ae+=ae[Oe+1],Se+=ae[Oe+2]-Ie*t}return be=be/8-ae[ie],Ae=Ae/8-ae[ie+1],Se=Se/8-ae[ie+2],be*We[ie]+Ae*We[ie+1]+Se*We[ie+2]};for(let ce=0;ce<ct;ce++){const me=ce+k;let ie=0;for(let le=0;le<z;le++){const be=me*z+le,Ae=be*3;let Se=1;for(const[Le,,$e,Ie]of ho)Se*=xt(1-Wo(me,le,Ae,Le)*$e,Ie,1.04);Se=xt(Se,.24,1.06);const Re=(ce*z+le)*3;if(ot[Re]=ne[Ae]*Se,ot[Re+1]=ne[Ae+1]*Se,ot[Re+2]=ne[Ae+2]*Se,le>0){const Le=(me*z+le-1)*3;ie+=Math.hypot(ae[Ae]-ae[Le],ae[Ae+1]-ae[Le+1],ae[Ae+2]-ae[Le+2])}Jt[(ce*z+le)*2]=ce*I/V,Jt[(ce*z+le)*2+1]=ie/V}await _()}return{NR:T,nc:z,ds:I,cols:s,pos:It,nor:Ot,uv:Jt,veg:vt,soil:jt,col:ot,flip:G,sun:Ao.slice(k*z,(k+ct)*z)}}function E(s,C,G,V=1){const{nc:L}=s,P=[];for(let re=C;re<G;re+=V)P.push(re);P.push(G);const T=P.length*L,I=new Float32Array(T*3),k=new Float32Array(T*3),O=new Float32Array(T*2),z=new Float32Array(T),Y=new Float32Array(T*3),Q=new Float32Array(T);P.forEach((re,fe)=>{const se=re*L,Me=fe*L;I.set(s.pos.subarray(se*3,(se+L)*3),Me*3),k.set(s.nor.subarray(se*3,(se+L)*3),Me*3),O.set(s.uv.subarray(se*2,(se+L)*2),Me*2),z.set(s.veg.subarray(se,se+L),Me),Q.set(s.sun.subarray(se,se+L),Me),Y.set(s.col.subarray(se*3,(se+L)*3),Me*3)});const J=new o.BufferGeometry;J.setAttribute("position",new o.BufferAttribute(I,3)),J.setAttribute("normal",new o.BufferAttribute(k,3)),J.setAttribute("uv",new o.BufferAttribute(O,2)),J.setAttribute("aVeg",new o.BufferAttribute(z,1)),J.setAttribute("aSun",new o.BufferAttribute(Q,1)),J.setAttribute("color",new o.BufferAttribute(Y,3));const ne=[];for(let re=0;re<P.length-1;re++)for(let fe=0;fe<L-1;fe++){const se=re*L+fe,Me=re*L+fe+1,ae=(re+1)*L+fe,We=(re+1)*L+fe+1;s.flip?ne.push(se,ae,Me,Me,ae,We):ne.push(se,Me,ae,Me,We,ae)}return J.setIndex(ne),J.computeBoundingSphere(),J}new o.Vector3,new o.Vector3;function D(s,C,G,V,L){const{nc:P,NR:T}=s;C=xt(C,0,T-1e-4),G=xt(G,0,P-1-1e-4);const I=Math.floor(C),k=Math.floor(G),O=C-I,z=G-k,Y=[(1-O)*(1-z),(1-O)*z,O*(1-z),O*z],Q=[I*P+k,I*P+k+1,(I+1)*P+k,(I+1)*P+k+1];V.set(0,0,0),L.set(0,0,0);let J=0;for(let ne=0;ne<4;ne++){const re=Q[ne];V.x+=s.pos[re*3]*Y[ne],V.y+=s.pos[re*3+1]*Y[ne],V.z+=s.pos[re*3+2]*Y[ne],L.x+=s.nor[re*3]*Y[ne],L.y+=s.nor[re*3+1]*Y[ne],L.z+=s.nor[re*3+2]*Y[ne],J+=s.veg[re]*Y[ne]}return L.normalize(),J}function ee(s,C,G){const V=xt(Math.round(C),0,s.NR),L=xt(Math.floor(G),0,s.nc-2),P=(V*s.nc+L)*3,T=P+3;return Math.hypot(s.pos[T]-s.pos[P],s.pos[T+1]-s.pos[P+1],s.pos[T+2]-s.pos[P+2])||.3}const q=K([0,.05,.3,.45,.6,.75,.9],.9,320,h),ue=K([1.55],1.9,60,w),U=await d({cols:q,base:u,flip:!0,uScale:6,seed:1,ramp:s=>$t(.3,.9,s)}),j=await d({cols:ue,base:v,flip:!1,uScale:6,seed:9,ramp:s=>$t(1.6,2.5,s)}),$=await kr({L:t,SEA:n,world:m,csmify:b,timeU:M,isMobile:f,DENS:W,sample:D,rng:_o,vn:B,breathe:_,SUN:A,aniso:y,copies:N,grids:{m:U,s:j}}),te=Math.round(30/U.ds),oe=l;let ge=0;const we=[1,3,6],ke=new o.MeshBasicMaterial({colorWrite:!1,depthWrite:!1}),Ce=[];for(const s of[U,j])for(let C=0;C<s.NR;C+=te){const G=Math.min(s.NR,C+te),V=we.map(L=>E(s,C,G,Math.min(L,G-C)));ge+=V[0].index.count/3,p.forEach(L=>{const P=V.map((k,O)=>{const z=new o.Mesh(k,oe);return z.position.z=-L*t,z.castShadow=!1,z.receiveShadow=!0,z.matrixAutoUpdate=!1,z.updateMatrix(),z.visible=O===0,m.add(z),z}),T=new o.Mesh(V[2],ke);T.position.set(0,-.04,-L*t),T.castShadow=!0,T.receiveShadow=!1,T.matrixAutoUpdate=!1,T.updateMatrix(),m.add(T);const I=V[0].boundingSphere;Ce.push({m:P,proxy:T,c:I.center.clone().add(new o.Vector3(0,0,-L*t)),r:I.radius,lvl:0})}),await _()}const Ge=[75,165],Ze=24,Qe=[];function Bt(s,C,G,V){Qe.push({mesh:s,c:C.clone(),maxD:G,full:s.count??0,thin:V})}function st(s){return xt(Math.floor((-s%t+t)%t/Ze),0,Math.ceil(t/Ze)-1)}const _t=Math.ceil(t/Ze),bo=s=>xt(Math.floor((s%t+t)%t/Ze),0,_t-1);function F(s,C,G,V=null,L=.1){const P=_o(C),T=[],I=[],k=[],O=[],z=[],Y=new o.Vector3(0,1,0);for(let J=0;J<s;J++){const ne=P()*Math.PI*2,re=Math.sqrt(P())*.13,fe=Math.cos(ne)*re,se=Math.sin(ne)*re,Me=P()<L,ae=Me?.5+P()*.3:.16+P()*.3,We=Me?.006:.011+P()*.012,ct=P()*Math.PI*2,It=new o.Vector3(Math.cos(ct),0,Math.sin(ct)),Ot=new o.Vector3(fe+(P()-.5)*.08,0,se+(P()-.5)*.08).normalize(),vt=Me?.12:.18+P()*.42,jt=new o.Vector3().crossVectors(It,Y).normalize();jt.dot(Ot)<0&&jt.negate();const ot=jt.clone().multiplyScalar(.45).add(Y).normalize(),Jt=[0,.55,1],Ao=[1,.62,0],Co=G>P(),ho=Co?[.36,.35,.17]:[.12,.24,.07],Wo=Co?[.84,.78,.46]:[.46,.7,.24],ce=T.length/3;if(Jt.forEach((me,ie)=>{const le=fe+Ot.x*vt*ae*me*me,be=se+Ot.z*vt*ae*me*me,Ae=ae*(me-.18*vt*me*me),Se=ho.map((Re,Le)=>Re+(Wo[Le]-Re)*Math.pow(me,.8));if(ie<2){const Re=We*Ao[ie]/2;T.push(le-It.x*Re,Ae,be-It.z*Re,le+It.x*Re,Ae,be+It.z*Re),I.push(ot.x,ot.y,ot.z,ot.x,ot.y,ot.z),k.push(...Se,...Se),O.push(me,me)}else T.push(le,Ae,be),I.push(ot.x,ot.y,ot.z),k.push(...Se),O.push(me)}),z.push(ce,ce+1,ce+2,ce+1,ce+3,ce+2,ce+2,ce+3,ce+4),V&&Me){const me=fe+Ot.x*vt*ae,ie=se+Ot.z*vt*ae,le=ae*(1-.18*vt),be=.014+P()*.014,Ae=V[Math.floor(P()*V.length)];for(let Se=0;Se<2;Se++){const Re=P()*Math.PI+Se*Math.PI/2,Le=Math.cos(Re)*be,$e=Math.sin(Re)*be,Ie=T.length/3;T.push(me-Le,le-be*.6,ie-$e,me+Le,le-be*.6,ie+$e,me-Le,le+be*.6,ie-$e,me+Le,le+be*.6,ie+$e);for(let Xe=0;Xe<4;Xe++)I.push(0,1,0),k.push(...Ae),O.push(1);z.push(Ie,Ie+1,Ie+2,Ie+1,Ie+3,Ie+2)}}}const Q=new o.BufferGeometry;return Q.setAttribute("position",new o.Float32BufferAttribute(T,3)),Q.setAttribute("normal",new o.Float32BufferAttribute(I,3)),Q.setAttribute("color",new o.Float32BufferAttribute(k,3)),Q.setAttribute("aH",new o.Float32BufferAttribute(O,1)),Q.setIndex(z),Q}const Z=[F(13,3,.15),F(9,7,.4),F(10,21,.25,[[1,.78,.08],[1,.85,.15],[.95,.95,.9],[.62,.48,.85]],.4)],xe=f?36:62,he=f?70:110,ve=e.grassFadeU;ve.value.set(xe*.35,xe);const ze={value:new o.Vector2(he*.55,he)},je=`
    float fdd = length(vViewPosition);
    float fdf = smoothstep(uFade.x, uFade.y, fdd);
    if (fdf > fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))))) discard;`,Te=new o.MeshStandardMaterial({vertexColors:!0,side:o.DoubleSide,roughness:.82,metalness:0,envMapIntensity:.35});Te.onBeforeCompile=s=>{s.uniforms.uTime=M,s.uniforms.uFade=ve,s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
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
`+je).replace("#include <color_fragment>",`#include <color_fragment>
        diffuseColor.rgb *= 0.65 + 0.35 * vH;
        diffuseColor.rgb *= 1.0 + 0.25 * step(0.999, vH);`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
        reflectedLight.indirectDiffuse += diffuseColor.rgb * vec3(0.3, 0.42, 0.12) * vH;`)},b(Te);const Ve=Array.from({length:_t},()=>[[],[],[]]),pe=new o.Vector3,Fe=new o.Vector3,ye=new o.Quaternion,De=new o.Vector3,Pe=new o.Vector3(0,1,0),mt=new o.Vector3;function Vt(s,C,G,V,L){const P=_o(V),{nc:T,NR:I,cols:k}=s;for(let O=0;O<I;O++)for(let z=0;z<T-1;z++){const Y=k[z];if(Y<C||Y>G)continue;const Q=O*T+z,J=Q*3,ne=(Q+1)*3,re=(Q+T)*3,fe=s.pos[ne]-s.pos[J],se=s.pos[ne+1]-s.pos[J+1],Me=s.pos[ne+2]-s.pos[J+2],ae=s.pos[re]-s.pos[J],We=s.pos[re+1]-s.pos[J+1],ct=s.pos[re+2]-s.pos[J+2],It=Math.hypot(se*ct-Me*We,Me*ae-fe*ct,fe*We-se*ae),Ot=(s.veg[Q]+s.veg[Q+1]+s.veg[Q+T]+s.veg[Q+T+1])/4;let vt;L&&Y<.3?vt=0:vt=5.2*$t(.4,.7,Ot);let jt=It*vt*W,ot=Math.floor(jt)+(P()<jt-Math.floor(jt)?1:0);for(;ot-- >0;){const Jt=O+P(),Ao=z+P();if(D(s,Jt,Ao,pe,Fe),pe.y<n+3)continue;mt.copy(Pe).lerp(Fe,.3).normalize(),ye.setFromUnitVectors(Pe,mt);const Co=new o.Quaternion().setFromAxisAngle(Pe,P()*Math.PI*2);ye.multiply(Co);const ho=(L&&Y<.9?.45:.7)+P()*.65;De.set(ho,ho*(.8+P()*.5),ho),pe.addScaledVector(Fe,-.02);const Wo=new o.Matrix4().compose(pe,ye,De),ce=bo(Jt*s.ds),me=P(),ie=me<.55?0:me<.86?1:2,le=P(),be=ie===0?new o.Color(.85+le*.3,.9+le*.25,.8+le*.2):ie===1?new o.Color(1.05+le*.15,.95+le*.1,.8):new o.Color(.95+le*.1,1,.9);Ve[ce][ie].push([Wo,be])}}}Vt(U,.3,30,11,!0),await _(),Vt(j,1.55,30,12,!1),await _();function lt(s,C,G,V,L,P,T){if(!G.length)return;const I=_o(G.length*13+V);for(let z=G.length-1;z>0;z--){const Y=Math.floor(I()*(z+1));[G[z],G[Y]]=[G[Y],G[z]]}const k=new o.InstancedMesh(s,C,G.length);G.forEach(([z,Y],Q)=>{k.setMatrixAt(Q,z),Y&&k.setColorAt(Q,Y)}),k.position.z=-V*t,k.castShadow=!1,k.receiveShadow=!0,k.matrixAutoUpdate=!1,k.updateMatrix(),k.computeBoundingSphere(),m.add(k);const O=k.boundingSphere.center.clone().applyMatrix4(k.matrix);Bt(k,O,L,P)}let at=0;for(let s=0;s<_t;s++){for(let C=0;C<3;C++)at+=Ve[s][C].length,N.forEach(G=>lt(Z[C],Te,Ve[s][C].slice(),G,xe,!0));await _()}const Wt=(()=>{const G=document.createElement("canvas");G.width=G.height=512;const V=G.getContext("2d"),L=_o(5);function P(I,k,O){V.save(),V.translate(I,k);const z=256*.42,Y=O===0?[[0,1,.55],[-.95,.62,.42],[.95,.62,.42],[-1.6,.35,.3],[1.6,.35,.3]]:O===1?[[0,1,.6],[-.9,.62,.45],[.9,.62,.45]]:O===2?[[0,.95,.62]]:[[-.25,.9,.38],[.3,.75,.34]],Q=V.createLinearGradient(0,0,0,-z*1.9);Q.addColorStop(0,"#34501d"),Q.addColorStop(.6,"#4a6d2a"),Q.addColorStop(1,"#628b38"),V.fillStyle=Q,V.beginPath(),Y.forEach(([J,ne,re])=>{const fe=Math.cos(J*.55),se=Math.sin(J*.55),Me=z*re*.8,ae=-z*ne;V.moveTo(Me*fe-ae*se,Me*se+ae*fe),V.ellipse(-ae*se,ae*fe,Me,z*ne,J*.55,0,Math.PI*2)}),V.fill(),V.save(),V.clip(),V.strokeStyle="rgba(170,190,120,0.55)",V.lineWidth=2.2,Y.forEach(([J,ne])=>{V.save(),V.rotate(J*.55),V.beginPath(),V.moveTo(0,0),V.quadraticCurveTo(z*.08,-z*ne,0,-z*ne*1.75),V.stroke(),V.restore()});for(let J=0;J<40;J++)V.fillStyle=`rgba(${L()<.5?"20,35,10":"120,140,70"},${.05+L()*.08})`,V.beginPath(),V.arc((L()-.5)*z*1.6,-L()*z*1.8,3+L()*9,0,6.3),V.fill();V.restore(),V.restore()}for(let I=0;I<4;I++)P(I%2*256+256/2,Math.floor(I/2)*256+256*.96,I);const T=new o.CanvasTexture(G);return T.colorSpace=o.SRGBColorSpace,T.anisotropy=y,T})(),Ht=new o.PlaneGeometry(1,1).translate(0,.5,0),tt=new o.MeshStandardMaterial({map:Wt,alphaTest:.5,alphaToCoverage:!f,side:o.DoubleSide,roughness:.48,metalness:0,envMapIntensity:.55});tt.onBeforeCompile=s=>{s.uniforms.uTime=M,s.uniforms.uFade=ze,s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 aCell;
uniform float uTime;`).replace("#include <uv_vertex>",`#include <uv_vertex>
vMapUv = vMapUv * 0.5 + aCell;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        #ifdef USE_INSTANCING
        vec3 lp = instanceMatrix[3].xyz;
        transformed.z += sin(uTime * 2.4 + lp.x * 3.1 + lp.z * 2.3 + lp.y * 1.7) * 0.07 * uv.y;
        #endif`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
uniform vec2 uFade;`).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
`+je).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
      reflectedLight.indirectDiffuse += diffuseColor.rgb * vec3(0.08, 0.1, 0.04);`)},b(tt);const ft=new o.MeshStandardMaterial({color:3878946,roughness:.9,side:o.DoubleSide});b(ft);const Kt=Array.from({length:_t},()=>({leaves:[],cells:[],stems:[]})),Mo=new o.Vector3,lo=new o.Vector3,kt=new o.Vector3,Ft=new o.Vector3,fo=new o.Vector3(0,-1,0),Zt=new o.Vector3,uo=new o.Matrix4;function Qt(s,C,G=1){if(s.length<3)return;const V=Kt[s.s!==void 0?bo(s.s):st(s[0].p.z)],L=[];for(let P=0;P<s.length;P++){const{p:T,n:I}=s[P],k=s[Math.min(s.length-1,P+1)].p,O=s[Math.max(0,P-1)].p;Mo.subVectors(k,O).normalize(),lo.crossVectors(Mo,I).normalize(),L.push([T.clone().addScaledVector(I,.012),lo.clone(),I.clone()]);const z=1+(C()<.75?1:0)+(C()<.35?1:0);for(let Y=0;Y<z;Y++){const Q=(.085+C()*.075)*G*(.8+.4*(1-P/s.length));pe.copy(T).addScaledVector(I,.015+C()*.05).addScaledVector(lo,(C()-.5)*.16),kt.copy(I).add(new o.Vector3(C()-.5,C()-.5+.25,C()-.5).multiplyScalar(.9)).normalize(),Ft.copy(fo).add(new o.Vector3(C()-.5,C()*.5,C()-.5).multiplyScalar(1.6)).addScaledVector(I,.6),Ft.addScaledVector(kt,-Ft.dot(kt)).normalize(),Zt.crossVectors(Ft,kt).normalize(),uo.makeBasis(Zt,Ft,kt).scale(De.set(Q,Q,Q)).setPosition(pe);const J=.95+C()*.55,ne=C()<.07?new o.Color(1.35,1.2,.7):new o.Color(J*(.92+C()*.1),J,J*(.85+C()*.15));V.leaves.push([uo.clone(),ne]);const re=C(),fe=re<.45?0:re<.8?1:re<.92?2:3;V.cells.push(fe%2*.5,(1-Math.floor(fe/2))*.5)}}V.stems.push(L)}function So(s,C,G,V,L,P,T){const I=[];I.s=C*s.ds;let k=(T()-.5)*.5;for(let O=0;O<L;O+=.06){const z=D(s,C,G,pe,Fe);if(pe.y<n+1.5||(I.push({p:pe.clone(),n:Fe.clone(),veg:z}),G+=V*.06/ee(s,C,G),k+=(T()-.5)*.25,k*=.92,C+=k*.06/s.ds,G<0||G>s.nc-1.001||C<0||C>s.NR)||s.cols[Math.floor(G)]<P)break}return I}function Eo(s,C,G){const V=xt(Math.round(C),0,s.NR),L=s.pos[V*s.nc*3+1];for(let P=1;P<s.nc;P++)if(s.pos[(V*s.nc+P)*3+1]-L>G)return P;return s.nc-2}{const s=_o(77),C=Math.round(72*W);for(let k=0;k<C;k++){const O=s()*U.NR,z=Eo(U,O,2.5+s()*12),Y=9+Math.floor(s()*10),Q=1.2+s()*2.6;for(let J=0;J<Y;J++){const ne=So(U,O+(s()-.5)*Q/U.ds,z+(s()-.5)*4,-1,1.5+s()*7,1.15,s);Qt(ne,s)}await _()}const G=Math.round(24*W);for(let k=0;k<G;k++){const O=s()*j.NR,z=6+Math.floor(s()*7);for(let Y=0;Y<z;Y++){const Q=So(j,O+(s()-.5)*2.4/j.ds,1+s()*2,1,2+s()*6,-1,s);Qt(Q,s)}}const V=new o.Vector3,L=new o.Vector3,P=new o.Vector3,T=new o.Vector3,I=new o.Vector3(0,1,0);for(let k=6;k<t;k+=10+s()*16){if(s()<.35)continue;const O=1+Math.floor(s()*3);for(let z=0;z<O;z++){let Y=k+(s()-.5)*1.5;const Q=[],J=s()<.55,ne=(se,Me,ae)=>{r(Y,a+se,Me,V),c(Y,L,P,T);const We=ae===0?I.clone():T.clone().multiplyScalar(ae);Q.push({p:V.clone(),n:We})};let re=(s()-.5)*.4;const fe=()=>{re+=(s()-.5)*.2,re*=.9,Y+=re*.06};for(let se=-2.3+s()*1.5;se<.9;se+=.06)ne(1.565,se,1),fe();if(ne(1.6,.95,1),J){for(let se=1.59;se>1.17+(s()<.5?.2:0);se-=.06)ne(se,1.008,0),fe();if(s()<.6)for(let se=.98;se>.55+s()*.3;se-=.06)ne(1.155,se,-1),fe()}Qt(Q,s,.9)}}}let zo=0;for(let s=0;s<_t;s++){const C=Kt[s];if(!C.leaves.length)continue;zo+=C.leaves.length;const G=Ht.clone();G.setAttribute("aCell",new o.InstancedBufferAttribute(new Float32Array(C.cells),2)),N.forEach(I=>lt(G,tt,C.leaves.slice(),I,he,!1));const V=[],L=[],P=[];C.stems.forEach(I=>{const k=V.length/3;I.forEach(([O,z,Y])=>{V.push(O.x-z.x*.004,O.y-z.y*.004,O.z-z.z*.004,O.x+z.x*.004,O.y+z.y*.004,O.z+z.z*.004),L.push(Y.x,Y.y,Y.z,Y.x,Y.y,Y.z)});for(let O=0;O<I.length-1;O++){const z=k+O*2;P.push(z,z+1,z+2,z+1,z+3,z+2)}});const T=new o.BufferGeometry;T.setAttribute("position",new o.Float32BufferAttribute(V,3)),T.setAttribute("normal",new o.Float32BufferAttribute(L,3)),T.setIndex(P),T.computeBoundingSphere(),N.forEach(I=>{const k=new o.Mesh(T,ft);k.position.z=-I*t,k.matrixAutoUpdate=!1,k.updateMatrix(),k.receiveShadow=!0,m.add(k),Bt(k,T.boundingSphere.center.clone().applyMatrix4(k.matrix),f?45:70,!1)}),await _()}let ra=1;function sa(s){const C=s.fade;s.m[C.from].material=oe,s.m[C.to].material=oe,s.m[C.from].visible=C.from===s.lvl,g.push(C.a,C.b),s.fade=null}function ca(s){$.update(s);for(const C of Ce){const G=s.distanceTo(C.c)-C.r*.6;let V=C.lvl;if(V>0&&G<Ge[V-1]-12?V--:V<2&&G>Ge[V]+12&&V++,V!==C.lvl||C.first===void 0){const L=C.lvl,P=C.first===void 0;if(C.first=!0,C.lvl=V,C.m.forEach((T,I)=>{T.visible=I===V,T.castShadow=I===V&&V===2}),C.proxy.visible=V!==2,!P&&L!==V&&g.length>=2&&!C.fade){const T=g.pop(),I=g.pop();T.userData.tf.value=0,T.userData.td.value=0,I.userData.tf.value=0,I.userData.td.value=1,C.m[L].material=T,C.m[L].visible=!0,C.m[V].material=I,C.fade={from:L,to:V,a:T,b:I,t0:performance.now()}}else C.fade&&sa(C)}if(C.fade){const L=(performance.now()-C.fade.t0)/450;L>=1?sa(C):(C.fade.a.userData.tf.value=L,C.fade.b.userData.tf.value=L)}}for(const C of Qe){const G=s.distanceTo(C.c)-(C.mesh.geometry.boundingSphere,0),V=C.maxD*ra,L=G<V+34;C.mesh.visible=L,L&&C.thin&&(C.mesh.count=Math.max(1,Math.round(C.full*(1-.6*$t(.55,1.05,G/V)))))}}return{update:ca,tiles:Qe,terrain:Ce,setScale(s){ra=s,$.setScale(s),ve.value.set(xe*.35*s,xe*s),ze.value.set(he*.55*s,he*s)},showAll(){$.showAll();for(const s of Qe)s.mesh.visible=!0,s.thin&&(s.mesh.count=s.full);for(const s of Ce)s.m.forEach(C=>C.visible=!0),s.proxy.visible=!0,s.first=void 0;Ce[0]&&g.length&&(Ce[0].m[1].material=g[0])},endShowAll(){Ce[0]&&(Ce[0].m[1].material=oe)},flora:$,stats:{flora:$.stats,perTile:Ve.map(s=>s.map(C=>C.length)),wallMs:Math.round(performance.now()-i),busyMs:Math.round(S),terrainTris:ge,grass:at,leaves:zo,cols:[q.length,ue.length]}}}const Pr=e=>{let t=e;return()=>(t=t*16807%2147483647)/2147483647};function Ur(e){const n=()=>{const p=document.createElement("canvas");return p.width=p.height=1024,p},a=n(),r=n(),c=a.getContext("2d"),h=r.getContext("2d",{willReadFrequently:!0}),w=Pr(41);c.fillStyle="#ffffff",c.fillRect(0,0,1024,1024),h.fillStyle="rgb(128,128,128)",h.fillRect(0,0,1024,1024);const u=(p,i,S,R,_,B)=>{_&&(c.fillStyle=_,c.fillRect(p,i,S,R)),B!=null&&(h.fillStyle=`rgb(${B},${B},${B})`,h.fillRect(p,i,S,R))},v=(p,i,S,R,_,B)=>{const H=S/2,X=K=>{K.beginPath(),K.moveTo(p-H,R),K.lineTo(p-H,i+H),K.arc(p,i+H,H,Math.PI,0),K.lineTo(p+H,R),K.closePath()};_&&(X(c),c.fillStyle=_,c.fill()),B!=null&&(X(h),h.fillStyle=`rgb(${B},${B},${B})`,h.fill())},f=["#2e5b45","#3b6b57","#5a7f8a","#6b4a35"],m="#efe8d8",b=512;for(let p=0;p<2;p++){const i=p*b;u(0,i+478,1024,22,m,175),u(0,i+500,1024,6,"rgba(0,0,0,0.22)",90);for(let S=0;S<2;S++){const R=256+S*512,_=(p+S)%2===0,B=(p*2+S)%3!==1,H=f[Math.floor(w()*f.length)],X=i+96,K=i+372,d=128;if(B?v(R,X-30,d+60,K+6,"rgba(0,0,0,0.14)",null):u(R-d/2-30,X-28,d+60,K-X+34,"rgba(0,0,0,0.14)",null),B?v(R,X-24,d+48,K+4,m,205):u(R-d/2-24,X-22,d+48,K-X+26,m,205),B?v(R,X,d,K,"#15171b",28):u(R-d/2,X,d,K-X,"#15171b",28),_){u(R-d/2+6,X+70,18,K-X-76,"rgba(235,228,214,0.55)",60),u(R-2,X,4,K-X,"#2a2c30",70);for(const E of[-1,1]){const D=E<0?R-d/2-62:R+d/2+2;u(D,X+(B?24:0),60,K-X-(B?24:0),H,150);for(let ee=14;ee<K-X-16;ee+=24)u(D+4,X+(B?24:0)+ee,52,9,"rgba(0,0,0,0.28)",112),u(D+4,X+(B?24:0)+ee+9,52,6,"rgba(255,255,255,0.10)",165);u(D-3,X+(B?24:0),3,K-X-(B?24:0),"rgba(0,0,0,0.3)",90)}}else{const E=B?X+10:X;for(const D of[-1,1]){const ee=D<0?R-d/2:R;u(ee+2,E,d/2-4,K-E,H,150);for(let q=8;q<K-E-8;q+=24)u(ee+5,E+q,d/2-10,9,"rgba(0,0,0,0.3)",112),u(ee+5,E+q+9,d/2-10,6,"rgba(255,255,255,0.10)",165)}u(R-2,E,4,K-E,"rgba(0,0,0,0.35)",80)}if(u(R-d/2-36,K+4,d+72,22,m,225),u(R-d/2-30,K+26,d+60,16,"rgba(0,0,0,0.20)",100),p===0&&S===1){u(R-d/2-56,K+38,d+112,14,m,230),u(R-d/2-52,K+52,d+104,18,"rgba(0,0,0,0.25)",95);const E=K+38-112;u(R-d/2-52,E,d+104,7,"#1c1c1e",245);for(let D=-d/2-46;D<=d/2+46;D+=34)u(R+D,E,9,112,"#1c1c1e",240);u(R-d/2-52,E+54,d+104,4,"#1c1c1e",238),u(R-d/2-52,E+8,d+104,104,"rgba(0,0,0,0.10)",null)}}}const M=c.createLinearGradient(0,940,0,1024);M.addColorStop(0,"rgba(0,0,0,0)"),M.addColorStop(1,"rgba(60,50,40,0.20)"),c.fillStyle=M,c.fillRect(0,940,1024,84);for(let p=0;p<40;p++)c.fillStyle=`rgba(70,60,50,${.025+w()*.05})`,c.fillRect(w()*1024,w()*600,3+w()*12,120+w()*380);const l=h.getImageData(0,0,1024,1024).data,g=new Float32Array(1024*1024);for(let p=0;p<1024*1024;p++)g[p]=l[p*4]/255;const y=n(),A=y.getContext("2d"),x=A.createImageData(1024,1024),W=2.2;for(let p=0;p<1024;p++){const i=(p-1+1024)%1024*1024,S=(p+1)%1024*1024,R=p*1024;for(let _=0;_<1024;_++){const B=(_-1+1024)%1024,H=(_+1)%1024,X=g[R+H]-g[R+B],K=g[S+_]-g[i+_];let d=-X*W,E=K*W,D=1;const ee=Math.hypot(d,E,D),q=(R+_)*4;x.data[q]=(d/ee*.5+.5)*255,x.data[q+1]=(E/ee*.5+.5)*255,x.data[q+2]=(D/ee*.5+.5)*255,x.data[q+3]=255}}A.putImageData(x,0,0);const N=(p,i)=>{const S=new o.CanvasTexture(p);return S.colorSpace=i?o.SRGBColorSpace:o.NoColorSpace,S.wrapS=S.wrapT=o.RepeatWrapping,S.anisotropy=e,S};return{map:N(a,!0),normal:N(y,!1)}}function Tr(){const e=[],t=[],n=[],a=[],r=(v,f,m)=>{const b=e.length/3;for(const M of v)m?(e.push(M[0]*.5,1,M[1]*.5),n.push(M[0],M[1],M[2])):(e.push(M[0],M[1],M[2]),n.push(0,0,-1)),t.push(f[0],f[1],f[2]);a.push(b,b+1,b+2,b,b+2,b+3)};[[[[-.5,0,.5],[.5,0,.5],[.5,1,.5],[-.5,1,.5]],[0,0,1]],[[[.5,0,-.5],[-.5,0,-.5],[-.5,1,-.5],[.5,1,-.5]],[0,0,-1]],[[[.5,0,.5],[.5,0,-.5],[.5,1,-.5],[.5,1,.5]],[1,0,0]],[[[-.5,0,-.5],[-.5,0,.5],[-.5,1,.5],[-.5,1,-.5]],[-1,0,0]]].forEach(([v,f])=>r(v,f,!1));const h=a.length;[[[[-1,1,0],[1,1,0],[1,1,1],[-1,1,1]],[0,0,1]],[[[1,-1,0],[-1,-1,0],[-1,-1,1],[1,-1,1]],[0,0,-1]],[[[1,1,0],[1,-1,0],[1,-1,1],[1,1,1]],[1,0,0]],[[[-1,-1,0],[-1,1,0],[-1,1,1],[-1,-1,1]],[-1,0,0]]].forEach(([v,f])=>r(v,f,!0));const u=new o.BufferGeometry;return u.setAttribute("position",new o.Float32BufferAttribute(e,3)),u.setAttribute("normal",new o.Float32BufferAttribute(t,3)),u.setAttribute("aRoof",new o.Float32BufferAttribute(n,3)),u.setIndex(a),u.addGroup(0,h,0),u.addGroup(h,a.length-h,1),u.computeBoundingSphere(),u.boundingSphere.radius+=2,u}const Dr=`
attribute vec3 aRoof;
varying float vSeed;
varying float vHy;
varying float vTop;
varying vec3 vRoofUV;
varying float vFlat;`,Lr=`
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
vRoofUV = vec3(0.0);`,Nr=`
if (isRoofV) objectNormal = normalize(vec3(normal.x * sinA, cosA, normal.z * sinA)) * isc;`,Br=`
if (isRoofV) {
  vec2 eave = (hf + eaveOut) * aRoof.xy;
  vec2 ridge = (hf - mm) * aRoof.xy;
  vec2 xz = mix(eave, ridge, aRoof.z);
  transformed.xz = xz / isc.xz;
  transformed.y = 1.0 + (mm * tanP * aRoof.z) / isc.y;
  bool alongX = abs(normal.z) > abs(normal.x);
  vRoofUV = vec3(alongX ? xz.x : xz.y, aRoof.z * mm / max(cosA, 0.2) + (1.0 - aRoof.z) * 0.0, 1.0);
}`;function rn(e){e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
`+Dr).replace("#include <uv_vertex>",`#include <uv_vertex>
`+Lr).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
`+Nr).replace("#include <begin_vertex>",`#include <begin_vertex>
`+Br)}const sn=`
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
}`;function Hr({aniso:e,plastN:t}){const{map:n,normal:a}=Ur(e),r=new o.MeshStandardMaterial({map:n,normalMap:a,normalScale:new o.Vector2(1.5,1.5),roughness:.92,envMapIntensity:.3});r.onBeforeCompile=h=>{h.uniforms.tStucco={value:t},rn(h),h.fragmentShader=h.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D tStucco;
`+sn).replace("#include <map_fragment>",`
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
        normal = normalize(tbn * normalize(mapN));`)},r.customProgramCacheKey=()=>"villaWall";const c=new o.MeshStandardMaterial({color:16777215,roughness:.78,envMapIntensity:.3});return c.onBeforeCompile=h=>{rn(h),h.fragmentShader=h.fragmentShader.replace("#include <common>",`#include <common>
`+sn).replace("#include <color_fragment>",`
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
        }`)},c.customProgramCacheKey=()=>"villaRoof",{geo:Tr(),mat:[r,c]}}const Er=e=>{let t=(e>>>0)%2147483647||1;return()=>(t=t*16807%2147483647)/2147483647},Vo=(e,t,n)=>{const a=Math.min(1,Math.max(0,(n-e)/(t-e)));return a*a*(3-2*a)},Wr=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],Be=(e,t)=>[e[0]*t,e[1]*t,e[2]*t];class cn{constructor(t){this.p=[],this.n=[],this.u=[],this.c=[],this.i=[],this.us=t}geometry(){const t=new o.BufferGeometry;return t.setAttribute("position",new o.Float32BufferAttribute(this.p,3)),t.setAttribute("normal",new o.Float32BufferAttribute(this.n,3)),t.setAttribute("uv",new o.Float32BufferAttribute(this.u,2)),t.setAttribute("color",new o.Float32BufferAttribute(this.c,3)),t.setIndex(this.i.length>65e3?new o.Uint32BufferAttribute(this.i,1):new o.Uint16BufferAttribute(this.i,1)),t.computeBoundingSphere(),t}}const An=(e,t,n,a)=>[e.x+t*e.c+a*e.s,e.y+n,e.z-t*e.s+a*e.c],Cn=(e,t,n,a)=>[t*e.c+a*e.s,n,-t*e.s+a*e.c];function nt(e,t,n,a,r){let c=n,h=Array.isArray(r[0])?r:[r,r,r,r];const w=[c[1][0]-c[0][0],c[1][1]-c[0][1],c[1][2]-c[0][2]],u=[c[2][0]-c[0][0],c[2][1]-c[0][1],c[2][2]-c[0][2]],v=[w[1]*u[2]-w[2]*u[1],w[2]*u[0]-w[0]*u[2],w[0]*u[1]-w[1]*u[0]];v[0]*a[0]+v[1]*a[1]+v[2]*a[2]<0&&(c=[c[0],c[3],c[2],c[1]],h=[h[0],h[3],h[2],h[1]]);const f=e.p.length/3,m=Cn(t,a[0],a[1],a[2]),b=Math.abs(a[0]),M=Math.abs(a[1]),l=Math.abs(a[2]);for(let g=0;g<4;g++){const y=c[g];e.p.push(...An(t,y[0],y[1],y[2])),e.n.push(...m);const A=M>b&&M>l?[y[0],y[2]]:b>l?[y[2],y[1]]:[y[0],y[1]];e.u.push(A[0]/e.us,A[1]/e.us),e.c.push(...h[g])}e.i.push(f,f+1,f+2,f,f+2,f+3)}function la(e,t,n,a,r,c,h,w,u,v=63){const f=c/2,m=h/2,b=w/2,M=n-f,l=n+f,g=a-m,y=a+m,A=r-b,x=r+b;v&1&&nt(e,t,[[l,g,A],[l,y,A],[l,y,x],[l,g,x]],[1,0,0],Be(u,.88)),v&2&&nt(e,t,[[M,g,A],[M,y,A],[M,y,x],[M,g,x]],[-1,0,0],Be(u,.84)),v&4&&nt(e,t,[[M,y,A],[l,y,A],[l,y,x],[M,y,x]],[0,1,0],u),v&8&&nt(e,t,[[M,g,A],[l,g,A],[l,g,x],[M,g,x]],[0,-1,0],Be(u,.5)),v&16&&nt(e,t,[[M,g,x],[l,g,x],[l,y,x],[M,y,x]],[0,0,1],Be(u,.95)),v&32&&nt(e,t,[[M,g,A],[l,g,A],[l,y,A],[M,y,A]],[0,0,-1],Be(u,.9))}const Ir=e=>[0,1,2.5,e-1.1,e];function Or(e,t,n){const a=Er(n.seed*7919+13),{w:r,dep:c,ht:h,plinth:w,tint:u}=n,v={x:n.x,y:n.y,z:n.z,c:Math.cos(n.yaw),s:Math.sin(n.yaw)},f=Math.max(2,Math.round(h/2.8)),m=h/f,b=[.86,.82,.72],M=[.05,.05,.055],l=[.022,.028,.038],g=[.86,.84,.78],y=[[.14,.33,.24],[.18,.38,.3],[.28,.42,.5],[.34,.2,.12],[.12,.27,.2]],A=y[Math.floor(a()*y.length)],x=i=>Be(u,(.62+.38*Vo(0,2.6,i))*(1-.2*Vo(h-1.2,h,i)));{const i=r/2+.3,S=c/2+.3,R=E=>Be(Wr([.66,.62,.54],[.8,.76,.67],Vo(-w,0,E)),(.5+.5*Vo(-w,-w+3.5,E))*(.72+.28*Vo(0,-1,E))),_=[-w,-w+1.2,-w+3.5,Math.min(-1.3,-w+7),-1,0].filter((E,D,ee)=>D===0||E>ee[D-1]+.05),B=(E,D,ee,q,ue)=>{for(let U=0;U+1<_.length;U++){const j=ue==="z"?[[D,_[U],q],[ee,_[U],q],[ee,_[U+1],q],[D,_[U+1],q]]:[[q,_[U],D],[q,_[U],ee],[q,_[U+1],ee],[q,_[U+1],D]];nt(t,v,j,E,[R(_[U]),R(_[U]),R(_[U+1]),R(_[U+1])])}};B([0,0,1],-i,i,S,"z"),B([0,0,-1],-i,i,-S,"z"),B([1,0,0],-S,S,i,"x"),B([-1,0,0],-S,S,-i,"x"),la(t,v,0,-.11,0,i*2+.26,.22,S*2+.26,[.88,.85,.77],55);const H=(E,D,ee,q)=>{const ue=E-ee/2,U=E+ee/2,j=D-q/2,$=D+q/2,te=[[ue,$,U,$,[0,0,1]],[ue,j,U,j,[0,0,-1]],[U,j,U,$,[1,0,0]],[ue,j,ue,$,[-1,0,0]]];for(const[oe,ge,we,ke,Ce]of te)for(let Ge=0;Ge+1<_.length;Ge++){const Ze=Be(R(_[Ge]),1.1),Qe=Be(R(_[Ge+1]),1.1);nt(t,v,[[oe,_[Ge],ge],[we,_[Ge],ke],[we,_[Ge+1],ke],[oe,_[Ge+1],ge]],Ce,[Ze,Ze,Qe,Qe])}},X=Math.max(2,Math.round(r/2.9)+1),K=[];for(let E=0;E<X;E++){const D=-i+.25+(2*i-.5)*E/(X-1);K.push(D),H(D,S+.11,.5,.22)}const d=Math.max(2,Math.round(c/2.9)+1);for(let E=0;E<d;E++){const D=-S+.25+(2*S-.5)*E/(d-1);H(i+.11,D,.22,.5),H(-i-.11,D,.22,.5)}for(let E=0;E+1<K.length;E++){const D=K[E+1]-K[E]-.5,ee=Math.min(D-.5,2.1);if(ee<.8)continue;const q=(K[E]+K[E+1])/2;for(let ue=0;;ue++){const U=-.75-ue*3.5,j=U-2.7;if(j<-w+.9)break;const $=ee/2,te=U-$,oe=S+.015,ge=ke=>Be([.2,.185,.165],.6+.4*Vo(j,U,ke));nt(t,v,[[q-$,j,oe],[q+$,j,oe],[q+$,te,oe],[q-$,te,oe]],[0,0,1],[ge(j),ge(j),ge(te),ge(te)]);const we=8;for(let ke=0;ke<we;ke++){const Ce=Math.PI*ke/we,Ge=Math.PI*(ke+1)/we,Ze=t.p.length/3,Qe=[[q,te,oe],[q+Math.cos(Ce)*$,te+Math.sin(Ce)*$,oe],[q+Math.cos(Ge)*$,te+Math.sin(Ge)*$,oe]],Bt=Cn(v,0,0,1);for(const st of Qe)t.p.push(...An(v,st[0],st[1],st[2])),t.n.push(...Bt),t.u.push(st[0]/t.us,st[1]/t.us),t.c.push(...ge(st[1]));t.i.push(Ze,Ze+1,Ze+2)}la(t,v,q-$-.05,(j+te)/2,oe+.03,.1,te-j,.06,[.8,.77,.69],23),la(t,v,q+$+.05,(j+te)/2,oe+.03,.1,te-j,.06,[.8,.77,.69],23)}}}const W=[{name:"front",O:[0,0,c/2],U:[1,0,0],N:[0,0,1],W:r},{name:"back",O:[0,0,-c/2],U:[-1,0,0],N:[0,0,-1],W:r},{name:"right",O:[r/2,0,0],U:[0,0,-1],N:[1,0,0],W:c},{name:"left",O:[-r/2,0,0],U:[0,0,1],N:[-1,0,0],W:c}],N=(i,S,R,_)=>[i.O[0]+i.U[0]*S+i.N[0]*_,R,i.O[2]+i.U[2]*S+i.N[2]*_],p=(i,S,R,_,B,H,X,K,d,E=63)=>{const D=N(S,R,_,B);la(i,v,D[0],D[1],D[2],Math.abs(S.U[0])*H+Math.abs(S.N[0])*K,X,Math.abs(S.U[2])*H+Math.abs(S.N[2])*K,d,E)};for(const i of W){const S=[],R=Math.max(1,Math.round((i.W-(i.name==="front"?1:1.4))/(i.name==="front"?3:3.3))),_=i.W/R,B=Math.floor(a()*R);for(let d=0;d<R;d++){const E=-i.W/2+_*(d+.5);for(let D=0;D<f;D++){if(i.name==="back"&&(D<f-1||a()<.4)||(i.name==="left"||i.name==="right")&&D===0&&a()<.5)continue;const ee=i.name==="front",q=ee&&(D===0&&d===B||D>0&&a()<.42),ue=ee&&q&&D>0,U=Math.min(q?1.15:1,_*.42),j=D*m+(q?.04:.28*m),$=q?m*.78:m*.56;S.push({u0:E-U/2,u1:E+U/2,y0:j,y1:j+$,u:E,ww:U,wh:$,door:q,bal:ue,fl:D})}}const H=new Set([-i.W/2,i.W/2]);S.forEach(d=>{H.add(d.u0),H.add(d.u1)});const X=[...H].sort((d,E)=>d-E),K=(d,E,D,ee)=>{const q=[D,...Ir(h).filter(ue=>ue>D+.001&&ue<ee-.001),ee];for(let ue=0;ue+1<q.length;ue++){const U=q[ue],j=q[ue+1],$=x(U),te=x(j);nt(e,v,[N(i,d,U,0),N(i,E,U,0),N(i,E,j,0),N(i,d,j,0)],i.N,[$,$,te,te])}};for(let d=0;d+1<X.length;d++){const E=X[d],D=X[d+1];if(D-E<1e-4)continue;const ee=S.filter(ue=>ue.u0<=E+1e-5&&ue.u1>=D-1e-5).sort((ue,U)=>ue.y0-U.y0);let q=0;for(const ue of ee)ue.y0>q+1e-4&&K(E,D,q,ue.y0),q=ue.y1;h>q+1e-4&&K(E,D,q,h)}for(let d=1;d<f;d++)p(e,i,0,d*m,.05,i.W+.14,.14,.12,Be(b,.96));p(e,i,0,h-.12,.12,i.W+.3,.24,.26,b);for(const d of S){const E=x(d.y0+d.wh*.5),D=Be(E,.6);nt(e,v,[N(i,d.u0,d.y0,0),N(i,d.u0,d.y1,0),N(i,d.u0,d.y1,-.3),N(i,d.u0,d.y0,-.3)],i.U,[D,D,Be(D,.6),Be(D,.6)]),nt(e,v,[N(i,d.u1,d.y0,0),N(i,d.u1,d.y1,0),N(i,d.u1,d.y1,-.3),N(i,d.u1,d.y0,-.3)],[-i.U[0],0,-i.U[2]],[D,D,Be(D,.6),Be(D,.6)]),nt(e,v,[N(i,d.u0,d.y1,0),N(i,d.u1,d.y1,0),N(i,d.u1,d.y1,-.3),N(i,d.u0,d.y1,-.3)],[0,-1,0],Be(E,.42)),nt(e,v,[N(i,d.u0,d.y0,0),N(i,d.u1,d.y0,0),N(i,d.u1,d.y0,-.3),N(i,d.u0,d.y0,-.3)],[0,1,0],Be(b,.8)),nt(e,v,[N(i,d.u0,d.y0,-.3),N(i,d.u1,d.y0,-.3),N(i,d.u1,d.y1,-.3),N(i,d.u0,d.y1,-.3)],i.N,l);const ee=-.3+.07,q=.05;p(e,i,d.u,d.y1-q/2,ee,d.ww,q,.06,g),p(e,i,d.u,d.y0+q/2,ee,d.ww,q,.06,g),p(e,i,d.u0+q/2,(d.y0+d.y1)/2,ee,q,d.wh,.06,g),p(e,i,d.u1-q/2,(d.y0+d.y1)/2,ee,q,d.wh,.06,g),p(e,i,d.u,(d.y0+d.y1)/2,ee,.04,d.wh,.06,g),d.door||p(e,i,d.u,d.y0+d.wh*.62,ee,d.ww,.035,.06,g),p(e,i,d.u,d.y0-.05,.13,d.ww+.4,.1,.3,Be(b,.95)),p(e,i,d.u,d.y1+.09,.05,d.ww+.32,.17,.14,Be(b,.95)),d.door||(p(e,i,d.u0-.08,(d.y0+d.y1)/2,.03,.12,d.wh+.1,.07,Be(b,.92)),p(e,i,d.u1+.08,(d.y0+d.y1)/2,.03,.12,d.wh+.1,.07,Be(b,.92)));const ue=.82+.2*a(),U=Be(A,ue),j=($,te,oe,ge,we)=>{for(let Ce=0;Ce<5;Ce++)p(e,i,$,oe+ge*(Ce+.5)/5,we,te-.1,.04,.025,Be(U,.72),55)};if(a()<.8){const $=d.ww/2+.03;for(const te of[-1,1]){const oe=d.u+te*(d.ww/2+.05+$/2);p(e,i,oe,(d.y0+d.y1)/2,.04,$,d.wh,.05,U),j(oe,$,d.y0,d.wh,.075)}}else{const $=d.ww/2;for(const te of[-1,1]){const oe=d.u+te*$/2;p(e,i,oe,(d.y0+d.y1)/2,.05,$-.01,d.wh,.05,U),j(oe,$,d.y0,d.wh,.085)}}if(d.bal){const $=d.ww+1,te=.9,oe=d.fl*m;p(e,i,d.u,oe-.07,te/2,$,.14,te,b);for(const we of[-1,1])p(e,i,d.u+we*($/2-.2),oe-.38,.28,.14,.42,.5,Be(b,.85));p(e,i,d.u,oe+1,te-.04,$-.04,.05,.05,M),p(e,i,d.u,oe+.12,te-.04,$-.04,.04,.05,M);const ge=Math.round($/.14);for(let we=0;we<=ge;we++)p(e,i,d.u-$/2+.03+($-.06)*we/ge,oe+.57,te-.04,.025,.9,.025,M,51);for(const we of[-1,1]){const ke=d.u+we*($/2-.03);p(e,i,ke,oe+1,te/2,.05,.05,te-.04,M),p(e,i,ke,oe+.12,te/2,.05,.04,te-.04,M);for(let Ce=1;Ce<6;Ce++)p(e,i,ke,oe+.57,(te-.04)*Ce/6,.025,.9,.025,M,51)}}}}}function jr(e){const t=new cn(2.2),n=new cn(3);return e.forEach(a=>Or(t,n,a)),{plaster:t.geometry(),stone:n.geometry()}}const qr=new URL(["..","public",""].join("/"),import.meta.url).href,Rn=new URL([".","layout.json"].join("/"),import.meta.url).href,ga=e=>qr+e;matchMedia("(prefers-reduced-motion: reduce)").matches;const Ga=matchMedia("(max-width: 720px)").matches||/Mobi|Android/i.test(navigator.userAgent),et=360,pt=Math.PI*2/et,At=3.6,fa=1.75,Rt=-46,ln=12,Gr=e=>20*Math.sin(pt*e)+6*Math.sin(2*pt*e+.8),wa=e=>20*pt*Math.cos(pt*e)+12*pt*Math.cos(2*pt*e+.8),_n=e=>2.2*Math.sin(pt*e+1.2),$r=e=>2.2*pt*Math.cos(pt*e+1.2),$a=new o.Vector3,ro=new o.Vector3;function Zo(e,t,n,a){t.set(Gr(e),_n(e),-e),n.set(wa(e),$r(e),-1).normalize(),a.set(1,0,wa(e)).normalize()}const xa=new o.Vector3;function Nt(e,t,n,a){Zo(e,xa,$a,ro);const r=o.MathUtils.clamp(t,-ln,ln);return a.copy(xa).addScaledVector(ro,r),a.x+=t-r,a.y+=n,a}function Qo(e,t=6,n=3){let a=e*9973+1;const r=()=>(a=a*16807%2147483647)/2147483647,c=[];let h=n,w=1,u=0;for(let v=0;v<t;v++){const f=Math.max(1,Math.round(h));c.push([f*pt,f*pt*(.5+r())*(r()<.5?-1:1),r()*6.283,w]),u+=w,h*=1.93,w*=.56}return(v,f)=>{let m=0;for(const[b,M,l,g]of c)m+=g*Math.sin(b*v+M*f+l);return m/u}}const Xr=Qo(1,5,2),Vn=Qo(2,6,5),Jo=Qo(3,6,9),Sa=Qo(4,5,4),za=Qo(5,4,3);function $o(e,t){if(t<=0)return 0;if(t<=.05)return .14;if(t<=.9)return .14+(t-.05)*.25;const n=t-.9,a=1+.28*Xr(e,0);let r=n<7?n*2.1:n<40?14.7+(n-7)*1.15:52.65+(n-40)*.75;r=.35+r*a;const c=Math.min(1,n/2.5);return r+=c*(Vn(e,t*.6)*5.5+Jo(e,t*1.3)*2.2+za(e*1,t*2.1)*.8)*Math.min(1,.35+n/8),r}function kn(e,t){if(t<.3)return 0;const n=($o(e,t+.8)-$o(e,t-.8))/1.6,a=Sa(e,t*.5),r=.6*(1-o.MathUtils.smoothstep(t,1,5)),c=o.MathUtils.smoothstep,h=o.MathUtils.clamp((2.6-n)*.45+a*1.25+-.27+r-.5*c(t,10,34),0,1);return Math.max(h,.95*(1-c(t,1.6,3.6)))*c(t,.3,.55)}function Fn(e,t){const n=kn(e,t);if(n<=0)return 0;const a=o.MathUtils.smoothstep,r=.95*(1-a(t,1.6,3.6))*a(t,.3,.55),c=a(.5+.95*Sa(e+23,t*.65)+.25*za(e+7,t*1.7),.56,.84);return Math.max(r,n*c*(1-.55*a(t,30,120)))}const Pn=e=>15+5*Math.sin(3*pt*e+.3)+3*Math.sin(7*pt*e+2),Un=(e,t)=>Jo(e+5,t*.7)*Math.min(1.4,Math.max(0,t-2)*.25),Tn=e=>Rt-_n(e);function bt(e,t){if(t<=1.9)return .1;const n=Tn(e),a=Pn(e),r=(t-1.9)/(a-1.9);let c=r<=1?n*Math.pow(r,1.45):n-(t-a)*1.4;const h=o.MathUtils.smoothstep(c-n,2,12);return c+=h*Math.min(1,(t-1.9)/3)*(Vn(e+77,t*.5)*2.4+Jo(e+31,t)*.9),c}function Dn(e,t){const n=bt(e,t);return o.MathUtils.clamp((n+26)/18+Sa(e+50,t*.4)*.7-.05,0,1)}function Ln(e,t){const n=Dn(e,t),a=o.MathUtils.smoothstep;return n*a(.5+.95*Sa(e+61,t*.5),.6,.86)}const Xa=document.createElement("canvas");Xa.className="coast-gl";Xa.setAttribute("aria-hidden","true");const He=new o.WebGLRenderer({canvas:Xa,antialias:!0,powerPreference:"high-performance"});He.outputColorSpace=o.SRGBColorSpace;He.toneMapping=o.ACESFilmicToneMapping;He.toneMappingExposure=.95;He.shadowMap.enabled=!0;He.shadowMap.type=o.PCFSoftShadowMap;const Aa=[{res:1,grass:1,pom:1,steps:14,msaa:4,shadow:2048,far:360},{res:.88,grass:.8,pom:1,steps:8,msaa:2,shadow:1536,far:280},{res:.75,grass:.55,pom:.7,steps:5,msaa:0,shadow:1024,far:210},{res:.62,grass:.35,pom:0,steps:0,msaa:0,shadow:1024,far:160}];let go=xr.indexOf(yr(Ga));const wo=Aa[go],Nn=Math.min(devicePixelRatio,Ga?1.3:1.6);He.setPixelRatio(Nn*wo.res);const Ye=new o.Scene,Yr=new o.Color(12899296);Ye.fog=new o.FogExp2(Yr,35e-5);const de=new o.PerspectiveCamera(45,1,.05,3e4),Ct=new o.Vector3(.62,.6,-.5).normalize();{const e=`vec3(${Ct.x.toFixed(4)}, ${Ct.y.toFixed(4)}, ${Ct.z.toFixed(4)})`;o.ShaderChunk.fog_pars_vertex=`#ifdef USE_FOG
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
  #endif`}const oo={zenith:new o.Color(.035,.15,.48),horizon:new o.Color(.46,.62,.8),haze:new o.Color(.78,.8,.82),sun:new o.Color(1,.93,.8)},Bn=new o.ShaderMaterial({side:o.BackSide,depthWrite:!1,fog:!1,uniforms:{uZ:{value:oo.zenith},uH:{value:oo.horizon},uHaze:{value:oo.haze},uSunC:{value:oo.sun},uSun:{value:Ct}},vertexShader:"varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
    }`}),Ca=new o.Mesh(new o.SphereGeometry(2e4,32,16),Bn);Ca.frustumCulled=!1;Ca.layers.set(1);Ye.add(Ca);const Lt=new ur({maxFar:wo.far,cascades:go>=2?2:3,mode:"practical",parent:Ye,shadowMapSize:wo.shadow,lightDirection:Ct.clone().negate(),lightIntensity:3.4,lightColor:new o.Color(16773596),lightMargin:60,camera:de});Lt.fade=!0;Lt.lights.forEach(e=>{e.shadow.bias=-25e-5,e.shadow.normalBias=.035});function ea(e){if(!e||e.userData.csm||!e.isMeshStandardMaterial)return;e.userData.csm=!0;const t=e.onBeforeCompile;Lt.setupMaterial(e);const n=e.onBeforeCompile;if(e.onBeforeCompile=(a,r)=>{n(a,r),t&&t(a,r)},t){const a=e.customProgramCacheKey;e.customProgramCacheKey=()=>t.toString()+(a?a.call(e):"")}}const Hn=new o.HemisphereLight(12375794,9076072,1.25);Ye.add(Hn);[Hn,...Lt.lights].forEach(e=>{e.layers.enable(1),e.target&&e.target.layers.enable(1)});function Kr(e,t){or=e,ar=t,He.setSize(e,t,!1),co.setPixelRatio(He.getPixelRatio()),co.setSize(e,t);const n=He.getPixelRatio();ta.uniforms.uRes.value.set(e*n,t*n),de.aspect=e/t,de.updateProjectionMatrix(),Lt.updateFrustums()}const St=new o.WebGLRenderTarget(1,1,{type:o.HalfFloatType,samples:wo.msaa});St.depthTexture=new o.DepthTexture(1,1);St.depthTexture.type=o.FloatType;const Ya=1,co=new hr(He,new o.WebGLRenderTarget(1,1,{type:o.HalfFloatType,depthBuffer:!1})),fn=new o.ShaderMaterial({uniforms:{tDiffuse:{value:null},tDepth:{value:null},uInvVP:{value:new o.Matrix4},uPrevVP:{value:new o.Matrix4},uCar:{value:new o.Vector3},uAmt:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
    }`});class Zr extends dr{constructor(){super(),this.quad=new pr(fn),this.uniforms=fn.uniforms}setSize(t,n){St.setSize(t,n)}render(t,n){t.setRenderTarget(St);const a=t.getClearAlpha();t.setClearAlpha(0),t.clear(),t.setClearAlpha(a);const r=t.autoClear;t.autoClear=!1;const c=de.near;de.near=10,de.layers.set(Ya),de.updateProjectionMatrix();const h=t.shadowMap.autoUpdate;t.shadowMap.autoUpdate=!1,io.colorWrite=!1,t.render(Ye,de),io.colorWrite=!0,t.shadowMap.autoUpdate=h,t.clearDepth(),de.near=c,de.layers.set(0),de.updateProjectionMatrix(),t.render(Ye,de),t.autoClear=r,this.uniforms.tDiffuse.value=St.texture,this.uniforms.tDepth.value=St.depthTexture,t.setRenderTarget(this.renderToScreen?null:n),this.quad.render(t)}}const Po=new Zr;co.addPass(Po);const En=new vr(new o.Vector2(256,256),.22,.45,.92);co.addPass(En);co.addPass(new gr);const ta=new mr({uniforms:{tDiffuse:{value:null},uTime:{value:0},uRes:{value:new o.Vector2(1,1)},uFxaa:{value:wo.msaa===0?1:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
    uniform sampler2D tDiffuse; uniform float uTime; varying vec2 vUv;
    ${wr}
    float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
    void main() {
      vec2 dc = vUv - 0.5;
      float ca = 0.0016 * dot(dc, dc) * 4.0;
      vec3 c = vec3(texture2D(tDiffuse, vUv + dc * ca).r, fxaa(tDiffuse, vUv).g, texture2D(tDiffuse, vUv - dc * ca).b);
      c *= vec3(1.02, 1.0, 0.97);
      c = mix(c, c * c * (3.0 - 2.0 * c), 0.12);
      float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
      c = mix(vec3(l), c, 1.06);
      vec2 q = dc; q.x *= 1.3;
      c *= 1.0 - 0.24 * smoothstep(0.3, 0.9, length(q));
      c += (hash(vUv * 1000.0 + uTime) - 0.5) * 0.018;
      gl_FragColor = vec4(clamp(c, 0.0, 1.0), 1.0);
    }`});co.addPass(ta);const ua=new o.Matrix4,un=new o.Matrix4;location.search.includes("debug")&&(window.__coast={preload:(...e)=>en(...e),prepare:(...e)=>H0(...e),setDist(e){vo=e},setDbgCam(e){Oo=e},get placements(){return Xt},point:Nt,seaH:bt,shoreE:Pn,ROAD:At,SEA:Rt,L:et,frame:Zo,setManual:E0,mountainVeg:Fn,mountainH:$o,seaVeg:Ln,THREE:o,renderer:He,scene:Ye,camera:de,composer:co,csm:Lt,blurPass:Po,bloom:En,grade:ta,sceneRT:St,get detail(){return Dt},get TERRAIN_U(){return ya},get tick(){return nr}});let ao=!1;const Ra=new o.LoadingManager,hn={progress:null};Ra.onProgress=(e,t,n)=>hn.progress&&hn.progress(t/n);const Qr=new fr(Ra).setDecoderPath(ga("draco/")),dn=new lr(Ra).setDRACOLoader(Qr),Jr=new o.TextureLoader(Ra),_a=He.capabilities.getMaxAnisotropy();function Ke(e,t=!0,n=1){const a=Jr.load(ga(`tex/amalfi/${e}.webp`));return a.wrapS=a.wrapT=o.RepeatWrapping,a.colorSpace=t?o.SRGBColorSpace:o.NoColorSpace,a.anisotropy=_a,a.repeat.set(n,n),a}const _e={rockA:Ke("rock_a"),rockN:Ke("rock_n",!1),rockHR:Ke("rock_hr",!1),grassA:Ke("grass_a"),grassN:Ke("grass_n",!1),grassHR:Ke("grass_hr",!1),asphA:Ke("asph_a",!0,.25),asphN:Ke("asph_n",!1,.25),asphHR:Ke("asph_hr",!1,.25),plastA:Ke("plast_a"),plastN:Ke("plast_n",!1),plastHR:Ke("plast_hr",!1),wallA:Ke("wall_a"),wallN:Ke("wall_n",!1),wallHR:Ke("wall_hr",!1),capA:Ke("cap_a"),capN:Ke("cap_n",!1),capHR:Ke("cap_hr",!1),water:Ke("water_normal",!1)};function Wn(e,t,n,a,r){const c=Math.round(et/n)+1,h=e.length,w=new Float32Array(c*h*3),u=new Float32Array(c*h*3),v=new Float32Array(c*h*2),f=new Float32Array(c*h),m=new Float32Array(c*h*3),b={p:new o.Vector3,veg:0,tint:[1,1,1]},M=new o.Vector3,l=new o.Vector3,g=new o.Vector3,y=new o.Vector3,A=new o.Vector3,x=new o.Vector3,W=new o.Vector3,N=(S,R,_)=>(t(S,e[R],b),_.copy(b.p),_);for(let S=0;S<c;S++){const R=S*n;let _=0;const B=new o.Vector3;for(let H=0;H<h;H++){const X=S*h+H;t(R,e[H],b),w.set([b.p.x,b.p.y,b.p.z],X*3),H>0&&(_+=b.p.distanceTo(B)),B.copy(b.p),v[X*2]=R/r,v[X*2+1]=_/r,f[X]=b.veg,m.set(b.tint,X*3),N(R+.5,H,M),N(R-.5,H,l),A.subVectors(M,l),N(R,Math.min(h-1,H+1),g),N(R,Math.max(0,H-1),y),x.subVectors(g,y),x.lengthSq()<1e-8&&x.set(0,1,0),W.crossVectors(x,A),W.normalize(),u.set([W.x,W.y,W.z],X*3)}}const p=[];for(let S=0;S<c-1;S++)for(let R=0;R<h-1;R++){const _=S*h+R,B=S*h+R+1,H=(S+1)*h+R,X=(S+1)*h+R+1;p.push(_,B,H,B,X,H)}const i=new o.BufferGeometry;return i.setAttribute("position",new o.BufferAttribute(w,3)),i.setAttribute("normal",new o.BufferAttribute(u,3)),i.setAttribute("uv",new o.BufferAttribute(v,2)),i.setAttribute("aVeg",new o.BufferAttribute(f,1)),i.setAttribute("color",new o.BufferAttribute(m,3)),i.setIndex(p),i.computeBoundingSphere(),i}function In(e,t,n){const a=za(e,t*.3),r=o.MathUtils.clamp(a*1.4+.2,0,1);return n[0]=1+r*.04,n[1]=.97-r*.06,n[2]=.93-r*.14,n}function e0(e,t,n){const a=Math.max(0,t-.9),r=a>0?Jo(e+11,t*.7)*Math.min(2.4,a*.35):0;Nt(e,-(At+t)-r,$o(e,t),n.p),n.veg=Fn(e,t),n.soil=kn(e,t),In(e,t,n.tint),t<=.3&&(n.tint[0]=n.tint[1]=n.tint[2]=.72)}function t0(e,t,n){const a=Un(e,t);if(Nt(e,At+t+a,bt(e,t),n.p),n.veg=Ln(e,t),n.soil=Dn(e,t),In(e+40,t,n.tint),t>=1.5){const r=1-.6*Math.exp(-(t-1.55)/.3);n.tint[0]*=r,n.tint[1]*=r,n.tint[2]*=r}}const pn=[[0,0],[0,.15],[1.2,.15],[1.2,.9],[1.165,.9],[1.165,1],[1.595,1],[1.595,.9],[1.56,.9],[1.56,-2.5]],o0={kerb:[0,1],wall:[2,8],cap:[3,4,5,6,7]};function Ka(e,t){const n=o0[e].map(a=>{const r=pn[a],c=pn[a+1];return Wn(a===1?[0,.012,.025,.04,.055,.075,.12,.17,.22,.27,.32,.37,.42,.47,.52,.57,.62,.7,.8,.9,.96,1]:a===5?[0,.012,.024,.036,.0465,.2,.4,.6,.8,.9535,.964,.976,.988,1]:[0,.06,.14,.26,.42,.62,.8,.9,.96,1],(w,u,v)=>{const f=r[0]+(c[0]-r[0])*u;let m=r[1]+(c[1]-r[1])*u;const b=.06,M=.02;if(a===0)m=(.15-b)*u;else if(a===1&&f<b)m=.15-b+Math.sqrt(Math.max(0,b*b-(b-f)*(b-f)));else if(a===4)m=.9+(1-M-.9)*u;else if(a===6)m=1-M+(.9-(1-M))*u;else if(a===5){const y=Math.min(f-1.165,1.595-f);y<M&&(m=1-M+Math.sqrt(Math.max(0,M*M-(M-y)*(M-y))))}if(Nt(w,At+f,m,v.p),v.veg=0,e==="kerb"){Zo(w,xa,$a,ro);const A=1.165-(Math.max(0,Ct.x*ro.x+Ct.z*ro.z)/Ct.y*.85+.02);v.veg=a===1?1-o.MathUtils.smoothstep(f,A-.02,A+.03):1}const l=y=>Math.exp(-y);let g=1;if(a===0?g=.5+.5*u:a===1?g=(1-.62*l((1.2-f)/.2))*(1-.3*l(f/.07)):a===2?g=(1-.6*l((m-.15)/.13))*(1-.45*l((.9-m)/.05)):a===3?g=.42:a===4?g=.7+.3*u:a===6?g=1-.25*l((1-u)/.2):a===7?g=.55+.45*u:a===8&&(g=(1-.55*l((.9-m)/.1))*(1-.6*l(Math.max(0,m-.1)/.22))),e==="kerb")v.tint=[.8*g,.79*g,.76*g];else if(e==="cap")v.tint=[g,g,g];else{const y=.92+.1*Jo(w*3,1)+.06*za(w*7,2),A=a===2?o.MathUtils.smoothstep(m,.15,.45):o.MathUtils.smoothstep(m,-2.5,-.5),x=.8+.2*A;v.tint=[y*x*g,y*x*g*(a===8?1:.99),y*x*g*(a===8?.94+.06*A:.97)]}},1.5,!1,t)});return a0(n)}function a0(e){const t=new o.BufferGeometry;Object.keys(e[0].attributes).forEach(c=>{const h=e[0].attributes[c].itemSize,w=e.reduce((f,m)=>f+m.attributes[c].count,0),u=new Float32Array(w*h);let v=0;e.forEach(f=>{u.set(f.attributes[c].array,v),v+=f.attributes[c].array.length}),t.setAttribute(c,new o.BufferAttribute(u,h))});const a=[];let r=0;return e.forEach(c=>{c.index.array.forEach(h=>a.push(h+r)),r+=c.attributes.position.count}),t.setIndex(a),t.computeBoundingSphere(),t}function n0(){const e=[-At,-3,-1.75,-.5,0,.5,1.75,3,At];return Wn(e,(t,n,a)=>{Nt(t,n,.035*(1-(n/At)**2),a.p),a.veg=0,a.tint=[1,1,1]},1.5,!1,1)}const Xo={value:0},r0=`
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
  float grassW(float veg, float hg, float hr) {
    return smoothstep(0.46, 0.64, veg * 1.2 + (hg - hr) * 0.5 - 0.3);
  }
`,ya={tRockA:{value:_e.rockA},tRockN:{value:_e.rockN},tRockHR:{value:_e.rockHR},tGrassA:{value:_e.grassA},tGrassN:{value:_e.grassN},tGrassHR:{value:_e.grassHR},uRockRep:{value:2},uGrassRep:{value:4},uPerU:{value:et/6},uPom:{value:wo.pom},uPomSteps:{value:wo.steps},uSunW:{value:Ct}},On={value:new o.Vector2(31,62)};function jn(e=!1){const t=new o.MeshStandardMaterial({map:_e.rockA,normalMap:_e.rockN,normalScale:new o.Vector2(1.25,1.25),roughness:1,metalness:0,vertexColors:!0,envMapIntensity:.3}),n={value:0},a={value:0};return t.userData.tf=n,t.userData.td=a,e&&(t.defines={TFADE:""}),t.onBeforeCompile=r=>{Object.assign(r.uniforms,ya),r.uniforms.uTime=Xo,r.uniforms.uSea={value:Rt},r.uniforms.uTf=n,r.uniforms.uTd=a,r.uniforms.uGF=On,r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
attribute float aVeg;
attribute float aSun;
varying float vVeg;
varying float vSun;
varying vec3 vWp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vVeg = aVeg;
vSun = aSun;
vWp = (modelMatrix * vec4(transformed, 1.0)).xyz;`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
uniform float uTime, uSea, uTf, uTd;
uniform vec2 uGF;
varying float vVeg;
varying float vSun;
varying vec3 vWp;`).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
        #ifdef TFADE
        {
          float tnz = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
          // uTd 0: the level on its way out (loses pixels as uTf rises); 1: the level coming in (gains them)
          if (uTd < 0.5 ? tnz < uTf : tnz >= uTf) discard;
        }
        #endif`).replace("#include <clipping_planes_pars_fragment>",`#include <clipping_planes_pars_fragment>
        ${r0}
        vec2 gdx, gdy;   // derivatives taken outside the march loop
        vec2 pRo, pGo;   // the dominant bombing offset of each layer, for the march
        float hAt(vec2 b) {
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
          float dl = 1.0 / float(N);
          vec2 duv = V.xy / max(V.z, 0.25) * depth * dl;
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
        vec4 rA1 = textureGrad(tRockA, ru + rOa, rdx, rdy), rA2 = textureGrad(tRockA, ru + rOb, rdx, rdy);
        float rw = smoothstep(0.2, 0.8, rk.z - 0.1 * dot(rA1.rgb - rA2.rgb, vec3(1.0)));
        vec4 gA1 = textureGrad(tGrassA, gu + gOa, gdx2, gdy2), gA2 = textureGrad(tGrassA, gu + gOb, gdx2, gdy2);
        float gw = smoothstep(0.2, 0.8, gk.z - 0.1 * dot(gA1.rgb - gA2.rgb, vec3(1.0)));
        vec4 rA = mix(rA1, rA2, rw), gA = mix(gA1, gA2, gw);
        vec2 rHR = mix(textureGrad(tRockHR, ru + rOa, rdx, rdy).rg, textureGrad(tRockHR, ru + rOb, rdx, rdy).rg, rw);
        vec2 gHR = mix(textureGrad(tGrassHR, gu + gOa, gdx2, gdy2).rg, textureGrad(tGrassHR, gu + gOb, gdx2, gdy2).rg, gw);
        float wg = grassW(vVeg, gHR.r, rHR.r);
        // Relief that is not in the mesh, read from the same height field: cavity occlusion (how far the
        // surroundings stand above this point, at 5 cm and 18 cm) and the sun's shadow cast by the relief itself
        // (four taps along the light ray). Near the camera only; the baked vertex AO carries the distance
        float pomAO = 1.0, pomShadow = 1.0;
        if (uPomSteps > 0.5 && camD < 44.0) {
          float fade = 1.0 - smoothstep(16.0, 44.0, camD);
          float hC = hAt(b);
          float a1 = (hAt(b + vec2(0.006, 0.0)) + hAt(b - vec2(0.006, 0.0)) + hAt(b + vec2(0.0, 0.006)) + hAt(b - vec2(0.0, 0.006))) * 0.25;
          float a2 = (hAt(b + vec2(0.02, 0.0)) + hAt(b - vec2(0.02, 0.0)) + hAt(b + vec2(0.0, 0.02)) + hAt(b - vec2(0.0, 0.02))) * 0.25;
          pomAO = 1.0 - clamp((a1 - hC) * 3.2 + (a2 - hC) * 1.7, 0.0, 1.0) * 0.85 * fade;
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
        float macro = pn(b * 0.35 + 5.0, uPerU * 0.35);
        float macro2 = pn(b * 1.1 + 9.0, uPerU * 1.1);
        // Amalfi limestone: the scan's brown pushed to pale cream-grey, detail kept from its luminance
        float rl = dot(rA.rgb, vec3(0.2126, 0.7152, 0.0722));
        // white limestone: a near-white base, the scan only supplies the light and shade of the surface
        vec3 rock = vec3(0.88, 0.86, 0.81) * mix(1.0, clamp(rl / 0.3, 0.45, 1.5), 0.6) * mix(0.6, 1.0, vColor.r);
        rock *= mix(vec3(0.95, 0.97, 1.0), vec3(1.07, 0.98, 0.86), smoothstep(0.25, 0.75, macro));
        rock *= mix(0.86, 1.1, macro2);
        float st = pn(vec2(b.x * 9.0, b.y * 0.55), uPerU * 9.0);
        rock *= mix(vec3(1.0), vec3(0.8, 0.66, 0.52), smoothstep(0.7, 0.92, st) * 0.45);
        rock = mix(rock, rock * vec3(1.16, 1.14, 1.1) + 0.03, smoothstep(0.2, 0.05, st) * 0.5);
        rock *= mix(0.68, 1.05, rHR.r) * 0.9;
        rock *= mix(vec3(0.5, 0.45, 0.4), vec3(1.0), pomAO);   // crevices: darker and browner, where dirt collects
        rock = min(rock, vec3(0.93));
        float gm = pn(b * 0.8 + 3.0, uPerU * 0.8);
        vec3 grass = gA.rgb * mix(0.65, 1.1, gHR.r) * mix(vec3(1.06, 1.04, 0.74), vec3(0.88, 1.12, 0.8), gm)
          * clamp(dot(vColor, vec3(0.36)), 0.5, 1.1) * vec3(1.08, 1.32, 0.95);
        // past the blades, the flat turf reads brighter and greener (it was a dull olive at range)
        grass = mix(grass, grass * vec3(1.05, 1.2, 0.95) + vec3(0.008, 0.02, 0.0), max(smoothstep(35.0, 200.0, camD), smoothstep(uGF.x * 0.55, uGF.y, camD)));
        // Past the blades, flat turf is broken up so it never reads as a painted plane: clumps of shrub (dark, lit on
        // one side, so they carry relief), straw patches and bare limestone showing through, scaled in metres
        {
          float fm = smoothstep(14.0, 70.0, camD);
          float c1 = pn(b * 2.6 + 11.0, uPerU * 2.6), c2 = pn(b * 7.5 + 3.0, uPerU * 7.5), c3 = pn(b * 19.0 + 29.0, uPerU * 19.0);
          float lump = c1 * 0.5 + c2 * 0.32 + c3 * 0.18;
          float lumpL = pn(b * 2.6 + 11.0 + vec2(0.06, -0.04), uPerU * 2.6) * 0.5 + pn(b * 7.5 + 3.0 + vec2(0.05, -0.03), uPerU * 7.5) * 0.32 + c3 * 0.18;
          float shrub = smoothstep(0.5, 0.66, lump);
          float lit = clamp(0.75 + (lump - lumpL) * 9.0, 0.45, 1.35);
          vec3 shrubC = vec3(0.07, 0.17, 0.07) * (0.7 + 0.6 * c3) * lit;
          grass = mix(grass, shrubC + grass * 0.18, shrub * 0.78 * fm);
          float straw = smoothstep(0.58, 0.8, pn(b * 1.7 + 40.0, uPerU * 1.7));
          grass = mix(grass, vec3(0.5, 0.42, 0.2) * (0.8 + 0.4 * c2), straw * 0.45 * fm);
        }
        diffuseColor.rgb = mix(rock, grass, wg);
        float wet = smoothstep(uSea + 3.5, uSea + 0.3, vWp.y);
        diffuseColor.rgb *= 1.0 - wet * 0.5;
        float fo = smoothstep(uSea + 1.1, uSea + 0.15, vWp.y) * (0.55 + 0.45 * sin(uTime * 1.4 + vWp.x * 0.35 + vWp.z * 0.21));
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.93), fo * 0.85);`).replace("#include <color_fragment>","").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
        float sunBaked = mix(0.04, 1.0, smoothstep(0.0, 0.85, vSun));   // the relief's shadow, baked per vertex
        reflectedLight.directDiffuse *= pomShadow * sunBaked;
        reflectedLight.directSpecular *= pomShadow * sunBaked;
        reflectedLight.indirectDiffuse *= mix(1.0, pomAO, 0.8);
        reflectedLight.indirectSpecular *= pomAO;`).replace("#include <roughnessmap_fragment>","float roughnessFactor = clamp(mix(rHR.g, gHR.g, wg) * 0.85 + 0.15, 0.0, 1.0);").replace("#include <normal_fragment_maps>",`
        vec3 nR = mix(textureGrad(tRockN, ru + rOa, rdx, rdy).xyz, textureGrad(tRockN, ru + rOb, rdx, rdy).xyz, rw) * 2.0 - 1.0;
        vec3 nG = mix(textureGrad(tGrassN, gu + gOa, gdx2, gdy2).xyz, textureGrad(tGrassN, gu + gOb, gdx2, gdy2).xyz, gw) * 2.0 - 1.0;
        vec3 mapN = normalize(mix(nR, nG, wg));
        mapN.xy *= normalScale;
        normal = normalize(tbn * mapN);`)},t}function s0(){const e=new o.MeshStandardMaterial({map:_e.asphA,normalMap:_e.asphN,normalScale:new o.Vector2(.9,.9),roughnessMap:_e.asphHR,roughness:1,metalness:0,envMapIntensity:.45});return e.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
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
       diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.80, 0.79, 0.74), lines * 0.92);`)},e}function qn(e,t,n,a,r=""){return e.onBeforeCompile=c=>{c.uniforms.tHR={value:t},c.uniforms.uPomDepth={value:n},c.uniforms.uPomDark={value:a},c.uniforms.uSunW={value:Ct},c.fragmentShader=c.fragmentShader.replace("#include <clipping_planes_pars_fragment>",`#include <clipping_planes_pars_fragment>
        uniform sampler2D tHR;
        uniform float uPomDepth, uPomDark;
        uniform vec3 uSunW;
        vec2 pgx, pgy;
        float pH(vec2 u) { return textureGrad(tHR, u, pgx, pgy).r; }
        vec2 pomUv(vec2 uv, vec3 V, float depth) {
          if (depth <= 0.0) return uv;
          const int N = 14;
          float dl = 1.0 / float(N);
          vec2 duv = V.xy / max(V.z, 0.3) * depth * dl;
          float d = 0.0; vec2 c = uv; float h = 1.0 - pH(c);
          for (int i = 0; i < N; i++) { if (d >= h) break; c -= duv; h = 1.0 - pH(c); d += dl; }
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
        normal = normalize(tbn * mapN);`)},e}const c0=qn(new o.MeshStandardMaterial({map:_e.wallA,normalMap:_e.wallN,normalScale:new o.Vector2(1.3,1.3),roughnessMap:_e.wallHR,roughness:1,vertexColors:!0,envMapIntensity:.35}),_e.wallHR,.018,.55),i0=qn(new o.MeshStandardMaterial({map:_e.capA,normalMap:_e.capN,roughnessMap:_e.capHR,roughness:1,vertexColors:!0,envMapIntensity:.4}),_e.capHR,.006,.3,`
        // cut-stone slabs 80 cm long: a joint between each, every slab its own shade
        {
          float sl = vMapUv.x * 2.0, sid = floor(sl), sf = fract(sl);
          float jw = fwidth(sl);
          float joint = 1.0 - smoothstep(0.007, 0.011 + jw, min(sf, 1.0 - sf));
          float shade = 0.9 + 0.2 * fract(sin(sid * 91.7) * 4375.5);
          diffuseColor.rgb *= mix(1.0, 0.28, joint) * shade;
          pAO = min(pAO, 1.0 - 0.6 * joint);
        }`),Za=new o.MeshStandardMaterial({map:_e.plastA,normalMap:_e.plastN,roughnessMap:_e.plastHR,roughness:1,vertexColors:!0,envMapIntensity:.35});Za.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute float aVeg;
varying float vKs;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vKs = aVeg;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying float vKs;`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
      reflectedLight.directDiffuse *= vKs;
      reflectedLight.directSpecular *= vKs;`)};Za.customProgramCacheKey=()=>"kerbShadow";const pa={...o.UniformsLib.fog,tN:{value:_e.water},tShore:{value:null},uTime:Xo,uL:{value:et},uShoreX0:{value:0},uShoreW:{value:1},uSun:{value:Ct},uSunCol:{value:oo.sun},uDeep:{value:new o.Color(407642)},uShallow:{value:new o.Color(2074018)},uFar:{value:new o.Color(5226708)},uZ:{value:oo.zenith},uH:{value:oo.horizon},uHaze:{value:oo.haze}},io=new o.ShaderMaterial({uniforms:pa,fog:!0,vertexShader:`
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
    }`}),Yo=new o.Group;Ye.add(Yo);const Ia=[-2,-1,0,1,2];function Va(e,t,{cast:n=!0,receive:a=!0}={}){Ia.forEach(r=>{const c=new o.Mesh(e,t);c.position.z=-r*et,c.castShadow=n,c.receiveShadow=a,c.matrixAutoUpdate=!1,c.updateMatrix(),Yo.add(c)})}const Gn=jn();ea(Gn);const l0=Array.from({length:48},()=>{const e=jn(!0);return ea(e),e}),f0=l0.slice();Va(n0(),s0(),{cast:!1});Va(Ka("kerb",2.5),Za);Va(Ka("wall",3),c0);Va(Ka("cap",1.6),i0);(function(){const t=[],n=new o.Vector3;for(let b=0;b<et;b+=.5){let M=1.9,l=70;const g=Tn(b);for(let y=0;y<22;y++){const A=(M+l)/2;bt(b,A)>g?M=A:l=A}Nt(b,At+M+Un(b,M),g,n),t.push([n.x,n.z])}let a=1/0;t.forEach(([b])=>a=Math.min(a,b));const r=a-10,c=560,h=280,w=360,u=new Uint16Array(h*w*4),v=o.DataUtils.toHalfFloat,f=v(1);for(let b=0;b<w;b++){const M=-((b+.5)/w)*et;for(let l=0;l<h;l++){const g=r+(l+.5)/h*c;let y=1e9;for(const[x,W]of t){let N=M-W;N-=Math.round(N/et)*et;const p=(g-x)*(g-x)+N*N;p<y&&(y=p)}const A=v(Math.min(400,Math.sqrt(y)));u.set([A,A,A,f],(b*h+l)*4)}}const m=new o.DataTexture(u,h,w,o.RGBAFormat,o.HalfFloatType);m.wrapS=o.ClampToEdgeWrapping,m.wrapT=o.RepeatWrapping,m.magFilter=m.minFilter=o.LinearFilter,m.needsUpdate=!0,pa.tShore.value=m,pa.uShoreX0.value=r,pa.uShoreW.value=c})();const Do=new o.Mesh(new o.PlaneGeometry(16e3,16e3,1,1).rotateX(-Math.PI/2),io);Do.position.y=Rt;Do.layers.enable(Ya);Do.renderOrder=-1;io.blending=o.CustomBlending;io.blendSrc=o.OneMinusDstAlphaFactor;io.blendDst=o.DstAlphaFactor;io.blendSrcAlpha=o.OneFactor;io.blendDstAlpha=o.OneFactor;Ye.add(Do);function $n(e){let t=e;return()=>(t=t*16807%2147483647)/2147483647}const Xt={house:[]};(function(){const t=$n(1234),n=new o.Vector3;new o.Matrix4;const a=new o.Quaternion,r=new o.Vector3,c=Zn(1.4),h=[15849896,15645068,15048586,16051420,15910758,15250338,14257250,15782580,13227714,15983288];for(let w=0;w<3e3&&Xt.house.length<14;w++){const u=200+t()*80,v=3+t()*20,f=5.5+t()*4.5,m=4.2+t()*2.2,b=Math.max(bt(u-f/2,v-m/2),bt(u,v-m/2),bt(u+f/2,v-m/2)),M=Math.min(bt(u-f/2,v+m/2),bt(u,v+m/2),bt(u+f/2,v+m/2));if(M<Rt+1)continue;const l=b-2,y=(l+3*2.8+1.8<=-1.2&&t()<.5?3:2)*2.8;if(l+y+1.4>-.8||bt(u,v-m/2-1)>l+y+.6)continue;const A=l-M+1.3;if(A>14)continue;Nt(u,At+v,l,n),Zo(u,xa,$a,ro);const x=Math.atan2(ro.x,ro.z)+(t()-.5)*.16;c(n.x,n.z,f+.8,m+.8,x)&&(a.setFromAxisAngle(new o.Vector3(0,1,0),x),r.set(f,y,m),Xt.house.push(new o.Matrix4().compose(n.clone(),a.clone(),r.clone())),(Xt.nearSpec||(Xt.nearSpec=[])).push({x:n.x,y:n.y,z:n.z,yaw:x,w:f,dep:m,ht:y,plinth:A,seed:w+1,tint:new o.Color(h[Math.floor(t()*h.length)]).toArray()}))}})();const{geo:Xn,mat:Yn}=Hr({aniso:_a,plastN:_e.plastN});{const t=[new o.MeshBasicMaterial({visible:!1}),Yn[1]];Ia.forEach(c=>{const h=new o.InstancedMesh(Xn,t,Xt.house.length);Xt.house.forEach((w,u)=>{h.setMatrixAt(u,w),h.setColorAt(u,new o.Color().fromArray(Xt.nearSpec[u].tint))}),h.position.z=-c*et,h.castShadow=!0,h.receiveShadow=!1,h.matrixAutoUpdate=!1,h.updateMatrix(),h.computeBoundingSphere(),Yo.add(h)});const n=jr(Xt.nearSpec||[]),a=new o.MeshStandardMaterial({map:_e.plastA,normalMap:_e.plastN,roughnessMap:_e.plastHR,roughness:1,vertexColors:!0,envMapIntensity:.3}),r=new o.MeshStandardMaterial({map:_e.wallA,normalMap:_e.wallN,roughnessMap:_e.wallHR,roughness:1,vertexColors:!0,envMapIntensity:.25,normalScale:new o.Vector2(1.2,1.2)});Ia.forEach(c=>{[[n.plaster,a],[n.stone,r]].forEach(([h,w])=>{const u=new o.Mesh(h,w);u.position.z=-c*et,u.castShadow=!0,u.receiveShadow=!1,u.matrixAutoUpdate=!1,u.updateMatrix(),Yo.add(u)})})}const oa=new o.Group;Ye.add(oa);const no=(e,t,n)=>{let a=Math.imul(e|0,374761393)+Math.imul(t|0,668265263)+Math.imul(n|0,144665)|0;return a=Math.imul(a^a>>>13,1274126177),((a^a>>>16)>>>0)/4294967296};function to(e,t,n,a=0){const r=Math.floor(e),c=Math.floor(t),h=e-r,w=t-c,u=h*h*(3-2*h),v=w*w*(3-2*w),f=g=>a?(g%a+a)%a:g,m=no(f(r),f(c),n),b=no(f(r+1),f(c),n),M=no(f(r),f(c+1),n),l=no(f(r+1),f(c+1),n);return m+(b-m)*u+(M-m)*v+(m-b-M+l)*u*v}function u0(e,t,n){let a=0,r=.55,c=1;for(let h=0;h<5;h++){let w=1-Math.abs(2*to(e*c,t*c,n+h*17)-1);w*=w,a+=w*r,r*=.5,c*=2.03}return a}const mn=(()=>{const t=w=>{const u=new Uint8Array(262144);for(let f=0;f<256;f++)for(let m=0;m<256;m++){const b=(f*256+m)*4,[M,l,g,y]=w(m,f);u[b]=M*255,u[b+1]=l*255,u[b+2]=g*255,u[b+3]=y*255}const v=new o.DataTexture(u,256,256,o.RGBAFormat);return v.wrapS=v.wrapT=o.RepeatWrapping,v.magFilter=o.LinearFilter,v.minFilter=o.LinearMipmapLinearFilter,v.generateMipmaps=!0,v.anisotropy=_a,v.needsUpdate=!0,v},r=[];for(let w=0;w<16;w++)for(let u=0;u<16;u++)r.push([(u+.15+no(u,w,3)*.7)*16,(w+.15+no(u,w,4)*.7)*16,4.5+no(u,w,5)*5.5,no(u,w,6)]);const c=t((w,u)=>{const v=.8+.2*(to(w/24,u/24,9,10.666666666666666)-.5);let f=null,m=9;const b=Math.floor(w/16),M=Math.floor(u/16);for(let A=-1;A<=1;A++)for(let x=-1;x<=1;x++){const W=(b+x+16)%16,N=(M+A+16)%16,p=r[N*16+W];let i=w-(p[0]+x*0+(b+x<0?-256:b+x>=16?256:0)),S=u-(p[1]+(M+A<0?-256:M+A>=16?256:0));const R=Math.hypot(i,S)/p[2];R<m&&(m=R,f=[p,i,S])}let l=v,g=.35,y=[1,.97,.88];if(f&&m<1){const[A,x,W]=f,N=A[2],p=.72+.4*(-(x+W)/(N*2.6));l=(.5+.2*A[3])*p*(1-.35*m*m),g=.5+.5*Math.sqrt(1-m*m),y=A[3]<.35?[.82,1,.78]:[.92,1,.8]}return[Math.min(1,l*y[0]),Math.min(1,l*y[1]),Math.min(1,l*y[2]),g]}),h=t((w,u)=>{const v=w/256,f=u/256,m=to(v*5,f*5,21,5)*1.4,b=.5+.5*Math.sin((f*5+m)*Math.PI*2),M=to(v*18,f*2.5,23,18),l=Math.abs(to(v*10+m,f*4,25,10)-.5)<.02?.82:1,g=.56+.1*b+.3*(M-.5)+.18*(to(v*40,f*14,27,40)-.5),y=Math.min(1,g*l);return[Math.min(1,y*1),Math.min(1,y*.96),Math.min(1,y*.88),.35+.45*b*l+.2*M]});return{forest:c,rock:h}})();function h0(){const e=new o.MeshStandardMaterial({vertexColors:!0,roughness:1,envMapIntensity:.2});return e.onBeforeCompile=t=>{t.uniforms.tFor={value:mn.forest},t.uniforms.tRock={value:mn.rock},t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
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
        }`)},e.customProgramCacheKey=()=>"farRidge",e}function Bo({w:e,d:t,h:n,seg:a=110,seed:r=1,tint:c=9409656,sink:h=!0}){const w=new o.PlaneGeometry(e,t,a,a).rotateX(-Math.PI/2),u=w.attributes.position,v=Math.max(120,Math.min(e,t)/5),f=(x,W)=>{const N=x/(e/2),p=W/(t/2),i=Math.max(0,1-Math.pow(Math.abs(N),2.2))*Math.max(0,1-Math.pow(Math.abs(p),1.6)),S=.3+.95*u0(x/v+r*3.1,W/v+r*1.7,r)+.14*to(x/(v*.12),W/(v*.12),r+9);return n*Math.pow(i,.85)*S-(h?25:0)},m=new Float32Array(u.count*3);for(let x=0;x<u.count;x++)u.setY(x,f(u.getX(x),u.getZ(x)));w.computeVertexNormals();const b=w.attributes.normal,M=new o.Color(c),l=new o.Color(8036426),g=new o.Color(10525802),y=new o.Color;for(let x=0;x<u.count;x++){const W=u.getY(x)+(h?25:0),N=o.MathUtils.clamp(W/n,0,1),p=to(u.getX(x)/(v*.5),u.getZ(x)/(v*.5),r+31);y.copy(l).lerp(g,p*.55).lerp(M,N*.7),y.multiplyScalar(.82+.3*b.getY(x)),m.set([y.r,y.g,y.b],x*3)}w.setAttribute("color",new o.BufferAttribute(m,3));const A=new o.Mesh(w,h0());return A.userData.hAt=f,A}const aa=Bo({w:1500,d:900,h:330,seed:3});aa.position.set(520,Rt,-1700);aa.rotation.y=.5;const na=Bo({w:1800,d:1100,h:420,seed:7});na.position.set(1250,Rt,-3600);na.rotation.y=.3;const ka=Bo({w:1400,d:900,h:300,seed:13});ka.position.set(520,Rt,1900);ka.rotation.y=-.4;const Kn=Bo({w:1600,d:9e3,h:900,seg:170,seed:21,tint:9080184});Kn.position.set(-1100,Rt,-1e3);const Fa=Bo({w:1800,d:700,h:380,seed:33,tint:10133664});Fa.position.set(5200,Rt,-5200);Fa.rotation.y=.9;oa.add(aa,na,ka,Kn,Fa);[[1700,-2e3,70],[1830,-2080,45],[1600,-2140,30]].forEach(([e,t,n],a)=>{const r=Bo({w:n*4,d:n*3,h:n,seg:28,seed:50+a,tint:10262146});r.position.set(e,Rt,t),oa.add(r)});const d0=new o.SphereGeometry(1,20,10,0,Math.PI*2,0,Math.PI/2),p0=new o.MeshStandardMaterial({roughness:.28,metalness:0,envMapIntensity:.9}),vn=[14857778,4165482,3104670,14263863,5937786],gn=[16051420,16183266,15849896,15645068,15048586,15910758,15250338,14257250,15782580,15983288,15722194,15181692];function Zn(e){const t=[];return(n,a,r,c,h)=>{const w=Math.cos(h),u=Math.sin(h),v={x:n,z:a,ux:[w,-u],uz:[u,w],hw:r/2+.42+e/2,hd:c/2+.42+e/2};for(const f of t){const m=f.x-v.x,b=f.z-v.z;if(m*m+b*b>(v.hw+v.hd+f.hw+f.hd)**2)continue;let M=!1;for(const l of[v.ux,v.uz,f.ux,f.uz]){const g=v.hw*Math.abs(v.ux[0]*l[0]+v.ux[1]*l[1])+v.hd*Math.abs(v.uz[0]*l[0]+v.uz[1]*l[1]),y=f.hw*Math.abs(f.ux[0]*l[0]+f.ux[1]*l[1])+f.hd*Math.abs(f.uz[0]*l[0]+f.uz[1]*l[1]);if(Math.abs(m*l[0]+b*l[1])>g+y){M=!0;break}}if(!M)return!1}return t.push(v),!0}}function Ho(e,{n:t,cx:n,cz:a,rx:r,rz:c,maxH:h=175,seed:w,size:u=1}){const v=Zn(.3),f=$n(w),m=e.userData.hAt,b=[],M=[],l=[],g=[],y=new o.Quaternion,A=new o.Vector3(0,1,0),x=(U,j)=>[(m(U+4,j)-m(U-4,j))/8,(m(U,j+4)-m(U,j-4))/8],[W,N]=x(n,a),p=Math.hypot(W,N)||1,i=-W/p,S=-N/p,R=-S,_=i,B=Math.atan2(i,S),H=13*u,X=11.5*u,K=Math.ceil(r*1.6/H),d=Math.ceil(c*1.6/X),E=new Set,D=[];for(let U=-K;U<=K;U++)for(let j=-d;j<=d;j++)D.push([U,j,f()]);D.sort((U,j)=>Math.hypot(U[0]*H/r,U[1]*X/c)+U[2]*.55-(Math.hypot(j[0]*H/r,j[1]*X/c)+j[2]*.55));const ee=(U,j,$,te)=>{let oe=1/0,ge=-1/0;for(const[we,ke]of[[-$,-te],[$,-te],[-$,te],[$,te],[0,0]]){const Ce=m(U+R*we+i*ke,j+_*we+S*ke);oe=Math.min(oe,Ce),ge=Math.max(ge,Ce)}return[oe,ge]};let q=0;for(const[U,j]of D){if(q>=t)break;if(E.has(U+","+j))continue;const $=f()<.025&&!E.has(U+1+","+j)&&!E.has(U+","+(j+1))&&!E.has(U+1+","+(j+1)),te=$?U+.5:U,oe=$?j+.5:j,ge=n+R*(te*H+j%2*H*.3)+i*oe*X+(f()-.5)*1.2,we=a+_*(te*H+j%2*H*.3)+S*oe*X+(f()-.5)*1.2,ke=m(ge,we);if(ke<5||ke>h)continue;const[Ce,Ge]=x(ge,we);if(Math.hypot(Ce,Ge)>1.3)continue;const Ze=B+(f()-.5)*.08;if(y.setFromAxisAngle(A,Ze),$){const he=15+f()*5;if(!v(ge,we,12,18,Ze))continue;const[ve,ze]=ee(ge,we,12/2,18/2),je=ze+he;b.push(new o.Matrix4().compose(new o.Vector3(ge,ve-1.5,we),y.clone(),new o.Vector3(12,je-ve+1.5,18))),M.push(new o.Color(16183266)),l.push(new o.Matrix4().compose(new o.Vector3(ge,je,we),y.clone(),new o.Vector3(5,6.5,5)));const Te=new o.Color(vn[Math.floor(f()*vn.length)]);g.push(Te);const Ve=ge+R*9.5-i*5,pe=we+_*9.5-S*5,[Fe]=ee(Ve,pe,1.8,1.8);b.push(new o.Matrix4().compose(new o.Vector3(Ve,Fe-1.5,pe),y.clone(),new o.Vector3(3.6,je+14-Fe,3.6))),M.push(new o.Color(15786692)),l.push(new o.Matrix4().compose(new o.Vector3(Ve,je+12.5,pe),y.clone(),new o.Vector3(1.9,3.2,1.9))),g.push(Te),[[0,0],[1,0],[0,1],[1,1]].forEach(([ye,De])=>E.add(U+ye+","+(j+De))),q+=4;continue}if(E.add(U+","+j),f()<.16+.5*o.MathUtils.clamp((ke-50)/(h-50),0,1))continue;const Qe=2+(f()<.45?1:0)+(f()<.12?1:0),Bt=H*(.62+f()*.3),st=X*(.6+f()*.3);if(!v(ge,we,Bt,st,Ze))continue;const[_t,bo]=ee(ge,we,Bt/2,st/2),F=bo+Qe*3.2+.6;b.push(new o.Matrix4().compose(new o.Vector3(ge,_t-1.5,we),y.clone(),new o.Vector3(Bt,F-_t+1.5,st))),M.push(new o.Color(gn[Math.floor(f()*gn.length)]).multiplyScalar(.92+f()*.12)),q++}const ue=new o.InstancedMesh(Xn,Yn,b.length);if(b.forEach((U,j)=>{ue.setMatrixAt(j,U),ue.setColorAt(j,M[j])}),ue.receiveShadow=!0,e.add(ue),l.length){const U=new o.InstancedMesh(d0,p0,l.length);l.forEach((j,$)=>{U.setMatrixAt($,j),U.setColorAt($,g[$])}),e.add(U)}}Ho(aa,{n:430,cx:-350,cz:270,rx:170,rz:140,seed:77});Ho(aa,{n:150,cx:-560,cz:-60,rx:80,rz:160,seed:78,size:.9});Ho(na,{n:360,cx:-660,cz:220,rx:190,rz:210,seed:79});Ho(na,{n:120,cx:-500,cz:-300,rx:120,rz:120,seed:80,size:.9});Ho(ka,{n:260,cx:-470,cz:-160,rx:150,rz:150,seed:81});Ho(Fa,{n:140,cx:-500,cz:80,rx:200,rz:120,seed:82,size:1.2});oa.traverse(e=>e.layers.set(Ya));const m0=new o.PMREMGenerator(He);(function(){const t=new o.Scene,n=new o.Mesh(new o.SphereGeometry(5e3,32,16),Bn);t.add(n);const a=new o.Mesh(new o.PlaneGeometry(2e4,2e4).rotateX(-Math.PI/2),new o.MeshBasicMaterial({color:new o.Color(.02,.09,.15)}));a.position.y=-40;const r=new o.Mesh(new o.BoxGeometry(20,300,4e3),new o.MeshBasicMaterial({color:new o.Color(.28,.27,.22)}));r.position.set(-40,100,0);const c=new o.Mesh(new o.PlaneGeometry(14,4e3).rotateX(-Math.PI/2),new o.MeshBasicMaterial({color:new o.Color(.05,.05,.05)}));c.position.y=-1,t.add(a,r,c);const h=m0.fromScene(t,.01,.1,2e4);Ye.environment=h.texture})();let xo=null;const v0={sf90:"Ferrari SF90",svj:"Lamborghini Aventador SVJ",mclaren765:"McLaren 765LT",gt3rs:"Porsche 911 GT3 RS",f40:"Ferrari F40"},ha={},g0={mclaren765:[0,-.03,.42],gt3rs:[0,-.05,.02],sf90:[0,-.06,.62],f40:[0,-.05,.5]},w0=new o.MeshBasicMaterial({colorWrite:!1,depthWrite:!1}),yo=new o.Group;Ye.add(yo);let Ee=null;function x0(e){const a=document.createElement("canvas");a.width=128,a.height=256;const r=a.getContext("2d"),c=(w,u,v,f,m)=>{r.save(),r.translate(w,u),r.scale(v,f);const b=r.createRadialGradient(0,0,0,0,0,1);b.addColorStop(0,`rgba(0,0,0,${m})`),b.addColorStop(.5,`rgba(0,0,0,${m*.5})`),b.addColorStop(1,"rgba(0,0,0,0)"),r.fillStyle=b,r.beginPath(),r.arc(0,0,1,0,Math.PI*2),r.fill(),r.restore()};c(128/2,256/2,128*.5,256*.5,.5),c(128/2,256/2,128*.34,256*.4,.62),e.forEach(([w,u])=>c(w*128,u*256,128*.16,256*.085,.7));const h=new o.CanvasTexture(a);return h.colorSpace=o.SRGBColorSpace,h}const Uo=new o.Mesh(new o.PlaneGeometry(1,1).rotateX(-Math.PI/2),new o.MeshBasicMaterial({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));Uo.renderOrder=1;yo.add(Uo);const jo={uCarInv:{value:new o.Matrix4},uWh:{value:[new o.Vector3,new o.Vector3,new o.Vector3,new o.Vector3]},uWR:{value:.34},uCarY:{value:new o.Vector2(0,1.2)}};function y0(e){if(!e||e.userData.carAO||!e.isMeshStandardMaterial)return;e.userData.carAO=!0;const t=e.onBeforeCompile;e.onBeforeCompile=(a,r)=>{t&&t(a,r),Object.assign(a.uniforms,jo),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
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
        }`)};const n=e.customProgramCacheKey;e.customProgramCacheKey=()=>"carAO"+(n?n.call(e):"")}async function b0(e){if(ha[e])return ha[e];const[t,n]=await Promise.all([dn.loadAsync(ga(`models/${e}.glb`)),dn.loadAsync(ga(`models/${e}.lod2.glb`))]),a=t.scene,r=xo.paint_materials[e],c=[],h={};a.traverse(p=>{const i=/^wheel_(FL|FR|RL|RR)$/.exec(p.name);if(i&&!h[i[1]]&&(h[i[1]]=p),!p.isMesh)return;p.castShadow=!0,p.receiveShadow=!0;const R=(Array.isArray(p.material)?p.material:[p.material]).map(_=>{if(_.envMapIntensity=1.1,_.transmission>0&&(_.transmission=0,_.transparent=!0,_.opacity=.25),_.transparent&&(_.depthWrite=!1),_.name===r){let B=c.find(H=>H.userData.src===_);return B||(B=new o.MeshPhysicalMaterial,o.MeshStandardMaterial.prototype.copy.call(B,_),B.clearcoat=1,B.clearcoatRoughness=.06,B.envMapIntensity=1.25,B.vertexColors=!1,B.map=null,B.userData.src=_,c.push(B)),B}return _});p.material=Array.isArray(p.material)?R:R[0]});const w=new o.Box3().setFromObject(a);let u=0;a.traverse(p=>{if(!p.isMesh||/^wheel_/.test(p.name))return;const i=p.geometry.attributes.position,S=new o.Vector3;p.updateWorldMatrix(!0,!1);for(let R=0;R<i.count;R+=5)S.fromBufferAttribute(i,R).applyMatrix4(p.matrixWorld),Math.abs(S.z)<1.1&&Math.abs(S.x)<.4&&(u=Math.max(u,S.y))});let v=0,f=0;a.traverse(p=>{if(!p.isMesh||/^wheel_/.test(p.name))return;const i=p.geometry.attributes.position,S=new o.Vector3;p.updateWorldMatrix(!0,!1);for(let R=0;R<i.count;R+=7)S.fromBufferAttribute(i,R).applyMatrix4(p.matrixWorld),Math.abs(S.z)<1.1&&Math.abs(S.x)<.4&&S.y>u-.03&&(v+=S.z,f++)}),v=f?v/f:0;const m=g0[e]||[0,0,0],b=new o.Vector3(.37+m[0],u-.17+m[1],v-.12+m[2]),M=[];a.traverse(p=>{p.isMesh&&(Array.isArray(p.material)?p.material:[p.material]).forEach(i=>{i.transparent&&/glass|window/i.test(i.name)&&!M.find(S=>S.m===i)&&M.push({m:i,o:i.opacity})})});const l=h.FL?new o.Box3().setFromObject(h.FL).getSize(new o.Vector3).y/2:.34,g=h.FL&&h.RL?Math.abs(h.FL.position.z-h.RL.position.z):2.6,y=new Map;a.traverse(p=>{p.isMesh&&!Array.isArray(p.material)&&y.set(p.material.name,p.material)}),location.search.includes("noub")||tn(a,{textured:!0,paintName:r});const A=n.scene;tn(A,{textured:!1,lookup:y,paintName:r});const x=[];A.traverse(p=>{if(!p.isMesh)return;if(p.name==="uber:glass"){x.push(p);return}p.material=w0,p.castShadow=!0,p.receiveShadow=!1;const i=p.geometry.attributes.position,S=p.geometry.attributes.normal;for(let R=0;R<i.count;R++)i.setXYZ(R,i.getX(R)-S.getX(R)*.06,i.getY(R)-S.getY(R)*.06,i.getZ(R)-S.getZ(R)*.06);i.needsUpdate=!0,p.geometry.computeBoundingSphere()}),x.forEach(p=>p.parent.remove(p)),a.add(A);const W=[];A.traverse(p=>{p.isMesh&&W.push(p)}),a.traverse(p=>{p.isMesh&&(A.getObjectById(p.id)||(p.castShadow=!1,p.receiveShadow=!0),A.getObjectById(p.id)||[].concat(p.material).forEach(i=>{y0(i),ea(i)}))});const N=["FL","FR","RL","RR"].map(p=>h[p]?new o.Box3().setFromObject(h[p]).getCenter(new o.Vector3):new o.Vector3(0,l,99));return ha[e]={key:e,group:a,wheels:h,paintMats:c,eye:b,radius:l,wheelbase:g,box:w,glass:M,aoWheels:N,hitMeshes:W},ha[e]}async function M0(e){const t=await b0(e);Ee&&yo.remove(Ee.group),Ee=t,yo.add(t.group),t.aoWheels.forEach((n,a)=>jo.uWh.value[a].copy(n)),jo.uWR.value=t.radius,jo.uCarY.value.set(t.box.min.y,t.box.max.y);{const n=t.box.getSize(new o.Vector3),a=t.box.getCenter(new o.Vector3),r=n.x*1.55,c=n.z*1.3;if(!t.contact){const h=["FL","FR","RL","RR"].filter(w=>t.wheels[w]).map(w=>{const u=t.wheels[w];return[(u.position.x-a.x)/r+.5,.5+(u.position.z-a.z)/c*1]});t.contact=x0(h)}Uo.material.map=t.contact,Uo.material.needsUpdate=!0,Uo.scale.set(r,1,c),Uo.position.set(a.x,t.box.min.y+.012,a.z)}}let zt=1,Qa=55,ko=Qa/3.6,vo=40;const Yt=new o.Vector3,Tt=new o.Vector3,Da=new o.Vector3,ba=new o.Vector3,Pa=new o.Vector3(0,0,-1),wn=new o.Matrix4,La=new o.Vector3,Na=new o.Vector3;function Qn(){return(vo%et+et)%et}function Ja(e){const t=Qa/3.6;ko+=(t-ko)*(1-Math.exp(-e*.8)),vo+=zt*ko*e;const n=Qn(),a=Ee?Ee.wheelbase:2.6;Nt(n+zt*a/2,fa,.035*(1-(fa/At)**2),La),Nt(n-zt*a/2,fa,.035*(1-(fa/At)**2),Na),Yt.addVectors(La,Na).multiplyScalar(.5),Tt.subVectors(La,Na).normalize(),Da.crossVectors(Tt,new o.Vector3(0,1,0)).normalize(),ba.crossVectors(Da,Tt).normalize();const r=(wa(n+4)-wa(n-4))/8,c=zt*o.MathUtils.clamp(-r*ko*ko*.0016,-.035,.035),h=Da.clone().negate();wn.makeBasis(h,ba,Tt),yo.position.copy(Yt),yo.quaternion.setFromRotationMatrix(wn),Ee&&(Ee.group.rotation.z=c,Ee.group.updateWorldMatrix(!0,!1),jo.uCarInv.value.copy(Ee.group.matrixWorld).invert()),Pa.lerp(Tt,1-Math.exp(-e*2.2)).normalize(),oa.position.set(Yt.x,0,Yt.z)}function S0(){Do.position.x=de.position.x,Do.position.z=de.position.z,Ca.position.copy(de.position)}const z0=new o.Vector3,A0=new o.Vector3;function it(e,t,n=!1){const a=n?Pa:Tt,r=z0.crossVectors(a,new o.Vector3(0,1,0)).normalize(),c=A0.crossVectors(r,a).normalize();return t.copy(Yt).addScaledVector(r,e[0]*zt).addScaledVector(c,e[1]).addScaledVector(a,e[2])}const eo=new o.Vector3,mo=new o.Vector3;let qe=null;const Oa=new o.Vector3,Jn=new o.Vector3;let er=45;function C0(){const e=Ee?Ee.eye:new o.Vector3(.37,1,-.3);return[-e.x*zt,e.y,e.z]}const ja=new o.PointLight(16774374,0,2.6,2);yo.add(ja);function Ua(e){Ee&&(Ee.glass.forEach(({m:t,o:n})=>t.opacity=e?Math.min(n,.1):n),ja.intensity=e?.9:0,ja.position.set(0,Ee.eye.y-.3,Ee.eye.z+.45))}const Ba=new o.Vector3,xn=new o.Vector3,da=new o.Vector3,R0=new o.Vector3(0,1,0);function yn(e){return Ba.crossVectors(Tt,R0).normalize(),xn.crossVectors(Ba,Tt).normalize(),da.subVectors(e,Yt),[da.dot(Ba)*zt,da.dot(xn),da.dot(Tt)]}const _0=21,V0=(e,t=6)=>Math.log1p(Math.exp(t*e))/t;function k0(e,t,n){const a=Math.PI/2+e/_0*Math.PI*2,r=Math.sin(a),c=5.05+.75*Math.tanh(r*2.5);return it([r*c,1.5+1.7*V0(r+.2),Math.cos(a)*6.2],t),it([0,.6,0],n),44}const F0=["drone","chase","cockpit","wheel","aerial","roadside"],P0={cockpit:.01,wheel:.02};let Lo={name:"drone",t:0},Mt=null;const ma=[["drone",12],["wheel",7],["chase",8],["aerial",10],["roadside",0],["cockpit",8]];function U0(e,t,n){const a=Lo;switch(a.t+=e,a.name){case"chase":return it([Math.sin(a.t*.31)*.45,1.6,-7.4],t,!0),it([0,.75,4],n,!0),50;case"cockpit":{const r=C0(),c=Math.sin(a.t*1.9)*.004+Math.sin(a.t*.7)*.003;return it([r[0],r[1]+c,r[2]],t),it([r[0]*.55,r[1]-.17,r[2]+14],n),66}case"wheel":return it([1.55,.34,2.9],t),it([.85,.32,-.7],n),46;case"aerial":{const r=Math.sin(a.t/30*Math.PI*2);return it([17+5*r,24+2*Math.sin(a.t*.17),-26+7*r],t),it([-1,0,13],n),40}case"roadside":return(a.anchor===void 0||zt*(vo-a.anchor)>30)&&(a.anchor=vo+zt*(70+Math.random()*30),a.passes=(a.passes||0)+1,qe=null,ao=!1),Nt(a.anchor-(vo-Qn()),-4.05,1.05,t),n.copy(Yt).addScaledVector(ba,.55),o.MathUtils.clamp(9+t.distanceTo(Yt)*.5,14,48);default:return k0(a.t,t,n)}}function qa(e,t){const n=Lo.name;Lo={name:e,t:0},de.near=P0[e]||.05,de.updateProjectionMatrix(),Ua(e==="cockpit"),t==="blend"&&n!=="roadside"&&e!=="roadside"?qe={fromL:yn(Oa),lookL:yn(Jn),fov:er,t:0,dur:1.6,local:!0}:(qe=null,ao=!1)}function os(e){if(!dt){if(e==="auto"){Mt={i:0,t:0},qa(ma[0][0],"cut");return}F0.includes(e)&&(Mt=null,qa(e,"blend"))}}function T0(e){Mt.t+=e;const[t,n]=ma[Mt.i];(t==="roadside"?(Lo.passes||0)>=2:Mt.t>n)&&(Mt.i=(Mt.i+1)%ma.length,Mt.t=0,qa(ma[Mt.i][0],"cut"))}let Oo=null,dt=null;const Ma=e=>[-zt*e[0],e[1],e[2]];function D0(e){const t=(n,a,r)=>{n[a]!==r&&(n[a]=r,(a==="map"||a==="vertexColors")&&(n.needsUpdate=!0))};if(e&&xo.paints[e]){const n=xo.paints[e];Ee.paintMats.forEach(a=>{t(a,"map",null),t(a,"vertexColors",!1),a.color.setRGB(...n.color,o.LinearSRGBColorSpace),a.metalness=n.metal,a.roughness=n.rough}),Ee.paint=e}else Ee.paintMats.forEach(n=>{const a=n.userData.src;t(n,"map",a.map),t(n,"vertexColors",a.vertexColors),n.color.copy(a.color),n.metalness=a.metalness,n.roughness=a.roughness}),Ee.paint=null}const Ha=()=>new Promise(e=>requestAnimationFrame(()=>e()));function L0(e){const t=new Set,n=a=>{a&&a.isTexture&&!a.isRenderTargetTexture&&t.add(a)};return e.traverse(a=>{[].concat(a.material||[]).forEach(r=>{Object.values(r).forEach(n),r.uniforms&&Object.values(r.uniforms).forEach(c=>c&&n(c.value))})}),Ye.environment&&n(Ye.environment),[...t]}async function tr(e=2,t=!1){const n=L0(Ye);for(let c=0;c<n.length;c++)He.initTexture(n[c]),c%3===2&&await Ha();const a=He.getRenderTarget();He.setRenderTarget(St);const r=He.compileAsync(Ye,de);He.setRenderTarget(a),await r,t&&(N0(),await Ha());for(let c=0;c<e;c++)B0(),await Ha()}function N0(){const e=[];Ye.traverse(n=>{n.frustumCulled&&(n.isMesh||n.isPoints)&&(n.frustumCulled=!1,e.push(n))}),Dt&&Dt.showAll(),He.setRenderTarget(St);const t=He.autoClear;He.autoClear=!0,de.layers.enableAll(),He.render(Ye,de),de.layers.set(0),He.autoClear=t,He.setRenderTarget(null),e.forEach(n=>n.frustumCulled=!0),Dt&&(Dt.endShowAll(),Dt.update(de.position))}function B0(){const e=dt;dt=null,nr(1/60,!0),dt=e,ao=!1}let bn=null,Ea=Promise.resolve();function en(e,t=null,n=1){const a=`${e}|${t}|${n}`;return Ea=Ea.then(async()=>{bn!==a&&(xo||(xo=await fetch(Rn).then(r=>r.json())),await rr,await M0(e),D0(t),zt=n,Ja(0),Pa.copy(Tt),await tr(1),bn=a)}).catch(r=>console.error(r)),Ea}async function H0(e,t,n){return await en(e,t,n),zt=n,vo=40+Math.random()*et,ko=Qa/3.6,Ja(0),Pa.copy(Tt),Lo={name:"drone",t:0},Mt=null,qe=null,Ua(!0),ao=!1,{eye:Ee.eye.clone(),box:Ee.box.clone(),enter:Mn(Ee,1),exit:Mn(Ee,-1)}}function Mn(e,t){const n=t>0?"openL":"openR";if(e[n])return e[n];const a=e.group;a.updateWorldMatrix(!0,!0);const r=e.eye,c=.85,h=r.y-.5,w=.03,u=31,v=r.z-1.1,f=.04,m=56,b=new Uint8Array(u*m),M=new o.Matrix4().copy(a.matrixWorld).invert(),l=new o.Matrix4,g=new o.Vector3,y=new o.Vector3,A=new o.Vector3;for(const p of e.hitMeshes){p.updateWorldMatrix(!0,!1),l.multiplyMatrices(M,p.matrixWorld);const i=p.geometry.attributes.position,S=p.geometry.index,R=S?S.count:i.count;for(let _=0;_+2<R;_+=3){const B=S?S.getX(_):_,H=S?S.getX(_+1):_+1,X=S?S.getX(_+2):_+2;if(g.fromBufferAttribute(i,B).applyMatrix4(l),y.fromBufferAttribute(i,H).applyMatrix4(l),A.fromBufferAttribute(i,X).applyMatrix4(l),Math.max(g.x*t,y.x*t,A.x*t)<c)continue;const K=Math.min(g.y,y.y,A.y),d=Math.max(g.y,y.y,A.y),E=Math.min(g.z,y.z,A.z),D=Math.max(g.z,y.z,A.z),ee=Math.max(0,Math.floor((K-h)/w)),q=Math.min(u-1,Math.ceil((d-h)/w)),ue=Math.max(0,Math.floor((E-v)/f)),U=Math.min(m-1,Math.ceil((D-v)/f));if(ee>q||ue>U)continue;const j=(y.z-A.z)*(g.y-A.y)+(A.y-y.y)*(g.z-A.z);for(let $=ee;$<=q;$++){const te=h+$*w;for(let oe=ue;oe<=U;oe++){const ge=v+oe*f;if(Math.abs(j)<1e-9){b[$*m+oe]=1;continue}const we=((y.z-A.z)*(te-A.y)+(A.y-y.y)*(ge-A.z))/j,ke=((A.z-g.z)*(te-A.y)+(g.y-A.y)*(ge-A.z))/j,Ce=1-we-ke;we>=-.02&&ke>=-.02&&Ce>=-.02&&(b[$*m+oe]=1)}}}}const x=[];for(let p=0;p<u;p++)for(let i=0;i<m;i++)b[p*m+i]&&x.push([h+p*w,v+i*f]);let W=null,N=-1e9;for(let p=0;p<u;p++)for(let i=0;i<m;i++){if(b[p*m+i])continue;const S=h+p*w,R=v+i*f;let _=.3;for(const[H,X]of x){const K=Math.hypot(S-H,R-X);K<_&&(_=K)}const B=Math.min(_,.2)*4-Math.abs(S-r.y)*.5-Math.abs(R-r.z)*.25;B>N&&(N=B,W={y:S,z:R,clear:_,blocked:x.length})}return e[n]=W||{y:r.y,z:r.z,clear:0}}function E0(e,t,n){dt={pos:e,look:t,fov:n},de.near=.01,de.updateProjectionMatrix(),Ua(!0)}function as(){const e=dt;dt=null,Ua(!1),Lo={name:"drone",t:0},Mt=null,de.near=.05,de.updateProjectionMatrix(),qe={fromL:Ma(e.pos),lookL:Ma(e.look),fov:e.fov,t:0,dur:3.6,local:!0}}let Sn=0,Fo=0,Wa=0,or=1,ar=1;const W0=location.search.includes("nogov");function I0(e){Wa++,!W0&&(Wa<90||go>=Aa.length-1||(Fo=e>1/48?Fo+e:Math.max(0,Fo-e*.5),Fo>1.2&&(go++,Fo=0,Wa=0,O0())))}function O0(){const e=Aa[go];He.setPixelRatio(Nn*e.res),Kr(or,ar),Dt&&Dt.setScale(e.grass),ya.uPom.value=e.pom,ya.uPomSteps.value=e.steps,St.samples!==e.msaa&&(St.samples=e.msaa,St.dispose()),ta.uniforms.uFxaa.value=e.msaa===0?1:0,Lt.maxFar=e.far,Lt.lights.forEach(t=>{t.shadow.mapSize.x!==e.shadow&&(t.shadow.mapSize.set(e.shadow,e.shadow),t.shadow.map&&(t.shadow.map.dispose(),t.shadow.map=null))}),Lt.updateFrustums()}function nr(e,t=!0){Xo.value+=e,Ja(e);let n;if(dt?(it(Ma(dt.pos),eo),it(Ma(dt.look),mo),n=dt.fov):(Mt&&T0(e),n=U0(e,eo,mo)),qe&&!dt){qe.local&&(it(qe.fromL,qe.from||(qe.from=new o.Vector3)),it(qe.lookL,qe.look||(qe.look=new o.Vector3))),qe.t+=e;const r=Math.min(1,qe.t/qe.dur),c=r*r*r*(r*(r*6-15)+10);eo.lerpVectors(qe.from,eo,c),mo.lerpVectors(qe.look,mo,c),n=qe.fov+(n-qe.fov)*c,r>=1&&(qe=null)}Oo&&(eo.set(...Oo.p),mo.set(...Oo.l),n=Oo.fov);const a=!dt&&de.aspect<.9?Math.min(80,n*(1+(.9-de.aspect)*.9)):n;if(de.position.copy(eo),de.lookAt(mo),(Math.abs(de.fov-a)>.01||de.near!==Sn)&&(de.fov=a,de.updateProjectionMatrix(),Sn=de.near,Lt.updateFrustums()),eo.distanceToSquared(Oa)>900&&(ao=!1),Oa.copy(eo),Jn.copy(mo),er=n,!t){ao=!1,Fo=0;return}Dt&&Dt.update(de.position),I0(e),S0(),de.updateMatrixWorld(),Lt.update(),ua.multiplyMatrices(de.projectionMatrix,de.matrixWorldInverse),Po.uniforms.uInvVP.value.copy(ua).invert(),Po.uniforms.uPrevVP.value.copy(ao?un:ua),Po.uniforms.uAmt.value=e>0?o.MathUtils.clamp(1/120/e,0,1.5):0,Po.uniforms.uCar.value.copy(Yt).addScaledVector(ba,.6),un.copy(ua),ao=!0,ta.uniforms.uTime.value=Xo.value%100,co.render(e)}const ns=v0;let Dt=null;const rr=Fr({L:et,SEA:Rt,ROAD:At,point:Nt,frame:Zo,mountainH:$o,seaH:bt,mountainFn:e0,seaFn:t0,isMobile:Ga,world:Yo,csmify:ea,timeU:Xo,terrainMat:Gn,grassFadeU:On,tFadeFree:f0,aniso:_a,SUN:Ct,densMul:[1,.7,.45,.3][go]}).then(e=>{Dt=e,e.setScale(Aa[go].grass)});Ye.traverse(e=>{e.material&&[].concat(e.material).forEach(ea)});Ye.traverse(e=>{e.isLight&&e.layers.enableAll()});async function rs(e,t,n){xo||(xo=await fetch(Rn).then(a=>a.json())),await rr,await en(e,t,n),await tr(2,!0)}export{F0 as cameras,Xa as canvas,hn as hooks,ns as names,en as preload,H0 as prepare,as as releaseToOrbit,os as setCamera,E0 as setManual,Kr as setSize,nr as tick,rs as warm};
