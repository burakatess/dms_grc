import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FileText,
  Shield,
  AlertTriangle,
  CheckCircle2,
  Clock,
  TrendingUp,
  Users,
  Calendar,
  BarChart3,
  PieChart as PieChartIcon,
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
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

const GRCDashboard = () => {
  const navigate = useNavigate();

  // İstatistikler
  const stats = [
    {
      title: "Toplam Bulgu",
      value: "247",
      change: "+12",
      changeType: "increase",
      icon: FileText,
      color: "bg-blue-500",
    },
    {
      title: "Açık Kritik Bulgu",
      value: "18",
      change: "-3",
      changeType: "decrease",
      icon: AlertTriangle,
      color: "bg-red-500",
    },
    {
      title: "Aktif Risk",
      value: "89",
      change: "+5",
      changeType: "increase",
      icon: Shield,
      color: "bg-orange-500",
    },
    {
      title: "Kontrol Etkinliği",
      value: "%87",
      change: "+2%",
      changeType: "increase",
      icon: CheckCircle2,
      color: "bg-green-500",
    },
  ];

  // Bulgu durum dağılımı (Yeni workflow durumlarına göre)
  const findingStatusData = [
    { name: "Taslak", value: 15, color: "#6b7280" },
    { name: "Değerlendirmede", value: 28, color: "#3b82f6" },
    { name: "Devam Ediyor", value: 89, color: "#f97316" },
    { name: "Doğrulama", value: 24, color: "#a855f7" },
    { name: "Kapalı", value: 91, color: "#10b981" },
  ];

  // Risk seviyesi dağılımı
  const riskLevelData = [
    { name: "Kritik", value: 18, color: "#dc2626" },
    { name: "Yüksek", value: 34, color: "#f97316" },
    { name: "Orta", value: 28, color: "#eab308" },
    { name: "Düşük", value: 9, color: "#22c55e" },
  ];

  // Aylık trend
  const monthlyTrendData = [
    { month: "Oca", bulgular: 42, kapatilan: 38 },
    { month: "Şub", bulgular: 38, kapatilan: 35 },
    { month: "Mar", bulgular: 45, kapatilan: 40 },
    { month: "Nis", bulgular: 52, kapatilan: 48 },
    { month: "May", bulgular: 48, kapatilan: 45 },
    { month: "Haz", bulgular: 55, kapatilan: 50 },
  ];

  // Kritik bulgular
  const criticalFindings = [
    {
      id: "BLG-2025-001",
      title: "Yetkilendirme Kontrolü Eksikliği",
      risk: "Kritik",
      department: "BT Güvenlik",
      dueDate: "15.02.2025",
      sla: 25,
      regulation: "BDDK",
      status: "IN_PROGRESS",
    },
    {
      id: "BLG-2025-002",
      title: "Veri Şifreleme Standardı Uyumsuzluğu",
      risk: "Yüksek",
      department: "Altyapı",
      dueDate: "20.02.2025",
      sla: 45,
      regulation: "ISO 27001",
      status: "IN_REVIEW",
    },
    {
      id: "BLG-2025-003",
      title: "Denetim Log Eksikliği",
      risk: "Kritik",
      department: "Uygulama Geliştirme",
      dueDate: "18.02.2025",
      sla: 30,
      regulation: "PCI-DSS",
      status: "DRAFT",
    },
  ];

  // Yaklaşan faaliyetler (Denetim & İç Kontrol)
  const upcomingActivities = [
    {
      id: "AC-2025-Q1-01",
      title: "BT Uygulama Güvenliği Denetimi",
      date: "25.02.2025",
      type: "Denetim",
      status: "Devam Ediyor",
    },
    {
      id: "AC-2025-Q1-02",
      title: "KVKK Uyum Denetimi",
      date: "10.03.2025",
      type: "İç Kontrol",
      status: "Planlandı",
    },
  ];

  const renderCustomLabel = (entry: any) => {
    const total = findingStatusData.reduce((sum, item) => sum + item.value, 0);
    const percent = ((entry.value / total) * 100).toFixed(0);
    return `%${percent}`;
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-12">
      <div className="p-4 space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-lg font-bold text-gray-900">GRC Dashboard</h1>
            <p className="text-xs text-gray-600 mt-0.5">
              Governance, Risk & Compliance Yönetim Platformu
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              className="h-8 text-xs"
              onClick={() => navigate("/grc/admin")}
            >
              <Shield className="w-3.5 h-3.5 mr-1" />
              Yönetim
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="h-8 text-xs"
              onClick={() => navigate("/grc/reports")}
            >
              <BarChart3 className="w-3.5 h-3.5 mr-1" />
              Raporlar
            </Button>
            <Button
              size="sm"
              className="h-8 text-xs bg-gradient-to-r from-blue-600 to-indigo-600"
              onClick={() => navigate("/grc/findings/new")}
            >
              <FileText className="w-3.5 h-3.5 mr-1" />
              Yeni Bulgu
            </Button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
          {stats.map((stat, index) => (
            <Card key={index} className="border-gray-200">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <p className="text-xs text-gray-600 mb-1">{stat.title}</p>
                    <div className="flex items-baseline gap-2">
                      <h3 className="text-2xl font-bold text-gray-900">{stat.value}</h3>
                      <Badge
                        variant={stat.changeType === "increase" ? "destructive" : "default"}
                        className={`text-[10px] h-4 px-1.5 ${
                          stat.changeType === "decrease" ? "bg-green-500" : ""
                        }`}
                      >
                        {stat.change}
                      </Badge>
                    </div>
                  </div>
                  <div className={`${stat.color} p-2.5 rounded-lg`}>
                    <stat.icon className="w-5 h-5 text-white" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Bulgu Durum Dağılımı */}
          <Card className="border-gray-200">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-semibold flex items-center gap-2">
                <PieChartIcon className="w-4 h-4" />
                Bulgu Durum Dağılımı
              </CardTitle>
              <CardDescription className="text-xs">Workflow durumlarına göre</CardDescription>
            </CardHeader>
            <CardContent className="pt-0 flex items-center justify-center">
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie
                    data={findingStatusData}
                    cx="50%"
                    cy="50%"
                    innerRadius={40}
                    outerRadius={65}
                    paddingAngle={2}
                    dataKey="value"
                    label={renderCustomLabel}
                    labelLine={false}
                  >
                    {findingStatusData.map((entry, index) => (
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

          {/* Risk Seviyesi Dağılımı */}
          <Card className="border-gray-200">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-semibold flex items-center gap-2">
                <Shield className="w-4 h-4" />
                Risk Seviyesi Dağılımı
              </CardTitle>
              <CardDescription className="text-xs">Risk kategorilerine göre</CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={riskLevelData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="name" tick={{ fontSize: 10 }} />
                  <YAxis tick={{ fontSize: 10 }} />
                  <Tooltip contentStyle={{ fontSize: 11, borderRadius: 8 }} />
                  <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                    {riskLevelData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Aylık Trend */}
          <Card className="border-gray-200">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-semibold flex items-center gap-2">
                <TrendingUp className="w-4 h-4" />
                Aylık Bulgu Trendi
              </CardTitle>
              <CardDescription className="text-xs">Açılan vs Kapatılan</CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <ResponsiveContainer width="100%" height={200}>
                <LineChart data={monthlyTrendData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="month" tick={{ fontSize: 10 }} />
                  <YAxis tick={{ fontSize: 10 }} />
                  <Tooltip contentStyle={{ fontSize: 11, borderRadius: 8 }} />
                  <Legend wrapperStyle={{ fontSize: 10 }} />
                  <Line
                    type="monotone"
                    dataKey="bulgular"
                    stroke="#ef4444"
                    strokeWidth={2}
                    name="Açılan"
                  />
                  <Line
                    type="monotone"
                    dataKey="kapatilan"
                    stroke="#10b981"
                    strokeWidth={2}
                    name="Kapatılan"
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Kritik Bulgular */}
          <Card className="lg:col-span-2 border-gray-200">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-sm font-semibold">Kritik Bulgular</CardTitle>
                  <CardDescription className="text-xs">
                    Acil aksiyon gerektiren bulgular
                  </CardDescription>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  className="h-7 text-xs"
                  onClick={() => navigate("/grc/findings")}
                >
                  Tümünü Gör
                </Button>
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-2">
                {criticalFindings.map((finding) => (
                  <div
                    key={finding.id}
                    className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
                    onClick={() => navigate(`/grc/findings/${finding.id}`)}
                  >
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-[10px] text-gray-500 font-mono">
                          {finding.id}
                        </span>
                        <h4 className="font-medium text-xs truncate">{finding.title}</h4>
                        <Badge
                          variant={finding.risk === "Kritik" ? "destructive" : "default"}
                          className={`text-[10px] h-4 px-1.5 ${
                            finding.risk === "Yüksek" ? "bg-orange-500" : ""
                          }`}
                        >
                          {finding.risk}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-3 text-[10px] text-gray-600">
                        <span className="flex items-center gap-1">
                          <Users className="w-3 h-3" />
                          {finding.department}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {finding.dueDate}
                        </span>
                        <Badge variant="outline" className="text-[10px] h-4 px-1.5">
                          {finding.regulation}
                        </Badge>
                      </div>
                      <div className="mt-1.5">
                        <div className="flex items-center gap-2">
                          <Progress value={finding.sla} className="h-1" />
                          <span className="text-[10px] text-gray-600 font-medium whitespace-nowrap">
                            SLA: %{finding.sla}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Yaklaşan Faaliyetler */}
          <Card className="border-gray-200">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-semibold flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                Yaklaşan Faaliyetler
              </CardTitle>
              <CardDescription className="text-xs">Denetim & İç Kontrol</CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-2">
                {upcomingActivities.map((activity) => (
                  <div
                    key={activity.id}
                    className="p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
                    onClick={() => navigate(`/grc/audit-control/${activity.id}`)}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <span className="text-[10px] text-gray-500 font-mono">{activity.id}</span>
                      <Badge variant="outline" className="text-[10px] h-4 px-1.5">
                        {activity.status}
                      </Badge>
                    </div>
                    <h4 className="font-medium text-xs mb-2">{activity.title}</h4>
                    <div className="flex items-center justify-between text-[10px] text-gray-600">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {activity.date}
                      </span>
                      <Badge variant="secondary" className="text-[10px] h-4 px-1.5">
                        {activity.type}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
              <Button
                variant="outline"
                size="sm"
                className="w-full mt-3 h-7 text-xs"
                onClick={() => navigate("/grc/audit-control")}
              >
                Tüm Faaliyetleri Gör
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default GRCDashboard;