import*as t from"three";import{GLTFLoader as wn}from"three/addons/loaders/GLTFLoader.js";import{DRACOLoader as xn}from"three/addons/loaders/DRACOLoader.js";import{CSM as yn}from"three/addons/csm/CSM.js";import{EffectComposer as bn}from"three/addons/postprocessing/EffectComposer.js";import{Pass as Mn,FullScreenQuad as Sn}from"three/addons/postprocessing/Pass.js";import{ShaderPass as An}from"three/addons/postprocessing/ShaderPass.js";import{UnrealBloomPass as Cn}from"three/addons/postprocessing/UnrealBloomPass.js";import{OutputPass as zn}from"three/addons/postprocessing/OutputPass.js";import{F as Rn,T as Vn,g as _n,u as xa}from"./main-DSd3yyTH.js";import"three/addons/objects/Reflector.js";import"three/addons/postprocessing/RenderPass.js";import"three/addons/utils/BufferGeometryUtils.js";const ut=(e,o,a)=>{const n=Math.min(1,Math.max(0,(a-e)/(o-e)));return n*n*(3-2*n)},qe=(e,o,a)=>Math.min(a,Math.max(o,e));function At(e,o){let a=Math.imul(e|0,374761393)+Math.imul(o|0,668265263)|0;return a=Math.imul(a^a>>>13,1274126177),a^=a>>>16,(a>>>0)/4294967296}function Qt(e){let o=e*48271%2147483647;return o<=0&&(o+=2147483646),()=>((o=o*16807%2147483647)-1)/2147483646}async function Pn(e){const{L:o,SEA:a,ROAD:n,point:s,frame:c,mountainH:u,seaH:x,mountainFn:l,seaFn:h,isMobile:f,world:g,csmify:y,timeU:V,terrainMat:F,aniso:T,SUN:E}=e,oe=f?1.45:1,U=(f?.55:1)*(e.densMul??1),w=[-1,0,1],j=[-2,-1,0,1,2],A=performance.now();let k=0,P=performance.now();const b=async()=>{performance.now()-P>8&&(k+=performance.now()-P,await new Promise(r=>setTimeout(r,0)),P=performance.now())};function ae(r,d,C,p,z){const v=Math.max(1,Math.round(o/C)),M=r/o*v,_=d/p;let m=Math.floor(M);const S=Math.floor(_),i=M-m,R=_-S;m=(m%v+v)%v;const N=(m+1)%v,D=i*i*(3-2*i),G=R*R*(3-2*R),H=z*7919,Z=At(m+H,S),B=At(N+H,S),L=At(m+H,S+1),Q=At(N+H,S+1);return Z+(B-Z)*D+(L-Z)*G+(Z-B-L+Q)*D*G}const J=Math.round(o/1.7);function ee(r,d,C,p){let z=(ae(r,d,8,6,p)-.5)*1.25+(ae(r,d,2.8,2.2,p+1)-.5)*.42+(ae(r,d,1,.9,p+2)-.5)*.14;if(z*=.45+.55*C,C>.02){const _=(d+(ae(r,0,30,1,p+3)-.5)*7)/2.2,m=Math.floor(_),S=_-m,i=.3+.7*At(m,p+11),R=ut(0,.22,S)*(1-.35*S)*(1-ut(.78,1,S)),N=r/o*J+At(m,p+5)*J,D=Math.floor(N),G=N-D,H=(At((D%J+J)%J,m*31+p)-.5)*.55,Z=ut(0,.09,G)*(1-ut(.91,1,G));z+=C*R*(i*1+H*Z-(1-Z)*.15)}return z}function O(r,d,C,p){const z=r.slice();let v=d;const M=24;for(;v<C-1e-6;){let _=0,m=0;for(let R=0;R<M;R++){const N=(R+.5)*o/M,D=Math.max(d,v-.05);_+=Math.abs(p(N,v+.05)-p(N,D))/(v+.05-D)/M,m+=p(N,v)/M}_*=1.25;const S=Math.abs(m);let i=(.3+.018*S+6e-4*S*S)*oe;m<a-2&&(i=Math.max(i,4)),v+=Math.max(.05,i/Math.sqrt(1+_*_)),z.push(Math.min(v,C))}return z}async function ne({cols:r,base:d,flip:C,uScale:p,ramp:z,seed:v}){const M=Math.round(o/(.5*oe)),_=o/M,m=2,S=M+1+2*m,i=r.length,R=new Float32Array(S*i*3),N=new Float32Array(S*i),D=new Float32Array(S*i*3),G=r.map(z),H={p:new t.Vector3,veg:0,tint:[1,1,1]};for(let X=0;X<S;X++){const he=(X-m)*_;for(let W=0;W<i;W++){d(he,r[W],H);const I=X*i+W;R[I*3]=H.p.x,R[I*3+1]=H.p.y,R[I*3+2]=H.p.z,N[I]=H.veg,D[I*3]=H.tint[0],D[I*3+1]=H.tint[1],D[I*3+2]=H.tint[2]}await b()}const Z=(X,he)=>{for(let W=0;W<S;W++){const I=Math.max(0,W-1),se=Math.min(S-1,W+1);for(let q=0;q<i;q++){const K=Math.max(0,q-1),le=Math.min(i-1,q+1),ie=(se*i+q)*3,fe=(I*i+q)*3,ve=(W*i+le)*3,pe=(W*i+K)*3,me=X[ie]-X[fe],ge=X[ie+1]-X[fe+1],at=X[ie+2]-X[fe+2];let Ee=X[ve]-X[pe],Ge=X[ve+1]-X[pe+1],je=X[ve+2]-X[pe+2];Ee*Ee+Ge*Ge+je*je<1e-10&&(Ee=0,Ge=1,je=0);let Te,nt,Ze;C?(Te=ge*je-at*Ge,nt=at*Ee-me*je,Ze=me*Ge-ge*Ee):(Te=Ge*at-je*ge,nt=je*me-Ee*at,Ze=Ee*ge-Ge*me);const Dt=Math.hypot(Te,nt,Ze)||1,Zt=(W*i+q)*3;he[Zt]=Te/Dt,he[Zt+1]=nt/Dt,he[Zt+2]=Ze/Dt}}},B=new Float32Array(R.length);Z(R,B);const L=new Float32Array(R.length);for(let X=0;X<S;X++){const he=(X-m)*_;for(let W=0;W<i;W++){const I=X*i+W,se=I*3,q=R[se+1];let K=0;if(G[W]>0&&q>a-3){const le=qe(1-(N[I]-.3)*1.6,0,1);K=ee(he,q,le,v)*G[W]}L[se]=R[se]+B[se]*K,L[se+1]=R[se+1]+B[se+1]*K,L[se+2]=R[se+2]+B[se+2]*K}await b()}const Q=new Float32Array(L.length);Z(L,Q);const Ce=M+1,St=L.slice(m*i*3,(m+Ce)*i*3),tt=Q.slice(m*i*3,(m+Ce)*i*3),ot=N.slice(m*i,(m+Ce)*i),_e=new Float32Array(Ce*i*3),We=new Float32Array(Ce*i*2),ke=new Float32Array(S*i);{const X=new t.Vector3,he=new t.Vector3,W=new t.Vector3,I=!C,se=I?1:-1,q=(K,le)=>{let ie=K/_;ie=(ie%M+M)%M+m;const fe=Math.floor(ie),ve=ie-fe;if(le<r[0])return I?le>1.1?1:le>0?.15:-1e9:-1e9;let pe=0,me=i-1;if(le>=r[me]){const Te=(fe*i+me)*3+1;return L[Te]*(1-ve)+L[Te+i*3]*ve}for(;me-pe>1;){const Te=pe+me>>1;r[Te]<=le?pe=Te:me=Te}const ge=(le-r[pe])/(r[me]-r[pe]),at=(fe*i+pe)*3+1,Ee=(fe*i+me)*3+1,Ge=L[at]*(1-ge)+L[Ee]*ge,je=L[at+i*3]*(1-ge)+L[Ee+i*3]*ge;return Ge*(1-ve)+je*ve};for(let K=0;K<S;K++){const le=(K-m)*_;c((le%o+o)%o,X,he,W);const ie=E.dot(he),fe=E.dot(W)*se,ve=E.y;for(let pe=0;pe<i;pe++){const me=K*i+pe,ge=me*3,at=Q[ge]*he.x+Q[ge+1]*he.y+Q[ge+2]*he.z,Ee=(Q[ge]*W.x+Q[ge+1]*W.y+Q[ge+2]*W.z)*se,Ge=le+at*.1,je=r[pe]+Ee*.1,Te=L[ge+1]+Q[ge+1]*.1;let nt=0,Ze=.35;for(let Dt=0;Dt<16;Dt++){const Zt=Ge+ie*Ze,mn=je+fe*Ze*1,vn=Te+ve*Ze,gn=q(Zt,mn);if(nt=Math.max(nt,qe((gn-vn)/(.18+.1*Ze),0,1)),nt>=1)break;Ze*=1.3}ke[me]=1-nt}await b()}}const Yt=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]],Kt=[[2,.9,2.6,.38],[6,.8,1.15,.5],[16,.7,.5,.62]],Ut=(X,he,W,I)=>{let se=0,q=0,K=0;for(const[le,ie]of Yt){const fe=((X-m+le*I)%M+M)%M+m,ve=qe(he+ie*I,0,i-1),pe=(fe*i+ve)*3;se+=L[pe],q+=L[pe+1],K+=L[pe+2]}return se=se/8-L[W],q=q/8-L[W+1],K=K/8-L[W+2],se*Q[W]+q*Q[W+1]+K*Q[W+2]};for(let X=0;X<Ce;X++){const he=X+m;let W=0;for(let I=0;I<i;I++){const se=he*i+I,q=se*3;let K=1;for(const[ie,,fe,ve]of Kt)K*=qe(1-Ut(he,I,q,ie)*fe,ve,1.04);K=qe(K,.24,1.06);const le=(X*i+I)*3;if(_e[le]=D[q]*K,_e[le+1]=D[q+1]*K,_e[le+2]=D[q+2]*K,I>0){const ie=(he*i+I-1)*3;W+=Math.hypot(L[q]-L[ie],L[q+1]-L[ie+1],L[q+2]-L[ie+2])}We[(X*i+I)*2]=X*_/p,We[(X*i+I)*2+1]=W/p}await b()}return{NR:M,nc:i,ds:_,cols:r,pos:St,nor:tt,uv:We,veg:ot,col:_e,flip:C,sun:ke.slice(m*i,(m+Ce)*i)}}function $(r,d,C,p=1){const{nc:z}=r,v=[];for(let H=d;H<C;H+=p)v.push(H);v.push(C);const M=v.length*z,_=new Float32Array(M*3),m=new Float32Array(M*3),S=new Float32Array(M*2),i=new Float32Array(M),R=new Float32Array(M*3),N=new Float32Array(M);v.forEach((H,Z)=>{const B=H*z,L=Z*z;_.set(r.pos.subarray(B*3,(B+z)*3),L*3),m.set(r.nor.subarray(B*3,(B+z)*3),L*3),S.set(r.uv.subarray(B*2,(B+z)*2),L*2),i.set(r.veg.subarray(B,B+z),L),N.set(r.sun.subarray(B,B+z),L),R.set(r.col.subarray(B*3,(B+z)*3),L*3)});const D=new t.BufferGeometry;D.setAttribute("position",new t.BufferAttribute(_,3)),D.setAttribute("normal",new t.BufferAttribute(m,3)),D.setAttribute("uv",new t.BufferAttribute(S,2)),D.setAttribute("aVeg",new t.BufferAttribute(i,1)),D.setAttribute("aSun",new t.BufferAttribute(N,1)),D.setAttribute("color",new t.BufferAttribute(R,3));const G=[];for(let H=0;H<v.length-1;H++)for(let Z=0;Z<z-1;Z++){const B=H*z+Z,L=H*z+Z+1,Q=(H+1)*z+Z,Ce=(H+1)*z+Z+1;r.flip?G.push(B,Q,L,L,Q,Ce):G.push(B,L,Q,L,Ce,Q)}return D.setIndex(G),D.computeBoundingSphere(),D}new t.Vector3,new t.Vector3;function ce(r,d,C,p,z){const{nc:v,NR:M}=r;d=qe(d,0,M-1e-4),C=qe(C,0,v-1-1e-4);const _=Math.floor(d),m=Math.floor(C),S=d-_,i=C-m,R=[(1-S)*(1-i),(1-S)*i,S*(1-i),S*i],N=[_*v+m,_*v+m+1,(_+1)*v+m,(_+1)*v+m+1];p.set(0,0,0),z.set(0,0,0);let D=0;for(let G=0;G<4;G++){const H=N[G];p.x+=r.pos[H*3]*R[G],p.y+=r.pos[H*3+1]*R[G],p.z+=r.pos[H*3+2]*R[G],z.x+=r.nor[H*3]*R[G],z.y+=r.nor[H*3+1]*R[G],z.z+=r.nor[H*3+2]*R[G],D+=r.veg[H]*R[G]}return z.normalize(),D}function ye(r,d,C){const p=qe(Math.round(d),0,r.NR),z=qe(Math.floor(C),0,r.nc-2),v=(p*r.nc+z)*3,M=v+3;return Math.hypot(r.pos[M]-r.pos[v],r.pos[M+1]-r.pos[v+1],r.pos[M+2]-r.pos[v+2])||.3}const be=O([0,.05,.5,.9],.9,320,u),ze=O([1.55],1.9,60,x),Ne=await ne({cols:be,base:l,flip:!0,uScale:6,seed:1,ramp:r=>ut(.92,1.9,r)}),te=await ne({cols:ze,base:h,flip:!1,uScale:6,seed:9,ramp:r=>ut(1.7,3.4,r)}),re=Math.round(30/Ne.ds),Fe=F;let Ke=0;const ct=[1,3,6],Re=new t.MeshBasicMaterial({colorWrite:!1,depthWrite:!1}),Ae=[];for(const r of[Ne,te])for(let d=0;d<r.NR;d+=re){const C=Math.min(r.NR,d+re),p=ct.map(z=>$(r,d,C,Math.min(z,C-d)));Ke+=p[0].index.count/3,j.forEach(z=>{const v=p.map((m,S)=>{const i=new t.Mesh(m,Fe);return i.position.z=-z*o,i.castShadow=!1,i.receiveShadow=!0,i.matrixAutoUpdate=!1,i.updateMatrix(),i.visible=S===0,g.add(i),i}),M=new t.Mesh(p[2],Re);M.position.set(0,-.04,-z*o),M.castShadow=!0,M.receiveShadow=!1,M.matrixAutoUpdate=!1,M.updateMatrix(),g.add(M);const _=p[0].boundingSphere;Ae.push({m:v,proxy:M,c:_.center.clone().add(new t.Vector3(0,0,-z*o)),r:_.radius,lvl:0})}),await b()}const et=[75,165],it=24,jt=[];function Pt(r,d,C,p){jt.push({mesh:r,c:d.clone(),maxD:C,full:r.count??0,thin:p})}function io(r){return qe(Math.floor((-r%o+o)%o/it),0,Math.ceil(o/it)-1)}const lt=Math.ceil(o/it);function wt(r,d,C,p=null,z=.1){const v=Qt(d),M=[],_=[],m=[],S=[],i=[],R=new t.Vector3(0,1,0);for(let D=0;D<r;D++){const G=v()*Math.PI*2,H=Math.sqrt(v())*.13,Z=Math.cos(G)*H,B=Math.sin(G)*H,L=v()<z,Q=L?.5+v()*.3:.16+v()*.3,Ce=L?.006:.011+v()*.012,St=v()*Math.PI*2,tt=new t.Vector3(Math.cos(St),0,Math.sin(St)),ot=new t.Vector3(Z+(v()-.5)*.08,0,B+(v()-.5)*.08).normalize(),_e=L?.12:.18+v()*.42,We=new t.Vector3().crossVectors(tt,R).normalize();We.dot(ot)<0&&We.negate();const ke=We.clone().multiplyScalar(.45).add(R).normalize(),Yt=[0,.55,1],Kt=[1,.62,0],Ut=C>v(),X=Ut?[.36,.35,.17]:[.12,.24,.07],he=Ut?[.84,.78,.46]:[.46,.7,.24],W=M.length/3;if(Yt.forEach((I,se)=>{const q=Z+ot.x*_e*Q*I*I,K=B+ot.z*_e*Q*I*I,le=Q*(I-.18*_e*I*I),ie=X.map((fe,ve)=>fe+(he[ve]-fe)*Math.pow(I,.8));if(se<2){const fe=Ce*Kt[se]/2;M.push(q-tt.x*fe,le,K-tt.z*fe,q+tt.x*fe,le,K+tt.z*fe),_.push(ke.x,ke.y,ke.z,ke.x,ke.y,ke.z),m.push(...ie,...ie),S.push(I,I)}else M.push(q,le,K),_.push(ke.x,ke.y,ke.z),m.push(...ie),S.push(I)}),i.push(W,W+1,W+2,W+1,W+3,W+2,W+2,W+3,W+4),p&&L){const I=Z+ot.x*_e*Q,se=B+ot.z*_e*Q,q=Q*(1-.18*_e),K=.014+v()*.014,le=p[Math.floor(v()*p.length)];for(let ie=0;ie<2;ie++){const fe=v()*Math.PI+ie*Math.PI/2,ve=Math.cos(fe)*K,pe=Math.sin(fe)*K,me=M.length/3;M.push(I-ve,q-K*.6,se-pe,I+ve,q-K*.6,se+pe,I-ve,q+K*.6,se-pe,I+ve,q+K*.6,se+pe);for(let ge=0;ge<4;ge++)_.push(0,1,0),m.push(...le),S.push(1);i.push(me,me+1,me+2,me+1,me+3,me+2)}}}const N=new t.BufferGeometry;return N.setAttribute("position",new t.Float32BufferAttribute(M,3)),N.setAttribute("normal",new t.Float32BufferAttribute(_,3)),N.setAttribute("color",new t.Float32BufferAttribute(m,3)),N.setAttribute("aH",new t.Float32BufferAttribute(S,1)),N.setIndex(i),N}const lo=[wt(13,3,.15),wt(9,7,.4),wt(10,21,.25,[[1,.78,.08],[1,.85,.15],[.95,.95,.9],[.62,.48,.85]],.4)],xt=f?36:62,yt=f?70:110,No={value:new t.Vector2(xt*.5,xt)},Eo={value:new t.Vector2(yt*.55,yt)},fo=`
    float fdd = length(vViewPosition);
    float fdf = smoothstep(uFade.x, uFade.y, fdd);
    if (fdf > fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))))) discard;`,Ft=new t.MeshStandardMaterial({vertexColors:!0,side:t.DoubleSide,roughness:.82,metalness:0,envMapIntensity:.35});Ft.onBeforeCompile=r=>{r.uniforms.uTime=V,r.uniforms.uFade=No,r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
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
        transformed.z += cos(uTime * 1.7 + ip.z * 1.9) * 0.03 * aH * aH;`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
varying float vH;
uniform vec2 uFade;`).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
`+fo).replace("#include <color_fragment>",`#include <color_fragment>
        diffuseColor.rgb *= 0.65 + 0.35 * vH;
        diffuseColor.rgb *= 1.0 + 0.25 * step(0.999, vH);`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
        reflectedLight.indirectDiffuse += diffuseColor.rgb * vec3(0.3, 0.42, 0.12) * vH;`)},y(Ft);const qt=Array.from({length:lt},()=>[[],[],[]]),Ve=new t.Vector3,ft=new t.Vector3,bt=new t.Quaternion,Mt=new t.Vector3,kt=new t.Vector3(0,1,0),uo=new t.Vector3;function po(r,d,C,p,z){const v=Qt(p),{nc:M,NR:_,cols:m}=r;for(let S=0;S<_;S++)for(let i=0;i<M-1;i++){const R=m[i];if(R<d||R>C)continue;const N=S*M+i,D=N*3,G=(N+1)*3,H=(N+M)*3,Z=r.pos[G]-r.pos[D],B=r.pos[G+1]-r.pos[D+1],L=r.pos[G+2]-r.pos[D+2],Q=r.pos[H]-r.pos[D],Ce=r.pos[H+1]-r.pos[D+1],St=r.pos[H+2]-r.pos[D+2],tt=Math.hypot(B*St-L*Ce,L*Q-Z*St,Z*Ce-B*Q),ot=(r.veg[N]+r.veg[N+1]+r.veg[N+M]+r.veg[N+M+1])/4;let _e;z&&R<.9?_e=.9:_e=9.5*ut(.36,.64,ot);let We=tt*_e*U,ke=Math.floor(We)+(v()<We-Math.floor(We)?1:0);for(;ke-- >0;){const Yt=S+v(),Kt=i+v();if(ce(r,Yt,Kt,Ve,ft),Ve.y<a+3)continue;uo.copy(kt).lerp(ft,.3).normalize(),bt.setFromUnitVectors(kt,uo);const Ut=new t.Quaternion().setFromAxisAngle(kt,v()*Math.PI*2);bt.multiply(Ut);const X=(z&&R<.9?.45:.7)+v()*.65;Mt.set(X,X*(.8+v()*.5),X),Ve.addScaledVector(ft,-.02);const he=new t.Matrix4().compose(Ve,bt,Mt),W=io(Ve.z),I=v(),se=I<.55?0:I<.86?1:2,q=v(),K=se===0?new t.Color(.85+q*.3,.9+q*.25,.8+q*.2):se===1?new t.Color(1.05+q*.15,.95+q*.1,.8):new t.Color(.95+q*.1,1,.9);qt[W][se].push([he,K])}}}po(Ne,.5,30,11,!0),await b(),po(te,1.55,30,12,!1),await b();function la(r,d,C,p,z,v,M){if(!C.length)return;const _=Qt(C.length*13+p);for(let i=C.length-1;i>0;i--){const R=Math.floor(_()*(i+1));[C[i],C[R]]=[C[R],C[i]]}const m=new t.InstancedMesh(r,d,C.length);C.forEach(([i,R],N)=>{m.setMatrixAt(N,i),R&&m.setColorAt(N,R)}),m.position.z=-p*o,m.castShadow=!1,m.receiveShadow=!0,m.matrixAutoUpdate=!1,m.updateMatrix(),m.computeBoundingSphere(),g.add(m);const S=m.boundingSphere.center.clone().applyMatrix4(m.matrixWorld);Pt(m,S,z,v)}let fa=0;for(let r=0;r<lt;r++){for(let d=0;d<3;d++)fa+=qt[r][d].length,w.forEach(C=>la(lo[d],Ft,qt[r][d].slice(),C,xt,!0));await b()}const fn=(()=>{const C=document.createElement("canvas");C.width=C.height=512;const p=C.getContext("2d"),z=Qt(5);function v(_,m,S){p.save(),p.translate(_,m);const i=256*.42,R=S===0?[[0,1,.55],[-.95,.62,.42],[.95,.62,.42],[-1.6,.35,.3],[1.6,.35,.3]]:S===1?[[0,1,.6],[-.9,.62,.45],[.9,.62,.45]]:S===2?[[0,.95,.62]]:[[-.25,.9,.38],[.3,.75,.34]],N=p.createLinearGradient(0,0,0,-i*1.9);N.addColorStop(0,"#34501d"),N.addColorStop(.6,"#4a6d2a"),N.addColorStop(1,"#628b38"),p.fillStyle=N,p.beginPath(),R.forEach(([D,G,H])=>{const Z=Math.cos(D*.55),B=Math.sin(D*.55),L=i*H*.8,Q=-i*G;p.moveTo(L*Z-Q*B,L*B+Q*Z),p.ellipse(-Q*B,Q*Z,L,i*G,D*.55,0,Math.PI*2)}),p.fill(),p.save(),p.clip(),p.strokeStyle="rgba(170,190,120,0.55)",p.lineWidth=2.2,R.forEach(([D,G])=>{p.save(),p.rotate(D*.55),p.beginPath(),p.moveTo(0,0),p.quadraticCurveTo(i*.08,-i*G,0,-i*G*1.75),p.stroke(),p.restore()});for(let D=0;D<40;D++)p.fillStyle=`rgba(${z()<.5?"20,35,10":"120,140,70"},${.05+z()*.08})`,p.beginPath(),p.arc((z()-.5)*i*1.6,-z()*i*1.8,3+z()*9,0,6.3),p.fill();p.restore(),p.restore()}for(let _=0;_<4;_++)v(_%2*256+256/2,Math.floor(_/2)*256+256*.96,_);const M=new t.CanvasTexture(C);return M.colorSpace=t.SRGBColorSpace,M.anisotropy=T,M})(),un=new t.PlaneGeometry(1,1).translate(0,.5,0),Bo=new t.MeshStandardMaterial({map:fn,alphaTest:.5,alphaToCoverage:!f,side:t.DoubleSide,roughness:.48,metalness:0,envMapIntensity:.55});Bo.onBeforeCompile=r=>{r.uniforms.uTime=V,r.uniforms.uFade=Eo,r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 aCell;
uniform float uTime;`).replace("#include <uv_vertex>",`#include <uv_vertex>
vMapUv = vMapUv * 0.5 + aCell;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        #ifdef USE_INSTANCING
        vec3 lp = instanceMatrix[3].xyz;
        transformed.z += sin(uTime * 2.4 + lp.x * 3.1 + lp.z * 2.3 + lp.y * 1.7) * 0.07 * uv.y;
        #endif`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
uniform vec2 uFade;`).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
`+fo).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
      reflectedLight.indirectDiffuse += diffuseColor.rgb * vec3(0.08, 0.1, 0.04);`)},y(Bo);const ua=new t.MeshStandardMaterial({color:3878946,roughness:.9,side:t.DoubleSide});y(ua);const pa=Array.from({length:lt},()=>({leaves:[],cells:[],stems:[]})),da=new t.Vector3,Io=new t.Vector3,$t=new t.Vector3,Xt=new t.Vector3,pn=new t.Vector3(0,-1,0),ha=new t.Vector3,ma=new t.Matrix4;function Oo(r,d,C=1){if(r.length<3)return;const p=pa[io(r[0].p.z)],z=[];for(let v=0;v<r.length;v++){const{p:M,n:_}=r[v],m=r[Math.min(r.length-1,v+1)].p,S=r[Math.max(0,v-1)].p;da.subVectors(m,S).normalize(),Io.crossVectors(da,_).normalize(),z.push([M.clone().addScaledVector(_,.012),Io.clone(),_.clone()]);const i=1+(d()<.75?1:0)+(d()<.35?1:0);for(let R=0;R<i;R++){const N=(.085+d()*.075)*C*(.8+.4*(1-v/r.length));Ve.copy(M).addScaledVector(_,.015+d()*.05).addScaledVector(Io,(d()-.5)*.16),$t.copy(_).add(new t.Vector3(d()-.5,d()-.5+.25,d()-.5).multiplyScalar(.9)).normalize(),Xt.copy(pn).add(new t.Vector3(d()-.5,d()*.5,d()-.5).multiplyScalar(1.6)).addScaledVector(_,.6),Xt.addScaledVector($t,-Xt.dot($t)).normalize(),ha.crossVectors(Xt,$t).normalize(),ma.makeBasis(ha,Xt,$t).scale(Mt.set(N,N,N)).setPosition(Ve);const D=.95+d()*.55,G=d()<.07?new t.Color(1.35,1.2,.7):new t.Color(D*(.92+d()*.1),D,D*(.85+d()*.15));p.leaves.push([ma.clone(),G]);const H=d(),Z=H<.45?0:H<.8?1:H<.92?2:3;p.cells.push(Z%2*.5,(1-Math.floor(Z/2))*.5)}}p.stems.push(z)}function va(r,d,C,p,z,v,M){const _=[];let m=(M()-.5)*.5;for(let S=0;S<z;S+=.06){const i=ce(r,d,C,Ve,ft);if(Ve.y<a+1.5||(_.push({p:Ve.clone(),n:ft.clone(),veg:i}),C+=p*.06/ye(r,d,C),m+=(M()-.5)*.25,m*=.92,d+=m*.06/r.ds,C<0||C>r.nc-1.001||d<0||d>r.NR)||r.cols[Math.floor(C)]<v)break}return _}function dn(r,d,C){const p=qe(Math.round(d),0,r.NR),z=r.pos[p*r.nc*3+1];for(let v=1;v<r.nc;v++)if(r.pos[(p*r.nc+v)*3+1]-z>C)return v;return r.nc-2}{const r=Qt(77),d=Math.round(72*U);for(let m=0;m<d;m++){const S=r()*Ne.NR,i=dn(Ne,S,2.5+r()*12),R=9+Math.floor(r()*10),N=1.2+r()*2.6;for(let D=0;D<R;D++){const G=va(Ne,S+(r()-.5)*N/Ne.ds,i+(r()-.5)*4,-1,1.5+r()*7,1.15,r);Oo(G,r)}await b()}const C=Math.round(24*U);for(let m=0;m<C;m++){const S=r()*te.NR,i=6+Math.floor(r()*7);for(let R=0;R<i;R++){const N=va(te,S+(r()-.5)*2.4/te.ds,1+r()*2,1,2+r()*6,-1,r);Oo(N,r)}}const p=new t.Vector3,z=new t.Vector3,v=new t.Vector3,M=new t.Vector3,_=new t.Vector3(0,1,0);for(let m=6;m<o;m+=10+r()*16){if(r()<.35)continue;const S=1+Math.floor(r()*3);for(let i=0;i<S;i++){let R=m+(r()-.5)*1.5;const N=[],D=r()<.55,G=(B,L,Q)=>{s(R,n+B,L,p),c(R,z,v,M);const Ce=Q===0?_.clone():M.clone().multiplyScalar(Q);N.push({p:p.clone(),n:Ce})};let H=(r()-.5)*.4;const Z=()=>{H+=(r()-.5)*.2,H*=.9,R+=H*.06};for(let B=-2.3+r()*1.5;B<.9;B+=.06)G(1.565,B,1),Z();if(G(1.6,.95,1),D){for(let B=1.59;B>1.17+(r()<.5?.2:0);B-=.06)G(B,1.008,0),Z();if(r()<.6)for(let B=.98;B>.55+r()*.3;B-=.06)G(1.155,B,-1),Z()}Oo(N,r,.9)}}}let ga=0;for(let r=0;r<lt;r++){const d=pa[r];if(!d.leaves.length)continue;ga+=d.leaves.length;const C=un.clone();C.setAttribute("aCell",new t.InstancedBufferAttribute(new Float32Array(d.cells),2)),w.forEach(_=>la(C,Bo,d.leaves.slice(),_,yt,!1));const p=[],z=[],v=[];d.stems.forEach(_=>{const m=p.length/3;_.forEach(([S,i,R])=>{p.push(S.x-i.x*.004,S.y-i.y*.004,S.z-i.z*.004,S.x+i.x*.004,S.y+i.y*.004,S.z+i.z*.004),z.push(R.x,R.y,R.z,R.x,R.y,R.z)});for(let S=0;S<_.length-1;S++){const i=m+S*2;v.push(i,i+1,i+2,i+1,i+3,i+2)}});const M=new t.BufferGeometry;M.setAttribute("position",new t.Float32BufferAttribute(p,3)),M.setAttribute("normal",new t.Float32BufferAttribute(z,3)),M.setIndex(v),M.computeBoundingSphere(),w.forEach(_=>{const m=new t.Mesh(M,ua);m.position.z=-_*o,m.matrixAutoUpdate=!1,m.updateMatrix(),m.receiveShadow=!0,g.add(m),Pt(m,M.boundingSphere.center.clone().applyMatrix4(m.matrixWorld),f?45:70,!1)}),await b()}let wa=1;function hn(r){for(const d of Ae){const C=r.distanceTo(d.c)-d.r*.6;let p=d.lvl;p>0&&C<et[p-1]-12?p--:p<2&&C>et[p]+12&&p++,(p!==d.lvl||d.first===void 0)&&(d.first=!0,d.lvl=p,d.m.forEach((z,v)=>{z.visible=v===p,z.castShadow=v===p&&p===2}),d.proxy.visible=p!==2)}for(const d of jt){const C=r.distanceTo(d.c)-(d.mesh.geometry.boundingSphere,0),p=d.maxD*wa,z=C<p+34;d.mesh.visible=z,z&&d.thin&&(d.mesh.count=Math.max(1,Math.round(d.full*(1-.6*ut(.55,1.05,C/p)))))}}return{update:hn,terrain:Ae,setScale(r){wa=r,No.value.set(xt*.5*r,xt*r),Eo.value.set(yt*.55*r,yt*r)},showAll(){for(const r of jt)r.mesh.visible=!0,r.thin&&(r.mesh.count=r.full);for(const r of Ae)r.m.forEach(d=>d.visible=!0),r.proxy.visible=!0,r.first=void 0},stats:{wallMs:Math.round(performance.now()-A),busyMs:Math.round(k),terrainTris:Ke,grass:fa,leaves:ga,cols:[be.length,ze.length]}}}const Fn=e=>{let o=e;return()=>(o=o*16807%2147483647)/2147483647};function kn(e){const a=()=>{const A=document.createElement("canvas");return A.width=A.height=1024,A},n=a(),s=a(),c=n.getContext("2d"),u=s.getContext("2d",{willReadFrequently:!0}),x=Fn(41);c.fillStyle="#ffffff",c.fillRect(0,0,1024,1024),u.fillStyle="rgb(128,128,128)",u.fillRect(0,0,1024,1024);const l=(A,k,P,b,ae,J)=>{ae&&(c.fillStyle=ae,c.fillRect(A,k,P,b)),J!=null&&(u.fillStyle=`rgb(${J},${J},${J})`,u.fillRect(A,k,P,b))},h=(A,k,P,b,ae,J)=>{const ee=P/2,O=ne=>{ne.beginPath(),ne.moveTo(A-ee,b),ne.lineTo(A-ee,k+ee),ne.arc(A,k+ee,ee,Math.PI,0),ne.lineTo(A+ee,b),ne.closePath()};ae&&(O(c),c.fillStyle=ae,c.fill()),J!=null&&(O(u),u.fillStyle=`rgb(${J},${J},${J})`,u.fill())},f=["#2e5b45","#3b6b57","#5a7f8a","#6b4a35"],g="#efe8d8",y=512;for(let A=0;A<2;A++){const k=A*y;l(0,k+478,1024,22,g,175),l(0,k+500,1024,6,"rgba(0,0,0,0.22)",90);for(let P=0;P<2;P++){const b=256+P*512,ae=(A+P)%2===0,J=(A*2+P)%3!==1,ee=f[Math.floor(x()*f.length)],O=k+96,ne=k+372,$=128;if(J?h(b,O-30,$+60,ne+6,"rgba(0,0,0,0.14)",null):l(b-$/2-30,O-28,$+60,ne-O+34,"rgba(0,0,0,0.14)",null),J?h(b,O-24,$+48,ne+4,g,205):l(b-$/2-24,O-22,$+48,ne-O+26,g,205),J?h(b,O,$,ne,"#15171b",28):l(b-$/2,O,$,ne-O,"#15171b",28),ae){l(b-$/2+6,O+70,18,ne-O-76,"rgba(235,228,214,0.55)",60),l(b-2,O,4,ne-O,"#2a2c30",70);for(const ce of[-1,1]){const ye=ce<0?b-$/2-62:b+$/2+2;l(ye,O+(J?24:0),60,ne-O-(J?24:0),ee,150);for(let be=14;be<ne-O-16;be+=24)l(ye+4,O+(J?24:0)+be,52,9,"rgba(0,0,0,0.28)",112),l(ye+4,O+(J?24:0)+be+9,52,6,"rgba(255,255,255,0.10)",165);l(ye-3,O+(J?24:0),3,ne-O-(J?24:0),"rgba(0,0,0,0.3)",90)}}else{const ce=J?O+10:O;for(const ye of[-1,1]){const be=ye<0?b-$/2:b;l(be+2,ce,$/2-4,ne-ce,ee,150);for(let ze=8;ze<ne-ce-8;ze+=24)l(be+5,ce+ze,$/2-10,9,"rgba(0,0,0,0.3)",112),l(be+5,ce+ze+9,$/2-10,6,"rgba(255,255,255,0.10)",165)}l(b-2,ce,4,ne-ce,"rgba(0,0,0,0.35)",80)}if(l(b-$/2-36,ne+4,$+72,22,g,225),l(b-$/2-30,ne+26,$+60,16,"rgba(0,0,0,0.20)",100),A===0&&P===1){l(b-$/2-56,ne+38,$+112,14,g,230),l(b-$/2-52,ne+52,$+104,18,"rgba(0,0,0,0.25)",95);const ce=ne+38-112;l(b-$/2-52,ce,$+104,7,"#1c1c1e",245);for(let ye=-$/2-46;ye<=$/2+46;ye+=14)l(b+ye,ce,4,112,"#1c1c1e",240);l(b-$/2-52,ce+54,$+104,4,"#1c1c1e",238),l(b-$/2-52,ce+8,$+104,104,"rgba(0,0,0,0.10)",null)}}}const V=c.createLinearGradient(0,940,0,1024);V.addColorStop(0,"rgba(0,0,0,0)"),V.addColorStop(1,"rgba(60,50,40,0.20)"),c.fillStyle=V,c.fillRect(0,940,1024,84);for(let A=0;A<40;A++)c.fillStyle=`rgba(70,60,50,${.025+x()*.05})`,c.fillRect(x()*1024,x()*600,3+x()*12,120+x()*380);const F=u.getImageData(0,0,1024,1024).data,T=new Float32Array(1024*1024);for(let A=0;A<1024*1024;A++)T[A]=F[A*4]/255;const E=a(),oe=E.getContext("2d"),U=oe.createImageData(1024,1024),w=2.2;for(let A=0;A<1024;A++){const k=(A-1+1024)%1024*1024,P=(A+1)%1024*1024,b=A*1024;for(let ae=0;ae<1024;ae++){const J=(ae-1+1024)%1024,ee=(ae+1)%1024,O=T[b+ee]-T[b+J],ne=T[P+ae]-T[k+ae];let $=-O*w,ce=ne*w,ye=1;const be=Math.hypot($,ce,ye),ze=(b+ae)*4;U.data[ze]=($/be*.5+.5)*255,U.data[ze+1]=(ce/be*.5+.5)*255,U.data[ze+2]=(ye/be*.5+.5)*255,U.data[ze+3]=255}}oe.putImageData(U,0,0);const j=(A,k)=>{const P=new t.CanvasTexture(A);return P.colorSpace=k?t.SRGBColorSpace:t.NoColorSpace,P.wrapS=P.wrapT=t.RepeatWrapping,P.anisotropy=e,P};return{map:j(n,!0),normal:j(E,!1)}}function Un(){const e=[],o=[],a=[],n=[],s=(h,f,g)=>{const y=e.length/3;for(const V of h)g?(e.push(V[0]*.5,1,V[1]*.5),a.push(V[0],V[1],V[2])):(e.push(V[0],V[1],V[2]),a.push(0,0,-1)),o.push(f[0],f[1],f[2]);n.push(y,y+1,y+2,y,y+2,y+3)};[[[[-.5,0,.5],[.5,0,.5],[.5,1,.5],[-.5,1,.5]],[0,0,1]],[[[.5,0,-.5],[-.5,0,-.5],[-.5,1,-.5],[.5,1,-.5]],[0,0,-1]],[[[.5,0,.5],[.5,0,-.5],[.5,1,-.5],[.5,1,.5]],[1,0,0]],[[[-.5,0,-.5],[-.5,0,.5],[-.5,1,.5],[-.5,1,-.5]],[-1,0,0]]].forEach(([h,f])=>s(h,f,!1));const u=n.length;[[[[-1,1,0],[1,1,0],[1,1,1],[-1,1,1]],[0,0,1]],[[[1,-1,0],[-1,-1,0],[-1,-1,1],[1,-1,1]],[0,0,-1]],[[[1,1,0],[1,-1,0],[1,-1,1],[1,1,1]],[1,0,0]],[[[-1,-1,0],[-1,1,0],[-1,1,1],[-1,-1,1]],[-1,0,0]]].forEach(([h,f])=>s(h,f,!0));const l=new t.BufferGeometry;return l.setAttribute("position",new t.Float32BufferAttribute(e,3)),l.setAttribute("normal",new t.Float32BufferAttribute(o,3)),l.setAttribute("aRoof",new t.Float32BufferAttribute(a,3)),l.setIndex(n),l.addGroup(0,u,0),l.addGroup(u,n.length-u,1),l.computeBoundingSphere(),l.boundingSphere.radius+=2,l}const Dn=`
