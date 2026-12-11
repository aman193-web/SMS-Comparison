/* One navigation model around the original, unchanged teaching workspace. */
(() => {
  const data=window.DS_MERGE_DATA;
  const roleMap={Administrator:'officeadmin',Principal:'officeadmin','Office Administrator':'officeadmin','Front Office':'office','Class Teacher (Coordinator Admin)':'officeadmin','Class Teacher (Coordinator)':'coordinator',Transportation:'transport',Driver:'driver','Teacher Assistant':'ta','Child Care Assistant':'ta',General:'ta',Parent:'parent',Student:'student'};
  const clientRole=role=>roleMap[role]||'teacher';
  const allowed=(id,role)=>data.access[id]==='*'||(data.access[id]||'').split(' ').includes(clientRole(role));
  const iconMap={inbox:'mails',emergency:'bell-ring',broadcast:'megaphone',requests:'clipboard-list',forms:'file-pen', 'front-desk':'contact',appointments:'calendar-clock',logs:'notebook-pen',sop:'book-open-check',setup:'settings','bulk-upload':'upload',sysadmin:'shield-check',admissions:'user-plus',alumni:'graduation-cap',fees:'wallet',hr:'users',employees:'contact',training:'graduation-cap',payroll:'timer',academics:'school',planning:'layout-grid',timetable:'calendar-days',curriculum:'book-open',homework:'notebook-pen',attendance:'clipboard-check',calendars:'calendar',exams:'graduation-cap',support:'heart-pulse',buses:'bus','bus-routes':'map','bus-attendance':'clipboard-check','bus-fleet':'bus','bus-drivers':'users','bus-logs':'wrench','bus-forms':'clipboard-list','bus-alerts':'bell-ring','bus-training':'graduation-cap',maintenance:'wrench',health:'heart-pulse',daycare:'baby',library:'library',events:'party-popper',tasks:'list-checks',social:'image',galleries:'images',assistant:'sparkles',reports:'chart-column',flows:'workflow','my-account':'bell',help:'circle-help',students:'user-search',home:'layout-dashboard'};
  const label=(id,fallback)=>({inbox:'Messages and calls',requests:'Requests',attendance:'Attendance',assistant:'AI oversight',broadcast:'Circulars, polls & groups'}[id]||fallback||id);
  const native=(id,title,icon,extra={},perm)=>({id,title,icon,extra,kind:'native',perm});
  const workflow=(id,title)=>({id,title:label(id,title),icon:iconMap[id]||'layout-grid',kind:'client'});
  const groups=[{title:'Home',items:[native('today','Today','sun'),native('home','My Timeline','history'),workflow('home','Role overview'),native('profile','My Info','circle-user'),native('students','Find Student','user-search',{},'students'),workflow('employees','Employee record')]}];
  data.client.navigation.forEach(g=>groups.push({title:g.group,items:g.links.filter(l=>l.id!=='coverage').map(l=>workflow(l.id,l.label.replace(/\d+$/,'')))}));
  const group=name=>groups.find(g=>g.title===name);
  group('Academics').items.push(native('classes','My classes','school',{},'teach'),native('curriculum','Teaching workspace','book-open',{},'teach'),native('attendance','Class register','clipboard-check',{},'teach'),native('resources','Resources','folder-open',{},'teach'),native('marks','Marks & subject credits','graduation-cap',{},'teach'),native('records','Houses & HPE data','shield',{},'houses'),native('observations','Student observations','notebook-pen',{},'obs'));
  group('Human resources').items.splice(1,0,workflow('employees','Employee record'));
  group('Human resources').items.push(native('leave','My leave','plane'),native('timesheet','My timesheet','timer',{},'timesheet'));
  group('Admissions and withdrawals').items.push(workflow('students','Student record'));
  group('Communication').items.push(native('messages','Class inbox','mails'),native('circlist','Circular library','scroll-text'),native('approvals','Leave & message approvals','badge-check',{},'approve'));
  group('Social media and gallery').items.push(native('gallery','My image gallery','images'));
  group('AI and reports').items.push(native('reports','Class reports','file-text',{},'teach'),native('mreport','Marks report','sheet',{},'teach'),native('rcard','Print report card','printer',{},'teach'));
  groups.push({title:'My work',items:[native('tasks','My tasks','list-checks'),native('appointments','My appointments','calendar-clock',{},'appts'),native('timetable','My timetable','calendar-days',{},'teach'),native('events','My events & planners','calendar'),workflow('my-account','Notifications & preferences'),workflow('help','Help & guides')]});
  group('My work').items.push({id:'parent/index.html',title:'Parent portal',icon:'smartphone',kind:'external'});
  const adminTools=Object.values(data.admin).flat().map(r=>({id:r[0],title:r[1],icon:r[2],kind:'admin',department:r[4]}));
  const basic=[['basic','Configuration','settings'],['sessions','Sessions','calendar'],['depts','Departments','building'],['desigs','Designations','contact'],['roles','Roles & permissions','shield'],['staff','Staff directory','users'],['classes','Classes & sections','school'],['subjects','Subjects','book-open'],['mapping','Teacher–subject mapping','link'],['admit','Admit student','user-plus'],['findStu','Student directory','user-search'],['timetable','Timetable setup','calendar-days'],['trRoute','Route setup','map'],['trStop','Stops and fees','bus']].map(([id,title,icon])=>({id,title,icon,kind:'admin',department:'Basic setup'}));
  adminTools.push(...basic);
  for(const id of data.adminScreens){
    if(!adminTools.some(t=>t.id===id))adminTools.push({id,title:data.adminTitles[id]||id,icon:'settings',kind:'admin',department:'Administration'});
  }
  const foundationTools=[['schools','Schools & campuses'],['branches','Branches / campuses'],['years','Academic years'],['custom-fields','Custom fields'],['audit','Audit log'],['settings','School settings'],['localization','Localization & language'],['security','Security & sessions']].map(([id,title])=>({id,title,kind:'foundation',group:'Organisation & configuration'}));
  window.DSMerge={groups,allowed,clientRole,adminTools,install(Component,{PERMS,SCREENS}){
    const render=Component.prototype.renderVals,mount=Component.prototype.componentDidMount,update=Component.prototype.componentDidUpdate;
    Component.prototype.mergeNavigate=function(item){
      if(item.kind==='client'){
        if(!allowed(item.id,this.state.role))return;
        this.go('client',{clientRoute:item.id})();
      }else if(item.kind==='admin'||item.kind==='foundation'){
        if(clientRole(this.state.role)!=='officeadmin')return;
        if(this.state.screen!==item.kind||this.state.adminRoute!==item.id)this[item.kind==='admin'?'_adminPending':'_foundationPending']=item.id;
        this.go(item.kind,{adminRoute:item.id,adminLabel:item.title,returnRoute:this.state.clientRoute||'setup'})();
      }else if(item.kind==='external')window.open(item.id,'_blank','noopener');
      else this.go(item.id,item.extra)();
      window.scrollTo({top:0});
    };
    Component.prototype.mergeSync=function(){
      const s=this.state;
      if(s.screen==='client'&&this._mergeFrame?.contentWindow)this._mergeFrame.contentWindow.postMessage({type:'ds-workflow-route',route:s.clientRoute||'inbox',role:clientRole(s.role)},location.origin);
      if(s.screen==='admin'&&this._adminFrame?.contentWindow){this._adminToken=(this._adminToken||0)+1;this._adminFrame.contentWindow.postMessage({type:'ds-admin-route',route:s.adminRoute||'basic',token:this._adminToken},location.origin);}
      if(s.screen==='foundation'&&this._foundationFrame?.contentWindow){this._foundationToken=(this._foundationToken||0)+1;this._foundationFrame.contentWindow.postMessage({type:'ds-foundation-route',route:s.adminRoute||'schools',token:this._foundationToken},location.origin);}
    };
    Component.prototype.componentDidMount=function(){
      mount?.call(this);window.__mergedApp=this;
      this._mergeMessage=e=>{
        if(e.origin!==location.origin)return;
        const d=e.data||{},wf=e.source===this._mergeFrame?.contentWindow,ad=e.source===this._adminFrame?.contentWindow,fd=e.source===this._foundationFrame?.contentWindow;
        if(wf&&d.type==='ds-workflow-ready'||ad&&d.type==='ds-admin-ready')this.mergeSync();
        if(fd&&d.type==='ds-foundation-ready')this.mergeSync();
        if(ad&&d.type==='ds-admin-current'&&typeof d.token==='number'&&d.token===this._adminToken&&this.state.screen==='admin'&&data.adminScreens.includes(d.route)){
          if(this._adminPending&&d.route!==this._adminPending)return;
          this._adminPending=null;if(d.route!==this.state.adminRoute)this.setState({adminRoute:d.route,adminLabel:adminTools.find(t=>t.id===d.route)?.title||d.route});
        }
        if(fd&&d.type==='ds-foundation-current'&&typeof d.token==='number'&&d.token===this._foundationToken&&this.state.screen==='foundation'&&foundationTools.some(t=>t.id===d.route)){
          if(this._foundationPending&&d.route!==this._foundationPending)return;
          this._foundationPending=null;if(d.route!==this.state.adminRoute)this.setState({adminRoute:d.route,adminLabel:foundationTools.find(t=>t.id===d.route).title});
        }
        if(wf&&d.type==='ds-open-foundation'){const t=foundationTools.find(x=>x.id===d.route);if(t)this.mergeNavigate(t);}
        if(wf&&d.type==='ds-workflow-current'&&this.state.screen==='client'&&allowed(d.route,this.state.role)&&d.route!==this.state.clientRoute)this.setState({clientRoute:d.route});
        if(wf&&d.type==='ds-open-native'&&typeof d.route==='string')this.mergeNavigate({kind:'native',id:d.route,extra:d.extra||{}});
        if(wf&&d.type==='ds-open-admin'){const t=adminTools.find(x=>x.id===d.route)||(data.adminScreens.includes(d.route)?{id:d.route,title:d.label||d.route,kind:'admin'}:null);if(t)this.mergeNavigate(t);}
        if(wf&&d.type==='ds-command')this.setState({cmd:true,cq:''});
        if(wf&&d.type==='ds-workflow-height'&&d.height>0&&Math.abs((this.state.workflowHeight||0)-d.height)>3)this.setState({workflowHeight:Math.min(60000,Math.max(600,d.height))});
        if(ad&&d.type==='ds-admin-height'&&d.height>0&&Math.abs((this.state.adminHeight||0)-d.height)>3)this.setState({adminHeight:Math.min(60000,Math.max(680,d.height))});
        if(fd&&d.type==='ds-foundation-height'&&d.height>0&&Math.abs((this.state.foundationHeight||0)-d.height)>3)this.setState({foundationHeight:Math.min(60000,Math.max(680,d.height))});
      };
      addEventListener('message',this._mergeMessage);
      this._mergeHash=()=>{
        let id;try{id=decodeURIComponent(location.hash.slice(1));}catch{return;}
        if(id.startsWith('workflow/')){const route=id.slice(9);if(allowed(route,this.state.role))this.mergeNavigate(workflow(route));}
        if(id==='today')this.go('today')();
        if(id.startsWith('screen/')){const route=id.slice(7);if(SCREENS.includes(route)&&!['client','admin','foundation'].includes(route))this.go(route)();}
        if(id.startsWith('admin/')){const item=adminTools.find(t=>t.id===id.slice(6));if(item)this.mergeNavigate(item);}
        if(id.startsWith('foundation/')){const item=foundationTools.find(t=>t.id===id.slice(11));if(item)this.mergeNavigate(item);}
      };
      addEventListener('hashchange',this._mergeHash);this._mergeHash();
    };
    Component.prototype.componentDidUpdate=function(...args){
      update?.apply(this,args);
      const s=this.state,key=[s.screen,s.clientRoute,s.adminRoute,s.role].join('|');
      if(this._mergeKey!==key){
        const first=this._mergeKey===undefined;this._mergeKey=key;this.mergeSync();
        const hash=s.screen==='client'?'workflow/'+s.clientRoute:['admin','foundation'].includes(s.screen)?s.screen+'/'+s.adminRoute:s.screen==='today'?'today':'screen/'+s.screen;
        if(location.hash!=='#'+hash)history[first?'replaceState':'pushState'](null,'','#'+hash);
      }
    };
    Component.prototype.renderVals=function(){
      const v=render.call(this),s=this.state,perms=PERMS[s.role]||[];
      const visible=i=>i.kind==='client'?allowed(i.id,s.role):i.kind==='external'?['officeadmin','parent'].includes(clientRole(s.role)):!i.perm||perms.includes(i.perm);
      let current=null,currentGroup='Home';
      const visibleGroups=groups.map(g=>({...g,items:g.items.filter(visible)})).filter(g=>g.items.length);
      const selected=i=>i.kind==='client'?s.screen==='client'&&s.clientRoute===i.id:s.screen===i.id;
      v.nav=visibleGroups.map(g=>{
        const active=g.items.some(selected),closed=s.navClosed?.[g.title]??(!['Home','Communication'].includes(g.title)&&!active);
        return{label:g.title==='Home'?'':g.title,exp:String(!closed),rot:closed?'rotate(-90deg)':'none',show:!closed,toggle:()=>this.setState({navClosed:{...s.navClosed,[g.title]:!closed}}),items:g.items.map(i=>{
          const on=selected(i);if(on){current=i;currentGroup=g.title;}
          const old=v.nav.flatMap(g=>g.items).find(n=>n.label==='Curriculum');
          const hasSub=i.id==='curriculum'&&i.kind==='native'&&!!old;
          return{label:i.title,icon:'icons/'+i.icon+'.svg',active:String(on),badge:'',go:()=>this.mergeNavigate(i),hasSub,subOpen:hasSub&&old?.subOpen,subs:hasSub?old?.subs||[]:[],toggle:hasSub?old?.toggle:()=>{},subAria:hasSub?old?.subAria:'',subExp:String(hasSub&&old?.subOpen),subRot:hasSub?old?.subRot:'none'};
        })};
      });
      if(current){v.crumbTitle=current.title;v.crumbs=[{l:currentGroup,link:true,text:false,sep:false,go:()=>this.mergeNavigate(visibleGroups.find(g=>g.title===currentGroup).items[0])}];}
      const query=(s.cq||'').trim().toLowerCase();
      const results=visibleGroups.flatMap(g=>g.items.map(i=>({...i,group:g.title})));
      if(clientRole(s.role)==='officeadmin')results.push(...adminTools.map(i=>({...i,group:i.department+' · tools'})),...foundationTools);
      v.cmdList=results.filter(i=>!query||[i.title,i.group].join(' ').toLowerCase().includes(query)).slice(0,25).map(i=>({label:i.title,group:i.group,go:()=>this.mergeNavigate(i)}));
      v.cmdEmpty=!v.cmdList.length;
      v.roles=[...new Set([...v.roles,'Front Office','Parent','Student'])];
      v.roleBanner=false;
      v.setRole=e=>{const role=e.target.value;this.setState({role,...(s.screen==='client'&&!allowed(s.clientRoute,role)||['admin','foundation'].includes(s.screen)&&clientRole(role)!=='officeadmin'?{screen:'today'}:{})});};
      v.mergeVisible=s.screen==='client'?'block':'none';
      v.adminVisible=s.screen==='admin'?'block':'none';
      v.foundationVisible=s.screen==='foundation'?'block':'none';v.foundationFrameHeight=(s.foundationHeight||900)+'px';v.foundationFrameRef=el=>{this._foundationFrame=el;};v.foundationFrameReady=()=>this.mergeSync();
      v.mergeFrameHeight=(s.workflowHeight||900)+'px';v.adminFrameHeight=(s.adminHeight||900)+'px';
      v.mergeFrameRef=el=>{this._mergeFrame=el;};v.adminFrameRef=el=>{this._adminFrame=el;};
      v.mergeFrameReady=()=>this.mergeSync();v.adminFrameReady=()=>this.mergeSync();
      v.adminLabel=s.adminLabel||'Administration';
      v.backToDepartment=()=>this.mergeNavigate(workflow(s.returnRoute||'setup'));
      if(['admin','foundation'].includes(s.screen)){v.crumbTitle=v.adminLabel;v.crumbs=[{l:'Administration',link:false,text:true,sep:false}];}
      return v;
    };
  }};
})();
