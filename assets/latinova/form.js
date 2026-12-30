/* Latinova take-part form: shows the chosen role and keeps messages in the visitor's language.
   Sending itself is done by assets/js/contact.js (same check and gateway as the contact page). */
(function(){
var f=document.getElementById("contact-form"),sel=document.getElementById("topic");
function show(){[].forEach.call(document.querySelectorAll(".role"),function(e){e.hidden=e.getAttribute("data-role")!==sel.value})}
sel.addEventListener("change",show);show();
f.addEventListener("reset",function(){var v=sel.value;setTimeout(function(){sel.value=v;show()},0)});
/* VAIGA receives the English role name, whatever language the visitor reads */
document.addEventListener("submit",function(){
var o=sel.options[sel.selectedIndex],shown=o.text,en=document.querySelector('.role[data-role="'+sel.value+'"]').getAttribute("data-en");
o.text="LATINOVA – "+en;setTimeout(function(){o.text=shown},0)},true);
/* translate the messages that contact.js writes */
var obs=new MutationObserver(tr),opt={childList:true,subtree:true,characterData:true};
function tr(){obs.disconnect();var w=document.createTreeWalker(f,NodeFilter.SHOW_TEXT),n;
while((n=w.nextNode())){if(!n.parentNode.closest(".msg-box,.robot-st"))continue;
var k=n.nodeValue.trim(),key=k.indexOf("Sending did not work")===0?"Sending did not work. Your message is still here. Please try again, or send it by e-mail instead:":k;
if(k&&window.T(key)!==k)n.nodeValue=n.nodeValue.replace(k,window.T(key))}
obs.observe(f,opt)}
obs.observe(f,opt);
})();
// schoon adres: haal .html uit de adresbalk (GitHub Pages serveert de pagina ook zonder)
if(location.protocol!=='file:'&&/\.html$/.test(location.pathname))history.replaceState(history.state,'',location.pathname.slice(0,-5)+location.search+location.hash);
