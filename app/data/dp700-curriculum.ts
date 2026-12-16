import type { CertificationMeta, Domain, Lesson, ResourcePath, StudyDay, VideoResource } from '../types';

export const dp700Meta: CertificationMeta = {
  id: 'dp700',
  code: 'DP-700',
  title: 'Fabric Data Engineer Associate',
  shortTitle: 'Fabric Data Engineer',
  examTitle: 'Implementing Data Engineering Solutions Using Microsoft Fabric',
  subtitle: 'OneLake, Lakehouse, Data Warehouse, Data Factory, PySpark, T-SQL, KQL, Real-Time Intelligence, and CI/CD',
  passingScore: 700,
  mockDurationMinutes: 100,
  mockQuestionCount: 51,
  domainMix: [17, 17, 17],
  studyGuideUrl: 'https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/dp-700',
  examPageUrl: 'https://learn.microsoft.com/en-us/credentials/certifications/exams/dp-700',
  practiceAssessmentUrl: 'https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/dp-700',
  practiceAssessmentNote: 'Open the official DP-700 study guide and follow the "Take a free Practice Assessment" link to launch Microsoft’s free assessment for Exam DP-700.',
  examSandboxUrl: 'https://aka.ms/examdemo',
  syllabusCheckedDate: 'Oct 19, 2026',
  storageKey: 'dp700-sprint-v1',
  labsStorageKey: 'dp700-labs-v1',
  defaultTopic: 'Fabric foundations: OneLake, workspaces, and data stores',
  beginnerTopic: 'Fabric foundations: OneLake, workspaces, and data stores',
  flagshipLabTopic: 'Create and manage OneLake shortcuts',
  storageNote: 'Aligned to the 54 measured bullets in the DP-700 study guide (30–35% per domain). Confirm the live study guide before exam day; this community tool is not affiliated with Microsoft.',
};

export const dp700Domains: Domain[] = [
  {
    id: 'D1',
    title: 'Implement and manage an analytics solution',
    weight: '30–35%',
    groups: [
      {
        name: 'Configure Microsoft Fabric workspace settings',
        skills: [
          'Configure Spark workspace settings',
          'Configure domain workspace settings',
          'Configure OneLake workspace settings',
          'Configure Apache Airflow workspace settings',
        ],
      },
      {
        name: 'Implement lifecycle management in Fabric',
        skills: [
          'Configure version control',
          'Implement database projects',
          'Create and configure deployment pipelines',
        ],
      },
      {
        name: 'Configure security and governance',
        skills: [
          'Implement workspace-level access controls',
          'Implement item-level access controls',
          'Implement row-level, column-level, object-level, and folder/file-level access controls',
          'Implement dynamic data masking',
          'Apply sensitivity labels to items',
          'Endorse items',
          'Implement and use Microsoft Fabric audit logs',
          'Configure and implement OneLake security',
        ],
      },
      {
        name: 'Orchestrate processes',
        skills: [
          'Choose between Dataflow Gen2, a pipeline, and a notebook',
          'Design and implement schedules and event-based triggers',
          'Implement orchestration patterns with notebooks and pipelines, including parameters and dynamic expressions',
        ],
      },
    ],
  },
  {
    id: 'D2',
    title: 'Ingest and transform data',
    weight: '30–35%',
    groups: [
      {
        name: 'Design and implement loading patterns',
        skills: [
          'Design and implement full and incremental data loads',
          'Prepare data for loading into a dimensional model',
          'Design and implement a loading pattern for streaming data',
        ],
      },
      {
        name: 'Ingest and transform batch data',
        skills: [
          'Choose an appropriate data store',
          'Choose between Dataflows Gen2, notebooks, KQL, and T-SQL for data transformation',
          'Create and manage OneLake shortcuts',
          'Implement mirroring',
          'Ingest data by using pipelines',
          'Transform data by using PySpark, SQL, and KQL',
          'Denormalize data',
          'Group and aggregate data',
          'Handle duplicate, missing, and late-arriving data',
        ],
      },
      {
        name: 'Ingest and transform streaming data',
        skills: [
          'Choose an appropriate streaming engine',
          'Choose between native tables and OneLake shortcuts in Real-Time Intelligence',
          'Choose between Query acceleration for OneLake shortcuts and standard OneLake shortcuts in Real-Time Intelligence',
          'Process data by using Eventstream',
          'Process data by using Spark structured streaming',
          'Process data by using KQL',
          'Create windowing functions',
        ],
      },
    ],
  },
  {
    id: 'D3',
    title: 'Monitor and optimize an analytics solution',
    weight: '30–35%',
    groups: [
      {
        name: 'Monitor Fabric items',
        skills: [
          'Monitor data ingestion',
          'Monitor data transformation',
          'Monitor semantic model refresh',
          'Configure alerts',
        ],
      },
      {
        name: 'Identify and resolve errors',
        skills: [
          'Identify and resolve pipeline errors',
          'Identify and resolve Dataflow Gen2 errors',
          'Identify and resolve notebook errors',
          'Identify and resolve Eventhouse errors',
          'Identify and resolve Eventstream errors',
          'Identify and resolve T-SQL errors',
          'Identify and resolve OneLake shortcut errors',
        ],
      },
      {
        name: 'Optimize performance',
        skills: [
          'Optimize a Lakehouse table',
          'Optimize a pipeline',
          'Optimize a data warehouse',
          'Optimize Eventstream and Eventhouse',
          'Optimize Spark performance',
          'Optimize query performance',
        ],
      },
    ],
  },
];

export type FabricModuleRef = {
  id: string;
  title: string;
  domain: '0' | '1' | '2' | '3';
  bullets: string[];
  summary: string;
};

export const dp700Modules: FabricModuleRef[] = [
  { id: 'm00', title: 'Fabric foundations', domain: '0', bullets: ['Prerequisite'], summary: 'OneLake, capacity, workspaces, items, Lakehouse vs Warehouse vs Eventhouse, Delta/Parquet' },
  { id: 'm01', title: 'Workspace settings', domain: '1', bullets: ['d1.1.a', 'd1.1.b', 'd1.1.c', 'd1.1.d'], summary: 'Spark pools/runtimes, domains, OneLake workspace settings, Apache Airflow jobs' },
  { id: 'm02', title: 'Lifecycle management', domain: '1', bullets: ['d1.2.a', 'd1.2.b', 'd1.2.c'], summary: 'Git integration, VS Code database projects, deployment pipelines' },
  { id: 'm03', title: 'Security & governance', domain: '1', bullets: ['d1.3.a–h'], summary: 'Workspace/item roles, RLS/CLS/OLS, DDM, sensitivity labels, endorsement, audit logs, OneLake security' },
  { id: 'm04', title: 'Orchestration', domain: '1', bullets: ['d1.4.a', 'd1.4.b', 'd1.4.c'], summary: 'Dataflow Gen2 vs Pipeline vs Notebook, schedules/triggers, parameters & dynamic expressions' },
  { id: 'm05', title: 'Loading patterns', domain: '2', bullets: ['d2.1.a', 'd2.1.b', 'd2.1.c'], summary: 'Full vs incremental watermarks, dimensional star schemas, streaming load patterns' },
  { id: 'm06', title: 'Lakehouse & Delta', domain: '2', bullets: ['d2.2.a', 'd2.2.c', 'd2.2.f', 'd2.2.i', 'd3.3.a'], summary: 'Tables vs Files, shortcuts, MERGE upsert, time travel, V-Order, OPTIMIZE, VACUUM' },
  { id: 'm07', title: 'Warehouse & T-SQL', domain: '2', bullets: ['d2.2.a', 'd2.2.b', 'd2.2.f', 'd2.2.g', 'd2.2.h', 'd3.2.f', 'd3.3.c'], summary: 'Fabric Data Warehouse, T-SQL surface area, COPY INTO, ingestion errors, statistics' },
  { id: 'm08', title: 'Batch ingestion', domain: '2', bullets: ['d2.2.*'], summary: 'Data stores, transformation engines, shortcuts, mirroring, pipelines, PySpark/SQL/KQL' },
  { id: 'm09', title: 'Real-Time streaming', domain: '2', bullets: ['d2.3.*'], summary: 'Eventstream, Spark Structured Streaming, Eventhouse & KQL, query acceleration, windowing' },
  { id: 'm10', title: 'Monitoring & alerts', domain: '3', bullets: ['d3.1.*'], summary: 'Monitor hub, pipeline/dataflow/Spark monitoring, semantic model refresh, Fabric Activator' },
  { id: 'm11', title: 'Error resolution', domain: '3', bullets: ['d3.2.*'], summary: 'Diagnosing pipeline, Dataflow Gen2, notebook, Eventhouse, Eventstream, T-SQL, shortcut errors' },
  { id: 'm12', title: 'Optimization', domain: '3', bullets: ['d3.3.*'], summary: 'Delta V-Order/compaction, pipeline throughput, warehouse stats, Eventhouse caching, Spark tuning' },
];

