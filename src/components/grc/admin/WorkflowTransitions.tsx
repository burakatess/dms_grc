import { useState } from "react";
import {
  GitBranch,
  Plus,
  Edit,
  Save,
  Download,
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useToast } from "@/components/ui/use-toast";
import { FindingStatus, FindingStatusLabels, UserRole, RoleNames } from "@/types/grc";

interface WorkflowTransition {
  id: number;
  currentStatus: FindingStatus;
  action: string;
  nextStatus: FindingStatus;
  authorizedRoles: UserRole[];
}

const WorkflowTransitions = () => {
  const { toast } = useToast();

  // Mock data - Workflow geçişleri
  const [transitions] = useState<WorkflowTransition[]>([
    {
      id: 1,
      currentStatus: "DRAFT",
      action: "Süreci Başlat",
      nextStatus: "IN_REVIEW",
      authorizedRoles: ["AIC"],
    },
    {
      id: 2,
      currentStatus: "IN_REVIEW",
      action: "Onayla",
      nextStatus: "IN_PROGRESS",
      authorizedRoles: ["AIC"],
    },
    {
      id: 3,
      currentStatus: "IN_REVIEW",
      action: "Revize Et",
      nextStatus: "DRAFT",
      authorizedRoles: ["AIC"],
    },
    {
      id: 4,
      currentStatus: "IN_PROGRESS",
      action: "Eylem Planı Tamamlandı",
      nextStatus: "VALIDATION",
      authorizedRoles: ["MGR"],
    },
    {
      id: 5,
      currentStatus: "VALIDATION",
      action: "Kapanışı Onayla",
      nextStatus: "CLOSED",
      authorizedRoles: ["AIC", "EXE"],
    },
    {
      id: 6,
      currentStatus: "CLOSED",
      action: "Arşivle",
      nextStatus: "ARCHIVED",
      authorizedRoles: ["ADM"],
    },
  ]);

  const handleAddTransition = () => {
    toast({
      title: "Yeni Geçiş",
      description: "Yeni workflow geçişi ekleme formu açılıyor...",
    });
  };

  const handleEditTransition = (id: number) => {
    toast({
      title: "Geçiş Düzenleme",
      description: `Geçiş #${id} düzenleniyor...`,
    });
  };

  const handleSave = () => {
    toast({
      title: "Workflow Kaydediliyor",
      description: "Workflow geçişleri veritabanına kaydediliyor...",
    });
    setTimeout(() => {
      toast({
        title: "Workflow Kaydedildi",
        description: "Tüm değişiklikler başarıyla kaydedildi.",
      });
    }, 1500);
  };

  const handleExportJSON = () => {
    const json = JSON.stringify(transitions, null, 2);
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "workflow-transitions.json";
    a.click();
    
    toast({
      title: "JSON Export",
      description: "Workflow geçişleri JSON formatında indirildi.",
    });
  };

  const getStatusColor = (status: FindingStatus): string => {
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

  return (
    <div className="min-h-screen bg-gray-50 pt-12">
      <div className="p-4 space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-lg font-bold text-gray-900">Workflow İzinleri</h1>
            <p className="text-xs text-gray-600 mt-0.5">
              Durum geçişlerini ve yetkili rolleri yönetin
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              className="h-8 text-xs"
              onClick={handleExportJSON}
            >
              <Download className="w-3.5 h-3.5 mr-1" />
              Export JSON
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="h-8 text-xs"
              onClick={handleAddTransition}
            >
              <Plus className="w-3.5 h-3.5 mr-1" />
              Yeni Geçiş
            </Button>
            <Button
              size="sm"
              className="h-8 text-xs bg-gradient-to-r from-green-600 to-emerald-600"
              onClick={handleSave}
            >
              <Save className="w-3.5 h-3.5 mr-1" />
              Kaydet
            </Button>
          </div>
        </div>

        {/* Workflow Diagram */}
        <Card className="border-gray-200">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-semibold">Workflow Akışı</CardTitle>
            <CardDescription className="text-xs">
              Bulgu yaşam döngüsü durum geçişleri
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-center gap-2 flex-wrap">
              <Badge className="bg-gray-500 text-white text-xs h-6 px-3">Taslak</Badge>
              <span className="text-gray-400">→</span>
              <Badge className="bg-blue-500 text-white text-xs h-6 px-3">Değerlendirmede</Badge>
              <span className="text-gray-400">→</span>
              <Badge className="bg-orange-500 text-white text-xs h-6 px-3">Devam Ediyor</Badge>
              <span className="text-gray-400">→</span>
              <Badge className="bg-purple-500 text-white text-xs h-6 px-3">Doğrulama</Badge>
              <span className="text-gray-400">→</span>
              <Badge className="bg-green-500 text-white text-xs h-6 px-3">Kapatıldı</Badge>
              <span className="text-gray-400">→</span>
              <Badge className="bg-gray-400 text-white text-xs h-6 px-3">Arşivde</Badge>
            </div>
          </CardContent>
        </Card>

        {/* Transitions Table */}
        <Card className="border-gray-200">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-semibold flex items-center gap-2">
              <GitBranch className="w-4 h-4" />
              Durum Geçişleri
            </CardTitle>
            <CardDescription className="text-xs">
              {transitions.length} geçiş tanımlı
            </CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="text-xs">Geçerli Durum</TableHead>
                    <TableHead className="text-xs">Aksiyon</TableHead>
                    <TableHead className="text-xs">Yeni Durum</TableHead>
                    <TableHead className="text-xs">Yetkili Roller</TableHead>
                    <TableHead className="text-xs text-right">İşlemler</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {transitions.map((transition) => (
                    <TableRow key={transition.id} className="hover:bg-gray-50">
                      <TableCell>
                        <Badge
                          className={`text-[10px] h-5 px-2 ${getStatusColor(transition.currentStatus)}`}
                        >
                          {FindingStatusLabels[transition.currentStatus]}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-xs font-medium">
                        {transition.action}
                      </TableCell>
                      <TableCell>
                        <Badge
                          className={`text-[10px] h-5 px-2 ${getStatusColor(transition.nextStatus)}`}
                        >
                          {FindingStatusLabels[transition.nextStatus]}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-wrap gap-1">
                          {transition.authorizedRoles.map((role) => (
                            <Badge
                              key={role}
                              variant="outline"
                              className="text-[10px] h-5 px-2"
                            >
                              {RoleNames[role]}
                            </Badge>
                          ))}
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-7 w-7 p-0"
                          onClick={() => handleEditTransition(transition.id)}
                        >
                          <Edit className="w-3.5 h-3.5" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        {/* Info Card */}
        <Card className="border-purple-200 bg-purple-50">
          <CardContent className="p-4">
            <div className="flex items-start gap-3">
              <div className="bg-purple-500 p-2 rounded">
                <GitBranch className="w-4 h-4 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="text-sm font-semibold text-purple-900 mb-1">
                  Workflow Yönetimi Bilgilendirmesi
                </h3>
                <p className="text-xs text-purple-800">
                  • Her durum geçişi için yetkili roller tanımlanmalıdır
                  <br />
                  • Bir durumdan birden fazla duruma geçiş tanımlanabilir
                  <br />
                  • Workflow değişiklikleri mevcut kayıtları etkilemez
                  <br />
                  • Geçiş kuralları AuditTrail'de loglanır
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default WorkflowTransitions;
