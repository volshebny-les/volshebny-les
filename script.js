document.getElementById('y').textContent = new Date().getFullYear();

function calcPrice(){
  const p = +document.getElementById('people').value;
  const r = +document.getElementById('route').value;
  document.getElementById('totalPrice').textContent = (r>=5000?'от ':'') + (p*r).toLocaleString('ru-RU') + ' ₽';
}
calcPrice();

function sendForm(e){
  e.preventDefault();
  const f=e.target, ok=document.getElementById('ok'), btn=f.querySelector('button');
  btn.disabled=true; btn.textContent='Отправка...';
  const rs=document.getElementById('route');
  const text='Новая заявка с сайта!\nИмя: '+f.name.value+'\nТелефон: '+f.phone.value+
    (f.date.value?'\nДата: '+f.date.value:'')+(f.time.value?'\nВремя: '+f.time.value:'')+
    '\nЧеловек: '+f.people.value+'\nМаршрут: '+rs.options[rs.selectedIndex].dataset.name+
    '\nСтоимость: '+document.getElementById('totalPrice').textContent+
    (f.comment.value?'\nКомментарий: '+f.comment.value:'');
  const cb='vkCb_'+Date.now();
  window[cb]=function(d){
    delete window[cb]; btn.disabled=false; btn.textContent='Отправить заявку';
    if(d&&d.response){ok.style.display='block';ok.textContent='Спасибо! Заявка отправлена.';f.reset();calcPrice();}
    else{ok.style.display='block';ok.innerHTML='Не удалось отправить. Позвоните: <a href="tel:+79124042950"><b>+7 (912) 404-29-50</b></a>';}
  };
  const p=new URLSearchParams({
    access_token:'vk1.a.4dc9BMBvJ9UdTWxGN6wk34Ft4QIR47t2C3tFvjrr7LJHOTyGMZypqGZd-OqqgKl8LNtmLZ1Y4Uq3Jp-NdjWgftuq43CVH18KkE5rhwiqv_vNNksuxlRypgWSdld6xLmuOHv114wcExvp5gcj0frZwz_fTlQpp0NZ2UGovY_M1k23_GtmDz9-HNbuzwde0e1F62IBrHaZWJhEIT-1TNqBzA',
    user_id:'394867747', random_id:String(Math.floor(Math.random()*2147483647)),
    message:text, v:'5.199', callback:cb
  });
  const s=document.createElement('script');
  s.src='https://api.vk.com/method/messages.send?'+p.toString();
  s.onerror=()=>{delete window[cb];btn.disabled=false;btn.textContent='Отправить заявку';ok.style.display='block';ok.innerHTML='Ошибка сети. Позвоните: <a href="tel:+79124042950"><b>+7 (912) 404-29-50</b></a>';};
  document.body.appendChild(s); setTimeout(()=>s.remove(),10000);
}
