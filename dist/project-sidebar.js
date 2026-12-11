// Project navigation uses the same saved-project APIs as import and backup.
export function mountProjectSidebar({current,list,open,openMaterial,resumeMaterial,moveMaterial,removeMaterial,backup,create,importProject,esc,icon,onResize,onError}) {
  const panel=document.querySelector('#project-sidebar'),toggle=document.querySelector('#projects-button');
  const search=panel.querySelector('input'),entries=panel.querySelector('#project-directory');
  let projects=[],request=0,switching=false,isOpen=true;
  const collapsed=new Set();
  try { isOpen=localStorage.getItem('folio-project-sidebar')!=='closed'; } catch {}
  function render() {
    const state=current(),query=search.value.trim().toLocaleLowerCase();
    const active={id:state.projectId,provisionalReading:state.provisionalReading===true,title:state.title,nodes:state.nodes.length,docs:state.docs.length,documentNames:state.docs.map(d=>d.name)};
    const all=projects.some(p=>p.id===active.id)?projects.map(p=>p.id===active.id?active:p):[active,...projects];
    const matches=all.filter(p=>!p.provisionalReading).filter(p=>[p.title,...(p.documentNames||[])].join(' ').toLocaleLowerCase().includes(query));
    panel.querySelector('#project-total').textContent=all.filter(p=>!p.provisionalReading).length;
    const scroller=panel.querySelector('.project-sidebar-scroll')??entries;
    const scroll=scroller.scrollTop;
    entries.innerHTML=matches.length?matches.map(p=>`<div class="project-entry${p.id===state.projectId?' active':''}"><button class="project-open" data-open-project="${esc(p.id)}" aria-label="${p.id===state.projectId?'当前项目':'打开项目'}" aria-current="${p.id===state.projectId}" ${switching?'disabled':''}><span class="project-folder">${icon('book')}</span><span><strong>${esc(p.title||'未命名项目')}</strong><small>${p.docs} 份资料 · ${p.nodes} 个节点${p.id===state.projectId?' · 当前':''}</small></span></button><button class="icon-button project-backup" data-backup-project="${esc(p.id)}" title="下载完整备份" aria-label="下载完整备份">${icon('download')}</button></div>`).join(''):'<p class="project-directory-message">没有找到匹配的项目，试试项目名或资料名。</p>';
    for(const row of entries.querySelectorAll('.project-entry')){
      const project=row.querySelector('[data-open-project]');
      const isActive=project.dataset.openProject===state.projectId;
      project.setAttribute('aria-expanded',String(isActive&&!collapsed.has(state.projectId)));
      if(!isActive||collapsed.has(state.projectId))continue;
      const materials=document.createElement('ul');
      materials.className='project-materials';
      for(const doc of state.docs){
        const item=document.createElement('li');
        const openButton=document.createElement('button');
        openButton.dataset.material=doc.id;
        openButton.textContent=doc.name;
        if(doc.id===state.activeDoc)openButton.setAttribute('aria-current','true');
        item.append(openButton);
        if(resumeMaterial&&(doc.provenance?.dropinTask||doc.id.startsWith('dropin-learning-'))){
          const resumeButton=document.createElement('button');
          resumeButton.dataset.resumeMaterial=doc.id;
          resumeButton.textContent='下次接着读';
          item.append(resumeButton);
        }
        item.draggable=true;
        item.ondragstart=event=>{
          event.dataTransfer.setData('application/x-folio-project-material',JSON.stringify({project:state.projectId,document:doc.id}));
          event.dataTransfer.effectAllowed='move';
        };
        const remove=document.createElement('button');
        remove.dataset.removeMaterial=doc.id;
        remove.textContent='移除资料';
        item.append(remove);
        materials.append(item);
      }
      row.after(materials);
    }
    scroller.scrollTop=scroll;
  }
  async function refresh() {
    if(!isOpen)return;
    const version=++request;
    try { const result=await list();if(version!==request)return;projects=result;render();panel.querySelector('#project-directory-error').textContent=''; }
    catch(e){if(version===request)panel.querySelector('#project-directory-error').textContent='项目列表读取失败，请点击刷新重试。';}
  }
  function setOpen(value) {
    isOpen=value;panel.classList.toggle('hidden',!value);
    toggle.setAttribute('aria-expanded',String(value));toggle.title=value?'收起项目栏':'展开项目栏';
    try { localStorage.setItem('folio-project-sidebar',value?'open':'closed'); } catch {}
    if(value){render();void refresh();}else toggle.focus({preventScroll:true});
    onResize();
  }
  toggle.onclick=()=>setOpen(!isOpen);
  panel.querySelector('#projects-collapse').onclick=()=>setOpen(false);
  panel.querySelector('#projects-refresh').onclick=refresh;
  panel.querySelector('#new-project').onclick=create;
  panel.querySelector('#import-project').onclick=importProject;
  search.oninput=render;
  search.onkeydown=e=>{if(e.key==='Escape'&&search.value){e.stopPropagation();search.value='';render();}};
  const materialType='application/x-folio-project-material';
  const dropProject=event=>event.target.closest('.project-entry')?.querySelector('[data-open-project]')?.dataset.openProject;
  entries.ondragover=event=>{
    if(dropProject(event)&&event.dataTransfer.types.includes(materialType)){
      event.preventDefault();event.dataTransfer.dropEffect='move';
    }
  };
  entries.ondrop=async event=>{
    const target=dropProject(event);
    const payload=event.dataTransfer.getData(materialType);
    if(!target||!payload||switching)return;
    event.preventDefault();switching=true;
    try{await moveMaterial(JSON.parse(payload),target);}
    catch(error){onError(error.message);}
    finally{switching=false;render();void refresh();}
  };
  entries.onclick=async e=>{
    const button=e.target.closest('[data-open-project],[data-backup-project],[data-material],[data-resume-material],[data-remove-material]');if(!button||switching)return;
    if(button.dataset.material||button.dataset.resumeMaterial||button.dataset.removeMaterial){
      switching=true;
      try{
        if(button.dataset.material)await openMaterial(button.dataset.material);
        else if(button.dataset.resumeMaterial)await resumeMaterial(button.dataset.resumeMaterial);
        else await removeMaterial(button.dataset.removeMaterial);
      }catch(error){onError(error.message);}finally{switching=false;render();}
      return;
    }
    const id=button.dataset.openProject||button.dataset.backupProject;
    if(button.hasAttribute('data-backup-project')) {try{await backup(id);}catch(error){onError(error.message);}return;}
    if(id===current().projectId){
      if(collapsed.has(id))collapsed.delete(id);else collapsed.add(id);
      render();
      return;
    }
    collapsed.delete(id);
    switching=true;render();
    try {await open(id);}catch(error){onError(error.message);}finally{switching=false;render();void refresh();}
  };
  window.addEventListener('focus',()=>void refresh());
  window.addEventListener('folio-project-saved',()=>void refresh());
  // Defer layout adjustment until app bootstrap has initialized its resize timer.
  queueMicrotask(()=>setOpen(isOpen));
  return {refresh,render};
}
