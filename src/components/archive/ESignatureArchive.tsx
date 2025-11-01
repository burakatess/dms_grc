import React, { useState } from "react";
import { MainLayout } from "@/components/layout/MainLayout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  PenTool,
  FileSignature,
  Archive,
  Trash2,
  Clock,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Download,
  Eye,
  Shield,
  Calendar,
  User,
  FileText,
  Smartphone,
} from "lucide-react";
import { useToast } from "@/components/ui/use-toast";

const ESignatureArchive = () => {
  const { toast } = useToast();
  const [signDialogOpen, setSignDialogOpen] = useState(false);
  const [archiveDialogOpen, setArchiveDialogOpen] = useState(false);

  const pendingSignatures = [
    {
      id: "1",
      document: "Tedarikçi Sözleşmesi - TechCorp A.Ş.",
      docNumber: "DYS-SZL-2024-001",
      requestedBy: "Ayşe Yılmaz",
      requestDate: "10.01.2024",
      dueDate: "17.01.2024",
      signatories: ["Mehmet Demir", "Can Öztürk", "Zeynep Kaya"],
      signedCount: 1,
      totalCount: 3,
      status: "pending",
    },
    {
      id: "2",
      document: "Gizlilik Sözleşmesi",
      docNumber: "DYS-SZL-2024-002",
      requestedBy: "Mehmet Demir",
      requestDate: "12.01.2024",
      dueDate: "19.01.2024",
      signatories: ["Burak Ateş"],
      signedCount: 0,
      totalCount: 1,
      status: "pending",
    },
  ];

  const completedSignatures = [
    {
      id: "1",
      document: "2024 Stratejik Plan",
      docNumber: "DYS-PLN-2024-001",
      completedDate: "08.01.2024",
      signatories: ["Ayşe Yılmaz", "Mehmet Demir", "Can Öztürk"],
      signatureType: "E-İmza",
      status: "completed",
    },
    {
      id: "2",
      document: "Bilgi Güvenliği Politikası",
      docNumber: "DYS-POL-2024-001",
      completedDate: "05.01.2024",
      signatories: ["Burak Ateş", "Zeynep Kaya"],
      signatureType: "Mobil İmza",
      status: "completed",
    },
  ];

  const archiveDocuments = [
    {
      id: "1",
      name: "2023 Yıllık Rapor",
      docNumber: "DYS-RPR-2023-001",
      type: "Rapor",
      archiveDate: "01.01.2024",
      retentionPeriod: "10 yıl",
      expiryDate: "01.01.2034",
      status: "active",
      size: "5.2 MB",
      location: "Soğuk Depolama - Bulut",
    },
    {
      id: "2",
      name: "2022 Mali Tablolar",
      docNumber: "DYS-MAL-2022-001",
      type: "Mali",
      archiveDate: "01.01.2023",
      retentionPeriod: "10 yıl",
      expiryDate: "01.01.2033",
      status: "active",
      size: "3.8 MB",
      location: "Soğuk Depolama - Bulut",
    },
    {
      id: "3",
      name: "Eski Çalışan Kayıtları",
      docNumber: "DYS-IK-2020-001",
      type: "İnsan Kaynakları",
      archiveDate: "01.01.2021",
      retentionPeriod: "5 yıl",
      expiryDate: "01.01.2026",
      status: "pending-destruction",
      size: "2.1 MB",
      location: "Soğuk Depolama - Offline",
    },
  ];

  const handleESign = () => {
    setSignDialogOpen(false);
    toast({
      title: "E-İmza İşlemi Başlatıldı",
      description: "E-İmza sağlayıcısına yönlendiriliyorsunuz...",
    });
  };

  const handleMobileSign = () => {
    setSignDialogOpen(false);
    toast({
      title: "Mobil İmza İşlemi Başlatıldı",
      description: "Telefonunuza SMS kodu gönderildi.",
    });
  };

  const handleArchive = () => {
    setArchiveDialogOpen(false);
    toast({
      title: "Doküman Arşivlendi",
      description: "Doküman başarıyla arşive taşındı.",
    });
  };

  const handleRequestDestruction = (id: string) => {
    toast({
      title: "İmha Talebi Oluşturuldu",
      description: "İmha talebi yönetici onayına gönderildi.",
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-800";
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      case "rejected":
        return "bg-red-100 text-red-800";
      case "active":
        return "bg-blue-100 text-blue-800";
      case "pending-destruction":
        return "bg-orange-100 text-orange-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "completed":
        return "Tamamlandı";
      case "pending":
        return "Bekliyor";
      case "rejected":
        return "Reddedildi";
      case "active":
        return "Aktif";
      case "pending-destruction":
        return "İmha Bekliyor";
      default:
        return status;
    }
  };

  return (
    <MainLayout>
      <div className="p-4 space-y-4 bg-gray-50 dark:bg-gray-900">
        {/* Header */}
        <div>
          <h1 className="text-lg font-bold text-gray-900 dark:text-gray-100">E-İmza & Arşiv Yönetimi</h1>
          <p className="text-xs text-gray-600 dark:text-gray-400 mt-0.5">
            Elektronik imza ve doküman arşivleme işlemleri
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="border-gray-200 dark:border-gray-700">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-gray-600 dark:text-gray-400">Bekleyen İmzalar</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-gray-100 mt-1">
                    {pendingSignatures.length}
                  </p>
                </div>
                <div className="w-10 h-10 bg-orange-50 dark:bg-orange-900/20 rounded-lg flex items-center justify-center">
                  <Clock className="w-5 h-5 text-orange-600 dark:text-orange-400" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-gray-200 dark:border-gray-700">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-gray-600 dark:text-gray-400">Tamamlanan</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-gray-100 mt-1">
                    {completedSignatures.length}
                  </p>
                </div>
                <div className="w-10 h-10 bg-green-50 dark:bg-green-900/20 rounded-lg flex items-center justify-center">
                  <CheckCircle2 className="w-5 h-5 text-green-600 dark:text-green-400" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-gray-200 dark:border-gray-700">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-gray-600 dark:text-gray-400">Arşiv Dokümanları</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-gray-100 mt-1">
                    {archiveDocuments.length}
                  </p>
                </div>
                <div className="w-10 h-10 bg-blue-50 dark:bg-blue-900/20 rounded-lg flex items-center justify-center">
                  <Archive className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-gray-200 dark:border-gray-700">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-gray-600 dark:text-gray-400">İmha Bekleyen</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-gray-100 mt-1">
                    {archiveDocuments.filter(d => d.status === "pending-destruction").length}
                  </p>
                </div>
                <div className="w-10 h-10 bg-red-50 dark:bg-red-900/20 rounded-lg flex items-center justify-center">
                  <Trash2 className="w-5 h-5 text-red-600 dark:text-red-400" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="signatures" className="space-y-4">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="signatures">
              <PenTool className="w-4 h-4 mr-2" />
              E-İmza İşlemleri
            </TabsTrigger>
            <TabsTrigger value="archive">
              <Archive className="w-4 h-4 mr-2" />
              Arşiv Yönetimi
            </TabsTrigger>
            <TabsTrigger value="retention">
              <Shield className="w-4 h-4 mr-2" />
              Saklama Politikaları
            </TabsTrigger>
          </TabsList>

          {/* E-Signature Tab */}
          <TabsContent value="signatures" className="space-y-4">
            <div className="flex justify-end">
              <Dialog open={signDialogOpen} onOpenChange={setSignDialogOpen}>
                <DialogTrigger asChild>
                  <Button className="gap-2 h-8 text-xs bg-gradient-to-r from-blue-600 to-indigo-600">
                    <FileSignature className="w-3.5 h-3.5" />
                    İmza Talebi Oluştur
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle className="text-base">E-İmza Talebi</DialogTitle>
                    <DialogDescription className="text-xs">
                      Doküman için elektronik imza talebi oluşturun
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-3 py-3">
                    <div className="space-y-1.5">
                      <Label className="text-xs">İmza Türü</Label>
                      <div className="grid grid-cols-2 gap-2">
                        <Button variant="outline" onClick={handleESign} className="h-20 flex-col gap-2">
                          <PenTool className="w-6 h-6" />
                          <span className="text-xs">E-İmza</span>
                        </Button>
                        <Button variant="outline" onClick={handleMobileSign} className="h-20 flex-col gap-2">
                          <Smartphone className="w-6 h-6" />
                          <span className="text-xs">Mobil İmza</span>
                        </Button>
                      </div>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            </div>

            {/* Pending Signatures */}
            <Card className="border-gray-200 dark:border-gray-700">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm">Bekleyen İmzalar</CardTitle>
                <CardDescription className="text-xs">İmzanızı bekleyen dokümanlar</CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-gray-50 dark:bg-gray-800">
                      <TableHead className="text-xs h-9">Doküman</TableHead>
                      <TableHead className="text-xs h-9">Talep Eden</TableHead>
                      <TableHead className="text-xs h-9">İmzacılar</TableHead>
                      <TableHead className="text-xs h-9">Son Tarih</TableHead>
                      <TableHead className="text-xs h-9">Durum</TableHead>
                      <TableHead className="text-right text-xs h-9">İşlemler</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {pendingSignatures.map((sig) => (
                      <TableRow key={sig.id}>
                        <TableCell className="py-2">
                          <div>
                            <p className="text-xs font-medium">{sig.document}</p>
                            <Badge variant="outline" className="text-[10px] h-4 px-1.5 mt-1">
                              {sig.docNumber}
                            </Badge>
                          </div>
                        </TableCell>
                        <TableCell className="text-xs py-2">{sig.requestedBy}</TableCell>
                        <TableCell className="py-2">
                          <div className="flex items-center gap-1">
                            <span className="text-xs">{sig.signedCount}/{sig.totalCount}</span>
                            <div className="flex -space-x-1">
                              {sig.signatories.slice(0, 3).map((name, i) => (
                                <div
                                  key={i}
                                  className="w-6 h-6 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center border-2 border-white dark:border-gray-800"
                                  title={name}
                                >
                                  <User className="w-3 h-3 text-blue-600 dark:text-blue-400" />
                                </div>
                              ))}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell className="text-xs py-2">{sig.dueDate}</TableCell>
                        <TableCell className="py-2">
                          <Badge className={`text-[10px] h-4 px-1.5 ${getStatusColor(sig.status)}`}>
                            {getStatusText(sig.status)}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right py-2">
                          <div className="flex justify-end gap-1">
                            <Button variant="outline" size="sm" className="h-7 text-xs">
                              <Eye className="w-3 h-3 mr-1" />
                              Görüntüle
                            </Button>
                            <Button size="sm" className="h-7 text-xs bg-blue-600">
                              <PenTool className="w-3 h-3 mr-1" />
                              İmzala
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            {/* Completed Signatures */}
            <Card className="border-gray-200 dark:border-gray-700">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm">Tamamlanan İmzalar</CardTitle>
                <CardDescription className="text-xs">İmzalanmış dokümanlar</CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-gray-50 dark:bg-gray-800">
                      <TableHead className="text-xs h-9">Doküman</TableHead>
                      <TableHead className="text-xs h-9">Tamamlanma</TableHead>
                      <TableHead className="text-xs h-9">İmza Türü</TableHead>
                      <TableHead className="text-xs h-9">İmzacılar</TableHead>
                      <TableHead className="text-right text-xs h-9">İşlemler</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {completedSignatures.map((sig) => (
                      <TableRow key={sig.id}>
                        <TableCell className="py-2">
                          <div>
                            <p className="text-xs font-medium">{sig.document}</p>
                            <Badge variant="outline" className="text-[10px] h-4 px-1.5 mt-1">
                              {sig.docNumber}
                            </Badge>
                          </div>
                        </TableCell>
                        <TableCell className="text-xs py-2">{sig.completedDate}</TableCell>
                        <TableCell className="py-2">
                          <Badge variant="outline" className="text-[10px] h-4 px-1.5">
                            {sig.signatureType}
                          </Badge>
                        </TableCell>
                        <TableCell className="py-2">
                          <div className="flex -space-x-1">
                            {sig.signatories.map((name, i) => (
                              <div
                                key={i}
                                className="w-6 h-6 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center border-2 border-white dark:border-gray-800"
                                title={name}
                              >
                                <CheckCircle2 className="w-3 h-3 text-green-600 dark:text-green-400" />
                              </div>
                            ))}
                          </div>
                        </TableCell>
                        <TableCell className="text-right py-2">
                          <div className="flex justify-end gap-1">
                            <Button variant="outline" size="sm" className="h-7 text-xs">
                              <Eye className="w-3 h-3 mr-1" />
                              Görüntüle
                            </Button>
                            <Button variant="outline" size="sm" className="h-7 text-xs">
                              <Download className="w-3 h-3 mr-1" />
                              İndir
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Archive Tab */}
          <TabsContent value="archive" className="space-y-4">
            <div className="flex justify-end">
              <Dialog open={archiveDialogOpen} onOpenChange={setArchiveDialogOpen}>
                <DialogTrigger asChild>
                  <Button className="gap-2 h-8 text-xs bg-gradient-to-r from-blue-600 to-indigo-600">
                    <Archive className="w-3.5 h-3.5" />
                    Arşive Taşı
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle className="text-base">Arşive Taşı</DialogTitle>
                    <DialogDescription className="text-xs">
                      Dokümanı arşive taşıyın ve saklama süresini belirleyin
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-3 py-3">
                    <div className="space-y-1.5">
                      <Label htmlFor="retention" className="text-xs">Saklama Süresi</Label>
                      <Input id="retention" placeholder="Örn: 10 yıl" className="h-8 text-xs" />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="location" className="text-xs">Depolama Konumu</Label>
                      <Input id="location" placeholder="Örn: Soğuk Depolama - Bulut" className="h-8 text-xs" />
                    </div>
                  </div>
                  <div className="flex justify-end gap-2">
                    <Button variant="outline" onClick={() => setArchiveDialogOpen(false)} className="h-8 text-xs">
                      İptal
                    </Button>
                    <Button onClick={handleArchive} className="h-8 text-xs bg-blue-600">
                      Arşivle
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>

            <Card className="border-gray-200 dark:border-gray-700">
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-gray-50 dark:bg-gray-800">
                      <TableHead className="text-xs h-9">Doküman</TableHead>
                      <TableHead className="text-xs h-9">Tür</TableHead>
                      <TableHead className="text-xs h-9">Arşiv Tarihi</TableHead>
                      <TableHead className="text-xs h-9">Saklama Süresi</TableHead>
                      <TableHead className="text-xs h-9">Son Kullanma</TableHead>
                      <TableHead className="text-xs h-9">Durum</TableHead>
                      <TableHead className="text-right text-xs h-9">İşlemler</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {archiveDocuments.map((doc) => (
                      <TableRow key={doc.id}>
                        <TableCell className="py-2">
                          <div>
                            <p className="text-xs font-medium">{doc.name}</p>
                            <Badge variant="outline" className="text-[10px] h-4 px-1.5 mt-1">
                              {doc.docNumber}
                            </Badge>
                          </div>
                        </TableCell>
                        <TableCell className="text-xs py-2">{doc.type}</TableCell>
                        <TableCell className="text-xs py-2">{doc.archiveDate}</TableCell>
                        <TableCell className="text-xs py-2">{doc.retentionPeriod}</TableCell>
                        <TableCell className="text-xs py-2">{doc.expiryDate}</TableCell>
                        <TableCell className="py-2">
                          <Badge className={`text-[10px] h-4 px-1.5 ${getStatusColor(doc.status)}`}>
                            {getStatusText(doc.status)}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right py-2">
                          <div className="flex justify-end gap-1">
                            <Button variant="outline" size="sm" className="h-7 text-xs">
                              <Eye className="w-3 h-3 mr-1" />
                              Görüntüle
                            </Button>
                            {doc.status === "pending-destruction" && (
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleRequestDestruction(doc.id)}
                                className="h-7 text-xs text-red-600"
                              >
                                <Trash2 className="w-3 h-3 mr-1" />
                                İmha Et
                              </Button>
                            )}
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Retention Policies Tab */}
          <TabsContent value="retention" className="space-y-4">
            <Card className="border-gray-200 dark:border-gray-700">
              <CardHeader>
                <CardTitle className="text-sm">Saklama Politikaları</CardTitle>
                <CardDescription className="text-xs">
                  Doküman türlerine göre otomatik saklama süreleri
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { type: "Mali Belgeler", period: "10 yıl", regulation: "VUK Madde 253" },
                    { type: "İş Sözleşmeleri", period: "10 yıl", regulation: "İş Kanunu" },
                    { type: "Kişisel Veri", period: "İşlem süresi + 6 ay", regulation: "KVKK Madde 7" },
                    { type: "Ticari Defterler", period: "10 yıl", regulation: "TTK Madde 82" },
                    { type: "Vergi Beyannameleri", period: "5 yıl", regulation: "VUK Madde 253" },
                  ].map((policy, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                      <div>
                        <p className="text-xs font-medium text-gray-900 dark:text-gray-100">{policy.type}</p>
                        <p className="text-[10px] text-gray-600 dark:text-gray-400 mt-0.5">{policy.regulation}</p>
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {policy.period}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </MainLayout>
  );
};

export default ESignatureArchive;
