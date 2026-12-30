const ge=`
vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1.0/6.0,1.0/3.0); const vec4 D=vec4(0.0,0.5,1.0,2.0);
  vec3 i=floor(v+dot(v,C.yyy)); vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz); vec3 l=1.0-g; vec3 i1=min(g.xyz,l.zxy); vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx; vec3 x2=x0-i2+C.yyy; vec3 x3=x0-D.yyy;
  i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
  float n_=0.142857142857; vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.0*floor(p*ns.z*ns.z); vec4 x_=floor(j*ns.z); vec4 y_=floor(j-7.0*x_);
  vec4 x=x_*ns.x+ns.yyyy; vec4 y=y_*ns.x+ns.yyyy; vec4 h=1.0-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy); vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.0+1.0; vec4 s1=floor(b1)*2.0+1.0; vec4 sh=-step(h,vec4(0.0));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy; vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x); vec3 p1=vec3(a0.zw,h.y); vec3 p2=vec3(a1.xy,h.z); vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
  vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0); m=m*m;
  return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}
uniform vec4 uPeaks[4]; // x, y, sigma, height
float field(vec2 p, float t){
  float z = 0.0, amp = 1.0, f = 0.38;
  for (int o = 0; o < 3; o++) { z += amp * snoise(vec3(p * f, t * 0.08 + float(o) * 7.1)); amp *= 0.42; f *= 2.3; }
  for (int k = 0; k < 4; k++) { vec2 d = p - uPeaks[k].xy; z += uPeaks[k].w * exp(-dot(d,d) / (2.0 * uPeaks[k].z * uPeaks[k].z)); }
  return z;
}`,Pe=(()=>{const t=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],o=new Uint8Array(256);for(let f=0;f<256;f++)o[f]=f;let i=1337;for(let f=255;f>0;f--){i=i*16807%2147483647;const r=i%(f+1);[o[f],o[r]]=[o[r],o[f]]}const n=new Uint8Array(512),a=new Uint8Array(512);for(let f=0;f<512;f++)n[f]=o[f&255],a[f]=n[f]%12;const c=1/3,s=1/6;return(f,r,l)=>{const x=(f+r+l)*c,u=Math.floor(f+x),_=Math.floor(r+x),M=Math.floor(l+x),U=(u+_+M)*s,A=f-(u-U),g=r-(_-U),v=l-(M-U);let b,w,P,S,F,z;A>=g?g>=v?(b=1,w=0,P=0,S=1,F=1,z=0):A>=v?(b=1,w=0,P=0,S=1,F=0,z=1):(b=0,w=0,P=1,S=1,F=0,z=1):g<v?(b=0,w=0,P=1,S=0,F=1,z=1):A<v?(b=0,w=1,P=0,S=0,F=1,z=1):(b=0,w=1,P=0,S=1,F=1,z=0);const G=A-b+s,X=g-w+s,J=v-P+s,$=A-S+2*s,K=g-F+2*s,Q=v-z+2*s,ee=A-1+3*s,te=g-1+3*s,oe=v-1+3*s,N=u&255,V=_&255,O=M&255;let T=0,D=.6-A*A-g*g-v*v;if(D>0){const m=t[a[N+n[V+n[O]]]];D*=D,T+=D*D*(m[0]*A+m[1]*g+m[2]*v)}let B=.6-G*G-X*X-J*J;if(B>0){const m=t[a[N+b+n[V+w+n[O+P]]]];B*=B,T+=B*B*(m[0]*G+m[1]*X+m[2]*J)}let I=.6-$*$-K*K-Q*Q;if(I>0){const m=t[a[N+S+n[V+F+n[O+z]]]];I*=I,T+=I*I*(m[0]*$+m[1]*K+m[2]*Q)}let C=.6-ee*ee-te*te-oe*oe;if(C>0){const m=t[a[N+1+n[V+1+n[O+1]]]];C*=C,T+=C*C*(m[0]*ee+m[1]*te+m[2]*oe)}return 32*T}})(),Se=[{ax:2.2,ay:1.4,fx:.05,fy:.031,ph:0,sigma:1.9,h:1.6},{ax:1.8,ay:2.3,fx:.037,fy:.046,ph:2.1,sigma:1.5,h:1.2},{ax:2.6,ay:1,fx:.024,fy:.058,ph:4,sigma:2.2,h:1},{ax:1.2,ay:2.6,fx:.061,fy:.027,ph:1.3,sigma:1.4,h:-1.1}];function Ae(t){return Se.map(o=>[o.ax*Math.sin(o.fx*t+o.ph),o.ay*Math.cos(o.fy*t+o.ph),o.sigma,o.h])}function re(t,o,i,n){let a=0,c=1,s=.38;for(let f=0;f<3;f++)a+=c*Pe(t*s,o*s,i*.08+f*7.1),c*=.42,s*=2.3;for(const[f,r,l,x]of n){const u=t-f,_=o-r;a+=x*Math.exp(-(u*u+_*_)/(2*l*l))}return a}const ie=t=>[1,3,5].map(o=>parseInt(t.slice(o,o+2),16)/255),Y={drift:1,lo:ie("#294d75"),hi:ie("#8cc9f0"),col:ie("#ffa126")},p=document.getElementById("hero-canvas"),e=p&&p.getContext("webgl2",{antialias:!0,alpha:!1,powerPreference:"high-performance"}),Fe=matchMedia("(prefers-reduced-motion: reduce)").matches,ze={A:{grid:220,particles:48,trail:160,dpr:Math.min(devicePixelRatio,2)},B:{grid:90,particles:20,trail:80,dpr:1},C:{grid:140,particles:32,trail:120,dpr:Math.min(devicePixelRatio,2),still:!0}};function Ee(){return Fe?"C":/Mobi|Android/i.test(navigator.userAgent)||(navigator.hardwareConcurrency||8)<=4?"B":"A"}const Le=`#version 300 es
precision highp float;
in vec2 aPos; uniform mat4 uVP; uniform float uT; uniform float uSize; uniform float uZScale;
out float vDepth; out float vZ;
${ge}
void main(){
  float z = field(aPos, uT) * uZScale;
  vec4 w = vec4(aPos.x, z, aPos.y, 1.0);
  gl_Position = uVP * w; vDepth = gl_Position.w; vZ = z / uZScale;
  gl_PointSize = uSize * clamp(14.0 / gl_Position.w, 0.35, 1.8);
}`,Me=`#version 300 es
precision highp float;
in float vDepth; in float vZ; uniform float uAlpha; uniform int uPoint; uniform vec3 uLo; uniform vec3 uHi; out vec4 o;
void main(){
  if (uPoint == 1) { vec2 d = gl_PointCoord - 0.5; if (dot(d,d) > 0.25) discard; }
  float fog = smoothstep(30.0, 9.0, vDepth);
  vec3 col = mix(uLo, uHi, smoothstep(-1.0, 1.8, vZ));
  o = vec4(col, uAlpha * fog);
}`,Ue=`#version 300 es
precision highp float;
in vec2 aPos; in float aAge; uniform mat4 uVP; uniform float uT; uniform float uZScale;
uniform int uMode; // 0 = line, 1 = head point, 2 = dots along the trail
out float vAge; out float vDepth;
${ge}
void main(){
  float z = field(aPos, uT) * uZScale + 0.06;
  gl_Position = uVP * vec4(aPos.x, z, aPos.y, 1.0);
  vAge = aAge; vDepth = gl_Position.w;
  float head = clamp(70.0 / gl_Position.w, 2.5, 8.0);
  float dot_ = clamp(46.0 / gl_Position.w, 1.8, 5.5) * (1.0 - aAge * 0.6);
  gl_PointSize = uMode == 1 ? head : dot_;
}`,Te=`#version 300 es
precision highp float; precision highp int;
in float vAge; in float vDepth; uniform int uMode; uniform vec3 uCol; out vec4 o;
void main(){
  if (uMode != 0) { vec2 d = gl_PointCoord - 0.5; if (dot(d,d) > 0.25) discard; }
  float fog = smoothstep(30.0, 9.0, vDepth);
  vec3 amber = uCol, hot = mix(uCol, vec3(1.0), 0.72);
  vec3 col = uMode == 1 ? hot : mix(hot, amber, clamp(vAge * 2.5, 0.0, 1.0));
  float a = uMode == 1 ? 1.0 : (1.0 - vAge) * (uMode == 2 ? 1.0 : 0.8);
  o = vec4(col, a * fog);
}`;function le(t,o){const i=e.createShader(t);if(e.shaderSource(i,o),e.compileShader(i),!e.getShaderParameter(i,e.COMPILE_STATUS))throw new Error(e.getShaderInfoLog(i));return i}function ue(t,o){const i=e.createProgram();if(e.attachShader(i,le(e.VERTEX_SHADER,t)),e.attachShader(i,le(e.FRAGMENT_SHADER,o)),e.linkProgram(i),!e.getProgramParameter(i,e.LINK_STATUS))throw new Error(e.getProgramInfoLog(i));return i}function De(t,o,i,n){const a=1/Math.tan(t/2),c=1/(i-n);return new Float32Array([a/o,0,0,0,0,a,0,0,0,0,(n+i)*c,-1,0,0,2*n*i*c,0])}function Be(t,o,i){const n=de(Ce(t,o)),a=de(me(i,n)),c=me(n,a);return new Float32Array([a[0],c[0],n[0],0,a[1],c[1],n[1],0,a[2],c[2],n[2],0,-ne(a,t),-ne(c,t),-ne(n,t),1])}function Ie(t,o){const i=new Float32Array(16);for(let n=0;n<4;n++)for(let a=0;a<4;a++){let c=0;for(let s=0;s<4;s++)c+=t[s*4+a]*o[n*4+s];i[n*4+a]=c}return i}const Ce=(t,o)=>[t[0]-o[0],t[1]-o[1],t[2]-o[2]],ne=(t,o)=>t[0]*o[0]+t[1]*o[1]+t[2]*o[2],me=(t,o)=>[t[1]*o[2]-t[2]*o[1],t[2]*o[0]-t[0]*o[2],t[0]*o[1]-t[1]*o[0]],de=t=>{const o=Math.hypot(...t);return[t[0]/o,t[1]/o,t[2]/o]},L=7,he=.85;let h,d,y,ae,ve,ye,be,se,H,q,Z=[],R=0,ke=performance.now(),j=[0,0],ce=0,pe=0,fe=!1,W=!0;function Ne(t){const o=new Float32Array(t*t*2);let i=0;for(let c=0;c<t;c++)for(let s=0;s<t;s++)o[i++]=(s/(t-1)-.5)*2*L,o[i++]=(c/(t-1)-.5)*2*L;const n=[];for(let c=0;c<t;c++)for(let s=0;s<t;s++)s<t-1&&n.push(c*t+s,c*t+s+1),c<t-1&&n.push(c*t+s,(c+1)*t+s);ae=e.createVertexArray(),e.bindVertexArray(ae);const a=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,a),e.bufferData(e.ARRAY_BUFFER,o,e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),ve=e.createBuffer(),e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,ve),e.bufferData(e.ELEMENT_ARRAY_BUFFER,new Uint32Array(n),e.STATIC_DRAW),ye=n.length,be=t*t,e.bindVertexArray(null)}function we(t){t.x=(Math.random()-.5)*2*L*.9,t.y=(Math.random()-.5)*2*L*.9,t.vx=0,t.vy=0,t.stall=0,t.life=0,t.hist=[],t.m=[0,0],t.v=[0,0],t.step=0}function Ve(t){Z=[];for(let o=0;o<t;o++){const i={};we(i),i.life=Math.random()*400,Z.push(i)}}function Re(t,o,i){for(const r of Z){const l=re(r.x,r.y,t,o),x=(re(r.x+.02,r.y,t,o)-l)/.02,u=(re(r.x,r.y+.02,t,o)-l)/.02;r.step++,r.m[0]=.93*r.m[0]+(1-.93)*x,r.m[1]=.93*r.m[1]+(1-.93)*u,r.v[0]=.98*r.v[0]+(1-.98)*x*x,r.v[1]=.98*r.v[1]+(1-.98)*u*u;const _=r.m[0]/(1-Math.pow(.93,r.step)),M=r.m[1]/(1-Math.pow(.93,r.step)),U=r.v[0]/(1-Math.pow(.98,r.step)),A=r.v[1]/(1-Math.pow(.98,r.step)),g=.06*_/(Math.sqrt(U)+1e-6),v=.06*M/(Math.sqrt(A)+1e-6);r.x+=g,r.y+=v,r.life++;const b=Math.hypot(g,v);r.stall=b<.004?r.stall+1:0,r.life%2===0&&(r.hist.push(r.x,r.y),r.hist.length>i*2&&r.hist.splice(0,2)),(Math.abs(r.x)>L||Math.abs(r.y)>L||r.stall>50||r.life>800)&&(r.hist.length>0&&r.hist.splice(0,r.hist.length),we(r))}}function _e(){const t=p.clientWidth||innerWidth,o=p.clientHeight||innerHeight;p.width=t*h.dpr,p.height=o*h.dpr,e.viewport(0,0,p.width,p.height)}function Oe(t){cancelAnimationFrame(R),h=Object.assign({},ze[t]),_e(),d=d||ue(Le,Me),y=y||ue(Ue,Te),Ne(h.grid),Ve(h.particles),se=e.createVertexArray(),e.bindVertexArray(se),H=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,H),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),q=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,q),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,1,e.FLOAT,!1,0,0),e.bindVertexArray(null),e.enable(e.BLEND),e.blendFunc(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA),e.disable(e.DEPTH_TEST);const o=Ae(ce);for(let i=0;i<h.trail;i++)Re(0,o,h.trail);R=requestAnimationFrame(k)}function k(t){const o=h.still?0:(t-ke)/1e3;ce+=Math.max(0,o-pe)*Y.drift,pe=o;const i=Ae(ce);h.still||Re(o,i,h.trail);const n=p.width/p.height,a=h.still?0:o*.03,c=[Math.sin(a+j[0]*.15)*12.5,5.2+j[1]*.8,Math.cos(a+j[0]*.15)*12.5],s=Ie(De(.85,n,.1,60),Be(c,[0,-.4,0],[0,1,0]));e.clearColor(.027,.039,.059,1),e.clear(e.COLOR_BUFFER_BIT),e.useProgram(d),e.uniformMatrix4fv(e.getUniformLocation(d,"uVP"),!1,s),e.uniform1f(e.getUniformLocation(d,"uT"),o),e.uniform1f(e.getUniformLocation(d,"uZScale"),he),e.uniform4fv(e.getUniformLocation(d,"uPeaks"),new Float32Array(i.flat())),e.uniform3fv(e.getUniformLocation(d,"uLo"),Y.lo),e.uniform3fv(e.getUniformLocation(d,"uHi"),Y.hi),e.bindVertexArray(ae),e.uniform1i(e.getUniformLocation(d,"uPoint"),0),e.uniform1f(e.getUniformLocation(d,"uAlpha"),.22),e.drawElements(e.LINES,ye,e.UNSIGNED_INT,0),e.uniform1i(e.getUniformLocation(d,"uPoint"),1),e.uniform1f(e.getUniformLocation(d,"uAlpha"),.6),e.uniform1f(e.getUniformLocation(d,"uSize"),1.5*h.dpr),e.drawArrays(e.POINTS,0,be),e.useProgram(y),e.blendFunc(e.SRC_ALPHA,e.ONE),e.uniformMatrix4fv(e.getUniformLocation(y,"uVP"),!1,s),e.uniform1f(e.getUniformLocation(y,"uT"),o),e.uniform1f(e.getUniformLocation(y,"uZScale"),he),e.uniform4fv(e.getUniformLocation(y,"uPeaks"),new Float32Array(i.flat())),e.uniform3fv(e.getUniformLocation(y,"uCol"),Y.col),e.bindVertexArray(se);const f=[];for(const r of Z){const l=r.hist.length/2;if(l<2)continue;const x=new Float32Array(l);for(let u=0;u<l;u++)x[u]=1-u/(l-1);e.bindBuffer(e.ARRAY_BUFFER,H),e.bufferData(e.ARRAY_BUFFER,new Float32Array(r.hist),e.DYNAMIC_DRAW),e.bindBuffer(e.ARRAY_BUFFER,q),e.bufferData(e.ARRAY_BUFFER,x,e.DYNAMIC_DRAW),e.uniform1i(e.getUniformLocation(y,"uMode"),0),e.drawArrays(e.LINE_STRIP,0,l),e.uniform1i(e.getUniformLocation(y,"uMode"),2),e.drawArrays(e.POINTS,0,l),f.push(r.hist[r.hist.length-2],r.hist[r.hist.length-1])}e.bindBuffer(e.ARRAY_BUFFER,H),e.bufferData(e.ARRAY_BUFFER,new Float32Array(f),e.DYNAMIC_DRAW),e.bindBuffer(e.ARRAY_BUFFER,q),e.bufferData(e.ARRAY_BUFFER,new Float32Array(f.length/2),e.DYNAMIC_DRAW),e.uniform1i(e.getUniformLocation(y,"uMode"),1),e.drawArrays(e.POINTS,0,f.length/2),e.bindVertexArray(null),e.blendFunc(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA),!h.still&&!fe&&W&&!document.hidden&&(R=requestAnimationFrame(k))}window.__bench=(t=60)=>{fe=!0,cancelAnimationFrame(R);const o=new Uint8Array(4),i=performance.now();for(let a=0;a<t;a++)k(i+a*16.7),e.readPixels(0,0,1,1,e.RGBA,e.UNSIGNED_BYTE,o);const n=(performance.now()-i)/t;return fe=!1,R=requestAnimationFrame(k),n};function xe(){!h.still&&W&&!document.hidden&&(cancelAnimationFrame(R),R=requestAnimationFrame(k))}e?(addEventListener("resize",()=>{_e()}),addEventListener("pointermove",t=>{j=[(t.clientX/innerWidth-.5)*2,(t.clientY/innerHeight-.5)*2]}),document.addEventListener("visibilitychange",()=>{document.hidden?cancelAnimationFrame(R):xe()}),new IntersectionObserver(([t])=>{W=t.isIntersecting,W?xe():cancelAnimationFrame(R)},{threshold:.01}).observe(p),Oe(Ee())):p&&(p.style.background="radial-gradient(ellipse at 50% 70%, #11233a, #070a0f 70%)");const E=document.querySelector("form.enquiry");if(E){const t=E.querySelector(".status"),o=E.querySelector("button"),i=(n,a)=>{t.textContent=n,t.classList.toggle("fault",a)};E.addEventListener("submit",async n=>{n.preventDefault(),o.disabled=!0,i("Sending…",!1);try{const c=await(await fetch(E.action,{method:"POST",body:new URLSearchParams(new FormData(E))})).json();if(!c.ok)throw new Error(c.error);E.reset(),i("Thank you. We read every message and answer by email.",!1)}catch(a){i(a.message&&!a.message.includes("JSON")?a.message:"Your message did not go through. Send an email instead.",!0)}finally{o.disabled=!1}})}
