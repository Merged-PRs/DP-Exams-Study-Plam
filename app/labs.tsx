'use client';

import { useEffect, useMemo, useState } from 'react';
import { skillGuides } from './skill-guides';
import LabDashboard, { type DashboardDomain, type DashboardLab } from './lab-dashboard';
import CurriculumLabWorkspace, { type TopicLab } from './curriculum-lab';
import ProjectWorkspace, { projects, type Project } from './project-labs';
import './labs.css';

type View = 'dashboard' | 'overview' | 'setup' | 'guided' | 'exercises' | 'check';
type Status = 'Not started' | 'Learning' | 'Practiced' | 'Completed' | 'Mastered';
type LabProgress = {
  startedAt?: string;
  lastAttempt?: string;
  completedAt?: string;
  completedSteps: string[];
  attemptedExercises: string[];
  quizScore: number | null;
};
type SavedProgress = Record<string, LabProgress>;

const STORAGE_KEY = 'dp800-labs-v1';
const LAB_ID = 'relational-database-design';

const fullScript = `/* DP-800 Sprint · Relational database design lab
   Target: SQL Server 2019 or later, SQL Server Developer or Express.
   Run once in SSMS against a local development instance. The script creates
   a new lab-only database and stops if that database already exists. */
USE master;
GO
IF DB_ID(N'DP800_RelationalLab') IS NOT NULL
BEGIN
    ;THROW 51000, 'DP800_RelationalLab already exists. Use a fresh lab database or intentionally remove the lab database before rerunning.', 1;
END;
GO
CREATE DATABASE DP800_RelationalLab;
GO
USE DP800_RelationalLab;
GO

CREATE TABLE dbo.Customer
(
    CustomerId int IDENTITY(1,1) NOT NULL,
    Email nvarchar(254) NOT NULL,
    FirstName nvarchar(80) NOT NULL,
    LastName nvarchar(80) NOT NULL,
    CreatedAt datetime2(0) NOT NULL
        CONSTRAINT DF_Customer_CreatedAt DEFAULT SYSUTCDATETIME(),
    CONSTRAINT PK_Customer PRIMARY KEY (CustomerId),
    CONSTRAINT UQ_Customer_Email UNIQUE (Email)
);
GO

CREATE TABLE dbo.Product
(
    ProductId int IDENTITY(1,1) NOT NULL,
    SKU varchar(24) NOT NULL,
    ProductName nvarchar(120) NOT NULL,
    UnitPrice decimal(10,2) NOT NULL,
    IsActive bit NOT NULL CONSTRAINT DF_Product_IsActive DEFAULT (1),
    CONSTRAINT PK_Product PRIMARY KEY (ProductId),
    CONSTRAINT UQ_Product_SKU UNIQUE (SKU),
    CONSTRAINT CK_Product_UnitPrice CHECK (UnitPrice >= 0)
);
GO

CREATE TABLE dbo.SalesOrder
(
    OrderId bigint IDENTITY(1,1) NOT NULL,
    CustomerId int NOT NULL,
    OrderDate datetime2(0) NOT NULL
        CONSTRAINT DF_SalesOrder_OrderDate DEFAULT SYSUTCDATETIME(),
    Status varchar(12) NOT NULL
        CONSTRAINT DF_SalesOrder_Status DEFAULT ('Pending'),
    CONSTRAINT PK_SalesOrder PRIMARY KEY (OrderId),
    CONSTRAINT FK_SalesOrder_Customer FOREIGN KEY (CustomerId)
        REFERENCES dbo.Customer (CustomerId),
    CONSTRAINT CK_SalesOrder_Status CHECK (Status IN ('Pending', 'Paid', 'Cancelled'))
);
GO

CREATE TABLE dbo.SalesOrderLine
(
    OrderId bigint NOT NULL,
    LineNumber tinyint NOT NULL,
    ProductId int NOT NULL,
    Quantity int NOT NULL,
    UnitPriceAtSale decimal(10,2) NOT NULL,
    CONSTRAINT PK_SalesOrderLine PRIMARY KEY (OrderId, LineNumber),
    CONSTRAINT FK_SalesOrderLine_Order FOREIGN KEY (OrderId)
        REFERENCES dbo.SalesOrder (OrderId),
    CONSTRAINT FK_SalesOrderLine_Product FOREIGN KEY (ProductId)
        REFERENCES dbo.Product (ProductId),
    CONSTRAINT CK_SalesOrderLine_Quantity CHECK (Quantity > 0),
    CONSTRAINT CK_SalesOrderLine_UnitPrice CHECK (UnitPriceAtSale >= 0)
);
GO

-- Foreign keys protect relationships; these indexes help common lookup paths.
CREATE INDEX IX_SalesOrder_Customer_OrderDate
    ON dbo.SalesOrder (CustomerId, OrderDate DESC) INCLUDE (Status);
CREATE INDEX IX_SalesOrderLine_ProductId
    ON dbo.SalesOrderLine (ProductId);
GO

SET XACT_ABORT ON;
BEGIN TRY
    BEGIN TRANSACTION;

    INSERT dbo.Customer (Email, FirstName, LastName)
    VALUES (N'ava@example.test', N'Ava', N'Patel'),
           (N'noah@example.test', N'Noah', N'Kim');

    INSERT dbo.Product (SKU, ProductName, UnitPrice)
    VALUES ('LAP-100', N'Laptop', 1200.00),
           ('KEY-200', N'Keyboard', 79.99),
           ('MON-300', N'Monitor', 249.99);

    DECLARE @AvaId int = (SELECT CustomerId FROM dbo.Customer WHERE Email = N'ava@example.test');
    DECLARE @NoahId int = (SELECT CustomerId FROM dbo.Customer WHERE Email = N'noah@example.test');
    DECLARE @LaptopId int = (SELECT ProductId FROM dbo.Product WHERE SKU = 'LAP-100');
    DECLARE @KeyboardId int = (SELECT ProductId FROM dbo.Product WHERE SKU = 'KEY-200');
    DECLARE @MonitorId int = (SELECT ProductId FROM dbo.Product WHERE SKU = 'MON-300');
    DECLARE @AvaOrderId bigint;
    DECLARE @NoahOrderId bigint;

    INSERT dbo.SalesOrder (CustomerId, Status) VALUES (@AvaId, 'Paid');
    SET @AvaOrderId = CONVERT(bigint, SCOPE_IDENTITY());
    INSERT dbo.SalesOrder (CustomerId, Status) VALUES (@NoahId, 'Pending');
    SET @NoahOrderId = CONVERT(bigint, SCOPE_IDENTITY());

    INSERT dbo.SalesOrderLine (OrderId, LineNumber, ProductId, Quantity, UnitPriceAtSale)
    VALUES (@AvaOrderId, 1, @LaptopId, 1, 1200.00),
           (@AvaOrderId, 2, @KeyboardId, 2, 79.99),
           (@NoahOrderId, 1, @MonitorId, 1, 249.99);

    COMMIT TRANSACTION;
END TRY
BEGIN CATCH
    IF XACT_STATE() <> 0 ROLLBACK TRANSACTION;
    THROW;
END CATCH;
GO

-- Read the order facts from the normalized tables.
SELECT o.OrderId, c.FirstName, c.LastName, o.Status,
       p.ProductName, l.Quantity, l.UnitPriceAtSale,
       l.Quantity * l.UnitPriceAtSale AS LineTotal
FROM dbo.SalesOrder AS o
JOIN dbo.Customer AS c ON c.CustomerId = o.CustomerId
JOIN dbo.SalesOrderLine AS l ON l.OrderId = o.OrderId
JOIN dbo.Product AS p ON p.ProductId = l.ProductId
ORDER BY o.OrderId, l.LineNumber;

-- Sum paid orders only; an order-line price is the historical sale price.
SELECT c.CustomerId, c.FirstName, c.LastName,
       COUNT(DISTINCT o.OrderId) AS PaidOrderCount,
       SUM(l.Quantity * l.UnitPriceAtSale) AS PaidSpend
FROM dbo.Customer AS c
JOIN dbo.SalesOrder AS o ON o.CustomerId = c.CustomerId AND o.Status = 'Paid'
JOIN dbo.SalesOrderLine AS l ON l.OrderId = o.OrderId
GROUP BY c.CustomerId, c.FirstName, c.LastName
ORDER BY PaidSpend DESC;
GO

-- Optional negative test: run this one statement separately. It must be rejected.
-- INSERT dbo.Product (SKU, ProductName, UnitPrice) VALUES ('BAD-PRICE', N'Invalid', -1.00);
`;

