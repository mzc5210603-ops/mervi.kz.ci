/* REGEXIA */
(function(){
'use strict';
var $=function(s){return document.querySelector(s)};
var QUICK=[['邮箱','\\b[\\w.]+@[\\w.]+\\.\\w+\\b'],['手机号','1[3-9]\\d{9}'],['URL','https?://[^\\s]+'],['数字','\\d+'],['中文','[\\u4e00-\\u9fa5]+'],['IP','\\d{1,3}(\\.\\d{1,3}){3}'],['日期','\\d{4}-\\d{2}-\\d{2}'],['空白','\\s+']];
$('#quick').innerHTML=QUICK.map(function(q){return '<span data-p="'+q[1].replace(/"/g,'&quot;')+'">'+q[0]+'</span>'}).join('');
Array.prototype.forEach.call($('#quick').children,function(s){s.addEventListener('click',function(){$('#pat').value=s.getAttribute('data-p');run()})});
function esc(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
function run(){
  var pat=$('#pat').value,flags=$('#flags').value,text=$('#text').value,box=$('#matches'),cnt=$('#count');
  if(!pat){box.textContent='输入正则表达式开始匹配';cnt.textContent='0';return}
  var re;try{re=new RegExp(pat,flags)}catch(e){box.textContent='表达式错误: '+e.message;cnt.textContent='0';return}
  var ms=[],m,guard=0;
  while((m=re.exec(text))!==null&&guard<500){ms.push({i:m.index,v:m[0]});if(m[0]==='')re.lastIndex++;guard++;if(!flags.includes('g'))break}
  cnt.textContent=ms.length;
  if(!ms.length){box.textContent='没有匹配结果';return}
  var html='',pos=0;
  ms.forEach(function(x){html+=esc(text.slice(pos,x.i))+'<mark>'+esc(x.v)+'</mark>';pos=x.i+x.v.length});
  html+=esc(text.slice(pos));
  box.innerHTML=html;
}
['#pat','#flags','#text'].forEach(function(id){$(id).addEventListener('input',run)});
run();
})();
