'use strict';
const $=id=>document.getElementById(id);
const shareUrl=()=>location.protocol==='file:'?'https://connect.kezoistays.com/':location.origin+location.pathname;
$('share').addEventListener('click',async()=>{
  const url=shareUrl();
  if(navigator.share){try{await navigator.share({title:'Kezoi Stays — A home, like yours',text:'Explore Kezoi Stays in Hyderabad.',url});return}catch(err){if(err.name==='AbortError')return}}
  $('share-url').value=url;$('copy-status').textContent='';$('share-dialog').showModal();
});
$('copy-link').addEventListener('click',async()=>{
  try{await navigator.clipboard.writeText($('share-url').value);$('copy-status').textContent='Link copied.'}
  catch{ $('share-url').select();$('copy-status').textContent='Select and copy the link manually.' }
});
$('save-contact').addEventListener('click',()=>{
 const card=['BEGIN:VCARD','VERSION:3.0','FN:Kezoi Stays','ORG:Kezoi Stays','TEL;TYPE=WORK,VOICE:+919052788188','EMAIL;TYPE=WORK:contact@kezoistays.com','URL:https://www.kezoistays.com/','END:VCARD',''].join('\r\n');
 const url=URL.createObjectURL(new Blob([card],{type:'text/vcard;charset=utf-8'}));
 const link=document.createElement('a');link.href=url;link.download='Kezoi-Stays.vcf';document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
});
