/* La atmósfera no sale de la foto: se dibuja con una fórmula ajustada a ella, para que no tenga píxeles ni franjas. Se recalcula con tierra.py. */
/* La Tierra girando (WebGL, sin librerías). Toma la foto fija, la proyecta sobre la esfera que se ve en ella y la mueve:
   la superficie se desliza, pasan nubes, titilan las ciudades y una luz recorre el horizonte.
   Si no hay WebGL o la persona pidió menos movimiento, se queda la foto. Solo dibuja mientras se ve en pantalla. */
(function(){
  if(matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  // centro y radio de la esfera, medidos en cada foto (en anchos de imagen)
  var G={h:{src:'assets/tierra-h.webp',c:[0.502, 1.4756],r:1.4253,p:1296/4096,a:0.075,A:[0.018, 0.065],K:[0.0365, 0.1414, 0.211, -0.3791, -1.0878, -0.8559, 0.0271, -0.0116, -0.0032, 0.0308, 0.2968, 0.0272]},
    v:{src:'assets/tierra-v.webp',c:[0.5031, 1.3485],r:1.2495,p:1088/1536,a:0.13,A:[0.006, 0.065],K:[0.0376, 0.0948, 0.1546, -0.1696, 0.053, 0.2708, 0.0748, 0.122, 0.1838, -0.1808, -0.4049, -0.6275]}};
  var VS='attribute vec2 a;varying vec2 u;void main(){u=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}';
  var FS='precision highp float;varying vec2 u;uniform sampler2D f;uniform vec2 c;uniform float r,p,t,g;uniform vec3 K[4];uniform vec2 A;'+
  'float ru(vec2 q){return fract(52.9829189*fract(dot(q,vec2(.06711056,.00583715))));}'+
  'float h(vec3 q){q=fract(q*.3183099+.1);q*=17.;return fract(q.x*q.y*q.z*(q.x+q.y+q.z));}'+
  'float n(vec3 x){vec3 i=floor(x),w=fract(x);w=w*w*(3.-2.*w);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),w.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),w.x),w.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),w.x),mix(h(i+vec3(0,1,1)),h(i+1.),w.x),w.y),w.z);}'+
  'float b(vec3 q){return .5*n(q)+.27*n(q*2.1+3.1)+.15*n(q*4.3+7.7)+.08*n(q*8.9+1.3);}'+
  'void main(){vec2 x=vec2(u.x,u.y*p),d=(x-c)/r;float l=length(d);vec3 o=texture2D(f,u).rgb;'+
  'if(l<1.){float z=sqrt(1.-l*l),ca=cos(g),sa=sin(g);vec3 q=vec3(d,z),m=vec3(ca*q.x-sa*q.z,q.y,sa*q.x+ca*q.z);vec2 s=(m.xy*r+c);vec3 k=texture2D(f,vec2(s.x,s.y/p)).rgb;'+
  'float w=smoothstep(.0,.13,z);k=mix(o,k,w);'+
  'float ci=smoothstep(.06,.26,k.r-k.b)*smoothstep(.3,.8,k.r);k+=k*ci*(.55*n(vec3(s*230.,t*1.1))-.12);'+
  'float e=t*.011;vec3 y=vec3(cos(e)*q.x-sin(e)*q.z,q.y,sin(e)*q.x+cos(e)*q.z);float v=smoothstep(.53,.76,b(y*vec3(9.,17.,9.)+vec3(0.,0.,t*.012)));'+
  'float lu=.10+.42*smoothstep(.62,.0,z);k=mix(k,k*.75+vec3(.62,.72,.92)*lu,v*.62*w);o=k;}'+
  'float an=atan(d.x,-d.y),X=max(0.,l-1.),e0=exp(-X/A.x),e1=exp(-X/A.y);vec3 at=vec3(.0118,.0157,.0275)+max(vec3(0.),(K[0]+K[1]*an*an)*e0+(K[2]+K[3]*an*an)*e1);o=mix(o,at,smoothstep(-.0015,.0025,l-1.));float ps=mod(t*.05,1.6)-.8;float br=exp(-pow((an-ps)/.13,2.));float bo=exp(-pow((l-1.)/.010,2.)),ha=exp(-max(0.,l-1.)/.035)*step(1.,l);'+
  'o+=vec3(.55,.78,1.)*br*(bo*.75+ha*.20);gl_FragColor=vec4(o+(ru(gl_FragCoord.xy)-.5)/255.*1.6,1.);}';
  function crea(caja){
    var ancho=matchMedia(caja.dataset.mundo), cv=document.createElement('canvas'), gl=cv.getContext('webgl',{alpha:false,antialias:false,powerPreference:'low-power'});
    if(!gl) return;
    function sh(k,s){var o=gl.createShader(k);gl.shaderSource(o,s);gl.compileShader(o);return o}
    var pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,VS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);
    if(!gl.getProgramParameter(pr,gl.LINK_STATUS)) return;
    gl.useProgram(pr);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
    var a=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
    var U={};['c','r','p','t','g','K','A'].forEach(function(k){U[k]=gl.getUniformLocation(pr,k)});
    var tx=gl.createTexture(),cual='',lista=false,ve=false,pide=0,t=0,antes=0,escala=1,lentos=0,cuenta=0;
    function carga(){
      var k=ancho.matches?'h':'v'; if(k===cual) return; cual=k; lista=false; cv.style.opacity=0;
      var im=new Image(); im.onload=function(){ if(k!==cual) return;
        gl.bindTexture(gl.TEXTURE_2D,tx);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,im);
        [[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]].forEach(function(q){gl.texParameteri(gl.TEXTURE_2D,q[0],q[1])});
        gl.uniform2f(U.c,G[k].c[0],G[k].c[1]);gl.uniform1f(U.r,G[k].r);gl.uniform1f(U.p,G[k].p);gl.uniform3fv(U.K,G[k].K);gl.uniform2fv(U.A,G[k].A); lista=true; mide(); anda();
        requestAnimationFrame(function(){cv.style.opacity=1}) }; im.src=G[k].src;
    }
    function mide(){var q=Math.min(devicePixelRatio||1,2)*escala,w=Math.min(3840,Math.round(caja.clientWidth*q)),h=Math.round(w*G[cual].p);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h;gl.viewport(0,0,w,h)}}
    function cuadro(ms){
      pide=0; if(!ve||!lista) return; var dt=antes?Math.min(50,ms-antes):16; antes=ms; t+=dt/1000;
      // si el equipo no alcanza 45 cuadros por segundo, baja la resolución en vez de trabarse
      cuenta++; if(cuenta>20&&dt>22) lentos++; if(cuenta>=80){if(lentos>28&&escala>.5){escala*=.75;mide()}cuenta=20;lentos=0}
      gl.uniform1f(U.t,t); gl.uniform1f(U.g,-G[cual].a*Math.cos(t*Math.PI*2/64)); gl.drawArrays(gl.TRIANGLES,0,3); anda();
    }
    function anda(){if(!pide&&ve&&lista)pide=requestAnimationFrame(cuadro)}
    cv.setAttribute('aria-hidden','true'); caja.appendChild(cv);
    cv.addEventListener('webglcontextlost',function(e){e.preventDefault();lista=false;cv.style.display='none'});
    new IntersectionObserver(function(es){ve=es[es.length-1].isIntersecting;antes=0;if(ve&&!cual)carga();anda()},{rootMargin:'120px'}).observe(caja);
    addEventListener('resize',function(){if(cual){carga();if(lista)mide()}});
  }
  function todo(){[].forEach.call(document.querySelectorAll('[data-mundo]'),crea)}
  if(document.readyState==='complete') todo(); else addEventListener('load',todo);
})();