type PlanSeed = [string, string[], string, string];
export const dp700PlanSeeds: PlanSeed[] = [
  ['Fabric & OneLake foundations', ['Fabric foundations: OneLake, workspaces, and data stores', 'Choose an appropriate data store', 'Configure OneLake workspace settings'], 'Create a Fabric workspace and inspect OneLake Tables vs Files', 'D1'],
  ['Workspace compute & domains', ['Configure Spark workspace settings', 'Configure domain workspace settings', 'Configure Apache Airflow workspace settings'], 'Configure starter pools and assign a workspace to a domain', 'D1'],
  ['Git & lifecycle management', ['Configure version control', 'Implement database projects', 'Create and configure deployment pipelines'], 'Connect a workspace to Git and compare Dev/Test/Prod stages', 'D1'],
  ['Workspace & item security', ['Implement workspace-level access controls', 'Implement item-level access controls', 'Configure and implement OneLake security'], 'Map Admin/Member/Contributor/Viewer roles and OneLake data access roles', 'D1'],
  ['Granular SQL & data protection', ['Implement row-level, column-level, object-level, and folder/file-level access controls', 'Implement dynamic data masking'], 'Write an RLS predicate and dynamic data mask in Fabric Warehouse', 'D1'],
  ['Governance, endorsement & audit', ['Apply sensitivity labels to items', 'Endorse items', 'Implement and use Microsoft Fabric audit logs'], 'Trace activity events and configure Promoted/Certified endorsement', 'D1'],
  ['Choose your orchestration engine', ['Choose between Dataflow Gen2, a pipeline, and a notebook', 'Design and implement schedules and event-based triggers'], 'Configure a storage-event trigger for incoming files', 'D1'],
  ['Dynamic pipelines & notebooks', ['Implement orchestration patterns with notebooks and pipelines, including parameters and dynamic expressions'], 'Pass pipeline parameters into notebookutils.notebook.run', 'D1'],
  ['Data loading patterns', ['Design and implement full and incremental data loads', 'Prepare data for loading into a dimensional model', 'Design and implement a loading pattern for streaming data'], 'Build a watermark-driven incremental load table', 'D2'],
  ['Lakehouse architecture & Delta', ['Create and manage OneLake shortcuts', 'Optimize a Lakehouse table'], 'Create internal/ADLS shortcuts and inspect Delta history', 'D2'],
  ['Mirroring & pipeline ingestion', ['Implement mirroring', 'Ingest data by using pipelines'], 'Configure Copy activity staging and open/database mirroring', 'D2'],
  ['Choose batch transforms', ['Choose between Dataflows Gen2, notebooks, KQL, and T-SQL for data transformation', 'Transform data by using PySpark, SQL, and KQL'], 'Compare a PySpark DataFrame transform against Fabric T-SQL', 'D2'],
  ['Shaping analytical models', ['Denormalize data', 'Group and aggregate data'], 'Transform normalized orders into a star-schema Gold table', 'D2'],
  ['Data quality & late arrival', ['Handle duplicate, missing, and late-arriving data'], 'Implement Delta MERGE deduplication and watermarking', 'D2'],
  ['Real-Time Intelligence architecture', ['Choose an appropriate streaming engine', 'Choose between native tables and OneLake shortcuts in Real-Time Intelligence', 'Choose between Query acceleration for OneLake shortcuts and standard OneLake shortcuts in Real-Time Intelligence'], 'Compare Eventhouse native tables vs accelerated shortcuts', 'D2'],
  ['Eventstream & Event processing', ['Process data by using Eventstream'], 'Build a no-code Eventstream filter, aggregate, and destination', 'D2'],
  ['Spark Structured Streaming', ['Process data by using Spark structured streaming'], 'Write a Delta streaming sink with checkpointing', 'D2'],
  ['KQL & streaming windows', ['Process data by using KQL', 'Create windowing functions'], 'Write KQL bin() and summarize queries with tumbling/hopping windows', 'D2'],
  ['Monitor Fabric workloads', ['Monitor data ingestion', 'Monitor data transformation', 'Monitor semantic model refresh'], 'Inspect Monitor hub runs and Spark job stages', 'D3'],
  ['Proactive alerts with Activator', ['Configure alerts'], 'Design a Fabric Activator reflex rule on pipeline or threshold events', 'D3'],
  ['Troubleshoot batch ingestion', ['Identify and resolve pipeline errors', 'Identify and resolve Dataflow Gen2 errors', 'Identify and resolve OneLake shortcut errors'], 'Diagnose a broken shortcut and a Dataflow Gen2 schema failure', 'D3'],
  ['Troubleshoot compute & endpoints', ['Identify and resolve notebook errors', 'Identify and resolve T-SQL errors'], 'Inspect Spark History Server logs and T-SQL COPY INTO error files', 'D3'],
  ['Troubleshoot streaming pipelines', ['Identify and resolve Eventhouse errors', 'Identify and resolve Eventstream errors'], 'Review Eventstream data-loss metrics and KQL ingestion failures', 'D3'],
  ['Optimize Lakehouse & Spark', ['Optimize a Lakehouse table', 'Optimize Spark performance'], 'Run OPTIMIZE with V-Order, Z-Order/liquid clustering, and VACUUM', 'D3'],
  ['Optimize Warehouse & pipelines', ['Optimize a data warehouse', 'Optimize a pipeline', 'Optimize query performance'], 'Configure Warehouse statistics and pipeline parallel copy', 'D3'],
  ['Optimize Real-Time Intelligence', ['Optimize Eventstream and Eventhouse'], 'Tune Eventhouse caching/retention policies and Eventstream partitioning', 'D3'],
  ['Weak area clinic: D1 & Governance', ['Configure security and governance', 'Implement lifecycle management in Fabric'], 'Review missed D1 scenarios and security boundaries', 'D1'],
  ['Weak area clinic: D2 & Streaming', ['Ingest and transform batch data', 'Ingest and transform streaming data'], 'Compare tricky store and windowing choices', 'D2'],
  ['Mock exam 01', ['Timed mixed-domain practice', 'Flag uncertain Fabric service choices', 'Review missed explanations and docs'], 'Full 100-minute simulation', 'D2'],
  ['Mock exam 02 & final review', ['Second timed practice set', 'Review domain balance and error log', 'Confirm exam day readiness'], 'Full 100-minute simulation', 'D3'],
];

export const dp700StudyPlan: StudyDay[] = dp700PlanSeeds.map((p, i) => {
  const dt = new Date(Date.UTC(2026, 9, 30 + i));
  return {
    day: i + 1,
    date: dt.toISOString().slice(0, 10),
    title: p[0],
    topics: p[1],
    lab: p[2],
    mins: i > 23 ? 120 : 150,
    domain: p[3],
  };
});

