(() => {
  const portal='148727120';
  const formId='d0176fb3-a681-4097-87e9-66ffddd1fafa';
  const endpoint=`https://api.hsforms.com/submissions/v3/integration/submit/${portal}/${formId}`;
  const form=document.getElementById('corporate-enquiry-form');
  if(!form)return;
  const status=document.getElementById('corporate-form-status');
  let submitting=false;
  form.addEventListener('submit',async event=>{
    event.preventDefault();
    if(submitting)return;
    if(!form.reportValidity())return;
    submitting=true;
    const data=new FormData(form);
    const name=String(data.get('contact_name')||'').trim();
    const pieces=name.split(/\s+/).filter(Boolean);
    const message=[
      'Enquiry type: Corporate training proposal',
      `Organization: ${data.get('organization')||''}`,
      `Contact person: ${name}`,
      `Work email: ${data.get('email')||''}`,
      `Phone: ${data.get('phone')||''}`,
      `Training requirement: ${data.get('requirement')||''}`,
      `Participants: ${data.get('participants')||''}`,
      `Preferred delivery: ${data.get('delivery')||''}`,
      `Preferred schedule: ${data.get('schedule')||''}`,
      `Additional requirements: ${data.get('details')||'None provided'}`
    ].join('\n');
    const context={pageUri:window.location.href,pageName:document.title};
    const cookie=document.cookie.split('; ').find(item=>item.startsWith('hubspotutk='));
    if(cookie)context.hutk=decodeURIComponent(cookie.slice('hubspotutk='.length));
    const button=form.querySelector('[type="submit"]');
    const originalButtonText=button?.textContent||'';
    button.disabled=true;button.textContent='Sending…';
    status.className='biz-status';status.textContent='';
    try{
      const response=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({fields:[{name:'email',value:String(data.get('email')||'')},{name:'firstname',value:pieces[0]||name},{name:'lastname',value:pieces.slice(1).join(' ')},{name:'phone',value:String(data.get('phone')||'')},{name:'message',value:message}],context})});
      if(!response.ok){let detail='';try{detail=(await response.json()).message||''}catch{}throw new Error(detail||`HubSpot returned ${response.status}`)}
      form.reset();status.className='biz-status success';status.textContent='Your request was submitted. Thank you. HanaTech Global will follow up using the contact details you provided.';
    }catch(error){console.error('HubSpot corporate enquiry failed',error);status.className='biz-status error';status.textContent='We could not submit this request. Please try again or email info@hanatechglobal.com.'}
    finally{submitting=false;if(button){button.disabled=false;button.textContent=originalButtonText}}
  });
})();
