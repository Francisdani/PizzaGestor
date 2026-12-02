'use strict';
(()=>{
 const button=document.getElementById('pwaInstall'),status=document.getElementById('pwaStatus'),workerStatus=document.getElementById('pwaWorkerStatus');
 let installEvent=null;
 const installed=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
 function update(){if(installed()){button.hidden=true;status.textContent='PizzaGestor aberto como aplicativo instalado.';}else{button.hidden=!installEvent;}}
 window.addEventListener('beforeinstallprompt',event=>{event.preventDefault();installEvent=event;update();});
 window.addEventListener('appinstalled',()=>{installEvent=null;button.hidden=true;status.textContent='Instalação concluída. Abra o PizzaGestor pelo ícone do aplicativo.';});
 button.addEventListener('click',async()=>{if(!installEvent)return;const prompt=installEvent;installEvent=null;button.hidden=true;try{await prompt.prompt();const result=await prompt.userChoice;status.textContent=result.outcome==='accepted'?'Instalação aceita.':'Instalação cancelada. Você pode usar o menu do navegador para instalar.';}catch{status.textContent='Não foi possível abrir o instalador. Use o menu do navegador.';}});
 update();
 if('serviceWorker' in navigator&&window.isSecureContext){navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'}).then(()=>{workerStatus.textContent='Suporte à tela de conexão indisponível registrado.';}).catch(()=>{workerStatus.textContent='Não foi possível registrar o suporte offline. O site continua disponível normalmente.';});}else{workerStatus.textContent='A instalação e a tela offline dependem de HTTPS e do suporte do navegador.';}
})();