export const dp700LessonCatalog: Lesson[] = [
  {
    key: 'fabric-foundations',
    match: /fabric foundations|onelake, workspaces, and data stores|prerequisite/i,
    title: 'Fabric foundations: OneLake, workspaces, and data stores',
    level: 'Prerequisite · m00 Fabric mental model',
    overview: 'Microsoft Fabric unifies data engineering, warehousing, real-time intelligence, and BI on top of OneLake—a single tenant-wide SaaS data lake storing open Delta Parquet tables. Workspaces isolate items under a Fabric capacity, while Lakehouse, Warehouse, Eventhouse, and Fabric SQL database optimize for distinct workloads.',
    why: 'Most DP-700 scenario questions hinge on picking the right Fabric item before writing code. Lakehouse combines Spark notebooks with a read-only SQL analytics endpoint; Data Warehouse provides full multi-table T-SQL DML/DDL; Eventhouse indexes high-velocity time-series/log data for KQL.',
    code: `# Inspect Delta Lake table layout from a Fabric Spark notebook
df = spark.read.format("delta").load("Tables/dbo/orders")
df.printSchema()

# Verify OneLake ABFSS path convention
# abfss://<workspace>@onelake.dfs.fabric.microsoft.com/<item>.Lakehouse/Tables/<table_name>`,
    explain: 'Every Fabric Lakehouse exposes managed Delta tables under Tables/ and raw unstructured files under Files/. Both Lakehouse and Warehouse write open Delta-Parquet files to OneLake, enabling Direct Lake Power BI semantic models without duplicating data.',
    trap: 'A Lakehouse SQL analytics endpoint is read-only for T-SQL DML (INSERT/UPDATE/DELETE fail there). Use Spark or Data Factory to write to Lakehouse tables, or choose a Fabric Data Warehouse when full T-SQL write/transaction semantics are required.',
    scenario: 'A team ingests raw CSVs and semi-structured JSON via Spark, curates Silver/Gold Delta tables, and lets analysts query via T-SQL. Build a Medallion Lakehouse for Spark engineering and expose its SQL analytics endpoint for read-only BI queries.',
    cheat: [
      'OneLake is one logical SaaS data lake per Fabric tenant.',
      'Lakehouse = Spark write + read-only SQL analytics endpoint.',
      'Data Warehouse = full T-SQL DDL/DML + multi-table transactions.',
      'Eventhouse = KQL database optimized for streaming telemetry and logs.',
      'Delta Parquet is the unified open storage format across Fabric.',
    ],
    compare: [
      ['Lakehouse', 'Spark (PySpark/Scala/Spark SQL) + Files/Tables', 'Data science, unstructured files, medallion engineering'],
      ['Data Warehouse', 'Full T-SQL + multi-table ACID transactions', 'Enterprise dimensional models & SQL-first teams'],
      ['Eventhouse', 'KQL + automated streaming ingestion/indexing', 'High-volume telemetry, logs, IoT, time-series'],
    ],
    doc: [
      'https://learn.microsoft.com/en-us/fabric/onelake/onelake-overview',
      'https://learn.microsoft.com/en-us/fabric/data-engineering/lakehouse-overview',
      'https://learn.microsoft.com/en-us/fabric/data-warehouse/data-warehousing',
      'https://learn.microsoft.com/en-us/fabric/real-time-intelligence/eventhouse',
    ],
    selfCheck: {
      prompt: 'An engineer tries to run an UPDATE statement on a Lakehouse table using the SQL analytics endpoint and gets an error. Why?',
      answer: 'The Lakehouse SQL analytics endpoint is read-only for Lakehouse tables. Use a Spark notebook, Dataflow Gen2, or a Fabric Data Warehouse when T-SQL updates are needed.',
    },
  },
  {
    key: 'workspace-settings',
    match: /spark workspace|domain workspace|onelake workspace|apache airflow|workspace compute/i,
    title: 'Configure Microsoft Fabric workspace settings',
    level: 'Domain 1 · m01 Workspace & compute governance',
    overview: 'Workspace settings control Spark pools and Environments, domain assignments, OneLake cache/security behavior, and managed Apache Airflow pools. Configuring them at the workspace level gives engineering teams fast, repeatable compute without per-notebook drift.',
    why: 'Default starter pools reduce Spark startup latency to seconds, Environment items pin Spark runtimes and PyPI/custom wheels, and Fabric domains organize workspaces by business unit in the OneLake catalog.',
    code: `# Verify Spark runtime and pool configuration inside a Fabric notebook
print("Spark version:", spark.version)
print("Shuffle partitions:", spark.conf.get("spark.sql.shuffle.partitions"))
print("V-Order enabled:", spark.conf.get("spark.sql.parquet.vorder.enabled"))`,
    explain: 'Checking Spark configuration at runtime confirms which Environment settings and workspace defaults took effect for the active session.',
    trap: 'Custom Spark pools take longer to spin up than Starter pools unless high concurrency or specific custom node sizes are required. Always check whether a workspace Environment already provides the library before installing at runtime with %pip.',
    scenario: 'Data scientists need pandas-profiling and a pinned Spark 3.5 runtime across 12 notebooks while keeping startup under 15 seconds. Create a workspace Environment attached to Starter pools and set it as the workspace default.',
    cheat: [
      'Starter pools = fast startup; Custom pools = tailored node shapes.',
      'Environment items standardize Spark runtime, libraries, and Spark configs.',
      'Domains group workspaces by business area and delegate domain governance.',
      'Apache Airflow job items run Python DAGs natively inside Fabric.',
    ],
    compare: [
      ['Starter pool', 'Pre-warmed shared compute', 'Fast interactive development and standard jobs'],
      ['Custom pool', 'Dedicated node size & autoscale bounds', 'Specific memory-heavy workloads'],
      ['Environment item', 'Runtime + libraries + Spark properties', 'Consistent team-wide dependencies'],
    ],
    doc: [
      'https://learn.microsoft.com/en-us/fabric/data-engineering/workspace-admin-settings',
      'https://learn.microsoft.com/en-us/fabric/governance/domains',
      'https://learn.microsoft.com/en-us/fabric/data-factory/apache-airflow-jobs-overview',
    ],
    selfCheck: {
      prompt: 'Why should shared libraries be placed in a workspace Environment rather than %pip install at the top of every notebook?',
      answer: 'Workspace Environments pre-build dependencies once and attach cleanly to Spark sessions, avoiding repeated install time and version drift across notebooks.',
    },
  },
  {
    key: 'lifecycle-cicd',
    match: /version control|git|database project|deployment pipeline|lifecycle/i,
    title: 'Implement lifecycle management & CI/CD in Fabric',
    level: 'Domain 1 · m02 Git, database projects & deployment pipelines',
    overview: 'Fabric supports Git integration (Azure Repos and GitHub) at the workspace level, VS Code SQL Database Projects for Warehouse T-SQL schemas, and Deployment Pipelines to promote items across Dev, Test, and Prod workspaces with stage-specific rules.',
    why: 'Separating Dev, Test, and Prod workspaces prevents untested notebook or schema edits from breaking production reports while keeping connection references parameterized per stage.',
    code: `# Build and validate a Fabric Data Warehouse SQL Database Project in CI
dotnet build ./WarehouseProject/WarehouseProject.sqlproj --configuration Release

# Deploy validated DACPAC to target stage (uses Entra / service principal auth)
sqlpackage /Action:Publish /SourceFile:./bin/Release/WarehouseProject.dacpac \\
  /TargetConnectionString:"Server=<workspace-sql-endpoint>;Database=<wh>;Authentication=Active Directory Service Principal;..."`,
    explain: 'SQL Database Projects compile Warehouse DDL into a DACPAC artifact, catching broken object references in CI before deployment pipelines or SqlPackage publish changes to Test or Prod.',
    trap: 'Deployment pipelines copy item definitions and rebind connections via deployment rules—they do not copy OneLake table data between Dev and Prod. Not all Fabric item types support every Git or deployment pipeline feature equally; check item support matrices.',
    scenario: 'A team develops notebooks in feature branches, merges to main, and promotes to Test and Prod. Connect each developer workspace to feature branches, sync Dev/Test/Prod through a Deployment Pipeline, and configure data source rules per stage.',
    cheat: [
      'Workspace Git integration syncs supported items with Azure DevOps or GitHub.',
      'SQL Database Projects version Warehouse schemas declaratively as code.',
      'Deployment Pipelines promote Dev → Test → Prod with stage rules.',
      'Data stays in each workspace; deployment promotes metadata and code.',
    ],
    compare: [
      ['Git integration', 'Branch/PR code review per item', 'Team development and version history'],
      ['Deployment pipelines', 'Stage promotion + binding rules', 'Dev → Test → Prod release governance'],
      ['SQL Database Project', 'Declarative T-SQL + DACPAC build', 'Offline Warehouse schema validation'],
    ],
    doc: [
      'https://learn.microsoft.com/en-us/fabric/cicd/git-integration/intro-to-git-integration',
      'https://learn.microsoft.com/en-us/fabric/cicd/deployment-pipelines/intro-to-deployment-pipelines',
      'https://learn.microsoft.com/en-us/fabric/data-warehouse/source-control',
    ],
    selfCheck: {
      prompt: 'When you deploy a Lakehouse from Dev to Prod using a Fabric Deployment Pipeline, are the Dev table rows copied to Prod?',
      answer: 'No. Deployment pipelines promote item metadata/definitions and apply binding rules; data in OneLake stays isolated per environment.',
    },
  },
  {
    key: 'security-governance',
    match: /access control|workspace-level|item-level|row-level|column-level|object-level|dynamic data masking|sensitivity label|endorse|audit log|onelake security|security/i,
    title: 'Configure security and governance in Microsoft Fabric',
    level: 'Domain 1 · m03 Layered access, masking, labels & audit',
    overview: 'Fabric security works in layers: workspace roles (Admin, Member, Contributor, Viewer), item-level permissions (Read, ReadData, ReadAll), OneLake data access roles for folders/tables, SQL granular controls (RLS, CLS, OLS, Dynamic Data Masking), Purview sensitivity labels, endorsement, and audit logs.',
    why: 'Giving everyone Workspace Contributor exposes all items and write access. Least privilege combines narrow workspace/item grants with RLS/CLS/DDM or OneLake security so users only see authorized rows, columns, and folders.',
    code: `-- Fabric Data Warehouse: Row-Level Security + Dynamic Data Masking
CREATE FUNCTION Security.fn_regionFilter(@Region AS varchar(32))
RETURNS TABLE WITH SCHEMABINDING AS
RETURN SELECT 1 AS fn_result
WHERE @Region = USER_NAME() OR IS_MEMBER('db_owner') = 1;
GO

CREATE SECURITY POLICY Security.RegionPolicy
ADD FILTER PREDICATE Security.fn_regionFilter(RegionCode) ON dbo.FactSales
WITH (STATE = ON);

ALTER TABLE dbo.DimCustomer
ALTER COLUMN Email ADD MASKED WITH (FUNCTION = 'email()');`,
    explain: 'The RLS security policy filters rows returned from FactSales based on caller identity, while Dynamic Data Masking obscures Email for users without UNMASK privilege.',
    trap: 'Dynamic Data Masking is not encryption or row filtering—users with UNMASK or direct OneLake file access bypass SQL masking. Workspace roles above Viewer (Contributor/Member/Admin) can bypass SQL RLS on Warehouse/Lakehouse items they edit.',
    scenario: 'Regional analysts should query a shared Gold Warehouse via Power BI and SQL without seeing other regions’ sales or unmasked customer emails. Keep analysts out of workspace Contributor roles, grant Read/ReadData item access, and apply RLS + DDM.',
    cheat: [
      'Admin/Member manage workspace permissions; Contributor edits items; Viewer reads.',
      'Item-level permissions share one item without granting workspace membership.',
      'OneLake security secures folders and tables across Spark, OneLake, and SQL.',
      'RLS filters rows; CLS restricts columns; DDM masks output values.',
      'Certified endorsement requires designated reviewers; Promoted is self-service.',
    ],
    compare: [
      ['Workspace roles', 'Broad workspace item permissions', 'Engineering team collaboration'],
      ['Item permissions', 'Targeted single-item Read/ReadData', 'External consumers and BI analysts'],
      ['OneLake security', 'Folder & table RBAC on storage', 'Unified Spark + SQL + OneLake governance'],
      ['SQL RLS / DDM', 'Row filter / masked column values', 'Warehouse T-SQL consumer isolation'],
    ],
    doc: [
      'https://learn.microsoft.com/en-us/fabric/security/permission-model',
      'https://learn.microsoft.com/en-us/fabric/onelake/security/get-started-onelake-security',
      'https://learn.microsoft.com/en-us/fabric/data-warehouse/row-level-security',
      'https://learn.microsoft.com/en-us/fabric/governance/endorsement-overview',
    ],
    selfCheck: {
      prompt: 'Why should an analyst subject to SQL Row-Level Security NOT be assigned the Workspace Contributor role?',
      answer: 'Workspace Contributor grants write/edit permissions over items in the workspace, allowing the user to view underlying data or alter security policies. Grant item-level Read/ReadData instead.',
    },
  },
  {
    key: 'orchestration',
    match: /orchestrat|dataflow gen2, a pipeline|schedule|event-based trigger|dynamic expression|parameter/i,
    title: 'Orchestrate processes with Pipelines, Notebooks & Triggers',
    level: 'Domain 1 · m04 Control flow, parameters & triggers',
    overview: 'Fabric Data Pipelines orchestrate multi-step workflows (Copy, Notebook, Dataflow Gen2, Stored Procedure, ForEach, Lookup), triggered either on a schedule or by storage/workspace events via Activator. Notebooks can also orchestrate child notebooks using notebookutils.',
    why: 'Choosing between Dataflow Gen2 (visual Power Query), Pipelines (control flow + high-throughput Copy), and Notebooks (code-first Spark) keeps pipelines simple, fast, and cost-effective.',
    code: `# Parameter cell in a Fabric Spark Notebook (toggle "Parameter cell" in UI)
source_table = "orders"
load_mode = "incremental"

# Orchestrate child notebooks concurrently from a controller notebook
DAG = {
    "activities": [
        {"name": "bronze_orders", "path": "./nb_ingest", "args": {"table": "orders"}},
        {"name": "bronze_items", "path": "./nb_ingest", "args": {"table": "order_items"}},
    ]
}
notebookutils.notebook.runMultiple(DAG)`,
    explain: 'Pipelines inject runtime parameters into Notebook parameter cells using dynamic expressions like @item().tableName, while notebookutils.notebook.runMultiple executes parallel Spark sub-notebooks inside one DAG.',
    trap: 'Do not use a Pipeline ForEach loop calling a Notebook sequentially for 100 tiny tables when each call starts a separate Spark session—batch inside one Spark notebook or enable High Concurrency Spark sessions to share compute.',
    scenario: 'New vendor files land irregularly in OneLake Files/incoming/. Configure a storage-event trigger on a Pipeline that extracts the file path from trigger metadata and passes it to a parameterized Spark notebook.',
    cheat: [
      'Pipeline = orchestration + Copy activity across 100+ connectors.',
      'Dataflow Gen2 = low-code Power Query transforms for analysts.',
      'Spark Notebook = scalable Python/SQL transforms and Delta MERGE.',
      'Event-based triggers react to incoming files without polling.',
    ],
    compare: [
      ['Data Pipeline', 'Control flow, metadata loops, high-scale Copy', 'Enterprise ingestion & orchestration'],
      ['Dataflow Gen2', 'Visual Power Query steps', 'Low-code analyst prep & medium tables'],
      ['Spark Notebook', 'PySpark / Spark SQL / Delta APIs', 'Large-scale transforms, complex logic, ML'],
    ],
    doc: [
      'https://learn.microsoft.com/en-us/fabric/data-factory/decision-guide-pipeline-dataflow-spark',
      'https://learn.microsoft.com/en-us/fabric/data-factory/pipeline-storage-event-triggers',
      'https://learn.microsoft.com/en-us/fabric/data-engineering/notebook-utilities',
    ],
    selfCheck: {
      prompt: 'How do you pass a dynamic table name from a Pipeline ForEach loop into a Fabric Spark notebook?',
      answer: 'Mark a cell in the notebook as a Parameter cell with a default variable, then pass that parameter name and @item().tableName in the Pipeline Notebook activity Base parameters.',
    },
  },
  {
    key: 'loading-patterns',
    match: /loading pattern|full and incremental|dimensional model|watermark|scd|denormalize|duplicate, missing, and late/i,
    title: 'Design incremental loads, dimensional models & data quality',
    level: 'Domain 2 · m05 Watermarks, SCD Type 2 & deduplication',
    overview: 'Production Fabric pipelines avoid full reloads on large tables by using watermark-based incremental loads, shaping curated Gold tables into star-schema facts and SCD Type 2 dimensions, and deduplicating or handling late-arriving records deterministically.',
    why: 'Incremental loads cut CU consumption and runtime, star schemas power fast Direct Lake semantic models, and window-based deduplication protects Silver/Gold tables from duplicate upstream deliveries.',
    code: `# Deduplicate latest record per key before Delta MERGE in PySpark
from pyspark.sql import Window
from pyspark.sql.functions import col, row_number

w = Window.partitionBy("OrderId").orderBy(col("UpdatedAt").desc())
deduped = (
    spark.read.table("bronze_orders")
    .withColumn("rn", row_number().over(w))
    .filter(col("rn") == 1)
    .drop("rn")
)`,
    explain: 'Partitioning by natural key and ordering by UpdatedAt descending keeps only the freshest version of each row before upserting into the Silver Delta table.',
    trap: 'Never call dropDuplicates(["OrderId"]) without ordering when multiple updates for the same ID appear in one batch—Spark picks an arbitrary row rather than the latest timestamp.',
    scenario: 'An ERP sends nightly deltas with occasional duplicate order updates and customer address changes. Deduplicate the batch using row_number() over UpdatedAt, upsert facts with Delta MERGE, and track customer address history with SCD Type 2.',
    cheat: [
      'Full load fits small dimensions; watermark incremental load fits large facts.',
      'Star schema = wide denormalized dimensions + numeric/keyed fact tables.',
      'SCD Type 1 overwrites; SCD Type 2 versions history with EffectiveFrom/To.',
      'Always order before deduplicating multi-version batches.',
    ],
    compare: [
      ['Full load', 'Replace entire target', 'Small reference tables'],
      ['Watermark incremental', 'Copy rows > last watermark', 'Large append/update tables'],
      ['SCD Type 2', 'Keep historical versions', 'Track attribute state over time'],
    ],
    doc: [
      'https://learn.microsoft.com/en-us/fabric/data-factory/tutorial-incremental-copy-portal',
      'https://learn.microsoft.com/en-us/fabric/data-warehouse/dimensional-modeling-overview',
    ],
    selfCheck: {
      prompt: 'Why is df.dropDuplicates(["OrderId"]) risky when a batch contains two updates for the same OrderId?',
      answer: 'dropDuplicates without an explicit ordering guarantees no tie-breaking rule, so an older update can overwrite a newer one. Use a Window with row_number() ordered by timestamp descending.',
    },
  },
  {
    key: 'lakehouse-delta',
    match: /lakehouse|delta|shortcut|v-order|optimize a lakehouse|time travel|vacuum/i,
    title: 'Lakehouse, Delta Lake, OneLake shortcuts & table maintenance',
    level: 'Domain 2/3 · m06 Storage, shortcuts, MERGE & V-Order',
    overview: 'Fabric Lakehouses store managed Delta tables in Tables/ and unstructured data in Files/. OneLake shortcuts reference external data (ADLS Gen2, S3, GCS, other workspaces) with zero copying, while OPTIMIZE, V-Order, and VACUUM keep Delta tables fast and clean.',
    why: 'Streaming or frequent small writes create the small-file problem, degrading Direct Lake and Spark scans. Scheduled table maintenance compacts Parquet files and applies V-Order encoding.',
    code: `-- Spark SQL: upsert, compact with V-Order, and vacuum obsolete snapshots
MERGE INTO gold_sales AS t
USING silver_sales_stage AS s
ON t.SaleId = s.SaleId
WHEN MATCHED THEN UPDATE SET *
WHEN NOT MATCHED THEN INSERT *;

OPTIMIZE gold_sales VORDER;
VACUUM gold_sales RETAIN 168 HOURS;`,
    explain: 'MERGE performs atomic upserts; OPTIMIZE compacts small files with Fabric V-Order columnar sorting; VACUUM removes unreferenced files older than 7 days (168 hours).',
    trap: 'Do not run VACUUM RETAIN 0 HOURS in production—it breaks active readers and Delta time travel. External shortcuts are pointers: you cannot run Spark OPTIMIZE on a read-only external shortcut unless you have write access and ownership.',
    scenario: 'A Gold Lakehouse table receives hourly micro-batches and Direct Lake report visuals are slowing down. Schedule a daily maintenance job running OPTIMIZE VORDER and weekly VACUUM with 168-hour retention.',
    cheat: [
      'Tables/ holds managed Delta tables; Files/ holds raw/unstructured files.',
      'OneLake shortcuts provide zero-copy virtual access across clouds/workspaces.',
      'OPTIMIZE compacts small files; V-Order accelerates Direct Lake reads.',
      'Keep VACUUM retention >= 168 hours (7 days) for safe concurrency.',
    ],
    compare: [
      ['Internal shortcut', 'Points to another Fabric Lakehouse/Warehouse', 'Cross-workspace Medallion reuse'],
      ['External shortcut', 'Points to ADLS Gen2 / S3 / GCS', 'Zero-copy ingestion from cloud lakes'],
      ['Copy activity', 'Physically copies data into OneLake', 'When isolation or format conversion is required'],
    ],
    doc: [
      'https://learn.microsoft.com/en-us/fabric/data-engineering/lakehouse-and-delta-tables',
      'https://learn.microsoft.com/en-us/fabric/onelake/onelake-shortcuts',
      'https://learn.microsoft.com/en-us/fabric/data-engineering/delta-optimization-and-v-order',
    ],
    selfCheck: {
      prompt: 'What problem does OPTIMIZE VORDER solve on a Lakehouse table?',
      answer: 'OPTIMIZE compacts many small Parquet files into optimally sized files, and V-Order applies Parquet sorting and encoding that accelerates Power BI Direct Lake, Spark, and SQL reads.',
    },
  },
  {
    key: 'warehouse-tsql',
    match: /warehouse|t-sql|copy into|query performance|optimize a data warehouse|group and aggregate/i,
    title: 'Fabric Data Warehouse, T-SQL ingestion & optimization',
    level: 'Domain 2/3 · m07 Warehouse DDL/DML, COPY INTO & Query Insights',
    overview: 'Fabric Data Warehouse delivers full distributed T-SQL DDL/DML over Delta Parquet in OneLake, zero-copy cross-database queries across Lakehouses/Warehouses in the same workspace, high-throughput COPY INTO ingestion, and Query Insights DMVs.',
    why: 'SQL-first teams get multi-table ACID transactions, stored procedures, views, and dynamic data masking without managing clusters or traditional rowstore indexes.',
    code: `-- High-throughput Warehouse ingestion with error rejection tracking
COPY INTO dbo.FactOrders
FROM 'https://onelake.dfs.fabric.microsoft.com/<ws>/<lh>.Lakehouse/Files/orders/*.parquet'
WITH (
    FILE_TYPE = 'PARQUET',
    MAXERRORS = 50,
    ERRORFILE = 'Files/errors/fact_orders/'
);

-- Inspect slow queries using Query Insights
SELECT TOP (10) distributed_statement_id, total_elapsed_time_ms, command
FROM queryinsights.long_running_queries
ORDER BY total_elapsed_time_ms DESC;`,
    explain: 'COPY INTO bulk-loads Parquet or CSV files from OneLake or Azure storage in parallel, isolating bad rows when MAXERRORS/ERRORFILE are set, while queryinsights views reveal expensive distributed queries.',
    trap: 'Traditional SQL Server rowstore features like clustered/nonclustered B-tree indexes and IDENTITY columns work differently or are unsupported in Fabric Data Warehouse—use statistics, appropriate data types, and avoid cross-region joins.',
    scenario: 'A nightly CSV load fails because 3 rows out of 12 million have invalid dates. Add MAXERRORS and ERRORFILE to COPY INTO so valid rows load and rejected rows are logged for investigation.',
    cheat: [
      'Fabric Data Warehouse supports full T-SQL writes and multi-table transactions.',
      'COPY INTO is the fastest T-SQL bulk ingestion mechanism.',
      'Cross-database queries join Warehouse + Lakehouse SQL analytics endpoints with zero copy.',
      'Use UPDATE STATISTICS and queryinsights.* views for tuning.',
    ],
    compare: [
      ['COPY INTO', 'Bulk parallel load from OneLake/ADLS', 'Large Warehouse file loads'],
      ['CREATE TABLE AS SELECT', 'Transform & materialize in one statement', 'Cross-Lakehouse/Warehouse curation'],
      ['Pipeline Copy (staged)', 'Visual orchestration + OneLake staging', 'External sources to Warehouse'],
    ],
    doc: [
      'https://learn.microsoft.com/en-us/fabric/data-warehouse/data-warehousing',
      'https://learn.microsoft.com/en-us/fabric/data-warehouse/ingest-data-copy',
      'https://learn.microsoft.com/en-us/fabric/data-warehouse/query-insights',
    ],
    selfCheck: {
      prompt: 'Which system schema in Fabric Data Warehouse tracks historical query durations and frequently run queries?',
      answer: 'The queryinsights schema (such as queryinsights.exec_requests_history, queryinsights.long_running_queries, and queryinsights.frequently_run_queries).',
    },
  },
  {
    key: 'mirroring-batch',
    match: /mirroring|ingest data by using pipelines|choose an appropriate data store|choose between dataflows/i,
    title: 'Batch ingestion, Mirroring & choosing transforms',
    level: 'Domain 2 · m08 Mirroring, Pipelines & store selection',
    overview: 'Fabric supports multiple zero-ETL and ETL ingestion options: Mirroring continuously replicates operational databases (Azure SQL DB, Snowflake, Cosmos DB, SQL Server) into OneLake Delta tables, while Data Factory Pipelines move external files and tables via Copy activity.',
    why: 'Using Mirroring eliminates brittle custom CDC pipelines for supported operational databases, reserving Pipelines and Notebooks for custom transformations and multi-source integration.',
    code: `# Inspect a mirrored table from a Fabric Spark notebook via shortcut or SQL endpoint
df_mirrored = spark.read.table("mirrored_azuresql.dbo.Customers")
df_mirrored.groupBy("CountryRegion").count().show()`,
    explain: 'Once a database is mirrored into Fabric, its replicated Delta tables appear directly in OneLake and can be shortcutted into a Lakehouse or joined in T-SQL without writing ETL ingestion code.',
    trap: 'Mirroring replicates source data into OneLake continuously; it does not perform complex Silver/Gold business transformations during replication. Combine Mirroring (Landing/Bronze) with Notebooks or Warehouse views/CTAS (Silver/Gold).',
    scenario: 'Analytics users need near-real-time copies of 40 Azure SQL Database tables without putting heavy query load on the OLTP server or writing watermark pipelines. Enable Fabric Database Mirroring for Azure SQL DB.',
    cheat: [
      'Mirroring = continuous zero-ETL replication into OneLake Delta tables.',
      'Open Mirroring lets custom apps/ISVs push changes using the mirroring landing zone.',
      'Enable Staging on Copy activity for high-volume Warehouse loads.',
      'Match transformation engine (Dataflow Gen2 vs Spark vs T-SQL vs KQL) to skill and scale.',
    ],
    compare: [
      ['Database Mirroring', 'Zero-ETL continuous replication', 'Azure SQL, Snowflake, Cosmos DB analytics'],
      ['Pipeline Copy', 'Scheduled/triggered batch movement', '100+ external SaaS/file/DB sources'],
      ['OneLake Shortcut', 'Zero-copy virtual pointer', 'Data already in ADLS Gen2 / S3 / Fabric'],
    ],
    doc: [
      'https://learn.microsoft.com/en-us/fabric/mirroring/overview',
      'https://learn.microsoft.com/en-us/fabric/data-factory/copy-data-activity',
      'https://learn.microsoft.com/en-us/fabric/fundamentals/decision-guide-data-store',
    ],
    selfCheck: {
      prompt: 'When should you choose Fabric Database Mirroring instead of a nightly Pipeline Copy activity?',
      answer: 'When the source is a supported database (like Azure SQL DB or Snowflake) and you want continuous, near-real-time replication into OneLake without building or maintaining watermark pipelines.',
    },
  },
  {
    key: 'realtime-streaming',
    match: /streaming|eventstream|eventhouse|kql|windowing|query acceleration|native tables and onelake shortcuts/i,
    title: 'Real-Time Intelligence: Eventstream, Eventhouse & KQL',
    level: 'Domain 2 · m09 Streaming ingestion, shortcuts & windowing',
    overview: 'Fabric Real-Time Intelligence handles high-velocity event streams with Eventstream (no-code ingest, filter, aggregate, and route), Spark Structured Streaming (code-first Delta sinks with checkpoints/watermarks), and Eventhouse KQL databases (indexed time-series/log analytics).',
    why: 'Streaming questions test engine selection, Eventhouse native tables vs Query-accelerated OneLake shortcuts, and windowing semantics (Tumbling vs Hopping vs Sliding vs Session).',
    code: `// KQL: filter recent events and aggregate into 5-minute tumbling windows
TelemetryEvents
| where Timestamp > ago(2h) and Temperature > 80
| summarize EventCount = count(), AvgTemp = avg(Temperature)
  by DeviceId, bin(Timestamp, 5m)
| order by Timestamp desc`,
    explain: 'bin(Timestamp, 5m) groups timestamps into fixed, non-overlapping 5-minute tumbling windows. Filtering on Timestamp first lets Eventhouse prune extents before evaluating predicates.',
    trap: 'Standard OneLake shortcuts in Eventhouse query external files directly without hot caching, which can be slower for repeated low-latency KQL queries. Enable Query acceleration on the shortcut when you need fast KQL queries over recent external Delta data without full manual ingestion.',
    scenario: 'Sensors stream 20,000 events/sec to Azure Event Hubs, and operators need 1-minute alerts plus historical storage in OneLake. Use Eventstream to split the stream: aggregate alerts to Activator/Eventhouse and land raw events in Lakehouse Delta.',
    cheat: [
      'Eventstream = no-code ingestion, transformation, and multi-destination routing.',
      'Eventhouse = KQL database optimized for logs, IoT, and time-series.',
      'Native table = fastest ingestion & update policies; Accelerated shortcut = zero-copy + hot cache.',
      'Tumbling = fixed non-overlapping; Hopping = overlapping; Session = activity-gap windows.',
      'Spark Structured Streaming requires checkpointLocation + withWatermark for late data.',
    ],
    compare: [
      ['Native Eventhouse table', 'Ingested & indexed in Eventhouse', 'Sub-second streaming, update policies'],
      ['Accelerated OneLake shortcut', 'Zero-copy pointer + hot KQL cache', 'Fast KQL over external Delta tables'],
      ['Standard OneLake shortcut', 'Direct external Delta/Parquet read', 'Infrequent ad-hoc queries'],
    ],
    doc: [
      'https://learn.microsoft.com/en-us/fabric/real-time-intelligence/overview',
      'https://learn.microsoft.com/en-us/fabric/real-time-intelligence/event-streams/overview',
      'https://learn.microsoft.com/en-us/fabric/real-time-intelligence/onelake-shortcuts-query-acceleration',
    ],
    selfCheck: {
      prompt: 'What is the difference between a Tumbling window and a Hopping window?',
      answer: 'Tumbling windows are contiguous and non-overlapping (every event belongs to one window), whereas Hopping windows overlap when the hop interval is smaller than the window duration.',
    },
  },
  {
    key: 'monitoring-alerts',
    match: /monitor|alert|activator|semantic model refresh/i,
    title: 'Monitor Fabric items & configure Activator alerts',
    level: 'Domain 3 · m10 Monitor hub, Spark UI & Fabric Activator',
    overview: 'The Fabric Monitor hub gives a unified view of Pipeline, Dataflow Gen2, Notebook, and Semantic Model refresh runs. Pair monitoring with Fabric Activator to trigger Teams, email, or pipeline actions automatically when thresholds or job failures occur.',
    why: 'Centralized monitoring speeds up root-cause triage across ingestion, transformation, and BI refresh dependencies, while Activator removes manual dashboard watching.',
    code: `// KQL check: verify recent ingestion volume in Eventhouse for alerting
TelemetryEvents
| where Timestamp > ago(15m)
| summarize EventsLast15m = count() by bin(Timestamp, 5m)
| order by Timestamp desc`,
    explain: 'Tracking rolling 5-minute counts in Eventhouse or pipeline statuses in Monitor hub exposes drops in throughput or stalled refreshes before business users report stale dashboards.',
    trap: 'A successful upstream Pipeline or Notebook run does not automatically guarantee the Power BI semantic model refreshed—monitor semantic model refresh history separately or trigger the refresh explicitly as a Pipeline activity.',
    scenario: 'A retail pipeline finishes at 06:00, but executives occasionally see yesterday’s numbers at 08:00. Add a Semantic Model Refresh activity at the end of the pipeline and configure an Activator alert on failure.',
    cheat: [
      'Monitor hub tracks Pipelines, Dataflows, Notebooks, and Semantic model refreshes.',
      'Spark History Server inspects stage skew, shuffle bytes, and executor OOMs.',
      'Fabric Activator triggers Teams/email/workflows from Eventstreams or workspace events.',
    ],
    compare: [
      ['Monitor hub', 'Cross-workspace job run status', 'First stop for failed/slow runs'],
      ['Spark monitoring UI', 'Task/stage/shuffle metrics', 'Diagnosing slow PySpark notebooks'],
      ['Fabric Activator', 'Event-driven rules & actions', 'Proactive alerting & automation'],
    ],
    doc: [
      'https://learn.microsoft.com/en-us/fabric/admin/monitoring-hub',
      'https://learn.microsoft.com/en-us/fabric/data-engineering/spark-monitoring-overview',
      'https://learn.microsoft.com/en-us/fabric/real-time-intelligence/data-activator/activator-introduction',
    ],
    selfCheck: {
      prompt: 'Which Fabric item monitors real-time Eventstream metrics or workspace job events to send automated Teams/email notifications?',
      answer: 'Microsoft Fabric Activator (Reflex).',
    },
  },
  {
    key: 'error-resolution',
    match: /resolve .*error|troubleshoot|pipeline error|dataflow gen2 error|notebook error|eventhouse error|eventstream error|t-sql error|shortcut error/i,
    title: 'Identify and resolve Fabric engineering errors',
    level: 'Domain 3 · m11 Diagnostic workflows across engines',
    overview: 'Each Fabric engine has dedicated error diagnostics: Pipeline activity error outputs + On Fail paths, Dataflow Gen2 refresh diagnostics, Spark driver/executor logs, KQL .show ingestion failures, Eventstream Runtime logs, T-SQL COPY INTO ERRORFILE, and Shortcut connection checks.',
    why: 'Knowing exactly which diagnostic view or command surfaces the root cause saves minutes during incidents and directly matches DP-700 troubleshooting exam items.',
    code: `// Eventhouse: inspect recent streaming/batch ingestion failures
.show ingestion failures
| where FailedOn > ago(24h)
| project FailedOn, Table, Details, ErrorCode, IngestionSourcePath
| take 20`,
    explain: 'Running .show ingestion failures in Eventhouse surfaces schema mapping mismatches, malformed JSON, and permission failures that silently drop ingested records.',
    trap: 'Do not confuse a Spark driver OutOfMemoryError (caused by .collect() or large broadcast joins) with an executor spill, and do not debug a shortcut permission error by rebuilding the table—check the underlying cloud connection and storage RBAC.',
    scenario: 'Events sent to an Eventhouse table never appear in KQL queries. Run .show ingestion failures to discover a JSON mapping mismatch, fix the mapping, and verify new rows arrive.',
    cheat: [
      'Pipelines: inspect activity error output + use On Fail paths.',
      'Dataflow Gen2: download Refresh history step diagnostics.',
      'Spark: avoid .collect() on large DataFrames; inspect executor/driver logs.',
      'Eventhouse: .show ingestion failures.',
      'T-SQL COPY INTO: use MAXERRORS and ERRORFILE.',
      'OneLake shortcuts: verify cloud connection credentials, RBAC, and target path.',
    ],
    compare: [
      ['Eventhouse missing rows', '.show ingestion failures', 'JSON/CSV mapping or schema errors'],
      ['Spark driver OOM', 'Remove .collect() / check broadcast size', 'Memory exhaustion on driver'],
      ['Shortcut access denied', 'Cloud connection & ADLS RBAC/firewall', 'Expired SAS/token or missing role'],
    ],
    doc: [
      'https://learn.microsoft.com/en-us/fabric/data-factory/monitor-pipeline-runs',
      'https://learn.microsoft.com/en-us/fabric/data-factory/dataflows-gen2-refresh-history',
      'https://learn.microsoft.com/en-us/fabric/real-time-intelligence/event-streams/monitor-eventstream',
    ],
    selfCheck: {
      prompt: 'A Spark notebook crashes with OutOfMemoryError on the driver node right after calling df.collect(). What is the fix?',
      answer: 'Remove .collect() so the large dataset stays distributed across executors, filter/aggregate in Spark first, and write directly to Delta tables.',
    },
  },
  {
    key: 'performance-optimization',
    match: /optimize a|optimize spark|optimize eventstream|optimize query|performance/i,
    title: 'Optimize Lakehouse, Warehouse, Spark & RTI performance',
    level: 'Domain 3 · m12 End-to-end tuning across Fabric',
    overview: 'Optimizing Fabric workloads means matching the tuning lever to the engine: OPTIMIZE + V-Order for Lakehouse Delta tables, ForEach concurrency and staging for Pipelines, statistics and queryinsights for Warehouse, broadcast joins and AQE/Native Execution Engine for Spark, and hot caching policies + time-first filters for Eventhouse/KQL.',
    why: 'Performance tuning directly reduces Fabric Capacity Unit (CU) consumption and prevents throttling while keeping BI and streaming queries responsive.',
    code: `# PySpark: eliminate large shuffle with broadcast join & check AQE
from pyspark.sql.functions import broadcast

spark.conf.set("spark.sql.adaptive.enabled", "true")
enriched = fact_sales.join(broadcast(dim_store), "StoreKey")
enriched.write.format("delta").mode("append").saveAsTable("gold_sales")`,
    explain: 'Broadcasting small dimension tables avoids shuffling hundreds of millions of fact rows across the network, while Adaptive Query Execution (AQE) dynamically tunes partition counts and handles skew.',
    trap: 'Over-partitioning Delta tables by high-cardinality columns (like CustomerId or exact Timestamp) creates thousands of tiny files and worsens performance. Partition only by low-cardinality coarse keys (like Year/Month) on very large tables, or rely on OPTIMIZE + liquid clustering/Z-Order.',
    scenario: 'A Spark join takes 35 minutes due to shuffle skew and leaves 8,000 tiny Parquet files in Gold. Broadcast the small dimension table, enable AQE, and run OPTIMIZE VORDER on the Gold Delta table.',
    cheat: [
      'Lakehouse: OPTIMIZE + V-Order; avoid over-partitioning small files.',
      'Pipeline: parallel ForEach + Copy staging + tuned DIUs/parallelism.',
      'Warehouse: keep column statistics updated; analyze queryinsights.*.',
      'Spark: broadcast small tables, enable AQE & Native Execution Engine, avoid UDFs.',
      'Eventhouse/KQL: filter Timestamp first; tune hot cache vs retention.',
    ],
    compare: [
      ['Lakehouse Delta', 'OPTIMIZE VORDER + liquid clustering', 'Small files & Direct Lake speed'],
      ['Spark compute', 'Broadcast join + AQE + Native Engine', 'Shuffle & skew bottlenecks'],
      ['Eventhouse', 'Hot cache policy + time-first KQL filters', 'Hot vs cold storage cost & latency'],
    ],
    doc: [
      'https://learn.microsoft.com/en-us/fabric/data-engineering/delta-optimization-and-v-order',
      'https://learn.microsoft.com/en-us/fabric/data-engineering/spark-best-practices',
      'https://learn.microsoft.com/en-us/fabric/data-warehouse/guidelines-warehouse-performance',
      'https://learn.microsoft.com/en-us/fabric/real-time-intelligence/kql-best-practices',
    ],
    selfCheck: {
      prompt: 'In Eventhouse, how do you keep the last 7 days of telemetry sub-second while retaining 2 years of history economically?',
      answer: 'Configure a 7-day caching policy (hot SSD/RAM cache) and a 730-day retention policy.',
    },
  },
];

