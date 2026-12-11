async (page) => {
  const results={client:[],native:[],errors:[]};
  page.on('pageerror',error=>results.errors.push(error.message));
  const routes=await page.evaluate(()=>Object.keys(DS_MERGE_DATA.access).filter(id=>id!=='coverage'));
  for(const id of routes){
    await page.evaluate(id=>__mergedApp.mergeNavigate({kind:'client',id}),id);
    await page.waitForFunction(id=>(document.querySelector('#workflow-frame').contentWindow.location.hash.slice(1)||'home')===id,id);
    await page.waitForTimeout(35);
    results.client.push(await page.evaluate(id=>{const f=document.querySelector('#workflow-frame'),d=f.contentDocument,s=d.querySelector('.view.on');return{id,active:s?.id,title:s?.querySelector('h1')?.textContent,about:!!s?.querySelector('.merge-context'),overflow:d.documentElement.scrollWidth>d.documentElement.clientWidth+2};},id));
  }
  const native=await page.evaluate(()=>DSMerge.groups.flatMap(g=>g.items).filter(i=>i.kind==='native').map(i=>({id:i.id,title:i.title})));
  for(const item of native){
    await page.evaluate(item=>__mergedApp.mergeNavigate({kind:'native',...item}),item);
    await page.waitForTimeout(60);
    results.native.push(await page.evaluate(item=>({id:item.id,title:item.title,screen:__mergedApp.state.screen,text:document.querySelector('main')?.innerText.trim().slice(0,180)}),item));
  }
  await page.evaluate(results=>{window.__verificationResults=results;},results);
  return {clientRoutes:results.client.length,nativeScreens:results.native.length,missing:results.client.filter(x=>!x.title||!x.about),overflow:results.client.filter(x=>x.overflow).map(x=>x.id),errors:results.errors};
}
