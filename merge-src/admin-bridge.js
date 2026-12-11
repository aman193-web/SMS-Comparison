window.DSAdminBridge = {install(Component, screens, stateKey='screen', channel='admin') {
  const mount=Component.prototype.componentDidMount;
  const update=Component.prototype.componentDidUpdate;
  Component.prototype.componentDidMount=function(){
    mount?.call(this);
    window.__adminApp=this;
    const post=()=>{if(document.body.clientWidth>20)parent.postMessage({type:'ds-'+channel+'-height',height:document.querySelector('main')?.getBoundingClientRect().bottom||document.body.scrollHeight},location.origin);};
    new ResizeObserver(post).observe(document.body);
    addEventListener('message',e=>{
      if(e.source!==parent||e.origin!==location.origin||e.data?.type!=='ds-'+channel+'-route')return;
      if(screens.includes(e.data.route)){
        this.setState({[stateKey]:e.data.route,mergeBridgeToken:e.data.token,drawer:null,menu:false});
      }
    });
    parent.postMessage({type:'ds-'+channel+'-ready'},location.origin);
  };
  Component.prototype.componentDidUpdate=function(...args){update?.apply(this,args);if(typeof this.state.mergeBridgeToken==='number')parent.postMessage({type:'ds-'+channel+'-current',route:this.state[stateKey],token:this.state.mergeBridgeToken},location.origin);};
}};
