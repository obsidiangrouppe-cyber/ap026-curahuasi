// Visitas anonimas (GoatCounter, sin cookies). ?de=<origen> separa por que link se llego.
(function(){
 var m=/[?&]de=([a-z0-9-]{1,40})(?:&|$)/i.exec(location.search);
 var de=m?m[1].toLowerCase():'directo';
 var pag=/modelo\.html$/.test(location.pathname)?'modelo':'web';
 window.goatcounter={path:function(){return '/'+de+'/'+pag}};
 // el origen se conserva al pasar entre la web y el modelo
 if(m)document.querySelectorAll('a[href="modelo.html"],a[href="index.html"]').forEach(function(a){a.href=a.getAttribute('href')+'?de='+de});
 var b=document.getElementById('compartir');
 if(b)b.onclick=function(){
  var base=location.origin+location.pathname.replace(/[^\/]*$/,'')+(pag==='modelo'?'modelo.html':'');
  var u=base+'?de='+(/compartido$/.test(de)?de:(m?de+'-':'')+'compartido');
  try{window.goatcounter.count({path:'compartir/'+de,title:'Toque en Compartir',event:true})}catch(e){}
  var manual=function(){window.prompt('Copia este enlace:',u)};
  if(navigator.share){navigator.share({title:document.title,url:u}).catch(function(e){if(e&&e.name!=='AbortError')manual()});return}
  if(navigator.clipboard)navigator.clipboard.writeText(u).then(function(){var t=b.textContent;b.textContent='Enlace copiado';setTimeout(function(){b.textContent=t},2000)},manual);
  else manual();
 };
 var s=document.createElement('script');s.async=true;s.src='https://gc.zgo.at/count.js';
 s.setAttribute('data-goatcounter','https://ap026.goatcounter.com/count');document.head.appendChild(s);
})();
