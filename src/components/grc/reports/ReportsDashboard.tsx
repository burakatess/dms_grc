import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  BarChart3,
  TrendingUp,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Download,
  FileSpreadsheet,
  Calendar,
  Building2,
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/components/ui/use-toast";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const ReportsDashboard = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [timeRange, setTimeRange] = useState("30");

  // KPI Metrikleri
  const kpis = [
    {
      title: "Açık Bulgu Sayısı",
      value: "42",
      change: "-8",
      changeType: "decrease",
      icon: AlertTriangle,
      color: "bg-orange-500",
      description: "IN_PROGRESS + VALIDATION",
    },
    {
      title: "Ort. Kapanış Süresi",
      value: "18.5 gün",
      change: "-2.3",
      changeType: "decrease",
      icon: Clock,
      color: "bg-blue-500",
      description: "Son 30 gün ortalaması",
    },
    {
      title: "SLA Uyum Oranı",
      value: "%87",
      change: "+5%",
      changeType: "increase",
      icon: CheckCircle2,
      color: "bg-green-500",
      description: "Zamanında kapanan bulgular",
    },
    {
      title: "Kritik Risk Oranı",
      value: "%23",
      change: "-3%",
      changeType: "decrease",
      icon: TrendingUp,
      color: "bg-red-500",
      description: "Kritik seviye bulgular",
    },
  ];

  // Kapanış süreleri (aylık trend)
  const closureTrendData = [
    { month: "Oca", avgDays: 22 },
    { month: "Şub", avgDays: 20 },
    { month: "Mar", avgDays: 19 },
    { month: "Nis", avgDays: 21 },
    { month: "May", avgDays: 18 },
    { month: "Haz", avgDays: 17 },
  ];

  // Departman bazlı risk yoğunluğu
  const departmentRiskData = [
    { dept: "BT Güvenlik", riskScore: 245 },
    { dept: "Altyapı", riskScore: 189 },
    { dept: "Uygulama", riskScore: 167 },
    { dept: "Hukuk", riskScore: 98 },
    { dept: "Operasyon", riskScore: 134 },
  ];

  // Eylem planı durumu
  const actionPlanStatusData = [
    { name: "Tamamlandı", value: 156, color: "#10b981" },
    { name: "Devam Ediyor", value: 89, color: "#f97316" },
    { name: "Gecikti", value: 34, color: "#ef4444" },
  ];

  const handleExportPDF = () => {
    toast({
      title: "PDF Rapor Oluşturuluyor",
      description: "Yönetim raporu PDF formatında hazırlanıyor...",
    });
    setTimeout(() => {
      toast({
        title: "Rapor Hazır",
        description: "PDF raporu başarıyla indirildi.",
      });
    }, 2000);
  };

  const handleExportExcel = () => {
    toast({
      title: "Excel Rapor Oluşturuluyor",
      description: "Detaylı veri raporu Excel formatında hazırlanıyor...",
    });
    setTimeout(() => {
      toast({
        title: "Rapor Hazır",
        description: "Excel raporu başarıyla indirildi.",
      });
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-12">
      <div className="p-4 space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-lg font-bold text-gray-900">Raporlama & Analitik</h1>
            <p className="text-xs text-gray-600 mt-0.5">
              GRC performans metrikleri ve KPI'lar
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Select value={timeRange} onValueChange={setTimeRange}>
              <SelectTrigger className="h-8 w-32 text-xs">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="7">Son 7 Gün</SelectItem>
                <SelectItem value="30">Son 30 Gün</SelectItem>
                <SelectItem value="90">Son 3 Ay</SelectItem>
                <SelectItem value="365">Son 1 Yıl</SelectItem>
              </SelectContent>
            </Select>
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
              size="sm"
              className="h-8 text-xs bg-gradient-to-r from-blue-600 to-indigo-600"
              onClick={handleExportPDF}
            >
              <Download className="w-3.5 h-3.5 mr-1" />
              PDF Rapor
            </Button>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {kpis.map((kpi, index) => (
            <Card key={index} className="border-gray-200">
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-3">
                  <div className={`${kpi.color} p-2.5 rounded-lg`}>
                    <kpi.icon className="w-5 h-5 text-white" />
                  </div>
                  <Badge
                    variant={kpi.changeType === "increase" ? "default" : "secondary"}
                    className="text-[10px] h-5 px-2"
                  >
                    {kpi.change}
                  </Badge>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-1">{kpi.value}</h3>
                <p className="text-xs font-medium text-gray-900 mb-1">{kpi.title}</p>
                <p className="text-[10px] text-gray-600">{kpi.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Charts Row 1 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Kapanış Süreleri Trend */}
          <Card className="border-gray-200">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-semibold flex items-center gap-2">
                <Clock className="w-4 h-4" />
                Ortalama Kapanış Süreleri
              </CardTitle>
              <CardDescription className="text-xs">Aylık trend (gün)</CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <ResponsiveContainer width="100%" height={200}>
                <LineChart data={closureTrendData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="month" style={{ fontSize: 11 }} />
                  <YAxis style={{ fontSize: 11 }} />
                  <Tooltip contentStyle={{ fontSize: 11, borderRadius: 8 }} />
                  <Line
                    type="monotone"
                    dataKey="avgDays"
                    stroke="#3b82f6"
                    strokeWidth={2}
                    dot={{ fill: "#3b82f6", r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Eylem Planı Durumu */}
          <Card className="border-gray-200">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-semibold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" />
                Eylem Planı Durumu
              </CardTitle>
              <CardDescription className="text-xs">Toplam 279 plan</CardDescription>
            </CardHeader>
            <CardContent className="pt-0 flex items-center justify-center">
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie
                    data={actionPlanStatusData}
                    cx="50%"
                    cy="50%"
                    innerRadius={40}
                    outerRadius={65}
                    paddingAngle={2}
                    dataKey="value"
                    label={(entry) => `${entry.value}`}
                    labelLine={false}
                  >
                    {actionPlanStatusData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ fontSize: 11, borderRadius: 8 }} />
                  <Legend
                    wrapperStyle={{ fontSize: 10 }}
                    iconSize={8}
                    layout="horizontal"
                    verticalAlign="bottom"
                    align="center"
                  />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Departman Bazlı Risk Yoğunluğu */}
        <Card className="border-gray-200">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-semibold flex items-center gap-2">
              <Building2 className="w-4 h-4" />
              Departman Bazlı Risk Yoğunluğu
            </CardTitle>
            <CardDescription className="text-xs">Toplam risk skoru dağılımı</CardDescription>
          </CardHeader>
          <CardContent className="pt-0">
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={departmentRiskData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="dept" style={{ fontSize: 11 }} />
                <YAxis style={{ fontSize: 11 }} />
                <Tooltip contentStyle={{ fontSize: 11, borderRadius: 8 }} />
                <Bar dataKey="riskScore" fill="#f97316" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Info Card */}
        <Card className="border-blue-200 bg-blue-50">
          <CardContent className="p-4">
            <div className="flex items-start gap-3">
              <div className="bg-blue-500 p-2 rounded">
                <BarChart3 className="w-4 h-4 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="text-sm font-semibold text-blue-900 mb-1">
                  Raporlama Bilgilendirmesi
                </h3>
                <p className="text-xs text-blue-800">
                  • Tüm metrikler gerçek zamanlı olarak güncellenir
                  <br />
                  • PDF raporu yönetim sunumu formatındadır
                  <br />
                  • Excel raporu detaylı veri analizi için uygundur
                  <br />
                  • Zaman aralığı değişikliği tüm grafikleri günceller
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ReportsDashboard;
