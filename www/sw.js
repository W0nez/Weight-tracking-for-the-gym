var C='gym-cache-1',SC=self.registration.scope;
self.addEventListener('install',function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll([SC,SC+'index.html'])}).catch(function(){}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==C}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){var r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 e.respondWith(new Promise(function(res){var done=false;
  function cached(){return caches.match(r.url).then(function(m){return m||caches.match(SC)})}
  function give(x){if(!done){done=true;res(x)}}
  var t=setTimeout(function(){cached().then(function(m){if(m)give(m)})},4000);
  fetch(r.url,{cache:'no-store'}).then(function(x){clearTimeout(t);if(x.ok){var cp=x.clone();caches.open(C).then(function(c){c.put(r.url,cp)})}give(x)})
  .catch(function(){clearTimeout(t);cached().then(function(m){give(m||Response.error())})})}))});