const steps = [
  {
    id: 'connect', title: '1. Connect and confirm your engine', why: 'Know which SQL Server instance you are using before creating anything. This also proves the Database Engine is reachable.',
    code: `SELECT @@VERSION AS SqlServerVersion, DB_NAME() AS CurrentDatabase;`,
    output: 'One row. SqlServerVersion identifies the engine; CurrentDatabase is usually master before you create the lab database.',
    verify: 'In SSMS Object Explorer, expand Databases. The query runs without a connection error.',
    trouble: 'If connection fails, confirm the SQL Server service is running and use the correct instance name: localhost for a default instance or localhost\\SQLEXPRESS for Express.',
  },
  {
    id: 'model', title: '2. Model the business facts', why: 'Separate customers, products, orders, and order lines so each fact has one owner. The line stores the price at sale time because a product price can change later.',
    code: `-- Relationship map\n-- Customer 1 ── many SalesOrder\n-- SalesOrder 1 ── many SalesOrderLine\n-- Product 1 ── many SalesOrderLine\n-- SalesOrderLine key: (OrderId, LineNumber)`,
    output: 'A one-to-many relationship is represented by putting the parent key in the child table. The order line resolves the many-to-many relationship between orders and products.',
    verify: 'Before you continue, point to the foreign key column in each child table and explain which parent row it must match.',
    trouble: 'Do not store comma-separated product IDs in SalesOrder. That makes validation, joins, and per-product quantities difficult.',
  },
  {
    id: 'schema', title: '3. Create the tables and integrity rules', why: 'Keys identify rows; constraints reject invalid data at the database boundary. The database remains consistent even when writes come from different applications.',
    code: `CREATE TABLE dbo.Customer (\n    CustomerId int IDENTITY(1,1) NOT NULL,\n    Email nvarchar(254) NOT NULL,\n    FirstName nvarchar(80) NOT NULL,\n    LastName nvarchar(80) NOT NULL,\n    CreatedAt datetime2(0) NOT NULL\n        CONSTRAINT DF_Customer_CreatedAt DEFAULT SYSUTCDATETIME(),\n    CONSTRAINT PK_Customer PRIMARY KEY (CustomerId),\n    CONSTRAINT UQ_Customer_Email UNIQUE (Email)\n);\n\n-- The downloadable script defines Product, SalesOrder, and SalesOrderLine\n-- with their primary keys, foreign keys, CHECK rules, and defaults.`,
    output: 'SSMS reports “Commands completed successfully.” Object Explorer shows Customer, Product, SalesOrder, and SalesOrderLine under Tables.',
    verify: 'Run the catalog query from the lab script or expand each table. Confirm all four tables and named constraints exist.',
    trouble: 'If CREATE TABLE says the object already exists, this lab database has already been initialized. Do not repeatedly rerun the full script; use a new lab database or remove only this lab database after confirming it contains no work you need.',
  },
  {
    id: 'indexes', title: '4. Add indexes for known access paths', why: 'A primary key and a UNIQUE constraint create indexes. Foreign keys enforce relationships but do not automatically create an index on the referencing columns.',
    code: `CREATE INDEX IX_SalesOrder_Customer_OrderDate\n    ON dbo.SalesOrder (CustomerId, OrderDate DESC) INCLUDE (Status);\n\nCREATE INDEX IX_SalesOrderLine_ProductId\n    ON dbo.SalesOrderLine (ProductId);`,
    output: 'Two nonclustered indexes are created. They support customer order history and product-to-order-line lookups; they are not universally useful for every workload.',
    verify: 'In Object Explorer, expand a table → Indexes. Confirm both named indexes are present.',
    trouble: 'A duplicate index name means the script section already ran. Avoid adding overlapping indexes without measuring read benefit against write and storage cost.',
  },
  {
    id: 'seed', title: '5. Insert a small, related data set', why: 'Insert parent rows before child rows so every foreign key has a real target. A transaction keeps the sample inserts together if a statement fails.',
    code: `-- Run the complete seed block in the downloadable script.\n-- It inserts 2 customers, 3 products, 2 orders, and 3 order lines.\n-- SET XACT_ABORT ON plus TRY/CATCH rolls back the seed transaction on error.`,
    output: 'After successful seeding: Customer has 2 rows, Product 3, SalesOrder 2, and SalesOrderLine 3.',
    verify: 'Run SELECT COUNT(*) for each table. Compare the counts with the expected values above.',
    trouble: 'If you rerun the full script, the database guard intentionally stops before creating objects. This prevents duplicate or destructive setup.',
  },
  {
    id: 'query', title: '6. Query across the relationships', why: 'Joins follow the key relationships. The first query produces one row per order line; the aggregate totals only paid orders.',
    code: `SELECT c.FirstName, c.LastName,\n       COUNT(DISTINCT o.OrderId) AS PaidOrderCount,\n       SUM(l.Quantity * l.UnitPriceAtSale) AS PaidSpend\nFROM dbo.Customer AS c\nJOIN dbo.SalesOrder AS o\n  ON o.CustomerId = c.CustomerId AND o.Status = 'Paid'\nJOIN dbo.SalesOrderLine AS l ON l.OrderId = o.OrderId\nGROUP BY c.CustomerId, c.FirstName, c.LastName\nORDER BY PaidSpend DESC;`,
    output: 'One row: Ava Patel · 1 paid order · 1359.98. Noah’s pending order is excluded by the Status predicate.',
    verify: 'Run the final two SELECT statements in the script. Inspect both detail rows and the paid-order aggregate.',
    trouble: 'If totals multiply unexpectedly, check join cardinality before changing the SUM. COUNT(DISTINCT OrderId) protects the order count when an order has multiple lines.',
  },
  {
    id: 'validate', title: '7. Prove the constraints reject bad data', why: 'A valid design demonstrates both successful writes and rejected writes. The database, not a form, should enforce nonnegative prices and valid relationships.',
    code: `-- Uncomment and run separately. Expect a CHECK constraint error.\n-- INSERT dbo.Product (SKU, ProductName, UnitPrice)\n-- VALUES ('BAD-PRICE', N'Invalid', -1.00);\n\n-- Inspect rows to confirm the invalid write was not stored.\nSELECT SKU, ProductName, UnitPrice\nFROM dbo.Product\nORDER BY SKU;`,
    output: 'The negative price insert fails with a CHECK constraint violation. The following SELECT returns only the three valid sample products.',
    verify: 'Try changing the SKU to another unique value but leave the price negative; CK_Product_UnitPrice should still reject it.',
    trouble: 'SSMS stops a batch at the expected error. Highlight and execute the SELECT separately to inspect the valid rows.',
  },
];

