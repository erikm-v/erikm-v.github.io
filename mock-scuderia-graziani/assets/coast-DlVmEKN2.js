import*as o from"three";import{GLTFLoader as Bn}from"three/addons/loaders/GLTFLoader.js";import{DRACOLoader as En}from"three/addons/loaders/DRACOLoader.js";import{CSM as Wn}from"three/addons/csm/CSM.js";import{EffectComposer as On}from"three/addons/postprocessing/EffectComposer.js";import{Pass as In,FullScreenQuad as jn}from"three/addons/postprocessing/Pass.js";import{ShaderPass as Gn}from"three/addons/postprocessing/ShaderPass.js";import{UnrealBloomPass as qn}from"three/addons/postprocessing/UnrealBloomPass.js";import{OutputPass as Xn}from"three/addons/postprocessing/OutputPass.js";import{F as $n,T as Yn,g as Kn,u as ka}from"./main-BOJ_RNFY.js";import"three/addons/objects/Reflector.js";import"three/addons/postprocessing/RenderPass.js";import"three/addons/utils/BufferGeometryUtils.js";const vt=(e,t,n)=>{const a=Math.min(1,Math.max(0,(n-e)/(t-e)));return a*a*(3-2*a)},$e=(e,t,n)=>Math.min(n,Math.max(t,e));function kt(e,t){let n=Math.imul(e|0,374761393)+Math.imul(t|0,668265263)|0;return n=Math.imul(n^n>>>13,1274126177),n^=n>>>16,(n>>>0)/4294967296}function lo(e){let t=e*48271%2147483647;return t<=0&&(t+=2147483646),()=>((t=t*16807%2147483647)-1)/2147483646}async function Zn(e){const{L:t,SEA:n,ROAD:a,point:s,frame:l,mountainH:h,seaH:w,mountainFn:u,seaFn:p,isMobile:d,world:g,csmify:x,timeU:C,terrainMat:V,tFadeFree:S,aniso:A,SUN:_}=e,U=d?1.45:1,de=(d?.55:1)*(e.densMul??1),G=[-1,0,1],f=[-2,-1,0,1,2],i=performance.now();let y=0,b=performance.now();const z=async()=>{performance.now()-b>8&&(y+=performance.now()-b,await new Promise(r=>setTimeout(r,0)),b=performance.now())};function j(r,v,B,M,D){const F=Math.max(1,Math.round(t/B)),k=r/t*F,T=v/M;let R=Math.floor(k);const H=Math.floor(T),m=k-R,W=T-H;R=(R%F+F)%F;const Q=(R+1)%F,$=m*m*(3-2*m),re=W*W*(3-2*W),K=D*7919,ue=kt(R+K,H),te=kt(Q+K,H),Y=kt(R+K,H+1),he=kt(Q+K,H+1);return ue+(te-ue)*$+(Y-ue)*re+(ue-te-Y+he)*$*re}const X=Math.round(t/1.7);function q(r,v,B,M){let D=(j(r,v,8,6,M)-.5)*1.25+(j(r,v,2.8,2.2,M+1)-.5)*.42+(j(r,v,1,.9,M+2)-.5)*.14;if(D*=.45+.55*B,B>.02){const T=(v+(j(r,0,30,1,M+3)-.5)*7)/2.2,R=Math.floor(T),H=T-R,m=.3+.7*kt(R,M+11),W=vt(0,.22,H)*(1-.35*H)*(1-vt(.78,1,H)),Q=r/t*X+kt(R,M+5)*X,$=Math.floor(Q),re=Q-$,K=(kt(($%X+X)%X,R*31+M)-.5)*.55,ue=vt(0,.09,re)*(1-vt(.91,1,re));D+=B*W*(m*1+K*ue-(1-ue)*.15)}return D}function Z(r,v,B,M){const D=r.slice();let F=v;const k=24;for(;F<B-1e-6;){let T=0,R=0;for(let W=0;W<k;W++){const Q=(W+.5)*t/k,$=Math.max(v,F-.05);T+=Math.abs(M(Q,F+.05)-M(Q,$))/(F+.05-$)/k,R+=M(Q,F)/k}T*=1.25;const H=Math.abs(R);let m=(.3+.018*H+6e-4*H*H)*U;R<n-2&&(m=Math.max(m,4)),F+=Math.max(.05,m/Math.sqrt(1+T*T)),D.push(Math.min(F,B))}return D}async function c({cols:r,base:v,flip:B,uScale:M,ramp:D,seed:F}){const k=Math.round(t/(.5*U)),T=t/k,R=2,H=k+1+2*R,m=r.length,W=new Float32Array(H*m*3),Q=new Float32Array(H*m),$=new Float32Array(H*m*3),re=r.map(D),K={p:new o.Vector3,veg:0,tint:[1,1,1]};for(let ie=0;ie<H;ie++){const ze=(ie-R)*T;for(let ae=0;ae<m;ae++){v(ze,r[ae],K);const oe=ie*m+ae;W[oe*3]=K.p.x,W[oe*3+1]=K.p.y,W[oe*3+2]=K.p.z,Q[oe]=K.veg,$[oe*3]=K.tint[0],$[oe*3+1]=K.tint[1],$[oe*3+2]=K.tint[2]}await z()}const ue=(ie,ze)=>{for(let ae=0;ae<H;ae++){const oe=Math.max(0,ae-1),me=Math.min(H-1,ae+1);for(let se=0;se<m;se++){const fe=Math.max(0,se-1),ye=Math.min(m-1,se+1),xe=(me*m+se)*3,Me=(oe*m+se)*3,_e=(ae*m+ye)*3,Ae=(ae*m+fe)*3,Ve=ie[xe]-ie[Me],Fe=ie[xe+1]-ie[Me+1],pt=ie[xe+2]-ie[Me+2];let Xe=ie[_e]-ie[Ae],at=ie[_e+1]-ie[Ae+1],nt=ie[_e+2]-ie[Ae+2];Xe*Xe+at*at+nt*nt<1e-10&&(Xe=0,at=1,nt=0);let je,mt,lt;B?(je=Fe*nt-pt*at,mt=pt*Xe-Ve*nt,lt=Ve*at-Fe*Xe):(je=at*pt-nt*Fe,mt=nt*Ve-Xe*pt,lt=Xe*Fe-at*Ve);const It=Math.hypot(je,mt,lt)||1,io=(ae*m+se)*3;ze[io]=je/It,ze[io+1]=mt/It,ze[io+2]=lt/It}}},te=new Float32Array(W.length);ue(W,te);const Y=new Float32Array(W.length);for(let ie=0;ie<H;ie++){const ze=(ie-R)*T;for(let ae=0;ae<m;ae++){const oe=ie*m+ae,me=oe*3,se=W[me+1];let fe=0;if(re[ae]>0&&se>n-3){const ye=$e(1-(Q[oe]-.3)*1.6,0,1);fe=q(ze,se,ye,F)*re[ae]*vt(n+1,n+6,se)}Y[me]=W[me]+te[me]*fe,Y[me+1]=W[me+1]+te[me+1]*fe,Y[me+2]=W[me+2]+te[me+2]*fe}await z()}const he=new Float32Array(Y.length);ue(Y,he);const Te=k+1,Ft=Y.slice(R*m*3,(R+Te)*m*3),ht=he.slice(R*m*3,(R+Te)*m*3),dt=Q.slice(R*m,(R+Te)*m),Be=new Float32Array(Te*m*3),ot=new Float32Array(Te*m*2),We=new Float32Array(H*m);{const ie=new o.Vector3,ze=new o.Vector3,ae=new o.Vector3,oe=!B,me=oe?1:-1,se=(fe,ye)=>{let xe=fe/T;xe=(xe%k+k)%k+R;const Me=Math.floor(xe),_e=xe-Me;if(ye<r[0])return oe?ye>1.1?1:ye>0?.15:-1e9:-1e9;let Ae=0,Ve=m-1;if(ye>=r[Ve]){const je=(Me*m+Ve)*3+1;return Y[je]*(1-_e)+Y[je+m*3]*_e}for(;Ve-Ae>1;){const je=Ae+Ve>>1;r[je]<=ye?Ae=je:Ve=je}const Fe=(ye-r[Ae])/(r[Ve]-r[Ae]),pt=(Me*m+Ae)*3+1,Xe=(Me*m+Ve)*3+1,at=Y[pt]*(1-Fe)+Y[Xe]*Fe,nt=Y[pt+m*3]*(1-Fe)+Y[Xe+m*3]*Fe;return at*(1-_e)+nt*_e};for(let fe=0;fe<H;fe++){const ye=(fe-R)*T;l((ye%t+t)%t,ie,ze,ae);const xe=_.dot(ze),Me=_.dot(ae)*me,_e=_.y;for(let Ae=0;Ae<m;Ae++){const Ve=fe*m+Ae,Fe=Ve*3,pt=he[Fe]*ze.x+he[Fe+1]*ze.y+he[Fe+2]*ze.z,Xe=(he[Fe]*ae.x+he[Fe+1]*ae.y+he[Fe+2]*ae.z)*me,at=ye+pt*.1,nt=r[Ae]+Xe*.1,je=Y[Fe+1]+he[Fe+1]*.1;let mt=0,lt=.35;for(let It=0;It<16;It++){const io=at+xe*lt,Nn=nt+Me*lt*1,Ln=je+_e*lt,Hn=se(io,Nn);if(mt=Math.max(mt,$e((Hn-Ln)/(.18+.1*lt),0,1)),mt>=1)break;lt*=1.3}We[Ve]=1-mt}await z()}}const Wt=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]],co=[[2,.9,2.6,.38],[6,.8,1.15,.5],[16,.7,.5,.62]],Ot=(ie,ze,ae,oe)=>{let me=0,se=0,fe=0;for(const[ye,xe]of Wt){const Me=((ie-R+ye*oe)%k+k)%k+R,_e=$e(ze+xe*oe,0,m-1),Ae=(Me*m+_e)*3;me+=Y[Ae],se+=Y[Ae+1],fe+=Y[Ae+2]}return me=me/8-Y[ae],se=se/8-Y[ae+1],fe=fe/8-Y[ae+2],me*he[ae]+se*he[ae+1]+fe*he[ae+2]};for(let ie=0;ie<Te;ie++){const ze=ie+R;let ae=0;for(let oe=0;oe<m;oe++){const me=ze*m+oe,se=me*3;let fe=1;for(const[xe,,Me,_e]of co)fe*=$e(1-Ot(ze,oe,se,xe)*Me,_e,1.04);fe=$e(fe,.24,1.06);const ye=(ie*m+oe)*3;if(Be[ye]=$[se]*fe,Be[ye+1]=$[se+1]*fe,Be[ye+2]=$[se+2]*fe,oe>0){const xe=(ze*m+oe-1)*3;ae+=Math.hypot(Y[se]-Y[xe],Y[se+1]-Y[xe+1],Y[se+2]-Y[xe+2])}ot[(ie*m+oe)*2]=ie*T/M,ot[(ie*m+oe)*2+1]=ae/M}await z()}return{NR:k,nc:m,ds:T,cols:r,pos:Ft,nor:ht,uv:ot,veg:dt,col:Be,flip:B,sun:We.slice(R*m,(R+Te)*m)}}function N(r,v,B,M=1){const{nc:D}=r,F=[];for(let K=v;K<B;K+=M)F.push(K);F.push(B);const k=F.length*D,T=new Float32Array(k*3),R=new Float32Array(k*3),H=new Float32Array(k*2),m=new Float32Array(k),W=new Float32Array(k*3),Q=new Float32Array(k);F.forEach((K,ue)=>{const te=K*D,Y=ue*D;T.set(r.pos.subarray(te*3,(te+D)*3),Y*3),R.set(r.nor.subarray(te*3,(te+D)*3),Y*3),H.set(r.uv.subarray(te*2,(te+D)*2),Y*2),m.set(r.veg.subarray(te,te+D),Y),Q.set(r.sun.subarray(te,te+D),Y),W.set(r.col.subarray(te*3,(te+D)*3),Y*3)});const $=new o.BufferGeometry;$.setAttribute("position",new o.BufferAttribute(T,3)),$.setAttribute("normal",new o.BufferAttribute(R,3)),$.setAttribute("uv",new o.BufferAttribute(H,2)),$.setAttribute("aVeg",new o.BufferAttribute(m,1)),$.setAttribute("aSun",new o.BufferAttribute(Q,1)),$.setAttribute("color",new o.BufferAttribute(W,3));const re=[];for(let K=0;K<F.length-1;K++)for(let ue=0;ue<D-1;ue++){const te=K*D+ue,Y=K*D+ue+1,he=(K+1)*D+ue,Te=(K+1)*D+ue+1;r.flip?re.push(te,he,Y,Y,he,Te):re.push(te,Y,he,Y,Te,he)}return $.setIndex(re),$.computeBoundingSphere(),$}new o.Vector3,new o.Vector3;function L(r,v,B,M,D){const{nc:F,NR:k}=r;v=$e(v,0,k-1e-4),B=$e(B,0,F-1-1e-4);const T=Math.floor(v),R=Math.floor(B),H=v-T,m=B-R,W=[(1-H)*(1-m),(1-H)*m,H*(1-m),H*m],Q=[T*F+R,T*F+R+1,(T+1)*F+R,(T+1)*F+R+1];M.set(0,0,0),D.set(0,0,0);let $=0;for(let re=0;re<4;re++){const K=Q[re];M.x+=r.pos[K*3]*W[re],M.y+=r.pos[K*3+1]*W[re],M.z+=r.pos[K*3+2]*W[re],D.x+=r.nor[K*3]*W[re],D.y+=r.nor[K*3+1]*W[re],D.z+=r.nor[K*3+2]*W[re],$+=r.veg[K]*W[re]}return D.normalize(),$}function J(r,v,B){const M=$e(Math.round(v),0,r.NR),D=$e(Math.floor(B),0,r.nc-2),F=(M*r.nc+D)*3,k=F+3;return Math.hypot(r.pos[k]-r.pos[F],r.pos[k+1]-r.pos[F+1],r.pos[k+2]-r.pos[F+2])||.3}const O=Z([0,.05,.3,.45,.6,.75,.9],.9,320,h),ce=Z([1.55],1.9,60,w),P=await c({cols:O,base:u,flip:!0,uScale:6,seed:1,ramp:r=>vt(.3,.9,r)}),E=await c({cols:ce,base:p,flip:!1,uScale:6,seed:9,ramp:r=>vt(1.6,2.5,r)}),I=Math.round(30/P.ds),ee=V;let ne=0;const ve=[1,3,6],pe=new o.MeshBasicMaterial({colorWrite:!1,depthWrite:!1}),ge=[];for(const r of[P,E])for(let v=0;v<r.NR;v+=I){const B=Math.min(r.NR,v+I),M=ve.map(D=>N(r,v,B,Math.min(D,B-v)));ne+=M[0].index.count/3,f.forEach(D=>{const F=M.map((R,H)=>{const m=new o.Mesh(R,ee);return m.position.z=-D*t,m.castShadow=!1,m.receiveShadow=!0,m.matrixAutoUpdate=!1,m.updateMatrix(),m.visible=H===0,g.add(m),m}),k=new o.Mesh(M[2],pe);k.position.set(0,-.04,-D*t),k.castShadow=!0,k.receiveShadow=!1,k.matrixAutoUpdate=!1,k.updateMatrix(),g.add(k);const T=M[0].boundingSphere;ge.push({m:F,proxy:k,c:T.center.clone().add(new o.Vector3(0,0,-D*t)),r:T.radius,lvl:0})}),await z()}const Re=[75,165],De=24,He=[];function ft(r,v,B,M){He.push({mesh:r,c:v.clone(),maxD:B,full:r.count??0,thin:M})}function Vt(r){return $e(Math.floor((-r%t+t)%t/De),0,Math.ceil(t/De)-1)}const Le=Math.ceil(t/De),Jt=r=>$e(Math.floor((r%t+t)%t/De),0,Le-1);function eo(r,v,B,M=null,D=.1){const F=lo(v),k=[],T=[],R=[],H=[],m=[],W=new o.Vector3(0,1,0);for(let $=0;$<r;$++){const re=F()*Math.PI*2,K=Math.sqrt(F())*.13,ue=Math.cos(re)*K,te=Math.sin(re)*K,Y=F()<D,he=Y?.5+F()*.3:.16+F()*.3,Te=Y?.006:.011+F()*.012,Ft=F()*Math.PI*2,ht=new o.Vector3(Math.cos(Ft),0,Math.sin(Ft)),dt=new o.Vector3(ue+(F()-.5)*.08,0,te+(F()-.5)*.08).normalize(),Be=Y?.12:.18+F()*.42,ot=new o.Vector3().crossVectors(ht,W).normalize();ot.dot(dt)<0&&ot.negate();const We=ot.clone().multiplyScalar(.45).add(W).normalize(),Wt=[0,.55,1],co=[1,.62,0],Ot=B>F(),ie=Ot?[.36,.35,.17]:[.12,.24,.07],ze=Ot?[.84,.78,.46]:[.46,.7,.24],ae=k.length/3;if(Wt.forEach((oe,me)=>{const se=ue+dt.x*Be*he*oe*oe,fe=te+dt.z*Be*he*oe*oe,ye=he*(oe-.18*Be*oe*oe),xe=ie.map((Me,_e)=>Me+(ze[_e]-Me)*Math.pow(oe,.8));if(me<2){const Me=Te*co[me]/2;k.push(se-ht.x*Me,ye,fe-ht.z*Me,se+ht.x*Me,ye,fe+ht.z*Me),T.push(We.x,We.y,We.z,We.x,We.y,We.z),R.push(...xe,...xe),H.push(oe,oe)}else k.push(se,ye,fe),T.push(We.x,We.y,We.z),R.push(...xe),H.push(oe)}),m.push(ae,ae+1,ae+2,ae+1,ae+3,ae+2,ae+2,ae+3,ae+4),M&&Y){const oe=ue+dt.x*Be*he,me=te+dt.z*Be*he,se=he*(1-.18*Be),fe=.014+F()*.014,ye=M[Math.floor(F()*M.length)];for(let xe=0;xe<2;xe++){const Me=F()*Math.PI+xe*Math.PI/2,_e=Math.cos(Me)*fe,Ae=Math.sin(Me)*fe,Ve=k.length/3;k.push(oe-_e,se-fe*.6,me-Ae,oe+_e,se-fe*.6,me+Ae,oe-_e,se+fe*.6,me-Ae,oe+_e,se+fe*.6,me+Ae);for(let Fe=0;Fe<4;Fe++)T.push(0,1,0),R.push(...ye),H.push(1);m.push(Ve,Ve+1,Ve+2,Ve+1,Ve+3,Ve+2)}}}const Q=new o.BufferGeometry;return Q.setAttribute("position",new o.Float32BufferAttribute(k,3)),Q.setAttribute("normal",new o.Float32BufferAttribute(T,3)),Q.setAttribute("color",new o.Float32BufferAttribute(R,3)),Q.setAttribute("aH",new o.Float32BufferAttribute(H,1)),Q.setIndex(m),Q}const Xo=[eo(13,3,.15),eo(9,7,.4),eo(10,21,.25,[[1,.78,.08],[1,.85,.15],[.95,.95,.9],[.62,.48,.85]],.4)],Ht=d?36:62,Bt=d?70:110,to=e.grassFadeU;to.value.set(Ht*.35,Ht);const oo={value:new o.Vector2(Bt*.55,Bt)},Ao=`
    float fdd = length(vViewPosition);
    float fdf = smoothstep(uFade.x, uFade.y, fdd);
    if (fdf > fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))))) discard;`,xt=new o.MeshStandardMaterial({vertexColors:!0,side:o.DoubleSide,roughness:.82,metalness:0,envMapIntensity:.35});xt.onBeforeCompile=r=>{r.uniforms.uTime=C,r.uniforms.uFade=to,r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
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
`+Ao).replace("#include <color_fragment>",`#include <color_fragment>
        diffuseColor.rgb *= 0.65 + 0.35 * vH;
        diffuseColor.rgb *= 1.0 + 0.25 * step(0.999, vH);`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
        reflectedLight.indirectDiffuse += diffuseColor.rgb * vec3(0.3, 0.42, 0.12) * vH;`)},x(xt);const _t=Array.from({length:Le},()=>[[],[],[]]),Ie=new o.Vector3,ut=new o.Vector3,Et=new o.Quaternion,ao=new o.Vector3,no=new o.Vector3(0,1,0),wa=new o.Vector3;function xa(r,v,B,M,D){const F=lo(M),{nc:k,NR:T,cols:R}=r;for(let H=0;H<T;H++)for(let m=0;m<k-1;m++){const W=R[m];if(W<v||W>B)continue;const Q=H*k+m,$=Q*3,re=(Q+1)*3,K=(Q+k)*3,ue=r.pos[re]-r.pos[$],te=r.pos[re+1]-r.pos[$+1],Y=r.pos[re+2]-r.pos[$+2],he=r.pos[K]-r.pos[$],Te=r.pos[K+1]-r.pos[$+1],Ft=r.pos[K+2]-r.pos[$+2],ht=Math.hypot(te*Ft-Y*Te,Y*he-ue*Ft,ue*Te-te*he),dt=(r.veg[Q]+r.veg[Q+1]+r.veg[Q+k]+r.veg[Q+k+1])/4;let Be;D&&W<.3?Be=0:Be=9.5*vt(.36,.64,dt);let ot=ht*Be*de,We=Math.floor(ot)+(F()<ot-Math.floor(ot)?1:0);for(;We-- >0;){const Wt=H+F(),co=m+F();if(L(r,Wt,co,Ie,ut),Ie.y<n+3)continue;wa.copy(no).lerp(ut,.3).normalize(),Et.setFromUnitVectors(no,wa);const Ot=new o.Quaternion().setFromAxisAngle(no,F()*Math.PI*2);Et.multiply(Ot);const ie=(D&&W<.9?.45:.7)+F()*.65;ao.set(ie,ie*(.8+F()*.5),ie),Ie.addScaledVector(ut,-.02);const ze=new o.Matrix4().compose(Ie,Et,ao),ae=Jt(Wt*r.ds),oe=F(),me=oe<.55?0:oe<.86?1:2,se=F(),fe=me===0?new o.Color(.85+se*.3,.9+se*.25,.8+se*.2):me===1?new o.Color(1.05+se*.15,.95+se*.1,.8):new o.Color(.95+se*.1,1,.9);_t[ae][me].push([ze,fe])}}}xa(P,.3,30,11,!0),await z(),xa(E,1.55,30,12,!1),await z();function ya(r,v,B,M,D,F,k){if(!B.length)return;const T=lo(B.length*13+M);for(let m=B.length-1;m>0;m--){const W=Math.floor(T()*(m+1));[B[m],B[W]]=[B[W],B[m]]}const R=new o.InstancedMesh(r,v,B.length);B.forEach(([m,W],Q)=>{R.setMatrixAt(Q,m),W&&R.setColorAt(Q,W)}),R.position.z=-M*t,R.castShadow=!1,R.receiveShadow=!0,R.matrixAutoUpdate=!1,R.updateMatrix(),R.computeBoundingSphere(),g.add(R);const H=R.boundingSphere.center.clone().applyMatrix4(R.matrix);ft(R,H,D,F)}let Ma=0;for(let r=0;r<Le;r++){for(let v=0;v<3;v++)Ma+=_t[r][v].length,G.forEach(B=>ya(Xo[v],xt,_t[r][v].slice(),B,Ht,!0));await z()}const kn=(()=>{const B=document.createElement("canvas");B.width=B.height=512;const M=B.getContext("2d"),D=lo(5);function F(T,R,H){M.save(),M.translate(T,R);const m=256*.42,W=H===0?[[0,1,.55],[-.95,.62,.42],[.95,.62,.42],[-1.6,.35,.3],[1.6,.35,.3]]:H===1?[[0,1,.6],[-.9,.62,.45],[.9,.62,.45]]:H===2?[[0,.95,.62]]:[[-.25,.9,.38],[.3,.75,.34]],Q=M.createLinearGradient(0,0,0,-m*1.9);Q.addColorStop(0,"#34501d"),Q.addColorStop(.6,"#4a6d2a"),Q.addColorStop(1,"#628b38"),M.fillStyle=Q,M.beginPath(),W.forEach(([$,re,K])=>{const ue=Math.cos($*.55),te=Math.sin($*.55),Y=m*K*.8,he=-m*re;M.moveTo(Y*ue-he*te,Y*te+he*ue),M.ellipse(-he*te,he*ue,Y,m*re,$*.55,0,Math.PI*2)}),M.fill(),M.save(),M.clip(),M.strokeStyle="rgba(170,190,120,0.55)",M.lineWidth=2.2,W.forEach(([$,re])=>{M.save(),M.rotate($*.55),M.beginPath(),M.moveTo(0,0),M.quadraticCurveTo(m*.08,-m*re,0,-m*re*1.75),M.stroke(),M.restore()});for(let $=0;$<40;$++)M.fillStyle=`rgba(${D()<.5?"20,35,10":"120,140,70"},${.05+D()*.08})`,M.beginPath(),M.arc((D()-.5)*m*1.6,-D()*m*1.8,3+D()*9,0,6.3),M.fill();M.restore(),M.restore()}for(let T=0;T<4;T++)F(T%2*256+256/2,Math.floor(T/2)*256+256*.96,T);const k=new o.CanvasTexture(B);return k.colorSpace=o.SRGBColorSpace,k.anisotropy=A,k})(),Un=new o.PlaneGeometry(1,1).translate(0,.5,0),$o=new o.MeshStandardMaterial({map:kn,alphaTest:.5,alphaToCoverage:!d,side:o.DoubleSide,roughness:.48,metalness:0,envMapIntensity:.55});$o.onBeforeCompile=r=>{r.uniforms.uTime=C,r.uniforms.uFade=oo,r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 aCell;
uniform float uTime;`).replace("#include <uv_vertex>",`#include <uv_vertex>
vMapUv = vMapUv * 0.5 + aCell;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        #ifdef USE_INSTANCING
        vec3 lp = instanceMatrix[3].xyz;
        transformed.z += sin(uTime * 2.4 + lp.x * 3.1 + lp.z * 2.3 + lp.y * 1.7) * 0.07 * uv.y;
        #endif`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
uniform vec2 uFade;`).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
`+Ao).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
      reflectedLight.indirectDiffuse += diffuseColor.rgb * vec3(0.08, 0.1, 0.04);`)},x($o);const ba=new o.MeshStandardMaterial({color:3878946,roughness:.9,side:o.DoubleSide});x(ba);const Sa=Array.from({length:Le},()=>({leaves:[],cells:[],stems:[]})),Aa=new o.Vector3,Yo=new o.Vector3,ro=new o.Vector3,so=new o.Vector3,Pn=new o.Vector3(0,-1,0),za=new o.Vector3,Ca=new o.Matrix4;function Ko(r,v,B=1){if(r.length<3)return;const M=Sa[r.s!==void 0?Jt(r.s):Vt(r[0].p.z)],D=[];for(let F=0;F<r.length;F++){const{p:k,n:T}=r[F],R=r[Math.min(r.length-1,F+1)].p,H=r[Math.max(0,F-1)].p;Aa.subVectors(R,H).normalize(),Yo.crossVectors(Aa,T).normalize(),D.push([k.clone().addScaledVector(T,.012),Yo.clone(),T.clone()]);const m=1+(v()<.75?1:0)+(v()<.35?1:0);for(let W=0;W<m;W++){const Q=(.085+v()*.075)*B*(.8+.4*(1-F/r.length));Ie.copy(k).addScaledVector(T,.015+v()*.05).addScaledVector(Yo,(v()-.5)*.16),ro.copy(T).add(new o.Vector3(v()-.5,v()-.5+.25,v()-.5).multiplyScalar(.9)).normalize(),so.copy(Pn).add(new o.Vector3(v()-.5,v()*.5,v()-.5).multiplyScalar(1.6)).addScaledVector(T,.6),so.addScaledVector(ro,-so.dot(ro)).normalize(),za.crossVectors(so,ro).normalize(),Ca.makeBasis(za,so,ro).scale(ao.set(Q,Q,Q)).setPosition(Ie);const $=.95+v()*.55,re=v()<.07?new o.Color(1.35,1.2,.7):new o.Color($*(.92+v()*.1),$,$*(.85+v()*.15));M.leaves.push([Ca.clone(),re]);const K=v(),ue=K<.45?0:K<.8?1:K<.92?2:3;M.cells.push(ue%2*.5,(1-Math.floor(ue/2))*.5)}}M.stems.push(D)}function Ra(r,v,B,M,D,F,k){const T=[];T.s=v*r.ds;let R=(k()-.5)*.5;for(let H=0;H<D;H+=.06){const m=L(r,v,B,Ie,ut);if(Ie.y<n+1.5||(T.push({p:Ie.clone(),n:ut.clone(),veg:m}),B+=M*.06/J(r,v,B),R+=(k()-.5)*.25,R*=.92,v+=R*.06/r.ds,B<0||B>r.nc-1.001||v<0||v>r.NR)||r.cols[Math.floor(B)]<F)break}return T}function Dn(r,v,B){const M=$e(Math.round(v),0,r.NR),D=r.pos[M*r.nc*3+1];for(let F=1;F<r.nc;F++)if(r.pos[(M*r.nc+F)*3+1]-D>B)return F;return r.nc-2}{const r=lo(77),v=Math.round(72*de);for(let R=0;R<v;R++){const H=r()*P.NR,m=Dn(P,H,2.5+r()*12),W=9+Math.floor(r()*10),Q=1.2+r()*2.6;for(let $=0;$<W;$++){const re=Ra(P,H+(r()-.5)*Q/P.ds,m+(r()-.5)*4,-1,1.5+r()*7,1.15,r);Ko(re,r)}await z()}const B=Math.round(24*de);for(let R=0;R<B;R++){const H=r()*E.NR,m=6+Math.floor(r()*7);for(let W=0;W<m;W++){const Q=Ra(E,H+(r()-.5)*2.4/E.ds,1+r()*2,1,2+r()*6,-1,r);Ko(Q,r)}}const M=new o.Vector3,D=new o.Vector3,F=new o.Vector3,k=new o.Vector3,T=new o.Vector3(0,1,0);for(let R=6;R<t;R+=10+r()*16){if(r()<.35)continue;const H=1+Math.floor(r()*3);for(let m=0;m<H;m++){let W=R+(r()-.5)*1.5;const Q=[],$=r()<.55,re=(te,Y,he)=>{s(W,a+te,Y,M),l(W,D,F,k);const Te=he===0?T.clone():k.clone().multiplyScalar(he);Q.push({p:M.clone(),n:Te})};let K=(r()-.5)*.4;const ue=()=>{K+=(r()-.5)*.2,K*=.9,W+=K*.06};for(let te=-2.3+r()*1.5;te<.9;te+=.06)re(1.565,te,1),ue();if(re(1.6,.95,1),$){for(let te=1.59;te>1.17+(r()<.5?.2:0);te-=.06)re(te,1.008,0),ue();if(r()<.6)for(let te=.98;te>.55+r()*.3;te-=.06)re(1.155,te,-1),ue()}Ko(Q,r,.9)}}}let Va=0;for(let r=0;r<Le;r++){const v=Sa[r];if(!v.leaves.length)continue;Va+=v.leaves.length;const B=Un.clone();B.setAttribute("aCell",new o.InstancedBufferAttribute(new Float32Array(v.cells),2)),G.forEach(T=>ya(B,$o,v.leaves.slice(),T,Bt,!1));const M=[],D=[],F=[];v.stems.forEach(T=>{const R=M.length/3;T.forEach(([H,m,W])=>{M.push(H.x-m.x*.004,H.y-m.y*.004,H.z-m.z*.004,H.x+m.x*.004,H.y+m.y*.004,H.z+m.z*.004),D.push(W.x,W.y,W.z,W.x,W.y,W.z)});for(let H=0;H<T.length-1;H++){const m=R+H*2;F.push(m,m+1,m+2,m+1,m+3,m+2)}});const k=new o.BufferGeometry;k.setAttribute("position",new o.Float32BufferAttribute(M,3)),k.setAttribute("normal",new o.Float32BufferAttribute(D,3)),k.setIndex(F),k.computeBoundingSphere(),G.forEach(T=>{const R=new o.Mesh(k,ba);R.position.z=-T*t,R.matrixAutoUpdate=!1,R.updateMatrix(),R.receiveShadow=!0,g.add(R),ft(R,k.boundingSphere.center.clone().applyMatrix4(R.matrix),d?45:70,!1)}),await z()}let _a=1;function Fa(r){const v=r.fade;r.m[v.from].material=ee,r.m[v.to].material=ee,r.m[v.from].visible=v.from===r.lvl,S.push(v.a,v.b),r.fade=null}function Tn(r){for(const v of ge){const B=r.distanceTo(v.c)-v.r*.6;let M=v.lvl;if(M>0&&B<Re[M-1]-12?M--:M<2&&B>Re[M]+12&&M++,M!==v.lvl||v.first===void 0){const D=v.lvl,F=v.first===void 0;if(v.first=!0,v.lvl=M,v.m.forEach((k,T)=>{k.visible=T===M,k.castShadow=T===M&&M===2}),v.proxy.visible=M!==2,!F&&D!==M&&S.length>=2&&!v.fade){const k=S.pop(),T=S.pop();k.userData.tf.value=0,k.userData.td.value=0,T.userData.tf.value=0,T.userData.td.value=1,v.m[D].material=k,v.m[D].visible=!0,v.m[M].material=T,v.fade={from:D,to:M,a:k,b:T,t0:performance.now()}}else v.fade&&Fa(v)}if(v.fade){const D=(performance.now()-v.fade.t0)/450;D>=1?Fa(v):(v.fade.a.userData.tf.value=D,v.fade.b.userData.tf.value=D)}}for(const v of He){const B=r.distanceTo(v.c)-(v.mesh.geometry.boundingSphere,0),M=v.maxD*_a,D=B<M+34;v.mesh.visible=D,D&&v.thin&&(v.mesh.count=Math.max(1,Math.round(v.full*(1-.6*vt(.55,1.05,B/M)))))}}return{update:Tn,tiles:He,terrain:ge,setScale(r){_a=r,to.value.set(Ht*.35*r,Ht*r),oo.value.set(Bt*.55*r,Bt*r)},showAll(){for(const r of He)r.mesh.visible=!0,r.thin&&(r.mesh.count=r.full);for(const r of ge)r.m.forEach(v=>v.visible=!0),r.proxy.visible=!0,r.first=void 0;ge[0]&&S.length&&(ge[0].m[1].material=S[0])},endShowAll(){ge[0]&&(ge[0].m[1].material=ee)},stats:{perTile:_t.map(r=>r.map(v=>v.length)),wallMs:Math.round(performance.now()-i),busyMs:Math.round(y),terrainTris:ne,grass:Ma,leaves:Va,cols:[O.length,ce.length]}}}const Qn=e=>{let t=e;return()=>(t=t*16807%2147483647)/2147483647};function Jn(e){const n=()=>{const f=document.createElement("canvas");return f.width=f.height=1024,f},a=n(),s=n(),l=a.getContext("2d"),h=s.getContext("2d",{willReadFrequently:!0}),w=Qn(41);l.fillStyle="#ffffff",l.fillRect(0,0,1024,1024),h.fillStyle="rgb(128,128,128)",h.fillRect(0,0,1024,1024);const u=(f,i,y,b,z,j)=>{z&&(l.fillStyle=z,l.fillRect(f,i,y,b)),j!=null&&(h.fillStyle=`rgb(${j},${j},${j})`,h.fillRect(f,i,y,b))},p=(f,i,y,b,z,j)=>{const X=y/2,q=Z=>{Z.beginPath(),Z.moveTo(f-X,b),Z.lineTo(f-X,i+X),Z.arc(f,i+X,X,Math.PI,0),Z.lineTo(f+X,b),Z.closePath()};z&&(q(l),l.fillStyle=z,l.fill()),j!=null&&(q(h),h.fillStyle=`rgb(${j},${j},${j})`,h.fill())},d=["#2e5b45","#3b6b57","#5a7f8a","#6b4a35"],g="#efe8d8",x=512;for(let f=0;f<2;f++){const i=f*x;u(0,i+478,1024,22,g,175),u(0,i+500,1024,6,"rgba(0,0,0,0.22)",90);for(let y=0;y<2;y++){const b=256+y*512,z=(f+y)%2===0,j=(f*2+y)%3!==1,X=d[Math.floor(w()*d.length)],q=i+96,Z=i+372,c=128;if(j?p(b,q-30,c+60,Z+6,"rgba(0,0,0,0.14)",null):u(b-c/2-30,q-28,c+60,Z-q+34,"rgba(0,0,0,0.14)",null),j?p(b,q-24,c+48,Z+4,g,205):u(b-c/2-24,q-22,c+48,Z-q+26,g,205),j?p(b,q,c,Z,"#15171b",28):u(b-c/2,q,c,Z-q,"#15171b",28),z){u(b-c/2+6,q+70,18,Z-q-76,"rgba(235,228,214,0.55)",60),u(b-2,q,4,Z-q,"#2a2c30",70);for(const N of[-1,1]){const L=N<0?b-c/2-62:b+c/2+2;u(L,q+(j?24:0),60,Z-q-(j?24:0),X,150);for(let J=14;J<Z-q-16;J+=24)u(L+4,q+(j?24:0)+J,52,9,"rgba(0,0,0,0.28)",112),u(L+4,q+(j?24:0)+J+9,52,6,"rgba(255,255,255,0.10)",165);u(L-3,q+(j?24:0),3,Z-q-(j?24:0),"rgba(0,0,0,0.3)",90)}}else{const N=j?q+10:q;for(const L of[-1,1]){const J=L<0?b-c/2:b;u(J+2,N,c/2-4,Z-N,X,150);for(let O=8;O<Z-N-8;O+=24)u(J+5,N+O,c/2-10,9,"rgba(0,0,0,0.3)",112),u(J+5,N+O+9,c/2-10,6,"rgba(255,255,255,0.10)",165)}u(b-2,N,4,Z-N,"rgba(0,0,0,0.35)",80)}if(u(b-c/2-36,Z+4,c+72,22,g,225),u(b-c/2-30,Z+26,c+60,16,"rgba(0,0,0,0.20)",100),f===0&&y===1){u(b-c/2-56,Z+38,c+112,14,g,230),u(b-c/2-52,Z+52,c+104,18,"rgba(0,0,0,0.25)",95);const N=Z+38-112;u(b-c/2-52,N,c+104,7,"#1c1c1e",245);for(let L=-c/2-46;L<=c/2+46;L+=34)u(b+L,N,9,112,"#1c1c1e",240);u(b-c/2-52,N+54,c+104,4,"#1c1c1e",238),u(b-c/2-52,N+8,c+104,104,"rgba(0,0,0,0.10)",null)}}}const C=l.createLinearGradient(0,940,0,1024);C.addColorStop(0,"rgba(0,0,0,0)"),C.addColorStop(1,"rgba(60,50,40,0.20)"),l.fillStyle=C,l.fillRect(0,940,1024,84);for(let f=0;f<40;f++)l.fillStyle=`rgba(70,60,50,${.025+w()*.05})`,l.fillRect(w()*1024,w()*600,3+w()*12,120+w()*380);const V=h.getImageData(0,0,1024,1024).data,S=new Float32Array(1024*1024);for(let f=0;f<1024*1024;f++)S[f]=V[f*4]/255;const A=n(),_=A.getContext("2d"),U=_.createImageData(1024,1024),de=2.2;for(let f=0;f<1024;f++){const i=(f-1+1024)%1024*1024,y=(f+1)%1024*1024,b=f*1024;for(let z=0;z<1024;z++){const j=(z-1+1024)%1024,X=(z+1)%1024,q=S[b+X]-S[b+j],Z=S[y+z]-S[i+z];let c=-q*de,N=Z*de,L=1;const J=Math.hypot(c,N,L),O=(b+z)*4;U.data[O]=(c/J*.5+.5)*255,U.data[O+1]=(N/J*.5+.5)*255,U.data[O+2]=(L/J*.5+.5)*255,U.data[O+3]=255}}_.putImageData(U,0,0);const G=(f,i)=>{const y=new o.CanvasTexture(f);return y.colorSpace=i?o.SRGBColorSpace:o.NoColorSpace,y.wrapS=y.wrapT=o.RepeatWrapping,y.anisotropy=e,y};return{map:G(a,!0),normal:G(A,!1)}}function er(){const e=[],t=[],n=[],a=[],s=(p,d,g)=>{const x=e.length/3;for(const C of p)g?(e.push(C[0]*.5,1,C[1]*.5),n.push(C[0],C[1],C[2])):(e.push(C[0],C[1],C[2]),n.push(0,0,-1)),t.push(d[0],d[1],d[2]);a.push(x,x+1,x+2,x,x+2,x+3)};[[[[-.5,0,.5],[.5,0,.5],[.5,1,.5],[-.5,1,.5]],[0,0,1]],[[[.5,0,-.5],[-.5,0,-.5],[-.5,1,-.5],[.5,1,-.5]],[0,0,-1]],[[[.5,0,.5],[.5,0,-.5],[.5,1,-.5],[.5,1,.5]],[1,0,0]],[[[-.5,0,-.5],[-.5,0,.5],[-.5,1,.5],[-.5,1,-.5]],[-1,0,0]]].forEach(([p,d])=>s(p,d,!1));const h=a.length;[[[[-1,1,0],[1,1,0],[1,1,1],[-1,1,1]],[0,0,1]],[[[1,-1,0],[-1,-1,0],[-1,-1,1],[1,-1,1]],[0,0,-1]],[[[1,1,0],[1,-1,0],[1,-1,1],[1,1,1]],[1,0,0]],[[[-1,-1,0],[-1,1,0],[-1,1,1],[-1,-1,1]],[-1,0,0]]].forEach(([p,d])=>s(p,d,!0));const u=new o.BufferGeometry;return u.setAttribute("position",new o.Float32BufferAttribute(e,3)),u.setAttribute("normal",new o.Float32BufferAttribute(t,3)),u.setAttribute("aRoof",new o.Float32BufferAttribute(n,3)),u.setIndex(a),u.addGroup(0,h,0),u.addGroup(h,a.length-h,1),u.computeBoundingSphere(),u.boundingSphere.radius+=2,u}const tr=`
