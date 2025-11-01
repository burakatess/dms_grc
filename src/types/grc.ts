// GRC Database Types

// Enums
export type SeverityLevel = "Kritik" | "Yüksek" | "Orta" | "Düşük";
export type FindingStatus = "DRAFT" | "IN_REVIEW" | "IN_PROGRESS" | "VALIDATION" | "CLOSED" | "ARCHIVED";
export type ActionPlanStatus = "Açık" | "Devam Ediyor" | "Gecikti" | "Tamamlandı";
export type RiskStatus = "Açık" | "İzlemede" | "Azaltıldı" | "Kapatıldı";
export type ControlType = "Önleyici" | "Tespit Edici" | "Düzeltici";
export type ControlFrequency = "Günlük" | "Haftalık" | "Aylık" | "Çeyreklik" | "Yıllık";
export type EffectivenessStatus = "Etkin" | "Kısmen Etkin" | "Etkisiz";
export type TestResult = "Başarılı" | "Başarısız" | "Kısmi";
export type AuditControlStatus = "Planlandı" | "Devam Ediyor" | "Bulgu Oluşturuldu" | "İzleme Aşamasında" | "Tamamlandı";
export type ComplianceStatus = "Uyumlu" | "Kısmen" | "Uyumsuz";
export type ActionType = "CREATE" | "UPDATE" | "DELETE" | "APPROVE";

// Yeni Birleşik Rol Sistemi
export type UserRole = "AIC" | "RSK" | "MGR" | "EXE" | "ADM";

export const RoleNames: Record<UserRole, string> = {
  AIC: "AuditControl Uzmanı",
  RSK: "Risk Yöneticisi",
  MGR: "Birim Yöneticisi",
  EXE: "Üst Yönetim",
  ADM: "Sistem Yöneticisi",
};

export const RoleDescriptions: Record<UserRole, string> = {
  AIC: "Bulguları oluşturur, onaylar, izler ve kapatır",
  RSK: "Bulgularla ilişkili riskleri yönetir, risk skorlarını günceller",
  MGR: "Eylem planı uygular, kanıt ekler, ilerleme raporlar",
  EXE: "Nihai onay ve rapor görüntüleme",
  ADM: "Yetki, kullanıcı, parametre, arşiv yönetimi",
};

// Workflow Status Labels
export const FindingStatusLabels: Record<FindingStatus, string> = {
  DRAFT: "Taslak",
  IN_REVIEW: "Değerlendirmede",
  IN_PROGRESS: "Devam Ediyor",
  VALIDATION: "Doğrulama Aşamasında",
  CLOSED: "Kapatıldı",
  ARCHIVED: "Arşivde",
};

// 1. Findings — Bulgu Tablosu
export interface Finding {
  FindingID: number;
  FindingCode: string;
  Title: string;
  Description: string;
  Severity: SeverityLevel;
  Category: string;
  SourceAuditControlID?: number;
  RegulationRefID?: number;
  SystemAffected: string;
  ResponsibleDeptID: number;
  AssignedUserID: number;
  CreatedBy: number;
  CreatedDate: Date;
  TargetClosureDate: Date;
  ActualClosureDate?: Date;
  Status: FindingStatus;
  ClosureJustification?: string;
  EvidenceCount: number;
  RiskScore?: number;
  IsRecurring: boolean;
  ParentFindingID?: number;
}

// 2. ActionPlans — Eylem Planı Tablosu
export interface ActionPlan {
  ActionPlanID: number;
  FindingID: number;
  ActionDescription: string;
  ResponsibleUserID: number;
  StartDate: Date;
  TargetDate: Date;
  CompletionDate?: Date;
  ProgressPercent: number;
  Status: ActionPlanStatus;
  EvidencePath?: string;
  ApprovedBy?: number;
  ApprovalDate?: Date;
  Remarks?: string;
}

// 3. Risks — Risk Kayıtları
export interface Risk {
  RiskID: number;
  RiskCode: string;
  Title: string;
  Description: string;
  RiskCategory: string;
  Likelihood: number; // 1-5
  Impact: number; // 1-5
  RiskScore: number; // Likelihood * Impact
  RiskOwnerID: number;
  LinkedFindingID?: number;
  LinkedControlID?: number;
  MitigationPlan?: string;
  Status: RiskStatus;
  LastReviewed: Date;
}

// 4. Controls — Kontrol Kayıtları
export interface Control {
  ControlID: number;
  ControlCode: string;
  Title: string;
  ControlType: ControlType;
  ControlFrequency: ControlFrequency;
  ControlOwnerID: number;
  LinkedRiskID?: number;
  EffectivenessStatus: EffectivenessStatus;
  LastTestDate: Date;
  TestResult: TestResult;
  TestEvidencePath?: string;
  ReviewerID: number;
  Remarks?: string;
}