attribute vec3 aRoof;
varying float vSeed;
varying float vHy;
varying float vTop;
varying vec3 vRoofUV;
varying float vFlat;`,Tn=`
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
vRoofUV = vec3(0.0);`,Ln=`
if (isRoofV) objectNormal = normalize(vec3(normal.x * sinA, cosA, normal.z * sinA)) * isc;`,Hn=`
if (isRoofV) {
  vec2 eave = (hf + eaveOut) * aRoof.xy;
  vec2 ridge = (hf - mm) * aRoof.xy;
  vec2 xz = mix(eave, ridge, aRoof.z);
  transformed.xz = xz / isc.xz;
  transformed.y = 1.0 + (mm * tanP * aRoof.z) / isc.y;
  bool alongX = abs(normal.z) > abs(normal.x);
  vRoofUV = vec3(alongX ? xz.x : xz.y, aRoof.z * mm / max(cosA, 0.2) + (1.0 - aRoof.z) * 0.0, 1.0);
}`;function ya(e){e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
`+Dn).replace("#include <uv_vertex>",`#include <uv_vertex>
`+Tn).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
`+Ln).replace("#include <begin_vertex>",`#include <begin_vertex>
`+Hn)}const ba=`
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
}`;function Nn({aniso:e,plastN:o}){const{map:a,normal:n}=kn(e),s=new t.MeshStandardMaterial({map:a,normalMap:n,normalScale:new t.Vector2(1.5,1.5),roughness:.92,envMapIntensity:.3});s.onBeforeCompile=u=>{u.uniforms.tStucco={value:o},ya(u),u.fragmentShader=u.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D tStucco;
`+ba).replace("#include <map_fragment>",`
        vec4 sampledDiffuseColor = texture2D(map, vMapUv);
        vec2 wcell = floor(vMapUv * 2.0);
        float wh = fract(sin(dot(wcell + vSeed * 97.0, vec2(41.3, 289.1))) * 15731.7);
        // no two facades alike: about a third of the bays show blank wall
        sampledDiffuseColor.rgb = mix(sampledDiffuseColor.rgb, vec3(0.96, 0.94, 0.9), step(wh, 0.34));
        diffuseColor *= sampledDiffuseColor;
        float wd = length(vViewPosition);
        float near = 1.0 - smoothstep(25.0, 90.0, wd);
        // lime wash: slow mottling, damp creeping up from the ground, and the shade under the eaves
        float mot = vn(vMapUv * vec2(3.1, 2.7) + vSeed * 40.0) * 0.6 + vn(vMapUv * vec2(11.0, 9.0) + vSeed * 7.0) * 0.4;
        diffuseColor.rgb *= mix(1.0, 0.86 + 0.26 * mot, 0.55 + 0.35 * near);
        diffuseColor.rgb *= mix(0.58, 1.0, smoothstep(0.5, 5.0, vHy)) * (0.9 + 0.2 * vSeed);
        diffuseColor.rgb *= mix(0.4, 1.0, smoothstep(0.0, 0.9, vTop));`).replace("#include <normal_fragment_maps>",`
        vec3 mapN = texture2D(normalMap, vNormalMapUv).xyz * 2.0 - 1.0;
        // relief fades with range: fine louvres and mouldings would only shimmer once they fall below a pixel
        mapN.xy *= normalScale * mix(0.2, 1.0, 1.0 - smoothstep(14.0, 60.0, wd));
        // stucco: a fine plaster normal over the drawn relief, only worth the fetch near the camera
        if (wd < 70.0) {
          vec3 sN = texture2D(tStucco, vMapUv * vec2(2.6, 2.4)).xyz * 2.0 - 1.0;
          mapN.xy += sN.xy * 0.7 * (1.0 - smoothstep(20.0, 70.0, wd));
        }
        normal = normalize(tbn * normalize(mapN));`)},s.customProgramCacheKey=()=>"villaWall";const c=new t.MeshStandardMaterial({color:16777215,roughness:.78,envMapIntensity:.3});return c.onBeforeCompile=u=>{ya(u),u.fragmentShader=u.fragmentShader.replace("#include <common>",`#include <common>
`+ba).replace("#include <color_fragment>",`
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
        }`)},c.customProgramCacheKey=()=>"villaRoof",{geo:Un(),mat:[s,c]}}const En=new URL(["..","public",""].join("/"),import.meta.url).href,Ha=new URL([".","layout.json"].join("/"),import.meta.url).href,yo=e=>En+e;matchMedia("(prefers-reduced-motion: reduce)").matches;const ea=matchMedia("(max-width: 720px)").matches||/Mobi|Android/i.test(navigator.userAgent),Pe=360,He=Math.PI*2/Pe,Xe=3.6,ho=1.75,De=-46,Ma=12,Bn=e=>20*Math.sin(He*e)+6*Math.sin(2*He*e+.8),bo=e=>20*He*Math.cos(He*e)+12*He*Math.cos(2*He*e+.8),In=e=>2.2*Math.sin(He*e+1.2),On=e=>2.2*He*Math.cos(He*e+1.2),Na=new t.Vector3,Jt=new t.Vector3;function ta(e,o,a,n){o.set(Bn(e),In(e),-e),a.set(bo(e),On(e),-1).normalize(),n.set(1,0,bo(e)).normalize()}const Ko=new t.Vector3;function Je(e,o,a,n){ta(e,Ko,Na,Jt);const s=t.MathUtils.clamp(o,-Ma,Ma);return n.copy(Ko).addScaledVector(Jt,s),n.x+=o-s,n.y+=a,n}function to(e,o=6,a=3){let n=e*9973+1;const s=()=>(n=n*16807%2147483647)/2147483647,c=[];let u=a,x=1,l=0;for(let h=0;h<o;h++){const f=Math.max(1,Math.round(u));c.push([f*He,f*He*(.5+s())*(s()<.5?-1:1),s()*6.283,x]),l+=x,u*=1.93,x*=.56}return(h,f)=>{let g=0;for(const[y,V,F,T]of c)g+=T*Math.sin(y*h+V*f+F);return g/l}}const Wn=to(1,5,2),Ea=to(2,6,5),oo=to(3,6,9),Ba=to(4,5,4),oa=to(5,4,3);function Mo(e,o){if(o<=0)return 0;if(o<=.05)return .14;if(o<=.9)return .14+(o-.05)*.25;const a=o-.9,n=1+.28*Wn(e,0);let s=a<7?a*2.1:a<40?14.7+(a-7)*1.15:52.65+(a-40)*.75;s=.35+s*n;const c=Math.min(1,a/2.5);return s+=c*(Ea(e,o*.6)*5.5+oo(e,o*1.3)*2.2+oa(e*1,o*2.1)*.8)*Math.min(1,.35+a/8),s}function Gn(e,o){if(o<.92)return 0;const a=(Mo(e,o+.8)-Mo(e,o-.8))/1.6,n=Ba(e,o*.5);return t.MathUtils.clamp((2.6-a)*.45+n*.85+(o>20?.3:0)+.3,0,1)*t.MathUtils.smoothstep(o,.92,1.7)}const jn=e=>15+5*Math.sin(3*He*e+.3)+3*Math.sin(7*He*e+2);function ao(e,o){if(o<=1.9)return .1;const a=jn(e),n=(o-1.9)/(a-1.9);let s=n<=1?De*Math.pow(n,1.45):De-(o-a)*1.4;return s+=Math.min(1,(o-1.9)/3)*(Ea(e+77,o*.5)*2.4+oo(e+31,o)*.9),s}function qn(e,o){const a=ao(e,o);return t.MathUtils.clamp((a+26)/18+Ba(e+50,o*.4)*.7-.05,0,1)}const aa=document.createElement("canvas");aa.className="coast-gl";aa.setAttribute("aria-hidden","true");const ue=new t.WebGLRenderer({canvas:aa,antialias:!0,powerPreference:"high-performance"});ue.outputColorSpace=t.SRGBColorSpace;ue.toneMapping=t.ACESFilmicToneMapping;ue.toneMappingExposure=.95;ue.shadowMap.enabled=!0;ue.shadowMap.type=t.PCFSoftShadowMap;const Ro=[{res:1,grass:1,pom:1,steps:14,msaa:4,shadow:2048,far:360},{res:.88,grass:.8,pom:1,steps:8,msaa:2,shadow:1536,far:280},{res:.75,grass:.55,pom:.7,steps:5,msaa:0,shadow:1024,far:210},{res:.62,grass:.35,pom:0,steps:0,msaa:0,shadow:1024,far:160}];let zt=Vn.indexOf(_n(ea));const Rt=Ro[zt],Ia=Math.min(devicePixelRatio,ea?1.3:1.6);ue.setPixelRatio(Ia*Rt.res);const xe=new t.Scene,$n=new t.Color(12899296);xe.fog=new t.FogExp2($n,35e-5);const Y=new t.PerspectiveCamera(45,1,.05,3e4),st=new t.Vector3(.62,.6,-.5).normalize();{const e=`vec3(${st.x.toFixed(4)}, ${st.y.toFixed(4)}, ${st.z.toFixed(4)})`;t.ShaderChunk.fog_pars_vertex=`#ifdef USE_FOG
 varying float vFogDepth;
 varying vec3 vFogPos;
#endif`,t.ShaderChunk.fog_vertex=`#ifdef USE_FOG
 vFogDepth = - mvPosition.z;
 vFogPos = mvPosition.xyz;
#endif`,t.ShaderChunk.fog_pars_fragment=`#ifdef USE_FOG
    uniform vec3 fogColor;
    varying float vFogDepth;
    varying vec3 vFogPos;
    #ifdef FOG_EXP2
      uniform float fogDensity;
    #else
      uniform float fogNear;
      uniform float fogFar;
    #endif
  #endif`,t.ShaderChunk.fog_fragment=`#ifdef USE_FOG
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
  #endif`}const dt={zenith:new t.Color(.035,.15,.48),horizon:new t.Color(.46,.62,.8),haze:new t.Color(.78,.8,.82),sun:new t.Color(1,.93,.8)},Oa=new t.ShaderMaterial({side:t.BackSide,depthWrite:!1,fog:!1,uniforms:{uZ:{value:dt.zenith},uH:{value:dt.horizon},uHaze:{value:dt.haze},uSunC:{value:dt.sun},uSun:{value:st}},vertexShader:"varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
    }`}),Vo=new t.Mesh(new t.SphereGeometry(2e4,32,16),Oa);Vo.frustumCulled=!1;Vo.layers.set(1);xe.add(Vo);const Ye=new yn({maxFar:Rt.far,cascades:zt>=2?2:3,mode:"practical",parent:xe,shadowMapSize:Rt.shadow,lightDirection:st.clone().negate(),lightIntensity:3.4,lightColor:new t.Color(16773596),lightMargin:60,camera:Y});Ye.fade=!0;Ye.lights.forEach(e=>{e.shadow.bias=-25e-5,e.shadow.normalBias=.035});function _o(e){if(!e||e.userData.csm||!e.isMeshStandardMaterial)return;e.userData.csm=!0;const o=e.onBeforeCompile;Ye.setupMaterial(e);const a=e.onBeforeCompile;if(e.onBeforeCompile=(n,s)=>{a(n,s),o&&o(n,s)},o){const n=e.customProgramCacheKey;e.customProgramCacheKey=()=>o.toString()+(n?n.call(e):"")}}const Wa=new t.HemisphereLight(12375794,9076072,1.25);xe.add(Wa);[Wa,...Ye.lights].forEach(e=>{e.layers.enable(1),e.target&&e.target.layers.enable(1)});function Xn(e,o){rn=e,sn=o,ue.setSize(e,o,!1),vt.setPixelRatio(ue.getPixelRatio()),vt.setSize(e,o);const a=ue.getPixelRatio();no.uniforms.uRes.value.set(e*a,o*a),Y.aspect=e/o,Y.updateProjectionMatrix(),Ye.updateFrustums()}const Ie=new t.WebGLRenderTarget(1,1,{type:t.HalfFloatType,samples:Rt.msaa});Ie.depthTexture=new t.DepthTexture(1,1);Ie.depthTexture.type=t.FloatType;const na=1,vt=new bn(ue,new t.WebGLRenderTarget(1,1,{type:t.HalfFloatType,depthBuffer:!1})),Sa=new t.ShaderMaterial({uniforms:{tDiffuse:{value:null},tDepth:{value:null},uInvVP:{value:new t.Matrix4},uPrevVP:{value:new t.Matrix4},uCar:{value:new t.Vector3},uAmt:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
    }`});class Yn extends Mn{constructor(){super(),this.quad=new Sn(Sa),this.uniforms=Sa.uniforms}setSize(o,a){Ie.setSize(o,a)}render(o,a){o.setRenderTarget(Ie);const n=o.getClearAlpha();o.setClearAlpha(0),o.clear(),o.setClearAlpha(n);const s=o.autoClear;o.autoClear=!1;const c=Y.near;Y.near=10,Y.layers.set(na),Y.updateProjectionMatrix();const u=o.shadowMap.autoUpdate;o.shadowMap.autoUpdate=!1,gt.colorWrite=!1,o.render(xe,Y),gt.colorWrite=!0,o.shadowMap.autoUpdate=u,o.clearDepth(),Y.near=c,Y.layers.set(0),Y.updateProjectionMatrix(),o.render(xe,Y),o.autoClear=s,this.uniforms.tDiffuse.value=Ie.texture,this.uniforms.tDepth.value=Ie.depthTexture,o.setRenderTarget(this.renderToScreen?null:a),this.quad.render(o)}}const Nt=new Yn;vt.addPass(Nt);const Ga=new Cn(new t.Vector2(256,256),.22,.45,.92);vt.addPass(Ga);vt.addPass(new zn);const no=new An({uniforms:{tDiffuse:{value:null},uTime:{value:0},uRes:{value:new t.Vector2(1,1)},uFxaa:{value:Rt.msaa===0?1:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
    uniform sampler2D tDiffuse; uniform float uTime; varying vec2 vUv;
    ${Rn}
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
    }`});vt.addPass(no);const mo=new t.Matrix4,Aa=new t.Matrix4;location.search.includes("debug")&&(window.__coast={THREE:t,renderer:ue,scene:xe,camera:Y,composer:vt,csm:Ye,blurPass:Nt,bloom:Ga,grade:no,sceneRT:Ie,get detail(){return Qe},get TERRAIN_U(){return So},get tick(){return cn}});let ht=!1;const Po=new t.LoadingManager,Ca={progress:null};Po.onProgress=(e,o,a)=>Ca.progress&&Ca.progress(o/a);const Kn=new xn(Po).setDecoderPath(yo("draco/")),za=new wn(Po).setDRACOLoader(Kn),Zn=new t.TextureLoader(Po),Fo=ue.capabilities.getMaxAnisotropy();function Me(e,o=!0,a=1){const n=Zn.load(yo(`tex/amalfi/${e}.webp`));return n.wrapS=n.wrapT=t.RepeatWrapping,n.colorSpace=o?t.SRGBColorSpace:t.NoColorSpace,n.anisotropy=Fo,n.repeat.set(a,a),n}const de={rockA:Me("rock_a"),rockN:Me("rock_n",!1),rockHR:Me("rock_hr",!1),grassA:Me("grass_a"),grassN:Me("grass_n",!1),grassHR:Me("grass_hr",!1),asphA:Me("asph_a",!0,.25),asphN:Me("asph_n",!1,.25),asphHR:Me("asph_hr",!1,.25),plastA:Me("plast_a"),plastN:Me("plast_n",!1),plastHR:Me("plast_hr",!1),wallA:Me("wall_a"),wallN:Me("wall_n",!1),wallHR:Me("wall_hr",!1),capA:Me("cap_a"),capN:Me("cap_n",!1),capHR:Me("cap_hr",!1),water:Me("water_normal",!1)};function ja(e,o,a,n,s){const c=Math.round(Pe/a)+1,u=e.length,x=new Float32Array(c*u*3),l=new Float32Array(c*u*3),h=new Float32Array(c*u*2),f=new Float32Array(c*u),g=new Float32Array(c*u*3),y={p:new t.Vector3,veg:0,tint:[1,1,1]},V=new t.Vector3,F=new t.Vector3,T=new t.Vector3,E=new t.Vector3,oe=new t.Vector3,U=new t.Vector3,w=new t.Vector3,j=(P,b,ae)=>(o(P,e[b],y),ae.copy(y.p),ae);for(let P=0;P<c;P++){const b=P*a;let ae=0;const J=new t.Vector3;for(let ee=0;ee<u;ee++){const O=P*u+ee;o(b,e[ee],y),x.set([y.p.x,y.p.y,y.p.z],O*3),ee>0&&(ae+=y.p.distanceTo(J)),J.copy(y.p),h[O*2]=b/s,h[O*2+1]=ae/s,f[O]=y.veg,g.set(y.tint,O*3),j(b+.5,ee,V),j(b-.5,ee,F),oe.subVectors(V,F),j(b,Math.min(u-1,ee+1),T),j(b,Math.max(0,ee-1),E),U.subVectors(T,E),U.lengthSq()<1e-8&&U.set(0,1,0),w.crossVectors(U,oe),w.normalize(),l.set([w.x,w.y,w.z],O*3)}}const A=[];for(let P=0;P<c-1;P++)for(let b=0;b<u-1;b++){const ae=P*u+b,J=P*u+b+1,ee=(P+1)*u+b,O=(P+1)*u+b+1;A.push(ae,J,ee,J,O,ee)}const k=new t.BufferGeometry;return k.setAttribute("position",new t.BufferAttribute(x,3)),k.setAttribute("normal",new t.BufferAttribute(l,3)),k.setAttribute("uv",new t.BufferAttribute(h,2)),k.setAttribute("aVeg",new t.BufferAttribute(f,1)),k.setAttribute("color",new t.BufferAttribute(g,3)),k.setIndex(A),k.computeBoundingSphere(),k}function qa(e,o,a){const n=oa(e,o*.3),s=t.MathUtils.clamp(n*1.4+.2,0,1);return a[0]=1+s*.04,a[1]=.97-s*.06,a[2]=.93-s*.14,a}function Qn(e,o,a){const n=Math.max(0,o-.9),s=n>0?oo(e+11,o*.7)*Math.min(2.4,n*.35):0;Je(e,-(Xe+o)-s,Mo(e,o),a.p),a.veg=Gn(e,o),qa(e,o,a.tint),o<=.9&&(a.tint[0]=a.tint[1]=a.tint[2]=.72)}function Jn(e,o,a){const n=oo(e+5,o*.7)*Math.min(1.4,Math.max(0,o-2)*.25);if(Je(e,Xe+o+n,ao(e,o),a.p),a.veg=qn(e,o),qa(e+40,o,a.tint),o>=1.5){const s=1-.6*Math.exp(-(o-1.55)/.3);a.tint[0]*=s,a.tint[1]*=s,a.tint[2]*=s}}const Ra=[[0,0],[0,.15],[1.2,.15],[1.2,.9],[1.165,.9],[1.165,1],[1.595,1],[1.595,.9],[1.56,.9],[1.56,-2.5]],er={kerb:[0,1],wall:[2,8],cap:[3,4,5,6,7]};function ra(e,o){const a=er[e].map(n=>{const s=Ra[n],c=Ra[n+1];return ja(n===1?[0,.012,.025,.04,.055,.075,.12,.2,.3,.42,.62,.8,.9,.96,1]:n===5?[0,.012,.024,.036,.0465,.2,.4,.6,.8,.9535,.964,.976,.988,1]:[0,.06,.14,.26,.42,.62,.8,.9,.96,1],(x,l,h)=>{const f=s[0]+(c[0]-s[0])*l;let g=s[1]+(c[1]-s[1])*l;const y=.06,V=.02;if(n===0)g=(.15-y)*l;else if(n===1&&f<y)g=.15-y+Math.sqrt(Math.max(0,y*y-(y-f)*(y-f)));else if(n===4)g=.9+(1-V-.9)*l;else if(n===6)g=1-V+(.9-(1-V))*l;else if(n===5){const E=Math.min(f-1.165,1.595-f);E<V&&(g=1-V+Math.sqrt(Math.max(0,V*V-(V-E)*(V-E))))}Je(x,Xe+f,g,h.p),h.veg=0;const F=E=>Math.exp(-E);let T=1;if(n===0?T=.5+.5*l:n===1?T=(1-.62*F((1.2-f)/.2))*(1-.3*F(f/.07)):n===2?T=(1-.6*F((g-.15)/.13))*(1-.45*F((.9-g)/.05)):n===3?T=.42:n===4?T=.7+.3*l:n===6?T=1-.25*F((1-l)/.2):n===7?T=.55+.45*l:n===8&&(T=(1-.55*F((.9-g)/.1))*(1-.6*F(Math.max(0,g-.1)/.22))),e==="kerb")h.tint=[.8*T,.79*T,.76*T];else if(e==="cap")h.tint=[T,T,T];else{const E=.92+.1*oo(x*3,1)+.06*oa(x*7,2),oe=n===2?t.MathUtils.smoothstep(g,.15,.45):t.MathUtils.smoothstep(g,-2.5,-.5),U=.8+.2*oe;h.tint=[E*U*T,E*U*T*(n===8?1:.99),E*U*T*(n===8?.94+.06*oe:.97)]}},1.5,!1,o)});return tr(a)}function tr(e){const o=new t.BufferGeometry;Object.keys(e[0].attributes).forEach(c=>{const u=e[0].attributes[c].itemSize,x=e.reduce((f,g)=>f+g.attributes[c].count,0),l=new Float32Array(x*u);let h=0;e.forEach(f=>{l.set(f.attributes[c].array,h),h+=f.attributes[c].array.length}),o.setAttribute(c,new t.BufferAttribute(l,u))});const n=[];let s=0;return e.forEach(c=>{c.index.array.forEach(u=>n.push(u+s)),s+=c.attributes.position.count}),o.setIndex(n),o.computeBoundingSphere(),o}function or(){const e=[-Xe,-3,-1.75,-.5,0,.5,1.75,3,Xe];return ja(e,(o,a,n)=>{Je(o,a,.035*(1-(a/Xe)**2),n.p),n.veg=0,n.tint=[1,1,1]},1.5,!1,1)}const eo={value:0},ar=`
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
    return smoothstep(0.42, 0.62, veg * 1.2 + (hg - hr) * 0.5 - 0.3);
  }
`,So={tRockA:{value:de.rockA},tRockN:{value:de.rockN},tRockHR:{value:de.rockHR},tGrassA:{value:de.grassA},tGrassN:{value:de.grassN},tGrassHR:{value:de.grassHR},uRockRep:{value:2},uGrassRep:{value:4},uPerU:{value:Pe/6},uPom:{value:Rt.pom},uPomSteps:{value:Rt.steps},uSunW:{value:st}};function nr(){const e=new t.MeshStandardMaterial({map:de.rockA,normalMap:de.rockN,normalScale:new t.Vector2(1.25,1.25),roughness:1,metalness:0,vertexColors:!0,envMapIntensity:.3});return e.onBeforeCompile=o=>{Object.assign(o.uniforms,So),o.uniforms.uTime=eo,o.uniforms.uSea={value:De},o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
attribute float aVeg;
attribute float aSun;
varying float vVeg;
varying float vSun;
varying vec3 vWp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vVeg = aVeg;
vSun = aSun;
vWp = (modelMatrix * vec4(transformed, 1.0)).xyz;`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
uniform float uTime, uSea;
varying float vVeg;
varying float vSun;
varying vec3 vWp;`).replace("#include <clipping_planes_pars_fragment>",`#include <clipping_planes_pars_fragment>
        ${ar}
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
        normal = normalize(tbn * mapN);`)},e}function rr(){const e=new t.MeshStandardMaterial({map:de.asphA,normalMap:de.asphN,normalScale:new t.Vector2(.9,.9),roughnessMap:de.asphHR,roughness:1,metalness:0,envMapIntensity:.45});return e.onBeforeCompile=o=>{o.fragmentShader=o.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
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
       diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.80, 0.79, 0.74), lines * 0.92);`)},e}function $a(e,o,a,n,s=""){return e.onBeforeCompile=c=>{c.uniforms.tHR={value:o},c.uniforms.uPomDepth={value:a},c.uniforms.uPomDark={value:n},c.uniforms.uSunW={value:st},c.fragmentShader=c.fragmentShader.replace("#include <clipping_planes_pars_fragment>",`#include <clipping_planes_pars_fragment>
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
        ${s}`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
        reflectedLight.directDiffuse *= pSh;
        reflectedLight.directSpecular *= pSh;
        reflectedLight.indirectDiffuse *= mix(1.0, pAO, 0.8);
        reflectedLight.indirectSpecular *= pAO;`).replace("#include <roughnessmap_fragment>","float roughnessFactor = roughness * texture2D(roughnessMap, pUv).g;").replace("#include <normal_fragment_maps>",`
        vec3 mapN = texture2D(normalMap, pUv).xyz * 2.0 - 1.0;
        mapN.xy *= normalScale;
        normal = normalize(tbn * mapN);`)},e}const sr=$a(new t.MeshStandardMaterial({map:de.wallA,normalMap:de.wallN,normalScale:new t.Vector2(1.3,1.3),roughnessMap:de.wallHR,roughness:1,vertexColors:!0,envMapIntensity:.35}),de.wallHR,.018,.55),cr=$a(new t.MeshStandardMaterial({map:de.capA,normalMap:de.capN,roughnessMap:de.capHR,roughness:1,vertexColors:!0,envMapIntensity:.4}),de.capHR,.006,.3,`
        // cut-stone slabs 80 cm long: a joint between each, every slab its own shade
        {
          float sl = vMapUv.x * 2.0, sid = floor(sl), sf = fract(sl);
          float jw = fwidth(sl);
          float joint = 1.0 - smoothstep(0.007, 0.011 + jw, min(sf, 1.0 - sf));
          float shade = 0.9 + 0.2 * fract(sin(sid * 91.7) * 4375.5);
          diffuseColor.rgb *= mix(1.0, 0.28, joint) * shade;
          pAO = min(pAO, 1.0 - 0.6 * joint);
        }`),ir=new t.MeshStandardMaterial({map:de.plastA,normalMap:de.plastN,roughnessMap:de.plastHR,roughness:1,vertexColors:!0,envMapIntensity:.35}),wo={...t.UniformsLib.fog,tN:{value:de.water},tShore:{value:null},uTime:eo,uL:{value:Pe},uShoreX0:{value:0},uShoreW:{value:1},uSun:{value:st},uSunCol:{value:dt.sun},uDeep:{value:new t.Color(207428)},uShallow:{value:new t.Color(1940120)},uZ:{value:dt.zenith},uH:{value:dt.horizon},uHaze:{value:dt.haze}},gt=new t.ShaderMaterial({uniforms:wo,fog:!0,vertexShader:`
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
    uniform vec3 uSun, uSunCol, uDeep, uShallow, uZ, uH, uHaze;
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
      float calm = mix(1.0, 0.12, smoothstep(40.0, 1600.0, dist));
      vec3 n = normalize(vec3(d.x * calm * 0.5, 1.0, d.z * calm * 0.5));
      vec3 V = normalize(cameraPosition - vW);
      vec3 R = reflect(-V, n);
      R.y = max(R.y, 0.0005);
      float fres = 0.02 + 0.98 * pow(1.0 - max(dot(n, V), 0.0), 5.0);
      vec3 skyc = skyCol(R);
      float g = mix(1.0, 0.22, smoothstep(25.0, 900.0, dist));
      float sd = max(dot(R, uSun), 0.0);
      vec3 spec = uSunCol * (pow(sd, 1800.0 * g) * 80.0 + pow(sd, 180.0 * g) * 1.3 + pow(sd, 14.0) * 0.1);
      float shore = texture2D(tShore, vec2((vW.x - uShoreX0) / uShoreW, fract(-vW.z / uL))).r * 80.0;
      float deep = smoothstep(1.0, 40.0, shore);
      vec3 body = mix(uShallow, uDeep, deep);
      body *= 0.7 + 0.5 * max(dot(n, uSun), 0.0);
      // light through the wave faces turned towards the viewer
      float face = clamp(dot(normalize(vec3(-n.x, 0.25, -n.z)), V), 0.0, 1.0);
      body += uShallow * 0.35 * pow(face, 3.0) * clamp(length(d.xz) * 0.7, 0.0, 1.0) * (1.0 - smoothstep(60.0, 600.0, dist));
      vec3 col = mix(body, skyc, fres) + spec;
      float f = texture2D(tN, q / 9.0 + t * 0.02).z;
      float foam = smoothstep(5.0, 0.4, shore + (f - 0.5) * 4.0);
      foam *= 0.55 + 0.45 * sin(shore * 1.3 - t * 1.6);
      float lace = smoothstep(0.55, 0.8, texture2D(tN, q / 3.1 - t * 0.03).x) * smoothstep(9.0, 2.0, shore);
      col = mix(col, vec3(0.9, 0.93, 0.95), clamp(foam + lace * 0.35, 0.0, 1.0) * 0.8);
      gl_FragColor = vec4(col, 1.0);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      #include <fog_fragment>
    }`}),ko=new t.Group;xe.add(ko);const Xa=[-2,-1,0,1,2];function Uo(e,o,{cast:a=!0,receive:n=!0}={}){Xa.forEach(s=>{const c=new t.Mesh(e,o);c.position.z=-s*Pe,c.castShadow=a,c.receiveShadow=n,c.matrixAutoUpdate=!1,c.updateMatrix(),ko.add(c)})}const Ya=nr();_o(Ya);Uo(or(),rr(),{cast:!1});Uo(ra("kerb",2.5),ir);Uo(ra("wall",3),sr);Uo(ra("cap",1.6),cr);(function(){const o=[],a=new t.Vector3;for(let f=0;f<Pe;f+=1.5){let g=1.9,y=70;for(let V=0;V<22;V++){const F=(g+y)/2;ao(f,F)>De?g=F:y=F}Je(f,Xe+g,De,a),o.push([a.x,a.z])}let n=1/0;o.forEach(([f])=>n=Math.min(n,f));const s=n-10,c=260,u=160,x=240,l=new Uint8Array(u*x*4);for(let f=0;f<x;f++){const g=-((f+.5)/x)*Pe;for(let y=0;y<u;y++){const V=s+(y+.5)/u*c;let F=1e9;for(const[E,oe]of o){let U=g-oe;U-=Math.round(U/Pe)*Pe;const w=(V-E)*(V-E)+U*U;w<F&&(F=w)}const T=Math.min(255,Math.round(Math.sqrt(F)/80*255));l.set([T,T,T,255],(f*u+y)*4)}}const h=new t.DataTexture(l,u,x,t.RGBAFormat);h.wrapS=t.ClampToEdgeWrapping,h.wrapT=t.RepeatWrapping,h.magFilter=h.minFilter=t.LinearFilter,h.needsUpdate=!0,wo.tShore.value=h,wo.uShoreX0.value=s,wo.uShoreW.value=c})();const It=new t.Mesh(new t.PlaneGeometry(16e3,16e3,1,1).rotateX(-Math.PI/2),gt);It.position.y=De;It.layers.enable(na);It.renderOrder=-1;gt.blending=t.CustomBlending;gt.blendSrc=t.OneMinusDstAlphaFactor;gt.blendDst=t.DstAlphaFactor;gt.blendSrcAlpha=t.OneFactor;gt.blendDstAlpha=t.OneFactor;xe.add(It);function sa(e){let o=e;return()=>(o=o*16807%2147483647)/2147483647}const Ao={house:[]};(function(){const o=sa(1234),a=new t.Vector3;new t.Matrix4;const n=new t.Quaternion,s=new t.Vector3,c=Ja(1.4);for(let u=0;u<160&&Ao.house.length<40;u++){const x=205+o()*70,l=3.5+o()*15,h=ao(x,l);if(h<De+6)continue;const f=5+o()*5,g=Math.min(-1.2,h+9),y=Math.min(5+o()*6,g-(h-1.5));if(y<3)continue;Je(x,Xe+l,h-1.5,a),ta(x,Ko,Na,Jt);const V=Math.atan2(Jt.x,Jt.z)+(o()-.5)*.2;n.setFromAxisAngle(new t.Vector3(0,1,0),V);const F=4+o()*4;c(a.x,a.z,f,F,V)&&(s.set(f,y,F),Ao.house.push(new t.Matrix4().compose(a.clone(),n.clone(),s.clone())))}})();function lr(e,o,a,{cast:n=!0,colors:s=null}={}){a.length&&Xa.forEach(c=>{const u=new t.InstancedMesh(e,o,a.length);a.forEach((x,l)=>u.setMatrixAt(l,x)),s&&s.forEach((x,l)=>u.setColorAt(l,x)),u.position.z=-c*Pe,u.castShadow=n,u.receiveShadow=!0,u.matrixAutoUpdate=!1,u.updateMatrix(),u.computeBoundingSphere(),ko.add(u)})}const{geo:Ka,mat:Za}=Nn({aniso:Fo,plastN:de.plastN}),Va=[15849896,15645068,15048586,16051420,15910758,15250338,14257250,15782580,13227714,15983288],fr=sa(99);lr(Ka,Za,Ao.house,{colors:Ao.house.map(()=>new t.Color(Va[Math.floor(fr()*Va.length)]))});const ro=new t.Group;xe.add(ro);const mt=(e,o,a)=>{let n=Math.imul(e|0,374761393)+Math.imul(o|0,668265263)+Math.imul(a|0,144665)|0;return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296};function pt(e,o,a,n=0){const s=Math.floor(e),c=Math.floor(o),u=e-s,x=o-c,l=u*u*(3-2*u),h=x*x*(3-2*x),f=T=>n?(T%n+n)%n:T,g=mt(f(s),f(c),a),y=mt(f(s+1),f(c),a),V=mt(f(s),f(c+1),a),F=mt(f(s+1),f(c+1),a);return g+(y-g)*l+(V-g)*h+(g-y-V+F)*l*h}function ur(e,o,a){let n=0,s=.55,c=1;for(let u=0;u<5;u++){let x=1-Math.abs(2*pt(e*c,o*c,a+u*17)-1);x*=x,n+=x*s,s*=.5,c*=2.03}return n}const _a=(()=>{const o=x=>{const l=new Uint8Array(262144);for(let f=0;f<256;f++)for(let g=0;g<256;g++){const y=(f*256+g)*4,[V,F,T,E]=x(g,f);l[y]=V*255,l[y+1]=F*255,l[y+2]=T*255,l[y+3]=E*255}const h=new t.DataTexture(l,256,256,t.RGBAFormat);return h.wrapS=h.wrapT=t.RepeatWrapping,h.magFilter=t.LinearFilter,h.minFilter=t.LinearMipmapLinearFilter,h.generateMipmaps=!0,h.anisotropy=Fo,h.needsUpdate=!0,h},s=[];for(let x=0;x<16;x++)for(let l=0;l<16;l++)s.push([(l+.15+mt(l,x,3)*.7)*16,(x+.15+mt(l,x,4)*.7)*16,4.5+mt(l,x,5)*5.5,mt(l,x,6)]);const c=o((x,l)=>{const h=.8+.2*(pt(x/24,l/24,9,10.666666666666666)-.5);let f=null,g=9;const y=Math.floor(x/16),V=Math.floor(l/16);for(let oe=-1;oe<=1;oe++)for(let U=-1;U<=1;U++){const w=(y+U+16)%16,j=(V+oe+16)%16,A=s[j*16+w];let k=x-(A[0]+U*0+(y+U<0?-256:y+U>=16?256:0)),P=l-(A[1]+(V+oe<0?-256:V+oe>=16?256:0));const b=Math.hypot(k,P)/A[2];b<g&&(g=b,f=[A,k,P])}let F=h,T=.35,E=[1,.97,.88];if(f&&g<1){const[oe,U,w]=f,j=oe[2],A=.72+.4*(-(U+w)/(j*2.6));F=(.5+.2*oe[3])*A*(1-.35*g*g),T=.5+.5*Math.sqrt(1-g*g),E=oe[3]<.35?[.82,1,.78]:[.92,1,.8]}return[Math.min(1,F*E[0]),Math.min(1,F*E[1]),Math.min(1,F*E[2]),T]}),u=o((x,l)=>{const h=x/256,f=l/256,g=pt(h*5,f*5,21,5)*1.4,y=.5+.5*Math.sin((f*5+g)*Math.PI*2),V=pt(h*18,f*2.5,23,18),F=Math.abs(pt(h*10+g,f*4,25,10)-.5)<.02?.82:1,T=.56+.1*y+.3*(V-.5)+.18*(pt(h*40,f*14,27,40)-.5),E=Math.min(1,T*F);return[Math.min(1,E*1),Math.min(1,E*.96),Math.min(1,E*.88),.35+.45*y*F+.2*V]});return{forest:c,rock:u}})();function pr(){const e=new t.MeshStandardMaterial({vertexColors:!0,roughness:1,envMapIntensity:.2});return e.onBeforeCompile=o=>{o.uniforms.tFor={value:_a.forest},o.uniforms.tRock={value:_a.rock},o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vLp;
varying float vUp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vLp = position;
vUp = normal.y;`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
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
        }`)},e.customProgramCacheKey=()=>"farRidge",e}function Wt({w:e,d:o,h:a,seg:n=110,seed:s=1,tint:c=9409656,sink:u=!0}){const x=new t.PlaneGeometry(e,o,n,n).rotateX(-Math.PI/2),l=x.attributes.position,h=Math.max(120,Math.min(e,o)/5),f=(U,w)=>{const j=U/(e/2),A=w/(o/2),k=Math.max(0,1-Math.pow(Math.abs(j),2.2))*Math.max(0,1-Math.pow(Math.abs(A),1.6)),P=.3+.95*ur(U/h+s*3.1,w/h+s*1.7,s)+.14*pt(U/(h*.12),w/(h*.12),s+9);return a*Math.pow(k,.85)*P-(u?25:0)},g=new Float32Array(l.count*3);for(let U=0;U<l.count;U++)l.setY(U,f(l.getX(U),l.getZ(U)));x.computeVertexNormals();const y=x.attributes.normal,V=new t.Color(c),F=new t.Color(7309893),T=new t.Color(10130536),E=new t.Color;for(let U=0;U<l.count;U++){const w=l.getY(U)+(u?25:0),j=t.MathUtils.clamp(w/a,0,1),A=pt(l.getX(U)/(h*.5),l.getZ(U)/(h*.5),s+31);E.copy(F).lerp(T,A*.55).lerp(V,j*.7),E.multiplyScalar(.82+.3*y.getY(U)),g.set([E.r,E.g,E.b],U*3)}x.setAttribute("color",new t.BufferAttribute(g,3));const oe=new t.Mesh(x,pr());return oe.userData.hAt=f,oe}const so=Wt({w:1500,d:900,h:330,seed:3});so.position.set(520,De,-1700);so.rotation.y=.5;const co=Wt({w:1800,d:1100,h:420,seed:7});co.position.set(1250,De,-3600);co.rotation.y=.3;const Do=Wt({w:1400,d:900,h:300,seed:13});Do.position.set(520,De,1900);Do.rotation.y=-.4;const Qa=Wt({w:1600,d:9e3,h:900,seg:170,seed:21,tint:9080184});Qa.position.set(-1100,De,-1e3);const To=Wt({w:1800,d:700,h:380,seed:33,tint:10133664});To.position.set(5200,De,-5200);To.rotation.y=.9;ro.add(so,co,Do,Qa,To);[[1700,-2e3,70],[1830,-2080,45],[1600,-2140,30]].forEach(([e,o,a],n)=>{const s=Wt({w:a*4,d:a*3,h:a,seg:28,seed:50+n,tint:10262146});s.position.set(e,De,o),ro.add(s)});const dr=new t.SphereGeometry(1,20,10,0,Math.PI*2,0,Math.PI/2),hr=new t.MeshStandardMaterial({roughness:.28,metalness:0,envMapIntensity:.9}),Pa=[14857778,4165482,3104670,14263863,5937786],Fa=[16051420,16183266,15849896,15645068,15048586,15910758,15250338,14257250,15782580,15983288,15722194,15181692];function Ja(e){const o=[];return(a,n,s,c,u)=>{const x=Math.cos(u),l=Math.sin(u),h={x:a,z:n,ux:[x,-l],uz:[l,x],hw:s/2+.42+e/2,hd:c/2+.42+e/2};for(const f of o){const g=f.x-h.x,y=f.z-h.z;if(g*g+y*y>(h.hw+h.hd+f.hw+f.hd)**2)continue;let V=!1;for(const F of[h.ux,h.uz,f.ux,f.uz]){const T=h.hw*Math.abs(h.ux[0]*F[0]+h.ux[1]*F[1])+h.hd*Math.abs(h.uz[0]*F[0]+h.uz[1]*F[1]),E=f.hw*Math.abs(f.ux[0]*F[0]+f.ux[1]*F[1])+f.hd*Math.abs(f.uz[0]*F[0]+f.uz[1]*F[1]);if(Math.abs(g*F[0]+y*F[1])>T+E){V=!0;break}}if(!V)return!1}return o.push(h),!0}}function Gt(e,{n:o,cx:a,cz:n,rx:s,rz:c,maxH:u=175,seed:x,size:l=1}){const h=Ja(.3),f=sa(x),g=e.userData.hAt,y=[],V=[],F=[],T=[],E=new t.Quaternion,oe=new t.Vector3(0,1,0),U=(te,re)=>[(g(te+4,re)-g(te-4,re))/8,(g(te,re+4)-g(te,re-4))/8],[w,j]=U(a,n),A=Math.hypot(w,j)||1,k=-w/A,P=-j/A,b=-P,ae=k,J=Math.atan2(k,P),ee=13*l,O=11.5*l,ne=Math.ceil(s*1.6/ee),$=Math.ceil(c*1.6/O),ce=new Set,ye=[];for(let te=-ne;te<=ne;te++)for(let re=-$;re<=$;re++)ye.push([te,re,f()]);ye.sort((te,re)=>Math.hypot(te[0]*ee/s,te[1]*O/c)+te[2]*.55-(Math.hypot(re[0]*ee/s,re[1]*O/c)+re[2]*.55));const be=(te,re,Fe,Ke)=>{let ct=1/0,Re=-1/0;for(const[Ae,et]of[[-Fe,-Ke],[Fe,-Ke],[-Fe,Ke],[Fe,Ke],[0,0]]){const it=g(te+b*Ae+k*et,re+ae*Ae+P*et);ct=Math.min(ct,it),Re=Math.max(Re,it)}return[ct,Re]};let ze=0;for(const[te,re]of ye){if(ze>=o)break;if(ce.has(te+","+re))continue;const Fe=f()<.025&&!ce.has(te+1+","+re)&&!ce.has(te+","+(re+1))&&!ce.has(te+1+","+(re+1)),Ke=Fe?te+.5:te,ct=Fe?re+.5:re,Re=a+b*(Ke*ee+re%2*ee*.3)+k*ct*O+(f()-.5)*1.2,Ae=n+ae*(Ke*ee+re%2*ee*.3)+P*ct*O+(f()-.5)*1.2,et=g(Re,Ae);if(et<5||et>u)continue;const[it,jt]=U(Re,Ae);if(Math.hypot(it,jt)>1.3)continue;const Pt=J+(f()-.5)*.08;if(E.setFromAxisAngle(oe,Pt),Fe){const fo=15+f()*5;if(!h(Re,Ae,12,18,Pt))continue;const[Ft,qt]=be(Re,Ae,12/2,18/2),Ve=qt+fo;y.push(new t.Matrix4().compose(new t.Vector3(Re,Ft-1.5,Ae),E.clone(),new t.Vector3(12,Ve-Ft+1.5,18))),V.push(new t.Color(16183266)),F.push(new t.Matrix4().compose(new t.Vector3(Re,Ve,Ae),E.clone(),new t.Vector3(5,6.5,5)));const ft=new t.Color(Pa[Math.floor(f()*Pa.length)]);T.push(ft);const bt=Re+b*9.5-k*5,Mt=Ae+ae*9.5-P*5,[kt]=be(bt,Mt,1.8,1.8);y.push(new t.Matrix4().compose(new t.Vector3(bt,kt-1.5,Mt),E.clone(),new t.Vector3(3.6,Ve+14-kt,3.6))),V.push(new t.Color(15786692)),F.push(new t.Matrix4().compose(new t.Vector3(bt,Ve+12.5,Mt),E.clone(),new t.Vector3(1.9,3.2,1.9))),T.push(ft),[[0,0],[1,0],[0,1],[1,1]].forEach(([uo,po])=>ce.add(te+uo+","+(re+po))),ze+=4;continue}if(ce.add(te+","+re),f()<.16+.5*t.MathUtils.clamp((et-50)/(u-50),0,1))continue;const io=2+(f()<.45?1:0)+(f()<.12?1:0),lt=ee*(.62+f()*.3),wt=O*(.6+f()*.3);if(!h(Re,Ae,lt,wt,Pt))continue;const[lo,xt]=be(Re,Ae,lt/2,wt/2),yt=xt+io*3.2+.6;y.push(new t.Matrix4().compose(new t.Vector3(Re,lo-1.5,Ae),E.clone(),new t.Vector3(lt,yt-lo+1.5,wt))),V.push(new t.Color(Fa[Math.floor(f()*Fa.length)]).multiplyScalar(.92+f()*.12)),ze++}const Ne=new t.InstancedMesh(Ka,Za,y.length);if(y.forEach((te,re)=>{Ne.setMatrixAt(re,te),Ne.setColorAt(re,V[re])}),Ne.receiveShadow=!0,e.add(Ne),F.length){const te=new t.InstancedMesh(dr,hr,F.length);F.forEach((re,Fe)=>{te.setMatrixAt(Fe,re),te.setColorAt(Fe,T[Fe])}),e.add(te)}}Gt(so,{n:430,cx:-350,cz:270,rx:170,rz:140,seed:77});Gt(so,{n:150,cx:-560,cz:-60,rx:80,rz:160,seed:78,size:.9});Gt(co,{n:360,cx:-660,cz:220,rx:190,rz:210,seed:79});Gt(co,{n:120,cx:-500,cz:-300,rx:120,rz:120,seed:80,size:.9});Gt(Do,{n:260,cx:-470,cz:-160,rx:150,rz:150,seed:81});Gt(To,{n:140,cx:-500,cz:80,rx:200,rz:120,seed:82,size:1.2});ro.traverse(e=>e.layers.set(na));const mr=new t.PMREMGenerator(ue);(function(){const o=new t.Scene,a=new t.Mesh(new t.SphereGeometry(5e3,32,16),Oa);o.add(a);const n=new t.Mesh(new t.PlaneGeometry(2e4,2e4).rotateX(-Math.PI/2),new t.MeshBasicMaterial({color:new t.Color(.02,.09,.15)}));n.position.y=-40;const s=new t.Mesh(new t.BoxGeometry(20,300,4e3),new t.MeshBasicMaterial({color:new t.Color(.28,.27,.22)}));s.position.set(-40,100,0);const c=new t.Mesh(new t.PlaneGeometry(14,4e3).rotateX(-Math.PI/2),new t.MeshBasicMaterial({color:new t.Color(.05,.05,.05)}));c.position.y=-1,o.add(n,s,c);const u=mr.fromScene(o,.01,.1,2e4);xe.environment=u.texture})();let Vt=null;const vr={sf90:"Ferrari SF90",svj:"Lamborghini Aventador SVJ",mclaren765:"McLaren 765LT",gt3rs:"Porsche 911 GT3 RS",f40:"Ferrari F40"},vo={},gr={mclaren765:[0,-.03,.42],gt3rs:[0,-.05,.02],sf90:[0,-.06,.62],f40:[0,-.05,.5]},wr=new t.MeshBasicMaterial({colorWrite:!1,depthWrite:!1}),_t=new t.Group;xe.add(_t);let Se=null;function xr(e){const n=document.createElement("canvas");n.width=128,n.height=256;const s=n.getContext("2d"),c=(x,l,h,f,g)=>{s.save(),s.translate(x,l),s.scale(h,f);const y=s.createRadialGradient(0,0,0,0,0,1);y.addColorStop(0,`rgba(0,0,0,${g})`),y.addColorStop(.5,`rgba(0,0,0,${g*.5})`),y.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=y,s.beginPath(),s.arc(0,0,1,0,Math.PI*2),s.fill(),s.restore()};c(128/2,256/2,128*.5,256*.5,.5),c(128/2,256/2,128*.34,256*.4,.62),e.forEach(([x,l])=>c(x*128,l*256,128*.16,256*.085,.7));const u=new t.CanvasTexture(n);return u.colorSpace=t.SRGBColorSpace,u}const Et=new t.Mesh(new t.PlaneGeometry(1,1).rotateX(-Math.PI/2),new t.MeshBasicMaterial({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));Et.renderOrder=1;_t.add(Et);async function yr(e){if(vo[e])return vo[e];const[o,a]=await Promise.all([za.loadAsync(yo(`models/${e}.glb`)),za.loadAsync(yo(`models/${e}.lod2.glb`))]),n=o.scene,s=Vt.paint_materials[e],c=[],u={};n.traverse(w=>{const j=/^wheel_(FL|FR|RL|RR)$/.exec(w.name);if(j&&!u[j[1]]&&(u[j[1]]=w),!w.isMesh)return;w.castShadow=!0,w.receiveShadow=!0;const k=(Array.isArray(w.material)?w.material:[w.material]).map(P=>{if(P.envMapIntensity=1.1,P.transmission>0&&(P.transmission=0,P.transparent=!0,P.opacity=.25),P.transparent&&(P.depthWrite=!1),P.name===s){let b=c.find(ae=>ae.userData.src===P);return b||(b=new t.MeshPhysicalMaterial,t.MeshStandardMaterial.prototype.copy.call(b,P),b.clearcoat=1,b.clearcoatRoughness=.06,b.envMapIntensity=1.25,b.vertexColors=!1,b.map=null,b.userData.src=P,c.push(b)),b}return P});w.material=Array.isArray(w.material)?k:k[0]});const x=new t.Box3().setFromObject(n);let l=0;n.traverse(w=>{if(!w.isMesh||/^wheel_/.test(w.name))return;const j=w.geometry.attributes.position,A=new t.Vector3;w.updateWorldMatrix(!0,!1);for(let k=0;k<j.count;k+=5)A.fromBufferAttribute(j,k).applyMatrix4(w.matrixWorld),Math.abs(A.z)<1.1&&Math.abs(A.x)<.4&&(l=Math.max(l,A.y))});let h=0,f=0;n.traverse(w=>{if(!w.isMesh||/^wheel_/.test(w.name))return;const j=w.geometry.attributes.position,A=new t.Vector3;w.updateWorldMatrix(!0,!1);for(let k=0;k<j.count;k+=7)A.fromBufferAttribute(j,k).applyMatrix4(w.matrixWorld),Math.abs(A.z)<1.1&&Math.abs(A.x)<.4&&A.y>l-.03&&(h+=A.z,f++)}),h=f?h/f:0;const g=gr[e]||[0,0,0],y=new t.Vector3(.37+g[0],l-.17+g[1],h-.12+g[2]),V=[];n.traverse(w=>{w.isMesh&&(Array.isArray(w.material)?w.material:[w.material]).forEach(j=>{j.transparent&&/glass|window/i.test(j.name)&&!V.find(A=>A.m===j)&&V.push({m:j,o:j.opacity})})});const F=u.FL?new t.Box3().setFromObject(u.FL).getSize(new t.Vector3).y/2:.34,T=u.FL&&u.RL?Math.abs(u.FL.position.z-u.RL.position.z):2.6,E=new Map;n.traverse(w=>{w.isMesh&&!Array.isArray(w.material)&&E.set(w.material.name,w.material)}),location.search.includes("noub")||xa(n,{textured:!0,paintName:s});const oe=a.scene;xa(oe,{textured:!1,lookup:E,paintName:s});const U=[];return oe.traverse(w=>{if(!w.isMesh)return;if(w.name==="uber:glass"){U.push(w);return}w.material=wr,w.castShadow=!0,w.receiveShadow=!1;const j=w.geometry.attributes.position,A=w.geometry.attributes.normal;for(let k=0;k<j.count;k++)j.setXYZ(k,j.getX(k)-A.getX(k)*.06,j.getY(k)-A.getY(k)*.06,j.getZ(k)-A.getZ(k)*.06);j.needsUpdate=!0,w.geometry.computeBoundingSphere()}),U.forEach(w=>w.parent.remove(w)),n.add(oe),n.traverse(w=>{w.isMesh&&(oe.getObjectById(w.id)||(w.castShadow=!1,w.receiveShadow=!0),oe.getObjectById(w.id)||[].concat(w.material).forEach(_o))}),vo[e]={key:e,group:n,wheels:u,paintMats:c,eye:y,radius:F,wheelbase:T,box:x,glass:V},vo[e]}async function br(e){const o=await yr(e);Se&&_t.remove(Se.group),Se=o,_t.add(o.group);{const a=o.box.getSize(new t.Vector3),n=o.box.getCenter(new t.Vector3),s=a.x*1.55,c=a.z*1.3;if(!o.contact){const u=["FL","FR","RL","RR"].filter(x=>o.wheels[x]).map(x=>{const l=o.wheels[x];return[(l.position.x-n.x)/s+.5,.5+(l.position.z-n.z)/c*1]});o.contact=xr(u)}Et.material.map=o.contact,Et.material.needsUpdate=!0,Et.scale.set(s,1,c),Et.position.set(n.x,o.box.min.y+.012,n.z)}}let Oe=1,ca=55,Lt=ca/3.6,Bt=40;const rt=new t.Vector3,$e=new t.Vector3,Wo=new t.Vector3,Co=new t.Vector3,Lo=new t.Vector3(0,0,-1),ka=new t.Matrix4,Go=new t.Vector3,jo=new t.Vector3;function en(){return(Bt%Pe+Pe)%Pe}function ia(e){const o=ca/3.6;Lt+=(o-Lt)*(1-Math.exp(-e*.8)),Bt+=Oe*Lt*e;const a=en(),n=Se?Se.wheelbase:2.6;Je(a+Oe*n/2,ho,.035*(1-(ho/Xe)**2),Go),Je(a-Oe*n/2,ho,.035*(1-(ho/Xe)**2),jo),rt.addVectors(Go,jo).multiplyScalar(.5),$e.subVectors(Go,jo).normalize(),Wo.crossVectors($e,new t.Vector3(0,1,0)).normalize(),Co.crossVectors(Wo,$e).normalize();const s=(bo(a+4)-bo(a-4))/8,c=Oe*t.MathUtils.clamp(-s*Lt*Lt*.0016,-.035,.035),u=Wo.clone().negate();ka.makeBasis(u,Co,$e),_t.position.copy(rt),_t.quaternion.setFromRotationMatrix(ka),Se&&(Se.group.rotation.z=c),Lo.lerp($e,1-Math.exp(-e*2.2)).normalize(),ro.position.set(rt.x,0,rt.z)}function Mr(){It.position.x=Y.position.x,It.position.z=Y.position.z,Vo.position.copy(Y.position)}const Sr=new t.Vector3,Ar=new t.Vector3;function Ue(e,o,a=!1){const n=a?Lo:$e,s=Sr.crossVectors(n,new t.Vector3(0,1,0)).normalize(),c=Ar.crossVectors(s,n).normalize();return o.copy(rt).addScaledVector(s,e[0]*Oe).addScaledVector(c,e[1]).addScaledVector(n,e[2])}const Ct=new t.Vector3,Tt=new t.Vector3;let we=null;const Zo=new t.Vector3,tn=new t.Vector3;let on=45;function Cr(){const e=Se?Se.eye:new t.Vector3(.37,1,-.3);return[-e.x*Oe,e.y,e.z]}const Qo=new t.PointLight(16774374,0,2.6,2);_t.add(Qo);function Ho(e){Se&&(Se.glass.forEach(({m:o,o:a})=>o.opacity=e?Math.min(a,.1):a),Qo.intensity=e?.9:0,Qo.position.set(0,Se.eye.y-.3,Se.eye.z+.45))}const qo=new t.Vector3,Ua=new t.Vector3,go=new t.Vector3,zr=new t.Vector3(0,1,0);function Da(e){return qo.crossVectors($e,zr).normalize(),Ua.crossVectors(qo,$e).normalize(),go.subVectors(e,rt),[go.dot(qo)*Oe,go.dot(Ua),go.dot($e)]}const Rr=21,Vr=(e,o=6)=>Math.log1p(Math.exp(o*e))/o;function _r(e,o,a){const n=Math.PI/2+e/Rr*Math.PI*2,s=Math.sin(n),c=5.05+.75*Math.tanh(s*2.5);return Ue([s*c,1.5+1.7*Vr(s+.2),Math.cos(n)*6.2],o),Ue([0,.6,0],a),44}const Pr=["drone","chase","cockpit","wheel","aerial","roadside"],Fr={cockpit:.01,wheel:.02};let Ot={name:"drone",t:0},Be=null;const xo=[["drone",12],["wheel",7],["chase",8],["aerial",10],["roadside",0],["cockpit",8]];function kr(e,o,a){const n=Ot;switch(n.t+=e,n.name){case"chase":return Ue([Math.sin(n.t*.31)*.45,1.6,-7.4],o,!0),Ue([0,.75,4],a,!0),50;case"cockpit":{const s=Cr(),c=Math.sin(n.t*1.9)*.004+Math.sin(n.t*.7)*.003;return Ue([s[0],s[1]+c,s[2]],o),Ue([s[0]*.55,s[1]-.17,s[2]+14],a),66}case"wheel":return Ue([1.55,.34,2.9],o),Ue([.85,.32,-.7],a),46;case"aerial":{const s=Math.sin(n.t/30*Math.PI*2);return Ue([17+5*s,24+2*Math.sin(n.t*.17),-26+7*s],o),Ue([-1,0,13],a),40}case"roadside":return(n.anchor===void 0||Oe*(Bt-n.anchor)>30)&&(n.anchor=Bt+Oe*(70+Math.random()*30),n.passes=(n.passes||0)+1,we=null,ht=!1),Je(n.anchor-(Bt-en()),-4.05,1.05,o),a.copy(rt).addScaledVector(Co,.55),t.MathUtils.clamp(9+o.distanceTo(rt)*.5,14,48);default:return _r(n.t,o,a)}}function Jo(e,o){const a=Ot.name;Ot={name:e,t:0},Y.near=Fr[e]||.05,Y.updateProjectionMatrix(),Ho(e==="cockpit"),o==="blend"&&a!=="roadside"&&e!=="roadside"?we={fromL:Da(Zo),lookL:Da(tn),fov:on,t:0,dur:1.6,local:!0}:(we=null,ht=!1)}function Qr(e){if(!Le){if(e==="auto"){Be={i:0,t:0},Jo(xo[0][0],"cut");return}Pr.includes(e)&&(Be=null,Jo(e,"blend"))}}function Ur(e){Be.t+=e;const[o,a]=xo[Be.i];(o==="roadside"?(Ot.passes||0)>=2:Be.t>a)&&(Be.i=(Be.i+1)%xo.length,Be.t=0,Jo(xo[Be.i][0],"cut"))}let Le=null;const zo=e=>[-Oe*e[0],e[1],e[2]];function Dr(e){const o=(a,n,s)=>{a[n]!==s&&(a[n]=s,(n==="map"||n==="vertexColors")&&(a.needsUpdate=!0))};if(e&&Vt.paints[e]){const a=Vt.paints[e];Se.paintMats.forEach(n=>{o(n,"map",null),o(n,"vertexColors",!1),n.color.setRGB(...a.color,t.LinearSRGBColorSpace),n.metalness=a.metal,n.roughness=a.rough}),Se.paint=e}else Se.paintMats.forEach(a=>{const n=a.userData.src;o(a,"map",n.map),o(a,"vertexColors",n.vertexColors),a.color.copy(n.color),a.metalness=n.metalness,a.roughness=n.roughness}),Se.paint=null}const $o=()=>new Promise(e=>requestAnimationFrame(()=>e()));function Tr(e){const o=new Set,a=n=>{n&&n.isTexture&&!n.isRenderTargetTexture&&o.add(n)};return e.traverse(n=>{[].concat(n.material||[]).forEach(s=>{Object.values(s).forEach(a),s.uniforms&&Object.values(s.uniforms).forEach(c=>c&&a(c.value))})}),xe.environment&&a(xe.environment),[...o]}async function an(e=2,o=!1){const a=Tr(xe);for(let c=0;c<a.length;c++)ue.initTexture(a[c]),c%3===2&&await $o();const n=ue.getRenderTarget();ue.setRenderTarget(Ie);const s=ue.compileAsync(xe,Y);ue.setRenderTarget(n),await s,o&&(Lr(),await $o());for(let c=0;c<e;c++)Hr(),await $o()}function Lr(){const e=[];xe.traverse(a=>{a.frustumCulled&&(a.isMesh||a.isPoints)&&(a.frustumCulled=!1,e.push(a))}),Qe&&Qe.showAll(),ue.setRenderTarget(Ie);const o=ue.autoClear;ue.autoClear=!0,Y.layers.enableAll(),ue.render(xe,Y),Y.layers.set(0),ue.autoClear=o,ue.setRenderTarget(null),e.forEach(a=>a.frustumCulled=!0),Qe&&Qe.update(Y.position)}function Hr(){const e=Le;Le=null,cn(1/60,!0),Le=e,ht=!1}let Ta=null,Xo=Promise.resolve();function nn(e,o=null,a=1){const n=`${e}|${o}|${a}`;return Xo=Xo.then(async()=>{Ta!==n&&(Vt||(Vt=await fetch(Ha).then(s=>s.json())),await ln,await br(e),Dr(o),Oe=a,ia(0),Lo.copy($e),await an(1),Ta=n)}).catch(s=>console.error(s)),Xo}async function Jr(e,o,a){return await nn(e,o,a),Oe=a,Bt=40+Math.random()*Pe,Lt=ca/3.6,ia(0),Lo.copy($e),Ot={name:"drone",t:0},Be=null,we=null,Ho(!0),ht=!1,{eye:Se.eye.clone(),box:Se.box.clone()}}function es(e,o,a){Le={pos:e,look:o,fov:a},Y.near=.01,Y.updateProjectionMatrix(),Ho(!0)}function ts(){const e=Le;Le=null,Ho(!1),Ot={name:"drone",t:0},Be=null,Y.near=.05,Y.updateProjectionMatrix(),we={fromL:zo(e.pos),lookL:zo(e.look),fov:e.fov,t:0,dur:3.6,local:!0}}let La=0,Ht=0,Yo=0,rn=1,sn=1;function Nr(e){Yo++,!(Yo<90||zt>=Ro.length-1)&&(Ht=e>1/48?Ht+e:Math.max(0,Ht-e*.5),Ht>1.2&&(zt++,Ht=0,Yo=0,Er()))}function Er(){const e=Ro[zt];ue.setPixelRatio(Ia*e.res),Xn(rn,sn),Qe&&Qe.setScale(e.grass),So.uPom.value=e.pom,So.uPomSteps.value=e.steps,Ie.samples!==e.msaa&&(Ie.samples=e.msaa,Ie.dispose()),no.uniforms.uFxaa.value=e.msaa===0?1:0,Ye.maxFar=e.far,Ye.lights.forEach(o=>{o.shadow.mapSize.x!==e.shadow&&(o.shadow.mapSize.set(e.shadow,e.shadow),o.shadow.map&&(o.shadow.map.dispose(),o.shadow.map=null))}),Ye.updateFrustums()}function cn(e,o=!0){eo.value+=e,ia(e);let a;if(Le?(Ue(zo(Le.pos),Ct),Ue(zo(Le.look),Tt),a=Le.fov):(Be&&Ur(e),a=kr(e,Ct,Tt)),we&&!Le){we.local&&(Ue(we.fromL,we.from||(we.from=new t.Vector3)),Ue(we.lookL,we.look||(we.look=new t.Vector3))),we.t+=e;const s=Math.min(1,we.t/we.dur),c=s*s*s*(s*(s*6-15)+10);Ct.lerpVectors(we.from,Ct,c),Tt.lerpVectors(we.look,Tt,c),a=we.fov+(a-we.fov)*c,s>=1&&(we=null)}const n=!Le&&Y.aspect<.9?Math.min(80,a*(1+(.9-Y.aspect)*.9)):a;if(Y.position.copy(Ct),Y.lookAt(Tt),(Math.abs(Y.fov-n)>.01||Y.near!==La)&&(Y.fov=n,Y.updateProjectionMatrix(),La=Y.near,Ye.updateFrustums()),Ct.distanceToSquared(Zo)>900&&(ht=!1),Zo.copy(Ct),tn.copy(Tt),on=a,!o){ht=!1,Ht=0;return}Qe&&Qe.update(Y.position),Nr(e),Mr(),Y.updateMatrixWorld(),Ye.update(),mo.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Nt.uniforms.uInvVP.value.copy(mo).invert(),Nt.uniforms.uPrevVP.value.copy(ht?Aa:mo),Nt.uniforms.uAmt.value=e>0?t.MathUtils.clamp(1/120/e,0,1.5):0,Nt.uniforms.uCar.value.copy(rt).addScaledVector(Co,.6),Aa.copy(mo),ht=!0,no.uniforms.uTime.value=eo.value%100,vt.render(e)}const os=vr;let Qe=null;const ln=Pn({L:Pe,SEA:De,ROAD:Xe,point:Je,frame:ta,mountainH:Mo,seaH:ao,mountainFn:Qn,seaFn:Jn,isMobile:ea,world:ko,csmify:_o,timeU:eo,terrainMat:Ya,aniso:Fo,SUN:st,densMul:[1,.7,.45,.3][zt]}).then(e=>{Qe=e,e.setScale(Ro[zt].grass)});xe.traverse(e=>{e.material&&[].concat(e.material).forEach(_o)});xe.traverse(e=>{e.isLight&&e.layers.enableAll()});async function as(e,o,a){Vt||(Vt=await fetch(Ha).then(n=>n.json())),await ln,await nn(e,o,a),await an(2,!0)}export{Pr as cameras,aa as canvas,Ca as hooks,os as names,nn as preload,Jr as prepare,ts as releaseToOrbit,Qr as setCamera,es as setManual,Xn as setSize,cn as tick,as as warm};
