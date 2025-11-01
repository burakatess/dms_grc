import { useNavigate } from "react-router-dom";
import {
  FileText,
  Search,
  CheckCircle,
  Clock,
  AlertCircle,
  TrendingUp,
  Users,
  Shield,
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function Home() {
  const navigate = useNavigate();

  const quickActions = [
    {
      title: "Doküman Yönetimi",
      description: "Dokümanları görüntüle, yükle ve yönet",
      icon: FileText,
      color: "bg-blue-500",
      path: "/documents",
    },
    {
      title: "Akıllı Arama",
      description: "Gelişmiş arama ve filtreleme",
      icon: Search,
      color: "bg-purple-500",
      path: "/search",
    },
    {
      title: "Onay Süreçleri",
      description: "Bekleyen onayları görüntüle",
      icon: CheckCircle,
      color: "bg-green-500",
      path: "/approvals",
    },
    {
      title: "E-İmza Arşivi",
      description: "İmzalı dokümanlar",
      icon: Shield,
      color: "bg-indigo-500",
      path: "/esignature",
    },
  ];

  const stats = [
    { label: "Toplam Doküman", value: "1,234", icon: FileText, color: "text-blue-600" },
    { label: "Bekleyen Onay", value: "23", icon: Clock, color: "text-orange-600" },
    { label: "Bu Ay Eklenen", value: "156", icon: TrendingUp, color: "text-green-600" },
    { label: "Aktif Kullanıcı", value: "89", icon: Users, color: "text-purple-600" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Doküman Yönetim Sistemi
              </h1>
              <p className="mt-1 text-sm text-gray-600">
                Hoş geldiniz! Kurumsal doküman yönetim platformunuz
              </p>
            </div>
            <Button
              onClick={() => navigate("/dashboard")}
              className="bg-gradient-to-r from-blue-600 to-indigo-600"
            >
              Dashboard'a Git
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <Card key={index} className="border-gray-200">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                    <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                  </div>
                  <div className={`${stat.color}`}>
                    <stat.icon className="w-8 h-8" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Quick Actions */}
        <div>
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Hızlı Erişim</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {quickActions.map((action, index) => (
              <Card
                key={index}
                className="border-gray-200 hover:shadow-lg transition-shadow cursor-pointer"
                onClick={() => navigate(action.path)}
              >
                <CardHeader>
                  <div className={`${action.color} w-12 h-12 rounded-lg flex items-center justify-center mb-3`}>
                    <action.icon className="w-6 h-6 text-white" />
                  </div>
                  <CardTitle className="text-lg">{action.title}</CardTitle>
                  <CardDescription className="text-sm">
                    {action.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <Card className="mt-8 border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg">Son Aktiviteler</CardTitle>
            <CardDescription>Sistemdeki son işlemler</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { action: "Yeni doküman yüklendi", doc: "Politika_2025.pdf", time: "5 dakika önce" },
                { action: "Onay tamamlandı", doc: "Prosedür_v2.docx", time: "1 saat önce" },
                { action: "E-imza eklendi", doc: "Sözleşme_Final.pdf", time: "2 saat önce" },
              ].map((activity, index) => (
                <div key={index} className="flex items-center justify-between py-3 border-b last:border-0">
                  <div className="flex items-center gap-3">
                    <div className="bg-blue-100 p-2 rounded">
                      <FileText className="w-4 h-4 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">{activity.action}</p>
                      <p className="text-xs text-gray-600">{activity.doc}</p>
                    </div>
                  </div>
                  <span className="text-xs text-gray-500">{activity.time}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}