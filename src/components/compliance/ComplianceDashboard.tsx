import React from "react";
import { MainLayout } from "@/components/layout/MainLayout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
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
import {
  Shield,
  AlertTriangle,
  CheckCircle2,
  Download,
  TrendingUp,
} from "lucide-react";
import { useToast } from "@/components/ui/use-toast";

const ComplianceDashboard = () => {
  const { toast } = useToast();

  const complianceStats = [
    {
      title: "Uyumluluk Skoru",
      value: "%94",
      change: "+%2.5",
      icon: Shield,
      color: "text-green-600",
      bgColor: "bg-green-50",
    },
    {
      title: "Aktif Sorunlar",
      value: "3",
      change: "-%50",
      icon: AlertTriangle,
      color: "text-orange-600",
      bgColor: "bg-orange-50",
    },
    {
      title: "Bu Ay Çözülen",
      value: "12",
      change: "+%20",
      icon: CheckCircle2,
      color: "text-green-600",
      bgColor: "bg-green-50",
    },
    {
      title: "Bekleyen İncelemeler",
      value: "8",
      change: "+%12.5",
      icon: Shield,
      color: "text-amber-600",
      bgColor: "bg-amber-50",
    },
  ];

  const activeIssues = [
    {
      id: "1",
      title: "Eksik DLP Taraması - Sozlesme_2024.pdf",
      severity: "high",
      category: "Veri Kaybı Önleme",
      detectedDate: "14.01.2024",
      status: "open",
      assignedTo: "Güvenlik Ekibi",
    },
    {
      id: "2",
      title: "Süresi Dolmuş Doküman - ISO Sertifikası",
      severity: "medium",
      category: "Doküman Saklama",
      detectedDate: "13.01.2024",
      status: "in-progress",
      assignedTo: "Uyumluluk Sorumlusu",
    },
    {
      id: "3",
      title: "Yetkisiz Erişim Denemesi",
      severity: "high",
      category: "Erişim Kontrolü",
      detectedDate: "12.01.2024",
      status: "investigating",
      assignedTo: "Güvenlik Ekibi",
    },
  ];

  const auditLogs = [
    {
      id: "1",
      timestamp: "14.01.2024 15:30:22",
      event: "Doküman Erişimi",
      user: "ahmet.yildiz@kurum.com",
      document: "4. Çeyrek Mali Raporu",
      action: "İndirildi",
      ipAddress: "192.168.1.100",
      status: "success",
    },
    {
      id: "2",
      timestamp: "14.01.2024 14:15:10",
      event: "İzin Değişikliği",
      user: "admin@kurum.com",
      document: "Çalışan El Kitabı",
      action: "İzinler Değiştirildi",
      ipAddress: "192.168.1.50",
      status: "success",
    },
    {
      id: "3",
      timestamp: "14.01.2024 13:45:33",
      event: "Başarısız Giriş Denemesi",
      user: "bilinmeyen@harici.com",
      document: "Yok",
      action: "Giriş Başarısız",
      ipAddress: "203.0.113.45",
      status: "blocked",
    },
    {
      id: "4",
      timestamp: "14.01.2024 12:30:00",
      event: "DLP Taraması",
      user: "sistem",
      document: "Pazarlama Stratejisi",
      action: "Tarama Tamamlandı",
      ipAddress: "Dahili",
      status: "success",
    },
  ];

  const complianceReports = [
    {
      id: "1",
      name: "Aylık Uyumluluk Raporu - Aralık 2023",
      type: "Aylık",
      generatedDate: "01.01.2024",
      status: "completed",
    },
    {
      id: "2",
      name: "Çeyreklik Denetim Raporu - 4. Çeyrek 2023",
      type: "Çeyreklik",
      generatedDate: "05.01.2024",
      status: "completed",
    },
    {
      id: "3",
      name: "Yıllık Güvenlik Değerlendirmesi 2023",
      type: "Yıllık",
      generatedDate: "10.01.2024",
      status: "completed",
    },
  ];

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "high":
        return "bg-red-100 text-red-800";
      case "medium":
        return "bg-orange-100 text-orange-800";
      case "low":
        return "bg-yellow-100 text-yellow-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getSeverityText = (severity: string) => {
    switch (severity) {
      case "high":
        return "Yüksek";
      case "medium":
        return "Orta";
      case "low":
        return "Düşük";
      default:
        return severity;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "success":
        return "text-green-600";
      case "blocked":
        return "text-red-600";
      case "warning":
        return "text-orange-600";
      default:
        return "text-gray-600";
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "success":
        return "Başarılı";
      case "blocked":
        return "Engellendi";
      case "warning":
        return "Uyarı";
      case "open":
        return "Açık";
      case "in-progress":
        return "Devam Ediyor";
      case "investigating":
        return "İnceleniyor";
      case "completed":
        return "Tamamlandı";
      default:
        return status;
    }
  };

  const handleInvestigate = (issue: any) => {
    toast({
      title: "Sorun İnceleniyor",
      description: `${issue.title} için detaylı inceleme başlatıldı.`,
    });
  };

  const handleDownloadReport = (report: any) => {
    toast({
      title: "Rapor İndiriliyor",
      description: `${report.name} dosyası indiriliyor...`,
    });
  };

  const handleGenerateReport = () => {
    toast({
      title: "Rapor Oluşturuluyor",
      description: "Yeni uyumluluk raporu oluşturuluyor...",
    });
  };

  const handleExportLogs = () => {
    toast({
      title: "Kayıtlar Dışa Aktarılıyor",
      description: "Denetim kayıtları CSV formatında indiriliyor...",
    });
  };

  return (
    <MainLayout>
      <div className="p-4 space-y-4 bg-gray-50">
        <div>
          <h1 className="text-lg font-bold text-gray-900">Uyumluluk Kontrol Paneli</h1>
          <p className="text-xs text-gray-600 mt-0.5">Uyumluluk durumunu ve denetim kayıtlarını izleyin</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {complianceStats.map((stat) => (
            <Card key={stat.title} className="hover:shadow-md transition-shadow border-gray-200">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <p className="text-xs font-medium text-gray-600 mb-1">{stat.title}</p>
                    <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                    <div className="flex items-center gap-1 mt-1">
                      <TrendingUp className="w-3 h-3 text-green-600" />
                      <span className="text-xs text-green-600 font-medium">{stat.change}</span>
                    </div>
                  </div>
                  <div className={`${stat.bgColor} p-2.5 rounded-lg`}>
                    <stat.icon className={`w-5 h-5 ${stat.color}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Active Issues */}
          <Card className="lg:col-span-2 border-gray-200">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-semibold">Aktif Uyumluluk Sorunları</CardTitle>
              <CardDescription className="text-xs">Acil dikkat gerektiren sorunlar</CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-2">
                {activeIssues.map((issue) => (
                  <div
                    key={issue.id}
                    className="flex items-start justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-medium text-xs truncate">{issue.title}</h4>
                        <Badge className={`text-[10px] h-4 px-1.5 ${getSeverityColor(issue.severity)}`}>{getSeverityText(issue.severity)}</Badge>
                      </div>
                      <div className="flex items-center gap-3 text-[10px] text-gray-600">
                        <span>{issue.category}</span>
                        <span>•</span>
                        <span>Tespit: {issue.detectedDate}</span>
                        <span>•</span>
                        <span>Atanan: {issue.assignedTo}</span>
                      </div>
                      <div className="mt-1">
                        <Badge variant="outline" className="text-[10px] h-4 px-1.5 border-gray-300">{getStatusText(issue.status)}</Badge>
                      </div>
                    </div>
                    <Button size="sm" variant="outline" className="h-7 text-xs ml-2" onClick={() => handleInvestigate(issue)}>
                      İncele
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Compliance Reports */}
          <Card className="border-gray-200">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-semibold">Uyumluluk Raporları</CardTitle>
              <CardDescription className="text-xs">Oluşturulan uyumluluk belgeleri</CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-2">
                {complianceReports.map((report) => (
                  <div key={report.id} className="p-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                    <div className="flex items-start justify-between mb-1">
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-medium truncate">{report.name}</p>
                        <p className="text-[10px] text-gray-600 mt-0.5">{report.type}</p>
                      </div>
                      <Button size="sm" variant="ghost" className="hover:bg-gray-100 h-6 w-6 p-0" onClick={() => handleDownloadReport(report)}>
                        <Download className="w-3.5 h-3.5" />
                      </Button>
                    </div>
                    <div className="flex items-center justify-between text-[10px] text-gray-500">
                      <span>{report.generatedDate}</span>
                      <Badge className="bg-green-100 text-green-800 text-[10px] h-4 px-1">
                        <CheckCircle2 className="w-2.5 h-2.5 mr-0.5" />
                        {getStatusText(report.status)}
                      </Badge>
                    </div>
                  </div>
                ))}
                <Button className="w-full mt-2 h-7 text-xs bg-blue-600 hover:bg-blue-700" onClick={handleGenerateReport}>
                  Yeni Rapor Oluştur
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Audit Logs */}
        <Card className="border-gray-200">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-sm font-semibold">Değiştirilemez Denetim Kayıtları</CardTitle>
                <CardDescription className="text-xs">Uyumluluk için tam aktivite kaydı</CardDescription>
              </div>
              <Button variant="outline" className="gap-2 h-7 text-xs" onClick={handleExportLogs}>
                <Download className="w-3.5 h-3.5" />
                Kayıtları Dışa Aktar
              </Button>
            </div>
          </CardHeader>
          <CardContent className="pt-0">
            <Table>
              <TableHeader>
                <TableRow className="bg-gray-50 hover:bg-gray-50">
                  <TableHead className="font-semibold text-xs h-9">Zaman Damgası</TableHead>
                  <TableHead className="font-semibold text-xs h-9">Olay</TableHead>
                  <TableHead className="font-semibold text-xs h-9">Kullanıcı</TableHead>
                  <TableHead className="font-semibold text-xs h-9">Doküman</TableHead>
                  <TableHead className="font-semibold text-xs h-9">İşlem</TableHead>
                  <TableHead className="font-semibold text-xs h-9">IP Adresi</TableHead>
                  <TableHead className="font-semibold text-xs h-9">Durum</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {auditLogs.map((log) => (
                  <TableRow key={log.id} className="hover:bg-gray-50 transition-colors">
                    <TableCell className="text-xs py-2">{log.timestamp}</TableCell>
                    <TableCell className="font-medium text-xs py-2">{log.event}</TableCell>
                    <TableCell className="text-xs py-2">{log.user}</TableCell>
                    <TableCell className="text-xs py-2">{log.document}</TableCell>
                    <TableCell className="text-xs py-2">{log.action}</TableCell>
                    <TableCell className="text-xs py-2">{log.ipAddress}</TableCell>
                    <TableCell className="py-2">
                      <span className={`text-xs font-medium ${getStatusColor(log.status)}`}>
                        {getStatusText(log.status)}
                      </span>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
};

export default ComplianceDashboard;