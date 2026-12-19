/* Femcura backend: Supabase. Paste your project URL and anon key here. */
(function(){
var SUPABASE_URL="https://udlhzeopbweldjaborsc.supabase.co",SUPABASE_ANON_KEY="sb_publishable_knGEaxPyxe5dy0FK2Ps29w_LkKjd2tB";
if(!window.supabase||/YOUR-/.test(SUPABASE_URL+SUPABASE_ANON_KEY))return;
var sb=supabase.createClient(SUPABASE_URL,SUPABASE_ANON_KEY,{auth:{flowType:"pkce"}});window.HH_SB=sb;
var ready=(async function(){var r=await sb.auth.getSession();if(!r.data.session)throw new Error("Please sign in")})();
async function uid(){return (await sb.auth.getSession()).data.session.user.id}
function ok(r){if(r.error)throw r.error;return r.data}
function snap(row,path){return{id:path.split("/").pop(),exists:!!row,data:function(){return row?row.data:undefined}}}
function live(filter,load,cb){var stop=false,run=function(){if(!stop)load().then(cb).catch(function(){})};run();
 var ch=sb.channel("hh-"+Math.random().toString(36).slice(2)).on("postgres_changes",{event:"*",schema:"public",table:"docs",filter:filter},run).subscribe();
 return function(){stop=true;sb.removeChannel(ch)}}
function doc(path){var coll=path.slice(0,path.lastIndexOf("/"));
 async function get(){return snap(ok(await sb.from("docs").select("data").eq("path",path).maybeSingle()),path)}
 return{id:path.split("/").pop(),get:get,
  set:async function(d){ok(await sb.from("docs").upsert({path:path,coll:coll,data:d,updated_at:new Date().toISOString()}))},
  update:async function(d){ok(await sb.rpc("doc_merge",{p:path,patch:d}))},
  delete:async function(){ok(await sb.from("docs").delete().eq("path",path))},
  onSnapshot:function(cb){return live("path=eq."+path,get,cb)}}}
function col(c,ord){return{doc:function(id){return doc(c+"/"+id)},orderBy:function(f,d){return col(c,[f,d])},
 onSnapshot:function(cb){return live("coll=eq."+c,async function(){var rows=ok(await sb.from("docs").select("path,data").eq("coll",c));
  if(ord)rows.sort(function(a,b){var x=a.data[ord[0]],y=b.data[ord[0]];return(x>y?1:x<y?-1:0)*(ord[1]==="desc"?-1:1)});
  var docs=rows.map(function(w){return snap(w,w.path)});return{size:docs.length,empty:docs.length===0,docs:docs,forEach:function(f){docs.forEach(f)}}},cb)}}}
var V=function(){return sb.storage.from("vault")};
window.claude={use:async function(n){await ready;
 if(n==="db")return{collection:col,doc:doc};
 if(n==="user")return{id:uid,canEdit:async function(){return!!ok(await sb.rpc("my_role"))}};
 if(n==="assets")return{
  upload:async function(f){var u=await uid(),id=Date.now().toString(36)+Math.random().toString(36).slice(2,7),p=u+"/"+id+"-"+f.name.replace(/[^\w.-]/g,"_");
   ok(await V().upload(p,f,{contentType:f.type}));var s=ok(await V().createSignedUrl(p,2592000));return{id:id,url:s.signedUrl,contentType:f.type}},
  delete:async function(id){var u=await uid(),l=ok(await V().list(u,{search:id}));if(l.length)ok(await V().remove(l.map(function(o){return u+"/"+o.name})))}};
 throw new Error(n+" is not available")}};
})();
