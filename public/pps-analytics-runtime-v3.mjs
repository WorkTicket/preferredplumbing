/** Optional GA4 implementation. Called only from affirmative-consent controller. */
export function createAnalytics(win,doc,gaId,debug=false) {
 let active=false,configured=false,loaded=false;
 const consent=allowed=>({analytics_storage:allowed?"granted":"denied",ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied"});
 function activate(){
  if(active)return; active=true;
  win["ga-disable-"+gaId]=false;
  if(!configured){
   configured=true;win.dataLayer=win.dataLayer||[];
   win.gtag=win.gtag||function(){win.dataLayer.push(arguments)};
   win.gtag("consent","default",consent(true));win.gtag("js",new Date());
   win.gtag("config",gaId,{debug_mode:debug,page_location:win.location.origin+win.location.pathname,allow_google_signals:false,allow_ad_personalization_signals:false});
  }else win.gtag("consent","update",consent(true));
  if(!loaded){loaded=true;const el=doc.createElement("script");el.async=true;el.src="https://www.googletagmanager.com/gtag/js?id="+encodeURIComponent(gaId);doc.head.appendChild(el);}
 }
 function deactivate(){
  if(!active)return;active=false;win["ga-disable-"+gaId]=true;
  if(configured)win.gtag("consent","update",consent(false));
 }
 function track(name,params){
  if(!active||win.navigator.globalPrivacyControl===true||win.navigator.doNotTrack==="1")return;
  if(debug)console.log("[pps]",name,params);win.gtag("event",name,params);
 }
 return {activate,deactivate,track};
}
