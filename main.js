const $=id=>document.getElementById(id)
const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const path=(d,c,w=1)=>'<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>'
const dot=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>'
const blue='#134af3'
$('cross').innerHTML=[[-255,-112],[255,-112],[248,138],[-248,138],[0,-203],[0,221]].map(([x,y])=>path('M'+(x-5)+' '+y+'h10m-5 -5v10','#688cc6',1.5)).join('')
const mesh=(n,s,c)=>repeat(n*2-1,i=>{
 let x=(i-n+1)*s/n,y=(s-Math.abs(x))*.49
 return path('M'+x+' '+(-y)+'v'+(2*y),c)
})
$('circuit').innerHTML=repeat(4,i=>'<g transform="scale('+(i%2?-1:1)+' '+(i<2?-1:1)+')">'+repeat(7,j=>{
 const x=30+j*20,y=76-j*10
 return path('M'+x+' '+y+'v-12l-26 -13v-11','#407ffa',1.4)+dot(x,y,2.8,'#e9f8ff')
})+'</g>')
$('pins').innerHTML=repeat(2,i=>'<g transform="scale('+(i?-1:1)+' 1)">'+repeat(22,j=>path('M'+(j*7.7+14)+' '+(90-j*3.78)+'l-13 -6.5','#93cbff',1.8))+'</g>')+repeat(3,i=>dot(-172+i*9,21+i*4.4,2,'#c8fffa'))
$('surface').innerHTML='<g opacity=".42">'+mesh(14,182,'#ffffff')+'</g>'+repeat(9,j=>{
 let k=j-4
 return '<g transform="translate('+(k*10)+' '+(k*5)+')">'+repeat(19,i=>{
 let t=i-9,x=t*11,y=-x*.49,h=5+Math.exp(-t*t/26-k*k/10)*(62+33*Math.sin(t*1.1+k*.55)+16*Math.cos(k))
 return path('M'+x+' '+y+'v-'+h,'#113fda',5)+path('M'+(x-1)+' '+(y-1)+'v-'+(h-1),j%3===1?'#529fff':'#276bff',2.3)+dot(x,y-h,2.45,'#85d1ff')
 })+'</g>'
})
const wave=repeat(67,i=>{
 const x=i*6.2-205,h=4+Math.pow(Math.sin(i*.235),2)*(15+Math.pow(Math.sin(i*1.4),2)*42)
 return path('M'+x+' '+(-h)+'v'+2*h,blue,3.8)
})
const card=(x,y,w,h,r,c)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'"/>'
const label=(s,x,y,c,size=16)=>'<text x="'+x+'" y="'+y+'" font-family="Consolas,monospace" font-size="'+size+'" fill="'+c+'">'+s+'</text>'
const terminal=card(-153,-67,240,128,10,'#252747')+repeat(3,i=>dot(-135+i*12,-50,3.5,['#fa909e','#ffd593','#71e7d2'][i]))+label('>_ monitor',-134,-17,'#dfdcff',19)+repeat(3,i=>card(-132,0+i*15,103-i*12,4,2,'#8085cd'))+card(6,-36,164,115,12,'#fff')+repeat(3,i=>dot(26,-14+i*34,5,i===1?'#fac571':'#45c8a3')+label(['Terminal','Remote','Desktop'][i],42,-9+i*34,'#363666',15)+path('M139 '+(-15+i*34)+'h14','#9994e5',3))
const radar=repeat(6,i=>'<circle r="'+(24+i*24)+'" stroke="#9ccdc8" fill="none"/>')+repeat(3,i=>'<g transform="rotate('+(i*60)+')">'+path('M-190 0H190','#a0d5cd')+'</g>')+'<path d="M42 -92 Q55 -94 58 -76 L49 -48 38 -3 23 30 5 55 -9 91 -30 74 -46 33 -36 -8 -11 -42 7 -60 18 -84Z" fill="#278c88" stroke="#126f72" stroke-width="3"/>'+repeat(6,i=>dot(-20+i*13,43-i*23,3.4,'white'))+'<path d="M0 0L104 -88 Q135 -44 138 10Z" fill="#63dac4" opacity=".55"/>'+path('M0 0L104 -88','#117f79',2)+dot(-53,-41,14,'#f9b041')+dot(-53,-41,6,'white')
const collection=repeat(3,i=>'<g transform="translate('+((i-1)*92)+' '+(i===1?-7:10)+') rotate('+((i-1)*13)+')">'+card(-57,-74,114,148,8,'#fff')+card(-49,-66,98,105,5,['#fca087','#ffd174','#ff8865'][i])+'<path d="M0 -54L10 -25 40 -25 16 -7 25 22 0 5 -25 22 -16 -7 -40 -25 -10 -25Z" fill="#fff7df"/>'+card(-44,49,63,5,2,'#72443c')+card(-44,59,40,4,2,'#d7a38e')+'</g>')
const data=[
 ['AI','Translate from Voice','translate-from-voice','Turn computer audio into live subtitles in Japanese, English, or Traditional Chinese. A hardware profile selects models that fit your machine.','#deebff',wave,'Research notes','#research'],
 ['Developer tools','Agent Monitor','auto-detect-agent','Check Claude Code sessions on a Windows PC from an iPhone. Get a notification when Remote Control drops and reconnect from your phone.','#e6e5ff',terminal],
 ['Lifestyle','Taiwan Weather','ios-weather-app','An iPhone widget that combines district forecasts with seven weather models and adjusts the next few hours using nearby station readings.','#d9f4ec',radar],
 ['Lifestyle','ACG Merchandise Collector','acg_app','Catalog figures, prints, and other collectibles. Search by series or character and keep photos in your browser’s local storage.','#ffe8db',collection,'Open app','https://acg-app-steel.vercel.app/']
]
$('cards').innerHTML=data.map(([category,title,slug,description,bg,scene,cta,url])=>
 '<article data-cat="'+category+'"><div class="scene" style="--bg:'+bg+'"><svg viewBox="-250 -104 500 208" aria-hidden="true">'+scene+'</svg></div><div class="info"><small>'+category+'</small><h3>'+title+'</h3><p>'+description+'</p><div class="links"><a target="_blank" rel="noopener" aria-label="'+title+' on GitHub" href="https://github.com/fuyo1622/'+slug+'">View on GitHub</a>'+(cta?'<a href="'+url+'">'+cta+'</a>':'')+'</div></div></article>').join('')
const filters=document.querySelectorAll('.filters button')
filters.forEach(b=>b.onclick=()=>{
 filters.forEach(x=>x.setAttribute('aria-pressed',x===b))
 document.querySelectorAll('article').forEach(a=>a.hidden=b.innerText!=='All'&&b.innerText!==a.dataset.cat)
})
$('copy').onclick=async()=>{
 const addr='contact@fuyoworks.com'
 try{await navigator.clipboard.writeText(addr);$('copy').textContent='Email copied'}
 catch{let r=document.createRange();r.selectNodeContents(document.querySelector('.contact a'));let s=getSelection();s.removeAllRanges();s.addRange(r);$('copy').textContent='Address selected'}
 setTimeout(()=>$('copy').textContent='Copy email',2400)
}