export const dp700ResourcePaths: ResourcePath[] = [
  {
    d: 'D1',
    title: 'Implement and manage an analytics solution in Fabric',
    time: 'Official DP-700T00 · Workspace, Lifecycle, Security & Orchestration',
    url: 'https://learn.microsoft.com/en-us/training/courses/dp-700t00',
    modules: [
      ['Data Engineering workspace administration settings', 'https://learn.microsoft.com/en-us/fabric/data-engineering/workspace-admin-settings'],
      ['Microsoft Fabric Git integration & deployment pipelines', 'https://learn.microsoft.com/en-us/fabric/cicd/git-integration/intro-to-git-integration'],
      ['Permission model & OneLake data security', 'https://learn.microsoft.com/en-us/fabric/security/permission-model'],
      ['What is Data Factory in Microsoft Fabric?', 'https://learn.microsoft.com/en-us/fabric/data-factory/data-factory-overview'],
    ],
  },
  {
    d: 'D2',
    title: 'Ingest and transform batch and streaming data',
    time: 'Lakehouse, Warehouse, Dataflows Gen2, Eventstream & Eventhouse',
    url: 'https://learn.microsoft.com/en-us/fabric/data-engineering/data-engineering-overview',
    modules: [
      ['Lakehouse and Delta Lake tables', 'https://learn.microsoft.com/en-us/fabric/data-engineering/lakehouse-and-delta-tables'],
      ['OneLake shortcuts & Mirroring in Fabric', 'https://learn.microsoft.com/en-us/fabric/onelake/onelake-shortcuts'],
      ['What is Real-Time Intelligence & Eventstream?', 'https://learn.microsoft.com/en-us/fabric/real-time-intelligence/overview'],
      ['Spark structured streaming & KQL Eventhouse', 'https://learn.microsoft.com/en-us/fabric/data-engineering/lakehouse-streaming-data'],
    ],
  },
  {
    d: 'D3',
    title: 'Monitor and optimize an analytics solution',
    time: 'Monitor Hub, Activator, Error Resolution & Performance Tuning',
    url: 'https://learn.microsoft.com/en-us/training/modules/monitor-fabric-items/',
    modules: [
      ['Monitor activities in Microsoft Fabric (Learn module)', 'https://learn.microsoft.com/en-us/training/modules/monitor-fabric-items/'],
      ['What is the Monitor hub? & Fabric Activator', 'https://learn.microsoft.com/en-us/fabric/admin/monitoring-hub'],
      ['Optimize Delta tables with V-Order & table maintenance', 'https://learn.microsoft.com/en-us/fabric/data-engineering/delta-optimization-and-v-order'],
      ['Fabric Data Warehouse performance & Spark best practices', 'https://learn.microsoft.com/en-us/fabric/data-warehouse/guidelines-warehouse-performance'],
    ],
  },
];

