import { Finding, FindingWithRelations, SeverityLevel, FindingStatus, AuditControl, AuditControlWithRelations, AuditControlStatus, UserRole, FindingStatusLabels } from "@/types/grc";

// Mock data generator
export const mockFindings: FindingWithRelations[] = [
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
    CreatedDate: new Date("2025-01-15"),
    TargetClosureDate: new Date("2025-02-15"),
    Status: "IN_PROGRESS",
    EvidenceCount: 3,
    RiskScore: 9.5,
    IsRecurring: false,
    SourceAuditControlID: 1,
    ResponsibleDept: { DeptID: 1, DeptName: "BT Güvenlik" },
    AssignedUser: { UserID: 1, FullName: "Ahmet Yılmaz", Email: "ahmet.yilmaz@company.com", Role: "AIC", DepartmentID: 1, IsActive: true, CreatedDate: new Date() },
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
    CreatedDate: new Date("2025-01-18"),
    TargetClosureDate: new Date("2025-02-20"),
    Status: "IN_REVIEW",
    EvidenceCount: 2,
    RiskScore: 8.0,
    IsRecurring: false,
    SourceAuditControlID: 1,
    ResponsibleDept: { DeptID: 2, DeptName: "Altyapı" },
    AssignedUser: { UserID: 3, FullName: "Ayşe Demir", Email: "ayse.demir@company.com", Role: "MGR", DepartmentID: 2, IsActive: true, CreatedDate: new Date() },
  },
  {
    FindingID: 3,
    FindingCode: "FND-2025-0003",
    Title: "Denetim Log Eksikliği",
    Description: "Kritik işlemlerde denetim log kaydı tutulmamaktadır.",
    Severity: "Kritik",
    Category: "Uyum",
    SystemAffected: "Ödeme Gateway",
    ResponsibleDeptID: 3,
    AssignedUserID: 4,
    CreatedBy: 2,
    CreatedDate: new Date("2025-01-20"),
    TargetClosureDate: new Date("2025-02-18"),
    Status: "DRAFT",
    EvidenceCount: 4,
    RiskScore: 9.0,
    IsRecurring: false,
    SourceAuditControlID: 2,
    ResponsibleDept: { DeptID: 3, DeptName: "Uygulama Geliştirme" },
    AssignedUser: { UserID: 4, FullName: "Mehmet Kaya", Email: "mehmet.kaya@company.com", Role: "AIC", DepartmentID: 3, IsActive: true, CreatedDate: new Date() },
  },
];

export const mockAuditControls: AuditControlWithRelations[] = [
  {
    AuditControlID: 1,
    Code: "AC-2025-Q1-01",
    Name: "BT Uygulama Güvenliği Denetimi",
    Scope: "Tüm kritik uygulamaların güvenlik kontrollerinin değerlendirilmesi",
    Objective: "OWASP Top 10 ve BDDK standartlarına uyumun sağlanması",
    PeriodStart: new Date("2025-01-10"),
    PeriodEnd: new Date("2025-03-31"),
    ResponsibleDeptID: 1,
    OwnerUserID: 2,
    Participants: JSON.stringify([1, 2, 3]),
    Status: "Devam Ediyor",
    FindingsCount: 2,
    Summary: "İlk aşama tespitleri tamamlandı, eylem planları oluşturuluyor.",
    CreatedDate: new Date("2025-01-05"),
    LastUpdated: new Date("2025-01-20"),
    ResponsibleDept: { DeptID: 1, DeptName: "BT Güvenlik" },
    Owner: { UserID: 2, FullName: "Zeynep Arslan", Email: "zeynep.arslan@company.com", Role: "AIC", DepartmentID: 1, IsActive: true, CreatedDate: new Date() },
  },
  {
    AuditControlID: 2,
    Code: "AC-2025-Q1-02",
    Name: "KVKK Uyum Denetimi",
    Scope: "Kişisel verilerin işlenmesi ve saklanması süreçlerinin kontrolü",
    Objective: "KVKK mevzuatına tam uyumun sağlanması",
    PeriodStart: new Date("2025-02-01"),
    PeriodEnd: new Date("2025-04-30"),
    ResponsibleDeptID: 4,
    OwnerUserID: 5,
    Participants: JSON.stringify([4, 5, 6]),
    Status: "Planlandı",
    FindingsCount: 0,
    CreatedDate: new Date("2025-01-15"),
    LastUpdated: new Date("2025-01-15"),
    ResponsibleDept: { DeptID: 4, DeptName: "Hukuk ve Uyum" },
    Owner: { UserID: 5, FullName: "Can Özdemir", Email: "can.ozdemir@company.com", Role: "AIC", DepartmentID: 4, IsActive: true, CreatedDate: new Date() },
  },
  {
    AuditControlID: 3,
    Code: "AC-2025-Q1-03",
    Name: "Network Güvenlik Kontrolü",
    Scope: "Ağ altyapısı ve güvenlik duvarı konfigürasyonlarının incelenmesi",
    Objective: "ISO 27001 ve PCI-DSS gereksinimlerine uyum",
    PeriodStart: new Date("2025-01-20"),
    PeriodEnd: new Date("2025-03-15"),
    ResponsibleDeptID: 2,
    OwnerUserID: 3,
    Participants: JSON.stringify([2, 3, 7]),
    Status: "Bulgu Oluşturuldu",
    FindingsCount: 1,
    Summary: "Kritik bir bulgu tespit edildi, eylem planı bekleniyor.",
    CreatedDate: new Date("2025-01-10"),
    LastUpdated: new Date("2025-01-22"),
    ResponsibleDept: { DeptID: 2, DeptName: "Altyapı" },
    Owner: { UserID: 3, FullName: "Ayşe Demir", Email: "ayse.demir@company.com", Role: "AIC", DepartmentID: 2, IsActive: true, CreatedDate: new Date() },
  },
];

