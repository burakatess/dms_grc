import React, { useState } from "react";
import { MainLayout } from "@/components/layout/MainLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Search,
  Filter,
  FileText,
  Image as ImageIcon,
  Calendar,
  User,
  Tag,
  Sparkles,
  Grid3x3,
  List,
  Eye,
  Download,
  Star,
  Clock,
  Bookmark,
  TrendingUp,
} from "lucide-react";
import { useToast } from "@/components/ui/use-toast";
import { Link } from "react-router-dom";

const SmartSearch = () => {
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState("");
  const [searchMode, setSearchMode] = useState("all");
  const [viewMode, setViewMode] = useState<"list" | "grid" | "gallery">("list");
  const [dateFilter, setDateFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");
  const [departmentFilter, setDepartmentFilter] = useState("all");

  const searchResults = [
    {
      id: "1",
      name: "Bilgi Güvenliği Politikası v3.2",
      docNumber: "DYS-POL-2024-001",
      type: "Politika",
      department: "Bilgi Teknolojileri",
      date: "10.01.2024",
      author: "Ayşe Yılmaz",
      size: "2.4 MB",
      tags: ["güvenlik", "politika", "ISO27001"],
      relevance: 98,
      preview: "Bu politika, kurumumuzun bilgi varlıklarının gizlilik, bütünlük ve erişilebilirliğini korumak amacıyla...",
      thumbnail: "/doc-thumb.png",
    },
    {
      id: "2",
      name: "KVKK Uyumluluk Kılavuzu",
      docNumber: "DYS-KIL-2024-002",
      type: "Kılavuz",
      department: "Hukuk",
      date: "08.01.2024",
      author: "Mehmet Demir",
      size: "1.8 MB",
      tags: ["KVKK", "GDPR", "kişisel-veri"],
      relevance: 95,
      preview: "Kişisel verilerin korunması kanunu kapsamında kurumumuzun uyması gereken kurallar ve prosedürler...",
      thumbnail: "/doc-thumb.png",
    },
    {
      id: "3",
      name: "2024 Stratejik Plan",
      docNumber: "DYS-PLN-2024-003",
      type: "Plan",
      department: "Yönetim",
      date: "05.01.2024",
      author: "Can Öztürk",
      size: "3.1 MB",
      tags: ["strateji", "planlama", "2024"],
      relevance: 92,
      preview: "2024 yılı için belirlenen stratejik hedefler, eylem planları ve performans göstergeleri...",
      thumbnail: "/doc-thumb.png",
    },
  ];

  const savedSearches = [
    { id: "1", name: "Son 30 günün politikaları", query: "type:politika date:30d", count: 12 },
    { id: "2", name: "Onay bekleyen dokümanlar", query: "status:pending", count: 23 },
    { id: "3", name: "KVKK ile ilgili belgeler", query: "tag:KVKK", count: 45 },
  ];

  const popularSearches = [
    "ISO 27001",
    "KVKV uyumluluk",
    "Güvenlik politikası",
    "Sözleşme şablonu",
    "Fatura onay",
  ];

  const recentSearches = [
    "bilgi güvenliği",
    "2024 stratejik plan",
    "çalışan el kitabı",
  ];

  const handleSearch = () => {
    if (!searchQuery.trim()) {
      toast({
        title: "Arama Sorgusu Gerekli",
        description: "Lütfen aramak istediğiniz terimi girin.",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Arama Yapılıyor",
      description: `"${searchQuery}" için ${searchMode === "all" ? "tüm alanlarda" : searchMode === "metadata" ? "metadata'da" : searchMode === "fulltext" ? "tam metinde" : "OCR ile"} arama yapılıyor...`,
    });
  };

  const handleSaveSearch = () => {
    toast({
      title: "Arama Kaydedildi",
      description: "Bu arama sorgunuz kaydedildi.",
    });
  };

  const handleAISearch = () => {
    toast({
      title: "AI Arama Aktif",
      description: "Doğal dil işleme ile arama yapılıyor...",
    });
  };

  return (
    <MainLayout>
      <div className="p-4 space-y-4 bg-gray-50 dark:bg-gray-900">
        {/* Header */}
        <div>
          <h1 className="text-lg font-bold text-gray-900 dark:text-gray-100">Akıllı Arama</h1>
          <p className="text-xs text-gray-600 dark:text-gray-400 mt-0.5">
            Metadata, tam metin ve OCR destekli gelişmiş arama
          </p>
        </div>

        {/* Search Bar */}
        <Card className="border-gray-200 dark:border-gray-700">
          <CardContent className="p-4">
            <div className="space-y-3">
              {/* Main Search */}
              <div className="flex gap-2">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <Input
                    placeholder='Doğal dil ile arama yapın: "Geçen yıl imzalanan sözleşmeleri göster"'
                    className="pl-10 h-10 text-sm border-gray-200 dark:border-gray-600"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && handleSearch()}
                  />
                </div>
                <Button onClick={handleSearch} className="h-10 px-6 bg-gradient-to-r from-blue-600 to-indigo-600">
                  <Search className="w-4 h-4 mr-2" />
                  Ara
                </Button>
                <Button onClick={handleAISearch} variant="outline" className="h-10 px-4">
                  <Sparkles className="w-4 h-4 mr-2" />
                  AI Ara
                </Button>
              </div>

              {/* Search Mode */}
              <div className="flex items-center gap-2">
                <span className="text-xs text-gray-600 dark:text-gray-400">Arama Modu:</span>
                <div className="flex gap-1">
                  {[
                    { value: "all", label: "Tümü" },
                    { value: "metadata", label: "Metadata" },
                    { value: "fulltext", label: "Tam Metin" },
                    { value: "ocr", label: "OCR" },
                  ].map((mode) => (
                    <Button
                      key={mode.value}
                      variant={searchMode === mode.value ? "default" : "outline"}
                      size="sm"
                      onClick={() => setSearchMode(mode.value)}
                      className="h-7 text-xs"
                    >
                      {mode.label}
                    </Button>
                  ))}
                </div>
              </div>

              {/* Filters */}
              <div className="flex flex-wrap gap-2">
                <Select value={dateFilter} onValueChange={setDateFilter}>
                  <SelectTrigger className="w-40 h-8 text-xs">
                    <Calendar className="w-3.5 h-3.5 mr-2" />
                    <SelectValue placeholder="Tarih" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Tüm Zamanlar</SelectItem>
                    <SelectItem value="today">Bugün</SelectItem>
                    <SelectItem value="week">Son 7 Gün</SelectItem>
                    <SelectItem value="month">Son 30 Gün</SelectItem>
                    <SelectItem value="year">Son 1 Yıl</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={typeFilter} onValueChange={setTypeFilter}>
                  <SelectTrigger className="w-40 h-8 text-xs">
                    <FileText className="w-3.5 h-3.5 mr-2" />
                    <SelectValue placeholder="Tür" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Tüm Türler</SelectItem>
                    <SelectItem value="politika">Politika</SelectItem>
                    <SelectItem value="prosedur">Prosedür</SelectItem>
                    <SelectItem value="talimat">Talimat</SelectItem>
                    <SelectItem value="form">Form</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={departmentFilter} onValueChange={setDepartmentFilter}>
                  <SelectTrigger className="w-40 h-8 text-xs">
                    <User className="w-3.5 h-3.5 mr-2" />
                    <SelectValue placeholder="Departman" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Tüm Departmanlar</SelectItem>
                    <SelectItem value="it">Bilgi Teknolojileri</SelectItem>
                    <SelectItem value="hr">İnsan Kaynakları</SelectItem>
                    <SelectItem value="legal">Hukuk</SelectItem>
                    <SelectItem value="finance">Finans</SelectItem>
                  </SelectContent>
                </Select>

                <Button variant="outline" size="sm" onClick={handleSaveSearch} className="h-8 text-xs">
                  <Bookmark className="w-3.5 h-3.5 mr-1" />
                  Aramayı Kaydet
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
          {/* Sidebar */}
          <div className="space-y-4">
            {/* Saved Searches */}
            <Card className="border-gray-200 dark:border-gray-700">
              <CardContent className="p-3">
                <h3 className="text-xs font-semibold text-gray-900 dark:text-gray-100 mb-2 flex items-center gap-1">
                  <Bookmark className="w-3.5 h-3.5" />
                  Kayıtlı Aramalar
                </h3>
                <div className="space-y-2">
                  {savedSearches.map((search) => (
                    <div
                      key={search.id}
                      className="p-2 bg-gray-50 dark:bg-gray-800 rounded-lg cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                    >
                      <p className="text-xs font-medium text-gray-900 dark:text-gray-100">{search.name}</p>
                      <div className="flex items-center justify-between mt-1">
                        <p className="text-[10px] text-gray-600 dark:text-gray-400 truncate">{search.query}</p>
                        <Badge variant="secondary" className="text-[10px] h-4 px-1.5">
                          {search.count}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Popular Searches */}
            <Card className="border-gray-200 dark:border-gray-700">
              <CardContent className="p-3">
                <h3 className="text-xs font-semibold text-gray-900 dark:text-gray-100 mb-2 flex items-center gap-1">
                  <TrendingUp className="w-3.5 h-3.5" />
                  Popüler Aramalar
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {popularSearches.map((search, index) => (
                    <Badge
                      key={index}
                      variant="outline"
                      className="text-xs cursor-pointer hover:bg-blue-50 dark:hover:bg-blue-900/20"
                      onClick={() => setSearchQuery(search)}
                    >
                      {search}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Recent Searches */}
            <Card className="border-gray-200 dark:border-gray-700">
              <CardContent className="p-3">
                <h3 className="text-xs font-semibold text-gray-900 dark:text-gray-100 mb-2 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  Son Aramalar
                </h3>
                <div className="space-y-1.5">
                  {recentSearches.map((search, index) => (
                    <div
                      key={index}
                      className="text-xs text-gray-600 dark:text-gray-400 cursor-pointer hover:text-blue-600 dark:hover:text-blue-400"
                      onClick={() => setSearchQuery(search)}
                    >
                      {search}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Results */}
          <div className="lg:col-span-3 space-y-3">
            {/* Results Header */}
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                  {searchResults.length} sonuç bulundu
                </p>
                <p className="text-xs text-gray-600 dark:text-gray-400">
                  Arama süresi: 0.23 saniye
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-gray-600 dark:text-gray-400">Görünüm:</span>
                <div className="flex gap-1">
                  <Button
                    variant={viewMode === "list" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setViewMode("list")}
                    className="h-7 w-7 p-0"
                  >
                    <List className="w-3.5 h-3.5" />
                  </Button>
                  <Button
                    variant={viewMode === "grid" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setViewMode("grid")}
                    className="h-7 w-7 p-0"
                  >
                    <Grid3x3 className="w-3.5 h-3.5" />
                  </Button>
                  <Button
                    variant={viewMode === "gallery" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setViewMode("gallery")}
                    className="h-7 w-7 p-0"
                  >
                    <ImageIcon className="w-3.5 h-3.5" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Results List */}
            {viewMode === "list" && (
              <div className="space-y-2">
                {searchResults.map((result) => (
                  <Card key={result.id} className="border-gray-200 dark:border-gray-700 hover:shadow-md transition-shadow">
                    <CardContent className="p-4">
                      <div className="flex gap-3">
                        <div className="w-12 h-12 bg-blue-50 dark:bg-blue-900/20 rounded-lg flex items-center justify-center flex-shrink-0">
                          <FileText className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between mb-1">
                            <div className="flex-1">
                              <Link to={`/documents/${result.id}`}>
                                <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100 hover:text-blue-600 dark:hover:text-blue-400">
                                  {result.name}
                                </h3>
                              </Link>
                              <div className="flex items-center gap-2 mt-1">
                                <Badge variant="outline" className="text-[10px] h-4 px-1.5">
                                  {result.docNumber}
                                </Badge>
                                <Badge variant="outline" className="text-[10px] h-4 px-1.5">
                                  {result.type}
                                </Badge>
                                <span className="text-[10px] text-gray-500 dark:text-gray-500">
                                  {result.department}
                                </span>
                              </div>
                            </div>
                            <div className="flex items-center gap-1 ml-2">
                              <Badge className="text-[10px] h-4 px-1.5 bg-green-100 text-green-800">
                                %{result.relevance}
                              </Badge>
                            </div>
                          </div>
                          <p className="text-xs text-gray-600 dark:text-gray-400 line-clamp-2 mb-2">
                            {result.preview}
                          </p>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3 text-[10px] text-gray-500 dark:text-gray-500">
                              <span className="flex items-center gap-1">
                                <User className="w-3 h-3" />
                                {result.author}
                              </span>
                              <span className="flex items-center gap-1">
                                <Calendar className="w-3 h-3" />
                                {result.date}
                              </span>
                              <span>{result.size}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Button variant="ghost" size="sm" className="h-6 text-xs">
                                <Eye className="w-3 h-3 mr-1" />
                                Görüntüle
                              </Button>
                              <Button variant="ghost" size="sm" className="h-6 text-xs">
                                <Download className="w-3 h-3 mr-1" />
                                İndir
                              </Button>
                            </div>
                          </div>
                          <div className="flex flex-wrap gap-1 mt-2">
                            {result.tags.map((tag) => (
                              <Badge key={tag} variant="secondary" className="text-[10px] h-4 px-1.5">
                                <Tag className="w-2.5 h-2.5 mr-0.5" />
                                {tag}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}

            {/* Grid View */}
            {viewMode === "grid" && (
              <div className="grid grid-cols-2 gap-3">
                {searchResults.map((result) => (
                  <Card key={result.id} className="border-gray-200 dark:border-gray-700 hover:shadow-md transition-shadow">
                    <CardContent className="p-3">
                      <div className="w-full h-32 bg-blue-50 dark:bg-blue-900/20 rounded-lg flex items-center justify-center mb-3">
                        <FileText className="w-12 h-12 text-blue-600 dark:text-blue-400" />
                      </div>
                      <h3 className="text-xs font-semibold text-gray-900 dark:text-gray-100 mb-1 line-clamp-2">
                        {result.name}
                      </h3>
                      <div className="flex items-center gap-1 mb-2">
                        <Badge variant="outline" className="text-[10px] h-4 px-1.5">
                          {result.type}
                        </Badge>
                        <Badge className="text-[10px] h-4 px-1.5 bg-green-100 text-green-800">
                          %{result.relevance}
                        </Badge>
                      </div>
                      <p className="text-[10px] text-gray-600 dark:text-gray-400 line-clamp-2 mb-2">
                        {result.preview}
                      </p>
                      <div className="flex gap-1">
                        <Button variant="outline" size="sm" className="flex-1 h-7 text-xs">
                          <Eye className="w-3 h-3 mr-1" />
                          Görüntüle
                        </Button>
                        <Button variant="outline" size="sm" className="h-7 w-7 p-0">
                          <Download className="w-3 h-3" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default SmartSearch;