attribute vec3 aRoof;
varying float vSeed;
varying float vHy;
varying float vTop;
varying vec3 vRoofUV;
varying float vFlat;`,or=`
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
vRoofUV = vec3(0.0);`,ar=`
if (isRoofV) objectNormal = normalize(vec3(normal.x * sinA, cosA, normal.z * sinA)) * isc;`,nr=`
if (isRoofV) {
  vec2 eave = (hf + eaveOut) * aRoof.xy;
  vec2 ridge = (hf - mm) * aRoof.xy;
  vec2 xz = mix(eave, ridge, aRoof.z);
  transformed.xz = xz / isc.xz;
  transformed.y = 1.0 + (mm * tanP * aRoof.z) / isc.y;
  bool alongX = abs(normal.z) > abs(normal.x);
  vRoofUV = vec3(alongX ? xz.x : xz.y, aRoof.z * mm / max(cosA, 0.2) + (1.0 - aRoof.z) * 0.0, 1.0);
}`;function Ua(e){e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
`+tr).replace("#include <uv_vertex>",`#include <uv_vertex>
`+or).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
`+ar).replace("#include <begin_vertex>",`#include <begin_vertex>
`+nr)}const Pa=`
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
}`;function rr({aniso:e,plastN:t}){const{map:n,normal:a}=Jn(e),s=new o.MeshStandardMaterial({map:n,normalMap:a,normalScale:new o.Vector2(1.5,1.5),roughness:.92,envMapIntensity:.3});s.onBeforeCompile=h=>{h.uniforms.tStucco={value:t},Ua(h),h.fragmentShader=h.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D tStucco;
`+Pa).replace("#include <map_fragment>",`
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
        normal = normalize(tbn * normalize(mapN));`)},s.customProgramCacheKey=()=>"villaWall";const l=new o.MeshStandardMaterial({color:16777215,roughness:.78,envMapIntensity:.3});return l.onBeforeCompile=h=>{Ua(h),h.fragmentShader=h.fragmentShader.replace("#include <common>",`#include <common>
`+Pa).replace("#include <color_fragment>",`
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
        }`)},l.customProgramCacheKey=()=>"villaRoof",{geo:er(),mat:[s,l]}}const sr=e=>{let t=(e>>>0)%2147483647||1;return()=>(t=t*16807%2147483647)/2147483647},jt=(e,t,n)=>{const a=Math.min(1,Math.max(0,(n-e)/(t-e)));return a*a*(3-2*a)},cr=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],be=(e,t)=>[e[0]*t,e[1]*t,e[2]*t];class Da{constructor(t){this.p=[],this.n=[],this.u=[],this.c=[],this.i=[],this.us=t}geometry(){const t=new o.BufferGeometry;return t.setAttribute("position",new o.Float32BufferAttribute(this.p,3)),t.setAttribute("normal",new o.Float32BufferAttribute(this.n,3)),t.setAttribute("uv",new o.Float32BufferAttribute(this.u,2)),t.setAttribute("color",new o.Float32BufferAttribute(this.c,3)),t.setIndex(this.i.length>65e3?new o.Uint32BufferAttribute(this.i,1):new o.Uint16BufferAttribute(this.i,1)),t.computeBoundingSphere(),t}}const Ka=(e,t,n,a)=>[e.x+t*e.c+a*e.s,e.y+n,e.z-t*e.s+a*e.c],Za=(e,t,n,a)=>[t*e.c+a*e.s,n,-t*e.s+a*e.c];function Ee(e,t,n,a,s){let l=n,h=Array.isArray(s[0])?s:[s,s,s,s];const w=[l[1][0]-l[0][0],l[1][1]-l[0][1],l[1][2]-l[0][2]],u=[l[2][0]-l[0][0],l[2][1]-l[0][1],l[2][2]-l[0][2]],p=[w[1]*u[2]-w[2]*u[1],w[2]*u[0]-w[0]*u[2],w[0]*u[1]-w[1]*u[0]];p[0]*a[0]+p[1]*a[1]+p[2]*a[2]<0&&(l=[l[0],l[3],l[2],l[1]],h=[h[0],h[3],h[2],h[1]]);const d=e.p.length/3,g=Za(t,a[0],a[1],a[2]),x=Math.abs(a[0]),C=Math.abs(a[1]),V=Math.abs(a[2]);for(let S=0;S<4;S++){const A=l[S];e.p.push(...Ka(t,A[0],A[1],A[2])),e.n.push(...g);const _=C>x&&C>V?[A[0],A[2]]:x>V?[A[2],A[1]]:[A[0],A[1]];e.u.push(_[0]/e.us,_[1]/e.us),e.c.push(...h[S])}e.i.push(d,d+1,d+2,d,d+2,d+3)}function zo(e,t,n,a,s,l,h,w,u,p=63){const d=l/2,g=h/2,x=w/2,C=n-d,V=n+d,S=a-g,A=a+g,_=s-x,U=s+x;p&1&&Ee(e,t,[[V,S,_],[V,A,_],[V,A,U],[V,S,U]],[1,0,0],be(u,.88)),p&2&&Ee(e,t,[[C,S,_],[C,A,_],[C,A,U],[C,S,U]],[-1,0,0],be(u,.84)),p&4&&Ee(e,t,[[C,A,_],[V,A,_],[V,A,U],[C,A,U]],[0,1,0],u),p&8&&Ee(e,t,[[C,S,_],[V,S,_],[V,S,U],[C,S,U]],[0,-1,0],be(u,.5)),p&16&&Ee(e,t,[[C,S,U],[V,S,U],[V,A,U],[C,A,U]],[0,0,1],be(u,.95)),p&32&&Ee(e,t,[[C,S,_],[V,S,_],[V,A,_],[C,A,_]],[0,0,-1],be(u,.9))}const ir=e=>[0,1,2.5,e-1.1,e];function lr(e,t,n){const a=sr(n.seed*7919+13),{w:s,dep:l,ht:h,plinth:w,tint:u}=n,p={x:n.x,y:n.y,z:n.z,c:Math.cos(n.yaw),s:Math.sin(n.yaw)},d=Math.max(2,Math.round(h/2.8)),g=h/d,x=[.86,.82,.72],C=[.05,.05,.055],V=[.022,.028,.038],S=[.86,.84,.78],A=[[.14,.33,.24],[.18,.38,.3],[.28,.42,.5],[.34,.2,.12],[.12,.27,.2]],_=A[Math.floor(a()*A.length)],U=i=>be(u,(.62+.38*jt(0,2.6,i))*(1-.2*jt(h-1.2,h,i)));{const i=s/2+.3,y=l/2+.3,b=N=>be(cr([.66,.62,.54],[.8,.76,.67],jt(-w,0,N)),(.5+.5*jt(-w,-w+3.5,N))*(.72+.28*jt(0,-1,N))),z=[-w,-w+1.2,-w+3.5,Math.min(-1.3,-w+7),-1,0].filter((N,L,J)=>L===0||N>J[L-1]+.05),j=(N,L,J,O,ce)=>{for(let P=0;P+1<z.length;P++){const E=ce==="z"?[[L,z[P],O],[J,z[P],O],[J,z[P+1],O],[L,z[P+1],O]]:[[O,z[P],L],[O,z[P],J],[O,z[P+1],J],[O,z[P+1],L]];Ee(t,p,E,N,[b(z[P]),b(z[P]),b(z[P+1]),b(z[P+1])])}};j([0,0,1],-i,i,y,"z"),j([0,0,-1],-i,i,-y,"z"),j([1,0,0],-y,y,i,"x"),j([-1,0,0],-y,y,-i,"x"),zo(t,p,0,-.11,0,i*2+.26,.22,y*2+.26,[.88,.85,.77],55);const X=(N,L,J,O)=>{const ce=N-J/2,P=N+J/2,E=L-O/2,I=L+O/2,ee=[[ce,I,P,I,[0,0,1]],[ce,E,P,E,[0,0,-1]],[P,E,P,I,[1,0,0]],[ce,E,ce,I,[-1,0,0]]];for(const[ne,ve,pe,ge,Re]of ee)for(let De=0;De+1<z.length;De++){const He=be(b(z[De]),1.1),ft=be(b(z[De+1]),1.1);Ee(t,p,[[ne,z[De],ve],[pe,z[De],ge],[pe,z[De+1],ge],[ne,z[De+1],ve]],Re,[He,He,ft,ft])}},q=Math.max(2,Math.round(s/2.9)+1),Z=[];for(let N=0;N<q;N++){const L=-i+.25+(2*i-.5)*N/(q-1);Z.push(L),X(L,y+.11,.5,.22)}const c=Math.max(2,Math.round(l/2.9)+1);for(let N=0;N<c;N++){const L=-y+.25+(2*y-.5)*N/(c-1);X(i+.11,L,.22,.5),X(-i-.11,L,.22,.5)}for(let N=0;N+1<Z.length;N++){const L=Z[N+1]-Z[N]-.5,J=Math.min(L-.5,2.1);if(J<.8)continue;const O=(Z[N]+Z[N+1])/2;for(let ce=0;;ce++){const P=-.75-ce*3.5,E=P-2.7;if(E<-w+.9)break;const I=J/2,ee=P-I,ne=y+.015,ve=ge=>be([.2,.185,.165],.6+.4*jt(E,P,ge));Ee(t,p,[[O-I,E,ne],[O+I,E,ne],[O+I,ee,ne],[O-I,ee,ne]],[0,0,1],[ve(E),ve(E),ve(ee),ve(ee)]);const pe=8;for(let ge=0;ge<pe;ge++){const Re=Math.PI*ge/pe,De=Math.PI*(ge+1)/pe,He=t.p.length/3,ft=[[O,ee,ne],[O+Math.cos(Re)*I,ee+Math.sin(Re)*I,ne],[O+Math.cos(De)*I,ee+Math.sin(De)*I,ne]],Vt=Za(p,0,0,1);for(const Le of ft)t.p.push(...Ka(p,Le[0],Le[1],Le[2])),t.n.push(...Vt),t.u.push(Le[0]/t.us,Le[1]/t.us),t.c.push(...ve(Le[1]));t.i.push(He,He+1,He+2)}zo(t,p,O-I-.05,(E+ee)/2,ne+.03,.1,ee-E,.06,[.8,.77,.69],23),zo(t,p,O+I+.05,(E+ee)/2,ne+.03,.1,ee-E,.06,[.8,.77,.69],23)}}}const de=[{name:"front",O:[0,0,l/2],U:[1,0,0],N:[0,0,1],W:s},{name:"back",O:[0,0,-l/2],U:[-1,0,0],N:[0,0,-1],W:s},{name:"right",O:[s/2,0,0],U:[0,0,-1],N:[1,0,0],W:l},{name:"left",O:[-s/2,0,0],U:[0,0,1],N:[-1,0,0],W:l}],G=(i,y,b,z)=>[i.O[0]+i.U[0]*y+i.N[0]*z,b,i.O[2]+i.U[2]*y+i.N[2]*z],f=(i,y,b,z,j,X,q,Z,c,N=63)=>{const L=G(y,b,z,j);zo(i,p,L[0],L[1],L[2],Math.abs(y.U[0])*X+Math.abs(y.N[0])*Z,q,Math.abs(y.U[2])*X+Math.abs(y.N[2])*Z,c,N)};for(const i of de){const y=[],b=Math.max(1,Math.round((i.W-(i.name==="front"?1:1.4))/(i.name==="front"?3:3.3))),z=i.W/b,j=Math.floor(a()*b);for(let c=0;c<b;c++){const N=-i.W/2+z*(c+.5);for(let L=0;L<d;L++){if(i.name==="back"&&(L<d-1||a()<.4)||(i.name==="left"||i.name==="right")&&L===0&&a()<.5)continue;const J=i.name==="front",O=J&&(L===0&&c===j||L>0&&a()<.42),ce=J&&O&&L>0,P=Math.min(O?1.15:1,z*.42),E=L*g+(O?.04:.28*g),I=O?g*.78:g*.56;y.push({u0:N-P/2,u1:N+P/2,y0:E,y1:E+I,u:N,ww:P,wh:I,door:O,bal:ce,fl:L})}}const X=new Set([-i.W/2,i.W/2]);y.forEach(c=>{X.add(c.u0),X.add(c.u1)});const q=[...X].sort((c,N)=>c-N),Z=(c,N,L,J)=>{const O=[L,...ir(h).filter(ce=>ce>L+.001&&ce<J-.001),J];for(let ce=0;ce+1<O.length;ce++){const P=O[ce],E=O[ce+1],I=U(P),ee=U(E);Ee(e,p,[G(i,c,P,0),G(i,N,P,0),G(i,N,E,0),G(i,c,E,0)],i.N,[I,I,ee,ee])}};for(let c=0;c+1<q.length;c++){const N=q[c],L=q[c+1];if(L-N<1e-4)continue;const J=y.filter(ce=>ce.u0<=N+1e-5&&ce.u1>=L-1e-5).sort((ce,P)=>ce.y0-P.y0);let O=0;for(const ce of J)ce.y0>O+1e-4&&Z(N,L,O,ce.y0),O=ce.y1;h>O+1e-4&&Z(N,L,O,h)}for(let c=1;c<d;c++)f(e,i,0,c*g,.05,i.W+.14,.14,.12,be(x,.96));f(e,i,0,h-.12,.12,i.W+.3,.24,.26,x);for(const c of y){const N=U(c.y0+c.wh*.5),L=be(N,.6);Ee(e,p,[G(i,c.u0,c.y0,0),G(i,c.u0,c.y1,0),G(i,c.u0,c.y1,-.3),G(i,c.u0,c.y0,-.3)],i.U,[L,L,be(L,.6),be(L,.6)]),Ee(e,p,[G(i,c.u1,c.y0,0),G(i,c.u1,c.y1,0),G(i,c.u1,c.y1,-.3),G(i,c.u1,c.y0,-.3)],[-i.U[0],0,-i.U[2]],[L,L,be(L,.6),be(L,.6)]),Ee(e,p,[G(i,c.u0,c.y1,0),G(i,c.u1,c.y1,0),G(i,c.u1,c.y1,-.3),G(i,c.u0,c.y1,-.3)],[0,-1,0],be(N,.42)),Ee(e,p,[G(i,c.u0,c.y0,0),G(i,c.u1,c.y0,0),G(i,c.u1,c.y0,-.3),G(i,c.u0,c.y0,-.3)],[0,1,0],be(x,.8)),Ee(e,p,[G(i,c.u0,c.y0,-.3),G(i,c.u1,c.y0,-.3),G(i,c.u1,c.y1,-.3),G(i,c.u0,c.y1,-.3)],i.N,V);const J=-.3+.07,O=.05;f(e,i,c.u,c.y1-O/2,J,c.ww,O,.06,S),f(e,i,c.u,c.y0+O/2,J,c.ww,O,.06,S),f(e,i,c.u0+O/2,(c.y0+c.y1)/2,J,O,c.wh,.06,S),f(e,i,c.u1-O/2,(c.y0+c.y1)/2,J,O,c.wh,.06,S),f(e,i,c.u,(c.y0+c.y1)/2,J,.04,c.wh,.06,S),c.door||f(e,i,c.u,c.y0+c.wh*.62,J,c.ww,.035,.06,S),f(e,i,c.u,c.y0-.05,.13,c.ww+.4,.1,.3,be(x,.95)),f(e,i,c.u,c.y1+.09,.05,c.ww+.32,.17,.14,be(x,.95)),c.door||(f(e,i,c.u0-.08,(c.y0+c.y1)/2,.03,.12,c.wh+.1,.07,be(x,.92)),f(e,i,c.u1+.08,(c.y0+c.y1)/2,.03,.12,c.wh+.1,.07,be(x,.92)));const ce=.82+.2*a(),P=be(_,ce),E=(I,ee,ne,ve,pe)=>{for(let Re=0;Re<5;Re++)f(e,i,I,ne+ve*(Re+.5)/5,pe,ee-.1,.04,.025,be(P,.72),55)};if(a()<.8){const I=c.ww/2+.03;for(const ee of[-1,1]){const ne=c.u+ee*(c.ww/2+.05+I/2);f(e,i,ne,(c.y0+c.y1)/2,.04,I,c.wh,.05,P),E(ne,I,c.y0,c.wh,.075)}}else{const I=c.ww/2;for(const ee of[-1,1]){const ne=c.u+ee*I/2;f(e,i,ne,(c.y0+c.y1)/2,.05,I-.01,c.wh,.05,P),E(ne,I,c.y0,c.wh,.085)}}if(c.bal){const I=c.ww+1,ee=.9,ne=c.fl*g;f(e,i,c.u,ne-.07,ee/2,I,.14,ee,x);for(const pe of[-1,1])f(e,i,c.u+pe*(I/2-.2),ne-.38,.28,.14,.42,.5,be(x,.85));f(e,i,c.u,ne+1,ee-.04,I-.04,.05,.05,C),f(e,i,c.u,ne+.12,ee-.04,I-.04,.04,.05,C);const ve=Math.round(I/.14);for(let pe=0;pe<=ve;pe++)f(e,i,c.u-I/2+.03+(I-.06)*pe/ve,ne+.57,ee-.04,.025,.9,.025,C,51);for(const pe of[-1,1]){const ge=c.u+pe*(I/2-.03);f(e,i,ge,ne+1,ee/2,.05,.05,ee-.04,C),f(e,i,ge,ne+.12,ee/2,.05,.04,ee-.04,C);for(let Re=1;Re<6;Re++)f(e,i,ge,ne+.57,(ee-.04)*Re/6,.025,.9,.025,C,51)}}}}}function fr(e){const t=new Da(2.2),n=new Da(3);return e.forEach(a=>lr(t,n,a)),{plaster:t.geometry(),stone:n.geometry()}}const ur=new URL(["..","public",""].join("/"),import.meta.url).href,Qa=new URL([".","layout.json"].join("/"),import.meta.url).href,Uo=e=>ur+e;matchMedia("(prefers-reduced-motion: reduce)").matches;const ia=matchMedia("(max-width: 720px)").matches||/Mobi|Android/i.test(navigator.userAgent),Ne=360,qe=Math.PI*2/Ne,Je=3.6,Co=1.75,tt=-46,Ta=12,hr=e=>20*Math.sin(qe*e)+6*Math.sin(2*qe*e+.8),Po=e=>20*qe*Math.cos(qe*e)+12*qe*Math.cos(2*qe*e+.8),Ja=e=>2.2*Math.sin(qe*e+1.2),dr=e=>2.2*qe*Math.cos(qe*e+1.2),la=new o.Vector3,zt=new o.Vector3;function vo(e,t,n,a){t.set(hr(e),Ja(e),-e),n.set(Po(e),dr(e),-1).normalize(),a.set(1,0,Po(e)).normalize()}const Do=new o.Vector3;function it(e,t,n,a){vo(e,Do,la,zt);const s=o.MathUtils.clamp(t,-Ta,Ta);return a.copy(Do).addScaledVector(zt,s),a.x+=t-s,a.y+=n,a}function go(e,t=6,n=3){let a=e*9973+1;const s=()=>(a=a*16807%2147483647)/2147483647,l=[];let h=n,w=1,u=0;for(let p=0;p<t;p++){const d=Math.max(1,Math.round(h));l.push([d*qe,d*qe*(.5+s())*(s()<.5?-1:1),s()*6.283,w]),u+=w,h*=1.93,w*=.56}return(p,d)=>{let g=0;for(const[x,C,V,S]of l)g+=S*Math.sin(x*p+C*d+V);return g/u}}const pr=go(1,5,2),en=go(2,6,5),wo=go(3,6,9),tn=go(4,5,4),fa=go(5,4,3);function ho(e,t){if(t<=0)return 0;if(t<=.05)return .14;if(t<=.9)return .14+(t-.05)*.25;const n=t-.9,a=1+.28*pr(e,0);let s=n<7?n*2.1:n<40?14.7+(n-7)*1.15:52.65+(n-40)*.75;s=.35+s*a;const l=Math.min(1,n/2.5);return s+=l*(en(e,t*.6)*5.5+wo(e,t*1.3)*2.2+fa(e*1,t*2.1)*.8)*Math.min(1,.35+n/8),s}function on(e,t){if(t<.3)return 0;const n=(ho(e,t+.8)-ho(e,t-.8))/1.6,a=tn(e,t*.5),s=.6*(1-o.MathUtils.smoothstep(t,1,5)),l=o.MathUtils.smoothstep,h=o.MathUtils.clamp((2.6-n)*.45+a*1.25+-.27+s-.5*l(t,10,34),0,1);return Math.max(h,.95*(1-l(t,1.6,3.6)))*l(t,.3,.55)}const an=e=>15+5*Math.sin(3*qe*e+.3)+3*Math.sin(7*qe*e+2),nn=(e,t)=>wo(e+5,t*.7)*Math.min(1.4,Math.max(0,t-2)*.25),rn=e=>tt-Ja(e);function Ye(e,t){if(t<=1.9)return .1;const n=rn(e),a=an(e),s=(t-1.9)/(a-1.9);let l=s<=1?n*Math.pow(s,1.45):n-(t-a)*1.4;const h=o.MathUtils.smoothstep(l-n,2,12);return l+=h*Math.min(1,(t-1.9)/3)*(en(e+77,t*.5)*2.4+wo(e+31,t)*.9),l}function sn(e,t){const n=Ye(e,t);return o.MathUtils.clamp((n+26)/18+tn(e+50,t*.4)*.7-.05,0,1)}const ua=document.createElement("canvas");ua.className="coast-gl";ua.setAttribute("aria-hidden","true");const Se=new o.WebGLRenderer({canvas:ua,antialias:!0,powerPreference:"high-performance"});Se.outputColorSpace=o.SRGBColorSpace;Se.toneMapping=o.ACESFilmicToneMapping;Se.toneMappingExposure=.95;Se.shadowMap.enabled=!0;Se.shadowMap.type=o.PCFSoftShadowMap;const Ho=[{res:1,grass:1,pom:1,steps:14,msaa:4,shadow:2048,far:360},{res:.88,grass:.8,pom:1,steps:8,msaa:2,shadow:1536,far:280},{res:.75,grass:.55,pom:.7,steps:5,msaa:0,shadow:1024,far:210},{res:.62,grass:.35,pom:0,steps:0,msaa:0,shadow:1024,far:160}];let Dt=Yn.indexOf(Kn(ia));const Tt=Ho[Dt],cn=Math.min(devicePixelRatio,ia?1.3:1.6);Se.setPixelRatio(cn*Tt.res);const Ue=new o.Scene,mr=new o.Color(12899296);Ue.fog=new o.FogExp2(mr,35e-5);const le=new o.PerspectiveCamera(45,1,.05,3e4),et=new o.Vector3(.62,.6,-.5).normalize();{const e=`vec3(${et.x.toFixed(4)}, ${et.y.toFixed(4)}, ${et.z.toFixed(4)})`;o.ShaderChunk.fog_pars_vertex=`#ifdef USE_FOG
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
  #endif`}const bt={zenith:new o.Color(.035,.15,.48),horizon:new o.Color(.46,.62,.8),haze:new o.Color(.78,.8,.82),sun:new o.Color(1,.93,.8)},ln=new o.ShaderMaterial({side:o.BackSide,depthWrite:!1,fog:!1,uniforms:{uZ:{value:bt.zenith},uH:{value:bt.horizon},uHaze:{value:bt.haze},uSunC:{value:bt.sun},uSun:{value:et}},vertexShader:"varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
    }`}),Bo=new o.Mesh(new o.SphereGeometry(2e4,32,16),ln);Bo.frustumCulled=!1;Bo.layers.set(1);Ue.add(Bo);const ct=new Wn({maxFar:Tt.far,cascades:Dt>=2?2:3,mode:"practical",parent:Ue,shadowMapSize:Tt.shadow,lightDirection:et.clone().negate(),lightIntensity:3.4,lightColor:new o.Color(16773596),lightMargin:60,camera:le});ct.fade=!0;ct.lights.forEach(e=>{e.shadow.bias=-25e-5,e.shadow.normalBias=.035});function xo(e){if(!e||e.userData.csm||!e.isMeshStandardMaterial)return;e.userData.csm=!0;const t=e.onBeforeCompile;ct.setupMaterial(e);const n=e.onBeforeCompile;if(e.onBeforeCompile=(a,s)=>{n(a,s),t&&t(a,s)},t){const a=e.customProgramCacheKey;e.customProgramCacheKey=()=>t.toString()+(a?a.call(e):"")}}const fn=new o.HemisphereLight(12375794,9076072,1.25);Ue.add(fn);[fn,...ct.lights].forEach(e=>{e.layers.enable(1),e.target&&e.target.layers.enable(1)});function vr(e,t){Rn=e,Vn=t,Se.setSize(e,t,!1),Ct.setPixelRatio(Se.getPixelRatio()),Ct.setSize(e,t);const n=Se.getPixelRatio();yo.uniforms.uRes.value.set(e*n,t*n),le.aspect=e/t,le.updateProjectionMatrix(),ct.updateFrustums()}const Ze=new o.WebGLRenderTarget(1,1,{type:o.HalfFloatType,samples:Tt.msaa});Ze.depthTexture=new o.DepthTexture(1,1);Ze.depthTexture.type=o.FloatType;const ha=1,Ct=new On(Se,new o.WebGLRenderTarget(1,1,{type:o.HalfFloatType,depthBuffer:!1})),Na=new o.ShaderMaterial({uniforms:{tDiffuse:{value:null},tDepth:{value:null},uInvVP:{value:new o.Matrix4},uPrevVP:{value:new o.Matrix4},uCar:{value:new o.Vector3},uAmt:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
    }`});class gr extends In{constructor(){super(),this.quad=new jn(Na),this.uniforms=Na.uniforms}setSize(t,n){Ze.setSize(t,n)}render(t,n){t.setRenderTarget(Ze);const a=t.getClearAlpha();t.setClearAlpha(0),t.clear(),t.setClearAlpha(a);const s=t.autoClear;t.autoClear=!1;const l=le.near;le.near=10,le.layers.set(ha),le.updateProjectionMatrix();const h=t.shadowMap.autoUpdate;t.shadowMap.autoUpdate=!1,Rt.colorWrite=!1,t.render(Ue,le),Rt.colorWrite=!0,t.shadowMap.autoUpdate=h,t.clearDepth(),le.near=l,le.layers.set(0),le.updateProjectionMatrix(),t.render(Ue,le),t.autoClear=s,this.uniforms.tDiffuse.value=Ze.texture,this.uniforms.tDepth.value=Ze.depthTexture,t.setRenderTarget(this.renderToScreen?null:n),this.quad.render(t)}}const Xt=new gr;Ct.addPass(Xt);const un=new qn(new o.Vector2(256,256),.22,.45,.92);Ct.addPass(un);Ct.addPass(new Xn);const yo=new Gn({uniforms:{tDiffuse:{value:null},uTime:{value:0},uRes:{value:new o.Vector2(1,1)},uFxaa:{value:Tt.msaa===0?1:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
    uniform sampler2D tDiffuse; uniform float uTime; varying vec2 vUv;
    ${$n}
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
    }`});Ct.addPass(yo);const Ro=new o.Matrix4,La=new o.Matrix4;location.search.includes("debug")&&(window.__coast={preload:(...e)=>ga(...e),prepare:(...e)=>r0(...e),setDist(e){Pt=e},setDbgCam(e){fo=e},get placements(){return gt},point:it,seaH:Ye,shoreE:an,ROAD:Je,SEA:tt,L:Ne,frame:vo,setManual:s0,mountainVeg:on,mountainH:ho,seaVeg:sn,THREE:o,renderer:Se,scene:Ue,camera:le,composer:Ct,csm:ct,blurPass:Xt,bloom:un,grade:yo,sceneRT:Ze,get detail(){return st},get TERRAIN_U(){return To},get tick(){return _n}});let St=!1;const Eo=new o.LoadingManager,Ha={progress:null};Eo.onProgress=(e,t,n)=>Ha.progress&&Ha.progress(t/n);const wr=new En(Eo).setDecoderPath(Uo("draco/")),Ba=new Bn(Eo).setDRACOLoader(wr),xr=new o.TextureLoader(Eo),Wo=Se.capabilities.getMaxAnisotropy();function Pe(e,t=!0,n=1){const a=xr.load(Uo(`tex/amalfi/${e}.webp`));return a.wrapS=a.wrapT=o.RepeatWrapping,a.colorSpace=t?o.SRGBColorSpace:o.NoColorSpace,a.anisotropy=Wo,a.repeat.set(n,n),a}const we={rockA:Pe("rock_a"),rockN:Pe("rock_n",!1),rockHR:Pe("rock_hr",!1),grassA:Pe("grass_a"),grassN:Pe("grass_n",!1),grassHR:Pe("grass_hr",!1),asphA:Pe("asph_a",!0,.25),asphN:Pe("asph_n",!1,.25),asphHR:Pe("asph_hr",!1,.25),plastA:Pe("plast_a"),plastN:Pe("plast_n",!1),plastHR:Pe("plast_hr",!1),wallA:Pe("wall_a"),wallN:Pe("wall_n",!1),wallHR:Pe("wall_hr",!1),capA:Pe("cap_a"),capN:Pe("cap_n",!1),capHR:Pe("cap_hr",!1),water:Pe("water_normal",!1)};function hn(e,t,n,a,s){const l=Math.round(Ne/n)+1,h=e.length,w=new Float32Array(l*h*3),u=new Float32Array(l*h*3),p=new Float32Array(l*h*2),d=new Float32Array(l*h),g=new Float32Array(l*h*3),x={p:new o.Vector3,veg:0,tint:[1,1,1]},C=new o.Vector3,V=new o.Vector3,S=new o.Vector3,A=new o.Vector3,_=new o.Vector3,U=new o.Vector3,de=new o.Vector3,G=(y,b,z)=>(t(y,e[b],x),z.copy(x.p),z);for(let y=0;y<l;y++){const b=y*n;let z=0;const j=new o.Vector3;for(let X=0;X<h;X++){const q=y*h+X;t(b,e[X],x),w.set([x.p.x,x.p.y,x.p.z],q*3),X>0&&(z+=x.p.distanceTo(j)),j.copy(x.p),p[q*2]=b/s,p[q*2+1]=z/s,d[q]=x.veg,g.set(x.tint,q*3),G(b+.5,X,C),G(b-.5,X,V),_.subVectors(C,V),G(b,Math.min(h-1,X+1),S),G(b,Math.max(0,X-1),A),U.subVectors(S,A),U.lengthSq()<1e-8&&U.set(0,1,0),de.crossVectors(U,_),de.normalize(),u.set([de.x,de.y,de.z],q*3)}}const f=[];for(let y=0;y<l-1;y++)for(let b=0;b<h-1;b++){const z=y*h+b,j=y*h+b+1,X=(y+1)*h+b,q=(y+1)*h+b+1;f.push(z,j,X,j,q,X)}const i=new o.BufferGeometry;return i.setAttribute("position",new o.BufferAttribute(w,3)),i.setAttribute("normal",new o.BufferAttribute(u,3)),i.setAttribute("uv",new o.BufferAttribute(p,2)),i.setAttribute("aVeg",new o.BufferAttribute(d,1)),i.setAttribute("color",new o.BufferAttribute(g,3)),i.setIndex(f),i.computeBoundingSphere(),i}function dn(e,t,n){const a=fa(e,t*.3),s=o.MathUtils.clamp(a*1.4+.2,0,1);return n[0]=1+s*.04,n[1]=.97-s*.06,n[2]=.93-s*.14,n}function yr(e,t,n){const a=Math.max(0,t-.9),s=a>0?wo(e+11,t*.7)*Math.min(2.4,a*.35):0;it(e,-(Je+t)-s,ho(e,t),n.p),n.veg=on(e,t),dn(e,t,n.tint),t<=.3&&(n.tint[0]=n.tint[1]=n.tint[2]=.72)}function Mr(e,t,n){const a=nn(e,t);if(it(e,Je+t+a,Ye(e,t),n.p),n.veg=sn(e,t),dn(e+40,t,n.tint),t>=1.5){const s=1-.6*Math.exp(-(t-1.55)/.3);n.tint[0]*=s,n.tint[1]*=s,n.tint[2]*=s}}const Ea=[[0,0],[0,.15],[1.2,.15],[1.2,.9],[1.165,.9],[1.165,1],[1.595,1],[1.595,.9],[1.56,.9],[1.56,-2.5]],br={kerb:[0,1],wall:[2,8],cap:[3,4,5,6,7]};function da(e,t){const n=br[e].map(a=>{const s=Ea[a],l=Ea[a+1];return hn(a===1?[0,.012,.025,.04,.055,.075,.12,.17,.22,.27,.32,.37,.42,.47,.52,.57,.62,.7,.8,.9,.96,1]:a===5?[0,.012,.024,.036,.0465,.2,.4,.6,.8,.9535,.964,.976,.988,1]:[0,.06,.14,.26,.42,.62,.8,.9,.96,1],(w,u,p)=>{const d=s[0]+(l[0]-s[0])*u;let g=s[1]+(l[1]-s[1])*u;const x=.06,C=.02;if(a===0)g=(.15-x)*u;else if(a===1&&d<x)g=.15-x+Math.sqrt(Math.max(0,x*x-(x-d)*(x-d)));else if(a===4)g=.9+(1-C-.9)*u;else if(a===6)g=1-C+(.9-(1-C))*u;else if(a===5){const A=Math.min(d-1.165,1.595-d);A<C&&(g=1-C+Math.sqrt(Math.max(0,C*C-(C-A)*(C-A))))}if(it(w,Je+d,g,p.p),p.veg=0,e==="kerb"){vo(w,Do,la,zt);const _=1.165-(Math.max(0,et.x*zt.x+et.z*zt.z)/et.y*.85+.02);p.veg=a===1?1-o.MathUtils.smoothstep(d,_-.02,_+.03):1}const V=A=>Math.exp(-A);let S=1;if(a===0?S=.5+.5*u:a===1?S=(1-.62*V((1.2-d)/.2))*(1-.3*V(d/.07)):a===2?S=(1-.6*V((g-.15)/.13))*(1-.45*V((.9-g)/.05)):a===3?S=.42:a===4?S=.7+.3*u:a===6?S=1-.25*V((1-u)/.2):a===7?S=.55+.45*u:a===8&&(S=(1-.55*V((.9-g)/.1))*(1-.6*V(Math.max(0,g-.1)/.22))),e==="kerb")p.tint=[.8*S,.79*S,.76*S];else if(e==="cap")p.tint=[S,S,S];else{const A=.92+.1*wo(w*3,1)+.06*fa(w*7,2),_=a===2?o.MathUtils.smoothstep(g,.15,.45):o.MathUtils.smoothstep(g,-2.5,-.5),U=.8+.2*_;p.tint=[A*U*S,A*U*S*(a===8?1:.99),A*U*S*(a===8?.94+.06*_:.97)]}},1.5,!1,t)});return Sr(n)}function Sr(e){const t=new o.BufferGeometry;Object.keys(e[0].attributes).forEach(l=>{const h=e[0].attributes[l].itemSize,w=e.reduce((d,g)=>d+g.attributes[l].count,0),u=new Float32Array(w*h);let p=0;e.forEach(d=>{u.set(d.attributes[l].array,p),p+=d.attributes[l].array.length}),t.setAttribute(l,new o.BufferAttribute(u,h))});const a=[];let s=0;return e.forEach(l=>{l.index.array.forEach(h=>a.push(h+s)),s+=l.attributes.position.count}),t.setIndex(a),t.computeBoundingSphere(),t}function Ar(){const e=[-Je,-3,-1.75,-.5,0,.5,1.75,3,Je];return hn(e,(t,n,a)=>{it(t,n,.035*(1-(n/Je)**2),a.p),a.veg=0,a.tint=[1,1,1]},1.5,!1,1)}const po={value:0},zr=`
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
`,To={tRockA:{value:we.rockA},tRockN:{value:we.rockN},tRockHR:{value:we.rockHR},tGrassA:{value:we.grassA},tGrassN:{value:we.grassN},tGrassHR:{value:we.grassHR},uRockRep:{value:2},uGrassRep:{value:4},uPerU:{value:Ne/6},uPom:{value:Tt.pom},uPomSteps:{value:Tt.steps},uSunW:{value:et}},pn={value:new o.Vector2(31,62)};function mn(e=!1){const t=new o.MeshStandardMaterial({map:we.rockA,normalMap:we.rockN,normalScale:new o.Vector2(1.25,1.25),roughness:1,metalness:0,vertexColors:!0,envMapIntensity:.3}),n={value:0},a={value:0};return t.userData.tf=n,t.userData.td=a,e&&(t.defines={TFADE:""}),t.onBeforeCompile=s=>{Object.assign(s.uniforms,To),s.uniforms.uTime=po,s.uniforms.uSea={value:tt},s.uniforms.uTf=n,s.uniforms.uTd=a,s.uniforms.uGF=pn,s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
attribute float aVeg;
attribute float aSun;
varying float vVeg;
varying float vSun;
varying vec3 vWp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vVeg = aVeg;
vSun = aSun;
vWp = (modelMatrix * vec4(transformed, 1.0)).xyz;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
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
        ${zr}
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
        grass = mix(grass, grass * vec3(1.18, 1.5, 0.92) + vec3(0.01, 0.035, 0.0), max(smoothstep(35.0, 200.0, camD), smoothstep(uGF.x * 0.55, uGF.y, camD)));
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
        normal = normalize(tbn * mapN);`)},t}function Cr(){const e=new o.MeshStandardMaterial({map:we.asphA,normalMap:we.asphN,normalScale:new o.Vector2(.9,.9),roughnessMap:we.asphHR,roughness:1,metalness:0,envMapIntensity:.45});return e.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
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
       diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.80, 0.79, 0.74), lines * 0.92);`)},e}function vn(e,t,n,a,s=""){return e.onBeforeCompile=l=>{l.uniforms.tHR={value:t},l.uniforms.uPomDepth={value:n},l.uniforms.uPomDark={value:a},l.uniforms.uSunW={value:et},l.fragmentShader=l.fragmentShader.replace("#include <clipping_planes_pars_fragment>",`#include <clipping_planes_pars_fragment>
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
        normal = normalize(tbn * mapN);`)},e}const Rr=vn(new o.MeshStandardMaterial({map:we.wallA,normalMap:we.wallN,normalScale:new o.Vector2(1.3,1.3),roughnessMap:we.wallHR,roughness:1,vertexColors:!0,envMapIntensity:.35}),we.wallHR,.018,.55),Vr=vn(new o.MeshStandardMaterial({map:we.capA,normalMap:we.capN,roughnessMap:we.capHR,roughness:1,vertexColors:!0,envMapIntensity:.4}),we.capHR,.006,.3,`
        // cut-stone slabs 80 cm long: a joint between each, every slab its own shade
        {
          float sl = vMapUv.x * 2.0, sid = floor(sl), sf = fract(sl);
          float jw = fwidth(sl);
          float joint = 1.0 - smoothstep(0.007, 0.011 + jw, min(sf, 1.0 - sf));
          float shade = 0.9 + 0.2 * fract(sin(sid * 91.7) * 4375.5);
          diffuseColor.rgb *= mix(1.0, 0.28, joint) * shade;
          pAO = min(pAO, 1.0 - 0.6 * joint);
        }`),pa=new o.MeshStandardMaterial({map:we.plastA,normalMap:we.plastN,roughnessMap:we.plastHR,roughness:1,vertexColors:!0,envMapIntensity:.35});pa.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute float aVeg;
varying float vKs;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vKs = aVeg;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying float vKs;`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
      reflectedLight.directDiffuse *= vKs;
      reflectedLight.directSpecular *= vKs;`)};pa.customProgramCacheKey=()=>"kerbShadow";const Fo={...o.UniformsLib.fog,tN:{value:we.water},tShore:{value:null},uTime:po,uL:{value:Ne},uShoreX0:{value:0},uShoreW:{value:1},uSun:{value:et},uSunCol:{value:bt.sun},uDeep:{value:new o.Color(407642)},uShallow:{value:new o.Color(2074018)},uFar:{value:new o.Color(5226708)},uZ:{value:bt.zenith},uH:{value:bt.horizon},uHaze:{value:bt.haze}},Rt=new o.ShaderMaterial({uniforms:Fo,fog:!0,vertexShader:`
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
    }`}),mo=new o.Group;Ue.add(mo);const na=[-2,-1,0,1,2];function Oo(e,t,{cast:n=!0,receive:a=!0}={}){na.forEach(s=>{const l=new o.Mesh(e,t);l.position.z=-s*Ne,l.castShadow=n,l.receiveShadow=a,l.matrixAutoUpdate=!1,l.updateMatrix(),mo.add(l)})}const gn=mn();xo(gn);const _r=Array.from({length:48},()=>{const e=mn(!0);return xo(e),e}),Fr=_r.slice();Oo(Ar(),Cr(),{cast:!1});Oo(da("kerb",2.5),pa);Oo(da("wall",3),Rr);Oo(da("cap",1.6),Vr);(function(){const t=[],n=new o.Vector3;for(let x=0;x<Ne;x+=.5){let C=1.9,V=70;const S=rn(x);for(let A=0;A<22;A++){const _=(C+V)/2;Ye(x,_)>S?C=_:V=_}it(x,Je+C+nn(x,C),S,n),t.push([n.x,n.z])}let a=1/0;t.forEach(([x])=>a=Math.min(a,x));const s=a-10,l=560,h=280,w=360,u=new Uint16Array(h*w*4),p=o.DataUtils.toHalfFloat,d=p(1);for(let x=0;x<w;x++){const C=-((x+.5)/w)*Ne;for(let V=0;V<h;V++){const S=s+(V+.5)/h*l;let A=1e9;for(const[U,de]of t){let G=C-de;G-=Math.round(G/Ne)*Ne;const f=(S-U)*(S-U)+G*G;f<A&&(A=f)}const _=p(Math.min(400,Math.sqrt(A)));u.set([_,_,_,d],(x*h+V)*4)}}const g=new o.DataTexture(u,h,w,o.RGBAFormat,o.HalfFloatType);g.wrapS=o.ClampToEdgeWrapping,g.wrapT=o.RepeatWrapping,g.magFilter=g.minFilter=o.LinearFilter,g.needsUpdate=!0,Fo.tShore.value=g,Fo.uShoreX0.value=s,Fo.uShoreW.value=l})();const Yt=new o.Mesh(new o.PlaneGeometry(16e3,16e3,1,1).rotateX(-Math.PI/2),Rt);Yt.position.y=tt;Yt.layers.enable(ha);Yt.renderOrder=-1;Rt.blending=o.CustomBlending;Rt.blendSrc=o.OneMinusDstAlphaFactor;Rt.blendDst=o.DstAlphaFactor;Rt.blendSrcAlpha=o.OneFactor;Rt.blendDstAlpha=o.OneFactor;Ue.add(Yt);function wn(e){let t=e;return()=>(t=t*16807%2147483647)/2147483647}const gt={house:[]};(function(){const t=wn(1234),n=new o.Vector3;new o.Matrix4;const a=new o.Quaternion,s=new o.Vector3,l=bn(1.4),h=[15849896,15645068,15048586,16051420,15910758,15250338,14257250,15782580,13227714,15983288];for(let w=0;w<3e3&&gt.house.length<14;w++){const u=200+t()*80,p=3+t()*20,d=5.5+t()*4.5,g=4.2+t()*2.2,x=Math.max(Ye(u-d/2,p-g/2),Ye(u,p-g/2),Ye(u+d/2,p-g/2)),C=Math.min(Ye(u-d/2,p+g/2),Ye(u,p+g/2),Ye(u+d/2,p+g/2));if(C<tt+1)continue;const V=x-2,A=(V+3*2.8+1.8<=-1.2&&t()<.5?3:2)*2.8;if(V+A+1.4>-.8||Ye(u,p-g/2-1)>V+A+.6)continue;const _=V-C+1.3;if(_>14)continue;it(u,Je+p,V,n),vo(u,Do,la,zt);const U=Math.atan2(zt.x,zt.z)+(t()-.5)*.16;l(n.x,n.z,d+.8,g+.8,U)&&(a.setFromAxisAngle(new o.Vector3(0,1,0),U),s.set(d,A,g),gt.house.push(new o.Matrix4().compose(n.clone(),a.clone(),s.clone())),(gt.nearSpec||(gt.nearSpec=[])).push({x:n.x,y:n.y,z:n.z,yaw:U,w:d,dep:g,ht:A,plinth:_,seed:w+1,tint:new o.Color(h[Math.floor(t()*h.length)]).toArray()}))}})();const{geo:xn,mat:yn}=rr({aniso:Wo,plastN:we.plastN});{const t=[new o.MeshBasicMaterial({visible:!1}),yn[1]];na.forEach(l=>{const h=new o.InstancedMesh(xn,t,gt.house.length);gt.house.forEach((w,u)=>{h.setMatrixAt(u,w),h.setColorAt(u,new o.Color().fromArray(gt.nearSpec[u].tint))}),h.position.z=-l*Ne,h.castShadow=!0,h.receiveShadow=!1,h.matrixAutoUpdate=!1,h.updateMatrix(),h.computeBoundingSphere(),mo.add(h)});const n=fr(gt.nearSpec||[]),a=new o.MeshStandardMaterial({map:we.plastA,normalMap:we.plastN,roughnessMap:we.plastHR,roughness:1,vertexColors:!0,envMapIntensity:.3}),s=new o.MeshStandardMaterial({map:we.wallA,normalMap:we.wallN,roughnessMap:we.wallHR,roughness:1,vertexColors:!0,envMapIntensity:.25,normalScale:new o.Vector2(1.2,1.2)});na.forEach(l=>{[[n.plaster,a],[n.stone,s]].forEach(([h,w])=>{const u=new o.Mesh(h,w);u.position.z=-l*Ne,u.castShadow=!0,u.receiveShadow=!1,u.matrixAutoUpdate=!1,u.updateMatrix(),mo.add(u)})})}const Mo=new o.Group;Ue.add(Mo);const At=(e,t,n)=>{let a=Math.imul(e|0,374761393)+Math.imul(t|0,668265263)+Math.imul(n|0,144665)|0;return a=Math.imul(a^a>>>13,1274126177),((a^a>>>16)>>>0)/4294967296};function Mt(e,t,n,a=0){const s=Math.floor(e),l=Math.floor(t),h=e-s,w=t-l,u=h*h*(3-2*h),p=w*w*(3-2*w),d=S=>a?(S%a+a)%a:S,g=At(d(s),d(l),n),x=At(d(s+1),d(l),n),C=At(d(s),d(l+1),n),V=At(d(s+1),d(l+1),n);return g+(x-g)*u+(C-g)*p+(g-x-C+V)*u*p}function kr(e,t,n){let a=0,s=.55,l=1;for(let h=0;h<5;h++){let w=1-Math.abs(2*Mt(e*l,t*l,n+h*17)-1);w*=w,a+=w*s,s*=.5,l*=2.03}return a}const Wa=(()=>{const t=w=>{const u=new Uint8Array(262144);for(let d=0;d<256;d++)for(let g=0;g<256;g++){const x=(d*256+g)*4,[C,V,S,A]=w(g,d);u[x]=C*255,u[x+1]=V*255,u[x+2]=S*255,u[x+3]=A*255}const p=new o.DataTexture(u,256,256,o.RGBAFormat);return p.wrapS=p.wrapT=o.RepeatWrapping,p.magFilter=o.LinearFilter,p.minFilter=o.LinearMipmapLinearFilter,p.generateMipmaps=!0,p.anisotropy=Wo,p.needsUpdate=!0,p},s=[];for(let w=0;w<16;w++)for(let u=0;u<16;u++)s.push([(u+.15+At(u,w,3)*.7)*16,(w+.15+At(u,w,4)*.7)*16,4.5+At(u,w,5)*5.5,At(u,w,6)]);const l=t((w,u)=>{const p=.8+.2*(Mt(w/24,u/24,9,10.666666666666666)-.5);let d=null,g=9;const x=Math.floor(w/16),C=Math.floor(u/16);for(let _=-1;_<=1;_++)for(let U=-1;U<=1;U++){const de=(x+U+16)%16,G=(C+_+16)%16,f=s[G*16+de];let i=w-(f[0]+U*0+(x+U<0?-256:x+U>=16?256:0)),y=u-(f[1]+(C+_<0?-256:C+_>=16?256:0));const b=Math.hypot(i,y)/f[2];b<g&&(g=b,d=[f,i,y])}let V=p,S=.35,A=[1,.97,.88];if(d&&g<1){const[_,U,de]=d,G=_[2],f=.72+.4*(-(U+de)/(G*2.6));V=(.5+.2*_[3])*f*(1-.35*g*g),S=.5+.5*Math.sqrt(1-g*g),A=_[3]<.35?[.82,1,.78]:[.92,1,.8]}return[Math.min(1,V*A[0]),Math.min(1,V*A[1]),Math.min(1,V*A[2]),S]}),h=t((w,u)=>{const p=w/256,d=u/256,g=Mt(p*5,d*5,21,5)*1.4,x=.5+.5*Math.sin((d*5+g)*Math.PI*2),C=Mt(p*18,d*2.5,23,18),V=Math.abs(Mt(p*10+g,d*4,25,10)-.5)<.02?.82:1,S=.56+.1*x+.3*(C-.5)+.18*(Mt(p*40,d*14,27,40)-.5),A=Math.min(1,S*V);return[Math.min(1,A*1),Math.min(1,A*.96),Math.min(1,A*.88),.35+.45*x*V+.2*C]});return{forest:l,rock:h}})();function Ur(){const e=new o.MeshStandardMaterial({vertexColors:!0,roughness:1,envMapIntensity:.2});return e.onBeforeCompile=t=>{t.uniforms.tFor={value:Wa.forest},t.uniforms.tRock={value:Wa.rock},t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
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
        }`)},e.customProgramCacheKey=()=>"farRidge",e}function Zt({w:e,d:t,h:n,seg:a=110,seed:s=1,tint:l=9409656,sink:h=!0}){const w=new o.PlaneGeometry(e,t,a,a).rotateX(-Math.PI/2),u=w.attributes.position,p=Math.max(120,Math.min(e,t)/5),d=(U,de)=>{const G=U/(e/2),f=de/(t/2),i=Math.max(0,1-Math.pow(Math.abs(G),2.2))*Math.max(0,1-Math.pow(Math.abs(f),1.6)),y=.3+.95*kr(U/p+s*3.1,de/p+s*1.7,s)+.14*Mt(U/(p*.12),de/(p*.12),s+9);return n*Math.pow(i,.85)*y-(h?25:0)},g=new Float32Array(u.count*3);for(let U=0;U<u.count;U++)u.setY(U,d(u.getX(U),u.getZ(U)));w.computeVertexNormals();const x=w.attributes.normal,C=new o.Color(l),V=new o.Color(8036426),S=new o.Color(10525802),A=new o.Color;for(let U=0;U<u.count;U++){const de=u.getY(U)+(h?25:0),G=o.MathUtils.clamp(de/n,0,1),f=Mt(u.getX(U)/(p*.5),u.getZ(U)/(p*.5),s+31);A.copy(V).lerp(S,f*.55).lerp(C,G*.7),A.multiplyScalar(.82+.3*x.getY(U)),g.set([A.r,A.g,A.b],U*3)}w.setAttribute("color",new o.BufferAttribute(g,3));const _=new o.Mesh(w,Ur());return _.userData.hAt=d,_}const bo=Zt({w:1500,d:900,h:330,seed:3});bo.position.set(520,tt,-1700);bo.rotation.y=.5;const So=Zt({w:1800,d:1100,h:420,seed:7});So.position.set(1250,tt,-3600);So.rotation.y=.3;const Io=Zt({w:1400,d:900,h:300,seed:13});Io.position.set(520,tt,1900);Io.rotation.y=-.4;const Mn=Zt({w:1600,d:9e3,h:900,seg:170,seed:21,tint:9080184});Mn.position.set(-1100,tt,-1e3);const jo=Zt({w:1800,d:700,h:380,seed:33,tint:10133664});jo.position.set(5200,tt,-5200);jo.rotation.y=.9;Mo.add(bo,So,Io,Mn,jo);[[1700,-2e3,70],[1830,-2080,45],[1600,-2140,30]].forEach(([e,t,n],a)=>{const s=Zt({w:n*4,d:n*3,h:n,seg:28,seed:50+a,tint:10262146});s.position.set(e,tt,t),Mo.add(s)});const Pr=new o.SphereGeometry(1,20,10,0,Math.PI*2,0,Math.PI/2),Dr=new o.MeshStandardMaterial({roughness:.28,metalness:0,envMapIntensity:.9}),Oa=[14857778,4165482,3104670,14263863,5937786],Ia=[16051420,16183266,15849896,15645068,15048586,15910758,15250338,14257250,15782580,15983288,15722194,15181692];function bn(e){const t=[];return(n,a,s,l,h)=>{const w=Math.cos(h),u=Math.sin(h),p={x:n,z:a,ux:[w,-u],uz:[u,w],hw:s/2+.42+e/2,hd:l/2+.42+e/2};for(const d of t){const g=d.x-p.x,x=d.z-p.z;if(g*g+x*x>(p.hw+p.hd+d.hw+d.hd)**2)continue;let C=!1;for(const V of[p.ux,p.uz,d.ux,d.uz]){const S=p.hw*Math.abs(p.ux[0]*V[0]+p.ux[1]*V[1])+p.hd*Math.abs(p.uz[0]*V[0]+p.uz[1]*V[1]),A=d.hw*Math.abs(d.ux[0]*V[0]+d.ux[1]*V[1])+d.hd*Math.abs(d.uz[0]*V[0]+d.uz[1]*V[1]);if(Math.abs(g*V[0]+x*V[1])>S+A){C=!0;break}}if(!C)return!1}return t.push(p),!0}}function Qt(e,{n:t,cx:n,cz:a,rx:s,rz:l,maxH:h=175,seed:w,size:u=1}){const p=bn(.3),d=wn(w),g=e.userData.hAt,x=[],C=[],V=[],S=[],A=new o.Quaternion,_=new o.Vector3(0,1,0),U=(P,E)=>[(g(P+4,E)-g(P-4,E))/8,(g(P,E+4)-g(P,E-4))/8],[de,G]=U(n,a),f=Math.hypot(de,G)||1,i=-de/f,y=-G/f,b=-y,z=i,j=Math.atan2(i,y),X=13*u,q=11.5*u,Z=Math.ceil(s*1.6/X),c=Math.ceil(l*1.6/q),N=new Set,L=[];for(let P=-Z;P<=Z;P++)for(let E=-c;E<=c;E++)L.push([P,E,d()]);L.sort((P,E)=>Math.hypot(P[0]*X/s,P[1]*q/l)+P[2]*.55-(Math.hypot(E[0]*X/s,E[1]*q/l)+E[2]*.55));const J=(P,E,I,ee)=>{let ne=1/0,ve=-1/0;for(const[pe,ge]of[[-I,-ee],[I,-ee],[-I,ee],[I,ee],[0,0]]){const Re=g(P+b*pe+i*ge,E+z*pe+y*ge);ne=Math.min(ne,Re),ve=Math.max(ve,Re)}return[ne,ve]};let O=0;for(const[P,E]of L){if(O>=t)break;if(N.has(P+","+E))continue;const I=d()<.025&&!N.has(P+1+","+E)&&!N.has(P+","+(E+1))&&!N.has(P+1+","+(E+1)),ee=I?P+.5:P,ne=I?E+.5:E,ve=n+b*(ee*X+E%2*X*.3)+i*ne*q+(d()-.5)*1.2,pe=a+z*(ee*X+E%2*X*.3)+y*ne*q+(d()-.5)*1.2,ge=g(ve,pe);if(ge<5||ge>h)continue;const[Re,De]=U(ve,pe);if(Math.hypot(Re,De)>1.3)continue;const He=j+(d()-.5)*.08;if(A.setFromAxisAngle(_,He),I){const to=15+d()*5;if(!p(ve,pe,12,18,He))continue;const[oo,Ao]=J(ve,pe,12/2,18/2),xt=Ao+to;x.push(new o.Matrix4().compose(new o.Vector3(ve,oo-1.5,pe),A.clone(),new o.Vector3(12,xt-oo+1.5,18))),C.push(new o.Color(16183266)),V.push(new o.Matrix4().compose(new o.Vector3(ve,xt,pe),A.clone(),new o.Vector3(5,6.5,5)));const _t=new o.Color(Oa[Math.floor(d()*Oa.length)]);S.push(_t);const Ie=ve+b*9.5-i*5,ut=pe+z*9.5-y*5,[Et]=J(Ie,ut,1.8,1.8);x.push(new o.Matrix4().compose(new o.Vector3(Ie,Et-1.5,ut),A.clone(),new o.Vector3(3.6,xt+14-Et,3.6))),C.push(new o.Color(15786692)),V.push(new o.Matrix4().compose(new o.Vector3(Ie,xt+12.5,ut),A.clone(),new o.Vector3(1.9,3.2,1.9))),S.push(_t),[[0,0],[1,0],[0,1],[1,1]].forEach(([ao,no])=>N.add(P+ao+","+(E+no))),O+=4;continue}if(N.add(P+","+E),d()<.16+.5*o.MathUtils.clamp((ge-50)/(h-50),0,1))continue;const ft=2+(d()<.45?1:0)+(d()<.12?1:0),Vt=X*(.62+d()*.3),Le=q*(.6+d()*.3);if(!p(ve,pe,Vt,Le,He))continue;const[Jt,eo]=J(ve,pe,Vt/2,Le/2),Xo=eo+ft*3.2+.6;x.push(new o.Matrix4().compose(new o.Vector3(ve,Jt-1.5,pe),A.clone(),new o.Vector3(Vt,Xo-Jt+1.5,Le))),C.push(new o.Color(Ia[Math.floor(d()*Ia.length)]).multiplyScalar(.92+d()*.12)),O++}const ce=new o.InstancedMesh(xn,yn,x.length);if(x.forEach((P,E)=>{ce.setMatrixAt(E,P),ce.setColorAt(E,C[E])}),ce.receiveShadow=!0,e.add(ce),V.length){const P=new o.InstancedMesh(Pr,Dr,V.length);V.forEach((E,I)=>{P.setMatrixAt(I,E),P.setColorAt(I,S[I])}),e.add(P)}}Qt(bo,{n:430,cx:-350,cz:270,rx:170,rz:140,seed:77});Qt(bo,{n:150,cx:-560,cz:-60,rx:80,rz:160,seed:78,size:.9});Qt(So,{n:360,cx:-660,cz:220,rx:190,rz:210,seed:79});Qt(So,{n:120,cx:-500,cz:-300,rx:120,rz:120,seed:80,size:.9});Qt(Io,{n:260,cx:-470,cz:-160,rx:150,rz:150,seed:81});Qt(jo,{n:140,cx:-500,cz:80,rx:200,rz:120,seed:82,size:1.2});Mo.traverse(e=>e.layers.set(ha));const Tr=new o.PMREMGenerator(Se);(function(){const t=new o.Scene,n=new o.Mesh(new o.SphereGeometry(5e3,32,16),ln);t.add(n);const a=new o.Mesh(new o.PlaneGeometry(2e4,2e4).rotateX(-Math.PI/2),new o.MeshBasicMaterial({color:new o.Color(.02,.09,.15)}));a.position.y=-40;const s=new o.Mesh(new o.BoxGeometry(20,300,4e3),new o.MeshBasicMaterial({color:new o.Color(.28,.27,.22)}));s.position.set(-40,100,0);const l=new o.Mesh(new o.PlaneGeometry(14,4e3).rotateX(-Math.PI/2),new o.MeshBasicMaterial({color:new o.Color(.05,.05,.05)}));l.position.y=-1,t.add(a,s,l);const h=Tr.fromScene(t,.01,.1,2e4);Ue.environment=h.texture})();let Nt=null;const Nr={sf90:"Ferrari SF90",svj:"Lamborghini Aventador SVJ",mclaren765:"McLaren 765LT",gt3rs:"Porsche 911 GT3 RS",f40:"Ferrari F40"},Vo={},Lr={mclaren765:[0,-.03,.42],gt3rs:[0,-.05,.02],sf90:[0,-.06,.62],f40:[0,-.05,.5]},Hr=new o.MeshBasicMaterial({colorWrite:!1,depthWrite:!1}),Lt=new o.Group;Ue.add(Lt);let Ce=null;function Br(e){const a=document.createElement("canvas");a.width=128,a.height=256;const s=a.getContext("2d"),l=(w,u,p,d,g)=>{s.save(),s.translate(w,u),s.scale(p,d);const x=s.createRadialGradient(0,0,0,0,0,1);x.addColorStop(0,`rgba(0,0,0,${g})`),x.addColorStop(.5,`rgba(0,0,0,${g*.5})`),x.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=x,s.beginPath(),s.arc(0,0,1,0,Math.PI*2),s.fill(),s.restore()};l(128/2,256/2,128*.5,256*.5,.5),l(128/2,256/2,128*.34,256*.4,.62),e.forEach(([w,u])=>l(w*128,u*256,128*.16,256*.085,.7));const h=new o.CanvasTexture(a);return h.colorSpace=o.SRGBColorSpace,h}const $t=new o.Mesh(new o.PlaneGeometry(1,1).rotateX(-Math.PI/2),new o.MeshBasicMaterial({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));$t.renderOrder=1;Lt.add($t);const uo={uCarInv:{value:new o.Matrix4},uWh:{value:[new o.Vector3,new o.Vector3,new o.Vector3,new o.Vector3]},uWR:{value:.34},uCarY:{value:new o.Vector2(0,1.2)}};function Er(e){if(!e||e.userData.carAO||!e.isMeshStandardMaterial)return;e.userData.carAO=!0;const t=e.onBeforeCompile;e.onBeforeCompile=(a,s)=>{t&&t(a,s),Object.assign(a.uniforms,uo),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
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
        }`)};const n=e.customProgramCacheKey;e.customProgramCacheKey=()=>"carAO"+(n?n.call(e):"")}async function Wr(e){if(Vo[e])return Vo[e];const[t,n]=await Promise.all([Ba.loadAsync(Uo(`models/${e}.glb`)),Ba.loadAsync(Uo(`models/${e}.lod2.glb`))]),a=t.scene,s=Nt.paint_materials[e],l=[],h={};a.traverse(f=>{const i=/^wheel_(FL|FR|RL|RR)$/.exec(f.name);if(i&&!h[i[1]]&&(h[i[1]]=f),!f.isMesh)return;f.castShadow=!0,f.receiveShadow=!0;const b=(Array.isArray(f.material)?f.material:[f.material]).map(z=>{if(z.envMapIntensity=1.1,z.transmission>0&&(z.transmission=0,z.transparent=!0,z.opacity=.25),z.transparent&&(z.depthWrite=!1),z.name===s){let j=l.find(X=>X.userData.src===z);return j||(j=new o.MeshPhysicalMaterial,o.MeshStandardMaterial.prototype.copy.call(j,z),j.clearcoat=1,j.clearcoatRoughness=.06,j.envMapIntensity=1.25,j.vertexColors=!1,j.map=null,j.userData.src=z,l.push(j)),j}return z});f.material=Array.isArray(f.material)?b:b[0]});const w=new o.Box3().setFromObject(a);let u=0;a.traverse(f=>{if(!f.isMesh||/^wheel_/.test(f.name))return;const i=f.geometry.attributes.position,y=new o.Vector3;f.updateWorldMatrix(!0,!1);for(let b=0;b<i.count;b+=5)y.fromBufferAttribute(i,b).applyMatrix4(f.matrixWorld),Math.abs(y.z)<1.1&&Math.abs(y.x)<.4&&(u=Math.max(u,y.y))});let p=0,d=0;a.traverse(f=>{if(!f.isMesh||/^wheel_/.test(f.name))return;const i=f.geometry.attributes.position,y=new o.Vector3;f.updateWorldMatrix(!0,!1);for(let b=0;b<i.count;b+=7)y.fromBufferAttribute(i,b).applyMatrix4(f.matrixWorld),Math.abs(y.z)<1.1&&Math.abs(y.x)<.4&&y.y>u-.03&&(p+=y.z,d++)}),p=d?p/d:0;const g=Lr[e]||[0,0,0],x=new o.Vector3(.37+g[0],u-.17+g[1],p-.12+g[2]),C=[];a.traverse(f=>{f.isMesh&&(Array.isArray(f.material)?f.material:[f.material]).forEach(i=>{i.transparent&&/glass|window/i.test(i.name)&&!C.find(y=>y.m===i)&&C.push({m:i,o:i.opacity})})});const V=h.FL?new o.Box3().setFromObject(h.FL).getSize(new o.Vector3).y/2:.34,S=h.FL&&h.RL?Math.abs(h.FL.position.z-h.RL.position.z):2.6,A=new Map;a.traverse(f=>{f.isMesh&&!Array.isArray(f.material)&&A.set(f.material.name,f.material)}),location.search.includes("noub")||ka(a,{textured:!0,paintName:s});const _=n.scene;ka(_,{textured:!1,lookup:A,paintName:s});const U=[];_.traverse(f=>{if(!f.isMesh)return;if(f.name==="uber:glass"){U.push(f);return}f.material=Hr,f.castShadow=!0,f.receiveShadow=!1;const i=f.geometry.attributes.position,y=f.geometry.attributes.normal;for(let b=0;b<i.count;b++)i.setXYZ(b,i.getX(b)-y.getX(b)*.06,i.getY(b)-y.getY(b)*.06,i.getZ(b)-y.getZ(b)*.06);i.needsUpdate=!0,f.geometry.computeBoundingSphere()}),U.forEach(f=>f.parent.remove(f)),a.add(_);const de=[];_.traverse(f=>{f.isMesh&&de.push(f)}),a.traverse(f=>{f.isMesh&&(_.getObjectById(f.id)||(f.castShadow=!1,f.receiveShadow=!0),_.getObjectById(f.id)||[].concat(f.material).forEach(i=>{Er(i),xo(i)}))});const G=["FL","FR","RL","RR"].map(f=>h[f]?new o.Box3().setFromObject(h[f]).getCenter(new o.Vector3):new o.Vector3(0,V,99));return Vo[e]={key:e,group:a,wheels:h,paintMats:l,eye:x,radius:V,wheelbase:S,box:w,glass:C,aoWheels:G,hitMeshes:de},Vo[e]}async function Or(e){const t=await Wr(e);Ce&&Lt.remove(Ce.group),Ce=t,Lt.add(t.group),t.aoWheels.forEach((n,a)=>uo.uWh.value[a].copy(n)),uo.uWR.value=t.radius,uo.uCarY.value.set(t.box.min.y,t.box.max.y);{const n=t.box.getSize(new o.Vector3),a=t.box.getCenter(new o.Vector3),s=n.x*1.55,l=n.z*1.3;if(!t.contact){const h=["FL","FR","RL","RR"].filter(w=>t.wheels[w]).map(w=>{const u=t.wheels[w];return[(u.position.x-a.x)/s+.5,.5+(u.position.z-a.z)/l*1]});t.contact=Br(h)}$t.material.map=t.contact,$t.material.needsUpdate=!0,$t.scale.set(s,1,l),$t.position.set(a.x,t.box.min.y+.012,a.z)}}let Qe=1,ma=55,Gt=ma/3.6,Pt=40;const wt=new o.Vector3,rt=new o.Vector3,Zo=new o.Vector3,No=new o.Vector3,Go=new o.Vector3(0,0,-1),ja=new o.Matrix4,Qo=new o.Vector3,Jo=new o.Vector3;function Sn(){return(Pt%Ne+Ne)%Ne}function va(e){const t=ma/3.6;Gt+=(t-Gt)*(1-Math.exp(-e*.8)),Pt+=Qe*Gt*e;const n=Sn(),a=Ce?Ce.wheelbase:2.6;it(n+Qe*a/2,Co,.035*(1-(Co/Je)**2),Qo),it(n-Qe*a/2,Co,.035*(1-(Co/Je)**2),Jo),wt.addVectors(Qo,Jo).multiplyScalar(.5),rt.subVectors(Qo,Jo).normalize(),Zo.crossVectors(rt,new o.Vector3(0,1,0)).normalize(),No.crossVectors(Zo,rt).normalize();const s=(Po(n+4)-Po(n-4))/8,l=Qe*o.MathUtils.clamp(-s*Gt*Gt*.0016,-.035,.035),h=Zo.clone().negate();ja.makeBasis(h,No,rt),Lt.position.copy(wt),Lt.quaternion.setFromRotationMatrix(ja),Ce&&(Ce.group.rotation.z=l,Ce.group.updateWorldMatrix(!0,!1),uo.uCarInv.value.copy(Ce.group.matrixWorld).invert()),Go.lerp(rt,1-Math.exp(-e*2.2)).normalize(),Mo.position.set(wt.x,0,wt.z)}function Ir(){Yt.position.x=le.position.x,Yt.position.z=le.position.z,Bo.position.copy(le.position)}const jr=new o.Vector3,Gr=new o.Vector3;function Oe(e,t,n=!1){const a=n?Go:rt,s=jr.crossVectors(a,new o.Vector3(0,1,0)).normalize(),l=Gr.crossVectors(s,a).normalize();return t.copy(wt).addScaledVector(s,e[0]*Qe).addScaledVector(l,e[1]).addScaledVector(a,e[2])}const yt=new o.Vector3,Ut=new o.Vector3;let ke=null;const ra=new o.Vector3,An=new o.Vector3;let zn=45;function qr(){const e=Ce?Ce.eye:new o.Vector3(.37,1,-.3);return[-e.x*Qe,e.y,e.z]}const sa=new o.PointLight(16774374,0,2.6,2);Lt.add(sa);function qo(e){Ce&&(Ce.glass.forEach(({m:t,o:n})=>t.opacity=e?Math.min(n,.1):n),sa.intensity=e?.9:0,sa.position.set(0,Ce.eye.y-.3,Ce.eye.z+.45))}const ea=new o.Vector3,Ga=new o.Vector3,_o=new o.Vector3,Xr=new o.Vector3(0,1,0);function qa(e){return ea.crossVectors(rt,Xr).normalize(),Ga.crossVectors(ea,rt).normalize(),_o.subVectors(e,wt),[_o.dot(ea)*Qe,_o.dot(Ga),_o.dot(rt)]}const $r=21,Yr=(e,t=6)=>Math.log1p(Math.exp(t*e))/t;function Kr(e,t,n){const a=Math.PI/2+e/$r*Math.PI*2,s=Math.sin(a),l=5.05+.75*Math.tanh(s*2.5);return Oe([s*l,1.5+1.7*Yr(s+.2),Math.cos(a)*6.2],t),Oe([0,.6,0],n),44}const Zr=["drone","chase","cockpit","wheel","aerial","roadside"],Qr={cockpit:.01,wheel:.02};let Kt={name:"drone",t:0},Ke=null;const ko=[["drone",12],["wheel",7],["chase",8],["aerial",10],["roadside",0],["cockpit",8]];function Jr(e,t,n){const a=Kt;switch(a.t+=e,a.name){case"chase":return Oe([Math.sin(a.t*.31)*.45,1.6,-7.4],t,!0),Oe([0,.75,4],n,!0),50;case"cockpit":{const s=qr(),l=Math.sin(a.t*1.9)*.004+Math.sin(a.t*.7)*.003;return Oe([s[0],s[1]+l,s[2]],t),Oe([s[0]*.55,s[1]-.17,s[2]+14],n),66}case"wheel":return Oe([1.55,.34,2.9],t),Oe([.85,.32,-.7],n),46;case"aerial":{const s=Math.sin(a.t/30*Math.PI*2);return Oe([17+5*s,24+2*Math.sin(a.t*.17),-26+7*s],t),Oe([-1,0,13],n),40}case"roadside":return(a.anchor===void 0||Qe*(Pt-a.anchor)>30)&&(a.anchor=Pt+Qe*(70+Math.random()*30),a.passes=(a.passes||0)+1,ke=null,St=!1),it(a.anchor-(Pt-Sn()),-4.05,1.05,t),n.copy(wt).addScaledVector(No,.55),o.MathUtils.clamp(9+t.distanceTo(wt)*.5,14,48);default:return Kr(a.t,t,n)}}function ca(e,t){const n=Kt.name;Kt={name:e,t:0},le.near=Qr[e]||.05,le.updateProjectionMatrix(),qo(e==="cockpit"),t==="blend"&&n!=="roadside"&&e!=="roadside"?ke={fromL:qa(ra),lookL:qa(An),fov:zn,t:0,dur:1.6,local:!0}:(ke=null,St=!1)}function M0(e){if(!Ge){if(e==="auto"){Ke={i:0,t:0},ca(ko[0][0],"cut");return}Zr.includes(e)&&(Ke=null,ca(e,"blend"))}}function e0(e){Ke.t+=e;const[t,n]=ko[Ke.i];(t==="roadside"?(Kt.passes||0)>=2:Ke.t>n)&&(Ke.i=(Ke.i+1)%ko.length,Ke.t=0,ca(ko[Ke.i][0],"cut"))}let fo=null,Ge=null;const Lo=e=>[-Qe*e[0],e[1],e[2]];function t0(e){const t=(n,a,s)=>{n[a]!==s&&(n[a]=s,(a==="map"||a==="vertexColors")&&(n.needsUpdate=!0))};if(e&&Nt.paints[e]){const n=Nt.paints[e];Ce.paintMats.forEach(a=>{t(a,"map",null),t(a,"vertexColors",!1),a.color.setRGB(...n.color,o.LinearSRGBColorSpace),a.metalness=n.metal,a.roughness=n.rough}),Ce.paint=e}else Ce.paintMats.forEach(n=>{const a=n.userData.src;t(n,"map",a.map),t(n,"vertexColors",a.vertexColors),n.color.copy(a.color),n.metalness=a.metalness,n.roughness=a.roughness}),Ce.paint=null}const ta=()=>new Promise(e=>requestAnimationFrame(()=>e()));function o0(e){const t=new Set,n=a=>{a&&a.isTexture&&!a.isRenderTargetTexture&&t.add(a)};return e.traverse(a=>{[].concat(a.material||[]).forEach(s=>{Object.values(s).forEach(n),s.uniforms&&Object.values(s.uniforms).forEach(l=>l&&n(l.value))})}),Ue.environment&&n(Ue.environment),[...t]}async function Cn(e=2,t=!1){const n=o0(Ue);for(let l=0;l<n.length;l++)Se.initTexture(n[l]),l%3===2&&await ta();const a=Se.getRenderTarget();Se.setRenderTarget(Ze);const s=Se.compileAsync(Ue,le);Se.setRenderTarget(a),await s,t&&(a0(),await ta());for(let l=0;l<e;l++)n0(),await ta()}function a0(){const e=[];Ue.traverse(n=>{n.frustumCulled&&(n.isMesh||n.isPoints)&&(n.frustumCulled=!1,e.push(n))}),st&&st.showAll(),Se.setRenderTarget(Ze);const t=Se.autoClear;Se.autoClear=!0,le.layers.enableAll(),Se.render(Ue,le),le.layers.set(0),Se.autoClear=t,Se.setRenderTarget(null),e.forEach(n=>n.frustumCulled=!0),st&&(st.endShowAll(),st.update(le.position))}function n0(){const e=Ge;Ge=null,_n(1/60,!0),Ge=e,St=!1}let Xa=null,oa=Promise.resolve();function ga(e,t=null,n=1){const a=`${e}|${t}|${n}`;return oa=oa.then(async()=>{Xa!==a&&(Nt||(Nt=await fetch(Qa).then(s=>s.json())),await Fn,await Or(e),t0(t),Qe=n,va(0),Go.copy(rt),await Cn(1),Xa=a)}).catch(s=>console.error(s)),oa}async function r0(e,t,n){return await ga(e,t,n),Qe=n,Pt=40+Math.random()*Ne,Gt=ma/3.6,va(0),Go.copy(rt),Kt={name:"drone",t:0},Ke=null,ke=null,qo(!0),St=!1,{eye:Ce.eye.clone(),box:Ce.box.clone(),enter:$a(Ce,1),exit:$a(Ce,-1)}}function $a(e,t){const n=t>0?"openL":"openR";if(e[n])return e[n];const a=e.group;a.updateWorldMatrix(!0,!0);const s=e.eye,l=.85,h=s.y-.5,w=.03,u=31,p=s.z-1.1,d=.04,g=56,x=new Uint8Array(u*g),C=new o.Matrix4().copy(a.matrixWorld).invert(),V=new o.Matrix4,S=new o.Vector3,A=new o.Vector3,_=new o.Vector3;for(const f of e.hitMeshes){f.updateWorldMatrix(!0,!1),V.multiplyMatrices(C,f.matrixWorld);const i=f.geometry.attributes.position,y=f.geometry.index,b=y?y.count:i.count;for(let z=0;z+2<b;z+=3){const j=y?y.getX(z):z,X=y?y.getX(z+1):z+1,q=y?y.getX(z+2):z+2;if(S.fromBufferAttribute(i,j).applyMatrix4(V),A.fromBufferAttribute(i,X).applyMatrix4(V),_.fromBufferAttribute(i,q).applyMatrix4(V),Math.max(S.x*t,A.x*t,_.x*t)<l)continue;const Z=Math.min(S.y,A.y,_.y),c=Math.max(S.y,A.y,_.y),N=Math.min(S.z,A.z,_.z),L=Math.max(S.z,A.z,_.z),J=Math.max(0,Math.floor((Z-h)/w)),O=Math.min(u-1,Math.ceil((c-h)/w)),ce=Math.max(0,Math.floor((N-p)/d)),P=Math.min(g-1,Math.ceil((L-p)/d));if(J>O||ce>P)continue;const E=(A.z-_.z)*(S.y-_.y)+(_.y-A.y)*(S.z-_.z);for(let I=J;I<=O;I++){const ee=h+I*w;for(let ne=ce;ne<=P;ne++){const ve=p+ne*d;if(Math.abs(E)<1e-9){x[I*g+ne]=1;continue}const pe=((A.z-_.z)*(ee-_.y)+(_.y-A.y)*(ve-_.z))/E,ge=((_.z-S.z)*(ee-_.y)+(S.y-_.y)*(ve-_.z))/E,Re=1-pe-ge;pe>=-.02&&ge>=-.02&&Re>=-.02&&(x[I*g+ne]=1)}}}}const U=[];for(let f=0;f<u;f++)for(let i=0;i<g;i++)x[f*g+i]&&U.push([h+f*w,p+i*d]);let de=null,G=-1e9;for(let f=0;f<u;f++)for(let i=0;i<g;i++){if(x[f*g+i])continue;const y=h+f*w,b=p+i*d;let z=.3;for(const[X,q]of U){const Z=Math.hypot(y-X,b-q);Z<z&&(z=Z)}const j=Math.min(z,.2)*4-Math.abs(y-s.y)*.5-Math.abs(b-s.z)*.25;j>G&&(G=j,de={y,z:b,clear:z,blocked:U.length})}return e[n]=de||{y:s.y,z:s.z,clear:0}}function s0(e,t,n){Ge={pos:e,look:t,fov:n},le.near=.01,le.updateProjectionMatrix(),qo(!0)}function b0(){const e=Ge;Ge=null,qo(!1),Kt={name:"drone",t:0},Ke=null,le.near=.05,le.updateProjectionMatrix(),ke={fromL:Lo(e.pos),lookL:Lo(e.look),fov:e.fov,t:0,dur:3.6,local:!0}}let Ya=0,qt=0,aa=0,Rn=1,Vn=1;function c0(e){aa++,!(aa<90||Dt>=Ho.length-1)&&(qt=e>1/48?qt+e:Math.max(0,qt-e*.5),qt>1.2&&(Dt++,qt=0,aa=0,i0()))}function i0(){const e=Ho[Dt];Se.setPixelRatio(cn*e.res),vr(Rn,Vn),st&&st.setScale(e.grass),To.uPom.value=e.pom,To.uPomSteps.value=e.steps,Ze.samples!==e.msaa&&(Ze.samples=e.msaa,Ze.dispose()),yo.uniforms.uFxaa.value=e.msaa===0?1:0,ct.maxFar=e.far,ct.lights.forEach(t=>{t.shadow.mapSize.x!==e.shadow&&(t.shadow.mapSize.set(e.shadow,e.shadow),t.shadow.map&&(t.shadow.map.dispose(),t.shadow.map=null))}),ct.updateFrustums()}function _n(e,t=!0){po.value+=e,va(e);let n;if(Ge?(Oe(Lo(Ge.pos),yt),Oe(Lo(Ge.look),Ut),n=Ge.fov):(Ke&&e0(e),n=Jr(e,yt,Ut)),ke&&!Ge){ke.local&&(Oe(ke.fromL,ke.from||(ke.from=new o.Vector3)),Oe(ke.lookL,ke.look||(ke.look=new o.Vector3))),ke.t+=e;const s=Math.min(1,ke.t/ke.dur),l=s*s*s*(s*(s*6-15)+10);yt.lerpVectors(ke.from,yt,l),Ut.lerpVectors(ke.look,Ut,l),n=ke.fov+(n-ke.fov)*l,s>=1&&(ke=null)}fo&&(yt.set(...fo.p),Ut.set(...fo.l),n=fo.fov);const a=!Ge&&le.aspect<.9?Math.min(80,n*(1+(.9-le.aspect)*.9)):n;if(le.position.copy(yt),le.lookAt(Ut),(Math.abs(le.fov-a)>.01||le.near!==Ya)&&(le.fov=a,le.updateProjectionMatrix(),Ya=le.near,ct.updateFrustums()),yt.distanceToSquared(ra)>900&&(St=!1),ra.copy(yt),An.copy(Ut),zn=n,!t){St=!1,qt=0;return}st&&st.update(le.position),c0(e),Ir(),le.updateMatrixWorld(),ct.update(),Ro.multiplyMatrices(le.projectionMatrix,le.matrixWorldInverse),Xt.uniforms.uInvVP.value.copy(Ro).invert(),Xt.uniforms.uPrevVP.value.copy(St?La:Ro),Xt.uniforms.uAmt.value=e>0?o.MathUtils.clamp(1/120/e,0,1.5):0,Xt.uniforms.uCar.value.copy(wt).addScaledVector(No,.6),La.copy(Ro),St=!0,yo.uniforms.uTime.value=po.value%100,Ct.render(e)}const S0=Nr;let st=null;const Fn=Zn({L:Ne,SEA:tt,ROAD:Je,point:it,frame:vo,mountainH:ho,seaH:Ye,mountainFn:yr,seaFn:Mr,isMobile:ia,world:mo,csmify:xo,timeU:po,terrainMat:gn,grassFadeU:pn,tFadeFree:Fr,aniso:Wo,SUN:et,densMul:[1,.7,.45,.3][Dt]}).then(e=>{st=e,e.setScale(Ho[Dt].grass)});Ue.traverse(e=>{e.material&&[].concat(e.material).forEach(xo)});Ue.traverse(e=>{e.isLight&&e.layers.enableAll()});async function A0(e,t,n){Nt||(Nt=await fetch(Qa).then(a=>a.json())),await Fn,await ga(e,t,n),await Cn(2,!0)}export{Zr as cameras,ua as canvas,Ha as hooks,S0 as names,ga as preload,r0 as prepare,b0 as releaseToOrbit,M0 as setCamera,s0 as setManual,vr as setSize,_n as tick,A0 as warm};