const exercises = [
  {
    id: 'beginner', level: 'Beginner', title: 'Add a product safely',
    prompt: 'Add one active product named USB-C Hub, SKU HUB-001, priced at 49.95. Do not set ProductId, IsActive, or CreatedAt yourself.',
    hint: 'Insert only the columns that have no identity/default value or that you want to supply.',
    solution: `INSERT dbo.Product (SKU, ProductName, UnitPrice)\nVALUES ('HUB-001', N'USB-C Hub', 49.95);\n\nSELECT SKU, ProductName, UnitPrice, IsActive\nFROM dbo.Product\nWHERE SKU = 'HUB-001';`,
    explanation: 'ProductId is generated by IDENTITY and IsActive uses its DEFAULT constraint. The N prefix marks Unicode text. The SELECT confirms the stored values.',
  },
  {
    id: 'intermediate', level: 'Intermediate', title: 'Report every customer’s paid spend',
    prompt: 'Return one row per customer, including customers with no paid orders. Show the paid order count and paid spend as zero when none exists.',
    hint: 'Start from Customer and LEFT JOIN only paid orders. Use COALESCE for the aggregate and COUNT(DISTINCT) for order count.',
    solution: `SELECT c.CustomerId, c.FirstName, c.LastName,\n       COUNT(DISTINCT o.OrderId) AS PaidOrderCount,\n       COALESCE(SUM(l.Quantity * l.UnitPriceAtSale), 0.00) AS PaidSpend\nFROM dbo.Customer AS c\nLEFT JOIN dbo.SalesOrder AS o\n  ON o.CustomerId = c.CustomerId AND o.Status = 'Paid'\nLEFT JOIN dbo.SalesOrderLine AS l ON l.OrderId = o.OrderId\nGROUP BY c.CustomerId, c.FirstName, c.LastName\nORDER BY c.CustomerId;`,
    explanation: 'The status filter stays in the JOIN condition so customers without paid orders remain in the result. COUNT ignores NULL order IDs; COALESCE turns a missing sum into zero.',
  },
  {
    id: 'exam', level: 'Exam challenge', title: 'Create an order as one unit of work',
    prompt: 'For ava@example.test, create a Paid order with one Laptop and two Keyboards. Read IDs from the database, use the current product prices, and commit all rows together.',
    hint: 'Use a transaction with TRY/CATCH and XACT_STATE. Capture the new order ID immediately after inserting the parent order.',
    solution: `SET XACT_ABORT ON;\nDECLARE @CustomerId int, @LaptopId int, @KeyboardId int;\nDECLARE @OrderId bigint;\nDECLARE @LaptopPrice decimal(10,2), @KeyboardPrice decimal(10,2);\n\nSELECT @CustomerId = CustomerId FROM dbo.Customer WHERE Email = N'ava@example.test';\nSELECT @LaptopId = ProductId, @LaptopPrice = UnitPrice FROM dbo.Product WHERE SKU = 'LAP-100';\nSELECT @KeyboardId = ProductId, @KeyboardPrice = UnitPrice FROM dbo.Product WHERE SKU = 'KEY-200';\n\nBEGIN TRY\n    BEGIN TRANSACTION;\n    INSERT dbo.SalesOrder (CustomerId, Status) VALUES (@CustomerId, 'Paid');\n    SET @OrderId = CONVERT(bigint, SCOPE_IDENTITY());\n    INSERT dbo.SalesOrderLine (OrderId, LineNumber, ProductId, Quantity, UnitPriceAtSale)\n    VALUES (@OrderId, 1, @LaptopId, 1, @LaptopPrice),\n           (@OrderId, 2, @KeyboardId, 2, @KeyboardPrice);\n    COMMIT TRANSACTION;\n    SELECT @OrderId AS NewOrderId;\nEND TRY\nBEGIN CATCH\n    IF XACT_STATE() <> 0 ROLLBACK TRANSACTION;\n    THROW;\nEND CATCH;`,
    explanation: 'The transaction prevents a parent order from remaining without its lines when a later insert fails. SCOPE_IDENTITY returns the identity from the insert in the current scope.',
  },
];

