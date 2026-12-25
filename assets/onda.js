/* Línea de voz de «Que escuche a su yo del futuro». Recta en silencio; cuando habla, la luz nace al centro y viaja a las orillas.
   Se dibuja con WebGL2 a partir del volumen real de cada audio (campo onda de voces.js), sin permisos ni micrófono.
   Sin WebGL2 o con movimiento reducido queda la línea recta de CSS. */
window.FUTURO_ONDA=function(c,quieta){
  var N=36, g=!quieta&&c.getContext('webgl2',{alpha:true,premultipliedAlpha:true,antialias:false,powerPreference:'low-power'});
  if(!g) return null;
  var vs='#version 300 es\nin vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
  var fs='#version 300 es\nprecision highp float;uniform vec2 R;uniform float T,Q,G,B;uniform vec3 H['+N+'];out vec4 o;'+
  'vec3 en(float u){float a=sqrt(u*u+.02)-.1414;float x=clamp(a,0.,1.)*'+(N-1)+'.;int i=int(x);int j=min(i+1,'+(N-1)+');return mix(H[i],H[j],x-float(i));}'+
  'float w(float u){float s=max(0.,1.-u*u);return s*s;}'+
  'float f(float u,float k,vec3 e,float r){return w(u)*(e.x*.50*sin(u*3.1*r+T*1.35+k*1.5)*(.42+.58*abs(k))+e.y*.24*sin(u*7.6*r-T*2.1+k*2.3)+e.z*.075*sin(u*21.*r+T*4.4+k*3.7));}'+
  'vec3 pal(float x){vec3 a=vec3(.10,.80,1.),b=vec3(.20,.38,1.),c=vec3(.52,.32,1.),d=vec3(1.,.34,.66);x=clamp(x,0.,1.)*3.;return x<1.?mix(a,b,x):x<2.?mix(b,c,x-1.):mix(c,d,x-2.);}'+
  'void main(){vec2 q=gl_FragCoord.xy/R*2.-1.;float u=q.x,hp=R.y*.5/Q,r=min(1.,.52+R.x/Q/2400.);vec3 e=en(u);float a=clamp(e.x*.62+e.y*.42+e.z*.14,0.,1.),W=w(u);'+
  'vec3 col=vec3(0.);float de=3./R.x;'+
  'for(int i=0;i<7;i++){float k=float(i-3)/3.,y=f(u,k,e,r),y2=f(u+de,k,en(u+de),r);float m=(y2-y)*R.y/(de*R.x);float h=abs(q.y-y)*hp,d=h/sqrt(1.+m*m);'+
  'float cen=i==3?1.:0.,pe=mix(smoothstep(.02,.34,a)*(.62-.26*abs(k)),1.,cen);float th=mix(.55,.95,cen)+a*.35;'+
  'float core=smoothstep(th+.9,th-.35,d);float halo=(3.2+9.*a)/(h+5.)*.20*exp(-h/(16.+50.*a));'+
  'vec3 cc=pal(u*.40+.5+k*.13);col+=pe*(cc*halo*(.55+1.3*a)+mix(cc,vec3(1.),.35+.45*cen*(.5+a))*core*(.55+.6*a));}'+
  /* aura */
  'float s=.16+.62*a;col+=pal(u*.42+.52)*(exp(-q.y*q.y/(s*s))*W*a*a*.52+exp(-q.y*q.y/(s*s*.16))*W*a*.16);'+
  /* destello que recorre la línea en silencio */
  'float gl=exp(-pow((u-G)/.10,2.))*B;col+=vec3(.75,.85,1.)*gl*(exp(-pow(q.y*hp/1.6,2.))*.8+exp(-abs(q.y)*hp/9.)*.22);'+
  'float x=abs(u);col*=smoothstep(1.,.62,x)*smoothstep(1.,.66,abs(q.y));'+
  'float n=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453);col=1.-exp(-col*1.25);col+=(n-.5)/200.*step(.004,max(col.r,col.b));col=max(col,0.);o=vec4(col,max(col.r,max(col.g,col.b)));}';
  function sh(t,s){var x=g.createShader(t);g.shaderSource(x,s);g.compileShader(x);if(!g.getShaderParameter(x,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(x));return x}
  var P=g.createProgram(); try{g.attachShader(P,sh(g.VERTEX_SHADER,vs));g.attachShader(P,sh(g.FRAGMENT_SHADER,fs));g.linkProgram(P)}catch(z){console.warn(z);return null}
  g.useProgram(P);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);var l=g.getAttribLocation(P,'p');g.enableVertexAttribArray(l);g.vertexAttribPointer(l,2,g.FLOAT,false,0,0);
  var U={};['R','T','Q','G','B','H'].forEach(function(n){U[n]=g.getUniformLocation(P,n)});
  var q=1, H=new Float32Array(N*3), T=0, gana=0, ant=0, reloj=0, datos={}, brillo=1, ciclo=0, lento=0;
  function talla(){q=Math.min(2,devicePixelRatio||1)*(lento>40?.6:1);var w=Math.round(c.clientWidth*q),h=Math.round(c.clientHeight*q);if(c.width!==w||c.height!==h){c.width=w;c.height=h;g.viewport(0,0,w,h)}}
  function lee(s){if(!datos[s]){var a=new Float32Array(s.length);for(var i=0;i<s.length;i++)a[i]=parseInt(s[i],36)/35;datos[s]=a}return datos[s]}
  addEventListener('resize',talla); talla(); c.parentNode.classList.add('viva');
  c.addEventListener('webglcontextlost',function(){c.parentNode.classList.remove('viva')});
  /* o = datos del audio, t = segundo exacto, suena = si está sonando. Regresa cuánto se mueve */
  return function(o,t,suena){
    var ya=performance.now(), dt=Math.min(.05,(ya-ant)/1000||.016); if(ant&&ya-ant>26&&ya-ant<200)lento++;else if(lento>0&&lento<40)lento-=.2; ant=ya; if(lento>40)talla();
    /* reloj propio, corregido poco a poco con el del audio: sin saltos aunque el navegador avise tarde */
    if(!suena||Math.abs(t-reloj)>.22) reloj=t; else reloj+=dt+(t-reloj-dt)*.08;
    gana+=((suena?1:0)-gana)*(1-Math.exp(-dt/(suena?.10:.22))); if(!suena&&gana<.004) gana=0;
    var a=lee(o), m=0;
    for(var i=0;i<N;i++){var x=(reloj-i*.0103)*40, k=Math.floor(x), z=x-k; for(var b=0;b<3;b++){var j=k*3+b, v=k<0?0:(a[j]||0)*(1-z)+(a[j+3]||0)*z; v*=gana*(1-i/N*.18); H[i*3+b]=v; m=Math.max(m,v)}}
    T+=dt*(1.5+m*1.6); ciclo+=dt/3.6; if(ciclo>1.25) ciclo=0; brillo+=((suena?0:1)-brillo)*(1-Math.exp(-dt/.4));
    var u=ciclo<1?ciclo*ciclo*(3-2*ciclo)*2.4-1.2:9;
    g.uniform2f(U.R,c.width,c.height);g.uniform1f(U.T,T);g.uniform1f(U.Q,q);g.uniform1f(U.G,u);g.uniform1f(U.B,brillo);g.uniform3fv(U.H,H);
    g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT);g.drawArrays(g.TRIANGLES,0,3); return m }
};
