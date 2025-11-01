import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Download,
  Share2,
  FileText,
  Image as ImageIcon,
  Eye,
  Scan,
  MessageSquare,
  Clock,
  User,
  Tag,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ZoomOut,
  RotateCw,
  Printer,
  Edit,
  CheckCircle2,
  XCircle,
} from "lucide-react";
import { useToast } from "@/components/ui/use-toast";

interface DocumentViewerProps {
  documentId: string;
  documentUrl?: string;
  documentType?: string;
  onClose?: () => void;
}

const DocumentViewer = ({ 
  documentId, 
  documentUrl = "/sample.pdf",
  documentType = "pdf",
  onClose 
}: DocumentViewerProps) => {
  const { toast } = useToast();
  const [zoom, setZoom] = useState(100);
  const [rotation, setRotation] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages] = useState(5);
  const [ocrText, setOcrText] = useState("");
  const [isOcrProcessing, setIsOcrProcessing] = useState(false);
  const [comments, setComments] = useState([
    {
      id: "1",
      user: "Ayşe Yılmaz",
      text: "Bu belgenin 3. sayfasındaki tarih bilgisi güncellenmelidir.",
      time: "2 saat önce",
      page: 3,
    },
    {
      id: "2",
      user: "Mehmet Demir",
      text: "Onaylandı, arşive taşınabilir.",
      time: "1 gün önce",
      page: 1,
    },
  ]);
  const [newComment, setNewComment] = useState("");

  const metadata = {
    name: "Bilgi Güvenliği Politikası v3.2",
    docNumber: "DYS-POL-2024-001",
    type: "Politika",
    department: "Bilgi Teknolojileri",
    author: "Ayşe Yılmaz",
    createdDate: "05.01.2024",
    modifiedDate: "10.01.2024",
    version: "v3.2",
    status: "approved",
    retentionPeriod: "10 yıl",
    tags: ["güvenlik", "politika", "ISO27001", "KVKK"],
    size: "2.4 MB",
    pages: 5,
  };

  const revisionHistory = [
    { version: "v3.2", date: "10.01.2024", user: "Ayşe Yılmaz", changes: "Güvenlik standartları güncellendi" },
    { version: "v3.1", date: "15.12.2023", user: "Mehmet Demir", changes: "KVKK uyumluluğu eklendi" },
    { version: "v3.0", date: "01.11.2023", user: "Can Öztürk", changes: "Tam revizyon" },
  ];

  const handleOCR = async () => {
    setIsOcrProcessing(true);
    toast({
      title: "OCR İşlemi Başlatıldı",
      description: "Belge içeriği taranıyor...",
    });

    // Simulated OCR
    setTimeout(() => {
      setOcrText(`BİLGİ GÜVENLİĞİ POLİTİKASI

1. AMAÇ VE KAPSAM
Bu politika, kurumumuzun bilgi varlıklarının gizlilik, bütünlük ve erişilebilirliğini korumak amacıyla oluşturulmuştur.

2. SORUMLULUKLAR
- Bilgi Güvenliği Yöneticisi: Politikanın uygulanmasından sorumludur
- Çalışanlar: Politikaya uygun hareket etmekle yükümlüdür

3. GÜVENLİK KONTROL
- Erişim kontrolü
- Şifreleme
- Yedekleme
- Denetim kayıtları`);
      setIsOcrProcessing(false);
      toast({
        title: "OCR Tamamlandı",
        description: "Belge metni başarıyla çıkarıldı.",
      });
    }, 2000);
  };

  const handleAddComment = () => {
    if (!newComment.trim()) return;
    
    const comment = {
      id: Date.now().toString(),
      user: "Burak Ateş",
      text: newComment,
      time: "Şimdi",
      page: currentPage,
    };
    
    setComments([comment, ...comments]);
    setNewComment("");
    toast({
      title: "Yorum Eklendi",
      description: "Yorumunuz başarıyla kaydedildi.",
    });
  };

  const handleDownload = () => {
    toast({
      title: "İndiriliyor",
      description: `${metadata.name} indiriliyor...`,
    });
  };

  const handleShare = () => {
    toast({
      title: "Paylaşım Bağlantısı",
      description: "Güvenli paylaşım bağlantısı oluşturuldu.",
    });
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
      {/* Main Viewer */}
      <div className="flex-1 flex flex-col">
        {/* Toolbar */}
        <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 p-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {onClose && (
              <Button variant="ghost" size="sm" onClick={onClose} className="h-8">
                <ChevronLeft className="w-4 h-4 mr-1" />
                Geri
              </Button>
            )}
            <div className="h-6 w-px bg-gray-300 dark:bg-gray-600 mx-2" />
            <Badge variant="outline" className="text-xs">
              {metadata.docNumber}
            </Badge>
            <h2 className="text-sm font-semibold dark:text-gray-100">{metadata.name}</h2>
          </div>

          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={handleDownload} className="h-8 text-xs">
              <Download className="w-3.5 h-3.5 mr-1" />
              İndir
            </Button>
            <Button variant="outline" size="sm" onClick={handleShare} className="h-8 text-xs">
              <Share2 className="w-3.5 h-3.5 mr-1" />
              Paylaş
            </Button>
            <Button variant="outline" size="sm" onClick={handlePrint} className="h-8 text-xs">
              <Printer className="w-3.5 h-3.5 mr-1" />
              Yazdır
            </Button>
          </div>
        </div>

        {/* Document Controls */}
        <div className="bg-gray-100 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 p-2 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={() => setCurrentPage(Math.max(1, currentPage - 1))} disabled={currentPage === 1} className="h-7 w-7 p-0">
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <span className="text-xs dark:text-gray-300">
              Sayfa {currentPage} / {totalPages}
            </span>
            <Button variant="outline" size="sm" onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))} disabled={currentPage === totalPages} className="h-7 w-7 p-0">
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>

          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={() => setZoom(Math.max(50, zoom - 10))} className="h-7 w-7 p-0">
              <ZoomOut className="w-4 h-4" />
            </Button>
            <span className="text-xs dark:text-gray-300 w-12 text-center">{zoom}%</span>
            <Button variant="outline" size="sm" onClick={() => setZoom(Math.min(200, zoom + 10))} className="h-7 w-7 p-0">
              <ZoomIn className="w-4 h-4" />
            </Button>
            <Button variant="outline" size="sm" onClick={() => setRotation((rotation + 90) % 360)} className="h-7 w-7 p-0 ml-2">
              <RotateCw className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Document Display */}
        <div className="flex-1 overflow-auto bg-gray-200 dark:bg-gray-900 p-4">
          <div 
            className="max-w-4xl mx-auto bg-white dark:bg-gray-800 shadow-lg"
            style={{ 
              transform: `scale(${zoom / 100}) rotate(${rotation}deg)`,
              transformOrigin: 'top center',
              transition: 'transform 0.2s'
            }}
          >
            <div className="aspect-[8.5/11] flex items-center justify-center border border-gray-300 dark:border-gray-600">
              <div className="text-center p-8">
                <FileText className="w-16 h-16 mx-auto text-gray-400 mb-4" />
                <p className="text-sm text-gray-600 dark:text-gray-400">Belge Önizlemesi</p>
                <p className="text-xs text-gray-500 dark:text-gray-500 mt-2">
                  Sayfa {currentPage} / {totalPages}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Sidebar */}
      <div className="w-96 bg-white dark:bg-gray-800 border-l border-gray-200 dark:border-gray-700 flex flex-col">
        <Tabs defaultValue="metadata" className="flex-1 flex flex-col">
          <TabsList className="grid w-full grid-cols-4 h-10">
            <TabsTrigger value="metadata" className="text-xs">
              <FileText className="w-3.5 h-3.5 mr-1" />
              Bilgi
            </TabsTrigger>
            <TabsTrigger value="ocr" className="text-xs">
              <Scan className="w-3.5 h-3.5 mr-1" />
              OCR
            </TabsTrigger>
            <TabsTrigger value="comments" className="text-xs">
              <MessageSquare className="w-3.5 h-3.5 mr-1" />
              Yorum
            </TabsTrigger>
            <TabsTrigger value="history" className="text-xs">
              <Clock className="w-3.5 h-3.5 mr-1" />
              Geçmiş
            </TabsTrigger>
          </TabsList>

          <TabsContent value="metadata" className="flex-1 overflow-auto p-4 space-y-4">
            <div>
              <h3 className="text-xs font-semibold text-gray-600 dark:text-gray-400 mb-2">GENEL BİLGİLER</h3>
              <div className="space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-gray-600 dark:text-gray-400">Belge Türü:</span>
                  <Badge variant="outline" className="text-xs">{metadata.type}</Badge>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-gray-600 dark:text-gray-400">Departman:</span>
                  <span className="font-medium dark:text-gray-200">{metadata.department}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-gray-600 dark:text-gray-400">Yazar:</span>
                  <span className="font-medium dark:text-gray-200">{metadata.author}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-gray-600 dark:text-gray-400">Oluşturma:</span>
                  <span className="font-medium dark:text-gray-200">{metadata.createdDate}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-gray-600 dark:text-gray-400">Değişiklik:</span>
                  <span className="font-medium dark:text-gray-200">{metadata.modifiedDate}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-gray-600 dark:text-gray-400">Versiyon:</span>
                  <Badge className="text-xs bg-blue-100 text-blue-800">{metadata.version}</Badge>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-gray-600 dark:text-gray-400">Durum:</span>
                  <Badge className="text-xs bg-green-100 text-green-800">
                    <CheckCircle2 className="w-3 h-3 mr-1" />
                    Onaylandı
                  </Badge>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-gray-600 dark:text-gray-400">Saklama:</span>
                  <span className="font-medium dark:text-gray-200">{metadata.retentionPeriod}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-gray-600 dark:text-gray-400">Boyut:</span>
                  <span className="font-medium dark:text-gray-200">{metadata.size}</span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-xs font-semibold text-gray-600 dark:text-gray-400 mb-2 flex items-center gap-1">
                <Tag className="w-3.5 h-3.5" />
                ETİKETLER
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {metadata.tags.map((tag) => (
                  <Badge key={tag} variant="secondary" className="text-xs">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="ocr" className="flex-1 overflow-auto p-4">
            <div className="space-y-3">
              <Button 
                onClick={handleOCR} 
                disabled={isOcrProcessing}
                className="w-full h-9 text-xs"
              >
                <Scan className="w-3.5 h-3.5 mr-2" />
                {isOcrProcessing ? "Taranıyor..." : "OCR ile Metni Çıkar"}
              </Button>
              
              {ocrText && (
                <div>
                  <h3 className="text-xs font-semibold text-gray-600 dark:text-gray-400 mb-2">ÇIKARILAN METİN</h3>
                  <ScrollArea className="h-96 border border-gray-200 dark:border-gray-600 rounded-lg p-3">
                    <pre className="text-xs whitespace-pre-wrap dark:text-gray-300">{ocrText}</pre>
                  </ScrollArea>
                </div>
              )}
            </div>
          </TabsContent>

          <TabsContent value="comments" className="flex-1 flex flex-col p-4">
            <div className="flex-1 overflow-auto space-y-3 mb-3">
              {comments.map((comment) => (
                <div key={comment.id} className="bg-gray-50 dark:bg-gray-700 rounded-lg p-3">
                  <div className="flex items-start gap-2">
                    <div className="w-7 h-7 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center flex-shrink-0">
                      <User className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-medium dark:text-gray-200">{comment.user}</span>
                        <Badge variant="outline" className="text-[10px] h-4">
                          Sayfa {comment.page}
                        </Badge>
                      </div>
                      <p className="text-xs text-gray-700 dark:text-gray-300">{comment.text}</p>
                      <span className="text-[10px] text-gray-500 dark:text-gray-500 mt-1 block">{comment.time}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-2 border-t border-gray-200 dark:border-gray-700 pt-3">
              <Textarea
                placeholder="Yorum ekle..."
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                className="text-xs min-h-20"
              />
              <Button onClick={handleAddComment} className="w-full h-8 text-xs">
                <MessageSquare className="w-3.5 h-3.5 mr-2" />
                Yorum Ekle
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="history" className="flex-1 overflow-auto p-4">
            <h3 className="text-xs font-semibold text-gray-600 dark:text-gray-400 mb-3">REVİZYON GEÇMİŞİ</h3>
            <div className="space-y-3">
              {revisionHistory.map((revision, index) => (
                <div key={revision.version} className="relative pl-6 pb-3">
                  {index !== revisionHistory.length - 1 && (
                    <div className="absolute left-2 top-6 bottom-0 w-px bg-gray-300 dark:bg-gray-600" />
                  )}
                  <div className="absolute left-0 top-1 w-4 h-4 bg-blue-500 rounded-full border-2 border-white dark:border-gray-800" />
                  <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-3">
                    <div className="flex items-center justify-between mb-1">
                      <Badge className="text-xs bg-blue-100 text-blue-800">{revision.version}</Badge>
                      <span className="text-[10px] text-gray-500 dark:text-gray-400">{revision.date}</span>
                    </div>
                    <p className="text-xs text-gray-700 dark:text-gray-300 mb-1">{revision.changes}</p>
                    <div className="flex items-center gap-1 text-[10px] text-gray-500 dark:text-gray-400">
                      <User className="w-3 h-3" />
                      {revision.user}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default DocumentViewer;
