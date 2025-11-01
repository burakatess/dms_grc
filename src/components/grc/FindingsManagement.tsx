import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FileText,
  Plus,
  Search,
  Filter,
  Download,
  FileSpreadsheet,
  RefreshCw,
  Eye,
  Edit,
  Trash2,
  AlertTriangle,
  Clock,
  Users,
  Building2,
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
import { getSeverityColor, getStatusColor } from "@/lib/grc-utils";
import { getFindings as apiGetFindings, deleteFinding as apiDeleteFinding } from "@/lib/api";
import { FindingWithRelations, SeverityLevel, FindingStatus, FindingStatusLabels } from "@/types/grc";

const FindingsManagement = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState("");
  const [severityFilter, setSeverityFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [selectedFindings, setSelectedFindings] = useState<number[]>([]);

  // Data
  const [findings, setFindings] = useState<FindingWithRelations[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        setIsLoading(true);
        const data = await apiGetFindings();
        setFindings(data);
      } catch (e) {
        toast({ title: "Yükleme Hatası", description: "Bulgular getirilemedi", variant: "destructive" });
      } finally {
        setIsLoading(false);
      }
    };
    load();
  }, []);

  // Filtering
  const filteredFindings = findings.filter((finding) => {
    const matchesSearch =
      finding.Title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      finding.FindingCode.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSeverity = severityFilter === "all" || finding.Severity === severityFilter;
    const matchesStatus = statusFilter === "all" || finding.Status === statusFilter;
    return matchesSearch && matchesSeverity && matchesStatus;
  });

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedFindings(filteredFindings.map((f) => f.FindingID));
    } else {
      setSelectedFindings([]);
    }
  };

  const handleSelectFinding = (findingId: number, checked: boolean) => {
    if (checked) {
      setSelectedFindings([...selectedFindings, findingId]);
    } else {
      setSelectedFindings(selectedFindings.filter((id) => id !== findingId));
    }
  };

  const handleExportExcel = () => {
    toast({
      title: "Excel'e Aktarılıyor",
      description: `${filteredFindings.length} bulgu Excel formatında indiriliyor...`,
    });
    setTimeout(() => {
      toast({
        title: "Dışa Aktarma Tamamlandı",
        description: "Bulgular başarıyla indirildi.",
      });
    }, 1500);
  };

  const handleExportPDF = () => {
    toast({
      title: "PDF Rapor Oluşturuluyor",
      description: `${selectedFindings.length > 0 ? selectedFindings.length : filteredFindings.length} bulgu için PDF raporu hazırlanıyor...`,
    });
    setTimeout(() => {
      toast({
        title: "Rapor Hazır",
        description: "PDF raporu başarıyla indirildi.",
      });
    }, 2000);
  };

  const handleBulkUpdate = () => {
    if (selectedFindings.length === 0) {
      toast({
        title: "Seçim Yapılmadı",
        description: "Lütfen en az bir bulgu seçin.",
        variant: "destructive",
      });
      return;
    }
    toast({
      title: "Toplu Güncelleme",
      description: `${selectedFindings.length} bulgu güncelleniyor...`,
    });
  };

  const handleViewFinding = (findingId: number) => {
    navigate(`/grc/findings/${findingId}`);
  };

  const handleEditFinding = (findingId: number) => {
    navigate(`/grc/findings/${findingId}/edit`);
  };

  const handleDeleteFinding = async (findingId: number) => {
    try {
      await apiDeleteFinding(findingId);
      setFindings((prev) => prev.filter((f) => f.FindingID !== findingId));
      toast({ title: "Silindi", description: "Bulgu silindi" });
    } catch (e) {
      toast({ title: "Silme Hatası", description: "Bulgu silinemedi", variant: "destructive" });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-12">
      <div className="p-4 space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-lg font-bold text-gray-900">Bulgu Yönetimi</h1>
            <p className="text-xs text-gray-600 mt-0.5">
              Denetim bulgularını yönetin ve izleyin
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
              onClick={() => navigate("/grc/findings/new")}
            >
              <Plus className="w-3.5 h-3.5 mr-1" />
              Yeni Bulgu
            </Button>
          </div>
        </div>

        {/* Filters */}
        <Card className="border-gray-200">
          <CardContent className="p-4">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
              <div className="relative">
                <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-gray-500" />
                <Input
                  placeholder="Bulgu ara (başlık, kod)..."
                  className="pl-8 h-9 text-xs"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <Select value={severityFilter} onValueChange={setSeverityFilter}>
                <SelectTrigger className="h-9 text-xs">
                  <SelectValue placeholder="Risk Seviyesi" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tüm Seviyeler</SelectItem>
                  <SelectItem value="Kritik">Kritik</SelectItem>
                  <SelectItem value="Yüksek">Yüksek</SelectItem>
                  <SelectItem value="Orta">Orta</SelectItem>
                  <SelectItem value="Düşük">Düşük</SelectItem>
                </SelectContent>
              </Select>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="h-9 text-xs">
                  <SelectValue placeholder="Durum" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tüm Durumlar</SelectItem>
                  <SelectItem value="DRAFT">Taslak</SelectItem>
                  <SelectItem value="IN_REVIEW">Değerlendirmede</SelectItem>
                  <SelectItem value="IN_PROGRESS">Devam Ediyor</SelectItem>
                  <SelectItem value="VALIDATION">Doğrulama</SelectItem>
                  <SelectItem value="CLOSED">Kapatıldı</SelectItem>
                  <SelectItem value="ARCHIVED">Arşivde</SelectItem>
                </SelectContent>
              </Select>
              <Button
                variant="outline"
                size="sm"
                className="h-9 text-xs"
                onClick={() => {
                  setSearchQuery("");
                  setSeverityFilter("all");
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
        {selectedFindings.length > 0 && (
          <Card className="border-blue-200 bg-blue-50">
            <CardContent className="p-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-blue-900">
                  {selectedFindings.length} bulgu seçildi
                </span>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="h-7 text-xs"
                    onClick={handleBulkUpdate}
                  >
                    Toplu Güncelle
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="h-7 text-xs"
                    onClick={() => setSelectedFindings([])}
                  >
                    Seçimi Temizle
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Findings Table */}
        <Card className="border-gray-200">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-semibold flex items-center gap-2">
              <FileText className="w-4 h-4" />
              Bulgu Listesi
            </CardTitle>
            <CardDescription className="text-xs">
              {isLoading ? "Yükleniyor..." : `${filteredFindings.length} bulgu gösteriliyor`}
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
                          selectedFindings.length === filteredFindings.length &&
                          filteredFindings.length > 0
                        }
                        onCheckedChange={handleSelectAll}
                      />
                    </TableHead>
                    <TableHead className="text-xs">Kod</TableHead>
                    <TableHead className="text-xs">Başlık</TableHead>
                    <TableHead className="text-xs">Risk</TableHead>
                    <TableHead className="text-xs">Durum</TableHead>
                    <TableHead className="text-xs">Kategori</TableHead>
                    <TableHead className="text-xs">Sorumlu</TableHead>
                    <TableHead className="text-xs">Hedef Tarih</TableHead>
                    <TableHead className="text-xs text-right">İşlemler</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredFindings.map((finding) => (
                    <TableRow key={finding.FindingID} className="hover:bg-gray-50">
                      <TableCell>
                        <Checkbox
                          checked={selectedFindings.includes(finding.FindingID)}
                          onCheckedChange={(checked) =>
                            handleSelectFinding(finding.FindingID, checked as boolean)
                          }
                        />
                      </TableCell>
                      <TableCell className="text-xs font-mono text-gray-600">
                        {finding.FindingCode}
                      </TableCell>
                      <TableCell className="text-xs font-medium max-w-xs truncate">
                        {finding.Title}
                      </TableCell>
                      <TableCell>
                        <Badge
                          className={`text-[10px] h-5 px-2 ${getSeverityColor(finding.Severity)}`}
                        >
                          {finding.Severity}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge
                          className={`text-[10px] h-5 px-2 ${getStatusColor(finding.Status)}`}
                        >
                          {FindingStatusLabels[finding.Status]}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-xs text-gray-600">
                        {finding.Category}
                      </TableCell>
                      <TableCell className="text-xs">
                        <div className="flex items-center gap-1">
                          <Users className="w-3 h-3 text-gray-500" />
                          {finding.AssignedUser?.FullName}
                        </div>
                      </TableCell>
                      <TableCell className="text-xs">
                        <div className="flex items-center gap-1">
                          <Clock className="w-3 h-3 text-gray-500" />
                          {new Date(finding.TargetClosureDate).toLocaleDateString("tr-TR")}
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-1">
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-7 w-7 p-0"
                            onClick={() => handleViewFinding(finding.FindingID)}
                          >
                            <Eye className="w-3.5 h-3.5" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-7 w-7 p-0"
                            onClick={() => handleEditFinding(finding.FindingID)}
                          >
                            <Edit className="w-3.5 h-3.5" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-7 w-7 p-0 text-red-600 hover:text-red-700"
                            onClick={() => handleDeleteFinding(finding.FindingID)}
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

export default FindingsManagement;