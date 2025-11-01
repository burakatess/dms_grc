import React, { useState, useCallback } from "react";
import { MainLayout } from "@/components/layout/MainLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Textarea } from "@/components/ui/textarea";
import {
  Search,
  Upload,
  Download,
  Edit,
  Trash2,
  MoreVertical,
  Eye,
  Filter,
  FileText,
  Clock,
  User,
  Calendar,
  Hash,
  FolderOpen,
  CheckSquare,
  X,
  FileDown,
  CloudUpload,
} from "lucide-react";
import { useToast } from "@/components/ui/use-toast";
import { Link, useNavigate } from "react-router-dom";
import { useDropzone } from "react-dropzone";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import { useHotkeys } from "react-hotkeys-hook";

const DOCUMENT_TYPES = [
  "Politika",
  "Prosedür",
  "Süreç",
  "Talimat",
  "Prensip",
  "Standart",
  "Yönetmelik",
  "Plan",
  "Form",
  "Kılavuz",
  "Liste",
  "Şablon",
];

const DocumentRepository = () => {
  const { toast } = useToast();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");
  const [uploadDialogOpen, setUploadDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedDoc, setSelectedDoc] = useState<any>(null);
  const [selectedDocs, setSelectedDocs] = useState<string[]>([]);
  const [bulkActionMode, setBulkActionMode] = useState(false);

  // Klavye kısayolları
  useHotkeys("ctrl+k", (e) => {
    e.preventDefault();
    document.getElementById("search-input")?.focus();
  });

  useHotkeys("ctrl+u", (e) => {
    e.preventDefault();
    setUploadDialogOpen(true);
  });

  useHotkeys("ctrl+e", (e) => {
    e.preventDefault();
    handleExportToExcel();
  });

  useHotkeys("ctrl+a", (e) => {
    if (bulkActionMode) {
      e.preventDefault();
      setSelectedDocs(documents.map(d => d.id));
    }
  });

  const documents = [
    {
      id: "1",
      docNumber: "DYS-POL-2024-001",
      name: "Bilgi Güvenliği Politikası",
      type: "Politika",
      subject: "Bilgi Güvenliği",
      details: "Kurumsal bilgi güvenliği standartları ve uygulamaları",
      version: "v3.2",
      status: "approved",
      assignedDate: "05.01.2024",
      dueDate: "05.01.2025",
      lastModified: "10.01.2024",
      modifiedBy: "Ayşe Yılmaz",
      size: "2.4 MB",
      tags: ["güvenlik", "politika", "ISO27001"],
    },
    {
      id: "2",
      docNumber: "DYS-PRO-2024-002",
      name: "Doküman Onay Prosedürü",
      type: "Prosedür",
      subject: "İş Akışı Yönetimi",
      details: "Doküman onay süreçleri ve sorumluluklar",
      version: "v2.1",
      status: "in-review",
      assignedDate: "08.01.2024",
      dueDate: "08.02.2024",
      lastModified: "12.01.2024",
      modifiedBy: "Mehmet Demir",
      size: "1.8 MB",
      tags: ["prosedür", "onay", "iş-akışı"],
    },
    {
      id: "3",
      docNumber: "DYS-TAL-2024-003",
      name: "Acil Durum Müdahale Talimatı",
      type: "Talimat",
      subject: "Acil Durum Yönetimi",
      details: "Acil durumlarda izlenecek adımlar ve prosedürler",
      version: "v1.5",
      status: "approved",
      assignedDate: "03.01.2024",
      dueDate: "03.07.2024",
      lastModified: "09.01.2024",
      modifiedBy: "Can Öztürk",
      size: "3.1 MB",
      tags: ["acil", "talimat", "güvenlik"],
    },
    {
      id: "4",
      docNumber: "DYS-FRM-2024-004",
      name: "Çalışan Değerlendirme Formu",
      type: "Form",
      subject: "İnsan Kaynakları",
      details: "Yıllık performans değerlendirme formu",
      version: "v4.0",
      status: "approved",
      assignedDate: "02.01.2024",
      dueDate: "31.12.2024",
      lastModified: "11.01.2024",
      modifiedBy: "Zeynep Kaya",
      size: "856 KB",
      tags: ["form", "ik", "performans"],
    },
    {
      id: "5",
      docNumber: "DYS-STD-2024-005",
      name: "Kod Yazım Standartları",
      type: "Standart",
      subject: "Yazılım Geliştirme",
      details: "Yazılım geliştirme kod yazım kuralları ve standartları",
      version: "v2.3",
      status: "pending",
      assignedDate: "10.01.2024",
      dueDate: "10.03.2024",
      lastModified: "13.01.2024",
      modifiedBy: "Ahmet Yıldız",
      size: "1.2 MB",
      tags: ["standart", "yazılım", "geliştirme"],
    },
    {
      id: "6",
      docNumber: "DYS-KIL-2024-006",
      name: "Yeni Çalışan Oryantasyon Kılavuzu",
      type: "Kılavuz",
      subject: "İnsan Kaynakları",
      details: "Yeni işe başlayan çalışanlar için kapsamlı kılavuz",
      version: "v1.8",
      status: "approved",
      assignedDate: "01.01.2024",
      dueDate: "31.12.2024",
      lastModified: "08.01.2024",
      modifiedBy: "Elif Şahin",
      size: "4.5 MB",
      tags: ["kılavuz", "ik", "oryantasyon"],
    },
  ];

  const filteredDocuments = documents.filter((doc) => {
    const matchesSearch =
      doc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.docNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesType = filterType === "all" || doc.type === filterType;
    const matchesStatus = filterStatus === "all" || doc.status === filterStatus;
    return matchesSearch && matchesType && matchesStatus;
  });

  // Drag & Drop
  const onDrop = useCallback((acceptedFiles: File[]) => {
    toast({
      title: "Dosyalar Yükleniyor",
      description: `${acceptedFiles.length} dosya yükleniyor...`,
    });
    
    // Simüle edilmiş yükleme
    setTimeout(() => {
      toast({
        title: "Başarılı!",
        description: `${acceptedFiles.length} dosya başarıyla yüklendi.`,
      });
    }, 1500);
  }, [toast]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'application/msword': ['.doc'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
      'application/vnd.ms-excel': ['.xls'],
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx'],
    },
  });

  // Export to Excel
  const handleExportToExcel = () => {
    const exportData = filteredDocuments.map(doc => ({
      "Doküman No": doc.docNumber,
      "Doküman Adı": doc.name,
      "Tür": doc.type,
      "Konu": doc.subject,
      "Detaylar": doc.details,
      "Versiyon": doc.version,
      "Durum": getStatusText(doc.status),
      "Atanma Tarihi": doc.assignedDate,
      "Son Tarih": doc.dueDate,
      "Son Değişiklik": doc.lastModified,
      "Değiştiren": doc.modifiedBy,
      "Boyut": doc.size,
    }));

    const ws = XLSX.utils.json_to_sheet(exportData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Dokümanlar");
    
    const excelBuffer = XLSX.write(wb, { bookType: "xlsx", type: "array" });
    const data = new Blob([excelBuffer], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
    saveAs(data, `DYS_Dokumanlar_${new Date().toISOString().split('T')[0]}.xlsx`);
    
    toast({
      title: "Excel Dışa Aktarıldı",
      description: `${filteredDocuments.length} doküman Excel'e aktarıldı.`,
    });
  };

  // Export to CSV
  const handleExportToCSV = () => {
    const headers = ["Doküman No", "Doküman Adı", "Tür", "Konu", "Durum", "Atanma Tarihi", "Son Tarih"];
    const csvData = filteredDocuments.map(doc => [
      doc.docNumber,
      doc.name,
      doc.type,
      doc.subject,
      getStatusText(doc.status),
      doc.assignedDate,
      doc.dueDate,
    ]);

    const csvContent = [
      headers.join(","),
      ...csvData.map(row => row.join(","))
    ].join("\n");

    const blob = new Blob(["\ufeff" + csvContent], { type: "text/csv;charset=utf-8;" });
    saveAs(blob, `DYS_Dokumanlar_${new Date().toISOString().split('T')[0]}.csv`);
    
    toast({
      title: "CSV Dışa Aktarıldı",
      description: `${filteredDocuments.length} doküman CSV'ye aktarıldı.`,
    });
  };

  // Toplu işlemler
  const handleSelectAll = () => {
    if (selectedDocs.length === filteredDocuments.length) {
      setSelectedDocs([]);
    } else {
      setSelectedDocs(filteredDocuments.map(d => d.id));
    }
  };

  const handleSelectDoc = (docId: string) => {
    setSelectedDocs(prev => 
      prev.includes(docId) 
        ? prev.filter(id => id !== docId)
        : [...prev, docId]
    );
  };

  const handleBulkDelete = () => {
    toast({
      title: "Toplu Silme",
      description: `${selectedDocs.length} doküman silindi.`,
      variant: "destructive",
    });
    setSelectedDocs([]);
    setBulkActionMode(false);
  };

  const handleBulkDownload = () => {
    toast({
      title: "Toplu İndirme",
      description: `${selectedDocs.length} doküman indiriliyor...`,
    });
  };

  const handleBulkStatusChange = (newStatus: string) => {
    toast({
      title: "Durum Güncellendi",
      description: `${selectedDocs.length} dokümanın durumu güncellendi.`,
    });
    setSelectedDocs([]);
    setBulkActionMode(false);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "approved":
        return "bg-green-100 text-green-800";
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      case "in-review":
        return "bg-blue-100 text-blue-800";
      case "rejected":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "approved":
        return "Onaylandı";
      case "pending":
        return "Bekliyor";
      case "in-review":
        return "İnceleniyor";
      case "rejected":
        return "Reddedildi";
      default:
        return status;
    }
  };

  const handleUpload = () => {
    setUploadDialogOpen(false);
    toast({
      title: "Doküman Yüklendi",
      description: "Doküman başarıyla depoya eklendi.",
    });
  };

  const handleView = (id: string) => {
    navigate(`/documents/${id}`);
  };

  const handleDownload = (doc: any) => {
    toast({
      title: "İndiriliyor",
      description: `${doc.name} indiriliyor...`,
    });
    // Simüle edilmiş indirme
    setTimeout(() => {
      toast({
        title: "İndirme Tamamlandı",
        description: `${doc.name} başarıyla indirildi.`,
      });
    }, 1500);
  };

  const handleEdit = (doc: any) => {
    toast({
      title: "Düzenleme Modu",
      description: `${doc.name} düzenleniyor...`,
    });
    // Düzenleme sayfasına yönlendirme
    setTimeout(() => {
      navigate(`/documents/${doc.id}/edit`);
    }, 500);
  };

  const handleDelete = (doc: any) => {
    setSelectedDoc(doc);
    setDeleteDialogOpen(true);
  };

  const confirmDelete = () => {
    setDeleteDialogOpen(false);
    toast({
      title: "Doküman Silindi",
      description: `${selectedDoc?.name} başarıyla silindi.`,
      variant: "destructive",
    });
    setSelectedDoc(null);
  };

  const handleVersionHistory = (doc: any) => {
    toast({
      title: "Versiyon Geçmişi",
      description: `${doc.name} için versiyon geçmişi görüntüleniyor...`,
    });
    // Versiyon geçmişi sayfasına yönlendirme
    setTimeout(() => {
      navigate(`/documents/${doc.id}/versions`);
    }, 500);
  };

  return (
    <MainLayout>
      <div className="p-4 space-y-4 bg-gray-50">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-lg font-bold text-gray-900">Doküman Deposu</h1>
            <p className="text-xs text-gray-600 mt-0.5">
              Tüm dokümanlarınızı yönetin ve düzenleyin
              <span className="ml-2 text-[10px] text-gray-500">
                (Kısayollar: Ctrl+K: Ara, Ctrl+U: Yükle, Ctrl+E: Excel)
              </span>
            </p>
          </div>
          <div className="flex gap-2">
            <Button 
              variant="outline" 
              className="gap-2 h-8 text-xs"
              onClick={() => setBulkActionMode(!bulkActionMode)}
            >
              <CheckSquare className="w-3.5 h-3.5" />
              {bulkActionMode ? "İptal" : "Toplu İşlem"}
            </Button>
            <Dialog open={uploadDialogOpen} onOpenChange={setUploadDialogOpen}>
              <DialogTrigger asChild>
                <Button className="gap-2 h-8 text-xs bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700">
                  <Upload className="w-3.5 h-3.5" />
                  Doküman Yükle
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[500px]">
                <DialogHeader>
                  <DialogTitle className="text-base">Yeni Doküman Yükle</DialogTitle>
                  <DialogDescription className="text-xs">
                    Depoya meta verilerle birlikte yeni bir doküman ekleyin
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-3 py-3">
                  {/* Drag & Drop Zone */}
                  <div 
                    {...getRootProps()} 
                    className={`border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-colors ${
                      isDragActive 
                        ? "border-blue-500 bg-blue-50" 
                        : "border-gray-300 hover:border-blue-400 hover:bg-gray-50"
                    }`}
                  >
                    <input {...getInputProps()} />
                    <CloudUpload className="w-10 h-10 mx-auto mb-2 text-gray-400" />
                    {isDragActive ? (
                      <p className="text-sm text-blue-600 font-medium">Dosyaları buraya bırakın...</p>
                    ) : (
                      <>
                        <p className="text-sm font-medium text-gray-700">Dosyaları sürükleyip bırakın</p>
                        <p className="text-xs text-gray-500 mt-1">veya tıklayarak seçin</p>
                        <p className="text-[10px] text-gray-400 mt-2">PDF, DOC, DOCX, XLS, XLSX</p>
                      </>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="title" className="text-xs">Doküman Başlığı</Label>
                    <Input id="title" placeholder="Doküman başlığını girin" className="h-8 text-xs" />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="type" className="text-xs">Doküman Türü</Label>
                    <Select>
                      <SelectTrigger className="h-8 text-xs">
                        <SelectValue placeholder="Tür seçin" />
                      </SelectTrigger>
                      <SelectContent>
                        {DOCUMENT_TYPES.map((type) => (
                          <SelectItem key={type} value={type.toLowerCase()}>
                            {type}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="subject" className="text-xs">Konu</Label>
                    <Input id="subject" placeholder="Doküman konusunu girin" className="h-8 text-xs" />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="details" className="text-xs">Detaylar</Label>
                    <Textarea id="details" placeholder="Doküman detaylarını girin" rows={2} className="text-xs" />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-1.5">
                      <Label htmlFor="assignedDate" className="text-xs">Atanma Tarihi</Label>
                      <Input id="assignedDate" type="date" className="h-8 text-xs" />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="dueDate" className="text-xs">Son Tarih</Label>
                      <Input id="dueDate" type="date" className="h-8 text-xs" />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="tags" className="text-xs">Etiketler (virgülle ayırın)</Label>
                    <Input id="tags" placeholder="örn: mali, çeyreklik, 2024" className="h-8 text-xs" />
                  </div>
                </div>
                <div className="flex justify-end gap-2">
                  <Button variant="outline" onClick={() => setUploadDialogOpen(false)} className="h-8 text-xs">
                    İptal
                  </Button>
                  <Button onClick={handleUpload} className="h-8 text-xs bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700">Yükle</Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* Bulk Actions Bar */}
        {bulkActionMode && selectedDocs.length > 0 && (
          <Card className="border-blue-200 bg-blue-50">
            <CardContent className="p-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Badge className="bg-blue-600">{selectedDocs.length} seçili</Badge>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="h-7 text-xs"
                    onClick={handleBulkDownload}
                  >
                    <Download className="w-3 h-3 mr-1" />
                    Toplu İndir
                  </Button>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="outline" size="sm" className="h-7 text-xs">
                        Durum Değiştir
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                      <DropdownMenuItem onClick={() => handleBulkStatusChange("approved")}>
                        Onaylandı
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => handleBulkStatusChange("pending")}>
                        Bekliyor
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => handleBulkStatusChange("in-review")}>
                        İnceleniyor
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                  <Button 
                    variant="destructive" 
                    size="sm" 
                    className="h-7 text-xs"
                    onClick={handleBulkDelete}
                  >
                    <Trash2 className="w-3 h-3 mr-1" />
                    Toplu Sil
                  </Button>
                </div>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="h-7 text-xs"
                  onClick={() => {
                    setSelectedDocs([]);
                    setBulkActionMode(false);
                  }}
                >
                  <X className="w-3 h-3" />
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Search and Filters */}
        <Card className="border-gray-200">
          <CardContent className="p-3">
            <div className="flex flex-col md:flex-row gap-2">
              <div className="flex-1 relative">
                <Search className="absolute left-2.5 top-1/2 transform -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />
                <Input
                  id="search-input"
                  placeholder="Doküman numarası, isim, konu veya etiketlere göre ara... (Ctrl+K)"
                  className="pl-8 h-8 text-xs border-gray-200"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <Select value={filterType} onValueChange={setFilterType}>
                <SelectTrigger className="w-full md:w-40 h-8 text-xs border-gray-200">
                  <SelectValue placeholder="Türe göre filtrele" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tüm Türler</SelectItem>
                  {DOCUMENT_TYPES.map((type) => (
                    <SelectItem key={type} value={type}>
                      {type}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger className="w-full md:w-40 h-8 text-xs border-gray-200">
                  <SelectValue placeholder="Duruma göre filtrele" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tüm Durumlar</SelectItem>
                  <SelectItem value="approved">Onaylandı</SelectItem>
                  <SelectItem value="pending">Bekliyor</SelectItem>
                  <SelectItem value="in-review">İnceleniyor</SelectItem>
                  <SelectItem value="rejected">Reddedildi</SelectItem>
                </SelectContent>
              </Select>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" className="gap-2 h-8 text-xs">
                    <FileDown className="w-3.5 h-3.5" />
                    Dışa Aktar
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuItem onClick={handleExportToExcel}>
                    <FileDown className="w-3.5 h-3.5 mr-2" />
                    Excel (.xlsx)
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={handleExportToCSV}>
                    <FileDown className="w-3.5 h-3.5 mr-2" />
                    CSV (.csv)
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </CardContent>
        </Card>

        {/* Documents Table */}
        <Card className="border-gray-200">
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow className="bg-gray-50 hover:bg-gray-50">
                  {bulkActionMode && (
                    <TableHead className="w-12 h-9">
                      <Checkbox 
                        checked={selectedDocs.length === filteredDocuments.length}
                        onCheckedChange={handleSelectAll}
                      />
                    </TableHead>
                  )}
                  <TableHead className="font-semibold text-xs h-9">
                    <div className="flex items-center gap-1">
                      <Hash className="w-3 h-3" />
                      Doküman No
                    </div>
                  </TableHead>
                  <TableHead className="font-semibold text-xs h-9">Doküman Adı</TableHead>
                  <TableHead className="font-semibold text-xs h-9">
                    <div className="flex items-center gap-1">
                      <FolderOpen className="w-3 h-3" />
                      Tür
                    </div>
                  </TableHead>
                  <TableHead className="font-semibold text-xs h-9">Konu</TableHead>
                  <TableHead className="font-semibold text-xs h-9">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      Atanma
                    </div>
                  </TableHead>
                  <TableHead className="font-semibold text-xs h-9">
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      Son Tarih
                    </div>
                  </TableHead>
                  <TableHead className="font-semibold text-xs h-9">Durum</TableHead>
                  <TableHead className="text-right font-semibold text-xs h-9">İşlemler</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredDocuments.map((doc) => (
                  <TableRow key={doc.id} className="hover:bg-gray-50 transition-colors">
                    {bulkActionMode && (
                      <TableCell className="py-2">
                        <Checkbox 
                          checked={selectedDocs.includes(doc.id)}
                          onCheckedChange={() => handleSelectDoc(doc.id)}
                        />
                      </TableCell>
                    )}
                    <TableCell className="py-2">
                      <div className="flex items-center gap-1.5">
                        <Badge variant="outline" className="text-[10px] h-4 px-1.5 border-blue-300 text-blue-700 font-mono">
                          {doc.docNumber}
                        </Badge>
                      </div>
                    </TableCell>
                    <TableCell className="py-2">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center flex-shrink-0">
                          <FileText className="w-4 h-4 text-blue-600" />
                        </div>
                        <div className="min-w-0">
                          <Link to={`/documents/${doc.id}`}>
                            <p className="font-medium text-xs hover:text-blue-600 transition-colors truncate">{doc.name}</p>
                          </Link>
                          <p className="text-[10px] text-gray-500 truncate">{doc.details}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="py-2">
                      <Badge variant="outline" className="text-[10px] h-4 px-1.5 border-gray-300">{doc.type}</Badge>
                    </TableCell>
                    <TableCell className="text-xs text-gray-600 py-2">{doc.subject}</TableCell>
                    <TableCell className="text-xs text-gray-600 py-2">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {doc.assignedDate}
                      </div>
                    </TableCell>
                    <TableCell className="text-xs text-gray-600 py-2">
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {doc.dueDate}
                      </div>
                    </TableCell>
                    <TableCell className="py-2">
                      <Badge className={`text-[10px] h-4 px-1.5 ${getStatusColor(doc.status)}`}>{getStatusText(doc.status)}</Badge>
                    </TableCell>
                    <TableCell className="text-right py-2">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="hover:bg-gray-100 h-7 w-7">
                            <MoreVertical className="w-3.5 h-3.5" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => handleView(doc.id)} className="text-xs">
                            <Eye className="w-3.5 h-3.5 mr-2" />
                            Görüntüle
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleDownload(doc)} className="text-xs">
                            <Download className="w-3.5 h-3.5 mr-2" />
                            İndir
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleEdit(doc)} className="text-xs">
                            <Edit className="w-3.5 h-3.5 mr-2" />
                            Düzenle
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleVersionHistory(doc)} className="text-xs">
                            <FolderOpen className="w-3.5 h-3.5 mr-2" />
                            Versiyon Geçmişi
                          </DropdownMenuItem>
                          <DropdownMenuItem className="text-red-600 text-xs" onClick={() => handleDelete(doc)}>
                            <Trash2 className="w-3.5 h-3.5 mr-2" />
                            Sil
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Delete Confirmation Dialog */}
        <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle className="text-base">Dokümanı Silmek İstediğinize Emin Misiniz?</AlertDialogTitle>
              <AlertDialogDescription className="text-xs">
                Bu işlem geri alınamaz. <strong>{selectedDoc?.name}</strong> ({selectedDoc?.docNumber}) kalıcı olarak silinecektir.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel className="h-8 text-xs">İptal</AlertDialogCancel>
              <AlertDialogAction onClick={confirmDelete} className="bg-red-600 hover:bg-red-700 h-8 text-xs">
                Sil
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </MainLayout>
  );
};

export default DocumentRepository;