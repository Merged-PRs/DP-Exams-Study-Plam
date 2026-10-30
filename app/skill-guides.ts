export type SkillGuide = {
  overview: string;
  why: string;
  code: string;
  explain: string;
  trap: string;
  scenario: string;
};

// One focused guide for every measured skill. Examples are illustrative; check the
// linked product documentation for the engine, compatibility level, and release.
export const skillGuides: Record<string, SkillGuide> = {
  'Tables, data types, size, columns and indexes': {
    overview: 'A table is a contract for the facts your application stores. Choose a SQL type that represents each fact, define nullability, and size text and numeric columns from real business limits.',
    why: 'Good types preserve meaning and make validation, indexing, and storage behavior predictable. Start with the logical model, then add indexes for measured access patterns.',
    code: `CREATE TABLE dbo.Customer (\n  CustomerId int IDENTITY PRIMARY KEY,\n  Email nvarchar(320) NOT NULL,\n  CreditLimit decimal(12,2) NULL,\n  CreatedAt datetime2(0) NOT NULL\n    CONSTRAINT DF_Customer_CreatedAt DEFAULT sysdatetime()\n);\nCREATE INDEX IX_Customer_Email ON dbo.Customer(Email);`,
    explain: 'The key identifies a customer. Email is Unicode text with a deliberate upper bound; money uses exact decimal precision; datetime2 stores a timestamp. The index supports email lookup but adds storage and write work.',
    trap: 'Do not use float for exact money, unbounded nvarchar(max) by default, or an index on every column. NULL means unknown or absent; it is not an empty string or zero.',
    scenario: 'Model a customer table for a multilingual store. Explain the type and nullability of each column, identify the unique business key, then justify every index with a query the application runs.'
  },
  'Columnstore indexes': {
    overview: 'A columnstore stores and compresses values by column in row groups. It is designed for analytical workloads that scan many rows but read a subset of columns.',
    why: 'Columnar compression can reduce I/O and enable batch-mode processing for large aggregations. It is a physical access choice, not a different logical data model.',
    code: `CREATE CLUSTERED COLUMNSTORE INDEX CCI_FactSales\nON dbo.FactSales;\n\nSELECT ProductKey, SUM(NetAmount) AS Revenue\nFROM dbo.FactSales\nWHERE OrderDateKey >= 20260101\nGROUP BY ProductKey;`,
    explain: 'The index organizes the fact table in columnar row groups. The aggregate reads only needed columns; a selective date predicate may eliminate row groups when metadata supports it.',
    trap: 'Columnstore is not automatically best for small, frequently updated OLTP tables. Consider update patterns, rowgroup quality, memory, and service-specific limitations.',
    scenario: 'A dashboard scans hundreds of millions of sales rows each hour. Compare the measured scan and aggregation plan with rowstore and columnstore before choosing.'
  },
  'In-memory, temporal, external, ledger and graph tables': {
    overview: 'These table families solve different problems: memory-optimized tables target particular transaction patterns; temporal tables keep system-time history; external tables expose remote data; ledger makes tampering detectable; graph tables model nodes and edges.',
    why: 'The exam tests whether you identify the guarantee or workload before selecting an object. These designs are not interchangeable and availability differs by SQL product.',
    code: `-- Point-in-time query on a system-versioned table\nSELECT ProductId, Price\nFROM dbo.ProductPrice\nFOR SYSTEM_TIME AS OF @asOf;\n\n-- Graph pattern (requires node/edge tables)\nSELECT Person1.Name, Person2.Name\nFROM Person AS Person1, Knows, Person AS Person2\nWHERE MATCH(Person1-(Knows)->Person2);`,
    explain: 'FOR SYSTEM_TIME asks what the database recorded at a time. MATCH traverses an edge between graph nodes. Memory optimization, external access, and ledger require their own deployment and security decisions.',
    trap: 'Temporal history alone is not tamper-evident or a business-effective timeline. External tables do not copy remote data. Graph tables do not replace ordinary relational keys for every relationship.',
    scenario: 'A compliance team needs a historical value, an auditor needs verifiable history, and an analyst traverses a social graph. Match each distinct requirement to temporal, ledger, or graph capability.'
  },
  'JSON columns and indexes': {
    overview: 'SQL Server commonly stores JSON text in character columns. Validate the document, extract frequently queried properties into typed computed columns when appropriate, and index those columns for predictable access.',
    why: 'A JSON document can preserve flexible attributes, while relational columns remain useful for stable keys and high-value filters. Indexing requires an expression and type aligned with the query.',
    code: `ALTER TABLE dbo.Product\nADD Category AS\n  CONVERT(nvarchar(40), JSON_VALUE(Attributes, '$.category'));\nCREATE INDEX IX_Product_Category\n  ON dbo.Product(Category);\n\nSELECT ProductId FROM dbo.Product\nWHERE Category = N'books';`,
    explain: 'JSON_VALUE extracts a scalar path. The computed column gives that path a stable name and type; the index can support predicates written against the computed value.',
    trap: 'JSON text is not automatically schema-enforced. Validate input, consider malformed documents and scalar length/type limits, and verify JSON indexing features for the target engine version.',
    scenario: 'A product catalog has stable IDs and prices plus optional attributes. Keep stable fields relational, store flexible attributes as JSON, and index only the JSON paths used by important queries.'
  },
  'PRIMARY KEY, FOREIGN KEY, UNIQUE, CHECK and DEFAULT constraints': {
    overview: 'Constraints make data rules part of the database contract. Keys identify rows and relationships, CHECK validates row conditions, and DEFAULT supplies a value when an insert omits a column.',
    why: 'Database-enforced rules apply no matter which service writes the row. They protect integrity when applications, jobs, imports, and administrative scripts all share a database.',
    code: `CREATE TABLE dbo.OrderLine (\n  OrderLineId bigint PRIMARY KEY,\n  OrderId bigint NOT NULL,\n  Quantity int NOT NULL CHECK (Quantity > 0),\n  UnitPrice decimal(12,2) NOT NULL CHECK (UnitPrice >= 0),\n  CreatedAt datetime2 NOT NULL DEFAULT sysdatetime(),\n  CONSTRAINT FK_OrderLine_Order FOREIGN KEY (OrderId)\n    REFERENCES dbo.[Order](OrderId)\n);`,
    explain: 'The primary key identifies a line. The foreign key requires a real parent order. CHECK rules reject invalid quantity and price. DEFAULT supplies a timestamp only when the insert omits CreatedAt.',
    trap: 'A DEFAULT does not prevent an explicit invalid value. CHECK expressions that evaluate UNKNOWN for NULL do not replace NOT NULL. A UNIQUE constraint treats duplicate values according to SQL Server’s NULL semantics.',
    scenario: 'An order import can bypass the web application. Move durable rules into constraints and decide how to handle existing invalid rows before enabling them on a populated table.'
  },
  'SEQUENCES': {
    overview: 'A SEQUENCE is a schema-scoped number generator that callers request with NEXT VALUE FOR. Unlike IDENTITY, it is not tied to one table and can supply values to multiple consumers.',
    why: 'Sequences help when identifiers must be allocated independently of inserts or shared among tables. They do not promise gap-free numbering or commit order.',
    code: `CREATE SEQUENCE dbo.InvoiceNumber\n  AS bigint START WITH 100000 INCREMENT BY 1;\n\nDECLARE @number bigint =\n  NEXT VALUE FOR dbo.InvoiceNumber;\nINSERT dbo.Invoice(InvoiceNumber, CustomerId)\nVALUES (@number, @customerId);`,
    explain: 'The sequence allocates a number before the insert. Allocation may be cached and is not rolled back with the transaction, so failed work can leave gaps.',
    trap: 'Do not use a sequence when the requirement is a gap-free legal ledger number. Concurrency, caching, restart, cycling, and uniqueness constraints all need explicit design.',
    scenario: 'Two invoice tables must draw from one shared identifier range. Use one sequence, protect uniqueness in the consuming tables, and document why gaps are acceptable.'
  },
  'Table and index partitioning': {
    overview: 'Partitioning divides a large table or index into ranges using a partition function and scheme. It can simplify data lifecycle operations and support partition elimination when queries filter on the partition key.',
    why: 'Partitioning is primarily a manageability and scale technique. A table can be partitioned without becoming faster if queries do not align with its boundaries.',
    code: `-- Inspect partition placement before deployment\nSELECT $PARTITION.pf_OrderDate(OrderDate) AS PartitionNo,\n       COUNT_BIG(*) AS RowsInPartition\nFROM dbo.Orders\nGROUP BY $PARTITION.pf_OrderDate(OrderDate);\n\n-- Queries should filter the partition key\nSELECT OrderId, Total\nFROM dbo.Orders\nWHERE OrderDate >= @startDate\n  AND OrderDate < @endDate;`,
    explain: 'The range predicate can let the optimizer avoid partitions outside the requested dates. Actual elimination depends on the partition key, data types, and query expression.',
    trap: 'Partitioning is not a substitute for indexing or query tuning. Misaligned unique indexes, skewed boundaries, and cross-partition queries can add complexity without benefit.',
    scenario: 'A fact table retains seven years of monthly data and purges old months. Evaluate partition switching and date-filter elimination against operational and query requirements.'
  },
  'Views': {
    overview: 'A view is a named query exposed as a relational object. It can simplify joins, provide a stable projection, and support permission boundaries when carefully designed.',
    why: 'Views let consumers use a consistent read shape while schema details evolve. They do not inherently cache results or guarantee row order.',
    code: `CREATE OR ALTER VIEW reporting.vw_OpenOrders\nAS\nSELECT o.OrderId, o.OrderDate, c.CustomerName, o.Total\nFROM dbo.[Order] AS o\nJOIN dbo.Customer AS c ON c.CustomerId = o.CustomerId\nWHERE o.Status = N'Open';\n\nSELECT OrderId, Total\nFROM reporting.vw_OpenOrders;`,
    explain: 'The view stores a query definition. Selecting from it expands into the underlying relational operations; the optimizer still chooses the execution plan.',
    trap: 'A normal view does not store rows, sort results, or automatically hide all underlying data from privileged principals. Use indexed views only when their restrictions and maintenance costs fit.',
    scenario: 'Several reports need the same customer and order projection. Publish a view, grant consumers only the intended access, and test the underlying plan with representative filters.'
  },
  'Scalar functions': {
    overview: 'A scalar function returns one value for its inputs. It is useful for reusable expressions, but function choice can affect query optimization and execution cost.',
    why: 'A clear function can centralize deterministic business logic. Prefer set-based expressions for bulk work and understand inlining behavior for the target SQL version.',
    code: `CREATE OR ALTER FUNCTION dbo.NetAmount\n  (@gross decimal(12,2), @discount decimal(5,4))\nRETURNS decimal(12,2)\nAS\nBEGIN\n  RETURN @gross * (1 - @discount);\nEND;\n\nSELECT dbo.NetAmount(Gross, DiscountRate)\nFROM dbo.InvoiceLine;`,
    explain: 'The function maps two decimal inputs to one decimal result. The declared return type controls precision and scale; test edge values and rounding explicitly.',
    trap: 'Do not assume every scalar UDF is free or inlined. Avoid hidden data access and row-by-row logic when a direct relational expression is clearer and faster.',
    scenario: 'A discount expression is repeated in several reports. Define and test the business rounding rule, then compare the function plan with an equivalent inline expression.'
  },
  'Table-valued functions': {
    overview: 'A table-valued function returns rows and can be used in the FROM clause. Inline TVFs express a parameterized relational query; multi-statement TVFs materialize a table variable and have different estimation behavior.',
    why: 'An inline TVF can package a reusable filter while staying composable with joins and other query operations.',
    code: `CREATE OR ALTER FUNCTION reporting.OrdersForCustomer\n  (@CustomerId int)\nRETURNS TABLE\nAS\nRETURN\n  SELECT OrderId, OrderDate, Total\n  FROM dbo.[Order]\n  WHERE CustomerId = @CustomerId;\n\nSELECT * FROM reporting.OrdersForCustomer(42);`,
    explain: 'The function returns a relational expression for one customer. Callers can join its rows to other tables; the optimizer can reason about the inline definition.',
    trap: 'Do not confuse an inline TVF with a multi-statement TVF or a stored procedure. Function restrictions and cardinality estimates can affect plans.',
    scenario: 'A reporting API needs a parameterized rowset that composes with other joins. Use an inline TVF when its single relational expression fits the contract.'
  },
  'Stored procedures': {
    overview: 'A stored procedure is an explicit database operation that can accept parameters, run multiple statements, manage transactions, and return result sets or output parameters.',
    why: 'Procedures centralize operations and permissions at the database boundary. They are a natural fit for commands and workflows, not reusable expressions inside a SELECT.',
    code: `CREATE OR ALTER PROCEDURE dbo.PlaceOrder\n  @CustomerId int, @OrderId bigint OUTPUT\nAS\nBEGIN\n  SET NOCOUNT ON;\n  SET XACT_ABORT ON;\n  BEGIN TRY\n    BEGIN TRANSACTION;\n    INSERT dbo.[Order](CustomerId, Status)\n      VALUES (@CustomerId, N'Pending');\n    SET @OrderId = SCOPE_IDENTITY();\n    COMMIT;\n  END TRY\n  BEGIN CATCH\n    IF XACT_STATE() <> 0 ROLLBACK;\n    THROW;\n  END CATCH;\nEND;`,
    explain: 'The procedure accepts a customer, performs a transaction, returns the generated key, and rethrows failures after rollback. Production logic also validates business rules and identity type safely.',
    trap: 'Use typed parameters; never concatenate user input into dynamic SQL. Define transaction ownership, error behavior, permissions, and idempotency for retrying clients.',
    scenario: 'An API must create an order and its lines atomically. Expose one parameterized operation, validate ownership, commit once, and make retry behavior explicit.'
  },
  'Triggers': {
    overview: 'A DML trigger runs automatically in response to an INSERT, UPDATE, or DELETE statement. The inserted and deleted pseudo-tables contain the rows affected by the statement.',
    why: 'Triggers can enforce database-wide reactions when every writer must cause a database-side effect, but implicit work makes operations harder to reason about.',
    code: `CREATE OR ALTER TRIGGER dbo.tr_Order_Audit\nON dbo.[Order]\nAFTER UPDATE\nAS\nBEGIN\n  SET NOCOUNT ON;\n  INSERT dbo.OrderAudit(OrderId, ChangedAt, NewStatus)\n  SELECT i.OrderId, sysdatetime(), i.Status\n  FROM inserted AS i\n  JOIN deleted AS d ON d.OrderId = i.OrderId\n  WHERE i.Status <> d.Status;\nEND;`,
    explain: 'The trigger compares the new and prior rowsets and writes only status changes. A single UPDATE can place many rows in both pseudo-tables.',
    trap: 'A trigger fires per statement, not once per row. Handle multirow operations, recursion, transaction duration, failures, and ordering; never assume one inserted row.',
    scenario: 'A bulk update changes 500 order statuses. Test that the audit trigger writes exactly the changed rows and that an audit failure has the intended effect on the original transaction.'
  },
  'Common table expressions (CTEs)': {
    overview: 'A common table expression names a query expression for one following statement. A recursive CTE combines an anchor with a recursive member to walk a hierarchy or sequence.',
    why: 'CTEs improve readability by naming intermediate relational logic. They are not automatically persisted or materialized.',
    code: `WITH OrgTree AS (\n  SELECT EmployeeId, ManagerId, 0 AS Depth\n  FROM dbo.Employee WHERE ManagerId IS NULL\n  UNION ALL\n  SELECT e.EmployeeId, e.ManagerId, t.Depth + 1\n  FROM dbo.Employee AS e\n  JOIN OrgTree AS t ON e.ManagerId = t.EmployeeId\n)\nSELECT EmployeeId, ManagerId, Depth\nFROM OrgTree\nOPTION (MAXRECURSION 100);`,
    explain: 'The anchor returns top-level employees. Each recursive step joins direct reports to the prior level. MAXRECURSION protects against unexpectedly deep or cyclic data.',
    trap: 'A CTE is scoped to one statement and does not guarantee materialization. Recursive logic needs termination and cycle considerations; use a temp table when repeated reuse or statistics are needed.',
    scenario: 'A manager asks for every employee under a department head with hierarchy depth. Build the anchor and recursive step, then test the termination condition on cyclic sample data.'
  },
  'Window functions': {
    overview: 'A window function calculates across related rows while preserving each input row. PARTITION BY defines a group and ORDER BY defines sequence for ranking or running calculations.',
    why: 'Windows support running totals, rank, lag/lead, and moving calculations without collapsing detail as GROUP BY does.',
    code: `SELECT CustomerId, OrderDate, Total,\n       SUM(Total) OVER (\n         PARTITION BY CustomerId\n         ORDER BY OrderDate, OrderId\n         ROWS UNBOUNDED PRECEDING\n       ) AS RunningTotal,\n       ROW_NUMBER() OVER (\n         PARTITION BY CustomerId\n         ORDER BY OrderDate DESC, OrderId DESC\n       ) AS RecentOrderRank\nFROM dbo.[Order];`,
    explain: 'The first window accumulates each customer’s total in a deterministic order. The second assigns a rank per customer; a unique tie-breaker makes the result stable.',
    trap: 'A window ORDER BY is not the final output order. Define frame semantics, tie-breaking, and NULL handling; a default RANGE frame can differ from ROWS for peer values.',
    scenario: 'Show each order and the customer’s cumulative spend, then identify the latest order. Preserve rows and specify deterministic ordering for equal dates.'
  },
  'JSON_OBJECT, JSON_ARRAY, JSON_ARRAYAGG, JSON_CONTAINS, OPENJSON and JSON_VALUE': {
    overview: 'SQL JSON functions either construct JSON, search a document, extract a scalar, or turn an array/object into rows. Pick the function by the shape of the data you need back.',
    why: 'These tools let a relational workflow exchange structured payloads with APIs and language models without confusing JSON text with typed SQL rows.',
    code: `DECLARE @doc nvarchar(max) =\n  N'{"items":[{"sku":"A1","qty":2}]}';\nSELECT JSON_VALUE(@doc, '$.items[0].sku') AS Sku;\nSELECT sku, qty\nFROM OPENJSON(@doc, '$.items')\nWITH (sku nvarchar(20), qty int);\nSELECT JSON_OBJECT('ok': 1, 'count': 1);`,
    explain: 'JSON_VALUE returns one scalar. OPENJSON with WITH projects an array into typed columns. JSON_OBJECT constructs an object; array aggregators build a JSON array from rows.',
    trap: 'JSON path behavior, new constructors, JSON_CONTAINS support, output limits, and return types vary by SQL version and service. Validate malformed input and never trust client JSON as a schema.',
    scenario: 'An API receives order-line JSON and later returns a compact response. Parse the input to typed rows, validate quantities and keys, then construct output JSON from approved columns.'
  },
  'Regular expressions: REGEXP_LIKE, REGEXP_REPLACE, REGEXP_SUBSTR, REGEXP_INSTR, REGEXP_COUNT, REGEXP_MATCHES and REGEXP_SPLIT_TO_TABLE': {
    overview: 'Regex functions apply pattern matching, extraction, replacement, counting, or splitting to strings. They are useful when a compact pattern expresses text rules better than several LIKE predicates.',
    why: 'Use REGEXP_LIKE to test, REGEXP_SUBSTR to extract, REGEXP_REPLACE to transform, and table-valued split/match functions when the result needs rows.',
    code: `-- SQL Server 2025 regex syntax example;\n-- confirm feature availability on the target.\nSELECT REGEXP_LIKE(Phone, N'^[0-9]{10}$') AS IsTenDigits,\n       REGEXP_REPLACE(Phone, N'[^0-9]', N'') AS DigitsOnly\nFROM dbo.Contact;`,
    explain: 'The anchors require the entire string to contain ten digits. The replacement removes non-digit characters. This validates a simple shape; it does not prove the number is assigned or reachable.',
    trap: 'Regex support is version- and service-specific and may be preview-gated. Patterns can be expensive; define collation, Unicode, escaping, and null behavior and benchmark on realistic strings.',
    scenario: 'An import contains phone numbers with spaces and dashes. Normalize punctuation, then validate the expected digit count; quarantine bad values instead of silently accepting them.'
  },
  'Fuzzy matching: EDIT_DISTANCE, EDIT_DISTANCE_SIMILARITY and JARO_WINKLER_DISTANCE': {
    overview: 'Fuzzy string functions estimate how similar two text values are. Edit distance counts changes needed; similarity scales a comparison; Jaro-Winkler emphasizes matching prefixes.',
    why: 'They can find candidate duplicates when names contain typos, but the result is a ranking signal rather than proof that two records refer to the same person.',
    code: `SELECT a.CustomerId, b.CustomerId,\n       EDIT_DISTANCE_SIMILARITY(a.Name, b.Name) AS Similarity\nFROM dbo.Customer AS a\nJOIN dbo.Customer AS b\n  ON a.CustomerId < b.CustomerId\n AND EDIT_DISTANCE_SIMILARITY(a.Name, b.Name) >= 85;`,
    explain: 'The self-join avoids comparing a row with itself and emits each pair once. A threshold creates candidates for review; combine with address or date evidence before merging.',
    trap: 'Similarity depends on normalization, collation, length, and threshold. These functions can be expensive at scale and are not deterministic identity checks; feature support may be preview or version limited.',
    scenario: 'A customer import contains “Jon Smyth” and “John Smith.” Rank likely duplicate pairs, retain source evidence, and send ambiguous candidates for human review.'
  },
  'Graph MATCH queries': {
    overview: 'SQL graph uses node tables for entities and edge tables for relationships. MATCH describes a graph pattern that can traverse one or more typed edges.',
    why: 'Graph syntax is useful when the query is naturally about paths and relationship patterns, such as friends-of-friends or dependency chains.',
    code: `SELECT Person1.Name, Person2.Name\nFROM dbo.Person AS Person1,\n     dbo.Knows,\n     dbo.Person AS Person2\nWHERE MATCH(Person1-(Knows)->Person2)\n  AND Person1.Name = N'Ada';`,
    explain: 'The pattern follows the directed Knows edge from Person1 to Person2. Node IDs and edge definitions establish which rows participate in the traversal.',
    trap: 'MATCH syntax has defined pattern limitations and is not a general graph analytics engine. Model direction, edge multiplicity, indexing, and product support deliberately.',
    scenario: 'A collaboration app needs direct connections from one employee and later two-hop recommendations. Compare graph MATCH with relational joins at each required depth.'
  },
  'Correlated queries': {
    overview: 'A correlated subquery refers to a column from an outer query. The optimizer may transform it, but logically it is evaluated in the context of each outer row.',
    why: 'Correlated EXISTS is a clear way to express membership or anti-membership. It can avoid duplicate rows that a join might produce.',
    code: `SELECT c.CustomerId, c.Name\nFROM dbo.Customer AS c\nWHERE EXISTS (\n  SELECT 1 FROM dbo.[Order] AS o\n  WHERE o.CustomerId = c.CustomerId\n    AND o.OrderDate >= @startDate\n);`,
    explain: 'For each candidate customer, EXISTS asks whether at least one qualifying order is present. It returns the customer once even if many orders match.',
    trap: 'NOT IN can behave unexpectedly if the subquery returns NULL; prefer NOT EXISTS when expressing absence. Inspect actual plans and indexes rather than assuming repeated physical execution.',
    scenario: 'List customers with at least one order this quarter, without duplicate customers. Compare EXISTS with a join plus DISTINCT and explain the result semantics.'
  },
  'Error handling': {
    overview: 'T-SQL error handling combines TRY...CATCH, THROW, transaction state checks, and settings such as XACT_ABORT. A robust operation either commits its intended work or reports failure safely.',
    why: 'Errors can leave transactions open or partially applied. The caller needs a reliable failure signal and the database must release locks promptly.',
    code: `SET XACT_ABORT ON;\nBEGIN TRY\n  BEGIN TRANSACTION;\n  UPDATE dbo.Inventory\n    SET Quantity = Quantity - @qty\n    WHERE ProductId = @productId;\n  IF @@ROWCOUNT <> 1\n    THROW 50001, 'Product not found', 1;\n  COMMIT;\nEND TRY\nBEGIN CATCH\n  IF XACT_STATE() <> 0 ROLLBACK;\n  THROW;\nEND CATCH;`,
    explain: 'The operation validates that one row changed, commits on success, and rolls back any active or uncommittable transaction before rethrowing the original error.',
    trap: 'TRY...CATCH does not catch every compile-time or connection-terminating error. Do not swallow errors or blindly retry a non-idempotent write.',
    scenario: 'A payment workflow updates inventory and a reservation. Define which failures roll back, what the API receives, and how a retry avoids a duplicate charge.'
  },
  'Interpret security impact of AI-assisted tools': {
    overview: 'AI coding assistants can send prompts, code context, schema names, query results, and repository instructions to services or tools. Treat each as a data-flow and privilege decision.',
    why: 'A generated query can be syntactically correct yet expose secrets, exceed permissions, or execute against production. Human review and least privilege remain necessary.',
    code: `-- Safer review workflow (illustrative)\n-- 1. Use a read-only development database.\n-- 2. Exclude secrets and regulated data from context.\n-- 3. Inspect generated SQL and tool calls.\n-- 4. Run approved tests before deployment.`,
    explain: 'The snippet is a workflow checklist, not T-SQL. The key controls are scoped context, restricted identities, reviewed output, and isolated validation.',
    trap: 'Do not paste credentials or production personal data into prompts. Do not assume assistant output is safe, or that a chat prompt itself limits the database identity.',
    scenario: 'A code assistant proposes a migration and asks to run it with a production credential. Require a reviewed diff, test database, approved pipeline identity, and change approval.'
  },
  'Enable GitHub Copilot and Microsoft Copilot in Fabric': {
    overview: 'Copilot features are enabled and governed through their respective product settings, tenant controls, licensing, and supported workspace or editor configuration.',
    why: 'A team must know which assistant is active, what data it can access, and what controls govern prompts and generated code before enabling it broadly.',
    code: `-- Operational enablement checklist\nSELECT 'tenant policy reviewed' AS CheckItem\nUNION ALL SELECT 'license and region verified'\nUNION ALL SELECT 'workspace or editor configured'\nUNION ALL SELECT 'data handling approved'\nUNION ALL SELECT 'generated SQL review required';`,
    explain: 'This checklist is illustrative SQL text, not a command to enable Copilot. Enablement is performed in the relevant Microsoft or GitHub admin and product surfaces.',
    trap: 'Copilot availability can vary by tenant, region, license, product, and rollout. Do not infer that enabling one Copilot automatically enables another or grants data permissions.',
    scenario: 'A company wants Copilot in Fabric for one team. Verify licensing and tenant policy, scope workspace access, set data-handling expectations, and train users to review generated SQL.'
  },
  'Configure model and MCP tool options in chat': {
    overview: 'Chat tools may combine a language model with callable tools exposed through Model Context Protocol (MCP). Model choice affects capability and data handling; each tool expands the action surface.',
    why: 'A safe configuration selects only the model and tools needed for the task, scopes credentials, and makes side effects visible to the person approving them.',
    code: `-- Configuration review\n-- Model: approved for this data classification\n-- Tools: allowlist only required endpoints\n-- Identity: least privilege, task scoped\n-- Writes: human approval before execution\n-- Logs: retain audit evidence, exclude secrets`,
    explain: 'These are review fields rather than SQL syntax. Record the selected model, tool endpoints, identity, allowed operations, approval rules, and audit behavior.',
    trap: 'A chat transcript is not an authorization boundary. Tool descriptions and model instructions can be misunderstood or manipulated; enforce permissions at the server and database.',
    scenario: 'An analyst needs read-only schema inspection. Expose only that tool using a read-only identity, deny mutation endpoints, and test that requests cannot escape the approved database.'
  },
  'Create and configure GitHub Copilot instruction files': {
    overview: 'Copilot instruction files provide repository or path-specific guidance about conventions, architecture, and safe development practices. They influence suggestions but do not enforce runtime security.',
    why: 'Good instructions make generated changes more consistent with the project’s SQL style, version targets, migration rules, and testing expectations.',
    code: `# Example repository guidance (Markdown)\n- Target Azure SQL Database compatibility level X.\n- Use schema-qualified object names.\n- Parameterize all application values.\n- Add additive, reviewable migrations.\n- Never include credentials or production data.\n- Require a human review of generated SQL.`,
    explain: 'Place guidance in the supported repository instruction location and verify that the editor loads it. Keep rules short, actionable, and specific to the codebase.',
    trap: 'Instruction files are context for an assistant, not policy enforcement. They can be ignored, overridden by malicious content, or become stale when project standards change.',
    scenario: 'A team repeatedly gets SQL for the wrong engine version. Add a scoped instruction naming the target, migration convention, and review process; validate the effect on a sample suggestion.'
  },
  'Connect to MCP server endpoints, including SQL Server and Fabric lakehouse': {
    overview: 'An MCP client connects to a server that advertises tools or resources. SQL Server or Fabric endpoints can expose data operations, so endpoint identity, transport, and granted permissions are security-critical.',
    why: 'The model can only safely use a tool when the server is authentic, the identity is scoped, and the exposed operations match the user’s task.',
    code: `-- Connection review (illustrative)\nEndpoint: https://approved-host.example/mcp\nTransport: documented secure transport\nIdentity: workload or user identity\nDatabase scope: named development catalog\nTools: read-only allowlist\nSecrets: external protected store`,
    explain: 'The endpoint and transport must match the server’s documented MCP implementation. Authenticate through the approved identity flow and inspect the tools the server actually exposes.',
    trap: 'Do not connect to an endpoint based only on a name supplied in chat. Validate host ownership, TLS, authentication, tool permissions, and whether Fabric lakehouse tools can read or write.',
    scenario: 'A developer configures an MCP server for a Fabric lakehouse. Verify the tenant and workspace, use least privilege, test read/write boundaries, and record who approved the endpoint.'
  },
  'Always Encrypted and column-level encryption': {
    overview: 'Always Encrypted protects selected column values so supported clients encrypt and decrypt them while SQL Server handles ciphertext. Other column-level encryption designs use keys and cryptographic functions inside T-SQL.',
    why: 'Choose the control from the threat model: should database operators be unable to see plaintext, or is encryption at rest and access control sufficient?',
    code: `-- Conceptual Always Encrypted client parameter\n-- Configure column encryption in the client driver.\n-- The application binds a typed parameter;\n-- the driver encrypts it before sending SQL.\nSELECT CustomerId\nFROM dbo.Customer\nWHERE NationalId = @nationalId;`,
    explain: 'In an Always Encrypted design, a configured client driver performs encryption and decryption. The server may process only supported operations over ciphertext; exact capabilities depend on encryption mode and driver.',
    trap: 'Dynamic Data Masking is not encryption. Transparent Data Encryption protects files at rest but not against an authorized query. Key custody and client compatibility are part of the design.',
    scenario: 'A threat model excludes the DBA from viewing national identifiers. Compare Always Encrypted, TDE, and permissions, then identify where keys live and which client drivers support the application.'
  },
  'Dynamic Data Masking': {
    overview: 'Dynamic Data Masking changes how selected values appear in query results to users without UNMASK permission. The underlying stored value remains unchanged.',
    why: 'Masking can reduce accidental exposure in ordinary query outputs, but it is a presentation aid layered on top of proper authorization.',
    code: `ALTER TABLE dbo.Customer\nALTER COLUMN Email\nADD MASKED WITH (FUNCTION = 'email()');\n\nGRANT SELECT ON dbo.Customer TO SupportReader;\n-- Do not grant UNMASK to this role.`,
    explain: 'The email mask alters the visible representation for principals without UNMASK. SELECT still grants access to rows and other unmasked columns.',
    trap: 'Masking does not prevent inference, filter rows, encrypt data, or protect every privileged path. Use RLS and permissions for access control; use encryption for confidentiality requirements.',
    scenario: 'Support agents may locate an account but should see a masked email in ordinary query results. Grant only needed rows and columns, withhold UNMASK, and test privileged roles separately.'
  },
  'Row-Level Security (RLS)': {
    overview: 'Row-Level Security applies a filter or block predicate through a security policy. It can restrict rows according to database identity or trusted session context.',
    why: 'RLS centralizes tenant or row access rules so different clients do not each have to remember a WHERE clause.',
    code: `-- Prerequisites: dbo.Invoice(TenantId) exists.\nIF SCHEMA_ID(N'Security') IS NULL\n  EXEC(N'CREATE SCHEMA Security');\nGO\nCREATE FUNCTION Security.fn_Tenant(@TenantId int)\nRETURNS TABLE WITH SCHEMABINDING AS\nRETURN SELECT 1 AS allowed\nWHERE @TenantId = CONVERT(int,\n  SESSION_CONTEXT(N'tenant_id'));\nGO\nCREATE SECURITY POLICY Security.TenantPolicy\nADD FILTER PREDICATE Security.fn_Tenant(TenantId)\n  ON dbo.Invoice\nWITH (STATE = ON);\n-- Set context only from trusted middleware.`,
    explain: 'The inline predicate returns a row when the current context matches the row tenant. The enabled security policy applies it to dbo.Invoice; session context must be set by trusted middleware.',
    trap: 'Never let an untrusted caller set its own tenant context. Test SELECT, INSERT, UPDATE, DELETE, joins, pooled connections, and privileged paths.',
    scenario: 'A multi-tenant API uses one database login. Establish tenant context from the authenticated token in trusted middleware and verify that cross-tenant reads and writes are blocked.'
  },
  'Object-level permissions': {
    overview: 'Object-level permissions grant or deny a principal specific actions on database objects, such as SELECT on a view or EXECUTE on a procedure.',
    why: 'Least privilege limits what a compromised service or user can do. Grant the capability the application needs rather than broad database roles.',
    code: `CREATE ROLE OrderApi;\nGRANT EXECUTE ON OBJECT::dbo.PlaceOrder TO OrderApi;\nGRANT SELECT ON OBJECT::reporting.vw_OrderStatus TO OrderApi;\n-- Avoid broad db_owner membership.`,
    explain: 'The role receives permission to call one procedure and read one view. Users or workload principals are members of the role according to the approved identity model.',
    trap: 'Ownership chaining and module signing can affect checks across object boundaries. Test effective permissions with the actual principal; deny and grant precedence is not a substitute for clear role design.',
    scenario: 'An API creates orders and reads status but must not query customer payment columns. Grant EXECUTE on the command procedure and SELECT on a narrow view.'
  },
  'Passwordless database access': {
    overview: 'Passwordless access uses an identity provider to issue short-lived tokens instead of storing a database password in application configuration. Azure-hosted workloads commonly use managed identity where supported.',
    why: 'Removing long-lived secrets reduces rotation and leak risk, while identity grants can be scoped to a named application and database role.',
    code: `-- Setup outline, executed by an administrator\nCREATE ROLE OrderApi;\nCREATE USER [orders-api] FROM EXTERNAL PROVIDER;\nALTER ROLE OrderApi ADD MEMBER [orders-api];\nGRANT EXECUTE ON OBJECT::dbo.PlaceOrder TO OrderApi;\n-- Application requests a token for SQL;\n-- it stores no SQL password.`,
    explain: 'The database principal maps to the external workload identity. A narrow role grants only the required procedure; the service obtains tokens through its configured identity library.',
    trap: 'A managed identity is not automatically a database user and does not automatically have permission. Separate authentication, authorization, token audience, and network access.',
    scenario: 'A web API moves from a connection-string password to managed identity. Create the external principal, grant the minimum role, and verify token acquisition and denied operations.'
  },
  'Auditing': {
    overview: 'SQL auditing records selected database or server events to a configured destination. It provides evidence about activity and supports investigation and compliance monitoring.',
    why: 'A useful audit plan names the events, principal, destination, retention, access controls, and alerting needed to answer a concrete question.',
    code: `-- Audit design checklist (illustrative)\n-- Events: privileged role changes, sensitive reads\n-- Principal: capture caller identity\n-- Destination: protected, centralized storage\n-- Retention: policy aligned to requirement\n-- Alert: route high-risk event types\n-- Test: prove records are queryable`,
    explain: 'Configure audit actions and target through the supported SQL service or engine controls, then verify the destination receives events under expected failure conditions.',
    trap: 'Auditing does not block access or protect the underlying data by itself. Logs may contain sensitive details; control permissions, integrity, retention, and cost.',
    scenario: 'An auditor needs evidence when a privileged login reads a sensitive table. Define the audit action, secure the destination, test it, and document retention and incident review.'
  },
  'Secure model endpoints with Managed Identity': {
    overview: 'A managed identity lets an Azure resource request tokens without embedding a client secret. The endpoint must trust that identity and grant it only the required invocation role.',
    why: 'External model calls cross a service boundary. Identity, network restrictions, endpoint allowlists, and credential rotation policy all affect exposure.',
    code: `-- Secure endpoint checklist\n-- Enable the supported managed identity.\n-- Grant only model invocation permission.\n-- Allowlist the approved endpoint host.\n-- Keep prompts free of unneeded PII.\n-- Log request IDs and status, not tokens.`,
    explain: 'This is a deployment checklist, not SQL syntax. Exact token and role setup depends on the SQL service, target model platform, and supported outbound-call mechanism.',
    trap: 'Do not assume every SQL product supports the same identity flow. Avoid hard-coded API keys and do not log bearer tokens or full sensitive prompts.',
    scenario: 'An Azure SQL workload calls an approved embedding endpoint. Verify platform support for the identity flow, grant invoke only, test token renewal, and deny unapproved destinations.'
  },
  'Secure GraphQL, REST and MCP endpoints': {
    overview: 'API endpoints expose database capabilities to clients and tools. Secure them with authenticated identity, least-privileged data access, input validation, transport protection, and controlled network exposure.',
    why: 'GraphQL, REST, and MCP requests can reach the same sensitive objects through different paths. Each endpoint must preserve authorization and observability.',
    code: `-- Endpoint review checklist\n-- Authenticate every request.\n-- Enforce row/tenant scope server-side.\n-- Allowlist exposed entities and operations.\n-- Bound pagination, depth, and payload size.\n-- Apply TLS, rate limits, and audit logs.`,
    explain: 'These are architectural controls. Configure them in the API gateway, Data API builder, MCP host, and database principal rather than relying on prompt instructions or hidden UI fields.',
    trap: 'CORS is not authentication. Hiding an endpoint is not authorization. A tool endpoint must not expose broader operations than the user’s identity is allowed to perform.',
    scenario: 'A GraphQL endpoint and an MCP tool both reach tenant data. Enforce the same trusted tenant filter and least-privilege identity on every path, then test negative cross-tenant cases.'
  },
  'Recommend database configurations': {
    overview: 'Database configuration recommendations tune service capacity and engine behavior to a workload. Use observed CPU, memory, I/O, waits, concurrency, and service objectives before changing settings.',
    why: 'A configuration change can trade cost, throughput, latency, durability, and compatibility. Evidence should connect a bottleneck to the setting being changed.',
    code: `-- Observe workload before changing settings\nSELECT TOP (20) wait_type, waiting_tasks_count,\n       wait_time_ms\nFROM sys.dm_os_wait_stats\nORDER BY wait_time_ms DESC;\n-- Correlate with workload, plans, and Azure metrics.`,
    explain: 'Wait statistics are cumulative engine signals, not a diagnosis on their own. Compare deltas over a representative period and correlate with query, resource, and service metrics.',
    trap: 'Do not tune by copying a universal checklist or reacting to one snapshot. DMV visibility and recommended configuration controls differ across Azure SQL, SQL Server, and Fabric.',
    scenario: 'A service has high latency during batch import. Determine whether the bottleneck is CPU, log I/O, locks, or storage before changing service tier or database options.'
  },
  'Isolation levels and concurrency controls': {
    overview: 'Isolation levels define which concurrent changes a transaction may observe. Locking and row versioning control conflicts, consistency, and blocking between sessions.',
    why: 'Choose the lowest-cost semantics that preserve the business invariant. A report needing a consistent snapshot differs from a command protecting a balance.',
    code: `SET TRANSACTION ISOLATION LEVEL SNAPSHOT;\nBEGIN TRANSACTION;\nSELECT AccountId, Balance\nFROM dbo.Account\nWHERE AccountId = @accountId;\n-- Apply a validated update in the same transaction.\nCOMMIT;`,
    explain: 'Snapshot isolation reads a transactionally consistent version when enabled. It can reduce reader-writer blocking but update conflicts and version-store cost still need handling.',
    trap: 'READ UNCOMMITTED/NOLOCK can return dirty, missing, or duplicated rows. READ COMMITTED behavior depends on database options; isolation does not automatically enforce every business rule.',
    scenario: 'Two withdrawals race against the same balance. Design a transaction that checks and updates atomically, then test conflicts and retry behavior under concurrent load.'
  },
  'Execution plans, DMVs, Query Store and Query Performance Insight': {
    overview: 'Execution plans show the operators chosen for a query. DMVs expose live engine state; Query Store preserves query, plan, and runtime history; Query Performance Insight surfaces workload trends in supported Azure SQL services.',
    why: 'Diagnose a regression by comparing query text, parameters, plan shape, resource use, and time window instead of tuning from syntax alone.',
    code: `-- Query Store runtime summary (simplified)\nSELECT q.query_id, p.plan_id,\n       SUM(rs.count_executions) AS executions,\n       AVG(rs.avg_duration) AS avg_duration\nFROM sys.query_store_query AS q\nJOIN sys.query_store_plan AS p ON p.query_id=q.query_id\nJOIN sys.query_store_runtime_stats AS rs ON rs.plan_id=p.plan_id\nGROUP BY q.query_id, p.plan_id;`,
    explain: 'Query Store links query, plan, and runtime-stat records. Real analysis should filter by interval and account for aggregation units, runtime-stat flushes, and service-specific views.',
    trap: 'Estimated plans are not actual runtime evidence. DMVs may reset; Query Store can be disabled or size-limited. Query Performance Insight availability is service-specific.',
    scenario: 'A deployment caused a slow endpoint. Compare Query Store plans and runtime before/after, inspect the actual plan and waits, and confirm whether the query or resource tier changed.'
  },
  'Resolve blocking and deadlocks': {
    overview: 'Blocking occurs when one session waits for another lock. A deadlock is a cycle of waits that the engine breaks by choosing a victim transaction.',
    why: 'The durable fix usually reduces transaction scope, aligns access order, or adds a suitable index; killing sessions treats the symptom only.',
    code: `-- Inspect active requests and blockers\nSELECT session_id, blocking_session_id,\n       wait_type, wait_time, sql_handle\nFROM sys.dm_exec_requests\nWHERE blocking_session_id <> 0;\n-- Capture deadlock XML with Extended Events.`,
    explain: 'The request DMV identifies current blocking relationships. Deadlock graphs show resources and statements in the cycle; capture them with Extended Events for a durable investigation.',
    trap: 'A long-running query is not necessarily a deadlock. Do not add NOLOCK as a blanket fix; it weakens read consistency and may not remove blocking for all operations.',
    scenario: 'Two procedures lock Customer then Order in opposite order. Standardize resource access order, shorten transactions, and validate with concurrent deadlock reproduction.'
  },
  'Testing strategy: unit and integration tests': {
    overview: 'Unit tests validate a small database behavior in isolation; integration tests validate how database objects, migrations, identities, and application code work together.',
    why: 'Database tests catch invalid constraints, result shapes, permissions, transaction behavior, and deployment errors before production.',
    code: `-- Example test assertions (pseudo-T-SQL)\nBEGIN TRANSACTION;\nEXEC tSQLt.NewTestClass N'Tests';\n-- Arrange known rows; call the procedure.\n-- Assert result and persisted changes.\nROLLBACK;`,
    explain: 'The snippet illustrates a rollback-isolated test; use the selected framework’s actual APIs. Integration tests should run against the supported engine and deployment artifact.',
    trap: 'A successful project build proves model validity, not runtime correctness. Tests need deterministic fixtures, cleanup, permissions, and meaningful failure assertions.',
    scenario: 'A stored procedure transfers funds. Add tests for valid transfer, insufficient balance, missing account, rollback on failure, and two concurrent requests.'
  },
  'Reference and static data in source control': {
    overview: 'Reference data is a controlled set of lookup values; static data is deployed alongside the schema when an application requires stable initial rows.',
    why: 'Versioning seed data makes environments consistent and lets reviewers see how schema and lookup changes evolve together.',
    code: `MERGE dbo.OrderStatus AS target\nUSING (VALUES (1,N'Pending'),(2,N'Paid'),(3,N'Cancelled'))\n      AS source(StatusId, Name)\nON target.StatusId = source.StatusId\nWHEN MATCHED AND target.Name <> source.Name\n  THEN UPDATE SET Name = source.Name\nWHEN NOT MATCHED BY TARGET\n  THEN INSERT (StatusId, Name)\n       VALUES (source.StatusId, source.Name);`,
    explain: 'The seed operation converges known keys to desired values. A production deployment script must account for key behavior, concurrency, deletes, and platform guidance.',
    trap: 'Do not treat changing reference data like disposable test fixtures. Preserve stable keys, review destructive changes, and avoid merge patterns with unsafe concurrent writers.',
    scenario: 'Three environments need the same status lookup values. Store the seed file with the project, make deployments repeatable, and decide what happens to an obsolete status already in use.'
  },
  'Build and validate models, including SDK-style projects': {
    overview: 'A SQL Database Project represents desired schema as source files and builds a model artifact such as a DACPAC. SDK-style projects use modern project tooling and package references.',
    why: 'A repeatable build detects unresolved references and model conflicts before a deployment reaches a database.',
    code: `dotnet build src/Orders.Database/Orders.Database.sqlproj\n\n# Review a deployment plan before publish\nSqlPackage /Action:Script \\\n  /SourceFile:Orders.Database.dacpac \\\n  /TargetConnectionString:"<securely supplied>" \\\n  /OutputPath:artifacts/upgrade.sql`,
    explain: 'The build validates the project model. SqlPackage can produce a deployment script for review; provide credentials through a protected pipeline mechanism rather than source.',
    trap: 'A successful build does not prove the target accepts every deployment or that data migration is safe. SDK-style capabilities and tooling versions should be pinned and verified.',
    scenario: 'A project builds locally but fails in CI due to an unresolved database reference. Add the correct package or project reference and run the same pinned build command in both places.'
  },
  'Source control for SQL Database Projects': {
    overview: 'A SQL project stores database objects as reviewable source files. Git records changes to tables, procedures, permissions, and project references over time.',
    why: 'Source control enables review, repeatable builds, rollback of source changes, and traceability between a release and the schema it deployed.',
    code: `git status\ngit add src/Orders.Database/Procedures/PlaceOrder.sql\ngit commit -m "Add parameterized order operation"\n\n# CI should build the project and publish\n# reviewable deployment artifacts.`,
    explain: 'The SQL file is the source of truth for the project model. The build pipeline compiles it and can publish a DACPAC and a deployment report.',
    trap: 'Do not commit credentials, customer data, generated binaries, or personal connection strings. Avoid editing the same database schema only through an unmanaged production GUI.',
    scenario: 'A hotfix was made directly in production. Reverse-engineer and compare the change, bring the approved definition into source, and restore the normal reviewed deployment path.'
  },
  'Branching, pull requests and conflict resolution': {
    overview: 'Branches isolate work; pull requests review and integrate changes. SQL conflicts often involve two edits to the same object or incompatible assumptions about deployment order.',
    why: 'Small, reviewed changes reduce integration risk and provide an audit trail for schema evolution.',
    code: `git switch -c feature/add-order-status\n# edit SQL project files\ngit add .\ngit commit -m "Add order status lookup"\ngit push -u origin feature/add-order-status\n# Open a PR; resolve schema conflicts;\n# rebuild and review the deployment plan.`,
    explain: 'A PR should include intent, affected objects, testing evidence, and deployment impact. After conflict resolution, rebuild the merged project rather than trusting text resolution alone.',
    trap: 'A merge conflict can resolve syntactically but produce an invalid model or destructive upgrade. Coordinate object ownership and inspect generated deployment scripts.',
    scenario: 'Two branches change the same customer table. Reconcile both requirements, rebuild the combined model, test migrations on representative data, and document the release order.'
  },
  'Secrets management': {
    overview: 'Secrets include passwords, keys, tokens, and connection strings. Store them in a protected secret manager or workload identity system and inject them at runtime or through secured pipeline variables.',
    why: 'Secrets in Git, logs, build artifacts, or prompts can remain exposed long after a password is rotated.',
    code: `# Pipeline pattern (pseudocode)\n# secret = protected_variable("SQL_DEPLOY_TOKEN")\n# token = request_short_lived_token(identity)\n# deploy --connection-token token\n# never echo token or persist it in artifacts`,
    explain: 'Prefer short-lived identity tokens when supported. Otherwise retrieve secrets at runtime, scope who can read them, rotate them, and ensure logs redact the value.',
    trap: 'Environment variables alone are not a secret vault. Avoid plaintext config, command-line echo, copied `.env` files, and long-lived secrets in build artifacts.',
    scenario: 'A pipeline needs to deploy to Azure SQL. Replace the repository connection string with federated/workload identity if supported, then audit pipeline permissions and token lifetime.'
  },
  'Detect schema drift': {
    overview: 'Schema drift is a difference between the approved project model and the live database. Drift detection compares the target to the deployable model before applying changes.',
    why: 'Untracked production edits can be overwritten or create hidden dependencies. Detection makes the difference visible before release.',
    code: `SqlPackage /Action:DeployReport \\\n+  /SourceFile:Orders.Database.dacpac \\\n+  /TargetConnectionString:"<securely supplied>" \\\n+  /OutputPath:artifacts/deploy-report.xml`,
    explain: 'The deployment report lists planned operations from comparing source and target. Review the report against an approved baseline before publishing.',
    trap: 'A report does not decide whether drift is intentional or safe to remove. Account for emergency hotfixes, data dependencies, permissions, and destructive actions.',
    scenario: 'A developer finds an untracked index and procedure in production. Compare it with source, confirm ownership and usage, then reconcile or preserve it through a reviewed project change.'
  },
  'Update a project and deploy changes': {
    overview: 'Updating a SQL project changes the desired schema model; deployment compares the built artifact with the target and applies a generated change plan.',
    why: 'A safe release includes build validation, deployment-plan review, backup or recovery readiness, migration handling, and post-deploy verification.',
    code: `dotnet build src/Orders.Database/Orders.Database.sqlproj\nSqlPackage /Action:Script \\\n+  /SourceFile:artifacts/Orders.Database.dacpac \\\n+  /TargetConnectionString:"<securely supplied>" \\\n+  /OutputPath:artifacts/release.sql\n# Review script, deploy, then verify health.`,
    explain: 'The model artifact describes desired schema; the generated script shows the intended transition. Data migrations and service-specific deployment options may require separate steps.',
    trap: 'Never assume publish is always additive or online. Review table rebuilds, data loss, lock duration, permissions, and backward compatibility with currently running app versions.',
    scenario: 'A release renames a populated column. Design an expand-migrate-contract sequence so old and new application versions can coexist while data is copied and verified.'
  },
  'Pipeline controls: policies, approvals, authentication and code owners': {
    overview: 'Pipeline controls combine automated policies, human approvals, secure workload authentication, and code ownership rules to gate database changes.',
    why: 'A database deployment has production impact. Independent review and scoped identity reduce the chance that a compromised branch can modify critical data.',
    code: `# Release gate outline\n# 1. Build + unit/integration checks\n# 2. Generate and archive deployment report\n# 3. Require database-owner approval\n# 4. Authenticate with scoped workload identity\n# 5. Deploy, verify, and retain audit evidence`,
    explain: 'Represent each gate in the CI/CD platform with protected environments, required reviewers, branch rules, and short-lived deployment credentials.',
    trap: 'Approval gates are ineffective if the approver is also the author or the pipeline identity has broad permanent rights. Protect workflow definitions as well as SQL code.',
    scenario: 'A release pipeline deploys schema to production. Require signed PR review by database owners, test evidence, a reviewed change report, and a time-bound deployment identity.'
  },
  'Data API builder (DAB) configuration': {
    overview: 'Data API builder configuration declares the database connection, runtime settings, authentication, REST and GraphQL exposure, and entity mappings for an API.',
    why: 'A configuration file is deployable infrastructure: it should be versioned, validated, and kept free of plaintext secrets.',
    code: `# dab-config.json · DAB 2.x style\n{\n  "$schema": "https://github.com/Azure/data-api-builder/releases/latest/download/dab.draft.schema.json",\n  "data-source": {\n    "database-type": "mssql",\n    "connection-string": "@env('SQL_CONNECTION_STRING')"\n  },\n  "runtime": {\n    "rest": { "enabled": true },\n    "graphql": { "enabled": true }\n  },\n  "entities": {\n    "products": {\n      "source": { "type": "table", "object": "dbo.Product" },\n      "permissions": [\n        { "role": "reader", "actions": ["read"] }\n      ]\n    }\n  }\n}`, 
    explain: 'This uses the current DAB 2.x schema shape: typed source metadata, string action names, and an environment reference for the connection string. Pin the schema/runtime version used by your deployment and validate the config before release.',
    trap: 'A role name in this file does not authenticate callers. Configure identity-to-role mapping, inspect effective permissions (including DAB 2.x role inheritance), and validate against the schema for the pinned runtime.',
    scenario: 'A product API should expose read-only catalog data. Map only the intended table/view, grant the reader role only read, and validate REST and GraphQL output before deployment.'
  },
  'REST and GraphQL entities: caching, pagination, search and filtering': {
    overview: 'REST and GraphQL entities expose database-backed records. Pagination bounds result size; filters and search shape the query; caching can reduce repeated reads when freshness allows.',
    why: 'These API features protect database capacity and make client behavior predictable. Authorization must be applied before returning or caching sensitive rows.',
    code: `# DAB REST: first page and cursor continuation\nGET /api/products?$filter=category eq 'Books'&$orderby=Name&$first=25\nGET /api/products?$filter=category eq 'Books'&$orderby=Name&$first=25&$after=<cursor>\n\n# DAB GraphQL uses first/after arguments\nproducts(first: 25, after: "<cursor>") { ... }`,
    explain: 'DAB REST uses the $first and $after query parameters; GraphQL passes first and after as field arguments. Confirm the deployed DAB version’s filtering and caching configuration.',
    trap: 'Unbounded collections and expensive nested GraphQL selections can overwhelm a database. Cache keys must include authorization scope; a global cache can leak one tenant’s rows to another.',
    scenario: 'A tenant-aware product endpoint adds pagination and caching. Enforce tenant filters in the database query, include tenant in cache scope, and set a maximum page size.'
  },
  'Configure REST or GraphQL endpoints': {
    overview: 'Endpoint configuration defines which protocol is available, its route, authentication behavior, allowed origins, and limits such as request size or query depth.',
    why: 'A well-configured endpoint provides a stable contract while reducing accidental exposure and resource exhaustion.',
    code: `# Endpoint deployment review\nProtocol: REST and/or GraphQL as required\nRoute: explicit and documented\nAuthentication: required identity provider\nCORS: approved origins only\nLimits: request size, depth, page size\nObservability: status, latency, request ID`,
    explain: 'Configure the endpoint in the API host or DAB runtime using the schema for the deployed version; place network and identity controls in their appropriate layers.',
    trap: 'CORS only controls browser cross-origin behavior and is not access control. Validate endpoint auth independently of the client UI and avoid enabling unused routes.',
    scenario: 'A service requires a GraphQL catalog route for one trusted front end. Enable only that route, require identity, set query and pagination limits, and verify unauthenticated requests fail.'
  },
  'Expose database objects, procedures, views and GraphQL relationships': {
    overview: 'An API layer can expose tables, views, procedures, and relationships. Choose a narrow public contract rather than mirroring every internal database object.',
    why: 'Views and procedures can preserve a stable shape and database-side rules; relationships let clients navigate linked entities but may increase query cost.',
    code: `-- Prefer a narrow public view\nCREATE VIEW api.vw_ProductCatalog AS\nSELECT ProductId, Name, CategoryId, Price\nFROM dbo.Product\nWHERE IsPublished = 1;\n-- Expose the view with read permission;\n-- expose commands separately and deliberately.`,
    explain: 'The view hides internal columns and filters unpublished rows. Configure the API entity to use this object and define relationships only when their authorization and query behavior are understood.',
    trap: 'A hidden UI field is not a database security boundary. Procedures may have side effects; relationships can expose join paths or enable costly nested queries.',
    scenario: 'A GraphQL client needs products and categories, but not supplier costs. Expose a restricted view and a scoped relationship; test every query as the actual API role.'
  },
  'Configure and deploy DAB': {
    overview: 'Deploying Data API builder means packaging the correct config, supplying secure connection settings, hosting the runtime, and validating its health and permissions after rollout.',
    why: 'A valid local config can still fail in cloud due to identity, network, secret, schema-version, or database permission differences.',
    code: `# Illustrative release sequence\ndab validate --config dab-config.json\n# Inject secure connection settings at runtime.\ndab start --config dab-config.json\n# In deployment, use a managed service and\n# health check; do not expose local dev mode.`,
    explain: 'Use the commands supported by the pinned DAB CLI version. Production hosting should use managed process lifecycle, TLS, restricted networking, and monitored health checks.',
    trap: 'Do not expose a developer workstation process as a production API. Pin runtime versions and verify secret injection, identity, CORS, database permissions, and rollback.',
    scenario: 'Move a validated DAB API from local development to a managed host. Set production identity and network rules, deploy through CI, then test health, read scope, and denied writes.'
  },
  'Azure Monitor, Application Insights and Log Analytics': {
    overview: 'Azure Monitor collects platform metrics and diagnostic logs. Application Insights tracks application requests and dependencies; Log Analytics queries retained logs with Kusto Query Language (KQL).',
    why: 'Correlating API latency, SQL dependency duration, errors, and resource metrics helps distinguish application delay from database pressure.',
    code: `// KQL example in Log Analytics\nrequests\n| where timestamp > ago(1h)\n| summarize requests=count(),\n    p95=percentile(duration, 95),\n    failures=countif(success == false)\n  by operation_Name\n| order by p95 desc`,
    explain: 'The query filters to the last hour and summarizes request count, 95th-percentile duration, and failures by operation. Tables and field names depend on the data source and instrumentation.',
    trap: 'Metrics and logs are different signals and may have sampling or ingestion delay. Do not log secrets, full tokens, or unnecessary SQL parameters.',
    scenario: 'Users report slow checkout. Correlate Application Insights dependency spans with Azure SQL resource metrics and query telemetry to locate the slow segment.'
  },
  'Change handling with CES, CDC, Change Tracking, SQL trigger binding or Logic Apps': {
    overview: 'Change Event Streaming (CES), Change Data Capture (CDC), Change Tracking, SQL trigger bindings, and Logic Apps expose changes through different guarantees and operating models.',
    why: 'Select by whether consumers need changed values, row identity, low-latency events, replay, ordering, or only a signal to resynchronize.',
    code: `-- Change Tracking consumer pattern (outline)\nDECLARE @lastVersion bigint = @savedVersion;\nSELECT ct.SYS_CHANGE_VERSION, ct.SYS_CHANGE_OPERATION,\n       ct.OrderId\nFROM CHANGETABLE(CHANGES dbo.[Order], @lastVersion) AS ct;\n-- Persist the new checkpoint only after\n-- the downstream batch commits.`,
    explain: 'Change Tracking identifies changed rows and operations for synchronization; it does not store every historical column value. Coordinate the checkpoint with downstream commit.',
    trap: 'CDC, Change Tracking, CES, trigger bindings, and Logic Apps are not interchangeable. Retention, delivery, transaction boundaries, duplicate events, and retry behavior differ.',
    scenario: 'An integration syncs order updates to another service. Compare Change Tracking for polling with CDC or event-based options, then design an idempotent consumer and checkpoint recovery.'
  },
  'Evaluate external models: modality, language, size and structured output': {
    overview: 'Evaluate a model against the actual task: input and output modality, supported languages, context window, latency, throughput, structured output, availability, and cost.',
    why: 'A benchmark score alone does not show whether a model follows your schema, handles your language, or fits the workload and data boundary.',
    code: `-- Model evaluation record\nSELECT ModelName, Task, Language,\n       SchemaPassRate, p95LatencyMs,\n       CostPer1000Requests\nFROM evaluation.ModelRun\nWHERE DatasetVersion = @datasetVersion;`,
    explain: 'Track results by dataset and model version. Include both quality and operational measurements so a deployment decision can be reproduced.',
    trap: 'Do not select on parameter count or a vendor leaderboard alone. Test representative prompts, no-answer cases, multilingual inputs, and structured-output failures.',
    scenario: 'Choose a model for extracting invoice fields in English and Hindi. Compare schema-valid rate, field accuracy, latency, cost, and approved data handling on a held-out set.'
  },
  'Create and manage external models': {
    overview: 'An external model definition connects a database workload to a model endpoint and its contract. Lifecycle tasks include identity, endpoint configuration, version changes, monitoring, and retirement.',
    why: 'Model calls are distributed dependencies. A database object can make invocation convenient, but the endpoint and model remain independently versioned services.',
    code: `-- Lifecycle record (illustrative)\nCREATE TABLE ai.ModelEndpointRegistry (\n  ModelKey sysname PRIMARY KEY,\n  EndpointName sysname NOT NULL,\n  ModelVersion varchar(40) NOT NULL,\n  Enabled bit NOT NULL,\n  ReviewedAt datetime2 NOT NULL\n    DEFAULT sysdatetime()\n);`,
    explain: 'Keep endpoint configuration and lifecycle metadata explicit. Use the product’s supported model-registration feature for execution; never store credentials in this registry.',
    trap: 'Changing an endpoint model can change embeddings, output format, latency, and cost. Version and test the contract; protect credentials and provide a rollback path.',
    scenario: 'A provider retires a model version. Register the replacement, run compatibility and quality evaluations, switch traffic gradually, and retain a rollback option.'
  },
  'Embedding maintenance: triggers, Change Tracking, Functions, Logic Apps, CDC, CES and Foundry': {
    overview: 'Embedding maintenance keeps vectors synchronized with source content. A change signal identifies work; a worker chunks and embeds content, writes results, and advances a durable checkpoint.',
    why: 'Embedding calls are slower and costlier than ordinary updates. Asynchronous, idempotent processing avoids holding database transactions open while calling a model.',
    code: `-- Durable work queue pattern\nCREATE TABLE ai.EmbeddingWork (\n  DocumentId bigint NOT NULL,\n  ContentVersion rowversion NOT NULL,\n  EnqueuedAt datetime2 NOT NULL DEFAULT sysdatetime(),\n  CONSTRAINT PK_EmbeddingWork\n    PRIMARY KEY (DocumentId, ContentVersion)\n);`,
    explain: 'A trigger or change feed can enqueue the changed document version. A worker claims work, generates vectors outside the transaction, then commits only if the source version still matches.',
    trap: 'Do not call remote models inside long-running write transactions. Handle retries, duplicate events, deletes, content-version races, provider throttling, and checkpoint retention.',
    scenario: 'A document is edited twice while the first embedding request is in flight. Version the work item and prevent the stale result from overwriting the vector for the latest text.'
  },
  'Choose columns for embeddings': {
    overview: 'An embedding represents selected content as a numeric vector. Choose columns that express the meaning users search for, and keep identifiers, permissions, and volatile metadata separate.',
    why: 'Embedding the wrong fields can dilute relevance, expose sensitive values to a model, or make results impossible to map back to authorized source rows.',
    code: `SELECT DocumentId,\n       CONCAT_WS(N' ', Title, Summary, Body)\n         AS EmbeddingText,\n       TenantId, Classification\nFROM dbo.Document\nWHERE IsSearchable = 1;`,
    explain: 'Title, summary, and body form the semantic text input. Tenant and classification fields remain structured filters for authorization and retrieval.',
    trap: 'Do not embed primary keys, secrets, or fields with no retrieval value. The model provider may process the text; minimize and classify content before sending it.',
    scenario: 'A policy search includes title, policy text, effective date, and department. Embed semantic content, preserve dates and department as filters, and enforce user authorization before retrieval.'
  },
  'Design chunks for embeddings': {
    overview: 'Chunking divides long content into passages that fit the model and retrieval context. Chunk boundaries determine what evidence can be retrieved and how much context is sent to a language model.',
    why: 'Chunks should preserve coherent meaning and useful source metadata while respecting the model’s token budget.',
    code: `-- Store passage identity and provenance\nCREATE TABLE ai.DocumentChunk (\n  DocumentId bigint NOT NULL,\n  ChunkOrdinal int NOT NULL,\n  ContentVersion int NOT NULL,\n  Passage nvarchar(max) NOT NULL,\n  TokenCount int NOT NULL,\n  CONSTRAINT PK_DocumentChunk\n    PRIMARY KEY (DocumentId, ContentVersion, ChunkOrdinal)\n);`,
    explain: 'The composite key preserves passage order by document version. Store source offsets or section metadata as needed to reconstruct citations and refresh only affected chunks.',
    trap: 'One huge chunk weakens precision; tiny fragments lose context. Character count is not token count, and overlap increases storage and duplicate retrieval.',
    scenario: 'A handbook has headings, tables, and code examples. Compare heading-aware chunks with fixed-size splits, then measure retrieval quality and citation accuracy.'
  },
  'Generate embeddings': {
    overview: 'Embedding generation sends prepared text to an embedding model and stores a vector with its model version, dimensions, and source version.',
    why: 'Query and document vectors must be generated compatibly so distance ranking is meaningful.',
    code: `-- Persist vector provenance with each chunk\nCREATE TABLE ai.ChunkEmbedding (\n  DocumentId bigint NOT NULL,\n  ChunkOrdinal int NOT NULL,\n  ModelName sysname NOT NULL,\n  ModelVersion varchar(40) NOT NULL,\n  Dimensions int NOT NULL,\n  Embedding vector(1536) NOT NULL\n);`,
    explain: 'The vector dimension is illustrative and must match the selected model and target feature. Keep model provenance so vectors can be re-generated during upgrades.',
    trap: 'Do not mix vectors from incompatible models or dimensions in one search space. Handle rate limits, partial batches, PII controls, and failed requests.',
    scenario: 'A batch job embeds 10,000 document chunks and stops halfway. Resume idempotently from recorded source versions without duplicating or mislabeling successful vectors.'
  },
  'Choose full-text, vector and hybrid search': {
    overview: 'Full-text search matches linguistic terms and phrases; vector search ranks embedding similarity; hybrid search combines lexical and semantic signals.',
    why: 'The query’s intent determines the retrieval signal. Exact identifiers and error codes often benefit from lexical search, while paraphrase benefits from semantic vectors.',
    code: `-- Search design matrix\n-- Exact product code: lexical/full-text\n-- Paraphrased symptom: vector similarity\n-- Code + natural-language intent: hybrid\n-- Evaluate precision, recall, latency, and\n-- authorization on representative queries.`,
    explain: 'Start with example queries and expected relevant passages. Compare each method and a hybrid ranking rather than assuming one search type is universally best.',
    trap: 'Vector search is not exact keyword search. Full-text is not semantic similarity. Hybrid requires score normalization or rank fusion and must be evaluated end to end.',
    scenario: 'Support users search by both error code and “the app freezes after login.” Use lexical retrieval for the code, vector retrieval for the symptom, and test hybrid results.'
  },
  'Implement full-text search': {
    overview: 'Full-text search tokenizes text into a searchable catalog and supports word, phrase, prefix, and linguistic queries through CONTAINS or FREETEXT.',
    why: 'It is suited to lexical retrieval over document text and can match word forms using language-specific tokenization.',
    code: `CREATE FULLTEXT CATALOG ProductCatalog;\nCREATE FULLTEXT INDEX ON dbo.KnowledgeArticle\n  (Title LANGUAGE 1033, Body LANGUAGE 1033)\n  KEY INDEX PK_KnowledgeArticle;\n\nSELECT ArticleId, Title\nFROM dbo.KnowledgeArticle\nWHERE CONTAINS((Title, Body), '"reset password"');`,
    explain: 'The unique key index identifies rows in the full-text index. LANGUAGE influences word breaking and stemming; CONTAINS expresses a lexical phrase search.',
    trap: 'A full-text index is distinct from a B-tree index. Tokenization, stoplists, population, language, and Azure/Fabric service support affect results and operations.',
    scenario: 'A knowledge base needs phrase and prefix search with English stemming. Define the language, key index, catalog lifecycle, and an expected-result test set.'
  },
  'Vector data type, index and dimensions': {
    overview: 'A vector stores an ordered list of numeric coordinates. Its dimension is the number of values; supported type, precision, index type, and maximum dimension vary by SQL product and release.',
    why: 'Query and document vectors must have compatible dimensions and normalization. An index trades memory and build time for faster approximate retrieval.',
    code: `-- Illustrative schema; verify supported dimension\nCREATE TABLE ai.Passage (\n  PassageId bigint PRIMARY KEY,\n  Embedding vector(1536) NOT NULL\n);\nSELECT VECTORPROPERTY(Embedding, 'Dimensions')\nFROM ai.Passage;`,
    explain: 'The declared vector dimension must match the embedding model output. VECTORPROPERTY can inspect vector metadata on supported products.',
    trap: 'Do not assume every SQL engine supports the same vector syntax, dimension limit, metric, or index. Validate zero vectors, precision, null behavior, and model output before loading.',
    scenario: 'A model upgrade changes output from 768 to 1536 dimensions. Plan a versioned column or table migration and re-embed before directing queries to the new index.'
  },
  'VECTOR_NORMALIZE, VECTOR_DISTANCE, VECTORPROPERTY and VECTOR_SEARCH': {
    overview: 'Vector functions normalize values, calculate a distance or similarity, inspect vector metadata, and search an indexed vector column on supported SQL platforms.',
    why: 'Function choice affects metric semantics and whether a query can use an index. Match the metric and normalization to the embedding model and search design.',
    code: `DECLARE @query vector(1536) = @embedding;\nSELECT TOP (10) PassageId,\n       VECTOR_DISTANCE('cosine', Embedding, @query) AS Distance,\n       VECTORPROPERTY(Embedding, 'Dimensions') AS Dims\nFROM ai.Passage\nORDER BY Distance;`,
    explain: 'The query ranks candidates by cosine distance and reports the stored vector dimension. Lower distance is closer for the selected distance function; verify exact function ordering and type support for the engine.',
    trap: 'Distance and similarity scores are not interchangeable. Normalization is not always required for every metric; VECTOR_SEARCH syntax and index behavior are product/version-specific.',
    scenario: 'An engineer changes from cosine to Euclidean distance. Confirm vector normalization assumptions, compare known nearest neighbors, and rerun relevance and latency measurements.'
  },
  'Choose ANN or ENN search': {
    overview: 'Exact Nearest Neighbor (ENN) compares candidates exhaustively for an exact result over the searched set. Approximate Nearest Neighbor (ANN) uses an index to reduce latency with possible recall loss.',
    why: 'Choose by the accuracy, latency, and scale requirement, and measure ANN against an ENN baseline on representative queries.',
    code: `-- Evaluation outline\nSELECT QueryId,\n       ExactRecallAt10, ApproxRecallAt10,\n       ExactLatencyMs, ApproxLatencyMs\nFROM evaluation.VectorSearchRun\nORDER BY QueryId;`,
    explain: 'Recall@10 measures how many of the exact top ten appear in the approximate top ten. Add workload p95 latency and memory/index cost to the decision.',
    trap: 'ANN is not guaranteed to return the exact nearest rows. ENN can be too costly at scale; an index setting that improves recall may increase latency or memory.',
    scenario: 'A support search needs p95 below 100 ms while retaining at least 95% recall@10. Benchmark ANN settings against ENN using a held-out set before release.'
  },
  'Evaluate vector index types and metrics': {
    overview: 'Vector index algorithms organize vectors for retrieval, while distance metrics define what “near” means. Select both from model geometry, product support, and measured workload.',
    why: 'A metric mismatch can make relevant results rank poorly even when the index is fast. Index type and build parameters affect latency, recall, and resource use.',
    code: `-- Compare measured configurations\nSELECT IndexType, Metric, BuildTimeSec,\n       RecallAt10, P95LatencyMs, MemoryMb\nFROM evaluation.VectorIndexRun\nWHERE DatasetVersion = @version\nORDER BY P95LatencyMs;`,
    explain: 'Compare configurations on the same dataset, query set, k, filters, and hardware. Include build/refresh cost and not just steady-state latency.',
    trap: 'Cosine, dot product, and Euclidean distance have different assumptions. A benchmark from another dataset or model does not prove your index is suitable.',
    scenario: 'A retrieval pipeline evaluates two index types and cosine versus Euclidean metrics. Fix the corpus and query set, measure recall/latency, then justify the production choice.'
  },
  'Implement vector search': {
    overview: 'Vector search embeds a query with a compatible model, compares it to stored passage vectors, applies trusted filters, and returns the most relevant authorized candidates.',
    why: 'The retrieval query is a security and relevance boundary: the model should only receive passages the user is allowed to see.',
    code: `-- Exact ranking example; index/search syntax varies\nSELECT TOP (5) PassageId, DocumentId, Text,\n       VECTOR_DISTANCE('cosine', Embedding, @q) AS Distance\nFROM ai.Passage\nWHERE TenantId = @trustedTenantId\nORDER BY Distance;`,
    explain: 'The tenant filter is derived from the authenticated request, not from user prompt text. The database ranks eligible passages and returns only the selected top results.',
    trap: 'Do not trust model-generated filters or tenant IDs. Check metric, top-k, vector dimension, ANN index use, and platform-specific function support.',
    scenario: 'A user searches company procedures. Generate a query vector, restrict to their authorized department before ranking, and attach passage IDs and titles for citations.'
  },
  'Implement hybrid search': {
    overview: 'Hybrid search runs lexical and vector retrieval for the same query, then combines the candidate lists or scores into one ranked set.',
    why: 'Lexical matching preserves exact terms; vector similarity retrieves semantically related wording. Fusion can improve coverage when evaluated on the actual query set.',
    code: `-- Conceptual hybrid pipeline\n-- 1. Get lexical candidates with ranks.\n-- 2. Get vector candidates with ranks.\n-- 3. Fuse by passage ID.\n-- 4. Apply trusted authorization filters.\n-- 5. Return top-k with provenance.`,
    explain: 'Both systems must return a shared passage identifier. Normalize or fuse ranks and preserve authorization predicates in every retrieval branch.',
    trap: 'Raw BM25 and vector-distance scores are on different scales. Do not add them blindly; evaluate fusion methods and avoid candidate lists that omit critical exact matches.',
    scenario: 'A query contains a product code and a natural-language symptom. Combine full-text and vector candidates, use rank fusion, and verify that the exact-code passage stays visible.'
  },
  'Reciprocal rank fusion (RRF)': {
    overview: 'Reciprocal Rank Fusion combines ranked lists without requiring their scores to share a scale. Each item earns a contribution based on its rank in each list.',
    why: 'RRF is a practical baseline for combining lexical and vector rankings when score calibration is difficult.',
    code: `-- RRF score for an item in two ranked lists\nSELECT PassageId,\n       SUM(1.0 / (60 + RankPosition)) AS RrfScore\nFROM (\n  SELECT PassageId, RankPosition FROM LexicalRank\n  UNION ALL\n  SELECT PassageId, RankPosition FROM VectorRank\n) AS candidates\nGROUP BY PassageId\nORDER BY RrfScore DESC;`,
    explain: 'A result appearing near the top of either list receives more weight; repeated presence across lists adds contributions. The constant (here 60) is a tunable smoothing parameter.',
    trap: 'RRF does not understand relevance labels or fix poor candidate generation. Deduplicate IDs and apply access controls consistently before exposing the final ranking.',
    scenario: 'Lexical search ranks an exact error code first while vector search ranks a useful paraphrase first. Fuse their ranks and inspect whether the combined top five satisfy user intent.'
  },
  'Evaluate vector and hybrid search performance': {
    overview: 'Evaluate search quality and operations together: relevance, recall, latency percentiles, throughput, index build/refresh time, memory, and filter selectivity.',
    why: 'A faster search that misses critical evidence may be worse; a highly relevant result that times out under concurrency also fails production needs.',
    code: `SELECT SearchMode, QuerySet,\n       AVG(RecallAt10) AS MeanRecall,\n       MAX(P95LatencyMs) AS WorstP95Ms,\n       AVG(ResultsWithEvidence) AS EvidenceRate\nFROM evaluation.SearchBenchmark\nGROUP BY SearchMode, QuerySet;`,
    explain: 'Compare modes on the same labeled query set. Include no-answer and exact-identifier queries, and measure at expected concurrency and data scale.',
    trap: 'Do not report only average latency or one hand-picked query. Track failures, cold starts, tenant filters, freshness after updates, and quality by query class.',
    scenario: 'A hybrid index change reduces p95 latency but drops exact-code recall. Segment metrics by query class and tune candidate generation before accepting the release.'
  },
  'Identify RAG use cases': {
    overview: 'Retrieval-Augmented Generation (RAG) retrieves current, authorized evidence and gives it to a language model to draft a grounded response.',
    why: 'RAG fits questions that need changing or private source facts with traceable passages. It does not make the model authoritative or guarantee correctness.',
    code: `-- RAG suitability questions\n-- Is the answer in a maintained source?\n-- Can access be checked before retrieval?\n-- Is a cited, concise answer useful?\n-- Can you return “not found” safely?\n-- Would deterministic SQL be better?`,
    explain: 'Use a deterministic SQL query for exact structured facts when that is simpler. Use RAG when natural-language synthesis over authorized text adds value.',
    trap: 'Do not use RAG as an authorization mechanism or for decisions needing guaranteed exact calculation. Retrieved context can be incomplete, stale, or adversarial.',
    scenario: 'Employees ask questions about changing HR policy documents. RAG can retrieve versioned policy passages with access filters and citations, while payroll totals should use deterministic queries.'
  },
  'Create prompts with sp_invoke_external_rest_endpoint': {
    overview: 'sp_invoke_external_rest_endpoint can call a supported external REST endpoint from Azure SQL Database. A prompt and payload must follow the provider’s API contract and the database’s configured outbound controls.',
    why: 'Prompt construction controls the task and context sent to the model; endpoint configuration controls identity, networking, timeouts, and data exposure.',
    code: `DECLARE @payload nvarchar(max) =\n  JSON_OBJECT('messages': JSON_ARRAY(\n    JSON_OBJECT('role':'system',\n      'content':'Answer only from supplied evidence.'),\n    JSON_OBJECT('role':'user',\n      'content':@authorizedContext)));\nDECLARE @response nvarchar(max);\nEXEC sys.sp_invoke_external_rest_endpoint\n  @url = N'https://<approved-endpoint>/chat',\n  @method = 'POST',\n  @headers = N'{"Content-Type":"application/json"}',\n  @payload = @payload,\n  @response = @response OUTPUT;`,
    explain: 'The system message sets response expectations and the user content supplies authorized evidence. The procedure invokes the endpoint and returns a response envelope; authentication, URL, and body are provider-specific.',
    trap: 'Prompt text cannot grant or restrict data access. Avoid sensitive context not needed for the answer; configure supported credentials and endpoint allowlists outside prompt content.',
    scenario: 'A policy assistant sends three authorized passages to an endpoint. Include source IDs, ask for citations, set bounded request size, and handle timeout or refusal responses.'
  },
  'Convert structured data to JSON for language models': {
    overview: 'Structured rows must be shaped into compact JSON before a language model can reason over them. Select only the fields needed and preserve types and provenance.',
    why: 'A predictable JSON schema makes model requests easier to validate and reduces accidental exposure and token cost.',
    code: `SELECT OrderId, Status, Total\nFROM dbo.[Order]\nWHERE CustomerId = @customerId\nFOR JSON PATH, ROOT('orders');\n\n-- Modern constructors are available only\n-- on supported target versions.`,
    explain: 'FOR JSON PATH creates an array of named objects under a root. Filter and authorize rows before serialization; avoid sending unrelated columns.',
    trap: 'JSON encoding is not redaction. Do not pass secrets or unnecessary personal data. Verify null, date, decimal, size, and escaping behavior for the chosen JSON constructor.',
    scenario: 'A customer asks for a summary of recent orders. Serialize only that customer’s permitted order ID, status, and total, then validate payload size and schema before the model call.'
  },
  'Send results to a language model': {
    overview: 'Sending results means packaging relevant, authorized evidence with the provider’s required request format and calling the endpoint through a supported authenticated channel.',
    why: 'The database-to-model boundary introduces network failure, rate limits, cost, sensitive-data processing, and an untrusted response.',
    code: `-- Request/response workflow (outline)\n-- 1. Retrieve only authorized rows.\n-- 2. Serialize a bounded context payload.\n-- 3. Call an approved endpoint with identity.\n-- 4. Capture status and request ID.\n-- 5. Handle timeout, throttling, and refusal.`,
    explain: 'Implement provider-specific HTTP method, headers, API version, and body. Use bounded retries for transient failures and avoid retrying non-idempotent actions blindly.',
    trap: 'Do not send raw query results wholesale. Do not block a write transaction during a slow model call or log authorization headers and full confidential prompts.',
    scenario: 'A database-backed assistant intermittently receives 429 and timeout responses. Add backoff with limits, request correlation, payload bounds, and a safe user-facing fallback.'
  },
  'Extract model responses': {
    overview: 'Model responses arrive in a provider-specific envelope that may include status, refusal information, content blocks, structured output, or errors. Parse the intended field and validate it.',
    why: 'A successful HTTP status does not guarantee a valid business answer. Applications must handle missing fields, malformed JSON, refusals, and unsupported output.',
    code: `-- Illustrative extraction from a response body\nSELECT JSON_VALUE(@response,\n  '$.choices[0].message.content') AS Content;\n-- Validate required fields and schema.\n-- Reject invalid or unexpected response shapes.`,
    explain: 'JSON_VALUE extracts one scalar string from this illustrative chat-completion envelope. Other APIs use different property paths or content arrays; follow the endpoint’s schema.',
    trap: 'Never treat extracted content as executable SQL, trusted HTML, or proof of a real-world fact. Validate structured output and keep refusal/error handling separate from successful content.',
    scenario: 'A caller expects JSON with an integer priority but receives plain refusal text. Detect the refusal path, validate the schema, and return a safe status rather than coercing it into a record.'
  }
};