export const generateFindingCode = (): string => {
  const year = new Date().getFullYear();
  const random = Math.floor(Math.random() * 9999).toString().padStart(4, "0");
  return `FND-${year}-${random}`;
};

export const generateAuditControlCode = (): string => {
  const year = new Date().getFullYear();
  const quarter = Math.ceil((new Date().getMonth() + 1) / 3);
  const random = Math.floor(Math.random() * 99).toString().padStart(2, "0");
  return `AC-${year}-Q${quarter}-${random}`;
};

export const getSeverityColor = (severity: SeverityLevel): string => {
  switch (severity) {
    case "Kritik":
      return "bg-red-500 text-white";
    case "Yüksek":
      return "bg-orange-500 text-white";
    case "Orta":
      return "bg-yellow-500 text-white";
    case "Düşük":
      return "bg-green-500 text-white";
    default:
      return "bg-gray-500 text-white";
  }
};

export const getStatusColor = (status: FindingStatus): string => {
  switch (status) {
    case "DRAFT":
      return "bg-gray-500 text-white";
    case "IN_REVIEW":
      return "bg-blue-500 text-white";
    case "IN_PROGRESS":
      return "bg-orange-500 text-white";
    case "VALIDATION":
      return "bg-purple-500 text-white";
    case "CLOSED":
      return "bg-green-500 text-white";
    case "ARCHIVED":
      return "bg-gray-400 text-white";
    default:
      return "bg-gray-500 text-white";
  }
};

export const getAuditControlStatusColor = (status: AuditControlStatus): string => {
  switch (status) {
    case "Planlandı":
      return "bg-blue-500 text-white";
    case "Devam Ediyor":
      return "bg-orange-500 text-white";
    case "Bulgu Oluşturuldu":
      return "bg-yellow-500 text-white";
    case "İzleme Aşamasında":
      return "bg-purple-500 text-white";
    case "Tamamlandı":
      return "bg-green-500 text-white";
    default:
      return "bg-gray-500 text-white";
  }
};

// Permission Helper Functions
export const hasPermission = (userRole: UserRole, action: string, status?: FindingStatus): boolean => {
  const permission = Object.values(import("@/types/grc").then(m => m.Permissions)).find(p => p.action === action);
  if (!permission) return false;
  
  const hasRole = permission.roles.includes(userRole);
  if (!hasRole) return false;
  
  if (permission.statuses && status) {
    return permission.statuses.includes(status);
  }
  
  return true;
};

export const canEditFinding = (userRole: UserRole, status: FindingStatus): boolean => {
  return hasPermission(userRole, "edit_finding", status);
};

export const canApproveFinding = (userRole: UserRole, status: FindingStatus): boolean => {
  return hasPermission(userRole, "approve", status);
};

export const canCloseFinding = (userRole: UserRole, status: FindingStatus): boolean => {
  return hasPermission(userRole, "close_finding", status);
};