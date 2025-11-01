import express from "express";
import cors from "cors";

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

// In-memory stores
let findings = [
  {
    FindingID: 1,
    FindingCode: "FND-2025-0001",
    Title: "Yetkilendirme Kontrolü Eksikliği",
    Description: "Uygulama seviyesinde rol bazlı erişim kontrolü eksikliği tespit edilmiştir.",
    Severity: "Kritik",
    Category: "Uygulama Güvenliği",
    SystemAffected: "Moka POS Sistemi",
    ResponsibleDeptID: 1,
    AssignedUserID: 1,
    CreatedBy: 2,
    CreatedDate: new Date("2025-01-15").toISOString(),
    TargetClosureDate: new Date("2025-02-15").toISOString(),
    Status: "IN_PROGRESS",
    EvidenceCount: 3,
    RiskScore: 9.5,
    IsRecurring: false,
    SourceAuditControlID: 1,
    ResponsibleDept: { DeptID: 1, DeptName: "BT Güvenlik" },
    AssignedUser: { UserID: 1, FullName: "Ahmet Yılmaz", Email: "ahmet.yilmaz@company.com", Role: "AIC", DepartmentID: 1, IsActive: true, CreatedDate: new Date().toISOString() },
  },
  {
    FindingID: 2,
    FindingCode: "FND-2025-0002",
    Title: "Veri Şifreleme Standardı Uyumsuzluğu",
    Description: "Hassas veri alanlarında AES-256 şifreleme standardı uygulanmamıştır.",
    Severity: "Yüksek",
    Category: "Veri Güvenliği",
    SystemAffected: "Müşteri Veritabanı",
    ResponsibleDeptID: 2,
    AssignedUserID: 3,
    CreatedBy: 2,
    CreatedDate: new Date("2025-01-18").toISOString(),
    TargetClosureDate: new Date("2025-02-20").toISOString(),
    Status: "IN_REVIEW",
    EvidenceCount: 2,
    RiskScore: 8.0,
    IsRecurring: false,
    SourceAuditControlID: 1,
    ResponsibleDept: { DeptID: 2, DeptName: "Altyapı" },
    AssignedUser: { UserID: 3, FullName: "Ayşe Demir", Email: "ayse.demir@company.com", Role: "MGR", DepartmentID: 2, IsActive: true, CreatedDate: new Date().toISOString() },
  },
];

// Healthcheck
app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

// Auth (mock)
app.post("/api/auth/login", (req, res) => {
  const { email } = req.body || {};
  res.json({
    token: "mock-token",
    user: {
      id: "1",
      name: "John Anderson",
      email: email || "john.anderson@enterprise.com",
      role: "admin",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=John",
    },
  });
});

// Findings CRUD
app.get("/api/grc/findings", (req, res) => {
  res.json(findings);
});

app.get("/api/grc/findings/:id", (req, res) => {
  const id = Number(req.params.id);
  const f = findings.find((x) => x.FindingID === id);
  if (!f) return res.status(404).json({ message: "Not found" });
  res.json(f);
});

app.post("/api/grc/findings", (req, res) => {
  const {
    title,
    description,
    riskLevel,
    department,
    scope,
    regulation,
    targetDate,
  } = req.body || {};

  if (!title || !riskLevel || !department || !targetDate) {
    return res.status(400).json({ message: "Eksik alanlar" });
  }

  const mapRiskToSeverity = (level) => {
    switch (level) {
      case "CRITICAL":
        return "Kritik";
      case "HIGH":
        return "Yüksek";
      case "MEDIUM":
        return "Orta";
      case "LOW":
        return "Düşük";
      default:
        return "Orta";
    }
  };

  const nextId = Math.max(0, ...findings.map((f) => f.FindingID)) + 1;
  const year = new Date().getFullYear();
  const random = Math.floor(Math.random() * 9999).toString().padStart(4, "0");
  const newFinding = {
    FindingID: nextId,
    FindingCode: `FND-${year}-${random}`,
    Title: title,
    Description: description || "",
    Severity: mapRiskToSeverity(riskLevel),
    Category: regulation || "Genel",
    SystemAffected: scope || "",
    ResponsibleDeptID: 0,
    AssignedUserID: 0,
    CreatedBy: 1,
    CreatedDate: new Date().toISOString(),
    TargetClosureDate: new Date(targetDate).toISOString(),
    Status: "DRAFT",
    EvidenceCount: 0,
    RiskScore: null,
    IsRecurring: false,
  };
  findings = [newFinding, ...findings];
  res.status(201).json(newFinding);
});

app.put("/api/grc/findings/:id", (req, res) => {
  const id = Number(req.params.id);
  const idx = findings.findIndex((x) => x.FindingID === id);
  if (idx === -1) return res.status(404).json({ message: "Not found" });
  findings[idx] = { ...findings[idx], ...req.body };
  res.json(findings[idx]);
});

app.delete("/api/grc/findings/:id", (req, res) => {
  const id = Number(req.params.id);
  const exists = findings.some((x) => x.FindingID === id);
  if (!exists) return res.status(404).json({ message: "Not found" });
  findings = findings.filter((x) => x.FindingID !== id);
  res.status(204).end();
});

// Documents (sample)
app.get("/api/documents", (req, res) => {
  res.json([
    { id: "DOC-001", name: "Bilgi Güvenliği Politikası", url: "/sample.pdf" },
    { id: "DOC-002", name: "KVKK Rehberi", url: "/sample.pdf" },
  ]);
});

// Notifications (sample)
app.get("/api/notifications", (req, res) => {
  res.json([
    { id: "1", title: "Yeni Doküman Onayı", message: "Rapor onayınızı bekliyor", type: "info", timestamp: new Date().toISOString(), read: false },
  ]);
});

app.listen(PORT, () => {
  console.log(`API server listening on http://localhost:${PORT}`);
});


