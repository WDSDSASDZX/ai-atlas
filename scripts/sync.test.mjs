import {test} from "node:test";
import assert from "node:assert/strict";
import {mkdtemp,mkdir,writeFile,readFile,rm} from "node:fs/promises";
import {tmpdir} from "node:os";
import {join} from "node:path";
import {fileURLToPath} from "node:url";
import {execFileSync} from "node:child_process";

test("同步只读取公开档案，保留失败来源，区分正式发布与预发布", async t=>{
  const cwd=await mkdtemp(join(tmpdir(),"atlas-test-"));
  t.after(()=>rm(cwd,{recursive:true,force:true}));
  const data=join(cwd,"src/data/generated");
  const directory=join(cwd,"src/data/directory");
  await Promise.all([data,directory].map(dir=>mkdir(dir,{recursive:true})));
  const old={date:"2020-01-01",stars:3};
  const models={date:"2020-01-01",items:[]};
  await writeFile(join(data,"models.json"),JSON.stringify(models));
  await writeFile(join(data,"repos.json"),JSON.stringify({"org/keep":old,"org/refresh":old,"org/zzz":old}));
  await writeFile(join(data,"releases.json"),"{}");
  for (const name of ["refresh","keep","draft","zzz"]) {
    await writeFile(join(directory,name+".md"),["---","category: project","draft: "+(name==="draft"),
      "link: https://github.com/org/"+name,"---","正文"].join("\n"));
  }
  const mock=join(cwd,"mock.mjs");
  await writeFile(mock,`
    global.fetch=async (url,opts)=>{
      if (url.includes("draft")) process.exit(10);
      if (url.includes("zzz")) return new Response("",{status:429});
      if (url.includes("models.dev") && opts.headers.authorization) process.exit(11);
      if (url.endsWith("releases/latest")) return Response.json({tag_name:"v2",draft:false,
        prerelease:url.includes("keep"),published_at:"2025-02-12T17:00:00Z",html_url:"https://github.com/org/refresh/releases/tag/v2"});
      if (url.endsWith("refresh")) return Response.json({stargazers_count:6,forks_count:2,
        language:null,license:null,archived:false,pushed_at:"2025-01-01T00:00:00Z"});
      return new Response("",{status:503});
    };
  `);
  const script=fileURLToPath(new URL("./sync.mjs",import.meta.url));
  execFileSync(process.execPath,["--import",mock,script],{cwd,env:{GITHUB_TOKEN:"fake"},stdio:"pipe"});
  const json=async name=>JSON.parse(await readFile(join(data,name+".json"),"utf8"));
  assert.deepEqual(await json("models"),models);
  const repos=await json("repos");
  assert.deepEqual(repos["org/keep"],old);
  assert.deepEqual(repos["org/zzz"],old);
  assert.equal(repos["org/refresh"].change,3);
  const releases=await json("releases");
  assert.deepEqual(Object.keys(releases),["org/refresh"]);
  assert.equal(releases["org/refresh"].date,"2025-02-13");
});
