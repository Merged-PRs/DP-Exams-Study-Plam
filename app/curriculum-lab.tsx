'use client';

import { useState } from 'react';
import './labs.css';

export type LabProgress = {
  startedAt?: string;
  lastAttempt?: string;
  completedAt?: string;
  completedSteps: string[];
  attemptedExercises: string[];
  quizScore: number | null;
};

export type TopicLab = { id: string; topic: string; domainId: string; domainTitle: string; group: string; guide: { overview: string; why: string; code: string; explain: string; trap: string; scenario: string }; };

type Profile = { name: string; engine: string; cost: string; prerequisites: string[]; setup: string[]; docs: string[]; alternative: string };

const localProfile: Profile = {
  name: 'Local SQL Server 2025 + SSMS', engine: 'SQL Server 2025 Developer or Express; SSMS 21 or later; Windows local instance. Use the specified SQL version in the guide for release-specific syntax.',
  cost: 'No cloud resource required. Developer is licensed for development and test, not production. SQL Server Express is free with feature and capacity limits.',
  prerequisites: ['Windows device with administrator access for installation.', 'SQL Server Database Engine and SSMS; install the engine separately from SSMS.', 'A clean lab database; do not run setup scripts against a database with important data.'],
  setup: ['Download SQL Server 2025 Developer or Express from Microsoft SQL Server downloads. Run setup and select Database Engine Services; use a default instance or record the named instance.', 'During Database Engine Configuration, add your Windows user as a SQL Server administrator. Complete installation and verify the SQL Server service is running.', 'Download and install SSMS. Open it, select Database Engine, and connect with Windows Authentication to localhost or localhost\\SQLEXPRESS.', 'Select New Query and run SELECT @@VERSION, DB_NAME();. Confirm the version and connection before continuing.'],
  docs: ['https://www.microsoft.com/en-us/sql-server/sql-server-downloads', 'https://learn.microsoft.com/en-us/sql/database-engine/install-windows/install-sql-server-from-the-installation-wizard-setup?view=sql-server-ver17', 'https://learn.microsoft.com/en-us/ssms/install/install'],
  alternative: 'On macOS/Linux, use a supported SQL Server container or connect to Azure SQL; SSMS is Windows-only, so use VS Code with the MSSQL extension or Azure Data Studio alternatives as Microsoft supports them.',
};

const azureProfile: Profile = {
  name: 'Azure SQL Database + Microsoft Entra', engine: 'New Azure SQL Database using the current Free offer when available; SSMS or VS Code; Microsoft Entra authentication. Feature support differs from SQL Server and Fabric.',
  cost: 'Requires an Azure subscription. Confirm the portal shows “Free offer applied” and estimated monthly cost $0. Select auto-pause at the free limit. Continuing after limits can incur charges; delete lab resources when finished.',
  prerequisites: ['Azure account and subscription, a resource group, and rights to create SQL resources.', 'A Microsoft Entra administrator for the SQL logical server and a client IP allowed by the firewall.', 'SSMS or VS Code with MSSQL extension; use Microsoft Entra authentication where this lab requires passwordless identity.'],
  setup: ['Open Azure SQL hub in the Azure portal and choose Start free on Create a database. Confirm the Free offer applied banner and zero estimated cost before deployment.', 'Choose a new database and logical server. Select pause the database until next month when free limits are reached; review every cost option before Create.', 'On the logical server, set the Microsoft Entra administrator. Under Networking, add only your current client IP; remove the rule after the exercise.', 'Connect from SSMS or VS Code with Microsoft Entra authentication. Create a database principal for the named identity, grant only the lab permissions, then run SELECT @@VERSION, DB_NAME();.'],
  docs: ['https://learn.microsoft.com/en-us/azure/azure-sql/database/free-offer?view=azuresql', 'https://learn.microsoft.com/en-us/azure/azure-sql/database/authentication-aad-configure', 'https://learn.microsoft.com/en-us/ssms'],
  alternative: 'Use the local SQL Server profile for SQL-only features. Managed Identity, Microsoft Entra-only access, Azure Monitor integrations, and Azure resource triggers require Azure; local user impersonation is not equivalent.',
};

