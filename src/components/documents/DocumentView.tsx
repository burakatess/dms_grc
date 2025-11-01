import React, { useState } from "react";
import { MainLayout } from "@/components/layout/MainLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import {
  FileText,
  Download,
  Edit,
  Share2,
  Clock,
  User,
  CheckCircle2,
  PenTool,
  History,
  Shield,
  ArrowLeft,
} from "lucide-react";
import { useParams, Link } from "react-router-dom";
import { useToast } from "@/components/ui/use-toast";

const DocumentView = () => {
  const { id } = useParams();
  const [signatureDialogOpen, setSignatureDialogOpen] = useState(false);
  const [shareDialogOpen, setShareDialogOpen] = useState(false);
  const { toast } = useToast();

  const document = {
    id: "1",
    name: "2024 4. Çeyrek Mali Raporu.pdf",
    type: "Mali",
    version: "v2.1",
    size: "2.4 MB",
    status: "approved",
    createdDate: "15.12.2023",
    lastModified: "10.01.2024",
    modifiedBy: "Ayşe Yılmaz",
    description: "2024 4. çeyrek için gelir analizi, gider dökümü ve gelecek projeksiyonlarını içeren kapsamlı mali rapor.",
    tags: ["mali", "çeyreklik", "2024"],
    permissions: {
      canEdit: true,
      canDelete: false,
      canShare: true,
    },
  };

  const versionHistory = [
    {
      version: "v2.1",
      date: "10.01.2024",
      author: "Ayşe Yılmaz",
      changes: "Gelir projeksiyonları güncellendi ve 4. çeyrek özeti eklendi",
      status: "current",
    },
    {
      version: "v2.0",
      date: "05.01.2024",
      author: "Mehmet Demir",
      changes: "Gider dökümü grafikleri eklendi",
      status: "archived",
    },
    {
      version: "v1.5",
      date: "28.12.2023",
      author: "Ayşe Yılmaz",
      changes: "Ön verilerle ilk taslak",
      status: "archived",
    },
  ];

  const signatures = [
    {
      id: "1",
      name: "Ahmet Yıldız",
      role: "Mali İşler Müdürü",
      status: "signed",
      date: "10.01.2024 14:30",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ahmet",
    },
    {
      id: "2",
      name: "Ayşe Yılmaz",
      role: "Finans Müdürü",
      status: "signed",
      date: "10.01.2024 10:15",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ayse",
    },
    {
      id: "3",
      name: "Mehmet Demir",
      role: "Direktör",
      status: "pending",
      date: null,
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Mehmet",
    },
  ];

  const auditLog = [
    {
      id: "1",
      action: "Doküman Onaylandı",
      user: "Ahmet Yıldız",
      timestamp: "10.01.2024 14:30:22",
      details: "v2.1 versiyonu onaylandı",
    },
    {
      id: "2",
      action: "Versiyon Güncellendi",
      user: "Ayşe Yılmaz",
      timestamp: "10.01.2024 09:15:10",
      details: "Yeni versiyon v2.1 yüklendi",
    },
    {
      id: "3",
      action: "Doküman Görüntülendi",
      user: "Mehmet Demir",
      timestamp: "09.01.2024 16:45:33",
      details: "v2.0 versiyonu görüntülendi",
    },
    {
      id: "4",
      action: "DLP Taraması Tamamlandı",
      user: "Sistem",
      timestamp: "09.01.2024 16:30:00",
      details: "İhlal tespit edilmedi",
    },
  ];

  const handleDownload = () => {
    toast({
      title: "İndirme Başlatıldı",
      description: `${document.name} dosyası indiriliyor...`,
    });
  };

  const handleShare = () => {
    toast({
      title: "Doküman Paylaşıldı",
      description: "Paylaşım bağlantısı oluşturuldu.",
    });
    setShareDialogOpen(false);
  };

  const handleEdit = () => {
    toast({
      title: "Düzenleme Modu",
      description: `${document.name} düzenleme için açılıyor...`,
    });
  };

  const handleViewVersion = (version: string) => {
    toast({
      title: "Versiyon Görüntüleniyor",
      description: `${version} versiyonu yükleniyor...`,
    });
  };

  const handleRequestSignature = () => {
    toast({
      title: "İmza İsteği Gönderildi",
      description: "Seçilen kişilere e-imza isteği gönderildi.",
    });
    setSignatureDialogOpen(false);
  };

  return (
    <MainLayout>
      <div className="p-4 space-y-4 bg-gray-50">
        {/* Header */}
        <div className="flex items-center gap-3">
          <Link to="/documents">
            <Button variant="ghost" size="icon" className="hover:bg-gray-100 h-8 w-8">
              <ArrowLeft className="w-4 h-4" />
            </Button>
          </Link>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-bold text-gray-900">{document.name}</h1>
              <Badge className="bg-green-100 text-green-800 text-[10px] h-4 px-1.5">Onaylandı</Badge>
            </div>
            <p className="text-xs text-gray-600 mt-0.5">{document.description}</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="gap-2 h-7 text-xs" onClick={handleDownload}>
              <Download className="w-3.5 h-3.5" />
              İndir
            </Button>
            <Dialog open={shareDialogOpen} onOpenChange={setShareDialogOpen}>
              <DialogTrigger asChild>
                <Button variant="outline" className="gap-2 h-7 text-xs">
                  <Share2 className="w-3.5 h-3.5" />
                  Paylaş
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle className="text-base">Dokümanı Paylaş</DialogTitle>
                  <DialogDescription className="text-xs">
                    Bu dokümanı diğer kullanıcılarla paylaşın
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-3 py-3">
                  <div className="space-y-1.5">
                    <Label className="text-xs">E-posta Adresleri</Label>
                    <Input placeholder="ornek@kurum.com, ornek2@kurum.com" className="h-8 text-xs" />
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-xs">İzin Seviyesi</Label>
                    <select className="w-full p-2 border rounded-md h-8 text-xs">
                      <option>Görüntüleme</option>
                      <option>Düzenleme</option>
                      <option>Tam Erişim</option>
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-xs">Mesaj (İsteğe Bağlı)</Label>
                    <Input placeholder="Paylaşım mesajı ekleyin" className="h-8 text-xs" />
                  </div>
                </div>
                <div className="flex justify-end gap-2">
                  <Button variant="outline" onClick={() => setShareDialogOpen(false)} className="h-8 text-xs">
                    İptal
                  </Button>
                  <Button onClick={handleShare} className="h-8 text-xs bg-blue-600 hover:bg-blue-700">
                    Paylaş
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
            {document.permissions.canEdit && (
              <Button className="gap-2 h-7 text-xs bg-blue-600 hover:bg-blue-700" onClick={handleEdit}>
                <Edit className="w-3.5 h-3.5" />
                Düzenle
              </Button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-4">
            {/* Document Preview */}
            <Card className="border-gray-200">
              <CardContent className="p-4">
                <div className="aspect-[8.5/11] bg-gradient-to-br from-gray-50 to-blue-50/30 rounded-lg flex items-center justify-center border border-gray-200">
                  <div className="text-center">
                    <FileText className="w-12 h-12 text-blue-500 mx-auto mb-3" />
                    <p className="text-sm text-gray-600 font-medium">Doküman Önizleme</p>
                    <p className="text-xs text-gray-500 mt-1">PDF görüntüleyici burada gömülü olacak</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Tabs */}
            <Card className="border-gray-200">
              <Tabs defaultValue="versions" className="w-full">
                <CardHeader className="pb-3">
                  <TabsList className="grid w-full grid-cols-3 h-9">
                    <TabsTrigger value="versions" className="text-xs">
                      <History className="w-3.5 h-3.5 mr-1.5" />
                      Versiyon Geçmişi
                    </TabsTrigger>
                    <TabsTrigger value="signatures" className="text-xs">
                      <PenTool className="w-3.5 h-3.5 mr-1.5" />
                      İmzalar
                    </TabsTrigger>
                    <TabsTrigger value="audit" className="text-xs">
                      <Shield className="w-3.5 h-3.5 mr-1.5" />
                      Denetim Kaydı
                    </TabsTrigger>
                  </TabsList>
                </CardHeader>
                <CardContent className="pt-0">
                  <TabsContent value="versions" className="space-y-2 mt-0">
                    {versionHistory.map((version) => (
                      <div key={version.version} className="flex items-start gap-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                        <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center flex-shrink-0">
                          <FileText className="w-4 h-4 text-blue-600" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <h4 className="font-medium text-xs">{version.version}</h4>
                            {version.status === "current" && (
                              <Badge className="bg-blue-500 text-[10px] h-4 px-1">Güncel</Badge>
                            )}
                          </div>
                          <p className="text-xs text-gray-600 mt-0.5">{version.changes}</p>
                          <div className="flex items-center gap-3 mt-1 text-[10px] text-gray-500">
                            <span className="flex items-center gap-1">
                              <User className="w-3 h-3" />
                              {version.author}
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {version.date}
                            </span>
                          </div>
                        </div>
                        <Button variant="outline" size="sm" className="h-7 text-xs" onClick={() => handleViewVersion(version.version)}>
                          Görüntüle
                        </Button>
                      </div>
                    ))}
                  </TabsContent>

                  <TabsContent value="signatures" className="space-y-3 mt-0">
                    <div className="flex justify-between items-center mb-3">
                      <p className="text-xs text-gray-600">
                        {signatures.filter((s) => s.status === "signed").length} / {signatures.length} imza toplandı
                      </p>
                      <Dialog open={signatureDialogOpen} onOpenChange={setSignatureDialogOpen}>
                        <DialogTrigger asChild>
                          <Button size="sm" className="gap-2 h-7 text-xs bg-blue-600 hover:bg-blue-700">
                            <PenTool className="w-3.5 h-3.5" />
                            İmza İste
                          </Button>
                        </DialogTrigger>
                        <DialogContent>
                          <DialogHeader>
                            <DialogTitle className="text-base">E-İmza İste</DialogTitle>
                            <DialogDescription className="text-xs">
                              Bu doküman için imzalayıcıları seçin
                            </DialogDescription>
                          </DialogHeader>
                          <div className="space-y-3 py-3">
                            <div className="space-y-1.5">
                              <Label className="text-xs">İmzalayıcıları Seçin</Label>
                              <div className="space-y-2">
                                {["Zeynep Kaya", "Can Öztürk", "Elif Şahin"].map((name) => (
                                  <div key={name} className="flex items-center space-x-2">
                                    <Checkbox id={name} />
                                    <label htmlFor={name} className="text-xs">{name}</label>
                                  </div>
                                ))}
                              </div>
                            </div>
                            <div className="space-y-1.5">
                              <Label htmlFor="message" className="text-xs">Mesaj (İsteğe Bağlı)</Label>
                              <Input id="message" placeholder="İmzalayıcılar için mesaj ekleyin" className="h-8 text-xs" />
                            </div>
                          </div>
                          <div className="flex justify-end gap-2">
                            <Button variant="outline" onClick={() => setSignatureDialogOpen(false)} className="h-8 text-xs">
                              İptal
                            </Button>
                            <Button onClick={handleRequestSignature} className="h-8 text-xs bg-blue-600 hover:bg-blue-700">
                              İstek Gönder
                            </Button>
                          </div>
                        </DialogContent>
                      </Dialog>
                    </div>
                    {signatures.map((signature) => (
                      <div key={signature.id} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                        <div className="flex items-center gap-2">
                          <Avatar className="border-2 border-blue-400 h-8 w-8">
                            <AvatarImage src={signature.avatar} />
                            <AvatarFallback className="bg-gradient-to-br from-blue-400 to-blue-600 text-white text-xs">{signature.name.charAt(0)}</AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-medium text-xs">{signature.name}</p>
                            <p className="text-[10px] text-gray-600">{signature.role}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          {signature.status === "signed" ? (
                            <>
                              <div className="flex items-center gap-1.5 text-green-600">
                                <CheckCircle2 className="w-3.5 h-3.5" />
                                <span className="text-xs font-medium">İmzalandı</span>
                              </div>
                              <p className="text-[10px] text-gray-500 mt-0.5">{signature.date}</p>
                            </>
                          ) : (
                            <Badge variant="secondary" className="text-[10px] h-4 px-1.5">Bekliyor</Badge>
                          )}
                        </div>
                      </div>
                    ))}
                  </TabsContent>

                  <TabsContent value="audit" className="space-y-2 mt-0">
                    {auditLog.map((log) => (
                      <div key={log.id} className="flex gap-2 p-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                        <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-1.5 flex-shrink-0"></div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <p className="font-medium text-xs">{log.action}</p>
                            <p className="text-[10px] text-gray-500">{log.timestamp}</p>
                          </div>
                          <p className="text-xs text-gray-600 mt-0.5">{log.details}</p>
                          <p className="text-[10px] text-gray-500 mt-0.5">{log.user} tarafından</p>
                        </div>
                      </div>
                    ))}
                  </TabsContent>
                </CardContent>
              </Tabs>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            <Card className="border-gray-200">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-semibold">Doküman Detayları</CardTitle>
              </CardHeader>
              <CardContent className="pt-0 space-y-3">
                <div>
                  <p className="text-xs text-gray-600">Tür</p>
                  <Badge variant="outline" className="mt-1 text-[10px] h-4 px-1.5 border-gray-300">{document.type}</Badge>
                </div>
                <Separator />
                <div>
                  <p className="text-xs text-gray-600">Versiyon</p>
                  <p className="font-medium text-xs mt-1">{document.version}</p>
                </div>
                <Separator />
                <div>
                  <p className="text-xs text-gray-600">Boyut</p>
                  <p className="font-medium text-xs mt-1">{document.size}</p>
                </div>
                <Separator />
                <div>
                  <p className="text-xs text-gray-600">Oluşturulma</p>
                  <p className="font-medium text-xs mt-1">{document.createdDate}</p>
                </div>
                <Separator />
                <div>
                  <p className="text-xs text-gray-600">Son Değişiklik</p>
                  <p className="font-medium text-xs mt-1">{document.lastModified}</p>
                  <p className="text-[10px] text-gray-500">{document.modifiedBy} tarafından</p>
                </div>
                <Separator />
                <div>
                  <p className="text-xs text-gray-600 mb-1.5">Etiketler</p>
                  <div className="flex flex-wrap gap-1">
                    {document.tags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="bg-gray-100 text-gray-700 text-[10px] h-4 px-1.5">{tag}</Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-gray-200">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-semibold">Uyumluluk Durumu</CardTitle>
              </CardHeader>
              <CardContent className="pt-0 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs">DLP Taraması</span>
                  <Badge className="bg-green-100 text-green-800 text-[10px] h-4 px-1.5">Geçti</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs">Saklama Politikası</span>
                  <Badge className="bg-green-100 text-green-800 text-[10px] h-4 px-1.5">Uyumlu</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs">Erişim Kontrolü</span>
                  <Badge className="bg-green-100 text-green-800 text-[10px] h-4 px-1.5">Doğrulandı</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default DocumentView;