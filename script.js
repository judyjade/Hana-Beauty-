const $=i=>document.getElementById(i),im={batom:"img/foto1.jpg",gloss:"img/foto9.jpg",paleta:"img/foto10.jpg",base:"img/foto11.jpg",pincel:"img/foto12.jpg",perfume:"img/foto13.jpg"};
const P=[["Batom Imperial","batom"],["Gloss Volumizador Imperial","gloss"],["Paleta de Sombras Imperial","paleta"],["Base Líquida Imperial","base"],["Kabuki Essentials","pincel"],["Almanara Sheba Essence","perfume"]],S=new Set;
const d=Math.ceil((new Date(new Date().getFullYear(),11,25)-new Date)/864e5);
$('dias').textContent=d>0&&d<60?'Faltam poucos dias para o Natal. Sua lista já está pronta?':'Sua lista de desejos começa aqui.';
$('tp').textContent='Use IMPERATRIZ e ganhe 10% na 1ª compra  ✦  '.repeat(12);
const txt=()=>`Querido Noel (ou namorado), minha wishlist Hana Beauty:\n${[...S].map(n=>'• '+n).join('\n')}\nCupom: IMPERATRIZ (10% na 1ª compra)`;
function draw(){$('sel').innerHTML=S.size?[...S].map(n=>`<li>${n}</li>`).join(''):'<li>Sua lista está vazia. Escolha um produto.</li>';
S.size?$('zap').href='https://wa.me/?text='+encodeURIComponent(txt()):$('zap').removeAttribute('href');$('zap').style.opacity=S.size?1:.5;$('copy').textContent='Copiar lista'}
P.forEach(([n,k])=>{const b=document.createElement('button');b.className='it';b.setAttribute('aria-pressed',false);b.innerHTML=`<img src="${im[k]}" alt="">${n}<b>+</b>`;
b.onclick=()=>{const on=!S.has(n);on?S.add(n):S.delete(n);b.setAttribute('aria-pressed',on);b.lastChild.textContent=on?'✓':'+';draw()};$('list').append(b)});draw();
$('copy').onclick=async()=>{if(!S.size)return;try{await navigator.clipboard.writeText(txt());$('copy').textContent='Lista copiada'}catch(e){$('copy').textContent='Não foi possível copiar'}};
const L=$('lamp'),mv=e=>{const r=L.getBoundingClientRect();L.style.setProperty('--x',e.clientX-r.left+'px');L.style.setProperty('--y',e.clientY-r.top+'px')};
L.onpointermove=L.onpointerdown=mv;$('all').onclick=()=>$('all').textContent=L.classList.toggle('all')?'Apagar a luz':'Revelar tudo';
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const prog=()=>$('prog').style.transform=`scaleX(${scrollY/(document.documentElement.scrollHeight-innerHeight)||0})`;addEventListener('scroll',prog,{passive:true});prog();
let tm;$('list').addEventListener('click',e=>{const b=e.target.closest('.it');if(!b)return;$('n').textContent=S.size;$('toast').textContent=b.getAttribute('aria-pressed')=='true'?'Adicionado à sua wishlist':'Removido da sua wishlist';$('toast').classList.add('on');clearTimeout(tm);tm=setTimeout(()=>$('toast').classList.remove('on'),1800)});
const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('in')),{threshold:.4});
if(!calm){document.querySelectorAll('h2').forEach(h=>{h.innerHTML=h.textContent.split(' ').map((w,i)=>`<span class="w" style="transition-delay:${i*90}ms">${w}</span>`).join(' ');io.observe(h)});
addEventListener('pointerdown',e=>{for(let i=0;i<8;i++){const s=document.createElement('span');s.className='sp';s.textContent='✦';s.style.left=e.clientX-6+'px';s.style.top=e.clientY-10+'px';document.body.append(s);const a=i*Math.PI/4;s.animate([{opacity:1},{translate:`${Math.cos(a)*44}px ${Math.sin(a)*44}px`,opacity:0,scale:.3}],{duration:600,easing:'ease-out'}).onfinish=()=>s.remove()}})}
if(!calm&&matchMedia('(pointer:fine)').matches){document.documentElement.classList.add('fine');let x=-99,y=-99,a=x,b=y;
addEventListener('pointermove',e=>{x=e.clientX;y=e.clientY;$('dot').style.transform=`translate(${x}px,${y}px)`;$('ring').classList.toggle('on',!!e.target.closest('a,button,.lamp,.grid img'))});
(function loop(){a+=(x-a)*.16;b+=(y-b)*.16;$('ring').style.transform=`translate(${a}px,${b}px)`;requestAnimationFrame(loop)})();
const rel=(el,e)=>{const r=el.getBoundingClientRect();return[(e.clientX-r.left)/r.width-.5,(e.clientY-r.top)/r.height-.5]};
document.querySelectorAll('.arch,.grid img').forEach(el=>{el.onpointermove=e=>{const[p,q]=rel(el,e);el.style.transform=`perspective(700px) rotateY(${p*14}deg) rotateX(${-q*14}deg) scale(1.04)`};el.onpointerleave=()=>el.style.transform=''});
document.querySelectorAll('.b').forEach(el=>{el.onpointermove=e=>{const[p,q]=rel(el,e);el.style.translate=`${p*14}px ${q*10}px`};el.onpointerleave=()=>el.style.translate=''});
const c=document.querySelector('.card');c.onpointermove=e=>{const r=c.getBoundingClientRect();c.style.setProperty('--mx',e.clientX-r.left+'px');c.style.setProperty('--my',e.clientY-r.top+'px')}}