const fabricProfile: Profile = {
  name: 'Microsoft Fabric workspace and SQL database', engine: 'Fabric tenant/workspace with the relevant workload enabled; Fabric SQL database or Warehouse as named in the topic. SQL surface and feature status vary by Fabric item.',
  cost: 'A Fabric trial or paid capacity can be required. Capacity use can be billable; check tenant eligibility, trial expiry, capacity pause/resume behavior, and billing before creating items. This lab content does not provision resources.',
  prerequisites: ['Work or school identity in a Fabric-enabled tenant; workspace creation permission.', 'A Fabric trial or assigned capacity if your tenant requires it.', 'A Fabric SQL database or Warehouse; do not assume the two SQL surfaces expose identical features.'],
  setup: ['Sign in to Microsoft Fabric and create or select a workspace where you have contributor access.', 'Confirm whether the target is SQL database, Warehouse, lakehouse SQL analytics endpoint, or another item. The endpoint is not interchangeable with the writable SQL database surface.', 'Create the item required by the lab, open its SQL query editor, and record the item type and region.', 'Run SELECT 1; and verify the query editor succeeds. Check the official feature matrix for the selected Fabric SQL surface before using feature-specific syntax.'],
  docs: ['https://learn.microsoft.com/en-us/fabric/database/sql/overview', 'https://learn.microsoft.com/en-us/fabric/get-started/fabric-trial'],
  alternative: 'Where the same SQL feature is supported, use SQL Server 2025 or Azure SQL for a no-Fabric practice path. Copilot in Fabric, lakehouse endpoints, and Fabric-only capabilities have no exact local substitute.',
};

const projectProfile: Profile = {
  name: 'VS Code SQL Database Projects + local SQL Server', engine: 'VS Code, Microsoft SQL Database Projects extension, .NET SDK supported by the project, Git, SQL Server Developer/Express, and SqlPackage.',
  cost: 'Local build/test is no-cost. Publishing to Azure SQL requires an Azure subscription and may incur charges. Keep credentials out of source control.',
  prerequisites: ['Install VS Code and the Microsoft SQL Database Projects extension.', 'Install .NET SDK version supported by the project and Git; install SqlPackage as a .NET tool if needed.', 'Use local SQL Server for a safe target database and create a separate lab database.'],
  setup: ['Install VS Code from Microsoft and open Extensions. Install Microsoft SQL Database Projects (mssql).', 'Install the supported .NET SDK from dotnet.microsoft.com and Git from git-scm.com. In a terminal, verify dotnet --info and git --version.', 'Create a new SQL Database Project from the command palette. Choose the SQL Server target platform that matches the practice instance.', 'Connect to the local instance, import or add the lab schema, build the project, and verify a DACPAC appears under bin/Debug or bin/Release.'],
  docs: ['https://learn.microsoft.com/en-us/sql/tools/sql-database-projects/sql-database-projects?view=sql-server-ver17', 'https://learn.microsoft.com/en-us/sql/tools/sql-database-projects/sql-projects-automation?view=sql-server-ver17', 'https://learn.microsoft.com/en-us/sql/tools/sqlpackage/sqlpackage-download'],
  alternative: 'A local SQL Server instance works for project build and integration tests. Azure DevOps/GitHub pipeline execution needs an account; hosted runners have usage limits and may incur charges.',
};

