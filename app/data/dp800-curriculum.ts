import type { CertificationMeta, Domain, Lesson, Question, ResourcePath, StudyDay, VideoResource } from '../types';
import { expandedQuestions } from '../expanded-questions';

export const dp800Meta: CertificationMeta = {
  id: 'dp800',
  code: 'DP-800',
  title: 'SQL AI Developer Associate',
  shortTitle: 'SQL AI Developer',
  examTitle: 'Developing AI-Enabled Database Solutions',
  subtitle: 'T-SQL, SQL Server 2025, Azure SQL, Fabric SQL database, DAB, vectors, and RAG',
  passingScore: 700,
  mockDurationMinutes: 120,
  mockQuestionCount: 51,
  domainMix: [19, 19, 13],
  studyGuideUrl: 'https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/dp-800',
  examPageUrl: 'https://learn.microsoft.com/en-us/credentials/certifications/developing-ai-enabled-database-solutions/',
  practiceAssessmentUrl: 'https://aka.ms/DP800-PA',
  practiceAssessmentNote: 'Microsoft study guide links to an assessment in AI Skills Navigator. It is separate from this community-authored practice bank and aligns more closely with the exam experience.',
  examSandboxUrl: 'https://aka.ms/examdemo',
  syllabusCheckedDate: 'Oct 30, 2026',
  storageKey: 'dp800-sprint-v1',
  labsStorageKey: 'dp800-labs-v1',
  defaultTopic: 'Tables, data types, size, columns and indexes',
  beginnerTopic: 'SQL platform landscape',
  flagshipLabTopic: 'Tables, data types, size, columns and indexes',
  storageNote: 'This unofficial community tool splits the guide combined tables-and-columnstore objective into two notes (74 measured topics). Confirm Microsoft live outline before exam day; this site is not affiliated with Microsoft.',
};

export const dp800Domains: Domain[] = [
  {
    id: 'D1',
    title: 'Design and develop database solutions',
    weight: '35–40%',
    groups: [
      {
        name: 'Design and implement database objects',
        skills: [
          'Tables, data types, size, columns and indexes',
          'Columnstore indexes',
          'In-memory, temporal, external, ledger and graph tables',
          'JSON columns and indexes',
          'PRIMARY KEY, FOREIGN KEY, UNIQUE, CHECK and DEFAULT constraints',
          'SEQUENCES',
          'Table and index partitioning',
        ],
      },
      {
        name: 'Implement programmability objects',
        skills: ['Views', 'Scalar functions', 'Table-valued functions', 'Stored procedures', 'Triggers'],
      },
      {
        name: 'Write advanced T-SQL code',
        skills: [
          'Common table expressions (CTEs)',
          'Window functions',
          'JSON_OBJECT, JSON_ARRAY, JSON_ARRAYAGG, JSON_CONTAINS, OPENJSON and JSON_VALUE',
          'Regular expressions: REGEXP_LIKE, REGEXP_REPLACE, REGEXP_SUBSTR, REGEXP_INSTR, REGEXP_COUNT, REGEXP_MATCHES and REGEXP_SPLIT_TO_TABLE',
          'Fuzzy matching: EDIT_DISTANCE, EDIT_DISTANCE_SIMILARITY and JARO_WINKLER_DISTANCE',
          'Graph MATCH queries',
          'Correlated queries',
          'Error handling',
        ],
      },
      {
        name: 'Design and implement SQL solutions by using AI-assisted tools',
        skills: [
          'Interpret security impact of AI-assisted tools',
          'Enable GitHub Copilot and Microsoft Copilot in Fabric',
          'Configure model and MCP tool options in chat',
          'Create and configure GitHub Copilot instruction files',
          'Connect to MCP server endpoints, including SQL Server and Fabric lakehouse',
        ],
      },
    ],
  },
  {
    id: 'D2',
    title: 'Secure, optimize, and deploy database solutions',
    weight: '35–40%',
    groups: [
      {
        name: 'Implement data security and compliance',
        skills: [
          'Always Encrypted and column-level encryption',
          'Dynamic Data Masking',
          'Row-Level Security (RLS)',
          'Object-level permissions',
          'Passwordless database access',
          'Auditing',
          'Secure model endpoints with Managed Identity',
          'Secure GraphQL, REST and MCP endpoints',
        ],
      },
      {
        name: 'Optimize database performance',
        skills: [
          'Recommend database configurations',
          'Isolation levels and concurrency controls',
          'Execution plans, DMVs, Query Store and Query Performance Insight',
          'Resolve blocking and deadlocks',
        ],
      },
      {
        name: 'Implement CI/CD by using SQL Database Projects',
        skills: [
          'Testing strategy: unit and integration tests',
          'Reference and static data in source control',
          'Build and validate models, including SDK-style projects',
          'Source control for SQL Database Projects',
          'Branching, pull requests and conflict resolution',
          'Secrets management',
          'Detect schema drift',
          'Update a project and deploy changes',
          'Pipeline controls: policies, approvals, authentication and code owners',
        ],
      },
      {
        name: 'Integrate SQL solutions with Azure services',
        skills: [
          'Data API builder (DAB) configuration',
          'REST and GraphQL entities: caching, pagination, search and filtering',
          'Configure REST or GraphQL endpoints',
          'Expose database objects, procedures, views and GraphQL relationships',
          'Configure and deploy DAB',
          'Azure Monitor, Application Insights and Log Analytics',
          'Change handling with CES, CDC, Change Tracking, SQL trigger binding or Logic Apps',
        ],
      },
    ],
  },
  {
    id: 'D3',
    title: 'Implement AI capabilities in database solutions',
    weight: '25–30%',
    groups: [
      {
        name: 'Design and implement models and embeddings',
        skills: [
          'Evaluate external models: modality, language, size and structured output',
          'Create and manage external models',
          'Embedding maintenance: triggers, Change Tracking, Functions, Logic Apps, CDC, CES and Foundry',
          'Choose columns for embeddings',
          'Design chunks for embeddings',
          'Generate embeddings',
        ],
      },
      {
        name: 'Design and implement intelligent search',
        skills: [
          'Choose full-text, vector and hybrid search',
          'Implement full-text search',
          'Vector data type, index and dimensions',
          'VECTOR_NORMALIZE, VECTOR_DISTANCE, VECTORPROPERTY and VECTOR_SEARCH',
          'Choose ANN or ENN search',
          'Evaluate vector index types and metrics',
          'Implement vector search',
          'Implement hybrid search',
          'Reciprocal rank fusion (RRF)',
          'Evaluate vector and hybrid search performance',
        ],
      },
      {
        name: 'Design and implement retrieval-augmented generation (RAG)',
        skills: [
          'Identify RAG use cases',
          'Create prompts with sp_invoke_external_rest_endpoint',
          'Convert structured data to JSON for language models',
          'Send results to a language model',
          'Extract model responses',
        ],
      },
    ],
  },
];

type PlanSeed = [string, string[], string, string];
export const dp800PlanSeeds: PlanSeed[] = [
  ['Set your SQL foundation', ['SQL platform landscape', 'T-SQL refresher', 'Relational design'], 'Create a small Azure SQL schema', 'D1'],
  ['Meet vectors and AI data', ['Embeddings and vector intuition', 'Models and tools', 'SSMS or VS Code setup'], 'Connect to a database and inspect a vector example', 'D3'],
  ['Tables that fit the workload', ['Data types and sizing', 'Keys and constraints', 'Rowstore and columnstore indexes'], 'Design an order schema with constraints', 'D1'],
  ['Specialized table designs', ['Temporal and ledger tables', 'Graph and external tables', 'In-memory OLTP'], 'Compare temporal history with an audit log', 'D1'],
  ['JSON, sequences and partitions', ['JSON columns and indexes', 'Sequences', 'Partition functions and schemes'], 'Model a JSON attribute and date partition', 'D1'],
  ['Programmability building blocks', ['Views and inline TVFs', 'Scalar functions', 'Stored procedures and triggers'], 'Build a read view and a parameterized procedure', 'D1'],
  ['T-SQL for analytical queries', ['CTEs and recursive CTEs', 'Window functions', 'Correlated subqueries and error handling'], 'Rank sales and handle a failed transaction', 'D1'],
  ['Searchable and flexible T-SQL', ['JSON query functions', 'Regex functions', 'Fuzzy matching and graph MATCH'], 'Find likely duplicate customer names', 'D1'],
  ['AI-assisted SQL development', ['Copilot security boundaries', 'MCP tools and model options', 'Instruction files and MCP endpoints'], 'Draft a safe repository instruction file', 'D1'],
  ['Protect sensitive data', ['Always Encrypted and column encryption', 'Dynamic Data Masking', 'Auditing'], 'Choose a control for three PII scenarios', 'D2'],
  ['Identity and row security', ['Row-Level Security', 'Object permissions', 'Passwordless access'], 'Create and test tenant isolation', 'D2'],
  ['Secure service connections', ['Managed Identity for models', 'REST, GraphQL and MCP endpoint security', 'Database configuration choices'], 'Sketch least-privilege service access', 'D2'],
  ['Transactions under pressure', ['Isolation levels', 'Concurrency controls', 'Blocking and deadlocks'], 'Reproduce and diagnose a blocking chain', 'D2'],
  ['Read query performance signals', ['Execution plans and DMVs', 'Query Store', 'Query Performance Insight'], 'Compare a regressed query plan', 'D2'],
  ['Database projects and validation', ['SQL Database Projects', 'SDK-style models', 'Build, publish and schema drift'], 'Create a project from a database schema', 'D2'],
  ['Reliable database delivery', ['Unit and integration tests', 'Git branches, PRs and conflicts', 'Secrets and deployment controls'], 'Outline a guarded CI/CD release', 'D2'],
  ['Expose SQL data safely', ['DAB config and entities', 'REST and GraphQL options', 'Relationships, procedures and views'], 'Expose a catalog entity with pagination', 'D2'],
  ['Changes and observability', ['Azure Monitor and App Insights', 'CDC, Change Tracking and CES', 'Functions SQL trigger and Logic Apps'], 'Choose a change feed for an integration', 'D2'],
  ['Choose and manage models', ['Model fit: language, modality and output', 'External model lifecycle', 'Endpoint access and governance'], 'Write a model selection decision record', 'D3'],
  ['Build useful embeddings', ['Choose source columns', 'Chunk size and overlap', 'Generation and refresh methods'], 'Design an embedding refresh workflow', 'D3'],
  ['Find documents by meaning', ['Full-text search', 'Vector types and dimensions', 'Vector indexes and distance metrics'], 'Compare keyword and vector retrieval', 'D3'],
  ['Tune vector retrieval', ['VECTOR_DISTANCE and VECTOR_SEARCH', 'ANN versus ENN', 'Recall, latency and index choices'], 'Evaluate approximate search tradeoffs', 'D3'],
  ['Combine search signals', ['Hybrid retrieval', 'Reciprocal rank fusion', 'Measure end-to-end search quality'], 'Fuse text and semantic result rankings', 'D3'],
  ['Ground answers with RAG', ['RAG use cases and trust boundaries', 'Send JSON context to a model', 'Prompt and response extraction'], 'Map a grounded answer flow', 'D3'],
  ['Weak area clinic: AI', ['Review missed AI questions', 'Revisit models and embeddings', 'Redo your weakest AI lab'], 'Explain one vector search choice aloud', 'D3'],
  ['Weak area clinic: delivery', ['Review security and performance misses', 'Revisit projects and Azure integration', 'Redo a deployment lab'], 'Repair a deliberately unsafe pipeline', 'D2'],
  ['Weak area clinic: development', ['Review object and T-SQL misses', 'Revisit graph, JSON and programmability', 'Redo your weakest SQL lab'], 'Teach one commonly confused feature', 'D1'],
  ['Mock exam 01', ['Timed mixed-domain practice', 'Flag and revisit uncertain items', 'Review explanations and evidence'], 'Full practice set', 'D1'],
  ['Mock exam 02', ['Second timed practice set', 'Review domain balance', 'Make a final weak-area list'], 'Full practice set', 'D2'],
  ['Light review and confidence', ['Review cheat sheets', 'Confirm exam logistics', 'Rest and prepare'], 'No new lab today', 'D3'],
];