export const dp700Videos: VideoResource[] = [
  {
    label: 'DP-700 Full Course & Topic Deep Dives (Search)',
    by: 'Aleksi Partanen Tech',
    note: 'Comprehensive DP-700 curriculum walkthroughs (~11h course and topic modules). Use the channel search to locate specific bullets; verify syntax against Microsoft Learn.',
    url: 'https://www.youtube.com/@AleksiPartanenTech/search?query=DP-700',
    tag: 'Community · Full Course',
  },
  {
    label: 'Microsoft Exam Readiness Zone',
    by: 'Microsoft Learn Shows',
    note: 'Official domain-by-domain exam preparation guidance covering question patterns, skills measured, and common traps.',
    url: 'https://learn.microsoft.com/en-us/shows/exam-readiness-zone/',
    tag: 'Official · Exam Prep',
  },
  {
    label: 'DP-700 Accelerated Exam Prep Series',
    by: 'Microsoft Reactor (Series S-1585)',
    note: 'Official Microsoft Reactor live-session series covering Fabric data engineering architecture, ingestion, RTI, and optimization.',
    url: 'https://developer.microsoft.com/en-us/reactor/series/s-1585/',
    tag: 'Official · Reactor',
  },
  {
    label: 'Official Course DP-700T00-A Overview',
    by: 'Microsoft Learn Training',
    note: 'Official instructor-led & self-paced curriculum structure for Implementing Data Engineering Solutions Using Microsoft Fabric.',
    url: 'https://learn.microsoft.com/en-us/training/courses/dp-700t00',
    tag: 'Official · Course',
  },
];

export const dp700LearningSteps = [
  ['01', 'Fabric architecture', 'Capacity, workspaces, OneLake, Lakehouse vs Warehouse vs Eventhouse'],
  ['02', 'Governance & CI/CD', 'Workspace/OneLake security, Git integration, deployment pipelines'],
  ['03', 'Batch & streaming', 'Pipelines, Dataflow Gen2, PySpark, T-SQL, Eventstream, and KQL'],
  ['04', 'Monitor & optimize', 'Monitor hub, Activator, error logs, V-Order, and Spark/Warehouse tuning'],
];