const dabProfile: Profile = {
  name: 'Local SQL Server + Data API builder', engine: '.NET 8 or newer; Docker Desktop optional; Data API builder CLI/container; SQL Server database. REST, GraphQL, and MCP exposure must be secured before sharing.',
  cost: 'Local SQL Server and DAB are suitable for a no-cloud lab. Hosted Azure SQL, Container Apps, or Redis cache can incur charges. Never expose anonymous write permissions beyond disposable local data.',
  prerequisites: ['Install .NET 8+ and Docker Desktop if using the container quickstart.', 'Install the Data API builder CLI as a global dotnet tool; confirm `dab --version`.', 'Use the local relational lab database or an isolated SQL container. Keep the connection string in an environment variable or .env excluded from Git.'],
  setup: ['Install .NET 8 or newer from Microsoft. Install Docker Desktop if you choose the container path and verify `docker --version`.', 'In PowerShell or a terminal, run `dotnet tool install --global Microsoft.DataApiBuilder`; reopen the terminal and run `dab --version`.', 'Create a dedicated config folder. Initialize DAB with database type mssql, local connection configuration from an environment variable, and only the endpoints needed.', 'Add one entity with explicit least-privilege permissions, run `dab validate`, then `dab start`. Keep local-only host binding and configure exact CORS origins before browser calls.'],
  docs: ['https://learn.microsoft.com/en-us/azure/data-api-builder/quickstart/basic-sql', 'https://learn.microsoft.com/en-us/azure/data-api-builder/command-line/', 'https://learn.microsoft.com/en-us/azure/data-api-builder/configuration/entities'],
  alternative: 'DAB supports local SQL Server for development. Azure authentication, managed identity, hosted MCP, and cloud deployment require their corresponding Azure services and permissions.',
};

const copilotProfile: Profile = {
  name: 'VS Code + GitHub Copilot / MCP tools', engine: 'Current VS Code, GitHub Copilot access for Copilot labs, an isolated Git repository, and only the MCP server/client named by the lab. Fabric Copilot additionally needs eligible Fabric capacity.',
  cost: 'A GitHub Copilot plan may be required. Fabric Copilot may require paid capacity and eligible tenant settings. Do not place secrets or production customer records in prompts.',
  prerequisites: ['Install VS Code and sign in with an account that has access to the named Copilot feature.', 'Use a disposable repository and database. For MCP, install only a server from a trusted source and inspect its configured tools and permissions.', 'Use mock data and a read-only identity unless the exact task requires writes.'],
  setup: ['Install VS Code and the relevant official GitHub Copilot extension(s); sign in and confirm the feature is enabled by your organization.', 'Open a clean lab repository. Add a repository instruction file with project dialect/version and security requirements; keep credentials out.', 'For MCP, configure one trusted server endpoint using the official client instructions. Inspect its tools and use the smallest read-only scope available.', 'Run a harmless read-only prompt against mock data; verify the returned suggestion manually and do not let a tool apply changes without review.'],
  docs: ['https://docs.github.com/en/copilot/customizing-copilot/adding-repository-custom-instructions-for-github-copilot', 'https://learn.microsoft.com/en-us/azure/data-api-builder/mcp/overview', 'https://learn.microsoft.com/en-us/fabric/get-started/copilot-fabric-overview'],
  alternative: 'Read and review instruction files without a Copilot subscription. No local substitute reproduces the hosted Copilot model or real Fabric Copilot permissions.',
};

const foundryProfile: Profile = {
  name: 'SQL Server 2025 / Azure SQL + Azure AI Foundry model endpoint', engine: 'SQL Server 2025 for preview SQL AI features (check database-scoped preview settings) or an Azure SQL service whose feature page marks the capability GA. Model integration needs a deployed, permitted endpoint.',
  cost: 'A model deployment, Fabric capacity, or Azure SQL compute can incur charges. Use the smallest permitted deployment, set budgets/quotas, never include sensitive text, and delete or stop paid resources after the lab.',
  prerequisites: ['Local database access for staging documents and vectors. SQL Server 2025 Developer is for non-production; vector index/search are preview in SQL Server 2025.', 'For real embeddings/model calls, an Azure AI Foundry or Azure OpenAI resource with a deployed model and appropriate access. Model availability and pricing vary by region and SKU.', 'Store endpoint credentials in a secret store or environment variable. Never paste keys into SQL files or commit them.'],
  setup: ['Create an isolated SQL 2025 Developer database or use an Azure SQL database that supports the exact feature. Verify the official feature availability table and preview state first.', 'For model calls, create an Azure AI Foundry project, select a region/model that supports the required task and output format, then deploy it following current portal guidance.', 'Record the endpoint/model identifier and place credentials in a local environment variable or Azure Key Vault. Grant only the required model invocation role.', 'Start with synthetic documents and a tiny query set. Generate or load vectors, compare retrieval results, and monitor endpoint usage and database compute.'],
  docs: ['https://learn.microsoft.com/en-us/sql/sql-server/ai/vectors?view=sql-server-ver17', 'https://learn.microsoft.com/en-us/azure/ai-foundry/what-is-ai-foundry', 'https://learn.microsoft.com/en-us/azure/azure-sql/database/free-offer?view=azuresql'],
  alternative: 'For retrieval and ranking exercises, the lab can use small deterministic sample vectors. That tests SQL distance/search behavior only; it does not validate embedding quality or a real model deployment.',
};

