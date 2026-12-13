
document.addEventListener('DOMContentLoaded',function(){
 var io=('IntersectionObserver' in window)?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}})},{threshold:.12}):null;
 document.querySelectorAll('.reveal').forEach(function(el){if(io)io.observe(el);else el.classList.add('in');});
 var f=document.getElementById('contact-form');
 if(f){f.addEventListener('submit',function(ev){ev.preventDefault();
  var st=document.getElementById('form-status'),btn=f.querySelector('button[type=submit]');
  st.textContent=f.dataset.sending;btn.disabled=true;
  var data={access_key:f.querySelector('[name=access_key]').value,subject:f.dataset.subject,from_name:'HazWeb',
   name:f.name.value,company:f.company.value,email:f.email.value,phone:f.phone.value,message:f.message.value,botcheck:f.botcheck.checked};
  fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(data)})
  .then(function(r){return r.json();}).then(function(j){st.textContent=j.success?f.dataset.ok:f.dataset.err;if(j.success)f.reset();})
  .catch(function(){st.textContent=f.dataset.err;}).finally(function(){btn.disabled=false;});
 });}
});
