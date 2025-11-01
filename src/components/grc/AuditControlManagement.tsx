import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Shield,
  Plus,
  Search,
  Filter,
  Download,
  FileSpreadsheet,
  RefreshCw,
  Eye,
  Edit,
  Trash2,
  Calendar,
  Users,
  Building2,
  FileText,
  CheckCircle2,
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/components/ui/use-toast";
import { mockAuditControls, getAuditControlStatusColor } from "@/lib/grc-utils";
import { AuditControlWithRelations, AuditControlStatus } from "@/types/grc";

const AuditControlManagement = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [selectedAudits, setSelectedAudits] = useState<number[]>([]);

  // Mock data
  const [auditControls] = useState<AuditControlWithRelations[]>(mockAuditControls);

  // Filtering
  const filteredAudits = auditControls.filter((audit) => {
    const matchesSearch =
      audit.Name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      audit.Code.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "all" || audit.Status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedAudits(filteredAudits.map((a) => a.AuditControlID));
    } else {
      setSelectedAudits([]);
    }
  };

  const handleSelectAudit = (auditId: number, checked: boolean) => {
    if (checked) {
      setSelectedAudits([...selectedAudits, auditId]);
    } else {
      setSelectedAudits(selectedAudits.filter((id) => id !== auditId));
    }
  };

  const handleExportExcel = () => {
    toast({
      title: "Excel'e Aktarılıyor",
      description: `${filteredAudits.length} faaliyet Excel formatında indiriliyor...`,
    });
    setTimeout(() => {
      toast({
        title: "Dışa Aktarma Tamamlandı",
        description: "Faaliyetler başarıyla indirildi.",
      });
    }, 1500);
  };

  const handleExportPDF = () => {
    toast({
      title: "PDF Rapor Oluşturuluyor",
      description: `${selectedAudits.length > 0 ? selectedAudits.length : filteredAudits.length} faaliyet için PDF raporu hazırlanıyor...`,
    });
    setTimeout(() => {
      toast({
        title: "Rapor Hazır",
        description: "PDF raporu başarıyla indirildi.",
      });
    }, 2000);
  };

  const handleViewAudit = (auditId: number) => {
    navigate(`/grc/audit-control/${auditId}`);
  };

  const handleEditAudit = (auditId: number) => {
    navigate(`/grc/audit-control/${auditId}/edit`);
  };

  const handleDeleteAudit = (auditId: number) => {
    toast({
      title: "Faaliyet Siliniyor",
      description: "Faaliyet kaydı siliniyor...",
      variant: "destructive",
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-12">
      <div className="p-4 space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-lg font-bold text-gray-900">Denetim & İç Kontrol Yönetimi</h1>
            <p className="text-xs text-gray-600 mt-0.5">
              Denetim ve iç kontrol faaliyetlerini tek platformda yönetin
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              className="h-8 text-xs"
              onClick={handleExportExcel}
            >
              <FileSpreadsheet className="w-3.5 h-3.5 mr-1" />
              Excel
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="h-8 text-xs"
              onClick={handleExportPDF}
            >
              <Download className="w-3.5 h-3.5 mr-1" />
              PDF
            </Button>
            <Button
              size="sm"
              className="h-8 text-xs bg-gradient-to-r from-blue-600 to-indigo-600"
              onClick={() => navigate("/grc/audit-control/new")}
            >
              <Plus className="w-3.5 h-3.5 mr-1" />
              Yeni Faaliyet
            </Button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
          <Card className="border-gray-200">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-gray-600 mb-1">Toplam Faaliyet</p>
                  <h3 className="text-2xl font-bold text-gray-900">{auditControls.length}</h3>
                </div>
                <div className="bg-blue-500 p-2.5 rounded-lg">
                  <Shield className="w-5 h-5 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="border-gray-200">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-gray-600 mb-1">Devam Ediyor</p>
                  <h3 className="text-2xl font-bold text-gray-900">
                    {auditControls.filter((a) => a.Status === "Devam Ediyor").length}
                  </h3>
                </div>
                <div className="bg-orange-500 p-2.5 rounded-lg">
                  <Calendar className="w-5 h-5 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="border-gray-200">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-gray-600 mb-1">Toplam Bulgu</p>
                  <h3 className="text-2xl font-bold text-gray-900">
                    {auditControls.reduce((sum, a) => sum + a.FindingsCount, 0)}
                  </h3>
                </div>
                <div className="bg-red-500 p-2.5 rounded-lg">
                  <FileText className="w-5 h-5 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="border-gray-200">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-gray-600 mb-1">Tamamlandı</p>
                  <h3 className="text-2xl font-bold text-gray-900">
                    {auditControls.filter((a) => a.Status === "Tamamlandı").length}
                  </h3>
                </div>
                <div className="bg-green-500 p-2.5 rounded-lg">
                  <CheckCircle2 className="w-5 h-5 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="border-gray-200">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-gray-600 mb-1">Planlandı</p>
                  <h3 className="text-2xl font-bold text-gray-900">
                    {auditControls.filter((a) => a.Status === "Planlandı").length}
                  </h3>
                </div>
                <div className="bg-blue-400 p-2.5 rounded-lg">
                  <Calendar className="w-5 h-5 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card className="border-gray-200">
          <CardContent className="p-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className="relative">
                <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-gray-500" />
                <Input
                  placeholder="Faaliyet ara (ad, kod)..."
                  className="pl-8 h-9 text-xs"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="h-9 text-xs">
                  <SelectValue placeholder="Durum" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tüm Durumlar</SelectItem>
                  <SelectItem value="Planlandı">Planlandı</SelectItem>
                  <SelectItem value="Devam Ediyor">Devam Ediyor</SelectItem>
                  <SelectItem value="Bulgu Oluşturuldu">Bulgu Oluşturuldu</SelectItem>
                  <SelectItem value="İzleme Aşamasında">İzleme Aşamasında</SelectItem>
                  <SelectItem value="Tamamlandı">Tamamlandı</SelectItem>
                </SelectContent>
              </Select>
              <Button
                variant="outline"
                size="sm"
                className="h-9 text-xs"
                onClick={() => {
                  setSearchQuery("");
                  setStatusFilter("all");
                }}
              >
                <RefreshCw className="w-3.5 h-3.5 mr-1" />
                Filtreleri Temizle
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Bulk Actions */}
        {selectedAudits.length > 0 && (
          <Card className="border-blue-200 bg-blue-50">
            <CardContent className="p-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-blue-900">
                  {selectedAudits.length} faaliyet seçildi
                </span>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="h-7 text-xs"
                    onClick={() => setSelectedAudits([])}
                  >
                    Seçimi Temizle
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Audit Control Table */}
        <Card className="border-gray-200">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-semibold flex items-center gap-2">
              <Shield className="w-4 h-4" />
              Faaliyet Listesi
            </CardTitle>
            <CardDescription className="text-xs">
              {filteredAudits.length} faaliyet gösteriliyor
            </CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-12">
                      <Checkbox
                        checked={
                          selectedAudits.length === filteredAudits.length &&
                          filteredAudits.length > 0
                        }
                        onCheckedChange={handleSelectAll}
                      />
                    </TableHead>
                    <TableHead className="text-xs">Kod</TableHead>
                    <TableHead className="text-xs">Faaliyet Adı</TableHead>
                    <TableHead className="text-xs">Durum</TableHead>
                    <TableHead className="text-xs">Sorumlu Birim</TableHead>
                    <TableHead className="text-xs">Sorumlu Kişi</TableHead>
                    <TableHead className="text-xs">Dönem</TableHead>
                    <TableHead className="text-xs">Bulgu Sayısı</TableHead>
                    <TableHead className="text-xs text-right">İşlemler</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredAudits.map((audit) => (
                    <TableRow key={audit.AuditControlID} className="hover:bg-gray-50">
                      <TableCell>
                        <Checkbox
                          checked={selectedAudits.includes(audit.AuditControlID)}
                          onCheckedChange={(checked) =>
                            handleSelectAudit(audit.AuditControlID, checked as boolean)
                          }
                        />
                      </TableCell>
                      <TableCell className="text-xs font-mono text-gray-600">
                        {audit.Code}
                      </TableCell>
                      <TableCell className="text-xs font-medium max-w-xs truncate">
                        {audit.Name}
                      </TableCell>
                      <TableCell>
                        <Badge
                          className={`text-[10px] h-5 px-2 ${getAuditControlStatusColor(audit.Status)}`}
                        >
                          {audit.Status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-xs">
                        <div className="flex items-center gap-1">
                          <Building2 className="w-3 h-3 text-gray-500" />
                          {audit.ResponsibleDept?.DeptName}
                        </div>
                      </TableCell>
                      <TableCell className="text-xs">
                        <div className="flex items-center gap-1">
                          <Users className="w-3 h-3 text-gray-500" />
                          {audit.Owner?.FullName}
                        </div>
                      </TableCell>
                      <TableCell className="text-xs">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-3 h-3 text-gray-500" />
                          {new Date(audit.PeriodStart).toLocaleDateString("tr-TR")} -{" "}
                          {new Date(audit.PeriodEnd).toLocaleDateString("tr-TR")}
                        </div>
                      </TableCell>
                      <TableCell className="text-xs text-center">
                        <Badge variant="outline" className="text-[10px] h-5 px-2">
                          {audit.FindingsCount}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-1">
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-7 w-7 p-0"
                            onClick={() => handleViewAudit(audit.AuditControlID)}
                          >
                            <Eye className="w-3.5 h-3.5" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-7 w-7 p-0"
                            onClick={() => handleEditAudit(audit.AuditControlID)}
                          >
                            <Edit className="w-3.5 h-3.5" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-7 w-7 p-0 text-red-600 hover:text-red-700"
                            onClick={() => handleDeleteAudit(audit.AuditControlID)}
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AuditControlManagement;
