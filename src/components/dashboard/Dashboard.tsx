import React from "react";
import { MainLayout } from "@/components/layout/MainLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  FileText,
  Clock,
  CheckCircle2,
  AlertCircle,
  TrendingUp,
  Users,
  ArrowRight,
  Calendar,
  Activity,
  BarChart3,
  PieChart,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { BarChart, Bar, PieChart as RePieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

const Dashboard = () => {
  const navigate = useNavigate();

  const stats = [
    {
      title: "Toplam Doküman",
      value: "2,847",
      change: "+12.5%",
      icon: FileText,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
    },
    {
      title: "Bekleyen Onaylar",
      value: "23",
      change: "-8.2%",
      icon: Clock,
      color: "text-orange-600",
      bgColor: "bg-orange-50",
    },
    {
      title: "Bu Ay Tamamlanan",
      value: "156",
      change: "+23.1%",
      icon: CheckCircle2,
      color: "text-green-600",
      bgColor: "bg-green-50",
    },
    {
      title: "Uyumluluk Sorunları",
      value: "3",
      change: "-50%",
      icon: AlertCircle,
      color: "text-red-600",
      bgColor: "bg-red-50",
    },
  ];

  // Doküman türlerine göre dağılım
  const documentTypeData = [
    { name: "Politika", value: 450, color: "#3b82f6" },
    { name: "Prosedür", value: 380, color: "#8b5cf6" },
    { name: "Talimat", value: 320, color: "#06b6d4" },
    { name: "Form", value: 280, color: "#10b981" },
    { name: "Standart", value: 250, color: "#f59e0b" },
    { name: "Diğer", value: 1167, color: "#6b7280" },
  ];

  // Aylık doküman trendi
  const monthlyTrendData = [
    { month: "Tem", created: 120, approved: 110 },
    { month: "Ağu", created: 145, approved: 135 },
    { month: "Eyl", created: 160, approved: 150 },
    { month: "Eki", created: 180, approved: 170 },
    { month: "Kas", created: 195, approved: 185 },
    { month: "Ara", created: 210, approved: 200 },
  ];

  const pendingApprovals = [
    {
      id: "1",
      title: "2024 4. Çeyrek Mali Raporu",
      type: "Mali",
      submittedBy: "Ayşe Yılmaz",
      dueDate: "15.01.2024",
      priority: "high",
      sla: 85,
    },
    {
      id: "2",
      title: "Çalışan El Kitabı Güncelleme v3.2",
      type: "Politika",
      submittedBy: "Mehmet Demir",
      dueDate: "18.01.2024",
      priority: "medium",
      sla: 60,
    },
    {
      id: "3",
      title: "Veri Gizliliği Uyumluluk Denetimi",
      type: "Uyumluluk",
      submittedBy: "Zeynep Kaya",
      dueDate: "20.01.2024",
      priority: "high",
      sla: 92,
    },
    {
      id: "4",
      title: "Tedarikçi Sözleşmesi - TechCorp A.Ş.",
      type: "Hukuki",
      submittedBy: "Can Öztürk",
      dueDate: "22.01.2024",
      priority: "low",
      sla: 45,
    },
  ];

  const recentActivity = [
    {
      id: "1",
      action: "Doküman Onaylandı",
      document: "2024 Pazarlama Stratejisi",
      user: "Burak Ateş",
      time: "2 saat önce",
    },
    {
      id: "2",
      action: "Yeni Versiyon Yüklendi",
      document: "1. Çeyrek Ürün Yol Haritası",
      user: "Ayşe Yılmaz",
      time: "4 saat önce",
    },
    {
      id: "3",
      action: "Doküman İmzalandı",
      document: "Ortaklık Anlaşması",
      user: "Mehmet Demir",
      time: "6 saat önce",
    },
    {
      id: "4",
      action: "Uyumluluk Kontrolü Geçti",
      document: "Güvenlik Politikası v2.1",
      user: "Sistem",
      time: "8 saat önce",
    },
  ];

  const upcomingRevisions = [
    { id: "1", title: "ISO 27001 Sertifikasyonu", dueDate: "01.02.2024", status: "pending" },
    { id: "2", title: "Çalışan Eğitim Kılavuzu", dueDate: "15.02.2024", status: "in-progress" },
    { id: "3", title: "Felaket Kurtarma Planı", dueDate: "01.03.2024", status: "pending" },
  ];

  const handleReviewApproval = (approvalId: string) => {
    navigate(`/approvals`);
  };

  const handleViewDocument = (docId: string) => {
    navigate(`/documents/${docId}`);
  };

  const handleViewAllApprovals = () => {
    navigate('/approvals');
  };

  // Custom label to show percentage on pie chart
  const renderCustomLabel = (entry: any) => {
    const total = documentTypeData.reduce((sum, item) => sum + item.value, 0);
    const percent = ((entry.value / total) * 100).toFixed(0);
    return `%${percent}`;
  };

  return (
    <MainLayout>
      <div className="p-4 space-y-4 bg-gray-50">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat) => (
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

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Monthly Trend Chart */}
          <Card className="border-gray-200">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-semibold flex items-center gap-2">
                <BarChart3 className="w-4 h-4" />
                Aylık Doküman Trendi
              </CardTitle>
              <CardDescription className="text-xs">Son 6 ayın doküman oluşturma ve onay istatistikleri</CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={monthlyTrendData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="month" tick={{ fontSize: 11 }} stroke="#6b7280" />
                  <YAxis tick={{ fontSize: 11 }} stroke="#6b7280" />
                  <Tooltip contentStyle={{ fontSize: 11 }} />
                  <Legend wrapperStyle={{ fontSize: 11 }} />
                  <Bar dataKey="created" fill="#3b82f6" name="Oluşturulan" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="approved" fill="#10b981" name="Onaylanan" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Document Type Distribution */}
          <Card className="border-gray-200">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-semibold flex items-center gap-2">
                <PieChart className="w-4 h-4" />
                Doküman Türü Dağılımı
              </CardTitle>
              <CardDescription className="text-xs">Türlere göre doküman sayısı</CardDescription>
            </CardHeader>
            <CardContent className="pt-0 flex items-center justify-center">
              <ResponsiveContainer width="100%" height={240}>
                <RePieChart>
                  <Pie
                    data={documentTypeData}
                    cx="50%"
                    cy="50%"
                    innerRadius={45}
                    outerRadius={75}
                    paddingAngle={2}
                    dataKey="value"
                    label={renderCustomLabel}
                    labelLine={false}
                  >
                    {documentTypeData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ fontSize: 11, borderRadius: 8 }} 
                    formatter={(value: any, name: any, props: any) => [value, props.payload.name]}
                  />
                  <Legend 
                    wrapperStyle={{ fontSize: 10 }} 
                    iconSize={8}
                    layout="horizontal"
                    verticalAlign="bottom"
                    align="center"
                  />
                </RePieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Pending Approvals */}
          <Card className="lg:col-span-2 border-gray-200">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-sm font-semibold">Bekleyen Onaylar</CardTitle>
                  <CardDescription className="text-xs">İncelemenizi bekleyen dokümanlar</CardDescription>
                </div>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="h-7 text-xs"
                  onClick={handleViewAllApprovals}
                >
                  Tümünü Gör
                  <ArrowRight className="w-3 h-3 ml-1" />
                </Button>
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-2">
                {pendingApprovals.map((approval) => (
                  <div
                    key={approval.id}
                    className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-medium text-xs truncate">{approval.title}</h4>
                        <Badge
                          variant={
                            approval.priority === "high"
                              ? "destructive"
                              : approval.priority === "medium"
                              ? "default"
                              : "secondary"
                          }
                          className={`text-[10px] h-4 px-1.5 ${approval.priority === "medium" ? "bg-orange-500" : ""}`}
                        >
                          {approval.priority === "high" ? "Yüksek" : approval.priority === "medium" ? "Orta" : "Düşük"}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-3 text-[10px] text-gray-600">
                        <span className="flex items-center gap-1">
                          <Users className="w-3 h-3" />
                          {approval.submittedBy}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {approval.dueDate}
                        </span>
                        <span className="flex items-center gap-1">
                          <FileText className="w-3 h-3" />
                          {approval.type}
                        </span>
                      </div>
                      <div className="mt-1.5">
                        <div className="flex items-center gap-2">
                          <Progress value={approval.sla} className="h-1" />
                          <span className="text-[10px] text-gray-600 font-medium whitespace-nowrap">%{approval.sla}</span>
                        </div>
                      </div>
                    </div>
                    <div className="ml-3">
                      <Button size="sm" variant="outline" className="h-7 text-xs" onClick={() => handleReviewApproval(approval.id)}>
                        İncele
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recent Activity & Upcoming Revisions */}
          <div className="space-y-4">
            <Card className="border-gray-200">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-semibold flex items-center gap-2">
                  <Activity className="w-4 h-4" />
                  Son Aktiviteler
                </CardTitle>
                <CardDescription className="text-xs">En son doküman işlemleri</CardDescription>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="space-y-3">
                  {recentActivity.map((activity) => (
                    <div key={activity.id} className="flex gap-2">
                      <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-1.5 flex-shrink-0"></div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-medium">{activity.action}</p>
                        <p className="text-[10px] text-gray-600 truncate">{activity.document}</p>
                        <p className="text-[10px] text-gray-500 mt-0.5">
                          {activity.user} • {activity.time}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="border-gray-200">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-semibold flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  Yaklaşan Revizyonlar
                </CardTitle>
                <CardDescription className="text-xs">İnceleme bekleyen dokümanlar</CardDescription>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="space-y-2">
                  {upcomingRevisions.map((revision) => (
                    <div key={revision.id} className="flex items-center justify-between p-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-medium truncate">{revision.title}</p>
                        <p className="text-[10px] text-gray-600">Son: {revision.dueDate}</p>
                      </div>
                      <Badge variant={revision.status === "in-progress" ? "default" : "secondary"} className={`text-[10px] h-4 px-1.5 ${revision.status === "in-progress" ? "bg-orange-500" : ""}`}>
                        {revision.status === "in-progress" ? "Devam Ediyor" : "Bekliyor"}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default Dashboard;