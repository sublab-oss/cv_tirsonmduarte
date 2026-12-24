'use strict';
const d=window.PROFILE,$=id=>document.getElementById(id);
const mk=(tag,cls,txt)=>{let n=document.createElement(tag);if(cls)n.className=cls;if(txt)n.textContent=txt;return n};
const link=(label,url)=>{let a=mk('a','',label);a.href=url;a.target='_blank';a.rel='noopener noreferrer';return a};
const norm=v=>String(v??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const match=(x,q)=>norm(Object.values(x).join(' ')).includes(norm(q.trim()));
function entry(x,cls='card'){let el=mk('article',cls);el.append(mk('h4','',x.title));if(x.meta)el.append(mk('p','meta',x.meta));if(x.detail)el.append(mk('p','detail',x.detail));return el}
function cards(id,items,cls){let e=$(id);e.replaceChildren(...items.map(x=>entry(x,cls)));if(!items.length)e.append(mk('p','empty','No hay resultados para esta búsqueda.'))}
$('profile').textContent=d.profile;
d.profiles.forEach(p=>$('profiles').append(link(p.title+' ↗',p.url)));
const statValues=[[d.publications.filter(p=>p.category==='Artículo de investigación'&&p.status.startsWith('Publicado')).length,'Artículos publicados'],[d.publications.length,'Registros de producción'],[d.projects.length,'Proyectos de investigación'],[d.teaching.length,'Instituciones de docencia']];
statValues.forEach(([n,l])=>{let e=mk('div','stat');e.append(mk('strong','',String(n)),mk('small','',l));$('stats').append(e)});
cards('education',d.education,'entry');cards('teaching',d.teaching);cards('career',d.career);
['training','specialties'].forEach(k=>d[k].forEach(x=>$(k).append(mk('li','',x))));
$('entities').textContent=d.entities;
d.events.forEach(x=>{let e=mk('div','entry');e.append(mk('p','detail',x));$('events').append(e)});
[['consulta','consulting'],['projectquery','projects'],['courtquery','court']].forEach(([input,key])=>{const f=()=>cards(key,d[key].filter(x=>match(x,$(input).value)));$(input).addEventListener('input',f);f()});
[...new Set(d.publications.map(x=>x.category))].forEach(v=>{let o=mk('option','',v);o.value=v;$('category').append(o)});
[...new Set(d.publications.map(x=>x.year).filter(Boolean))].sort().reverse().concat('Sin verificar').forEach(v=>{let o=mk('option','',v);o.value=v;$('year').append(o)});
function pubStatus(x){return x.status.startsWith('Publicado')?'published':x.status.startsWith('Publicación')?'reported':x.status.startsWith('En')?'pending':'print'}
function render(){let q=$('query').value,cat=$('category').value,y=$('year').value,st=$('status').value;let list=d.publications.filter(x=>match(x,q)&&(!cat||cat===x.category)&&(!y||y===(x.year||'Sin verificar'))&&(!st||st===pubStatus(x)));$('pubcount').textContent=list.length+' de '+d.publications.length+' registros';let el=$('publications');el.replaceChildren();for(let x of list){let item=mk('article','pub'),type=mk('div','type',x.category);if(x.year)type.append(mk('p','meta',x.year));let body=mk('div');body.append(mk('h3','',x.title),mk('p','venue',x.venue),mk('p','status',x.status));if(x.doi)body.append(mk('p','doi','DOI: '+x.doi));let links=mk('div','pub-links');if(x.doi)links.append(link('Abrir DOI ↗','https://doi.org/'+x.doi));if(x.url)links.append(link('Ver fuente ↗',x.url));if(!x.url&&!x.doi)links.append(mk('span','status','Sin enlace público'));item.append(type,body,links);el.append(item)}if(!list.length)el.append(mk('p','empty','No se encontraron registros. Cambia o limpia los filtros.'))}
['query','category','year','status'].forEach(k=>$(k).addEventListener(k==='query'?'input':'change',render));$('reset').addEventListener('click',()=>{['query','category','year','status'].forEach(k=>$(k).value='');render()});render();
$('menu').addEventListener('click',()=>{let open=$('navitems').classList.toggle('open');$('menu').setAttribute('aria-expanded',String(open))});$('navitems').querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{$('navitems').classList.remove('open');$('menu').setAttribute('aria-expanded','false')}));
