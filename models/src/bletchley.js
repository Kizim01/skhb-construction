// Source of assets/bletchley.js. Rebuild: npm i three@0.170 esbuild, then
// npx esbuild models/src/bletchley.js --bundle --minify --format=esm --outfile=assets/bletchley.js
// models/bletchley-park.bin is a gzipped, delta-coded mesh; geometry() below shows the layout.
import {WebGLRenderer,Scene,PerspectiveCamera,BufferGeometry,BufferAttribute,MeshBasicMaterial,Mesh,TextureLoader,SRGBColorSpace,Color,Vector3} from 'three';
import {OrbitControls} from 'three/examples/jsm/controls/OrbitControls.js';
const box=document.getElementById('model'),btn=box.querySelector('.open'),close=box.querySelector('.close'),msg=box.querySelector('.msg');
let view=null;
async function geometry(){
  const res=await fetch('models/bletchley-park.bin');if(!res.ok)throw new Error('model '+res.status);
  const b=await new Response(res.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
  const d=new DataView(b),u=new Uint8Array(b),n=d.getUint32(0,true),m=d.getUint32(4,true),sc=d.getFloat32(8,true),lo=[12,16,20].map(o=>d.getFloat32(o,true));
  let at=24;
  const read=(N,bytes,put)=>{let p=0;for(let i=0;i<N;i++){let z=0;for(let k=0;k<bytes;k++)z|=u[at+k*N+i]<<(8*k);z>>>=0;const v=(z>>>1)^-(z&1);p=bytes==2?(p+v)&65535:p+v;put(i,p)}at+=N*bytes};
  const pos=new Float32Array(n*3),uv=new Float32Array(n*2),idx=new Uint32Array(m);
  for(let k=0;k<3;k++)read(n,2,(i,p)=>pos[i*3+k]=p*sc+lo[k]);
  for(let k=0;k<2;k++)read(n,2,(i,p)=>uv[i*2+k]=p/65535);
  read(m,4,(i,p)=>idx[i]=p);
  const g=new BufferGeometry();g.setAttribute('position',new BufferAttribute(pos,3));g.setAttribute('uv',new BufferAttribute(uv,2));g.setIndex(new BufferAttribute(idx,1));return g;
}
async function start(){
  btn.hidden=true;msg.textContent='Loading the 3D model';
  try{
    if(!view){
      const r=new WebGLRenderer({antialias:true});
      const big=!matchMedia('(pointer:coarse)').matches&&r.capabilities.maxTextureSize>=8192;
      const [g,t]=await Promise.all([geometry(),new TextureLoader().loadAsync(big?'models/bletchley-park-8k.webp':'models/bletchley-park-4k.jpg')]);
      t.colorSpace=SRGBColorSpace;t.anisotropy=Math.min(8,r.capabilities.getMaxAnisotropy());
      const s=new Scene();s.background=new Color(0x0d0f12);s.add(new Mesh(g,new MeshBasicMaterial({map:t})));
      const c=new PerspectiveCamera(40,4/3,1,1500);c.up.set(0,0,1);
      const o=new OrbitControls(c,r.domElement);o.maxPolarAngle=1.45;o.minDistance=25;o.maxDistance=330;o.enablePan=true;
      let q=false;const draw=()=>{q=false;c.lookAt(o.target);r.render(s,c)},ask=()=>{if(!q){q=true;requestAnimationFrame(draw)}};
      const lim=new Vector3();o.addEventListener('change',()=>{lim.set(Math.max(-95,Math.min(95,o.target.x)),Math.max(-80,Math.min(100,o.target.y)),Math.max(-50,Math.min(-35,o.target.z)));o.target.copy(lim);ask()});
      const size=()=>{const w=box.clientWidth,h=box.clientHeight;if(!w)return;r.setPixelRatio(Math.min(devicePixelRatio,2));r.setSize(w,h);c.aspect=w/h;c.updateProjectionMatrix();ask()};
      new ResizeObserver(size).observe(box);
      view={r,reset(){c.position.set(-120,-150,55);o.target.set(0,4,-45);o.update();size()}};
    }
    box.append(view.r.domElement);view.reset();msg.textContent='';box.classList.add('on');close.hidden=false;
  }catch(e){console.error(e);view=null;msg.textContent='The 3D model did not load. The link below opens it on Sketchfab.';btn.hidden=false}
}
btn.addEventListener('click',start);
close.addEventListener('click',()=>{view.r.domElement.remove();box.classList.remove('on');close.hidden=true;btn.hidden=false;btn.focus()});