function profileFor(lab: TopicLab): Profile {
  const text = `${lab.topic} ${lab.group} ${lab.guide.code} ${lab.guide.scenario}`.toLowerCase();
  if (/copilot|mcp|instruction files|model options/.test(text)) return copilotProfile;
  if (/data api builder|\bdab\b|graphql|rest endpoint|endpoint security/.test(text)) return dabProfile;
  if (/managed identity|passwordless|azure monitor|application insights|log analytics|logic apps|azure functions|foundry|sp_invoke_external_rest_endpoint|send results to a language model|external models|embeddings|vector|rag/.test(text)) {
    if (/fabric|copilot/.test(text)) return fabricProfile;
    if (/vector|full-text|hybrid/.test(text) && !/model endpoint|sp_invoke|external models|embeddings|rag/.test(text)) return localProfile;
    return foundryProfile;
  }
  if (/sql database project|SDK-style|source control|branch|pull request|schema drift|testing strategy|pipeline|secrets management|deploy changes|reference and static data/.test(text)) return projectProfile;
  if (/query performance insight|azure sql|auditing|passwordless/.test(text)) return azureProfile;
  return localProfile;
}

const statusFrom = (p: LabProgress) => {
  if (!p.startedAt) return 'Not started';
  if (p.completedSteps.length === 3 && p.attemptedExercises.length > 0 && p.quizScore === 3) return 'Mastered';
  if (p.completedSteps.length === 3 && (p.quizScore ?? 0) >= 2) return 'Completed';
  if (p.completedSteps.length === 3) return 'Practiced';
  return 'Learning';
};

