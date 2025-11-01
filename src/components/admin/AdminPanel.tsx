import React, { useState } from "react";
import { MainLayout } from "@/components/layout/MainLayout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/components/ui/use-toast";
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
import {
  Users,
  Settings,
  FileText,
  Shield,
  Plus,
  Edit,
  Trash2,
  MoreVertical,
  Building2,
  UserCog,
  Lock,
  Activity,
  Database,
  HardDrive,
  Network,
  Bell,
  Mail,
  Key,
  Clock,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  TrendingUp,
  Server,
  Cpu,
  MemoryStick,
  Wifi,
  Download,
  Upload,
  Eye,
  EyeOff,
  Copy,
  RefreshCw,
  Search,
  Filter,
  Calendar,
  BarChart3,
  PieChart,
  Globe,
  Smartphone,
  Laptop,
  Monitor,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import { ScrollArea } from "@/components/ui/scroll-area";
import LDAPIntegration from "./LDAPIntegration";

const AdminPanel = () => {
  const [addUserDialogOpen, setAddUserDialogOpen] = useState(false);
  const [addDepartmentDialogOpen, setAddDepartmentDialogOpen] = useState(false);
  const [addRoleDialogOpen, setAddRoleDialogOpen] = useState(false);
  const [createTemplateDialogOpen, setCreateTemplateDialogOpen] = useState(false);
  const [deleteUserDialogOpen, setDeleteUserDialogOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<any>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const { toast } = useToast();

  // System Stats
  const systemStats = {
    totalUsers: 247,
    activeUsers: 189,
    totalDepartments: 12,
    totalRoles: 8,
    storageUsed: 2847,
    storageTotal: 5000,
    cpuUsage: 45,
    memoryUsage: 62,
    networkIn: 1.2,
    networkOut: 0.8,
    uptime: "99.98%",
    lastBackup: "14.01.2024 03:00",
  };

  // Users
  const users = [
    {
      id: "1",
      name: "Ahmet Yıldız",
      email: "ahmet.yildiz@kurum.com",
      role: "Sistem Yöneticisi",
      department: "Bilgi Teknolojileri",
      status: "active",
      lastLogin: "14.01.2024 15:30",
      loginCount: 1247,
      documentsCreated: 89,
      mfaEnabled: true,
      ipRestriction: true,
    },
    {
      id: "2",
      name: "Ayşe Yılmaz",
      email: "ayse.yilmaz@kurum.com",
      role: "Departman Müdürü",
      department: "İnsan Kaynakları",
      status: "active",
      lastLogin: "14.01.2024 14:20",
      loginCount: 892,
      documentsCreated: 156,
      mfaEnabled: true,
      ipRestriction: false,
    },
    {
      id: "3",
      name: "Mehmet Demir",
      email: "mehmet.demir@kurum.com",
      role: "Kullanıcı",
      department: "Finans",
      status: "active",
      lastLogin: "14.01.2024 10:15",
      loginCount: 456,
      documentsCreated: 67,
      mfaEnabled: false,
      ipRestriction: false,
    },
    {
      id: "4",
      name: "Zeynep Kaya",
      email: "zeynep.kaya@kurum.com",
      role: "Kullanıcı",
      department: "Hukuk",
      status: "inactive",
      lastLogin: "10.01.2024 16:45",
      loginCount: 234,
      documentsCreated: 34,
      mfaEnabled: false,
      ipRestriction: false,
    },
  ];

  // Departments
  const departments = [
    {
      id: "1",
      name: "Bilgi Teknolojileri",
      code: "IT",
      manager: "Ahmet Yıldız",
      userCount: 24,
      documentCount: 1247,
      status: "active",
    },
    {
      id: "2",
      name: "İnsan Kaynakları",
      code: "HR",
      manager: "Ayşe Yılmaz",
      userCount: 18,
      documentCount: 892,
      status: "active",
    },
    {
      id: "3",
      name: "Finans",
      code: "FIN",
      manager: "Mehmet Demir",
      userCount: 32,
      documentCount: 2156,
      status: "active",
    },
    {
      id: "4",
      name: "Hukuk",
      code: "LEG",
      manager: "Can Öztürk",
      userCount: 12,
      documentCount: 678,
      status: "active",
    },
  ];

  // Roles & Permissions
  const roles = [
    {
      id: "1",
      name: "Sistem Yöneticisi",
      code: "ADMIN",
      userCount: 5,
      permissions: ["Tüm Yetkiler"],
      description: "Sistemin tüm alanlarına tam erişim",
    },
    {
      id: "2",
      name: "Departman Müdürü",
      code: "MANAGER",
      userCount: 12,
      permissions: ["Departman Yönetimi", "Onay Yetkisi", "Rapor Görüntüleme"],
      description: "Departman bazlı yönetim yetkileri",
    },
    {
      id: "3",
      name: "Kullanıcı",
      code: "USER",
      userCount: 189,
      permissions: ["Doküman Oluşturma", "Doküman Görüntüleme", "Yorum Ekleme"],
      description: "Standart kullanıcı yetkileri",
    },
    {
      id: "4",
      name: "Görüntüleyici",
      code: "VIEWER",
      userCount: 41,
      permissions: ["Doküman Görüntüleme"],
      description: "Sadece okuma yetkisi",
    },
  ];

  // Audit Logs
  const auditLogs = [
    {
      id: "1",
      timestamp: "14.01.2024 15:32:45",
      user: "Ahmet Yıldız",
      action: "Kullanıcı Oluşturuldu",
      target: "Zeynep Kaya",
      ip: "192.168.1.45",
      status: "success",
    },
    {
      id: "2",
      timestamp: "14.01.2024 15:28:12",
      user: "Ayşe Yılmaz",
      action: "Doküman Silindi",
      target: "DYS-POL-2024-001",
      ip: "192.168.1.67",
      status: "success",
    },
    {
      id: "3",
      timestamp: "14.01.2024 15:15:33",
      user: "Mehmet Demir",
      action: "Giriş Denemesi",
      target: "Başarısız",
      ip: "192.168.1.89",
      status: "failed",
    },
    {
      id: "4",
      timestamp: "14.01.2024 15:10:21",
      user: "Can Öztürk",
      action: "Rol Değiştirildi",
      target: "Zeynep Kaya",
      ip: "192.168.1.23",
      status: "success",
    },
  ];

  // System Settings
  const systemSettings = [
    {
      category: "Güvenlik",
      icon: Shield,
      settings: [
        { name: "İki Faktörlü Kimlik Doğrulama (2FA)", enabled: true, description: "Tüm kullanıcılar için zorunlu" },
        { name: "Oturum Zaman Aşımı", value: "30", unit: "dakika", description: "Hareketsizlik sonrası otomatik çıkış" },
        { name: "Şifre Geçerlilik Süresi", value: "90", unit: "gün", description: "Düzenli şifre değişimi" },
        { name: "Minimum Şifre Uzunluğu", value: "12", unit: "karakter", description: "Güçlü şifre politikası" },
        { name: "Başarısız Giriş Limiti", value: "5", unit: "deneme", description: "Hesap kilitleme eşiği" },
        { name: "IP Kısıtlaması", enabled: false, description: "Belirli IP'lerden erişim" },
        { name: "Coğrafi Konum Kontrolü", enabled: true, description: "Şüpheli konumlardan uyarı" },
      ],
    },
    {
      category: "Doküman Yönetimi",
      icon: FileText,
      settings: [
        { name: "Otomatik Versiyonlama", enabled: true, description: "Her değişiklikte yeni versiyon" },
        { name: "DLP Taraması", enabled: true, description: "Hassas veri tespiti" },
        { name: "OCR İşleme", enabled: true, description: "Otomatik metin tanıma" },
        { name: "Maksimum Dosya Boyutu", value: "100", unit: "MB", description: "Yükleme limiti" },
        { name: "Otomatik Arşivleme", value: "365", unit: "gün", description: "Eski dokümanları arşivle" },
        { name: "Geri Dönüşüm Kutusu Süresi", value: "30", unit: "gün", description: "Silinen dosyaları sakla" },
      ],
    },
    {
      category: "Bildirimler",
      icon: Bell,
      settings: [
        { name: "E-posta Bildirimleri", enabled: true, description: "Önemli olaylar için e-posta" },
        { name: "Onay Hatırlatıcıları", enabled: true, description: "Bekleyen onaylar için hatırlatma" },
        { name: "Uyumluluk Uyarıları", enabled: true, description: "Uyumluluk sorunları için uyarı" },
        { name: "Sistem Bakım Bildirimleri", enabled: true, description: "Planlı bakımlar için bilgilendirme" },
        { name: "Güvenlik Uyarıları", enabled: true, description: "Güvenlik olayları için anında bildirim" },
      ],
    },
    {
      category: "Yedekleme",
      icon: Database,
      settings: [
        { name: "Otomatik Yedekleme", enabled: true, description: "Günlük otomatik yedekleme" },
        { name: "Yedekleme Saati", value: "03:00", unit: "", description: "Yedekleme zamanı" },
        { name: "Yedek Saklama Süresi", value: "90", unit: "gün", description: "Eski yedekleri sakla" },
        { name: "Bulut Yedekleme", enabled: true, description: "Yedekleri buluta gönder" },
        { name: "Şifreli Yedekleme", enabled: true, description: "AES-256 şifreleme" },
      ],
    },
    {
      category: "Performans",
      icon: Activity,
      settings: [
        { name: "Önbellek Süresi", value: "24", unit: "saat", description: "Statik içerik önbelleği" },
        { name: "Maksimum Eşzamanlı Kullanıcı", value: "500", unit: "kullanıcı", description: "Sistem kapasitesi" },
        { name: "API Rate Limit", value: "1000", unit: "istek/saat", description: "API kullanım limiti" },
        { name: "Arama İndeksleme", enabled: true, description: "Hızlı arama için indeksleme" },
      ],
    },
  ];

  // Active Sessions
  const activeSessions = [
    {
      id: "1",
      user: "Ahmet Yıldız",
      device: "Windows 11 - Chrome",
      ip: "192.168.1.45",
      location: "İstanbul, Türkiye",
      loginTime: "14.01.2024 08:30",
      lastActivity: "14.01.2024 15:32",
      status: "active",
    },
    {
      id: "2",
      user: "Ayşe Yılmaz",
      device: "MacOS - Safari",
      ip: "192.168.1.67",
      location: "Ankara, Türkiye",
      loginTime: "14.01.2024 09:15",
      lastActivity: "14.01.2024 15:28",
      status: "active",
    },
    {
      id: "3",
      user: "Mehmet Demir",
      device: "Android - Chrome Mobile",
      ip: "192.168.1.89",
      location: "İzmir, Türkiye",
      loginTime: "14.01.2024 10:00",
      lastActivity: "14.01.2024 15:15",
      status: "active",
    },
  ];

  const getRoleBadgeColor = (role: string) => {
    if (role.includes("Yönetici")) return "bg-purple-100 text-purple-800";
    if (role.includes("Müdür")) return "bg-amber-100 text-amber-800";
    if (role.includes("Kullanıcı")) return "bg-green-100 text-green-800";
    return "bg-gray-100 text-gray-800";
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800";
      case "inactive":
        return "bg-gray-100 text-gray-800";
      case "suspended":
        return "bg-red-100 text-red-800";
      case "success":
        return "bg-green-100 text-green-800";
      case "failed":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "active":
        return "Aktif";
      case "inactive":
        return "Pasif";
      case "suspended":
        return "Askıya Alındı";
      case "success":
        return "Başarılı";
      case "failed":
        return "Başarısız";
      default:
        return status;
    }
  };

  const handleCreateUser = () => {
    toast({
      title: "Kullanıcı Oluşturuldu",
      description: "Yeni kullanıcı hesabı başarıyla oluşturuldu.",
    });
    setAddUserDialogOpen(false);
  };

  const handleEditUser = (user: any) => {
    toast({
      title: "Kullanıcı Düzenleniyor",
      description: `${user.name} için düzenleme ekranı açılıyor...`,
    });
    // Düzenleme işlemi simülasyonu
    setTimeout(() => {
      toast({
        title: "Düzenleme Hazır",
        description: "Kullanıcı bilgilerini güncelleyebilirsiniz.",
      });
    }, 500);
  };

  const handleDeactivateUser = (user: any) => {
    setSelectedUser(user);
    setDeleteUserDialogOpen(true);
  };

  const confirmDeactivate = () => {
    toast({
      title: "Kullanıcı Devre Dışı Bırakıldı",
      description: `${selectedUser?.name} hesabı devre dışı bırakıldı.`,
      variant: "destructive",
    });
    setDeleteUserDialogOpen(false);
    setSelectedUser(null);
  };

  const handleTerminateSession = (sessionId: string) => {
    toast({
      title: "Oturum Sonlandırıldı",
      description: "Kullanıcı oturumu başarıyla sonlandırıldı.",
    });
  };

  const handleExportLogs = () => {
    toast({
      title: "Loglar Dışa Aktarılıyor",
      description: "Denetim logları Excel formatında indiriliyor...",
    });
    // Simüle edilmiş dışa aktarma
    setTimeout(() => {
      toast({
        title: "Dışa Aktarma Tamamlandı",
        description: "Denetim logları başarıyla indirildi.",
      });
    }, 1500);
  };

  const handleCreateDepartment = () => {
    toast({
      title: "Departman Oluşturuldu",
      description: "Yeni departman başarıyla eklendi.",
    });
    setAddDepartmentDialogOpen(false);
  };

  const handleCreateRole = () => {
    toast({
      title: "Rol Oluşturuldu",
      description: "Yeni rol başarıyla tanımlandı.",
    });
    setAddRoleDialogOpen(false);
  };

  const handleRefreshData = () => {
    toast({
      title: "Veriler Yenileniyor",
      description: "Sistem verileri güncelleniyor...",
    });
    setTimeout(() => {
      toast({
        title: "Yenileme Tamamlandı",
        description: "Tüm veriler başarıyla güncellendi.",
      });
    }, 1000);
  };

  const handleExportReport = () => {
    toast({
      title: "Rapor Oluşturuluyor",
      description: "Sistem raporu hazırlanıyor...",
    });
    setTimeout(() => {
      toast({
        title: "Rapor Hazır",
        description: "Sistem raporu başarıyla indirildi.",
      });
    }, 1500);
  };

  return (
    <MainLayout>
      <div className="p-4 space-y-4 bg-gray-50 dark:bg-gray-900">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-lg font-bold text-gray-900 dark:text-gray-100">Sistem Yönetimi</h1>
            <p className="text-xs text-gray-600 dark:text-gray-400 mt-0.5">
              Kurumsal düzeyde kullanıcı, departman, rol ve sistem yönetimi
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button 
              variant="outline" 
              size="sm" 
              className="h-8 text-xs"
              onClick={handleExportReport}
            >
              <Download className="w-3.5 h-3.5 mr-1" />
              Rapor Al
            </Button>
            <Button 
              variant="outline" 
              size="sm" 
              className="h-8 text-xs"
              onClick={handleRefreshData}
            >
              <RefreshCw className="w-3.5 h-3.5 mr-1" />
              Yenile
            </Button>
          </div>
        </div>

        {/* System Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="border-gray-200 dark:border-gray-700">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-gray-600 dark:text-gray-400">Toplam Kullanıcı</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-gray-100 mt-1">{systemStats.totalUsers}</p>
                  <p className="text-[10px] text-green-600 dark:text-green-400 mt-1">
                    {systemStats.activeUsers} aktif
                  </p>
                </div>
                <div className="w-10 h-10 bg-blue-50 dark:bg-blue-900/20 rounded-lg flex items-center justify-center">
                  <Users className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-gray-200 dark:border-gray-700">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-gray-600 dark:text-gray-400">Depolama</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-gray-100 mt-1">
                    {systemStats.storageUsed} GB
                  </p>
                  <Progress value={(systemStats.storageUsed / systemStats.storageTotal) * 100} className="h-1 mt-2" />
                  <p className="text-[10px] text-gray-600 dark:text-gray-400 mt-1">
                    {systemStats.storageTotal} GB'den %{Math.round((systemStats.storageUsed / systemStats.storageTotal) * 100)}
                  </p>
                </div>
                <div className="w-10 h-10 bg-purple-50 dark:bg-purple-900/20 rounded-lg flex items-center justify-center">
                  <HardDrive className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-gray-200 dark:border-gray-700">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-gray-600 dark:text-gray-400">Sistem Performansı</p>
                  <div className="flex items-center gap-3 mt-1">
                    <div>
                      <p className="text-sm font-bold text-gray-900 dark:text-gray-100">CPU: {systemStats.cpuUsage}%</p>
                      <Progress value={systemStats.cpuUsage} className="h-1 mt-1 w-16" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-gray-900 dark:text-gray-100">RAM: {systemStats.memoryUsage}%</p>
                      <Progress value={systemStats.memoryUsage} className="h-1 mt-1 w-16" />
                    </div>
                  </div>
                </div>
                <div className="w-10 h-10 bg-green-50 dark:bg-green-900/20 rounded-lg flex items-center justify-center">
                  <Activity className="w-5 h-5 text-green-600 dark:text-green-400" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-gray-200 dark:border-gray-700">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-gray-600 dark:text-gray-400">Sistem Durumu</p>
                  <p className="text-2xl font-bold text-green-600 dark:text-green-400 mt-1">{systemStats.uptime}</p>
                  <p className="text-[10px] text-gray-600 dark:text-gray-400 mt-1">
                    Son yedek: {systemStats.lastBackup}
                  </p>
                </div>
                <div className="w-10 h-10 bg-orange-50 dark:bg-orange-900/20 rounded-lg flex items-center justify-center">
                  <Server className="w-5 h-5 text-orange-600 dark:text-orange-400" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="users" className="w-full">
          <TabsList className="bg-gray-100 dark:bg-gray-800 h-10 grid grid-cols-8">
            <TabsTrigger value="users" className="gap-1.5 text-xs data-[state=active]:bg-blue-600 data-[state=active]:text-white">
              <Users className="w-3.5 h-3.5" />
              Kullanıcılar
            </TabsTrigger>
            <TabsTrigger value="departments" className="gap-1.5 text-xs data-[state=active]:bg-blue-600 data-[state=active]:text-white">
              <Building2 className="w-3.5 h-3.5" />
              Departmanlar
            </TabsTrigger>
            <TabsTrigger value="roles" className="gap-1.5 text-xs data-[state=active]:bg-blue-600 data-[state=active]:text-white">
              <UserCog className="w-3.5 h-3.5" />
              Roller
            </TabsTrigger>
            <TabsTrigger value="ldap" className="gap-1.5 text-xs data-[state=active]:bg-blue-600 data-[state=active]:text-white">
              <Network className="w-3.5 h-3.5" />
              LDAP/SSO
            </TabsTrigger>
            <TabsTrigger value="sessions" className="gap-1.5 text-xs data-[state=active]:bg-blue-600 data-[state=active]:text-white">
              <Monitor className="w-3.5 h-3.5" />
              Oturumlar
            </TabsTrigger>
            <TabsTrigger value="audit" className="gap-1.5 text-xs data-[state=active]:bg-blue-600 data-[state=active]:text-white">
              <Shield className="w-3.5 h-3.5" />
              Denetim
            </TabsTrigger>
            <TabsTrigger value="settings" className="gap-1.5 text-xs data-[state=active]:bg-blue-600 data-[state=active]:text-white">
              <Settings className="w-3.5 h-3.5" />
              Ayarlar
            </TabsTrigger>
            <TabsTrigger value="monitoring" className="gap-1.5 text-xs data-[state=active]:bg-blue-600 data-[state=active]:text-white">
              <BarChart3 className="w-3.5 h-3.5" />
              İzleme
            </TabsTrigger>
          </TabsList>

          {/* Users Tab */}
          <TabsContent value="users" className="space-y-3 mt-4">
            <Card className="border-gray-200 dark:border-gray-700">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-sm font-semibold">Kullanıcı Yönetimi</CardTitle>
                    <CardDescription className="text-xs">
                      {systemStats.totalUsers} kullanıcı, {systemStats.activeUsers} aktif
                    </CardDescription>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="relative">
                      <Search className="absolute left-2.5 top-1/2 transform -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />
                      <Input
                        placeholder="Kullanıcı ara..."
                        className="pl-8 h-8 w-64 text-xs"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                      />
                    </div>
                    <Dialog open={addUserDialogOpen} onOpenChange={setAddUserDialogOpen}>
                      <DialogTrigger asChild>
                        <Button className="gap-2 h-8 text-xs bg-gradient-to-r from-blue-600 to-indigo-600">
                          <Plus className="w-3.5 h-3.5" />
                          Kullanıcı Ekle
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="sm:max-w-[600px]">
                        <DialogHeader>
                          <DialogTitle className="text-base">Yeni Kullanıcı Ekle</DialogTitle>
                          <DialogDescription className="text-xs">
                            Sisteme yeni bir kullanıcı hesabı ekleyin
                          </DialogDescription>
                        </DialogHeader>
                        <div className="grid grid-cols-2 gap-3 py-3">
                          <div className="space-y-1.5">
                            <Label htmlFor="name" className="text-xs">Ad Soyad *</Label>
                            <Input id="name" placeholder="Ad soyad girin" className="h-8 text-xs" />
                          </div>
                          <div className="space-y-1.5">
                            <Label htmlFor="email" className="text-xs">E-posta *</Label>
                            <Input id="email" type="email" placeholder="kullanici@kurum.com" className="h-8 text-xs" />
                          </div>
                          <div className="space-y-1.5">
                            <Label htmlFor="role" className="text-xs">Rol *</Label>
                            <Select>
                              <SelectTrigger className="h-8 text-xs">
                                <SelectValue placeholder="Rol seçin" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="admin">Sistem Yöneticisi</SelectItem>
                                <SelectItem value="manager">Departman Müdürü</SelectItem>
                                <SelectItem value="user">Kullanıcı</SelectItem>
                                <SelectItem value="viewer">Görüntüleyici</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="space-y-1.5">
                            <Label htmlFor="department" className="text-xs">Departman *</Label>
                            <Select>
                              <SelectTrigger className="h-8 text-xs">
                                <SelectValue placeholder="Departman seçin" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="it">Bilgi Teknolojileri</SelectItem>
                                <SelectItem value="hr">İnsan Kaynakları</SelectItem>
                                <SelectItem value="finance">Finans</SelectItem>
                                <SelectItem value="legal">Hukuk</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="space-y-1.5">
                            <Label htmlFor="phone" className="text-xs">Telefon</Label>
                            <Input id="phone" placeholder="+90 5XX XXX XX XX" className="h-8 text-xs" />
                          </div>
                          <div className="space-y-1.5">
                            <Label htmlFor="title" className="text-xs">Ünvan</Label>
                            <Input id="title" placeholder="Örn: Kıdemli Uzman" className="h-8 text-xs" />
                          </div>
                          <div className="col-span-2 space-y-2 pt-2 border-t border-gray-200 dark:border-gray-700">
                            <div className="flex items-center justify-between">
                              <Label className="text-xs">İki Faktörlü Kimlik Doğrulama (2FA)</Label>
                              <Switch />
                            </div>
                            <div className="flex items-center justify-between">
                              <Label className="text-xs">IP Kısıtlaması</Label>
                              <Switch />
                            </div>
                            <div className="flex items-center justify-between">
                              <Label className="text-xs">E-posta Bildirimleri</Label>
                              <Switch defaultChecked />
                            </div>
                          </div>
                        </div>
                        <div className="flex justify-end gap-2">
                          <Button variant="outline" onClick={() => setAddUserDialogOpen(false)} className="h-8 text-xs">
                            İptal
                          </Button>
                          <Button onClick={handleCreateUser} className="h-8 text-xs bg-gradient-to-r from-blue-600 to-indigo-600">
                            Kullanıcı Oluştur
                          </Button>
                        </div>
                      </DialogContent>
                    </Dialog>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-0">
                <ScrollArea className="h-[500px]">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-gray-50 dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800">
                        <TableHead className="font-semibold text-xs h-9">Kullanıcı</TableHead>
                        <TableHead className="font-semibold text-xs h-9">Rol</TableHead>
                        <TableHead className="font-semibold text-xs h-9">Departman</TableHead>
                        <TableHead className="font-semibold text-xs h-9">Durum</TableHead>
                        <TableHead className="font-semibold text-xs h-9">Son Giriş</TableHead>
                        <TableHead className="font-semibold text-xs h-9">Güvenlik</TableHead>
                        <TableHead className="text-right font-semibold text-xs h-9">İşlemler</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {users.map((user) => (
                        <TableRow key={user.id} className="hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                          <TableCell className="py-2">
                            <div>
                              <p className="font-medium text-xs">{user.name}</p>
                              <p className="text-[10px] text-gray-600 dark:text-gray-400">{user.email}</p>
                            </div>
                          </TableCell>
                          <TableCell className="py-2">
                            <Badge className={`text-[10px] h-4 px-1.5 ${getRoleBadgeColor(user.role)}`}>
                              {user.role}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-xs py-2">{user.department}</TableCell>
                          <TableCell className="py-2">
                            <Badge className={`text-[10px] h-4 px-1.5 ${getStatusColor(user.status)}`}>
                              {getStatusText(user.status)}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-xs text-gray-600 dark:text-gray-400 py-2">
                            {user.lastLogin}
                          </TableCell>
                          <TableCell className="py-2">
                            <div className="flex items-center gap-1">
                              {user.mfaEnabled && (
                                <Badge variant="outline" className="text-[10px] h-4 px-1.5">
                                  <Key className="w-2.5 h-2.5 mr-0.5" />
                                  2FA
                                </Badge>
                              )}
                              {user.ipRestriction && (
                                <Badge variant="outline" className="text-[10px] h-4 px-1.5">
                                  <Lock className="w-2.5 h-2.5 mr-0.5" />
                                  IP
                                </Badge>
                              )}
                            </div>
                          </TableCell>
                          <TableCell className="text-right py-2">
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="icon" className="hover:bg-gray-100 dark:hover:bg-gray-700 h-7 w-7">
                                  <MoreVertical className="w-3.5 h-3.5" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuItem onClick={() => handleEditUser(user)} className="text-xs">
                                  <Edit className="w-3.5 h-3.5 mr-2" />
                                  Düzenle
                                </DropdownMenuItem>
                                <DropdownMenuItem className="text-xs">
                                  <Eye className="w-3.5 h-3.5 mr-2" />
                                  Detayları Görüntüle
                                </DropdownMenuItem>
                                <DropdownMenuItem className="text-xs">
                                  <Key className="w-3.5 h-3.5 mr-2" />
                                  Şifre Sıfırla
                                </DropdownMenuItem>
                                <DropdownMenuItem className="text-xs">
                                  <Copy className="w-3.5 h-3.5 mr-2" />
                                  Kullanıcıyı Kopyala
                                </DropdownMenuItem>
                                <DropdownMenuItem className="text-red-600 text-xs" onClick={() => handleDeactivateUser(user)}>
                                  <Trash2 className="w-3.5 h-3.5 mr-2" />
                                  Devre Dışı Bırak
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </ScrollArea>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Departments Tab */}
          <TabsContent value="departments" className="space-y-3 mt-4">
            <Card className="border-gray-200 dark:border-gray-700">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-sm font-semibold">Departman Yönetimi</CardTitle>
                    <CardDescription className="text-xs">
                      {systemStats.totalDepartments} departman
                    </CardDescription>
                  </div>
                  <Dialog open={addDepartmentDialogOpen} onOpenChange={setAddDepartmentDialogOpen}>
                    <DialogTrigger asChild>
                      <Button className="gap-2 h-8 text-xs bg-gradient-to-r from-blue-600 to-indigo-600">
                        <Plus className="w-3.5 h-3.5" />
                        Departman Ekle
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle className="text-base">Yeni Departman Ekle</DialogTitle>
                        <DialogDescription className="text-xs">
                          Organizasyona yeni bir departman ekleyin
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-3 py-3">
                        <div className="space-y-1.5">
                          <Label className="text-xs">Departman Adı *</Label>
                          <Input placeholder="Örn: Bilgi Teknolojileri" className="h-8 text-xs" />
                        </div>
                        <div className="space-y-1.5">
                          <Label className="text-xs">Departman Kodu *</Label>
                          <Input placeholder="Örn: IT" className="h-8 text-xs" />
                        </div>
                        <div className="space-y-1.5">
                          <Label className="text-xs">Departman Müdürü</Label>
                          <Select>
                            <SelectTrigger className="h-8 text-xs">
                              <SelectValue placeholder="Müdür seçin" />
                            </SelectTrigger>
                            <SelectContent>
                              {users.map((user) => (
                                <SelectItem key={user.id} value={user.id}>
                                  {user.name}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-1.5">
                          <Label className="text-xs">Açıklama</Label>
                          <Textarea placeholder="Departman açıklaması" rows={2} className="text-xs" />
                        </div>
                      </div>
                      <div className="flex justify-end gap-2">
                        <Button variant="outline" onClick={() => setAddDepartmentDialogOpen(false)} className="h-8 text-xs">
                          İptal
                        </Button>
                        <Button onClick={handleCreateDepartment} className="h-8 text-xs bg-gradient-to-r from-blue-600 to-indigo-600">
                          Departman Oluştur
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {departments.map((dept) => (
                    <Card key={dept.id} className="border-gray-200 dark:border-gray-700 hover:shadow-md transition-shadow">
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex items-center gap-2">
                            <div className="w-10 h-10 bg-blue-50 dark:bg-blue-900/20 rounded-lg flex items-center justify-center">
                              <Building2 className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                            </div>
                            <div>
                              <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100">{dept.name}</h3>
                              <Badge variant="outline" className="text-[10px] h-4 px-1.5 mt-1">
                                {dept.code}
                              </Badge>
                            </div>
                          </div>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon" className="h-7 w-7">
                                <MoreVertical className="w-3.5 h-3.5" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem className="text-xs">
                                <Edit className="w-3.5 h-3.5 mr-2" />
                                Düzenle
                              </DropdownMenuItem>
                              <DropdownMenuItem className="text-xs">
                                <Eye className="w-3.5 h-3.5 mr-2" />
                                Detayları Görüntüle
                              </DropdownMenuItem>
                              <DropdownMenuItem className="text-red-600 text-xs">
                                <Trash2 className="w-3.5 h-3.5 mr-2" />
                                Sil
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-xs">
                            <span className="text-gray-600 dark:text-gray-400">Müdür:</span>
                            <span className="font-medium">{dept.manager}</span>
                          </div>
                          <div className="flex items-center justify-between text-xs">
                            <span className="text-gray-600 dark:text-gray-400">Kullanıcı Sayısı:</span>
                            <Badge variant="secondary" className="text-[10px] h-4 px-1.5">
                              {dept.userCount}
                            </Badge>
                          </div>
                          <div className="flex items-center justify-between text-xs">
                            <span className="text-gray-600 dark:text-gray-400">Doküman Sayısı:</span>
                            <Badge variant="secondary" className="text-[10px] h-4 px-1.5">
                              {dept.documentCount}
                            </Badge>
                          </div>
                          <div className="flex items-center justify-between text-xs">
                            <span className="text-gray-600 dark:text-gray-400">Durum:</span>
                            <Badge className={`text-[10px] h-4 px-1.5 ${getStatusColor(dept.status)}`}>
                              {getStatusText(dept.status)}
                            </Badge>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Roles Tab */}
          <TabsContent value="roles" className="space-y-3 mt-4">
            <Card className="border-gray-200 dark:border-gray-700">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-sm font-semibold">Rol ve Yetki Yönetimi</CardTitle>
                    <CardDescription className="text-xs">
                      {systemStats.totalRoles} rol tanımlı
                    </CardDescription>
                  </div>
                  <Dialog open={addRoleDialogOpen} onOpenChange={setAddRoleDialogOpen}>
                    <DialogTrigger asChild>
                      <Button className="gap-2 h-8 text-xs bg-gradient-to-r from-blue-600 to-indigo-600">
                        <Plus className="w-3.5 h-3.5" />
                        Rol Ekle
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[700px]">
                      <DialogHeader>
                        <DialogTitle className="text-base">Yeni Rol Oluştur</DialogTitle>
                        <DialogDescription className="text-xs">
                          Yeni bir rol tanımlayın ve yetkilerini belirleyin
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-3 py-3">
                        <div className="grid grid-cols-2 gap-3">
                          <div className="space-y-1.5">
                            <Label className="text-xs">Rol Adı *</Label>
                            <Input placeholder="Örn: Proje Yöneticisi" className="h-8 text-xs" />
                          </div>
                          <div className="space-y-1.5">
                            <Label className="text-xs">Rol Kodu *</Label>
                            <Input placeholder="Örn: PM" className="h-8 text-xs" />
                          </div>
                        </div>
                        <div className="space-y-1.5">
                          <Label className="text-xs">Açıklama</Label>
                          <Textarea placeholder="Rol açıklaması" rows={2} className="text-xs" />
                        </div>
                        <div className="space-y-2 pt-2 border-t border-gray-200 dark:border-gray-700">
                          <Label className="text-xs font-semibold">Yetkiler</Label>
                          <ScrollArea className="h-48 border border-gray-200 dark:border-gray-700 rounded-lg p-3">
                            <div className="space-y-2">
                              {[
                                "Doküman Oluşturma",
                                "Doküman Düzenleme",
                                "Doküman Silme",
                                "Doküman Görüntüleme",
                                "Onay Yetkisi",
                                "İmza Yetkisi",
                                "Kullanıcı Yönetimi",
                                "Departman Yönetimi",
                                "Rol Yönetimi",
                                "Sistem Ayarları",
                                "Rapor Görüntüleme",
                                "Rapor Oluşturma",
                                "Denetim Logları",
                                "Yedekleme İşlemleri",
                              ].map((permission, index) => (
                                <div key={index} className="flex items-center justify-between py-1.5">
                                  <Label className="text-xs">{permission}</Label>
                                  <Switch />
                                </div>
                              ))}
                            </div>
                          </ScrollArea>
                        </div>
                      </div>
                      <div className="flex justify-end gap-2">
                        <Button variant="outline" onClick={() => setAddRoleDialogOpen(false)} className="h-8 text-xs">
                          İptal
                        </Button>
                        <Button onClick={handleCreateRole} className="h-8 text-xs bg-gradient-to-r from-blue-600 to-indigo-600">
                          Rol Oluştur
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="space-y-3">
                  {roles.map((role) => (
                    <Card key={role.id} className="border-gray-200 dark:border-gray-700 hover:shadow-md transition-shadow">
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100">{role.name}</h3>
                              <Badge variant="outline" className="text-[10px] h-4 px-1.5">
                                {role.code}
                              </Badge>
                              <Badge variant="secondary" className="text-[10px] h-4 px-1.5">
                                {role.userCount} kullanıcı
                              </Badge>
                            </div>
                            <p className="text-xs text-gray-600 dark:text-gray-400 mb-2">{role.description}</p>
                            <div className="flex flex-wrap gap-1">
                              {role.permissions.map((permission, index) => (
                                <Badge key={index} variant="outline" className="text-[10px] h-4 px-1.5">
                                  <CheckCircle2 className="w-2.5 h-2.5 mr-0.5" />
                                  {permission}
                                </Badge>
                              ))}
                            </div>
                          </div>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon" className="h-7 w-7">
                                <MoreVertical className="w-3.5 h-3.5" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem className="text-xs">
                                <Edit className="w-3.5 h-3.5 mr-2" />
                                Düzenle
                              </DropdownMenuItem>
                              <DropdownMenuItem className="text-xs">
                                <Copy className="w-3.5 h-3.5 mr-2" />
                                Kopyala
                              </DropdownMenuItem>
                              <DropdownMenuItem className="text-xs">
                                <Eye className="w-3.5 h-3.5 mr-2" />
                                Detayları Görüntüle
                              </DropdownMenuItem>
                              <DropdownMenuItem className="text-red-600 text-xs">
                                <Trash2 className="w-3.5 h-3.5 mr-2" />
                                Sil
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* LDAP/SSO Tab */}
          <TabsContent value="ldap" className="mt-4">
            <LDAPIntegration />
          </TabsContent>

          {/* Active Sessions Tab */}
          <TabsContent value="sessions" className="space-y-3 mt-4">
            <Card className="border-gray-200 dark:border-gray-700">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-sm font-semibold">Aktif Oturumlar</CardTitle>
                    <CardDescription className="text-xs">
                      {activeSessions.length} aktif oturum
                    </CardDescription>
                  </div>
                  <Button variant="outline" size="sm" className="h-8 text-xs">
                    <RefreshCw className="w-3.5 h-3.5 mr-1" />
                    Yenile
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-gray-50 dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800">
                      <TableHead className="font-semibold text-xs h-9">Kullanıcı</TableHead>
                      <TableHead className="font-semibold text-xs h-9">Cihaz</TableHead>
                      <TableHead className="font-semibold text-xs h-9">IP Adresi</TableHead>
                      <TableHead className="font-semibold text-xs h-9">Konum</TableHead>
                      <TableHead className="font-semibold text-xs h-9">Giriş Zamanı</TableHead>
                      <TableHead className="font-semibold text-xs h-9">Son Aktivite</TableHead>
                      <TableHead className="text-right font-semibold text-xs h-9">İşlemler</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {activeSessions.map((session) => (
                      <TableRow key={session.id} className="hover:bg-gray-50 dark:hover:bg-gray-800">
                        <TableCell className="font-medium text-xs py-2">{session.user}</TableCell>
                        <TableCell className="text-xs py-2">
                          <div className="flex items-center gap-1.5">
                            {session.device.includes("Windows") || session.device.includes("MacOS") ? (
                              <Laptop className="w-3.5 h-3.5 text-gray-600 dark:text-gray-400" />
                            ) : (
                              <Smartphone className="w-3.5 h-3.5 text-gray-600 dark:text-gray-400" />
                            )}
                            <span>{session.device}</span>
                          </div>
                        </TableCell>
                        <TableCell className="text-xs py-2">{session.ip}</TableCell>
                        <TableCell className="text-xs py-2">
                          <div className="flex items-center gap-1">
                            <Globe className="w-3 h-3 text-gray-600 dark:text-gray-400" />
                            {session.location}
                          </div>
                        </TableCell>
                        <TableCell className="text-xs text-gray-600 dark:text-gray-400 py-2">
                          {session.loginTime}
                        </TableCell>
                        <TableCell className="text-xs text-gray-600 dark:text-gray-400 py-2">
                          {session.lastActivity}
                        </TableCell>
                        <TableCell className="text-right py-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleTerminateSession(session.id)}
                            className="h-7 text-xs text-red-600 hover:text-red-700"
                          >
                            <XCircle className="w-3.5 h-3.5 mr-1" />
                            Sonlandır
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Audit Logs Tab */}
          <TabsContent value="audit" className="space-y-3 mt-4">
            <Card className="border-gray-200 dark:border-gray-700">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-sm font-semibold">Denetim Logları</CardTitle>
                    <CardDescription className="text-xs">
                      Sistem aktivitelerinin detaylı kayıtları
                    </CardDescription>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm" className="h-8 text-xs">
                      <Filter className="w-3.5 h-3.5 mr-1" />
                      Filtrele
                    </Button>
                    <Button variant="outline" size="sm" onClick={handleExportLogs} className="h-8 text-xs">
                      <Download className="w-3.5 h-3.5 mr-1" />
                      Dışa Aktar
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-0">
                <ScrollArea className="h-[500px]">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-gray-50 dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800">
                        <TableHead className="font-semibold text-xs h-9">Zaman</TableHead>
                        <TableHead className="font-semibold text-xs h-9">Kullanıcı</TableHead>
                        <TableHead className="font-semibold text-xs h-9">İşlem</TableHead>
                        <TableHead className="font-semibold text-xs h-9">Hedef</TableHead>
                        <TableHead className="font-semibold text-xs h-9">IP Adresi</TableHead>
                        <TableHead className="font-semibold text-xs h-9">Durum</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {auditLogs.map((log) => (
                        <TableRow key={log.id} className="hover:bg-gray-50 dark:hover:bg-gray-800">
                          <TableCell className="text-xs text-gray-600 dark:text-gray-400 py-2">
                            {log.timestamp}
                          </TableCell>
                          <TableCell className="font-medium text-xs py-2">{log.user}</TableCell>
                          <TableCell className="text-xs py-2">{log.action}</TableCell>
                          <TableCell className="text-xs py-2">{log.target}</TableCell>
                          <TableCell className="text-xs py-2">{log.ip}</TableCell>
                          <TableCell className="py-2">
                            <Badge className={`text-[10px] h-4 px-1.5 ${getStatusColor(log.status)}`}>
                              {getStatusText(log.status)}
                            </Badge>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </ScrollArea>
              </CardContent>
            </Card>
          </TabsContent>

          {/* System Settings Tab */}
          <TabsContent value="settings" className="space-y-3 mt-4">
            <ScrollArea className="h-[600px]">
              <div className="space-y-3 pr-4">
                {systemSettings.map((section) => (
                  <Card key={section.category} className="border-gray-200 dark:border-gray-700">
                    <CardHeader className="pb-3">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-blue-50 dark:bg-blue-900/20 rounded-lg flex items-center justify-center">
                          <section.icon className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                        </div>
                        <CardTitle className="text-sm font-semibold">{section.category}</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <div className="space-y-3">
                        {section.settings.map((setting, index) => (
                          <div
                            key={index}
                            className="flex items-center justify-between py-2 border-b border-gray-200 dark:border-gray-700 last:border-0"
                          >
                            <div className="flex-1">
                              <p className="font-medium text-xs">{setting.name}</p>
                              <p className="text-[10px] text-gray-600 dark:text-gray-400 mt-0.5">
                                {setting.description}
                              </p>
                            </div>
                            <div className="ml-4">
                              {setting.enabled !== undefined ? (
                                <Switch checked={setting.enabled} />
                              ) : (
                                <div className="flex items-center gap-2">
                                  <Input
                                    className="w-20 h-7 text-xs text-right"
                                    defaultValue={setting.value}
                                  />
                                  {setting.unit && (
                                    <span className="text-xs text-gray-600 dark:text-gray-400 whitespace-nowrap">
                                      {setting.unit}
                                    </span>
                                  )}
                                </div>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </ScrollArea>
          </TabsContent>

          {/* System Monitoring Tab */}
          <TabsContent value="monitoring" className="space-y-3 mt-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {/* System Resources */}
              <Card className="border-gray-200 dark:border-gray-700">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-semibold flex items-center gap-2">
                    <Activity className="w-4 h-4" />
                    Sistem Kaynakları
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <Cpu className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                        <span className="text-xs font-medium">CPU Kullanımı</span>
                      </div>
                      <span className="text-xs font-bold">{systemStats.cpuUsage}%</span>
                    </div>
                    <Progress value={systemStats.cpuUsage} className="h-2" />
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <MemoryStick className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                        <span className="text-xs font-medium">RAM Kullanımı</span>
                      </div>
                      <span className="text-xs font-bold">{systemStats.memoryUsage}%</span>
                    </div>
                    <Progress value={systemStats.memoryUsage} className="h-2" />
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <HardDrive className="w-4 h-4 text-green-600 dark:text-green-400" />
                        <span className="text-xs font-medium">Disk Kullanımı</span>
                      </div>
                      <span className="text-xs font-bold">
                        {Math.round((systemStats.storageUsed / systemStats.storageTotal) * 100)}%
                      </span>
                    </div>
                    <Progress value={(systemStats.storageUsed / systemStats.storageTotal) * 100} className="h-2" />
                  </div>
                </CardContent>
              </Card>

              {/* Network Traffic */}
              <Card className="border-gray-200 dark:border-gray-700">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-semibold flex items-center gap-2">
                    <Network className="w-4 h-4" />
                    Ağ Trafiği
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                    <div className="flex items-center gap-2">
                      <Download className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                      <span className="text-xs font-medium">Gelen Trafik</span>
                    </div>
                    <span className="text-sm font-bold text-blue-600 dark:text-blue-400">
                      {systemStats.networkIn} GB/s
                    </span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                    <div className="flex items-center gap-2">
                      <Upload className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                      <span className="text-xs font-medium">Giden Trafik</span>
                    </div>
                    <span className="text-sm font-bold text-purple-600 dark:text-purple-400">
                      {systemStats.networkOut} GB/s
                    </span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                    <div className="flex items-center gap-2">
                      <Wifi className="w-4 h-4 text-green-600 dark:text-green-400" />
                      <span className="text-xs font-medium">Bağlantı Durumu</span>
                    </div>
                    <Badge className="bg-green-100 text-green-800 text-xs">
                      <CheckCircle2 className="w-3 h-3 mr-1" />
                      Stabil
                    </Badge>
                  </div>
                </CardContent>
              </Card>

              {/* System Health */}
              <Card className="border-gray-200 dark:border-gray-700 lg:col-span-2">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-semibold flex items-center gap-2">
                    <Server className="w-4 h-4" />
                    Sistem Sağlığı
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <div className="flex items-center gap-2 mb-1">
                        <CheckCircle2 className="w-4 h-4 text-green-600 dark:text-green-400" />
                        <span className="text-xs font-medium">Uptime</span>
                      </div>
                      <p className="text-lg font-bold text-green-600 dark:text-green-400">{systemStats.uptime}</p>
                    </div>
                    <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                      <div className="flex items-center gap-2 mb-1">
                        <Database className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                        <span className="text-xs font-medium">Veritabanı</span>
                      </div>
                      <p className="text-lg font-bold text-blue-600 dark:text-blue-400">Sağlıklı</p>
                    </div>
                    <div className="p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                      <div className="flex items-center gap-2 mb-1">
                        <Clock className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                        <span className="text-xs font-medium">Son Yedek</span>
                      </div>
                      <p className="text-xs font-bold text-purple-600 dark:text-purple-400">
                        {systemStats.lastBackup}
                      </p>
                    </div>
                    <div className="p-3 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                      <div className="flex items-center gap-2 mb-1">
                        <AlertTriangle className="w-4 h-4 text-orange-600 dark:text-orange-400" />
                        <span className="text-xs font-medium">Uyarılar</span>
                      </div>
                      <p className="text-lg font-bold text-orange-600 dark:text-orange-400">0</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        {/* Delete User Confirmation Dialog */}
        <AlertDialog open={deleteUserDialogOpen} onOpenChange={setDeleteUserDialogOpen}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle className="text-base">Kullanıcıyı Devre Dışı Bırak</AlertDialogTitle>
              <AlertDialogDescription className="text-xs">
                <strong>{selectedUser?.name}</strong> kullanıcısını devre dışı bırakmak istediğinize emin misiniz? Bu işlem geri alınabilir.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel className="h-8 text-xs">İptal</AlertDialogCancel>
              <AlertDialogAction onClick={confirmDeactivate} className="bg-red-600 hover:bg-red-700 h-8 text-xs">
                Devre Dışı Bırak
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </MainLayout>
  );
};

export default AdminPanel;