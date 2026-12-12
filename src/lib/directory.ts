import { withBase } from "@util/paths";

interface Row { entry: string; title: string; description: string }
interface DevRow extends Row { text:string; category:string; tag:string[]; topic:string[]; event:string; date:string; featured:string }
type Result = {data():Promise<{meta:Row}>};
type Pagefind = {search(q:string|null, options:object):Promise<{results:Result[]}>};
const size = 12;

export function initDirectory() {
  const form = document.querySelector<HTMLFormElement>("#filters")!;
  const target = document.querySelector("#results")!;
  const match = document.querySelector<HTMLAnchorElement>("#model-match")!;
  const models: string[] = JSON.parse(match.dataset.models!);
  const count = document.querySelector("#result-count")!;
  const pager = document.querySelector<HTMLElement>("#pager")!;
  const prev = document.querySelector<HTMLButtonElement>("#prev")!;
  const next = document.querySelector<HTMLButtonElement>("#next")!;
  const params = new URLSearchParams(location.search);
  for (const element of form.elements) {
    if (!(element instanceof HTMLInputElement || element instanceof HTMLSelectElement)) continue;
    const value = params.get(element.name);
    if (!value) continue;
    if (element instanceof HTMLInputElement && element.type==="checkbox") element.checked = value==="1";
    else if (element instanceof HTMLInputElement || [...element.options].some(o=>o.value===value)) element.value=value;
  }

  let page = Math.max(1,parseInt(params.get("page") || "1") || 1);
  let sequence = 0;
  let timer = 0;
  let engine: Pagefind | undefined;
  const dev:DevRow[] | null = import.meta.env.DEV ? JSON.parse(document.querySelector("#dev-data")!.textContent!) : null;

  async function search(query:string, filters:Record<string,string>, order:string) {
    if (dev) {
      const words = query.toLowerCase().split(/\s+/);
      const rows = dev.filter(row=>
        (!filters.featured || row.featured===filters.featured) &&
        (!filters.tag || row.tag.includes(filters.tag)) &&
        (!filters.topic || row.topic.includes(filters.topic)) &&
        (!filters.month || row.event.startsWith(filters.month)) &&
        (!filters.category || row.category===filters.category) &&
        words.every(word=>row.text.includes(word)));
      if (order==="title") rows.sort((a,b)=>a.title.localeCompare(b.title,"zh"));
      if (order==="oldest" || order==="newest") rows.sort((a,b)=>a.date.localeCompare(b.date)*(order==="oldest"?1:-1));
      if (order==="event-oldest") rows.sort((a,b)=>(a.event || "9999").localeCompare(b.event || "9999"));
      if (order==="event-newest") rows.sort((a,b)=>b.event.localeCompare(a.event));
      return rows.map(meta=>({data:async()=>({meta})}));
    }
    const path = withBase("pagefind/pagefind.js");
    engine ??= await import(/* @vite-ignore */ path) as Pagefind;
    const sort = order==="event-oldest" ? {eventAsc:"asc"} : order==="event-newest" ? {eventDesc:"desc"} :
      order==="title" ? {title:"asc"} : order==="oldest" ? {date:"asc"} :
      order==="newest" ? {date:"desc"} : order==="featured" || !query ? {priority:"desc"} : undefined;
    return (await engine.search(query || null,{filters,sort})).results;
  }

  async function update() {
    const request = ++sequence;
    const values = new URLSearchParams();
    for (const [key,value] of new FormData(form)) if (value) values.set(key,String(value));
    const {q="", sort="", ...filters} = Object.fromEntries(values);
    count.textContent="检索中…";
    try {
      const results = await search(q.trim(),filters,sort);
      if (request!==sequence) return;
      const pages = Math.ceil(results.length/size);
      page = Math.min(page,pages || 1);
      const rows = await Promise.all(results.slice((page-1)*size,page*size).map(r=>r.data()));
      if (request!==sequence) return;
      if (page>1) values.set("page",String(page));
      history.replaceState(null,"",location.pathname+(values.size?"?"+values:""));
      const term=q.trim().toLowerCase();
      const matches = term && (!filters.category || filters.category==="model") && !filters.featured && !filters.tag && !filters.topic && !filters.month
        ? models.filter(text=>text.includes(term)).length : 0;
      match.hidden=!matches;
      match.textContent="在模型库中查看 "+matches+" 个匹配的模型规格 →";
      match.href=withBase("models/?q="+encodeURIComponent(term));
      count.textContent = results.length+" 条结果";
      target.replaceChildren(...rows.map(({meta})=>{
        const link = document.createElement("a");
        link.className="result-row";
        link.href=withBase("entry/"+meta.entry+"/?from="+encodeURIComponent(location.pathname+location.search));
        const title=document.createElement("strong");
        title.textContent=meta.title;
        const description=document.createElement("p");
        description.textContent=meta.description;
        link.append(title,description);
        return link;
      }));
      if (!rows.length && !matches) target.textContent="没有匹配的记录，请尝试其他关键词或清除筛选。";
      pager.hidden=pages<=1;
      prev.disabled=page===1;
      next.disabled=page===pages;
      pager.querySelector("span")!.textContent=page+" / "+pages;
    } catch (error) {
      if (request!==sequence) return;
      console.error(error);
      match.hidden=true;
      count.textContent="搜索暂不可用";
      target.textContent="索引加载失败，请刷新页面重试。";
      pager.hidden=true;
    }
  }
  function refresh() {
    sequence++;
    page=1;
    clearTimeout(timer);
    timer=window.setTimeout(update,150);
  }
  form.addEventListener("submit",event=>{event.preventDefault();refresh();});
  form.addEventListener("input",refresh);
  form.addEventListener("reset",refresh);
  function turn(delta:number) {
    page+=delta;
    update();
    form.scrollIntoView();
  }
  prev.onclick=()=>turn(-1);
  next.onclick=()=>turn(1);
  update();
}
