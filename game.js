const canvas=document.getElementById('world'),ctx=canvas.getContext('2d');
const $=id=>document.getElementById(id);
let W=0,H=0,player={x:780,y:650,name:'Ana',speed:190},money=7000,cam={x:0,y:0},keys={},touch={x:0,y:0},running=false,worldTime=8*60,last=0;
const mapW=2200,mapH=1700;
const buildings=[
{x:220,y:180,w:240,h:170,name:'CASA DA ANA E ARTHUR',color:'#e7aebc',type:'home'},
{x:650,y:170,w:210,h:155,name:'CAFÉ CAMÉLIA',color:'#c99ccf',type:'cafe'},
{x:1040,y:180,w:230,h:165,name:'SUPERMERCADO',color:'#e7c17e',type:'shop'},
{x:1500,y:180,w:240,h:170,name:'LOJA DE ROUPAS',color:'#a9b9d9',type:'shop'},
{x:180,y:760,w:230,h:165,name:'CASA DA MARINA',color:'#e7c5a0',type:'home'},
{x:590,y:760,w:230,h:165,name:'CASA DO LUCAS',color:'#b4c9a2',type:'home'},
{x:1030,y:760,w:230,h:165,name:'CAFÉ DO LAGO',color:'#d7a8ba',type:'cafe'},
{x:1450,y:760,w:250,h:165,name:'SUPERMERCADO 2',color:'#e8cf91',type:'shop'},
{x:1850,y:760,w:220,h:165,name:'CONCESSIONÁRIA',color:'#a9c8d2',type:'shop'},
{x:300,y:1260,w:240,h:165,name:'CASA DO ENZO E VALENTINA',color:'#b6a4d5',type:'home'},
{x:900,y:1260,w:230,h:165,name:'LOJA DE DECORAÇÃO',color:'#d8a6cf',type:'shop'},
{x:1510,y:1260,w:230,h:165,name:'AEROPORTO',color:'#a9c6d8',type:'travel'}
];
const npcs=[{x:540,y:520,name:'Marina',color:'#d78fa7',line:'Oi! Seja bem-vindo(a) à nossa cidade! Eu trabalho no Café Camélia.'},{x:880,y:560,name:'Lucas',color:'#7287a8',line:'Olá! Dizem que a cidade fica ainda mais bonita durante a primavera.'},{x:1330,y:1100,name:'Sofia',color:'#c19acb',line:'Adoro passear pelo parque. Quem sabe a gente se encontra por lá?'}];
function resize(){const d=devicePixelRatio||1;W=canvas.clientWidth;H=canvas.clientHeight;canvas.width=W*d;canvas.height=H*d;ctx.setTransform(d,0,0,d,0,0)}
window.addEventListener('resize',resize);resize();
function roundRect(x,y,w,h,r,fill){ctx.fillStyle=fill;ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fill()}
function drawCharacter(x,y,name,color){ctx.save();ctx.translate(x,y);ctx.fillStyle='#0002';ctx.beginPath();ctx.ellipse(0,17,16,7,0,0,7);ctx.fill();roundRect(-10,0,20,20,8,color);ctx.fillStyle='#f5d4c4';ctx.beginPath();ctx.arc(0,-8,13,0,7);ctx.fill();ctx.fillStyle='#59445a';ctx.beginPath();ctx.arc(-4,-9,1.5,0,7);ctx.arc(4,-9,1.5,0,7);ctx.fill();ctx.strokeStyle='#9c6670';ctx.lineWidth=1;ctx.beginPath();ctx.arc(0,-5,3,.2,2.8);ctx.stroke();ctx.fillStyle='#fff';ctx.font='10px sans-serif';ctx.textAlign='center';ctx.fillText(name,0,-29);ctx.restore()}
function drawBuilding(b){roundRect(b.x,b.y,b.w,b.h,14,'#0002');roundRect(b.x,b.y-12,b.w,b.h,14,b.color);roundRect(b.x+12,b.y+14,b.w-24,44,8,'#fff5');ctx.fillStyle='#fff';ctx.fillRect(b.x+b.w/2-18,b.y+b.h-45,36,45);ctx.fillStyle='#fff9';ctx.fillRect(b.x+25,b.y+68,38,34);ctx.fillRect(b.x+b.w-63,b.y+68,38,34);ctx.fillStyle='#725b78';ctx.font='bold 11px Trebuchet MS';ctx.textAlign='center';ctx.fillText(b.name,b.x+b.w/2,b.y-20)}
function draw(){ctx.clearRect(0,0,W,H);ctx.save();ctx.translate(-cam.x,-cam.y);
ctx.fillStyle='#b8d6a2';ctx.fillRect(0,0,mapW,mapH);
// paths and plaza
ctx.fillStyle='#e8dcbf';ctx.fillRect(0,390,mapW,100);ctx.fillRect(0,1010,mapW,90);ctx.fillRect(470,0,95,mapH);ctx.fillRect(1320,0,90,mapH);
ctx.fillStyle='#a5ceae';ctx.fillRect(0,0,mapW,110);ctx.fillStyle='#a9d5e4';ctx.fillRect(0,1510,mapW,190);
for(let i=0;i<65;i++){let x=(i*173+51)%mapW,y=(i*251+90)%mapH;if(y>1480)continue;ctx.fillStyle='#0001';ctx.beginPath();ctx.arc(x+3,y+5,18,0,7);ctx.fill();ctx.fillStyle=i%2?'#6f9e70':'#7eaa78';ctx.beginPath();ctx.arc(x,y,18,0,7);ctx.fill();ctx.fillStyle='#a5c98b';ctx.beginPath();ctx.arc(x-5,y-5,10,0,7);ctx.fill()}
buildings.forEach(drawBuilding);
roundRect(900,500,410,190,35,'#95bd85');ctx.fillStyle='#d5e7bd';ctx.beginPath();ctx.ellipse(1100,590,120,54,0,0,7);ctx.fill();ctx.fillStyle='#8ec8d8';ctx.beginPath();ctx.ellipse(1100,590,92,34,0,0,7);ctx.fill();
npcs.forEach(n=>drawCharacter(n.x,n.y,n.name,n.color));drawCharacter(player.x,player.y,player.name,player.name==='Ana'?'#d88fa8':'#74839a');
ctx.restore()}
function nearest(){let best=null,dist=1e9;for(const b of buildings){let d=Math.hypot(player.x-(b.x+b.w/2),player.y-(b.y+b.h/2));if(d<Math.max(b.w,b.h)*.65&&d<dist){best=b;dist=d}}for(const n of npcs){let d=Math.hypot(player.x-n.x,player.y-n.y);if(d<65&&d<dist){best=n;dist=d}}return best}
function toast(t){$('toast').textContent=t;$('toast').style.opacity=1;clearTimeout(toast.timer);toast.timer=setTimeout(()=>$('toast').style.opacity=0,2200)}
function interact(){const o=nearest();if(!o){toast('Chegue mais perto de uma pessoa ou construção.');return}if(o.line){$('speaker').textContent=o.name;$('dialogText').textContent=o.line;$('dialog').classList.remove('hidden')}else if(o.type==='home'){$('speaker').textContent=o.name;$('dialogText').textContent='Esta casa está fechada por enquanto. Em breve você poderá entrar, decorar e escolher seus móveis!';$('dialog').classList.remove('hidden')}else if(o.type==='shop'){if(o.name.includes('SUPERMERCADO')){money=Math.max(0,money-35);$('money').textContent=money.toLocaleString('pt-BR');toast('Você comprou alguns itens por M$ 35.')}else toast('A loja está fechada nesta primeira versão.')}else toast('Bem-vindo! Em breve teremos novidades por aqui.')}
function startGame(name,cont=false){player.name=name||'Ana';if(!cont){player.x=780;player.y=650;money=7000;save()}$('menu').classList.add('hidden');$('choose').classList.add('hidden');$('hud').classList.remove('hidden');running=true;toast('Bem-vindo(a) ao Camellia Dreams!')}
function save(){localStorage.setItem('camelliaSave',JSON.stringify({player,money}))}
function load(){try{let s=JSON.parse(localStorage.getItem('camelliaSave'));if(s){player={...player,...s.player};money=s.money;return true}}catch(e){}return false}
$('newGame').onclick=()=>$('choose').classList.remove('hidden');
document.querySelectorAll('[data-player]').forEach(b=>b.onclick=()=>startGame(b.dataset.player));
$('back').onclick=()=>$('choose').classList.add('hidden');
$('continue').onclick=()=>{if(load())startGame(player.name,true);else toast('Ainda não existe um jogo salvo.')};
$('interact').onclick=interact;$('closeDialog').onclick=()=>$('dialog').classList.add('hidden');
$('bag').onclick=()=>{$('inventoryMoney').textContent='M$ '+money.toLocaleString('pt-BR');$('inventory').classList.remove('hidden')};$('closeBag').onclick=()=>$('inventory').classList.add('hidden');
window.addEventListener('keydown',e=>{keys[e.key.toLowerCase()]=true;if(e.key===' '||e.key==='Enter')interact()});window.addEventListener('keyup',e=>keys[e.key.toLowerCase()]=false);
document.querySelectorAll('#controls button').forEach(b=>{const dir=b.dataset.dir,down=e=>{e.preventDefault();touch[dir]=true},up=e=>{e.preventDefault();touch[dir]=false};b.addEventListener('pointerdown',down);b.addEventListener('pointerup',up);b.addEventListener('pointerleave',up);b.addEventListener('pointercancel',up)});
function loop(t){let dt=Math.min((t-last)/1000,.04)||0;last=t;if(running){let dx=0,dy=0;if(keys.a||keys.arrowleft||touch.left)dx--;if(keys.d||keys.arrowright||touch.right)dx++;if(keys.w||keys.arrowup||touch.up)dy--;if(keys.s||keys.arrowdown||touch.down)dy++;let l=Math.hypot(dx,dy)||1;player.x=Math.max(30,Math.min(mapW-30,player.x+dx/l*player.speed*dt));player.y=Math.max(125,Math.min(mapH-30,player.y+dy/l*player.speed*dt));cam.x=Math.max(0,Math.min(mapW-W,player.x-W/2));cam.y=Math.max(0,Math.min(mapH-H,player.y-H/2));worldTime=(worldTime+dt*2)%1440;$('clock').textContent=String(Math.floor(worldTime/60)).padStart(2,'0')+':'+String(Math.floor(worldTime%60)).padStart(2,'0');if(Math.random()<.002)save()}draw();requestAnimationFrame(loop)}requestAnimationFrame(loop);