// 5. AuditControl — Birleşik Denetim & İç Kontrol Tablosu
export interface AuditControl {
  AuditControlID: number;
  Code: string;
  Name: string;
  Scope: string;
  Objective: string;
  PeriodStart: Date;
  PeriodEnd: Date;
  ResponsibleDeptID: number;
  OwnerUserID: number;
  Participants: string; // JSON
  Status: AuditControlStatus;
  FindingsCount: number;
  Summary?: string;
  ReportPath?: string;
  CreatedDate: Date;
  LastUpdated: Date;
}

// 6. ComplianceItems — Uyum Maddeleri
export interface ComplianceItem {
  ItemID: number;
  FrameworkName: string;
  ClauseCode: string;
  ClauseText: string;
  RequirementType: string;
  LinkedControlID?: number;
  ComplianceStatus: ComplianceStatus;
  LastCheckedDate: Date;
}

// 7. Users, Roles, Departments
export interface User {
  UserID: number;
  FullName: string;
  Email: string;
  Role: UserRole;
  DepartmentID: number;
  IsActive: boolean;
  CreatedDate: Date;
}

export interface Department {
  DeptID: number;
  DeptName: string;
  ParentDeptID?: number;
  DeptHeadID?: number;
}

// 8. Evidence — Kanıt Dosyaları
export interface Evidence {
  EvidenceID: number;
  FindingID: number;
  FileName: string;
  FilePath: string;
  UploadedBy: number;
  UploadedDate: Date;
  FileHash: string;
  IsEncrypted: boolean;
}

// 9. AuditTrail — İşlem Geçmişi / Log
export interface AuditTrail {
  LogID: number;
  EntityName: string;
  EntityID: number;
  ActionType: ActionType;
  OldValueJSON?: string;
  NewValueJSON?: string;
  ChangedBy: number;
  ChangedDate: Date;
  IPAddress: string;
  DeviceInfo?: string;
}

// Extended types with relations
export interface FindingWithRelations extends Finding {
  SourceAuditControl?: AuditControl;
  RegulationRef?: ComplianceItem;
  ResponsibleDept?: Department;
  AssignedUser?: User;
  Creator?: User;
  ActionPlans?: ActionPlan[];
  Evidences?: Evidence[];
  LinkedRisk?: Risk;
}

export interface RiskWithRelations extends Risk {
  RiskOwner?: User;
  LinkedFinding?: Finding;
  LinkedControl?: Control;
}

export interface ControlWithRelations extends Control {
  ControlOwner?: User;
  Reviewer?: User;
  LinkedRisk?: Risk;
}

export interface AuditControlWithRelations extends AuditControl {
  ResponsibleDept?: Department;
  Owner?: User;
  Findings?: Finding[];
}

// Permission System
export interface Permission {
  action: string;
  roles: UserRole[];
  statuses?: FindingStatus[];
}

export const Permissions: Record<string, Permission> = {
  CREATE_FINDING: {
    action: "create_finding",
    roles: ["AIC", "ADM"],
    statuses: ["DRAFT"],
  },
  EDIT_FINDING: {
    action: "edit_finding",
    roles: ["AIC", "ADM"],
    statuses: ["DRAFT", "IN_REVIEW"],
  },
  START_PROCESS: {
    action: "start_process",
    roles: ["AIC"],
    statuses: ["DRAFT"],
  },
  APPROVE: {
    action: "approve",
    roles: ["AIC", "EXE"],
    statuses: ["IN_REVIEW", "VALIDATION"],
  },
  REVISE: {
    action: "revise",
    roles: ["AIC"],
    statuses: ["IN_REVIEW"],
  },
  ADD_EVIDENCE: {
    action: "add_evidence",
    roles: ["AIC", "MGR", "ADM"],
    statuses: ["IN_REVIEW", "IN_PROGRESS", "VALIDATION"],
  },
  UPDATE_SCORE: {
    action: "update_score",
    roles: ["RSK", "ADM"],
    statuses: ["IN_PROGRESS", "VALIDATION"],
  },
  CLOSE_FINDING: {
    action: "close_finding",
    roles: ["AIC", "EXE", "ADM"],
    statuses: ["VALIDATION"],
  },
  ARCHIVE: {
    action: "archive",
    roles: ["ADM"],
    statuses: ["CLOSED"],
  },
  VIEW_HISTORY: {
    action: "view_history",
    roles: ["AIC", "RSK", "MGR", "EXE", "ADM"],
  },
  EXPORT_REPORT: {
    action: "export_report",
    roles: ["AIC", "RSK", "EXE", "ADM"],
  },
  DELETE: {
    action: "delete",
    roles: ["ADM"],
  },
};