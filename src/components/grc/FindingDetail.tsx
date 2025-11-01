import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  FileText,
  ArrowLeft,
  Edit,
  Trash2,
  Plus,
  Link as LinkIcon,
  Download,
  CheckCircle2,
  Clock,
  Users,
  Building2,
  AlertTriangle,
  Calendar,
  Paperclip,
  History,
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/components/ui/use-toast";
import { mockFindings, getSeverityColor, getStatusColor } from "@/lib/grc-utils";
import { FindingWithRelations, FindingStatusLabels } from "@/types/grc";

const FindingDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();

  // Mock data - gerçek uygulamada API'den gelecek
  const finding = mockFindings.find((f) => f.FindingID.toString() === id) || mockFindings[0];

  // Mock eylem planları
  const actionPlans = [
    {
      ActionPlanID: 1,
      ActionDescription: "API anahtarları için AES-256 şifreleme uygulanacak",
      ResponsibleUserID: 1,
      ResponsibleUser: { FullName: "Ahmet Yılmaz" },
      StartDate: new Date("2025-01-20"),
      TargetDate: new Date("2025-02-10"),
      ProgressPercent: 60,
      Status: "Devam Ediyor",
    },
    {
      ActionPlanID: 2,
      ActionDescription: "Kod review süreci güncellenecek",
      ResponsibleUserID: 3,
      ResponsibleUser: { FullName: "Ayşe Demir" },
      StartDate: new Date("2025-01-22"),
      TargetDate: new Date("2025-02-15"),
      ProgressPercent: 30,
      Status: "Açık",
    },
  ];

  // Mock kanıtlar
  const evidences = [
    {
      EvidenceID: 1,
      FileName: "security_scan_report.pdf",
      UploadedBy: 1,
      UploadedDate: new Date("2025-01-18"),
      FileSize: "2.4 MB",
      Status: "Onaylandı",
    },
    {
      EvidenceID: 2,
      FileName: "code_review_checklist.xlsx",
      UploadedBy: 3,
      UploadedDate: new Date("2025-01-20"),
      FileSize: "156 KB",
      Status: "Onay Bekliyor",
    },
  ];

  // Mock log geçmişi
  const auditLogs = [
    {
      LogID: 1,
      ActionType: "CREATE",
      ChangedBy: "Zeynep Arslan",
      ChangedDate: new Date("2025-01-15T10:30:00"),
      Description: "Bulgu oluşturuldu",
    },
    {
      LogID: 2,
      ActionType: "UPDATE",
      ChangedBy: "Ahmet Yılmaz",
      ChangedDate: new Date("2025-01-18T14:20:00"),
      Description: "Risk seviyesi 'Yüksek'ten 'Kritik'e güncellendi",
    },
    {
      LogID: 3,
      ActionType: "UPDATE",
      ChangedBy: "Ahmet Yılmaz",
      ChangedDate: new Date("2025-01-20T09:15:00"),
      Description: "Eylem planı eklendi",
    },
  ];

  const handleEdit = () => {
    navigate(`/grc/findings/${id}/edit`);
  };

  const handleDelete = () => {
    toast({
      title: "Bulgu Siliniyor",
      description: "Bulgu kaydı siliniyor...",
      variant: "destructive",
    });
  };

  const handleClose = () => {
    toast({
      title: "Bulgu Kapatılıyor",
      description: "Kapanış formu açılıyor...",
    });
  };

  const handleAddActionPlan = () => {
    toast({
      title: "Eylem Planı",
      description: "Yeni eylem planı formu açılıyor...",
    });
  };

  const handleAddEvidence = () => {
    toast({
      title: "Kanıt Ekleme",
      description: "Dosya yükleme formu açılıyor...",
    });
  };

  const handleLinkRisk = () => {
    toast({
      title: "Risk Eşleştirme",
      description: "Risk seçim formu açılıyor...",
    });
  };

  const handleExportPDF = () => {
    toast({
      title: "PDF Oluşturuluyor",
      description: "Bulgu detay raporu hazırlanıyor...",
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-12">
      <div className="p-4 space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="sm"
              className="h-8 w-8 p-0"
              onClick={() => navigate("/grc/findings")}
            >
              <ArrowLeft className="w-4 h-4" />
            </Button>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg font-bold text-gray-900">{finding.Title}</h1>
                <Badge className={`text-[10px] h-5 px-2 ${getSeverityColor(finding.Severity)}`}>
                  {finding.Severity}
                </Badge>
                <Badge
                  className={`text-[10px] h-5 px-2 ${getStatusColor(finding.Status)}`}
                >
                  {FindingStatusLabels[finding.Status]}
                </Badge>
              </div>
              <p className="text-xs text-gray-600 mt-0.5 font-mono">{finding.FindingCode}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              className="h-8 text-xs"
              onClick={handleExportPDF}
            >
              <Download className="w-3.5 h-3.5 mr-1" />
              PDF
            </Button>
            <Button variant="outline" size="sm" className="h-8 text-xs" onClick={handleEdit}>
              <Edit className="w-3.5 h-3.5 mr-1" />
              Düzenle
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="h-8 text-xs text-red-600 hover:text-red-700"
              onClick={handleDelete}
            >
              <Trash2 className="w-3.5 h-3.5 mr-1" />
              Sil
            </Button>
            <Button
              size="sm"
              className="h-8 text-xs bg-gradient-to-r from-green-600 to-emerald-600"
              onClick={handleClose}
            >
              <CheckCircle2 className="w-3.5 h-3.5 mr-1" />
              Kapat
            </Button>
          </div>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="general" className="w-full">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="general" className="text-xs">
              Genel Bilgiler
            </TabsTrigger>
            <TabsTrigger value="actions" className="text-xs">
              Eylem Planları
            </TabsTrigger>
            <TabsTrigger value="evidence" className="text-xs">
              Kanıtlar
            </TabsTrigger>
            <TabsTrigger value="history" className="text-xs">
              Geçmiş
            </TabsTrigger>
            <TabsTrigger value="relations" className="text-xs">
              İlişkiler
            </TabsTrigger>
          </TabsList>

          {/* Genel Bilgiler */}
          <TabsContent value="general" className="space-y-4">
            <Card className="border-gray-200">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-semibold">Bulgu Detayları</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-medium text-gray-600">Kategori</label>
                    <p className="text-sm mt-1">{finding.Category}</p>
                  </div>
                  <div>
                    <label className="text-xs font-medium text-gray-600">Etkilenen Sistem</label>
                    <p className="text-sm mt-1">{finding.SystemAffected}</p>
                  </div>
                  <div>
                    <label className="text-xs font-medium text-gray-600">Sorumlu Birim</label>
                    <div className="flex items-center gap-1 mt-1">
                      <Building2 className="w-3.5 h-3.5 text-gray-500" />
                      <p className="text-sm">{finding.ResponsibleDept?.DeptName}</p>
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-medium text-gray-600">Atanan Kişi</label>
                    <div className="flex items-center gap-1 mt-1">
                      <Users className="w-3.5 h-3.5 text-gray-500" />
                      <p className="text-sm">{finding.AssignedUser?.FullName}</p>
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-medium text-gray-600">Oluşturulma Tarihi</label>
                    <div className="flex items-center gap-1 mt-1">
                      <Calendar className="w-3.5 h-3.5 text-gray-500" />
                      <p className="text-sm">
                        {new Date(finding.CreatedDate).toLocaleDateString("tr-TR")}
                      </p>
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-medium text-gray-600">Hedef Kapanış Tarihi</label>
                    <div className="flex items-center gap-1 mt-1">
                      <Clock className="w-3.5 h-3.5 text-gray-500" />
                      <p className="text-sm">
                        {new Date(finding.TargetClosureDate).toLocaleDateString("tr-TR")}
                      </p>
                    </div>
                  </div>
                </div>
                <Separator />
                <div>
                  <label className="text-xs font-medium text-gray-600">Açıklama</label>
                  <p className="text-sm mt-2 text-gray-700">{finding.Description}</p>
                </div>
                {finding.RiskScore && (
                  <div>
                    <label className="text-xs font-medium text-gray-600">Risk Skoru</label>
                    <div className="flex items-center gap-2 mt-2">
                      <Progress value={finding.RiskScore * 10} className="h-2" />
                      <span className="text-sm font-medium">{finding.RiskScore}/10</span>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Eylem Planları */}
          <TabsContent value="actions" className="space-y-4">
            <Card className="border-gray-200">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-sm font-semibold">Eylem Planları</CardTitle>
                  <Button
                    size="sm"
                    className="h-7 text-xs"
                    onClick={handleAddActionPlan}
                  >
                    <Plus className="w-3.5 h-3.5 mr-1" />
                    Yeni Plan
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                {actionPlans.map((plan) => (
                  <div
                    key={plan.ActionPlanID}
                    className="p-3 border border-gray-200 rounded-lg space-y-2"
                  >
                    <div className="flex items-start justify-between">
                      <p className="text-sm font-medium">{plan.ActionDescription}</p>
                      <Badge
                        variant="outline"
                        className={`text-[10px] h-5 px-2 ${
                          plan.Status === "Devam Ediyor" ? "bg-orange-500 text-white" : ""
                        }`}
                      >
                        {plan.Status}
                      </Badge>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-xs text-gray-600">
                      <div className="flex items-center gap-1">
                        <Users className="w-3 h-3" />
                        {plan.ResponsibleUser?.FullName}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {new Date(plan.TargetDate).toLocaleDateString("tr-TR")}
                      </div>
                    </div>
                    <div>
                      <div className="flex items-center justify-between text-xs mb-1">
                        <span className="text-gray-600">İlerleme</span>
                        <span className="font-medium">%{plan.ProgressPercent}</span>
                      </div>
                      <Progress value={plan.ProgressPercent} className="h-2" />
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Kanıtlar */}
          <TabsContent value="evidence" className="space-y-4">
            <Card className="border-gray-200">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-sm font-semibold">Kanıt Dosyaları</CardTitle>
                  <Button
                    size="sm"
                    className="h-7 text-xs"
                    onClick={handleAddEvidence}
                  >
                    <Paperclip className="w-3.5 h-3.5 mr-1" />
                    Kanıt Ekle
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-2">
                {evidences.map((evidence) => (
                  <div
                    key={evidence.EvidenceID}
                    className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50"
                  >
                    <div className="flex items-center gap-3">
                      <div className="bg-blue-100 p-2 rounded">
                        <Paperclip className="w-4 h-4 text-blue-600" />
                      </div>
                      <div>
                        <p className="text-sm font-medium">{evidence.FileName}</p>
                        <p className="text-xs text-gray-600">
                          {evidence.FileSize} • {new Date(evidence.UploadedDate).toLocaleDateString("tr-TR")}
                        </p>
                      </div>
                    </div>
                    <Badge variant="outline" className="text-[10px] h-5 px-2">
                      {evidence.Status}
                    </Badge>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Geçmiş */}
          <TabsContent value="history" className="space-y-4">
            <Card className="border-gray-200">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-semibold flex items-center gap-2">
                  <History className="w-4 h-4" />
                  İşlem Geçmişi
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {auditLogs.map((log, index) => (
                    <div key={log.LogID} className="flex gap-3">
                      <div className="flex flex-col items-center">
                        <div className="w-2 h-2 rounded-full bg-blue-500" />
                        {index < auditLogs.length - 1 && (
                          <div className="w-0.5 h-full bg-gray-200 mt-1" />
                        )}
                      </div>
                      <div className="flex-1 pb-3">
                        <div className="flex items-center justify-between mb-1">
                          <p className="text-sm font-medium">{log.Description}</p>
                          <Badge variant="outline" className="text-[10px] h-4 px-1.5">
                            {log.ActionType}
                          </Badge>
                        </div>
                        <p className="text-xs text-gray-600">
                          {log.ChangedBy} • {new Date(log.ChangedDate).toLocaleString("tr-TR")}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* İlişkiler */}
          <TabsContent value="relations" className="space-y-4">
            <Card className="border-gray-200">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-sm font-semibold">İlişkili Kayıtlar</CardTitle>
                  <Button
                    variant="outline"
                    size="sm"
                    className="h-7 text-xs"
                    onClick={handleLinkRisk}
                  >
                    <LinkIcon className="w-3.5 h-3.5 mr-1" />
                    Risk Eşleştir
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                {finding.SourceAuditControlID && (
                  <div className="p-3 border border-gray-200 rounded-lg">
                    <label className="text-xs font-medium text-gray-600">Kaynak Faaliyet</label>
                    <p className="text-sm mt-1">AC-2025-Q1-01 • BT Uygulama Güvenliği Denetimi</p>
                  </div>
                )}
                <div className="p-3 border border-gray-200 rounded-lg">
                  <label className="text-xs font-medium text-gray-600">İlişkili Risk</label>
                  <p className="text-sm mt-1 text-gray-500">Henüz risk eşleştirilmedi</p>
                </div>
                <div className="p-3 border border-gray-200 rounded-lg">
                  <label className="text-xs font-medium text-gray-600">İlişkili Kontrol</label>
                  <p className="text-sm mt-1 text-gray-500">Henüz kontrol eşleştirilmedi</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default FindingDetail;