const quiz = [
  { prompt: 'Which constraint guarantees that every order refers to a real customer?', choices: ['CHECK', 'FOREIGN KEY', 'DEFAULT'], answer: 1, why: 'A foreign key validates that the child value exists in the referenced parent key.' },
  { prompt: 'Why store UnitPriceAtSale on SalesOrderLine?', choices: ['To keep the historical price if Product.UnitPrice later changes', 'To avoid using decimal', 'Because foreign keys require it'], answer: 0, why: 'The product table holds the current catalog price; the line records the price agreed for this sale.' },
  { prompt: 'What does the CHECK constraint on Quantity do?', choices: ['Creates an index', 'Rejects values that do not satisfy Quantity > 0', 'Fills a missing value'], answer: 1, why: 'CHECK enforces a Boolean rule for inserted or updated rows.' },
];

const skills = ['Relational database design', 'Table keys and relationships', 'Primary and foreign keys', 'UNIQUE, CHECK, and DEFAULT constraints', 'Data types and sizing'];
const topics = ['Relational design', 'Tables and data types', 'Primary and foreign keys', 'Constraints', 'Indexes'];

const defaultProgress = (): LabProgress => ({ completedSteps: [], attemptedExercises: [], quizScore: null });
const dateLabel = (date?: string) => date ? new Date(date).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' }) : '—';
const percentage = (part: number, whole: number) => whole ? Math.round((part / whole) * 100) : 0;

function statusOf(progress?: LabProgress): Status {
  if (!progress?.startedAt) return 'Not started';
  const allSteps = progress.completedSteps.length === steps.length;
  const allExercises = progress.attemptedExercises.length === exercises.length;
  if (allSteps && allExercises && progress.quizScore === quiz.length) return 'Mastered';
  if (allSteps && progress.quizScore !== null && progress.quizScore >= 2) return 'Completed';
  if (allSteps) return 'Practiced';
  return 'Learning';
}

function makeProgress(): SavedProgress {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}') as SavedProgress;
    const existing = parsed[LAB_ID];
    if (existing && Array.isArray(existing.completedSteps) && Array.isArray(existing.attemptedExercises)) {
      return { ...parsed, [LAB_ID]: { ...defaultProgress(), ...existing } };
    }
    if (parsed && typeof parsed === 'object') return { ...parsed, [LAB_ID]: defaultProgress() };
  } catch { /* Start clean if storage is unavailable or malformed. */ }
  return { [LAB_ID]: defaultProgress() };
}

type SyllabusDomain = { id: string; title: string; groups: { name: string; skills: string[] }[] };
const slug = (value: string) => value.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const topicStatus = (p?: LabProgress): Status => {
  if (!p?.startedAt) return 'Not started';
  if (p.completedSteps.length >= 3 && p.attemptedExercises.length > 0 && p.quizScore === 3) return 'Mastered';
  if (p.completedSteps.length >= 3 && (p.quizScore ?? 0) >= 2) return 'Completed';
  if (p.completedSteps.length >= 3) return 'Practiced';
  return 'Learning';
};