export const dp800StudyPlan: StudyDay[] = dp800PlanSeeds.map((p, i) => {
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

const starterQuestions: Question[] = [
  { id: 'd1-01', domain: 'D1', topic: 'Constraints', question: 'A booking system must reject a reservation whose end time is earlier than its start time. Which database feature enforces this rule for every writer?', options: ['A CHECK constraint on the row', 'A default value on EndTime', 'A nonclustered index', 'A view used by the application'], answer: 0, explanation: 'A CHECK constraint validates each inserted or updated row regardless of which client submits it. A default only supplies a missing value; an index does not express this rule.', docsUrl: 'https://learn.microsoft.com/sql/relational-databases/tables/unique-constraints-and-check-constraints', difficulty: 'Core' },
  { id: 'd1-02', domain: 'D1', topic: 'Window functions', question: 'You need each order row plus the running total for its customer, ordered by purchase date. Which construct keeps every row while calculating the total?', options: ['GROUP BY customer', 'SUM(amount) OVER (PARTITION BY customer ORDER BY purchase_date)', 'A scalar subquery without an order', 'DISTINCT customer'], answer: 1, explanation: 'A window aggregate computes over a partition while retaining detail rows. GROUP BY collapses rows into groups.', docsUrl: 'https://learn.microsoft.com/sql/t-sql/queries/select-over-clause-transact-sql', difficulty: 'Core' },
  { id: 'd1-03', domain: 'D1', topic: 'Temporal tables', question: 'An auditor asks what a customer address was at a prior point in time. Which design directly supports point-in-time row history?', options: ['A system-versioned temporal table', 'Dynamic Data Masking', 'A filtered index', 'A sequence'], answer: 0, explanation: 'System-versioned temporal tables retain row versions with period boundaries and support FOR SYSTEM_TIME queries.', docsUrl: 'https://learn.microsoft.com/sql/relational-databases/tables/temporal-tables', difficulty: 'Core' },
  { id: 'd1-04', domain: 'D1', topic: 'JSON', question: 'A JSON payload is stored in nvarchar and you need to return one scalar property as a SQL value. Which function is the direct fit?', options: ['OPENJSON', 'JSON_VALUE', 'JSON_MODIFY', 'FOR JSON'], answer: 1, explanation: 'JSON_VALUE extracts a scalar value from JSON text. OPENJSON returns a rowset; JSON_MODIFY changes a JSON value.', docsUrl: 'https://learn.microsoft.com/sql/t-sql/functions/json-value-transact-sql', difficulty: 'Core' },
  { id: 'd1-05', domain: 'D1', topic: 'Stored procedures', question: 'A database operation must accept parameters, perform several statements, and return output values. Which object is the best fit?', options: ['View', 'Stored procedure', 'Scalar function', 'Sequence'], answer: 1, explanation: 'Stored procedures encapsulate multi-statement operations and support input/output parameters. Views and functions have different invocation and side-effect constraints.', docsUrl: 'https://learn.microsoft.com/sql/relational-databases/stored-procedures/stored-procedures-database-engine', difficulty: 'Core' },
  { id: 'd1-06', domain: 'D1', topic: 'Sequences', question: 'Several tables need identifiers from one shared number source, and gaps are acceptable. Which feature supplies values independently of a specific table?', options: ['IDENTITY on each table', 'A SEQUENCE object', 'A DEFAULT constraint with GETDATE()', 'A computed column'], answer: 1, explanation: 'A sequence is a schema-scoped object that generates values on request and can be shared across tables. Identity values are tied to a particular table.', docsUrl: 'https://learn.microsoft.com/sql/t-sql/statements/create-sequence-transact-sql', difficulty: 'Core' },
  { id: 'd2-01', domain: 'D2', topic: 'Row-Level Security', question: 'A shared table contains records for many tenants. Every query must automatically return only the caller tenant’s rows. Which mechanism is designed for this?', options: ['Dynamic Data Masking', 'Row-Level Security with a predicate function', 'A covering index', 'Columnstore compression'], answer: 1, explanation: 'RLS applies a filter predicate at the database boundary. DDM obscures selected values but does not filter rows.', docsUrl: 'https://learn.microsoft.com/sql/relational-databases/security/row-level-security', difficulty: 'Core' },
  { id: 'd2-02', domain: 'D2', topic: 'Query Store', question: 'After a deployment, a query becomes slower and you need to compare its historical plans and runtime. Which feature should you inspect first?', options: ['Query Store', 'Database Mail', 'Change Tracking', 'SQL Agent alerts'], answer: 0, explanation: 'Query Store retains query, plan and runtime history, making it useful for regressions and plan comparison.', docsUrl: 'https://learn.microsoft.com/sql/relational-databases/performance/monitoring-performance-by-using-the-query-store', difficulty: 'Core' },
  { id: 'd2-03', domain: 'D2', topic: 'Database projects', question: 'A team wants schema changes reviewed in source control and deployed as a declarative model. Which artifact should they build?', options: ['A SQL Database Project', 'A database snapshot only', 'A bacpac for every commit', 'A query execution plan'], answer: 0, explanation: 'SQL Database Projects model schema as source files and can build a DACPAC for validation and deployment.', docsUrl: 'https://learn.microsoft.com/sql/tools/sql-database-projects/sql-database-projects', difficulty: 'Core' },
  { id: 'd2-04', domain: 'D2', topic: 'Passwordless identity', question: 'An Azure-hosted service needs database access without storing a password in configuration. What is the preferred identity pattern?', options: ['Managed identity with a database principal and least privilege', 'A shared administrator password in a secret file', 'Anonymous access from a private network', 'A SQL login embedded in source code'], answer: 0, explanation: 'Managed identity lets an Azure workload obtain tokens without app-managed credentials; map it to a minimally privileged database principal.', docsUrl: 'https://learn.microsoft.com/azure/azure-sql/database/authentication-aad-overview', difficulty: 'Core' },
  { id: 'd2-05', domain: 'D2', topic: 'Change Tracking', question: 'An application needs to know which rows changed since its last synchronization, without requiring a full row-by-row historical audit. Which feature is a fit?', options: ['Change Tracking', 'Always Encrypted', 'Query Store', 'Dynamic Data Masking'], answer: 0, explanation: 'Change Tracking records that rows changed and supports synchronization; CDC captures change data with historical values and is a different option.', docsUrl: 'https://learn.microsoft.com/sql/relational-databases/track-changes/about-change-tracking-sql-server', difficulty: 'Core' },
  { id: 'd2-06', domain: 'D2', topic: 'Dynamic Data Masking', question: 'A support role may query customer records but should see a partially obscured email value in ordinary query results. Which feature is intended to mask returned values?', options: ['Dynamic Data Masking', 'Row-Level Security', 'Transparent Data Encryption', 'A nonclustered index'], answer: 0, explanation: 'Dynamic Data Masking changes how selected values appear to users without sufficient UNMASK privilege. It is not a substitute for access control or encryption.', docsUrl: 'https://learn.microsoft.com/sql/relational-databases/security/dynamic-data-masking', difficulty: 'Core' },
  { id: 'd3-01', domain: 'D3', topic: 'Vector search', question: 'A product catalog needs semantically similar results even when the query and description use different words. Which retrieval signal directly addresses this?', options: ['Vector similarity over embeddings', 'A foreign key lookup', 'A CHECK constraint', 'A sequence value'], answer: 0, explanation: 'Embeddings represent semantic content as vectors; distance or similarity ranking can find meaning-related items despite lexical mismatch.', docsUrl: 'https://learn.microsoft.com/sql/sql-server/ai/vectors', difficulty: 'Core' },
  { id: 'd3-02', domain: 'D3', topic: 'Hybrid search', question: 'A support search must match exact error codes and also retrieve semantically related troubleshooting text. What approach combines both strengths?', options: ['Hybrid search combining lexical and vector retrieval', 'Only a larger vector dimension', 'Only a clustered index', 'A trigger that rewrites queries'], answer: 0, explanation: 'Hybrid retrieval combines lexical matching for exact terms with vector similarity for semantic relevance; rank fusion can combine result lists.', docsUrl: 'https://learn.microsoft.com/sql/sql-server/ai/vectors', difficulty: 'Core' },
  { id: 'd3-03', domain: 'D3', topic: 'RAG', question: 'A chatbot must answer from a changing policy database and show grounded context. What is the central RAG sequence?', options: ['Retrieve relevant records, provide them as context to a model, then generate an answer', 'Fine-tune the model after each question', 'Mask every result and skip retrieval', 'Generate an answer first, then search for supporting text'], answer: 0, explanation: 'RAG retrieves current relevant context at request time and supplies it to generation, improving grounding without retraining the model for each update.', docsUrl: 'https://learn.microsoft.com/azure/search/retrieval-augmented-generation-overview', difficulty: 'Core' },
  { id: 'd3-04', domain: 'D3', topic: 'Embeddings', question: 'A document’s body is edited after its embedding was generated. What should an embedding pipeline do?', options: ['Regenerate the embedding for the changed content and keep its source version aligned', 'Keep the old vector permanently', 'Change the vector metric to cosine', 'Delete the source document'], answer: 0, explanation: 'An embedding must represent the current source content. A change pipeline should regenerate and persist a matching vector, ideally with versioning or retry handling.', docsUrl: 'https://learn.microsoft.com/sql/sql-server/ai/vectors', difficulty: 'Core' },
  { id: 'd3-05', domain: 'D3', topic: 'Chunking', question: 'A long manual must support retrieval of a focused passage while retaining enough context to answer a question. What should guide chunk design?', options: ['Use meaningful boundaries and tune chunk size and overlap against retrieval quality', 'Put the entire manual in one chunk for every query', 'Split at arbitrary single-character boundaries', 'Embed only the document title'], answer: 0, explanation: 'Chunk boundaries and size affect context, embedding quality, retrieval precision and token cost. Evaluate chunking on representative queries.', docsUrl: 'https://learn.microsoft.com/azure/search/vector-search-how-to-chunk-documents', difficulty: 'Core' },
];

export const dp800Questions: Question[] = [...starterQuestions, ...expandedQuestions];

export const dp800LessonCatalog: Lesson[] = [
  {
    key: 'specialized-objects',
    match: /specialized table|columnstore|temporal|ledger|external table|in-memory|partition|sequence|indexes|graph table|json column|json index/i,
    title: 'Choose database objects for their workload',
    level: 'Intermediate · physical and specialized structures',
    overview: 'Start with a conventional rowstore table and add specialized structures only when the workload or guarantees justify them. Columnstore serves analytical scans; temporal tables keep system-managed history; ledger adds tamper-evident history; graph tables model node/edge relationships; external tables expose remote data; in-memory OLTP targets high-throughput transactional patterns.',
    why: 'The exam asks you to select an object that meets a constraint or workload. Separate logical modeling from physical access paths: indexes speed selected access patterns, but add storage and write cost. Partitioning helps manage and eliminate ranges at scale; it is not an automatic query accelerator.',
    code: `-- System-versioned temporal table: retain prior row versions
CREATE TABLE dbo.PriceHistory (
  ProductId int NOT NULL,
  Price decimal(12,2) NOT NULL,
  ValidFrom datetime2 GENERATED ALWAYS AS ROW START NOT NULL,
  ValidTo   datetime2 GENERATED ALWAYS AS ROW END   NOT NULL,
  PERIOD FOR SYSTEM_TIME (ValidFrom, ValidTo),
  CONSTRAINT PK_PriceHistory PRIMARY KEY (ProductId)
)
WITH (SYSTEM_VERSIONING = ON (HISTORY_TABLE = dbo.PriceHistoryHistory));

SELECT ProductId, Price
FROM dbo.PriceHistory FOR SYSTEM_TIME AS OF '2026-01-01T00:00:00';`,
    explain: 'System-versioned temporal tables keep current rows and a history table with system period boundaries. FOR SYSTEM_TIME AS OF reconstructs what the database recorded at a point in time; it does not prove when the real-world event occurred.',
    trap: 'Temporal history is not the same as a business-effective date or an audit trail of who changed data. A columnstore index is not a universal replacement for rowstore. Partition elimination depends on predicates matching the partitioning key and boundaries.',
    scenario: 'A compliance analyst needs the database-recorded product price as of last month. A temporal table supports point-in-time queries. If the business needs when the price was intended to be effective, model that business period separately.',
    cheat: ['Choose the simplest table type that meets the guarantee.', 'Temporal = system-maintained row versions.', 'Ledger = tamper-evident history.', 'Graph = nodes and edges for relationship patterns.', 'Columnstore = analytics over many rows/columns.', 'Partitioning = manage and prune ranges when query predicates align.', 'Indexes improve some reads at write/storage cost.'],
    compare: [['Temporal', 'System-time row history', 'Reconstruct recorded prior values'], ['Ledger', 'Tamper-evident change history', 'Detect unauthorized history alteration'], ['Columnstore', 'Column-oriented compression/scans', 'Large analytical aggregations'], ['Partitioning', 'Logical ranges across storage', 'Lifecycle management and aligned range pruning']],
    doc: ['https://learn.microsoft.com/en-us/sql/relational-databases/tables/temporal-tables?view=sql-server-ver17', 'https://learn.microsoft.com/en-us/sql/relational-databases/security/ledger/ledger-overview?view=sql-server-ver17', 'https://learn.microsoft.com/en-us/sql/relational-databases/indexes/columnstore-indexes-overview?view=sql-server-ver17', 'https://learn.microsoft.com/en-us/sql/relational-databases/partitions/partitioned-tables-and-indexes?view=sql-server-ver17'],
    selfCheck: { prompt: 'A report asks what value the database recorded as of a past timestamp. Which specialized table feature is designed for that query?', answer: 'A system-versioned temporal table supports FOR SYSTEM_TIME point-in-time queries. Ledger and business-effective dates solve different requirements.' },
  },
  {
    key: 'programmability',
    match: /programmability|view|stored procedure|scalar function|table-valued function|trigger/i,
    title: 'Package database logic with programmable objects',
    level: 'Intermediate · reusable database behavior',
    overview: 'Views, functions, procedures, and triggers all package SQL logic, but they have different contracts. A view exposes a query as a named object. A function returns a value or table and can be used inside a query. A stored procedure is called as an operation and can run several statements. A trigger reacts automatically to a data or database event.',
    why: 'Pick the object whose calling pattern fits the requirement. Put shared read shapes in views or inline table-valued functions. Use procedures for explicit, parameterized operations. Use triggers only when every write must cause database-side behavior and the operation can handle sets of rows.',
    code: `CREATE OR ALTER PROCEDURE dbo.GetCustomerOrders
    @CustomerId int
AS
BEGIN
    SET NOCOUNT ON;
    SELECT OrderId, OrderDate, Total
    FROM dbo.[Order]
    WHERE CustomerId = @CustomerId
    ORDER BY OrderDate DESC;
END;
GO

EXEC dbo.GetCustomerOrders @CustomerId = 42;`,
    explain: 'CREATE OR ALTER lets you deploy a procedure repeatedly without first dropping it on supported SQL Server versions. Parameters keep values separate from SQL text. SET NOCOUNT ON avoids extra row-count messages from each statement. GO is a client batch separator used by tools such as SSMS; it is not a T-SQL statement sent to the server.',
    trap: 'A trigger fires once per statement, not once per affected row. The inserted and deleted pseudo-tables may each contain many rows. A scalar function is not a general replacement for a procedure, and user-defined functions have restrictions on side effects.',
    scenario: 'A report needs the same customer-order join in several places: expose a view or inline TVF. A checkout workflow must validate and write several rows: call a stored procedure inside an explicit transaction. A mandatory audit reaction may use a set-based trigger.',
    cheat: ['View = named query shape.', 'Scalar function = one value.', 'Table-valued function = rows usable in a query.', 'Procedure = explicit multi-statement operation.', 'Trigger = automatic reaction to a statement/event.', 'Design triggers for multi-row inserted/deleted sets.'],
    compare: [['View', 'Reusable read interface', 'Stable projection or simplified joins'], ['Inline TVF', 'Parameterized table result', 'Composable filtered query'], ['Stored procedure', 'Explicit operation', 'Parameters, output values and transaction flow'], ['Trigger', 'Implicit database reaction', 'Cross-cutting invariant/audit where justified']],
    doc: ['https://learn.microsoft.com/en-us/sql/relational-databases/stored-procedures/stored-procedures-database-engine?view=sql-server-ver17', 'https://learn.microsoft.com/en-us/sql/relational-databases/views/views?view=sql-server-ver17', 'https://learn.microsoft.com/en-us/sql/relational-databases/triggers/dml-triggers?view=sql-server-ver17'],
    selfCheck: { prompt: 'A reporting endpoint needs a composable filtered rowset, while an order-placement action must perform several writes. Which object fits each?', answer: 'Use an inline table-valued function for the composable rowset and a stored procedure for the explicit write operation. A trigger should not be used just to hide an operation that callers should invoke intentionally.' },
  },
  {
    key: 'advanced-tsql',
    match: /advanced t-sql|json|regular expression|regex|fuzzy|graph match|correlated|error handling/i,
    title: 'Advanced T-SQL: shape, search, and control results',
    level: 'Intermediate → advanced · T-SQL patterns',
    overview: 'Advanced T-SQL is still declarative: describe the result, and let the optimizer choose a plan. CTEs name a query expression, window functions calculate over rows without collapsing them, JSON functions bridge semi-structured payloads, and TRY...CATCH handles runtime failures. SQL Server 2025 adds regex and fuzzy-string functions; check the exact engine, compatibility level, and preview status.',
    why: 'Use the smallest construct that expresses the task clearly. Preserve data types when converting JSON, keep parsing separate from validation, and measure complex expressions because functions can affect index use and estimates.',
    code: `-- Parse a JSON array of line items into rows
DECLARE @payload nvarchar(max) =
  N'{"items":[{"sku":"A-10","qty":2},{"sku":"B-20","qty":1}]}';

SELECT item.sku, item.qty
FROM OPENJSON(@payload, '$.items')
WITH (sku nvarchar(40) '$.sku', qty int '$.qty') AS item;

-- SQL Server 2025 regex example (compatibility level 170+)
SELECT CustomerId, Email
FROM dbo.Customer
WHERE REGEXP_LIKE(Email, '^[^@]+@[^@]+\\.[^@]+$');`,
    explain: 'OPENJSON turns a JSON array into rows; WITH maps properties into typed SQL columns. REGEXP_LIKE returns a Boolean match. The compatibility-level requirement for REGEXP_LIKE is 170; check product version and current docs before using newer regex functions.',
    trap: 'JSON text is not automatically validated against your business schema. OPENJSON can return errors or NULLs depending on shape and conversion; validate input. SQL Server 2025 fuzzy functions are preview and require preview configuration in applicable deployments. Graph MATCH requires graph node/edge tables; it is not a general graph query over ordinary tables.',
    scenario: 'An import endpoint receives a JSON array of order lines. Parse it with OPENJSON into rows, validate quantity and SKU against relational tables, then write only validated rows in a transaction.',
    cheat: ['CTE = named query expression scoped to one statement.', 'Window functions keep detail rows; GROUP BY collapses to groups.', 'JSON_VALUE extracts a scalar; OPENJSON parses objects/arrays into rows.', 'REGEXP_LIKE tests a pattern; LIKE handles simpler wildcard patterns.', 'Fuzzy match finds candidates; a human/business rule decides whether to merge.', 'Use TRY...CATCH and transactions to handle failures deliberately.', 'Check compatibility level, version, and Preview/GA status.'],
    compare: [['LIKE', 'Simple wildcard pattern', 'Email suffix or prefix checks'], ['REGEXP_LIKE', 'Structured text patterns', 'Complex format checks on supported versions'], ['EDIT_DISTANCE', 'Edit-operation count', 'Typo candidate distance'], ['GRAPH MATCH', 'Patterns over graph node/edge tables', 'Relationship traversal']],
    doc: ['https://learn.microsoft.com/en-us/sql/relational-databases/json/json-data-sql-server?view=sql-server-ver17', 'https://learn.microsoft.com/en-us/sql/t-sql/functions/regexp-like-transact-sql?view=sql-server-ver17', 'https://learn.microsoft.com/en-us/sql/relational-databases/fuzzy-string-match/overview?view=sql-server-ver17', 'https://learn.microsoft.com/en-us/sql/relational-databases/graphs/sql-graph-overview?view=sql-server-ver17', 'https://learn.microsoft.com/en-us/sql/t-sql/language-elements/try-catch-transact-sql?view=sql-server-ver17'],
    selfCheck: { prompt: 'You need to return each object in a JSON array as a typed row. Which function should you reach for first?', answer: 'OPENJSON with an explicit WITH schema is the direct rowset-oriented tool. Use JSON_VALUE when you only need a scalar property.' },
  },
  {
    key: 'ai-tools',
    match: /ai-assisted|copilot|mcp|instruction file/i,
    title: 'Use AI-assisted SQL tools safely',
    level: 'Professional practice · review every suggestion',
    overview: 'Copilot can help draft T-SQL, explain plans, and navigate code, but it does not know your full operational context unless that context is provided. MCP connects an assistant to tools and data; every tool connection expands what the assistant can read or do.',
    why: 'Treat generated SQL as an untrusted first draft. Keep prompts free of secrets and customer data unless your organization has explicitly approved that workflow. Review permissions, execute generated changes in a disposable environment, inspect the plan, and add tests before production.',
    code: `# .github/copilot-instructions.md
Use SQL Server T-SQL compatible with the project's declared target.
Prefer parameterized SQL and explicit transactions for related writes.
Never place credentials or production customer data in examples.
For schema changes, include a migration and a rollback/recovery note.
Ask before proposing destructive operations.`,
    explain: 'Repository instruction files give the coding assistant project-specific guidance. They are not a security boundary and do not replace human review, access controls, or secret scanning. MCP tool permissions should follow least privilege and be scoped to the intended task.',
    trap: 'An assistant can produce plausible but unsupported syntax, leak sensitive prompt context to a service, or run a tool with broader access than intended. Do not assume that an MCP connection is read-only unless the tool configuration enforces it.',
    scenario: 'A developer asks Copilot to fix a migration. Let it explain the diff and draft a change in a branch; review the SQL, test against a disposable database, and require normal code-owner approval before deployment.',
    cheat: ['Treat generated code as a proposal.', 'Do not paste secrets or unapproved customer data into prompts.', 'Use least-privilege MCP tools.', 'Instruction files guide behavior; they do not enforce policy.', 'Review destructive SQL and deployment scripts carefully.', 'Test the actual target engine and version.'],
    compare: [['Code completion', 'Suggests code at the cursor', 'Fast drafting; local context may be narrow'], ['Chat assistant', 'Explains and drafts across context', 'Useful for reasoning; verify every fact'], ['MCP tool', 'Lets an assistant call a capability', 'Powerful access; constrain permissions and scope']],
    doc: ['https://learn.microsoft.com/en-us/training/modules/design-implement-sql-solutions-ai-assisted-tools/', 'https://docs.github.com/en/copilot/customizing-copilot/adding-repository-custom-instructions-for-github-copilot', 'https://learn.microsoft.com/en-us/azure/azure-sql/database/ai/sql-server-mcp-server?view=azuresql'],
    selfCheck: { prompt: 'An MCP server can execute SQL against a shared database. What is the first access decision?', answer: 'Scope it to least privilege and the minimum database/environment needed; distinguish read-only from write-capable tools and require review for changes.' },
  },
  {
    key: 'performance',
    match: /performance|query store|execution plan|dmv|blocking|deadlock|index|isolation|concurren|statistics|configuration|query performance insight/i,
    title: 'Tune from evidence, not intuition',
    level: 'Intermediate · diagnose before changing',
    overview: 'Query performance is the result of workload shape, data distribution, indexes, statistics, plan choices, service limits, and concurrency. An execution plan shows how one query was executed. Query Store keeps query and plan history so regressions can be compared over time.',
    why: 'Begin with a measurable symptom and a representative workload. Compare estimated versus actual rows, identify expensive operators and waits, check statistics and indexes, then make one change and measure again. Indexes trade write/storage cost for selected read paths.',
    code: `-- Query Store: compare query plans and aggregated duration
SELECT TOP (20)
       q.query_id,
       p.plan_id,
       rs.avg_duration,
       rs.count_executions
FROM sys.query_store_query AS q
JOIN sys.query_store_plan AS p
  ON p.query_id = q.query_id
JOIN sys.query_store_runtime_stats AS rs
  ON rs.plan_id = p.plan_id
ORDER BY rs.avg_duration DESC;`,
    explain: 'Query Store views relate query text, plans, and runtime statistics. Runtime-stat rows are interval-based, so production analysis should choose a time interval and account for multiple rows per plan. Actual plans include runtime row counts; estimated plans do not execute the query.',
    trap: 'The slowest-looking operator is not always the root cause. A bad row estimate early in the plan can make later choices expensive. Blocking is waiting; a deadlock is a cycle that SQL Server breaks by selecting a victim. Do not force a plan or add indexes without a measured reason.',
    scenario: 'A query slowed immediately after a release. Use Query Store to identify the regressed plan, compare actual plans and row estimates, check changed predicates/statistics, and validate a corrective change on representative data.',
    cheat: ['Capture the symptom and baseline first.', 'Read actual plan plus row estimates.', 'Use Query Store for history and regression analysis.', 'Use DMVs for current workload and waits.', 'Blocking is a wait; deadlock is a cycle.', 'Every index has write and storage cost.', 'Measure before and after.'],
    compare: [['Execution plan', 'How a query is executed', 'Find scans, joins, estimates and operators'], ['Query Store', 'Historical query and plan data', 'Spot a plan regression'], ['DMV', 'Current engine state and counters', 'Inspect waits, requests and index usage']],
    doc: ['https://learn.microsoft.com/en-us/training/modules/optimize-database-performance/', 'https://learn.microsoft.com/en-us/sql/relational-databases/performance/monitoring-performance-by-using-the-query-store?view=sql-server-ver17', 'https://learn.microsoft.com/en-us/sql/relational-databases/performance/display-an-actual-execution-plan?view=sql-server-ver17'],
    selfCheck: { prompt: 'Query Store shows the same query became slower after a new plan appeared. What should you compare next?', answer: 'Compare the old and new plans with runtime evidence and representative actual row counts, then identify which plan change or estimate difference explains the regression before applying a fix.' },
  },
  {
    key: 'security',
    match: /security|row-level|rls|mask|encrypt|identity|permission|audit|passwordless|secrets management/i,
    title: 'Protect data with layered controls',
    level: 'Advanced · identity, authorization, confidentiality',
    overview: 'Authentication establishes who connected; authorization controls what they may do. Data controls then limit rows, mask output, encrypt values, or record activity. No single feature replaces the others. Choose controls from a threat model and verify the identity source is trusted.',
    why: 'Start with least-privilege identities and object permissions. Add row-level security when row visibility must follow a trusted principal. Use encryption when the threat is exposure of stored or selected values. Use auditing when you need an accountable record of activity.',
    code: `-- RLS filter predicate: compare row tenant to trusted session context
CREATE FUNCTION Security.fn_tenantFilter(@TenantId int)
RETURNS TABLE WITH SCHEMABINDING
AS
RETURN SELECT 1 AS allowed
WHERE @TenantId = TRY_CONVERT(int, SESSION_CONTEXT(N'tenant_id'));
GO

CREATE SECURITY POLICY Security.TenantPolicy
ADD FILTER PREDICATE Security.fn_tenantFilter(TenantId)
ON dbo.Document
WITH (STATE = ON);`,
    explain: 'The filter predicate limits rows visible to the current session. The application must set tenant context only after authenticating the user and deriving tenant membership from trusted server-side identity. A security policy binds the predicate to the protected table.',
    trap: 'Dynamic Data Masking does not prevent privileged access and is not encryption. RLS is only as trustworthy as how context is set. Always Encrypted protects selected columns from the database engine in supported configurations, but changes query and key-management constraints. Audit logs need access control and retention.',
    scenario: 'A multi-tenant API pools database connections. On every request, set tenant context from the authenticated principal, and enforce it with RLS; clear or overwrite context when connections are reused.',
    cheat: ['Authentication answers who; authorization answers what.', 'GRANT only required object permissions.', 'RLS filters rows; DDM masks output; encryption protects values.', 'Always Encrypted uses client-side keys in supported scenarios.', 'Managed identity avoids a stored app password where supported.', 'Audit access for accountability.', 'Validate tenant context and connection-pool behavior.'],
    compare: [['RLS', 'Row visibility', 'Tenant isolation at query boundary'], ['DDM', 'Value masking', 'Reduce exposure in ordinary results'], ['Always Encrypted', 'Client-side column encryption', 'Protect selected values from engine-side access'], ['Auditing', 'Activity record', 'Investigate and demonstrate access']],
    doc: ['https://learn.microsoft.com/en-us/sql/relational-databases/security/row-level-security?view=sql-server-ver17', 'https://learn.microsoft.com/en-us/sql/relational-databases/security/dynamic-data-masking?view=sql-server-ver17', 'https://learn.microsoft.com/en-us/sql/relational-databases/security/always-encrypted-database-engine?view=sql-server-ver17', 'https://learn.microsoft.com/en-us/azure/azure-sql/database/authentication-aad-overview?view=azuresql'],
    selfCheck: { prompt: 'Which two protections solve different problems: ensuring a tenant cannot read another tenant’s rows, and hiding part of an email in ordinary query output?', answer: 'Row-Level Security filters tenant rows; Dynamic Data Masking obscures returned values. DDM alone does not provide tenant isolation.' },
  },
  {
    key: 'cicd',
    match: /ci\/cd|database project|source control|branch|pull request|pipeline|schema drift|deployment|testing strategy|reference data|static data|sdk-style|project build|update .*project|project and deploy/i,
    title: 'Deliver database changes like application code',
    level: 'Professional practice · repeatable and reviewable releases',
    overview: 'A SQL Database Project represents a database schema as source files. Build validates the model and produces a DACPAC; deployment compares the model to a target and generates a change plan. Source control, tests, and approvals make these changes reviewable and repeatable.',
    why: 'Treat database changes as production code. Build from a clean checkout, run validation and integration checks, store credentials in a secret manager or federated identity, review deployment effects, and monitor after release.',
    code: `# Illustrative GitHub Actions outline; pin actions and review permissions
name: database-ci
on: [pull_request]
permissions:
  contents: read
jobs:
  build:
    runs-on: windows-latest
    steps:
      - uses: actions/checkout@v4
      - name: Build SQL project
        run: dotnet build ./Database/Database.sqlproj --configuration Release`,
    explain: 'The pull request validates the project before merge. A separate protected deployment environment should use short-lived or federated credentials, an approval gate where required, and a reviewed DACPAC publish plan. Avoid putting connection strings in workflow text or repository files.',
    trap: 'A successful build only validates the project model; it does not prove data migration safety, application compatibility, or performance. Schema drift is a difference between the model and a database, not necessarily an error to overwrite blindly. Action versions and permissions should be pinned and reviewed.',
    scenario: 'A change renames a column used by two application versions. Release in stages: add a compatible replacement, deploy application readers/writers, backfill and validate, then remove the old column after telemetry confirms it is unused.',
    cheat: ['Version database source with application code.', 'Build and test from a clean checkout.', 'Separate build credentials from deployment credentials.', 'Review publish plans and data-loss warnings.', 'Use protected environments and approvals.', 'Plan expand/migrate/contract for breaking changes.', 'Monitor deployments and keep a recovery plan.'],
    compare: [['SQL project build', 'Validates model and emits DACPAC', 'CI feedback'], ['Publish/deployment plan', 'Compares model and target', 'Review intended changes'], ['Schema drift report', 'Finds model/database differences', 'Investigate before reconciling']],
    doc: ['https://learn.microsoft.com/en-us/training/modules/implement-cicd-sql-database-projects/', 'https://learn.microsoft.com/en-us/sql/tools/sql-database-projects/sql-database-projects?view=sql-server-ver17', 'https://learn.microsoft.com/en-us/sql/tools/sqlpackage/sqlpackage-publish?view=sql-server-ver17'],
    selfCheck: { prompt: 'Why is a green SQL project build not enough to approve a production database release?', answer: 'Build validates the model but not real data movement, application compatibility, deployment permissions, or runtime performance. Review the publish plan and test against representative data.' },
  },
  {
    key: 'azure-integration',
    match: /data api builder|\bdab\b|rest|graphql|azure monitor|application insights|log analytics|change tracking|\bcdc\b|change event|\bces\b|logic apps|functions sql trigger|pagination|caching|filtering/i,
    title: 'Expose and observe SQL solutions',
    level: 'Professional practice · API boundaries and change flows',
    overview: 'Data API Builder (DAB) exposes selected database entities through REST and GraphQL endpoints. The configuration decides which sources are visible, how they map to entities, and what permissions apply. Azure Monitor, Application Insights, and Log Analytics collect different layers of operational signals.',
    why: 'Expose the smallest useful surface. Keep API authorization aligned with database permissions, use pagination and filters to protect workloads, and monitor request failures and database latency. Choose a change mechanism based on whether consumers need current changed keys or a detailed change stream.',
    code: `{
  "data-source": { "database-type": "mssql" },
  "runtime": { "rest": { "enabled": true }, "graphql": { "enabled": true } },
  "entities": {
    "Product": {
      "source": { "object": "dbo.Product", "type": "table" },
      "permissions": [{ "role": "reader", "actions": ["read"] }]
    }
  }
}`,
    explain: 'This illustrates the configuration shape: a data source, runtime endpoints, and an entity with explicit permissions. Actual connection settings and supported properties depend on DAB version. Keep credentials outside committed files and validate configuration against the versioned DAB schema.',
    trap: 'REST/GraphQL exposure is an API security boundary. Do not expose every table by default. Change Tracking records which rows changed for synchronization; CDC captures change details; triggers, Functions, Logic Apps, and event streaming have different latency and operational tradeoffs.',
    scenario: 'A mobile catalog needs read-only paginated product access while inventory changes feed a downstream service. Expose a narrowly scoped DAB reader entity; use a change capture mechanism selected for the downstream freshness and payload requirements.',
    cheat: ['Expose an explicit allowlist of entities.', 'Use role/action permissions and least privilege.', 'Paginate and bound client query shape.', 'Do not commit secrets in configuration.', 'Monitor API and database behavior together.', 'Change Tracking gives changed keys; CDC provides change data.', 'Choose event integration by freshness and delivery needs.'],
    compare: [['DAB REST', 'Resource endpoints', 'Simple HTTP clients and integrations'], ['DAB GraphQL', 'Client-shaped graph queries', 'Related entities with controlled depth/permissions'], ['Change Tracking', 'Changed primary keys', 'Synchronization when full row history is unnecessary'], ['CDC', 'Captured row changes', 'Downstream processing that needs change values']],
    doc: ['https://learn.microsoft.com/en-us/training/modules/integrate-sql-solutions-azure-services/', 'https://learn.microsoft.com/en-us/azure/data-api-builder/', 'https://learn.microsoft.com/en-us/sql/relational-databases/track-changes/about-change-tracking-sql-server?view=sql-server-ver17', 'https://learn.microsoft.com/en-us/sql/relational-databases/track-changes/about-change-data-capture-sql-server?view=sql-server-ver17'],
    selfCheck: { prompt: 'A downstream consumer needs changed primary keys to synchronize its own cache but does not need every intermediate row version. Which mechanism is a likely fit?', answer: 'Change Tracking is designed to identify changed rows for synchronization. If the consumer needs captured change values/history, compare CDC or an event-stream design instead.' },
  },
  {
    key: 'models',
    match: /embedding|external model|model version|model selection|models and tools|chunk|foundry|multimodal|structured output/i,
    title: 'Keep embeddings aligned with source data',
    level: 'Advanced · content and model lifecycle',
    overview: 'An embedding pipeline converts selected source text into a fixed-dimension vector. Store each vector with the passage, a stable source/chunk identity, and enough version metadata to know when it is stale.',
    why: 'A vector is only useful while it represents the current source text and intended model. Keep a source content hash and model version; regenerate asynchronously when text, chunking, or model version changes.',
    code: `CREATE TABLE dbo.ChunkEmbedding (
  ChunkId bigint NOT NULL PRIMARY KEY,
  SourceId bigint NOT NULL,
  ContentHash varbinary(32) NOT NULL,
  ModelName sysname NOT NULL,
  Content nvarchar(max) NOT NULL,
  Embedding vector(1536) NULL,
  EmbeddedAt datetime2 NULL
);`,
    explain: 'The vector dimension is part of the data contract and must match the embedding model output. The content hash helps detect source changes; production pipelines also track model/version metadata. Exact vector syntax and model integration differ by SQL product and release.',
    trap: 'Embeddings can become stale when source text, chunking rules, or the model changes. Do not embed irrelevant/private columns by default. A trigger is not automatically the best place for a network call; use an asynchronous, retryable process when model latency and failure should not block writes.',
    scenario: 'A policy article is edited and the embedding model is upgraded. Mark affected chunks stale, regenerate embeddings with the new model in a retryable batch, then switch search to the fully populated model version.',
    cheat: ['Select source fields that carry answerable meaning.', 'Chunk at semantic boundaries and respect token limits.', 'Record the embedding model and content version.', 'Refresh on source, chunking, or model change.', 'Make generation retryable and idempotent.', 'Keep original text for citations and access checks.'],
    compare: [['Full document embedding', 'One vector per document', 'Short uniform records'], ['Chunk embeddings', 'One vector per passage', 'Long documents and focused citations'], ['Synchronous trigger', 'Blocks write path', 'Only small deterministic local work'], ['Async change pipeline', 'Decouples model calls', 'External latency, retries and scale']],
    doc: ['https://learn.microsoft.com/en-us/training/modules/design-implement-models-embeddings-with-sql/', 'https://learn.microsoft.com/en-us/azure/search/vector-search-how-to-chunk-documents', 'https://learn.microsoft.com/en-us/sql/sql-server/ai/vectors?view=sql-server-ver17'],
    selfCheck: { prompt: 'What metadata lets you determine whether a stored vector still represents the source passage and which model produced it?', answer: 'Track a source version or content hash, chunk identity/version, and model name/version with each embedding.' },
  },
  {
    key: 'vector-search',
    match: /vector|intelligent search|semantic search|hybrid|full-text|reciprocal rank|\bann\b|\benn\b|approximate nearest|exact nearest/i,
    title: 'Choose and evaluate search strategies',
    level: 'Advanced · exact, approximate, and hybrid retrieval',
    overview: 'Full-text search ranks lexical matches. Exact vector search computes distance against candidates and returns the true nearest neighbors. Approximate vector search uses a vector index to reduce work and can trade recall for latency. Hybrid search combines lexical and vector rankings; reciprocal rank fusion (RRF) merges rank positions rather than raw scores.',
    why: 'Choose based on query intent, dataset size, freshness, latency, and evaluation results. Filter candidates by authorization and metadata before returning content. Measure recall against exact search and task relevance, not only query duration.',
    code: `-- Small example: exact nearest-neighbor ranking over vector(3) data
DECLARE @qv vector(3) = '[0.1, 0.2, 0.3]';
SELECT TOP (10)
       ChunkId,
       VECTOR_DISTANCE('cosine', @qv, Embedding) AS Distance
FROM dbo.DemoChunk
ORDER BY Distance;

-- VECTOR_DISTANCE is exact; vector-index ANN uses VECTOR_SEARCH.
-- Check the current platform/version docs for index syntax and status.`,
    explain: 'VECTOR_DISTANCE calculates exact distance and does not use a vector index by itself. On supported platforms, VECTOR_SEARCH uses a vector index for approximate nearest neighbors. Current status differs: vector index/search are GA in Azure SQL Database, Fabric SQL database, and some Azure SQL MI policies, but Preview in SQL Server 2025.',
    trap: 'Do not call VECTOR_DISTANCE itself ANN. Do not compare raw lexical scores with vector distances directly; use rank fusion or calibrated scoring. SQL Server 2025 vector index syntax/status can change while Preview.',
    scenario: 'A catalogue must find exact model numbers and semantically similar product descriptions. Run lexical and vector retrieval, apply the same tenant and availability filters, fuse ranked lists with RRF, and evaluate against labeled queries.',
    cheat: ['Full-text is useful for exact words and codes.', 'Vector distance is exact and scans candidate vectors.', 'Vector search/index can be approximate and faster.', 'Measure recall versus exact results.', 'RRF combines rank positions from multiple retrievers.', 'Use the same authorization filters on every retrieval path.', 'Check per-platform GA/Preview status.'],
    compare: [['Full-text', 'Term-based matching', 'Error codes and names'], ['ENN with VECTOR_DISTANCE', 'Exact distance over candidates', 'Smaller/filterable sets or evaluation baseline'], ['ANN with vector index', 'Fast approximate retrieval', 'Large vector sets with acceptable recall'], ['Hybrid + RRF', 'Combined ranked lists', 'Mixed lexical and semantic intent']],
    doc: ['https://learn.microsoft.com/en-us/training/modules/design-implement-intelligent-search-with-sql/', 'https://learn.microsoft.com/en-us/sql/sql-server/ai/vectors?view=sql-server-ver17', 'https://learn.microsoft.com/en-us/sql/t-sql/functions/vector-distance-transact-sql?view=sql-server-ver17', 'https://learn.microsoft.com/en-us/sql/t-sql/functions/vector-search-transact-sql?view=sql-server-ver17'],
    selfCheck: { prompt: 'You need an exact baseline for evaluating a vector index, and you also need a faster approximate production query. Which SQL pattern fits each?', answer: 'Use VECTOR_DISTANCE ordered over the filtered candidates for an exact baseline. Use VECTOR_SEARCH with a supported vector index for approximate search; check feature status for the target service.' },
  },
  {
    key: 'rag',
    match: /retrieval-augmented|\brag\b|sp_invoke_external_rest_endpoint|language model|model response|json for language|send results/i,
    title: 'Build a grounded RAG request',
    level: 'Advanced · retrieve, ground, generate, validate',
    overview: 'Retrieval-augmented generation (RAG) retrieves relevant data at request time, adds that data to a model prompt, and asks the model to generate a response grounded in the supplied context. The database retrieval remains an ordinary secured query; the model is not an authorization system.',
    why: 'The reliable sequence is: authenticate the user, retrieve only allowed records, limit and format context, invoke the model through a protected endpoint, parse its response, and show citations or a no-answer outcome when evidence is weak.',
    code: `-- Illustrative REST invocation pattern; endpoint and payload are service-specific
DECLARE @response nvarchar(max);
DECLARE @payload nvarchar(max) =
  JSON_OBJECT('messages': JSON_ARRAY(
    JSON_OBJECT('role':'user',
      'content': CONCAT(N'Answer only from this context: ', @context))));

EXEC sys.sp_invoke_external_rest_endpoint
  @url = N'https://<approved-endpoint>/chat/completions',
  @method = 'POST',
  @headers = N'{"Content-Type":"application/json"}',
  @payload = @payload,
  @response = @response OUTPUT;`,
    explain: 'The example shows the shape, not a universal endpoint contract: model providers require different URLs, authentication, version parameters, and JSON payloads. The stored procedure returns an HTTP response envelope; parse the documented provider response carefully and handle non-2xx status, timeouts, retries, and output limits.',
    trap: 'Never send unauthorized rows to a model. Prompt text is not a security control. Model output is untrusted text and should be validated before using it in SQL or business actions. Endpoint allowlists, credentials, outbound network controls, and cost limits must be configured for the target product.',
    scenario: 'A staff assistant answers policy questions. Filter retrieval by the authenticated staff member’s scope, include document titles and passage IDs, instruct the model to cite those sources, and return “not found” when retrieval has no relevant evidence.',
    cheat: ['Retrieve authorized evidence before generation.', 'Keep context focused and cite source IDs.', 'Use endpoint-specific payload/authentication docs.', 'Handle REST status, timeout and retry behavior.', 'Treat model output as untrusted.', 'Never let the model invent database permissions.', 'Measure groundedness, latency and token cost.'],
    compare: [['Fine-tuning', 'Changes model behavior through training', 'Stable style/knowledge patterns, not live private facts'], ['RAG', 'Supplies retrieved context at request time', 'Fresh, source-linked organizational facts'], ['Direct SQL response', 'Returns structured database result', 'Exact values and deterministic records']],
    doc: ['https://learn.microsoft.com/en-us/training/modules/design-implement-rag-with-sql/', 'https://learn.microsoft.com/en-us/sql/relational-databases/system-stored-procedures/sp-invoke-external-rest-endpoint-transact-sql?view=azuresqldb-current', 'https://learn.microsoft.com/en-us/azure/search/retrieval-augmented-generation-overview'],
    selfCheck: { prompt: 'A user can access only their department’s documents. At what point must the access filter be applied in a RAG flow?', answer: 'During retrieval, before any context is sent to the model. The model prompt cannot enforce the user’s authorization boundary.' },
  },
  {
    key: 'platform',
    match: /platform|refresher|setup|tooling|foundation/i,
    title: 'Start here: what SQL is',
    level: 'Beginner · start here',
    overview: 'SQL is a language for asking a database to store, find, change, and protect structured information. A relational database stores information in tables. A table has columns (the kinds of facts) and rows (one item each). SQL Server is the database product; T-SQL is Microsoft’s SQL dialect, which adds variables, error handling, procedures, and other programming features.',
    why: 'Picture a library: tables are organized catalogs, rows are individual books, columns are title or author, and a query is your request to find the books you need. The database engine checks your request, reads data and returns a result set.',
    code: `-- A query asks for rows from a table
SELECT FirstName, City
FROM dbo.Customer
WHERE City = N'Pune'
ORDER BY FirstName;`,
    explain: 'SELECT names the columns to return. FROM identifies the table. WHERE keeps only matching rows. ORDER BY sorts the answer. The semicolon marks the end of a statement. dbo is a common schema, which is a namespace inside a database.',
    trap: 'SQL keywords are not usually case-sensitive in SQL Server, but string values and identifiers can be case-sensitive depending on the collation. A query reads rows; it does not change them unless it uses a data-changing statement.',
    scenario: 'A support analyst needs the names of customers in one city, alphabetically. Use SELECT, filter with WHERE, and sort with ORDER BY.',
    cheat: ['A database stores related data and manages safe access to it.', 'A table has columns and rows.', 'T-SQL is SQL Server’s dialect of SQL.', 'SELECT reads; INSERT, UPDATE and DELETE change data.', 'Use WHERE to filter and ORDER BY to sort.', 'Practice on sample data before changing real data.'],
    compare: [['SQL', 'Query language family', 'Portable idea; exact syntax varies by product'], ['T-SQL', 'Microsoft SQL dialect', 'Adds variables, procedural flow and SQL Server features'], ['SQL Server', 'Database engine product', 'Runs and manages databases']],
    doc: ['https://learn.microsoft.com/en-us/sql/sql-server/what-is-sql-server?view=sql-server-ver17', 'https://learn.microsoft.com/en-us/shows/programming-databases-with-t-sql-for-beginners/'],
  },
  {
    key: 'select',
    match: /select|filter|query|refresher/i,
    title: 'Read data with SELECT',
    level: 'Beginner · query essentials',
    overview: 'A SELECT statement describes the result you want. It does not normally promise an order unless you say ORDER BY. Learn one clause at a time: choose columns, choose a table, filter rows, group when needed, and sort the final result.',
    why: 'Treat the query as a recipe for a result table. Explicit columns make the result easier to understand than SELECT *. Use TOP to limit a sample, but still add ORDER BY if you need a predictable sample.',
    code: `SELECT TOP (10)
    ProductId,
    ProductName,
    Price
FROM dbo.Product
WHERE Price >= 20
ORDER BY Price DESC;`,
    explain: 'TOP (10) returns at most ten rows. WHERE filters before the output is returned. DESC means highest first; ASC means lowest first. dbo.Product is a two-part object name: schema.table.',
    trap: 'Without ORDER BY, row order is unspecified. NULL is a special marker for missing or unknown data; compare it with IS NULL or IS NOT NULL, not = NULL. Use parameters instead of building SQL by concatenating untrusted input.',
    scenario: 'Show the ten most expensive active products. Filter Active = 1 and order by Price descending before using TOP.',
    cheat: ['List only columns you need.', 'WHERE filters individual rows.', 'ORDER BY is required for dependable ordering.', 'Use IS NULL for missing values.', 'Use parentheses to make mixed AND/OR conditions clear.', 'Parameterize values supplied by users.'],
    compare: [['WHERE', 'Filters rows before grouping', 'Price > 20'], ['HAVING', 'Filters groups after GROUP BY', 'COUNT(*) > 3'], ['ORDER BY', 'Sorts returned results', 'Price DESC']],
    doc: ['https://learn.microsoft.com/en-us/sql/t-sql/queries/select-transact-sql?view=sql-server-ver17', 'https://learn.microsoft.com/en-us/sql/t-sql/language-elements/null-and-unknown-transact-sql?view=sql-server-ver17'],
  },
  {
    key: 'joins',
    match: /join|relational|relationships/i,
    title: 'Connect related tables with JOIN',
    level: 'Beginner · relational thinking',
    overview: 'A relational database separates facts into tables and connects them with keys. A JOIN combines related rows for one result. A primary key identifies one row; a foreign key stores a reference to a row in another table.',
    why: 'Suppose each order row stores a CustomerId. Joining Orders to Customers lets a report show the customer name next to each order without copying that name into every order row.',
    code: `SELECT o.OrderId, c.CustomerName, o.OrderDate
FROM dbo.[Order] AS o
INNER JOIN dbo.Customer AS c
  ON c.CustomerId = o.CustomerId;`,
    explain: 'AS assigns short aliases. The ON expression tells SQL Server which key values match. INNER JOIN returns only matching pairs. LEFT JOIN keeps every row from the left table, even when there is no match on the right.',
    trap: 'A missing or incomplete ON condition can multiply rows. Join on the intended key, then sanity-check row counts. Filtering the nullable side of a LEFT JOIN in WHERE can accidentally remove unmatched rows.',
    scenario: 'Show all customers, including those with no orders: start from Customer and LEFT JOIN Order on CustomerId.',
    cheat: ['Primary keys identify rows.', 'Foreign keys connect tables and can enforce referential integrity.', 'INNER JOIN keeps matches only.', 'LEFT JOIN keeps every left-side row.', 'Use explicit ON conditions.', 'Check whether joins create duplicate-looking rows.'],
    compare: [['INNER JOIN', 'Only matched rows', 'Orders with a valid customer'], ['LEFT JOIN', 'All left rows plus matches', 'All customers, even with zero orders'], ['CROSS JOIN', 'Every possible pair', 'Intentional combinations; row count can grow quickly']],
    doc: ['https://learn.microsoft.com/en-us/sql/relational-databases/performance/joins?view=sql-server-ver17', 'https://learn.microsoft.com/en-us/sql/relational-databases/tables/primary-and-foreign-key-constraints?view=sql-server-ver17'],
  },
  {
    key: 'schema',
    match: /table|data type|constraint|sequence|partition|relational design/i,
    title: 'Design dependable tables',
    level: 'Beginner → intermediate · data structure',
    overview: 'Schema design defines what data is stored and which values are allowed. Choose a type that matches the value, require fields that must exist, and encode stable business rules with constraints. Keys let other tables refer to records safely.',
    why: 'Good schemas prevent invalid data at the point of storage. Store dates as date/time types, exact currency as decimal, and identifiers with an appropriate integer or unique identifier type. Avoid storing numbers as text when they need numeric comparisons.',
    code: `CREATE TABLE dbo.Customer (
  CustomerId int IDENTITY(1,1) NOT NULL,
  Email nvarchar(320) NOT NULL,
  CreatedAt datetime2 NOT NULL
    CONSTRAINT DF_Customer_CreatedAt DEFAULT SYSUTCDATETIME(),
  CONSTRAINT PK_Customer PRIMARY KEY (CustomerId),
  CONSTRAINT UQ_Customer_Email UNIQUE (Email)
);`,
    explain: 'IDENTITY generates a table-specific number; it is not a guarantee of gap-free numbering. NOT NULL requires a value. DEFAULT supplies a value when an insert omits the column. PRIMARY KEY enforces unique, non-null row identity; UNIQUE enforces another uniqueness rule.',
    trap: 'A DEFAULT does not validate a supplied value. A CHECK constraint can enforce a row rule but CHECK comparisons involving NULL can be UNKNOWN, so use NOT NULL when nulls are forbidden. Choose nvarchar for Unicode text when needed.',
    scenario: 'A booking must end after it starts: use NOT NULL datetime2 columns and a CHECK (EndsAt > StartsAt) constraint.',
    cheat: ['Select types for meaning and range, not just convenience.', 'Primary key = row identity.', 'Foreign key = valid reference.', 'UNIQUE = no duplicate value or combination.', 'CHECK = row-level condition.', 'DEFAULT fills an omitted value; it does not block bad supplied values.'],
    compare: [['IDENTITY', 'Counter owned by one table', 'Common row key'], ['SEQUENCE', 'Independent number generator', 'Share numbers across tables'], ['DEFAULT', 'Value used when omitted', 'Creation timestamp']],
    doc: ['https://learn.microsoft.com/en-us/sql/relational-databases/tables/create-tables-database-engine?view=sql-server-ver17', 'https://learn.microsoft.com/en-us/sql/relational-databases/tables/unique-constraints-and-check-constraints?view=sql-server-ver17', 'https://learn.microsoft.com/en-us/sql/relational-databases/tables/primary-and-foreign-key-constraints?view=sql-server-ver17'],
  },
  {
    key: 'aggregation',
    match: /group|aggregate|window|cte|correlated|advanced t-sql/i,
    title: 'Summarize and analyze rows',
    level: 'Intermediate · query patterns',
    overview: 'Aggregate functions turn many input rows into a summary. GROUP BY returns one row per group. Window functions calculate across related rows while keeping the original detail rows. A common table expression (CTE) gives a name to one query expression for the statement that follows.',
    why: 'Use GROUP BY for totals by category; use a window function when each detail row also needs a rank, running total, or group total.',
    code: `-- One row per customer
SELECT CustomerId, COUNT(*) AS OrderCount
FROM dbo.[Order]
GROUP BY CustomerId
HAVING COUNT(*) >= 2;

-- Every order remains visible, with a customer running total
SELECT CustomerId, OrderDate, Total,
       SUM(Total) OVER (
         PARTITION BY CustomerId ORDER BY OrderDate
         ROWS UNBOUNDED PRECEDING
       ) AS RunningTotal
FROM dbo.[Order];`,
    explain: 'COUNT(*) counts rows. GROUP BY collapses rows into groups; HAVING filters those groups. OVER defines a window, PARTITION BY restarts calculations per customer, and ORDER BY determines the running sequence.',
    trap: 'WHERE filters rows before groups exist; HAVING filters groups. GROUP BY can reduce row count; a window function generally does not. Specify a frame for cumulative totals when predictable behavior matters.',
    scenario: 'Rank each employee’s sales within their own region without losing individual sales rows. Use ROW_NUMBER() OVER (PARTITION BY RegionId ORDER BY Sales DESC).',
    cheat: ['COUNT, SUM, AVG, MIN and MAX aggregate values.', 'GROUP BY defines the summary grain.', 'HAVING filters aggregate groups.', 'OVER makes a window calculation.', 'PARTITION BY resets the calculation.', 'ORDER BY inside OVER controls analytic order.'],
    compare: [['GROUP BY', 'One result row per group', 'Department totals'], ['Window function', 'Adds an analytic value to detail rows', 'Rank every order within a customer'], ['CTE', 'Names a query expression', 'Make a multi-step query easier to read']],
    doc: ['https://learn.microsoft.com/en-us/sql/t-sql/queries/select-group-by-transact-sql?view=sql-server-ver17', 'https://learn.microsoft.com/en-us/sql/t-sql/queries/select-over-clause-transact-sql?view=sql-server-ver17', 'https://learn.microsoft.com/en-us/sql/t-sql/queries/with-common-table-expression-transact-sql?view=sql-server-ver17'],
  },
  {
    key: 'ai',
    match: /vector|embedding|semantic search|hybrid|rag|model/i,
    title: 'Connect SQL data to AI search',
    level: 'Advanced · AI data patterns',
    overview: 'An embedding is a list of numbers produced by a model to represent content. Similar meanings often land near each other in vector space. Vector retrieval finds nearby vectors; hybrid retrieval combines lexical matching and vector similarity. Retrieval-augmented generation (RAG) supplies retrieved records as grounding context for a language model.',
    why: 'Keep the original text and metadata alongside embeddings so results can be cited, filtered, refreshed, and checked for access rights. Chunk long documents into useful passages before generating embeddings.',
    code: `-- Conceptual exact vector ranking; check engine/version support
SELECT TOP (5) ChunkId,
       VECTOR_DISTANCE('cosine', Embedding, @queryVector) AS Distance
FROM dbo.DocumentChunk
ORDER BY Distance;`,
    explain: 'The query vector is generated for the user’s question. VECTOR_DISTANCE compares it with stored document vectors. Smaller distance means closer under the selected metric. The exact type, index support and function availability vary by SQL product and version.',
    trap: 'An embedding is not a keyword index and is not the source of truth. Refresh it when source text changes. Approximate nearest neighbor (ANN) may trade recall for speed; exact nearest neighbor (ENN) searches exhaustively. Protect retrieved records with the same authorization rules as ordinary queries.',
    scenario: 'A help center must find relevant paragraphs even when the user uses different wording, then answer with source-grounded context. Chunk the articles, embed them, retrieve top passages, apply access filters, and send concise context to a model.',
    cheat: ['Embeddings represent content as vectors.', 'Chunk by meaning and token budget.', 'Vector distance ranks semantic proximity.', 'Full-text is strong for exact terms.', 'Hybrid search combines lexical and semantic signals.', 'RAG retrieves evidence before generation.', 'Re-check permissions on every retrieved record.'],
    compare: [['Full-text', 'Lexical terms and phrases', 'Exact product codes'], ['Vector search', 'Semantic similarity', 'Paraphrased questions'], ['Hybrid + RRF', 'Fuse ranked lists', 'Mix exact terms with semantic matches']],
    doc: ['https://learn.microsoft.com/en-us/sql/sql-server/ai/vectors?view=sql-server-ver17', 'https://learn.microsoft.com/en-us/azure/search/retrieval-augmented-generation-overview'],
  },
  {
    key: 'projects',
    match: /project|ci\/cd|deploy|database project|git|pipeline|dab|rest|graphql|azure monitor|change tracking|cdc|performance|query store|index/i,
    title: 'Build, tune and ship a database',
    level: 'Intermediate → professional · production',
    overview: 'A production database needs a repeatable schema, tested changes, controlled deployment, observability and a performance feedback loop. SQL Database Projects model schema in source control; builds validate the model and produce a deployable artifact. Query Store and execution plans help explain query behavior.',
    why: 'Treat schema changes as reviewed code: branch, edit, build, test, inspect the deployment plan, then release through a controlled pipeline. Monitor the workload after release and keep rollback/recovery plans.',
    code: `-- A safe transaction shape for a related set of writes
SET XACT_ABORT ON;
BEGIN TRY
  BEGIN TRANSACTION;
  UPDATE dbo.Inventory
    SET Quantity = Quantity - @quantity
    WHERE ProductId = @productId
      AND Quantity >= @quantity;
  IF @@ROWCOUNT <> 1 THROW 50001, 'Insufficient inventory', 1;
  INSERT dbo.OrderLine(ProductId, Quantity)
    VALUES (@productId, @quantity);
  COMMIT TRANSACTION;
END TRY
BEGIN CATCH
  IF XACT_STATE() <> 0 ROLLBACK TRANSACTION;
  THROW;
END CATCH;`,
    explain: 'A transaction groups changes so they commit together. The condition prevents inventory from going below zero. TRY/CATCH handles failure and THROW preserves it for the caller. Production logic also needs validation, appropriate isolation and reliable error reporting.',
    trap: 'Do not optimize from intuition alone: capture the actual plan and workload evidence. Indexes speed some reads but add write/storage cost. A deployment script can be syntactically valid and still cause data loss; review the generated plan and test realistic data.',
    scenario: 'A release adds a required column to a large live table. Plan a backward-compatible staged change, populate existing rows safely, monitor it, and remove the old application path only after all clients have moved.',
    cheat: ['Source-control the database model.', 'Build and test every change.', 'Review deployment effects and data movement.', 'Use transactions for related writes.', 'Measure plans, waits and Query Store history.', 'Monitor after release and plan recovery.'],
    compare: [['Execution plan', 'Explains the chosen work', 'Find scans, joins, estimates and expensive operators'], ['Query Store', 'Persists query and plan history', 'Spot regressions over time'], ['Index', 'Access path for selected workloads', 'Balance reads against write/storage costs']],
    doc: ['https://learn.microsoft.com/en-us/sql/tools/sql-database-projects/sql-database-projects?view=sql-server-ver17', 'https://learn.microsoft.com/en-us/sql/relational-databases/performance/monitoring-performance-by-using-the-query-store?view=sql-server-ver17', 'https://learn.microsoft.com/en-us/azure/data-api-builder/'],
  },
];

export const dp800ResourcePaths: ResourcePath[] = [
  {
    d: 'D1',
    title: 'Design and develop database solutions',
    time: '7 hr 11 min · 4 modules',
    url: 'https://learn.microsoft.com/en-us/training/paths/design-develop-database-solutions/',
    modules: [
      ['Design and implement database objects with SQL', 'https://learn.microsoft.com/en-us/training/modules/design-implement-database-objects/'],
      ['Implement programmability objects with SQL', 'https://learn.microsoft.com/en-us/training/modules/implement-programmability-objects/'],
      ['Write advanced T-SQL code', 'https://learn.microsoft.com/en-us/training/modules/write-advanced-sql-code/'],
      ['Implement SQL solutions by using AI-assisted tools', 'https://learn.microsoft.com/en-us/training/modules/design-implement-sql-solutions-ai-assisted-tools/'],
    ],
  },
  {
    d: 'D2',
    title: 'Secure, optimize, and deploy database solutions',
    time: '7 hr 31 min · 4 modules',
    url: 'https://learn.microsoft.com/en-us/training/paths/secure-optimize-deploy-database-solutions/',
    modules: [
      ['Implement data security and compliance with SQL', 'https://learn.microsoft.com/en-us/training/modules/implement-data-security-compliance/'],
      ['Optimize database performance', 'https://learn.microsoft.com/en-us/training/modules/optimize-database-performance/'],
      ['Implement CI/CD by using SQL Database Projects', 'https://learn.microsoft.com/en-us/training/modules/implement-cicd-sql-database-projects/'],
      ['Integrate SQL solutions with Azure services', 'https://learn.microsoft.com/en-us/training/modules/integrate-sql-solutions-azure-services/'],
    ],
  },
  {
    d: 'D3',
    title: 'Implement AI capabilities in database solutions',
    time: '3 hr 40 min · 3 modules',
    url: 'https://learn.microsoft.com/en-us/training/paths/implement-ai-capabilities-database-solutions/',
    modules: [
      ['Design and implement models and embeddings with SQL', 'https://learn.microsoft.com/en-us/training/modules/design-implement-models-embeddings-with-sql/'],
      ['Design and implement intelligent search with SQL', 'https://learn.microsoft.com/en-us/training/modules/design-implement-intelligent-search-with-sql/'],
      ['Design and implement RAG with SQL', 'https://learn.microsoft.com/en-us/training/modules/design-implement-rag-with-sql/'],
    ],
  },
];

export const dp800Videos: VideoResource[] = [
  { label: 'SQL Server tutorial for beginners', by: 'Kevin Stratvert · SQL Server focused', note: 'Beginner-friendly walkthrough of SQL Server and SSMS fundamentals.', url: 'https://www.youtube.com/watch?v=h0nxCDiD-zg', tag: 'Start here' },
  { label: 'SQL Tutorial — Full Database Course for Beginners', by: 'freeCodeCamp.org', note: 'Popular SQL introduction; examples use a different SQL flavor, so use it for concepts and compare syntax with T-SQL docs.', url: 'https://www.youtube.com/watch?v=HXV3zeQKqGY', tag: 'General SQL' },
  { label: 'Programming Databases with T-SQL for Beginners', by: 'Microsoft Learn video series', note: 'Seven-part official introduction to querying and changing data with T-SQL.', url: 'https://learn.microsoft.com/en-us/shows/programming-databases-with-t-sql-for-beginners/', tag: 'Official · T-SQL' },
  { label: 'Build Gen AI applications with LangChain and SQL', by: 'Microsoft Data Exposed', note: 'Demonstrates embeddings and RAG patterns with SQL.', url: 'https://www.youtube.com/watch?v=XQrOujLheCk', tag: 'AI · SQL' },
  { label: 'SQL Server 2025: the AI-ready enterprise database', by: 'Microsoft Azure Friday', note: 'Overview of SQL Server 2025 capabilities, including vector search.', url: 'https://www.youtube.com/watch?v=EK-17ESDPzg', tag: 'AI · platform overview' },
  { label: 'SQL Server tutorial for beginners', by: 'kudvenkat · 150-video playlist', note: 'A long-running SQL Server and T-SQL series covering fundamentals through procedures, functions, triggers and performance. Use Microsoft Learn for current version-specific features.', url: 'https://www.youtube.com/playlist?list=PL08903FB7ACA1C2FB', tag: 'Practice · T-SQL' },
];

export const dp800LearningSteps = [
  ['01', 'Database basics', 'Tables, rows, columns, keys and relationships'],
  ['02', 'Query basics', 'SELECT, WHERE, sorting, NULL and joins'],
  ['03', 'Build confidence', 'Aggregates, types, constraints and transactions'],
  ['04', 'DP-800 skills', 'Advanced T-SQL, security, delivery and AI'],
];