export default function CurriculumLabWorkspace({ lab, nextLab, progress, onSave, onBack, onOpenNext, onOpenNotes, onOpenQuiz }: {
  lab: TopicLab; nextLab?: TopicLab; progress: LabProgress; onSave: (value: LabProgress) => void; onBack: () => void; onOpenNext: () => void;
  onOpenNotes: (topic: string) => void; onOpenQuiz: () => void;
}) {
  const [tab, setTab] = useState<'overview'|'setup'|'guided'|'exercises'|'check'>('overview');
  const [activeStep, setActiveStep] = useState(0);
  const [editor, setEditor] = useState(lab.guide.code);
  const [quizAnswers, setQuizAnswers] = useState<number[]>([]);
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const profile = profileFor(lab);
  const status = statusFrom(progress);
  const title = `Practice ${lab.topic}`;
  const steps = [
    { id:'setup', title:'Prepare the right environment', why:`This feature must be used on the correct product and version. ${profile.engine}`, code:'SELECT @@VERSION AS EngineVersion, DB_NAME() AS CurrentDatabase;', expected:'One row identifies the connected SQL engine and current database. Record both before using feature-specific syntax.', verify:'Compare your engine and version to the prerequisites above and the linked feature documentation.', trouble:'If the environment does not support the feature, stop here. Use the named alternative profile only for the part it supports; do not treat different products as interchangeable.' },
    { id:'implement', title:`Implement ${lab.topic}`, why:lab.guide.why, code:lab.guide.code, expected:lab.guide.explain, verify:'Run the example in the isolated environment. Compare the actual result or object configuration with the expected behavior described here; capture any error text and check the platform/version before changing syntax.', trouble:lab.guide.trap },
    { id:'validate', title:'Check the result against the scenario', why:'A command completing successfully does not prove the design meets the requirement. Inspect the result, security boundary, or query behavior that this scenario depends on.', code:lab.guide.code, expected:`For the scenario “${lab.guide.scenario}”, verify the concrete guarantee described in the explanation: ${lab.guide.explain}`, verify:`Use the linked official documentation to confirm the limitation, permission, and product-version requirement. Record the real output from your environment; the website does not manufacture runtime results.`, trouble:`If the result differs, check this common trap first: ${lab.guide.trap}` },
  ];
  const quizItems = [
    { prompt:`What is the central design reason for ${lab.topic} in this scenario?`, choices:[lab.guide.why,'It removes the need to validate requirements or inspect data.','It guarantees identical behavior across every SQL product.'], answer:0, why:lab.guide.why },
    { prompt:'What should a successful practical run demonstrate?', choices:['That the command was submitted, regardless of result.',lab.guide.explain,'That the implementation needs no version or permission review.'], answer:1, why:lab.guide.explain },
    { prompt:'Which caution should you apply while adapting this implementation?', choices:['Assume all users, services, and data are equally trusted.',lab.guide.trap,'Skip verification if the sample compiles.'], answer:1, why:lab.guide.trap },
  ].map((item, index) => {
    const seed = [...lab.topic].reduce((sum, char) => sum + char.charCodeAt(0), index);
    const shift = seed % item.choices.length;
    return { ...item, choices: [...item.choices.slice(shift), ...item.choices.slice(0, shift)], answer: (item.answer - shift + item.choices.length) % item.choices.length };
  });
  const quizScore = quizAnswers.reduce((score,answer,index)=>score+(answer===quizItems[index]?.answer?1:0),0);

  function update(patch: Partial<LabProgress>) {
    const now = new Date().toISOString();
    const next = { ...progress, ...patch, startedAt: progress.startedAt || now, lastAttempt: now };
    if (next.completedSteps.length >= 3 && (next.quizScore ?? 0) >= 2) next.completedAt = progress.completedAt || now;
    onSave(next);
  }
  function completeStep(id: string) {
    if (!progress.completedSteps.includes(id)) update({ completedSteps:[...progress.completedSteps,id] });
  }
  async function copy(value: string) { try { await navigator.clipboard.writeText(value); } catch { /* Clipboard can be unavailable in non-secure contexts. */ } }
  function setStep(index: number) { setActiveStep(index); setEditor(steps[index].code); }
  function submitQuiz() {
    if (quizAnswers.length !== quizItems.length || quizAnswers.some(answer=>answer===undefined)) return;
    const score = quizScore;
    update({ quizScore:Math.max(progress.quizScore ?? 0,score) });
    setQuizSubmitted(true);
  }

  return <div className="lab-workspace">
    <div className="lab-breadcrumb"><button className="textlink" onClick={onBack}>Labs / Practice</button><span>/</span><span>{lab.domainId}</span><span>/</span><span>{lab.topic}</span></div>
    <div className="headerrow lab-header"><div><div className="eyebrow">{lab.domainId} · {lab.domainTitle} · Practical lab</div><h1 className="title">{title}.</h1><p className="subtitle">{lab.group} · Beginner to professional · 35–60 minutes</p></div><div><span className={`lab-status status-${status.toLowerCase().replaceAll(' ','-')}`}>{status}</span>{progress.completedAt&&<p className="plan-meta">Completed {new Date(progress.completedAt).toLocaleDateString()}</p>}</div></div>
    <nav className="lab-tabs" aria-label="Lab sections">{([['overview','Overview'],['setup','Environment setup'],['guided','Guided lab'],['exercises','Exercises'],['check','Knowledge check']] as const).map(([key,label])=><button key={key} className={`lab-tab ${tab===key?'active':''}`} onClick={()=>setTab(key)}>{label}</button>)}</nav>

    {tab==='overview'&&<div className="lab-column"><section className="card lab-hero"><div className="eyebrow">Why this skill matters</div><h2 className="section-title lab-large-title">{lab.guide.overview}</h2><p className="subtitle">{lab.guide.scenario}</p></section><div className="grid lab-two-col"><section className="card"><h2 className="section-title">You will practice</h2><ul className="lab-list"><li>{lab.topic} in the context of a realistic database task.</li><li>Run and inspect a complete topic-specific implementation.</li><li>Check the guarantee, edge case, and product/version boundary.</li><li>Adapt the pattern to an independent scenario before viewing the solution.</li></ul></section><section className="card"><h2 className="section-title">Requirements and scope</h2><p className="plan-meta">{profile.engine}</p><p className="plan-meta">{profile.cost}</p><p className="plan-meta"><strong>Prerequisites:</strong> {profile.prerequisites.join(' ')}</p></section></div><section className="card lab-callout"><strong>Execution and output honesty</strong><p>This website does not connect to your database or execute this SQL/configuration. The expected behavior is a study reference based on the documented example, not a transcript from a live run. Execute it in the environment above and compare your actual result.</p><button className="btn btn-primary" onClick={() => setTab('setup')}>Set up the lab environment →</button></section><div className="lab-actions"><button className="btn btn-secondary" onClick={() => onOpenNotes(lab.topic)}>Open related notes →</button><button className="textlink" onClick={onOpenQuiz}>Open question bank ↗</button></div></div>}

    {tab==='setup'&&<div className="lab-column"><section className="card"><div className="eyebrow">Environment setup · verify before coding</div><h2 className="section-title lab-large-title">{profile.name}</h2><p className="subtitle">{profile.engine}</p><ol className="setup-steps">{profile.setup.map((item,index)=><li key={item}><strong>Step {index+1}</strong><p>{item}</p></li>)}</ol><div className="catchup"><strong>Costs and licensing:</strong> {profile.cost}</div><h3>Prerequisites</h3><ul className="lab-list">{profile.prerequisites.map((item)=><li key={item}>{item}</li>)}</ul><h3>Alternative environment</h3><p className="subtitle">{profile.alternative}</p><h3>Official setup references</h3><ul>{profile.docs.map((url)=><li key={url}><a href={url} target="_blank" rel="noreferrer">{url.replace('https://learn.microsoft.com/','Microsoft Learn · ')} ↗</a></li>)}</ul><div className="lab-actions"><button className="btn btn-primary" onClick={() => { completeStep('setup'); setTab('guided'); }}>Environment ready · start guided steps →</button></div></section></div>}

    {tab==='guided'&&<div className="lab-guided-layout"><aside className="card lab-step-nav"><h2 className="section-title">Guided steps</h2><p className="plan-meta">{progress.completedSteps.length} of 3 marked performed</p>{steps.map((step,index)=><button key={step.id} className={`lab-step-link ${activeStep===index?'selected':''} ${progress.completedSteps.includes(step.id)?'done':''}`} onClick={() => setStep(index)}><span>{progress.completedSteps.includes(step.id)?'✓':String(index+1).padStart(2,'0')}</span>{step.title}</button>)}</aside><div className="lab-column"><section className="card"><div className="eyebrow">Guided practice · Step {activeStep+1} of {steps.length}</div><h2 className="section-title lab-large-title">{steps[activeStep].title}</h2><p className="lab-why"><strong>Why:</strong> {steps[activeStep].why}</p><p><strong>Where:</strong> Use the SQL editor, terminal, or portal named in the setup profile. Keep the work inside your isolated lab resource.</p><div className="lab-editor-head"><span>Topic-specific practice pad · edit, copy, reset, or download</span><div><button className="codecopy-inline" onClick={() => setEditor(steps[activeStep].code)}>Reset</button><button className="codecopy-inline" onClick={() => copy(editor)}>Copy</button><button className="codecopy-inline" onClick={() => {const url=URL.createObjectURL(new Blob([editor],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download=`${lab.id.replace(/^topic-/,'')}.${/copilot|mcp|rest|graphql|dab|monitor|change handling|secrets|pipeline|branching|source control|testing strategy/i.test(lab.topic)?'txt':'sql'}`;a.click();URL.revokeObjectURL(url);}}>Download</button></div></div><textarea className="lab-editor" value={editor} onChange={(event)=>setEditor(event.target.value)} spellCheck={false} aria-label="Topic-specific practice code editor"/><p className="lab-execution-note">The website does not execute the content. Run it in your own environment. Download or copy the example after adapting it.</p><div className="lab-output"><strong>Expected behavior to compare</strong><pre>{steps[activeStep].expected}</pre></div><p><strong>Verify success:</strong> {steps[activeStep].verify}</p><div className="catchup"><strong>Common mistake / troubleshooting:</strong> {steps[activeStep].trouble}</div><label className="lab-objective"><input type="checkbox" checked={progress.completedSteps.includes(steps[activeStep].id)} onChange={()=>completeStep(steps[activeStep].id)}/> I completed this step in my environment</label><div className="lab-actions"><button className="btn btn-secondary" disabled={activeStep===0} onClick={()=>setStep(activeStep-1)}>← Previous</button>{activeStep<steps.length-1?<button className="btn btn-primary" onClick={()=>setStep(activeStep+1)}>Next step →</button>:<button className="btn btn-primary" onClick={()=>setTab('exercises')}>Continue to exercise →</button>}</div></section></div></div>}

    {tab==='exercises'&&<div className="lab-column"><section className="card lab-exercise"><div className="eyebrow">Independent challenge · solution below</div><h2 className="section-title lab-large-title">Adapt the pattern for a second scenario.</h2><p>{lab.guide.scenario}</p><p><strong>Task:</strong> Without copying the guided example, implement the same guarantee for a second object or input in the scenario. State the version/permission assumptions and verify one valid and one invalid case where applicable.</p><details><summary>Show a hint</summary><p>{lab.guide.trap}</p></details><details><summary>Show the worked implementation and explanation</summary><pre className="lab-code">{lab.guide.code}</pre><button className="codecopy-inline" onClick={()=>copy(lab.guide.code)}>Copy solution</button><p>{lab.guide.explain} Apply the relevant names and values to your second scenario; inspect actual results in your own environment.</p></details><label className="lab-objective"><input type="checkbox" checked={progress.attemptedExercises.includes('independent')} onChange={()=>update({attemptedExercises:progress.attemptedExercises.includes('independent')?progress.attemptedExercises:[...progress.attemptedExercises,'independent']})}/> I attempted the exercise before opening the solution</label></section><button className="btn btn-primary" onClick={()=>{setQuizAnswers([]);setQuizSubmitted(false);setTab('check');}}>Take the knowledge check →</button></div>}

    {tab==='check'&&<div className="lab-column"><section className="card"><div className="eyebrow">Knowledge verification · pass at 2 of 3</div><h2 className="section-title lab-large-title">Check the guarantee, not just the syntax.</h2>{quizItems.map((item,itemIndex)=><fieldset className="lab-question" key={item.prompt}><legend>{itemIndex+1}. {item.prompt}</legend>{item.choices.map((choice,choiceIndex)=><label className={`lab-choice ${quizAnswers[itemIndex]===choiceIndex?'chosen':''}`} key={choice}><input type="radio" name={`topic-quiz-${lab.id}-${itemIndex}`} checked={quizAnswers[itemIndex]===choiceIndex} onChange={()=>{setQuizAnswers((answers)=>{const next=[...answers];next[itemIndex]=choiceIndex;return next;});setQuizSubmitted(false);}}/>{choice}</label>)}{quizSubmitted&&<p className={`lab-rationale ${quizAnswers[itemIndex]===item.answer?'right':'review'}`}>{quizAnswers[itemIndex]===item.answer?'Correct. ':'Review. '}{item.why}</p>}</fieldset>)}{!quizSubmitted?<button className="btn btn-primary" disabled={quizAnswers.length!==quizItems.length||quizAnswers.some(answer=>answer===undefined)} onClick={submitQuiz}>Check answers</button>:<div className="lab-result"><strong>{quizScore} of {quizItems.length} correct</strong><p>{quizScore>=2?'Knowledge check passed and your best score is saved.':'Review the explanations and try again.'}</p><button className="btn btn-secondary" onClick={()=>{setQuizAnswers([]);setQuizSubmitted(false);}}>Retry</button></div>}</section><section className="card"><h2 className="section-title">Progress criteria</h2><p>Learning begins when you start. Mark all three guided steps after you perform them to reach Practiced. Pass the knowledge check to reach Completed. Mastery also requires attempting the independent exercise and answering all three check questions correctly.</p></section>{nextLab&&<section className="card"><div className="eyebrow">Recommended next lab</div><h2 className="section-title">{nextLab.topic}</h2><p className="plan-meta">{nextLab.group} · {nextLab.domainId}</p><button className="btn btn-primary" onClick={onOpenNext}>Open next lab →</button></section>}</div>}
  </div>;
}
