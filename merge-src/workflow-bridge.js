(() => {
  const data=window.DS_MERGE_DATA,origin=location.origin;
  const post=value=>parent.postMessage(value,origin);
  const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const actualRoute=()=>location.hash.slice(1)||'home';
  const active=()=>document.querySelector('.view.on');
  let currentRole='officeadmin',lastSent='',lastHeight=0,hasParentRoute=false;
  const allowed=id=>data.access[id]==='*'||(data.access[id]||'').split(' ').includes(currentRole);
  const adminMap={
    inbox:['cm01','cm02','cm03','cm04','cm05','bsInbox','apMsgs','apMsgDivert'],
    broadcast:['cm07','cm09','cm11','cm23','cm26'],
    requests:['moReqApply','moReqApprove','moReqDone','moReqReport'],
    forms:['cm22','cm24','cm25','cm29','cm30','moReqSetup'],
    'front-desk':['moVisitors','moVisBook','moVisRep'],appointments:['cm18','cm21','bsAppt'],
    logs:['moTask','moTaskRep'],setup:['basic','sessions','depts','desigs','roles','classes','subjects','mapping','bsConfig','bsMedical','bsTax','bsDash','msCountry','msState','msCity','msStuCat','msLocal'],
    fees:data.admin.FEES.map(x=>x[0]),hr:['staff','moLeave','moShift','moAtt','leaveAppr','bsLeave'],employees:['staff'],
    payroll:['moTsSetup','moTsSubmit','moTsApprove','moTsReport'],academics:['academics','classes','subjects','mapping'],
    timetable:['timetable','ttTeacher','subs'],attendance:['attAdmin','apStuLeave','bsStuLeave'],
    admissions:['admit','findStu'],students:['findStu','srecPerm'],
    exams:['exMarks','exHistory','exCredits','exRemarks','exHPE','exPrintRC','exAddData','exOptional','exPublish','exLvl2','exLink','exLvl1','exTestTypes','exEval'],
    buses:['trCycle','trFee','trRoute','trStop'],library:data.admin.MORE.filter(x=>x[4]==='Inventory').map(x=>x[0]).concat(['browse','issue','books','bookCat','bookReport','apprIssued','fines','issueAppr']),
    curriculum:['curriculum'],homework:['cm08','cm10','cm12','cm13','cm14','cm15','cm16','cm17'],events:['cm19','cm20'],
    galleries:['cm27','cm28'],reports:data.admin.REP.map(x=>x[0]),alumni:['cm06'],sysadmin:['roles']
  };
  const names=Object.fromEntries(Object.values(data.admin).flat().map(x=>[x[0],x[1]]));
  names.curriculum='Course builder & curriculum administration';
  Object.assign(names,{basic:'Configuration',sessions:'Sessions',depts:'Departments',desigs:'Designations',roles:'Roles & permissions',staff:'Manage staff',classes:'Classes & sections',subjects:'Subjects',mapping:'Teacher–subject mapping',bsConfig:'Configuration manager',bsMedical:'Medical module setup',bsTax:'Manage tax',bsDash:'Dashboard permissions',bsInbox:'Message inbox setup',bsAppt:'Appointment setup',bsLeave:'Leave setup',bsStuLeave:'Student leave setup',msCountry:'Countries',msState:'Provinces',msCity:'Cities',msStuCat:'Student categories',msLocal:'Localities',admit:'Admit student',findStu:'Student directory',srecPerm:'Record field permissions',academics:'Academic setup',timetable:'Timetable setup',ttTeacher:'Teacher timetables',subs:'Teacher substitutions',attAdmin:'Attendance management',leaveAppr:'Leave approval',trCycle:'Transport cycles',trFee:'Transport fee values',trRoute:'Route setup',trStop:'Stops and fees',exMarks:'Marks entry',exHistory:'Marks change history',exCredits:'Subject credits',exRemarks:'Remarks',exHPE:'HPE data',exPrintRC:'Print report cards',exAddData:'Additional details',exOptional:'Optional subjects',exPublish:'Publish results',exLvl2:'Test groups',exLink:'Link assessments',exLvl1:'Assessments',exTestTypes:'Test types',exEval:'Evaluation rules',browse:'Browse library',issue:'Issue items',books:'Books',bookCat:'Book categories',bookReport:'Library reports',apprIssued:'Issued item approvals',fines:'Library fines',issueAppr:'Issue approval',apMsgs:'Approve messages',apMsgDivert:'Message diversion',apStuLeave:'Approve student leave'});
  const nativeMap={inbox:[['messages','Class inbox']],broadcast:[['circlist','Circular library'],['home','My Timeline']],requests:[['approvals','Leave & message approvals']],appointments:[['appointments','My appointments']],students:[['students','Find Student']],academics:[['classes','My classes'],['records','Houses & HPE'],['observations','Student observations']],curriculum:[['curriculum','Teaching workspace']],attendance:[['attendance','Class register']],timetable:[['timetable','My timetable']],exams:[['marks','Marks & subject credits'],['mreport','Marks report'],['rcard','Print report card']],homework:[['resources','Resources']],hr:[['leave','My leave']],employees:[['profile','My Info']],payroll:[['timesheet','My timesheet']],tasks:[['tasks','My tasks']],galleries:[['gallery','My image gallery']],events:[['events','My events & planners']],reports:[['reports','Class reports']],home:[['today','Today']]};
  const SOP={inbox:{messages:'1a',calls:'1b','new message':'1c'},broadcast:{compose:'2a','schedule and approval':'2b','sent and tracking':'2c','groups and tags':'2d',templates:'2e',polls:'2f'},requests:{address:'3a',bus:'3a',attendance:'3b',fees:'3c',concern:'3d'},forms:{'requests by sender':'4a','form builder':'4b','form library':'4c','request rules':'4d','approve and complete':'4e'},'front-desk':{'visitor log':'5a','add visitor':'5b'},logs:{"today's logs":'6a','fill a log':'6b','create a log':'6c',review:'6d'}};
  const normalize=t=>t.replace(/\(\d+\)/g,'').replace(/’/g,"'").trim().toLowerCase();
  const sops=data.sops.filter(s=>s.id.startsWith('sop-'));
  // Keep approval and completion separate, as required by the supplied SOP 4E.
  const sourceDrawRequests=drawReq;
  drawReq=function(filter){
    sourceDrawRequests(filter);
    document.querySelectorAll('#reqList .req').forEach(card=>{
      const request=reqs.find(r=>r[0]===card.dataset.id);
      if(!request)return;
      if(request[8]==='Approved'){
        const button=document.createElement('button');button.type='button';button.className='btn primary';button.textContent='Mark complete';
        button.onclick=()=>{request[8]='Completed';drawReq(rf);};card.lastElementChild.append(button);
        card.querySelector('.fx').textContent='Approved · carry out the change, then mark this request complete.';
      }else if(request[8]==='Completed'){
        const badge=card.querySelector('.pill');badge.className='pill good';
        card.querySelector('.fx').textContent='Completed in this preview · parent notification is shown as queued. No message was sent.';
      }
    });
  };
  drawReq(rf);
  const addRequest=values=>{
    const id='R-'+(Math.max(...reqs.map(r=>Number(r[0].slice(2))))+1);
    reqs.unshift([id,values.category,...[values.subject,values.family,values.details,values.owner,values.effect,values.due].map(esc)]);
    rf='all';document.querySelectorAll('#reqTabs button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.f==='all')));drawReq(rf);return id;
  };
  const requestDialog=document.createElement('dialog');requestDialog.className='merge-about-dialog';requestDialog.setAttribute('aria-labelledby','merge-request-title');
  requestDialog.innerHTML=`<div class="merge-about-head"><div><h2 id="merge-request-title">New request for a parent</h2><p class="muted">Record a request, assign an owner and review it in the queue.</p></div><button class="btn" type="button" aria-label="Close new request">✕</button></div><form class="merge-about-body merge-request-form"><label>Request category<select name="category"><option value="Address">Address &amp; contact</option><option value="Attendance">Pickup &amp; leave</option><option value="Bus">Transportation</option><option value="Fees">Fees &amp; uniform</option><option value="Concern">Concern</option></select></label><label>Parent or family<input name="family" required maxlength="120" placeholder="Parent name · student name"></label><label>Request title<input name="subject" required maxlength="160"></label><label>Details<textarea name="details" required rows="3" maxlength="2000"></textarea></label><div class="grid g2"><label>Assigned owner<select name="owner"><option>Office</option><option>Transportation supervisor</option><option>Accountant</option><option>Principal</option><option>Uniform desk</option></select></label><label>Due date<input name="due" type="date" required></label></div><p class="merge-note">Saved in this preview until reload. Approval and completion are separate steps; no parent notification is sent.</p><div class="row"><button class="btn primary" type="submit">Create request</button><button class="btn" type="button" data-cancel>Cancel</button></div></form>`;
  document.body.append(requestDialog);let requestFocus;
  const closeRequest=()=>{requestDialog.close();requestDialog.querySelector('form').reset();requestFocus?.focus();};
  requestDialog.querySelector('.merge-about-head button').onclick=closeRequest;requestDialog.querySelector('[data-cancel]').onclick=closeRequest;
  requestDialog.addEventListener('cancel',e=>{e.preventDefault();closeRequest();});
  requestDialog.querySelector('form').onsubmit=e=>{
    e.preventDefault();const fields=new FormData(e.currentTarget),value=key=>String(fields.get(key)||'').trim();
    if(!['family','subject','details'].every(key=>value(key))){e.currentTarget.reportValidity();return;}
    addRequest({category:value('category'),family:value('family'),subject:value('subject'),details:value('details'),owner:value('owner'),due:'Due '+value('due'),effect:'Assigned owner reviews the request and records the approved change before completion.'});
    closeRequest();e.currentTarget.reset();document.querySelector('#reqList').scrollIntoView({block:'nearest'});
  };
  document.querySelector('#v-requests>div:first-child>button').onclick=()=>{
    requestFocus=document.activeElement;positionDialog(requestDialog);requestDialog.showModal();requestDialog.querySelector('[name=family]').focus({preventScroll:true});requestDialog.querySelector('form').scrollTop=0;
  };
  function positionDialog(element){
    const frameTop=window.frameElement?.getBoundingClientRect().top||0,available=Math.max(320,parent.innerHeight-Math.max(0,frameTop)-24);
    Object.assign(element.style,{position:'fixed',margin:'0 auto',top:(Math.max(0,-frameTop)+12)+'px',maxHeight:available+'px'});
    element.querySelector('.merge-about-body').style.maxHeight=(available-90)+'px';
  }
  const dialog=document.createElement('dialog');dialog.className='merge-about-dialog';dialog.setAttribute('aria-labelledby','merge-about-title');
  dialog.innerHTML='<div class="merge-about-head"><div><h2 id="merge-about-title">About this screen</h2><p class="muted" id="merge-about-context"></p></div><button class="btn" type="button" aria-label="Close screen guide">✕</button></div><div class="merge-about-body"></div>';
  document.body.append(dialog);const dialogBody=dialog.querySelector('.merge-about-body');let restoreFocus;
  const close=()=>{dialog.close();restoreFocus?.focus();};dialog.querySelector('button').onclick=close;
  dialog.addEventListener('click',e=>{if(e.target===dialog)close();});
  dialog.addEventListener('cancel',()=>{restoreFocus?.focus();});
  function sopFrame(code){
    const holder=dialogBody.querySelector('[data-sop-content]');holder.innerHTML='';
    const item=sops.find(s=>s.id==='sop-'+code);
    if(!item)return;
    const frame=document.createElement('iframe');frame.title='SOP '+code.toUpperCase()+' · '+item.title;holder.append(frame);
    const style=`<style>nav.top,header.cover,#revisions,footer,.applink,main#sops>section:not(#sop-${code}){display:none!important}html,body{margin:0!important;padding:0!important;background:#fff!important;overflow-x:hidden!important}body{font-family:Geist,system-ui,sans-serif!important;color:#111827!important}main#sops{padding:0!important;max-width:none!important;margin:0!important}h1,h2,h3,h4{font-family:Geist,system-ui,sans-serif!important;letter-spacing:-.015em!important}h2{font-size:23px!important}section{border-color:#E3E6EA!important}.sop{padding:0!important;border:0!important}.flag,.chip{border-radius:6px!important}a{color:#054431!important}img{max-width:100%!important;height:auto!important}</style><link rel="stylesheet" href="${new URL('vendor/fonts.css',location.href).href}">`;
    frame.onload=()=>{
      const d=frame.contentDocument;if(!d)return;
      const resize=()=>{frame.style.height=Math.max(500,d.documentElement.scrollHeight)+'px';};
      new ResizeObserver(resize).observe(d.body);resize();
      d.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();close();}});
    };
    frame.srcdoc=window.SOPHTML.replace('</head>',style+'</head>');
  }
  function about(sec,requestedCode){
    const route=sec.id.slice(2),info=window.INFO?.[route];
    const tab=sec.querySelector('.rtabs>[aria-selected="true"]:not(.abt)');
    const filter=route==='requests'?sec.querySelector('#reqTabs [aria-selected="true"],#reqTabs [aria-pressed="true"],#reqTabs .on'):null;
    const tabName=filter?.dataset.f||tab?.textContent||'';
    const code=requestedCode||SOP[route]?.[normalize(tabName)];
    restoreFocus=document.activeElement;
    dialog.querySelector('#merge-about-context').textContent=(sec.querySelector('h1')?.textContent||route)+(tabName?' · '+tabName:'');
    let html='';
    if(SOP[route]){
      const available=[...new Set(Object.values(SOP[route]))];
      if(route==='requests')available.push('4e');
      html+='<div class="merge-sop-choice">'+available.map(c=>{const s=sops.find(x=>x.id==='sop-'+c);return `<button type="button" class="btn ${code===c?'primary':''}" data-guide="${c}">${esc(c.toUpperCase())} · ${esc(s?.title.replace(' Draft to confirm','')||c)}</button>`;}).join('')+'</div>';
      html+='<div data-sop-content></div>';
      if(!code)html+=`<p class="merge-note">${route==='requests'&&!tabName||route==='requests'&&normalize(tabName)==='all'?'Choose the procedure for the request you are handling.':'The supplied workbook does not contain a SOP for this sub-tab. The available procedures are listed above; screen guidance is shown below.'}</p>`;
    }
    if(info)html+=`<h3>What this screen does</h3><p>${esc(info[0])}</p><h3>Steps</h3><ol>${info[1].map(s=>'<li>'+esc(s)+'</li>').join('')}</ol><h3>Connected screens</h3><div class="row">${info[2].filter(id=>allowed(id)).map(id=>`<button class="btn" data-connected="${esc(id)}">${esc(data.client.views.find(v=>v.id===id)?.title||id)}</button>`).join('')}</div>`;
    dialogBody.innerHTML=html;if(code)sopFrame(code);
    dialogBody.querySelectorAll('[data-guide]').forEach(b=>b.onclick=()=>{dialogBody.querySelectorAll('[data-guide]').forEach(x=>x.classList.toggle('primary',x===b));sopFrame(b.dataset.guide);});
    dialogBody.querySelectorAll('[data-connected]').forEach(b=>b.onclick=()=>{close();location.replace('#'+b.dataset.connected);});
    positionDialog(dialog);
    if(!dialog.open)dialog.showModal();dialogBody.scrollTop=0;
  }
  // The workbook includes 4E, but the client did not add a corresponding tab.
  const forms=document.querySelector('#v-forms>.rec'),bar=forms?.querySelector('.rtabs');
  if(bar){const b=document.createElement('button');b.type='button';b.dataset.tv='complete';b.setAttribute('role','tab');b.setAttribute('aria-selected','false');b.textContent='Approve and complete';bar.append(b);const p=document.createElement('div');p.className='list tvp';p.dataset.p='complete';p.hidden=true;p.innerHTML='<div class="card"><h2>Approve and complete requests</h2><p class="muted">Review the submitted form, record the decision, carry out the approved change, and mark the request complete.</p><div class="row"><a class="btn primary" href="#requests">Open requests</a><button class="btn" data-open-guide="4e">Read SOP 4E</button><button class="btn" data-admin="moReqApprove">Approve requests</button><button class="btn" data-admin="moReqDone">Mark completed</button></div></div>';forms.append(p);}
  function enhance(){
    const sec=active();if(!sec)return;
    const route=sec.id.slice(2);
    sec.querySelectorAll('.abt,details.aboutp').forEach(el=>el.classList.add('merge-hidden-about'));
    if(!sec.querySelector(':scope>.merge-context')){
      const row=document.createElement('div');row.className='merge-context';
      row.innerHTML='<span class="muted">School workspace</span><button type="button" class="btn"><span aria-hidden="true">ⓘ</span> About this screen</button>';
      row.querySelector('button').onclick=()=>about(sec);sec.insertBefore(row,sec.children[1]||null);
    }
    if(!sec.querySelector(':scope>.merge-tools')&&(nativeMap[route]||adminMap[route])){
      const panel=document.createElement('details');panel.className='card merge-tools';
      panel.innerHTML='<summary>More tools in this section</summary><div class="merge-tool-grid">'+(nativeMap[route]||[]).map(([id,t])=>`<button class="btn" data-native="${id}">${esc(t)}</button>`).join('')+(adminMap[route]||[]).map(id=>`<button class="btn" data-admin="${id}">${esc(names[id]||id)}</button>`).join('')+'</div>';
      if(route==='setup'||route==='sysadmin'){
        const tools=route==='setup'?[['schools','Schools & campuses'],['branches','Branches / campuses'],['years','Academic years'],['custom-fields','Custom fields'],['settings','School settings'],['localization','Localization & language']]:[['audit','Audit log'],['security','Security & sessions']];
        tools.forEach(([id,title])=>{const b=document.createElement('button');b.className='btn';b.dataset.foundation=id;b.textContent=title;panel.lastElementChild.append(b);});
      }
      sec.append(panel);
    }
    document.querySelectorAll('[data-admin],[data-foundation]').forEach(b=>{b.hidden=currentRole!=='officeadmin';});
    const h=actualRoute();if(hasParentRoute&&h!==lastSent){lastSent=h;post({type:'ds-workflow-current',route:h});}
    measure();
  }
  function measure(){
    if(!document.body.clientWidth||document.body.clientWidth<30)return;
    const h=Math.ceil(document.querySelector('#main').getBoundingClientRect().height)+8;
    if(Math.abs(h-lastHeight)>3){lastHeight=h;post({type:'ds-workflow-height',height:h});}
  }
  document.addEventListener('click',e=>{
    const a=e.target.closest('[data-native],[data-admin],[data-foundation],[data-open-guide]');
    if(a?.dataset.native)post({type:'ds-open-native',route:a.dataset.native});
    if(a?.dataset.admin&&currentRole==='officeadmin')post({type:'ds-open-admin',route:a.dataset.admin,label:a.textContent});
    if(a?.dataset.foundation&&currentRole==='officeadmin')post({type:'ds-open-foundation',route:a.dataset.foundation});
    if(a?.dataset.openGuide)about(active(),a.dataset.openGuide);
    const link=e.target.closest('a[href^="#"]');
    if(link&&data.access[link.hash.slice(1)]){e.preventDefault();if(allowed(link.hash.slice(1)))location.replace(link.hash);}
    setTimeout(enhance,0);
  });
  addEventListener('message',e=>{
    if(e.source!==parent||e.origin!==origin||e.data?.type!=='ds-workflow-route')return;
    const d=e.data;if(!Object.values(data.access).some(v=>v==='*'||v.split(' ').includes(d.role)))return;
    if(currentRole!==d.role){currentRole=d.role;setRole(d.role);document.querySelector('#role').value=d.role;}
    if(allowed(d.route)){hasParentRoute=true;if(actualRoute()!==d.route){if(dialog.open)close();if(requestDialog.open)closeRequest();location.replace('#'+d.route);}}
    setTimeout(enhance,0);
  });
  addEventListener('hashchange',()=>setTimeout(enhance,0));
  addEventListener('keydown',e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();post({type:'ds-command'});}});
  new ResizeObserver(measure).observe(document.querySelector('#main'));
  // Keep unknown source shortcuts useful without creating phantom departments.
  document.querySelectorAll('a[href="#uniform"]').forEach(a=>{a.href='#library';});
  setRole(currentRole);document.querySelector('#role').value=currentRole;
  enhance();post({type:'ds-workflow-ready'});
})();