export default function LabsPage({ syllabus, initialTopic, onOpenNotes, onOpenQuiz }: { syllabus: SyllabusDomain[]; initialTopic?: string; onOpenNotes: (topic: string) => void; onOpenQuiz: () => void }) {
  const [progress, setProgress] = useState<SavedProgress>({ [LAB_ID]: defaultProgress() });
  const [ready, setReady] = useState(false);
  const [view, setView] = useState<View>('dashboard');
  const [domainFilter, setDomainFilter] = useState('All domains');
  const [topicFilter, setTopicFilter] = useState('All topics');
  const [difficultyFilter, setDifficultyFilter] = useState('All levels');
  const [statusFilter, setStatusFilter] = useState('All statuses');
  const [activeStep, setActiveStep] = useState(0);
  const [editor, setEditor] = useState(steps[0].code);
  const [quizAnswers, setQuizAnswers] = useState<number[]>([]);
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [openLab, setOpenLab] = useState(false);
  const [selectedTopicLab, setSelectedTopicLab] = useState<TopicLab | null>(null);
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  useEffect(() => { setProgress(makeProgress()); setReady(true); }, []);
  useEffect(() => { if (ready) localStorage.setItem(STORAGE_KEY, JSON.stringify(progress)); }, [progress, ready]);

  const labProgress = progress[LAB_ID] || defaultProgress();
  const status = statusOf(progress[LAB_ID]);
  const quizScore = quizAnswers.reduce((sum, answer, index) => sum + (answer === quiz[index]?.answer ? 1 : 0), 0);

  const topicLabs = useMemo(() => syllabus.flatMap((domain) => domain.groups.flatMap((group) => group.skills.map((topic) => {
    const guide = skillGuides[topic];
    if (!guide) return null;
    return { id: `topic-${slug(topic)}`, topic, domainId: domain.id, domainTitle: domain.title, group: group.name, guide } satisfies TopicLab;
  }))).filter((item): item is TopicLab => Boolean(item)), [syllabus]);

  const dashboardDomains: DashboardDomain[] = useMemo(() => syllabus.map((domain) => ({
    id: domain.id, title: domain.title, topics: domain.groups.flatMap((group) => group.skills),
  })), [syllabus]);

  const dashboardLabs: DashboardLab[] = useMemo(() => {
    const relational: DashboardLab = { id: LAB_ID, topic: 'Tables, data types, size, columns and indexes', domainId: 'D1', domainTitle: 'Design and develop database solutions', group: 'Database objects', difficulty: 'Beginner to intermediate', minutes: 90, status: statusOf(progress[LAB_ID]), lastAttempt: progress[LAB_ID]?.lastAttempt, description: 'Build and validate a relational order database from a blank SQL Server environment.' };
    const uniqueTopics = topicLabs.filter((lab) => lab.topic !== relational.topic);
    return [relational, ...uniqueTopics.map((lab) => ({ id: lab.id, topic: lab.topic, domainId: lab.domainId, domainTitle: lab.domainTitle, group: lab.group, difficulty: /ledger|in-memory|MCP|RAG|vector|deadlock|Always Encrypted/i.test(lab.topic) ? 'Advanced' : /JSON|temporal|graph|partition|external|model|embedding|Data API|pipeline|Managed Identity/i.test(lab.topic) ? 'Intermediate' : 'Beginner to intermediate', minutes: 35, status: topicStatus(progress[lab.id]), lastAttempt: progress[lab.id]?.lastAttempt, description: lab.guide.overview } satisfies DashboardLab))];
  }, [syllabus, topicLabs, progress]);

  function openTopicLab(id: string) {
    const lab = topicLabs.find((item) => item.id === id);
    if (!lab) { setOpenLab(true); setView('overview'); return; }
    const now = new Date().toISOString();
    setProgress((all) => ({ ...all, [id]: { ...(all[id] || defaultProgress()), startedAt: all[id]?.startedAt || now, lastAttempt: now } }));
    setSelectedTopicLab(lab);
  }
  function openProject(id: string) {
    const project = projects.find((item) => item.id === id);
    if (!project) return;
    const key = `project-${id}`;
    const now = new Date().toISOString();
    setProgress((all) => ({ ...all, [key]: { ...(all[key] || defaultProgress()), startedAt: all[key]?.startedAt || now, lastAttempt: now } }));
    setActiveProject(project);
  }
  function saveLabProgress(id: string, value: LabProgress) {
    setProgress((all) => ({ ...all, [id]: value }));
  }

  const selectedTopicIndex = selectedTopicLab ? topicLabs.findIndex((item) => item.id === selectedTopicLab.id) : -1;
  const nextTopicLab = selectedTopicIndex >= 0 ? topicLabs[selectedTopicIndex + 1] : undefined;

  // Keep every hook above the conditional workspace returns so switching between
  // the catalog and a lab never changes LabsPage's hook order.
  const dashboard = useMemo(() => {
    const currentStatus = statusOf(progress[LAB_ID]);
    const complete = currentStatus === 'Completed' || currentStatus === 'Mastered';
    const inProgress = ['Learning', 'Practiced'].includes(currentStatus);
    const stepCount = progress[LAB_ID]?.completedSteps.length || 0;
    return { complete, inProgress, currentStatus, stepCount };
  }, [progress]);

  useEffect(() => {
    if (!initialTopic) return;
    const lab = topicLabs.find((item) => item.topic === initialTopic);
    if (initialTopic === 'Tables, data types, size, columns and indexes') {
      const now = new Date().toISOString();
      setProgress((all) => ({ ...all, [LAB_ID]: { ...(all[LAB_ID] || defaultProgress()), startedAt: all[LAB_ID]?.startedAt || now, lastAttempt: now } }));
      setOpenLab(true); setView('overview');
    } else if (lab) openTopicLab(lab.id);
  }, [initialTopic, topicLabs]);

  if (activeProject) {
    const key = `project-${activeProject.id}`;
    return <ProjectWorkspace project={activeProject} progress={progress[key] || defaultProgress()} onSave={(value) => saveLabProgress(key, value)} onBack={() => setActiveProject(null)} />;
  }
  if (selectedTopicLab) return <CurriculumLabWorkspace lab={selectedTopicLab} nextLab={nextTopicLab} progress={progress[selectedTopicLab.id] || defaultProgress()} onSave={(value) => saveLabProgress(selectedTopicLab.id, value)} onBack={() => setSelectedTopicLab(null)} onOpenNext={() => nextTopicLab&&openTopicLab(nextTopicLab.id)} onOpenNotes={onOpenNotes} onOpenQuiz={onOpenQuiz} />;
  if (!openLab) return <LabDashboard labs={dashboardLabs} domains={dashboardDomains} projects={projects.map(({ id, title, domainId, summary, minutes }) => ({ id, title, domainId, summary, minutes, completedPhases: progress[`project-${id}`]?.completedSteps.length || 0, started: Boolean(progress[`project-${id}`]?.startedAt) }))} onOpenLab={openTopicLab} onOpenProject={openProject} onOpenNotes={onOpenNotes} onOpenQuiz={onOpenQuiz} />;

  function touch(): LabProgress {
    const now = new Date().toISOString();
    return { ...(progress[LAB_ID] || defaultProgress()), startedAt: progress[LAB_ID]?.startedAt || now, lastAttempt: now };
  }
  function start(viewToOpen: View = 'overview') {
    setProgress((all) => {
      const current = all[LAB_ID] || defaultProgress();
      const now = new Date().toISOString();
      return { ...all, [LAB_ID]: { ...current, startedAt: current.startedAt || now, lastAttempt: now } };
    });
    setOpenLab(true);
    setView(viewToOpen);
  }
  function markStep(id: string) {
    const current = touch();
    const next = current.completedSteps.includes(id) ? current.completedSteps : [...current.completedSteps, id];
    const completedAt = next.length === steps.length && (current.quizScore ?? 0) >= 2 ? current.completedAt || new Date().toISOString() : current.completedAt;
    setProgress((all) => ({ ...all, [LAB_ID]: { ...current, completedSteps: next, completedAt } }));
  }
  function markExercise(id: string) {
    const current = touch();
    const next = current.attemptedExercises.includes(id) ? current.attemptedExercises : [...current.attemptedExercises, id];
    setProgress((all) => ({ ...all, [LAB_ID]: { ...current, attemptedExercises: next } }));
  }
  function submitQuiz() {
    if (quizAnswers.length !== quiz.length || quizAnswers.some((answer) => answer === undefined)) return;
    const score = quizScore;
    const current = touch();
    const bestScore = Math.max(current.quizScore ?? 0, score);
    const completedAt = current.completedSteps.length === steps.length && bestScore >= 2 ? current.completedAt || new Date().toISOString() : current.completedAt;
    setProgress((all) => ({ ...all, [LAB_ID]: { ...current, quizScore: bestScore, completedAt } }));
    setQuizSubmitted(true);
  }
  async function copyCode(value: string) {
    try { await navigator.clipboard.writeText(value); } catch { /* Download remains available if clipboard permission is denied. */ }
  }
  function downloadScript() {
    const url = URL.createObjectURL(new Blob([fullScript], { type: 'text/plain;charset=utf-8' }));
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'dp800-relational-database-design.sql';
    anchor.click();
    URL.revokeObjectURL(url);
  }
  function switchStep(index: number) { setActiveStep(index); setEditor(steps[index].code); }

  const filtersMatch = (domainFilter === 'All domains' || domainFilter === 'D1 · Design and develop database solutions')
    && (topicFilter === 'All topics' || topics.includes(topicFilter))
    && (difficultyFilter === 'All levels' || difficultyFilter === 'Beginner to intermediate')
    && (statusFilter === 'All statuses' || statusFilter === status);

  if (openLab && view !== 'dashboard') {
    const active = steps[activeStep];
    return <div className="lab-workspace">
      <div className="lab-breadcrumb"><button className="textlink" onClick={() => { setView('dashboard'); setOpenLab(false); }}>Labs / Practice</button><span>/</span><span>Relational database design</span></div>
      <div className="headerrow lab-header"><div><div className="eyebrow">Domain 1 · Beginner to intermediate · 75–100 minutes</div><h1 className="title">Build a relational order database.</h1><p className="subtitle">Model customers, products, orders, and order lines with constraints and useful indexes.</p></div><span className={`lab-status status-${status.toLowerCase().replaceAll(' ', '-')}`}>{status}</span></div>
      <nav className="lab-tabs" aria-label="Lab sections">{([['overview','Overview'],['setup','Environment setup'],['guided','Guided lab'],['exercises','Exercises'],['check','Knowledge check']] as [View,string][]).map(([id,label])=><button key={id} className={`lab-tab ${view===id?'active':''}`} onClick={()=>setView(id)}>{label}</button>)}</nav>

      {view === 'overview' && <div className="lab-column">
        <section className="card lab-hero"><div className="eyebrow">The situation</div><h2 className="section-title lab-large-title">A small retailer needs trustworthy order data.</h2><p className="subtitle">A retailer tracks customers, products, orders, and the items on each order. The catalog price can change, but an old order must retain the price the customer actually paid.</p></section>
        <div className="grid lab-two-col"><section className="card"><h2 className="section-title">What you will learn</h2><ul className="lab-list">{['Turn business rules into tables and relationships.','Choose useful key and column data types.','Enforce uniqueness, valid ranges, defaults, and references in SQL Server.','Use joins and aggregation to answer order questions.','Test that the database rejects invalid data.'].map((x)=><li key={x}>{x}</li>)}</ul></section><section className="card"><h2 className="section-title">Before you start</h2><ul className="lab-list"><li>SQL Server Database Engine (Developer or Express) or an Azure SQL Database.</li><li>SSMS on Windows, or VS Code with the MSSQL extension on Windows, macOS, or Linux.</li><li>No prior SQL experience required. Setup is included.</li><li>All commands create a database named <code>DP800_RelationalLab</code>; keep this lab data separate from other work.</li></ul></section></div>
        <section className="card lab-callout"><strong>What the browser can and cannot do</strong><p>This site does not connect to or execute SQL against your database. Edit, copy, or download the script here, then run it yourself in SSMS or VS Code. The expected results below are reference results; the site does not claim they were executed on your machine.</p><button className="btn btn-primary" onClick={downloadScript}>↓ Download complete SQL script</button></section>
        <div className="lab-actions"><button className="btn btn-secondary" onClick={() => setView('setup')}>Set up my environment →</button><button className="btn btn-secondary" onClick={() => setView('guided')}>Open guided steps →</button><button className="textlink" onClick={() => onOpenNotes('Tables, data types, size, columns and indexes')}>Review related notes ↗</button></div>
      </div>}

      {view === 'setup' && <div className="lab-column">
        <section className="card"><div className="eyebrow">Recommended · local and no cloud bill</div><h2 className="section-title lab-large-title">Set up SQL Server and SSMS on Windows.</h2><p className="subtitle">For this relational-design exercise, use a local Database Engine. SQL Server Developer is free for development and testing, not production. SSMS is a free management tool.</p>
          <ol className="setup-steps">
            <li><strong>Download the SQL Server installer.</strong><p>Open Microsoft’s SQL Server downloads page and choose SQL Server 2025 Developer (or Express if you want a smaller engine). Save the installer. Developer is for non-production development and testing only.</p><a href="https://www.microsoft.com/en-us/sql-server/sql-server-downloads" target="_blank" rel="noreferrer">Microsoft SQL Server downloads ↗</a></li>
            <li><strong>Install the Database Engine.</strong><p>Run the installer. In SQL Server Installation Center, choose <em>New SQL Server standalone installation</em>. Select the free Developer edition, accept the license terms, and on Feature Selection select <em>Database Engine Services</em>. Keep the default instance for the simplest setup, add your Windows account as a SQL Server administrator on the Database Engine Configuration page, then install.</p><p>If you choose a named instance such as SQLEXPRESS, note the name shown in setup.</p><a href="https://learn.microsoft.com/en-us/sql/database-engine/install-windows/install-sql-server-from-the-installation-wizard-setup?view=sql-server-ver17" target="_blank" rel="noreferrer">Microsoft installation wizard walkthrough ↗</a></li>
            <li><strong>Install SQL Server Management Studio.</strong><p>Download SSMS from Microsoft’s SSMS page and run the installer. Accept the default setup options; when installation finishes, open SQL Server Management Studio from the Start menu.</p><a href="https://learn.microsoft.com/en-us/ssms/install/install" target="_blank" rel="noreferrer">Install SSMS ↗</a></li>
            <li><strong>Connect to your local instance.</strong><p>In the Connect to Server window, set Server type to <em>Database Engine</em> and Authentication to <em>Windows Authentication</em>. Enter <code>localhost</code> for a default instance, or <code>localhost\SQLEXPRESS</code> for the default Express named instance. Select Connect.</p><p>If asked about encryption/certificate trust on a local development connection, use the tool’s trust-certificate option only for your own local instance; do not disable certificate validation for production connections.</p></li>
            <li><strong>Verify the connection.</strong><p>Select <em>New Query</em>, paste the verification command, and press <kbd>F5</kbd>. A version string and database name should appear in the Results grid.</p><pre className="lab-code">{steps[0].code}</pre><button className="codecopy-inline" onClick={() => copyCode(steps[0].code)}>Copy query</button></li>
          </ol>
        </section>
        <section className="card"><div className="eyebrow">Other environments</div><h2 className="section-title">VS Code, Azure SQL, or Fabric</h2><div className="grid lab-two-col"><div><h3>VS Code</h3><p>Install Visual Studio Code, then install Microsoft’s MSSQL extension from Extensions. Select the SQL Server icon, add a connection, use the same server name and Windows authentication where supported, then open a new query and connect.</p><a href="https://learn.microsoft.com/en-us/sql/tools/visual-studio-code-extensions/mssql/mssql-extension-visual-studio-code?view=sql-server-ver17" target="_blank" rel="noreferrer">MSSQL extension guide ↗</a></div><div><h3>Azure SQL Database (optional)</h3><p>This requires an Azure account and subscription. Microsoft’s current free offer has monthly compute, data, and backup limits, and lets you choose to pause at the limit or continue with paid overages. Confirm the portal shows the free offer and zero estimated monthly cost before creating resources; disconnect when finished.</p><a href="https://learn.microsoft.com/en-us/azure/azure-sql/database/free-offer?view=azuresql" target="_blank" rel="noreferrer">Azure SQL free offer and limits ↗</a></div></div><div className="catchup">Cost note: local Developer or Express avoids Azure usage charges. Cloud resources may incur charges if you select paid options or continue past free limits. This lab does not require Azure.</div></section>
        <section className="card"><h2 className="section-title">Common setup problems</h2><div className="tablewrap"><table><thead><tr><th>Symptom</th><th>Check</th></tr></thead><tbody><tr><td>Cannot connect to server</td><td>Confirm the Database Engine feature was installed, its service is running, and you used the instance name shown during setup.</td></tr><tr><td>Login failed for Windows account</td><td>Use the Windows account added as a SQL Server administrator during setup; an SSMS installation alone does not install an engine.</td></tr><tr><td>Server name not found</td><td>Try localhost for a default instance or localhost\SQLEXPRESS for the named Express instance. Verify the SQL Server service name in SQL Server Configuration Manager.</td></tr><tr><td>Azure login or firewall denied</td><td>For Azure SQL only, configure the server firewall to allow your current client IP, use Microsoft Entra or SQL authentication configured for the server, and remove the firewall rule when no longer needed.</td></tr></tbody></table></div></section>
        <div className="lab-actions"><button className="btn btn-primary" onClick={() => { markStep('connect'); setView('guided'); }}>I’m connected · begin the lab →</button><button className="textlink" onClick={() => setView('overview')}>Back to overview</button></div>
      </div>}

      {view === 'guided' && <div className="lab-guided-layout">
        <aside className="card lab-step-nav"><h2 className="section-title">Guided steps</h2><p className="plan-meta">{labProgress.completedSteps.length} of {steps.length} marked done</p>{steps.map((step,index)=><button key={step.id} className={`lab-step-link ${activeStep===index?'selected':''} ${labProgress.completedSteps.includes(step.id)?'done':''}`} onClick={() => switchStep(index)}><span>{labProgress.completedSteps.includes(step.id)?'✓':String(index+1).padStart(2,'0')}</span>{step.title.replace(/^\d+\. /,'')}</button>)}</aside>
        <div className="lab-column"><section className="card"><div className="eyebrow">Guided implementation · Step {activeStep+1} of {steps.length}</div><h2 className="section-title lab-large-title">{active.title}</h2><p className="lab-why"><strong>Why this matters.</strong> {active.why}</p><p><strong>Where to run it:</strong> Open SSMS, connect to your lab instance, select <em>New Query</em>, and execute the highlighted code. For the full schema and seed, download the complete script from the Overview.</p>
          <div className="lab-editor-head"><span>Editable SQL practice pad</span><div><button className="codecopy-inline" onClick={() => setEditor(active.code)}>Reset</button><button className="codecopy-inline" onClick={() => copyCode(editor)}>Copy</button></div></div><textarea className="lab-editor" value={editor} onChange={(event) => setEditor(event.target.value)} spellCheck={false} aria-label="Editable SQL practice pad" />
          <p className="lab-execution-note">Practice pad only: SQL is not executed in this website. Copy the code to SSMS or VS Code to run it against your own database.</p>
          <div className="lab-output"><strong>Expected output</strong><pre>{active.output}</pre></div><p><strong>Verify it:</strong> {active.verify}</p><div className="catchup"><strong>Troubleshooting:</strong> {active.trouble}</div>
          <label className="lab-objective"><input type="checkbox" checked={labProgress.completedSteps.includes(active.id)} onChange={() => markStep(active.id)} /> I performed this step in my SQL environment</label>
          <div className="lab-actions"><button className="btn btn-secondary" disabled={activeStep===0} onClick={() => switchStep(activeStep-1)}>← Previous</button>{activeStep<steps.length-1?<button className="btn btn-primary" onClick={() => switchStep(activeStep+1)}>Next step →</button>:<button className="btn btn-primary" onClick={() => setView('exercises')}>Continue to exercises →</button>}</div>
        </section></div>
      </div>}

      {view === 'exercises' && <div className="lab-column"><div className="headerrow"><div><div className="eyebrow">Independent practice</div><h2 className="title">Try it before revealing the solution.</h2><p className="subtitle">Run your own attempt in SSMS, then open a hint or worked solution and compare.</p></div></div>
        {exercises.map((exercise) => <section className="card lab-exercise" key={exercise.id}><div className="section-head"><span className="pill">{exercise.level}</span><label className="lab-objective"><input type="checkbox" checked={labProgress.attemptedExercises.includes(exercise.id)} onChange={() => markExercise(exercise.id)} /> I attempted this</label></div><h3>{exercise.title}</h3><p>{exercise.prompt}</p><details><summary>Reveal a hint</summary><p>{exercise.hint}</p></details><details><summary>Show complete solution and reasoning</summary><pre className="lab-code">{exercise.solution}</pre><button className="codecopy-inline" onClick={() => copyCode(exercise.solution)}>Copy solution</button><p>{exercise.explanation}</p></details></section>)}
        <div className="lab-actions"><button className="btn btn-primary" onClick={() => { setQuizSubmitted(false); setQuizAnswers([]); setView('check'); }}>Take the knowledge check →</button></div>
      </div>}

      {view === 'check' && <div className="lab-column"><section className="card"><div className="eyebrow">Three questions · pass at 2 of 3</div><h2 className="section-title lab-large-title">Check your understanding.</h2>{quiz.map((item,index)=><fieldset className="lab-question" key={item.prompt}><legend>{index+1}. {item.prompt}</legend>{item.choices.map((choice,choiceIndex)=><label key={choice} className={`lab-choice ${quizAnswers[index]===choiceIndex?'chosen':''}`}><input type="radio" name={`lab-q-${index}`} checked={quizAnswers[index]===choiceIndex} onChange={() => { setQuizAnswers((answers) => { const next=[...answers]; next[index]=choiceIndex; return next; }); setQuizSubmitted(false); }} />{choice}</label>)}{quizSubmitted&&<p className={`lab-rationale ${quizAnswers[index]===item.answer?'right':'review'}`}>{quizAnswers[index]===item.answer?'Correct. ':'Review. '}{item.why}</p>}</fieldset>)}
        {!quizSubmitted?<button className="btn btn-primary" disabled={quizAnswers.length!==quiz.length||quizAnswers.some((answer)=>answer===undefined)} onClick={submitQuiz}>Check answers</button>:<div className="lab-result"><strong>{quizScore} of {quiz.length} correct</strong><p>{quizScore>=2?'Knowledge check passed. Your score is saved on this device.':'Review the explanations and try again. The best score is saved.'}</p><button className="btn btn-secondary" onClick={() => { setQuizAnswers([]); setQuizSubmitted(false); }}>Retry the check</button>{quizScore>=2&&<button className="textlink" onClick={() => { setView('dashboard'); setOpenLab(false); }}>Back to lab dashboard →</button>}</div>}
      </section><section className="card"><h2 className="section-title">Completion rules</h2><p>A lab is <strong>Practiced</strong> when all guided steps are marked performed. It is <strong>Completed</strong> when the knowledge check is passed. It becomes <strong>Mastered</strong> after all three exercises are marked attempted and all knowledge-check questions are correct. Opening a lab alone never marks it mastered.</p><button className="btn btn-secondary" onClick={() => setView('exercises')}>Review exercises</button></section></div>}
    </div>;
  }

  const filtered = filtersMatch;
  const mastered = dashboard.currentStatus === 'Mastered' ? skills : [];

  return <div className="labs-dashboard">
    <div className="headerrow"><div><div className="eyebrow">Hands-on learning · saved on this device</div><h1 className="title">Labs / Practice.</h1><p className="subtitle">Build the skill by doing the work. Start with a complete relational database design lab.</p></div><span className="pill">{skills.length} practical skills mapped</span></div>
    <section className="card labs-welcome"><div><div className="eyebrow">Practice environment</div><h2>From first connection to verified database.</h2><p>Guided builds, editable SQL, independent challenges, and knowledge checks. SQL runs in your own SQL Server or Azure environment; this site never pretends to execute it.</p></div><button className="btn btn-primary" onClick={() => start(status === 'Not started' ? 'overview' : 'guided')}>{status === 'Not started'?'Start your first lab →':'Continue your lab →'}</button></section>

    <div className="grid lab-stats">{[
      ['Available labs','1','Relational design · Domain 1'],
      ['Completed labs',dashboard.complete?'1':'0','Completed or mastered'],
      ['In progress',dashboard.inProgress?'1':'0',dashboard.inProgress?`${dashboard.stepCount} of ${steps.length} guided steps checked`:'Learning starts with your first step'],
      ['Pending labs',status==='Not started'?'1':'0','Ready when you are'],
      ['Practical completion',`${percentage(dashboard.complete?1:0,1)}%`,'Labs completed · separate from theory'],
      ['Skills mastered',String(mastered.length),'Only earned after all lab criteria'],
    ].map(([label,value,note])=><div className="card lab-stat" key={label}><div className="stat-label">{label}</div><div className="stat-value">{value}</div><div className="stat-note">{note}</div></div>)}</div>

    <div className="grid lab-dashboard-columns"><section className="card"><div className="section-head"><div><div className="section-title">Recommended next lab</div><div className="plan-meta">Start here · 75–100 minutes</div></div><span className={`lab-status status-${status.toLowerCase().replaceAll(' ','-')}`}>{status}</span></div><h2 className="section-title lab-large-title">Build a relational order database</h2><p className="subtitle">Design tables, relationships, constraints, indexes, and practical queries for a small retailer.</p><div className="lab-tags">{topics.map((topic)=> <span key={topic}>{topic}</span>)}</div><div className="lab-actions"><button className="btn btn-primary" onClick={() => start(status === 'Not started'?'overview':'guided')}>{status==='Not started'?'Open lab':'Continue lab'} →</button><button className="textlink" onClick={() => onOpenNotes('Tables, data types, size, columns and indexes')}>Related notes ↗</button><button className="textlink" onClick={onOpenQuiz}>Question bank ↗</button></div></section>
      <section className="card"><div className="section-title">Recently attempted</div>{progress[LAB_ID]?.lastAttempt?<div className="recent-lab"><strong>Relational database design</strong><span>{status}</span><small>Last activity · {dateLabel(progress[LAB_ID].lastAttempt)}</small></div>:<p className="subtitle" style={{marginTop:12}}>Your first lab attempt will appear here. Progress is kept in this browser.</p>}<div className="lab-skills"><strong>Skills mastered</strong>{mastered.length?<ul>{mastered.map((skill)=><li key={skill}>{skill}</li>)}</ul>:<p>None yet. Reading or opening a lab does not count as mastery.</p>}</div></section></div>

    <section className="card lab-catalog"><div className="section-head"><div><div className="section-title">Lab catalog</div><div className="plan-meta">One complete lab in the first release. More labs will be added domain by domain.</div></div></div><div className="lab-filters"><label>Domain<select className="search" value={domainFilter} onChange={(e)=>setDomainFilter(e.target.value)}><option>All domains</option><option>D1 · Design and develop database solutions</option><option>D2 · Secure, optimize, and deploy database solutions</option><option>D3 · Implement AI capabilities in database solutions</option></select></label><label>Topic<select className="search" value={topicFilter} onChange={(e)=>setTopicFilter(e.target.value)}><option>All topics</option>{topics.map((topic)=><option key={topic}>{topic}</option>)}</select></label><label>Difficulty<select className="search" value={difficultyFilter} onChange={(e)=>setDifficultyFilter(e.target.value)}><option>All levels</option><option>Beginner to intermediate</option></select></label><label>Status<select className="search" value={statusFilter} onChange={(e)=>setStatusFilter(e.target.value)}><option>All statuses</option>{(['Not started','Learning','Practiced','Completed','Mastered'] as Status[]).map((item)=><option key={item}>{item}</option>)}</select></label></div>
      {filtered?<article className="lab-catalog-card"><div className="lab-catalog-icon">01</div><div className="lab-catalog-copy"><div className="eyebrow">D1 · Design and develop database solutions · 75–100 min</div><h3>Relational database design: a retailer’s order system</h3><p>Build four related tables, enforce integrity, insert sample data, query paid orders, and prove invalid writes are blocked.</p><div className="lab-tags">{skills.slice(0,4).map((skill)=><span key={skill}>{skill}</span>)}</div></div><div className="lab-catalog-action"><span className={`lab-status status-${status.toLowerCase().replaceAll(' ','-')}`}>{status}</span><button className="btn btn-secondary" onClick={() => start(status==='Not started'?'overview':'guided')}>Open lab →</button></div></article>:<div className="empty lab-empty">No labs match these filters. Clear a filter to see the available practice lab.</div>}
    </section>
    <p className="footer">Progress is stored in local browser storage, independently from study-plan and quiz progress. Export/restore for a different device is not available for lab progress yet.</p>
  </div>;
}
