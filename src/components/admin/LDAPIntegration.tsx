import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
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
import { useToast } from "@/components/ui/use-toast";
import {
  Network,
  RefreshCw,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Settings,
  Users,
  Building2,
  Shield,
  Key,
  Link2,
  Play,
  Save,
  TestTube,
  Download,
  Upload,
  Eye,
  EyeOff,
} from "lucide-react";
import { Textarea } from "@/components/ui/textarea";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Progress } from "@/components/ui/progress";

export default function LDAPIntegration() {
  const { toast } = useToast();
  const [ldapEnabled, setLdapEnabled] = useState(true);
  const [ssoEnabled, setSsoEnabled] = useState(true);
  const [testDialogOpen, setTestDialogOpen] = useState(false);
  const [syncDialogOpen, setSyncDialogOpen] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isTestingConnection, setIsTestingConnection] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncProgress, setSyncProgress] = useState(0);
  const [lastSync, setLastSync] = useState("14.01.2024 03:00");

  // LDAP Configuration
  const ldapConfig = {
    server: "ldap.kurum.local",
    port: "389",
    baseDN: "dc=kurum,dc=local",
    bindDN: "cn=admin,dc=kurum,dc=local",
    bindPassword: "••••••••",
    userSearchBase: "ou=users,dc=kurum,dc=local",
    groupSearchBase: "ou=groups,dc=kurum,dc=local",
    userFilter: "(objectClass=person)",
    groupFilter: "(objectClass=groupOfNames)",
    usernameAttribute: "uid",
    emailAttribute: "mail",
    displayNameAttribute: "displayName",
    memberAttribute: "member",
    useSSL: true,
    useTLS: false,
    timeout: 30,
    pageSize: 1000,
  };

  // SSO Configuration
  const ssoConfig = {
    provider: "SAML 2.0",
    entityId: "https://dys.kurum.com",
    ssoUrl: "https://sso.kurum.com/saml/login",
    sloUrl: "https://sso.kurum.com/saml/logout",
    certificate: "-----BEGIN CERTIFICATE-----\nMIIDXTCCAkWgAwIBAgIJAKZ...",
    signRequests: true,
    encryptAssertions: true,
    nameIdFormat: "urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress",
    attributeMapping: {
      email: "http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress",
      name: "http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name",
      role: "http://schemas.microsoft.com/ws/2008/06/identity/claims/role",
      department: "http://schemas.xmlsoap.org/ws/2005/05/identity/claims/department",
    },
  };

  // Sync Statistics
  const syncStats = {
    lastSync: "14.01.2024 03:00",
    totalUsers: 247,
    syncedUsers: 247,
    totalGroups: 12,
    syncedGroups: 12,
    failedUsers: 0,
    failedGroups: 0,
    duration: "2 dakika 34 saniye",
    status: "success",
  };

  // Mapping Rules
  const mappingRules = [
    {
      id: "1",
      ldapGroup: "CN=IT-Admins,OU=Groups,DC=kurum,DC=local",
      systemRole: "Sistem Yöneticisi",
      department: "Bilgi Teknolojileri",
      autoAssign: true,
      priority: 1,
    },
    {
      id: "2",
      ldapGroup: "CN=HR-Managers,OU=Groups,DC=kurum,DC=local",
      systemRole: "Departman Müdürü",
      department: "İnsan Kaynakları",
      autoAssign: true,
      priority: 2,
    },
    {
      id: "3",
      ldapGroup: "CN=Finance-Users,OU=Groups,DC=kurum,DC=local",
      systemRole: "Kullanıcı",
      department: "Finans",
      autoAssign: true,
      priority: 3,
    },
    {
      id: "4",
      ldapGroup: "CN=Legal-Team,OU=Groups,DC=kurum,DC=local",
      systemRole: "Kullanıcı",
      department: "Hukuk",
      autoAssign: true,
      priority: 4,
    },
  ];

  // Sync History
  const syncHistory = [
    {
      id: "1",
      timestamp: "14.01.2024 03:00",
      type: "Otomatik",
      users: 247,
      groups: 12,
      duration: "2m 34s",
      status: "success",
    },
    {
      id: "2",
      timestamp: "13.01.2024 03:00",
      type: "Otomatik",
      users: 245,
      groups: 12,
      duration: "2m 28s",
      status: "success",
    },
    {
      id: "3",
      timestamp: "12.01.2024 15:30",
      type: "Manuel",
      users: 243,
      groups: 12,
      duration: "2m 31s",
      status: "success",
    },
    {
      id: "4",
      timestamp: "12.01.2024 03:00",
      type: "Otomatik",
      users: 0,
      groups: 0,
      duration: "0m 5s",
      status: "failed",
    },
  ];

  const handleTestConnection = () => {
    setIsTestingConnection(true);
    setTimeout(() => {
      setIsTestingConnection(false);
      toast({
        title: "Bağlantı Başarılı",
        description: "LDAP sunucusuna başarıyla bağlanıldı.",
      });
    }, 2000);
  };

  const handleSyncNow = () => {
    setIsSyncing(true);
    setTimeout(() => {
      setIsSyncing(false);
      setLastSync(new Date().toLocaleString("tr-TR"));
      toast({
        title: "Senkronizasyon Tamamlandı",
        description: "247 kullanıcı ve 12 grup başarıyla senkronize edildi.",
      });
    }, 3000);
  };

  const handleSaveConfig = () => {
    toast({
      title: "Yapılandırma Kaydedildi",
      description: "LDAP/SSO ayarları başarıyla kaydedildi.",
    });
  };

  const handleExportConfig = () => {
    toast({
      title: "Yapılandırma Dışa Aktarılıyor",
      description: "Ayarlar JSON formatında indiriliyor...",
    });
  };

  const handleImportConfig = () => {
    toast({
      title: "Yapılandırma İçe Aktarılıyor",
      description: "Ayarlar dosyadan yükleniyor...",
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "success":
        return "bg-green-100 text-green-800";
      case "failed":
        return "bg-red-100 text-red-800";
      case "warning":
        return "bg-yellow-100 text-yellow-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "success":
        return <CheckCircle2 className="w-4 h-4 text-green-600" />;
      case "failed":
        return <XCircle className="w-4 h-4 text-red-600" />;
      case "warning":
        return <AlertCircle className="w-4 h-4 text-yellow-600" />;
      default:
        return <AlertCircle className="w-4 h-4 text-gray-600" />;
    }
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-base font-bold text-gray-900 dark:text-gray-100">LDAP & SSO Entegrasyonu</h2>
          <p className="text-xs text-gray-600 dark:text-gray-400 mt-0.5">
            Active Directory ve Single Sign-On yapılandırması
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={handleExportConfig} className="h-8 text-xs">
            <Download className="w-3.5 h-3.5 mr-1" />
            Dışa Aktar
          </Button>
          <Button variant="outline" size="sm" onClick={handleImportConfig} className="h-8 text-xs">
            <Upload className="w-3.5 h-3.5 mr-1" />
            İçe Aktar
          </Button>
          <Button onClick={handleSaveConfig} className="h-8 text-xs bg-gradient-to-r from-blue-600 to-indigo-600">
            <Save className="w-3.5 h-3.5 mr-1" />
            Kaydet
          </Button>
        </div>
      </div>

      {/* Status Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="border-gray-200 dark:border-gray-700">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-600 dark:text-gray-400">LDAP Durumu</p>
                <div className="flex items-center gap-2 mt-1">
                  <Badge className={`text-xs ${ldapEnabled ? "bg-green-100 text-green-800" : "bg-gray-100 text-gray-800"}`}>
                    {ldapEnabled ? "Aktif" : "Pasif"}
                  </Badge>
                </div>
              </div>
              <div className="w-10 h-10 bg-blue-50 dark:bg-blue-900/20 rounded-lg flex items-center justify-center">
                <Network className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-gray-200 dark:border-gray-700">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-600 dark:text-gray-400">SSO Durumu</p>
                <div className="flex items-center gap-2 mt-1">
                  <Badge className={`text-xs ${ssoEnabled ? "bg-green-100 text-green-800" : "bg-gray-100 text-gray-800"}`}>
                    {ssoEnabled ? "Aktif" : "Pasif"}
                  </Badge>
                </div>
              </div>
              <div className="w-10 h-10 bg-purple-50 dark:bg-purple-900/20 rounded-lg flex items-center justify-center">
                <Shield className="w-5 h-5 text-purple-600 dark:text-purple-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-gray-200 dark:border-gray-700">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-600 dark:text-gray-400">Senkronize Kullanıcı</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-gray-100 mt-1">
                  {syncStats.syncedUsers}
                </p>
              </div>
              <div className="w-10 h-10 bg-green-50 dark:bg-green-900/20 rounded-lg flex items-center justify-center">
                <Users className="w-5 h-5 text-green-600 dark:text-green-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-gray-200 dark:border-gray-700">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-600 dark:text-gray-400">Son Senkronizasyon</p>
                <p className="text-xs font-medium text-gray-900 dark:text-gray-100 mt-1">
                  {syncStats.lastSync}
                </p>
              </div>
              <div className="w-10 h-10 bg-orange-50 dark:bg-orange-900/20 rounded-lg flex items-center justify-center">
                <RefreshCw className="w-5 h-5 text-orange-600 dark:text-orange-400" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="ldap" className="w-full">
        <TabsList className="bg-gray-100 dark:bg-gray-800 h-10 grid grid-cols-4">
          <TabsTrigger value="ldap" className="gap-1.5 text-xs data-[state=active]:bg-blue-600 data-[state=active]:text-white">
            <Network className="w-3.5 h-3.5" />
            LDAP Ayarları
          </TabsTrigger>
          <TabsTrigger value="sso" className="gap-1.5 text-xs data-[state=active]:bg-blue-600 data-[state=active]:text-white">
            <Shield className="w-3.5 h-3.5" />
            SSO Ayarları
          </TabsTrigger>
          <TabsTrigger value="mapping" className="gap-1.5 text-xs data-[state=active]:bg-blue-600 data-[state=active]:text-white">
            <Link2 className="w-3.5 h-3.5" />
            Eşleştirme
          </TabsTrigger>
          <TabsTrigger value="sync" className="gap-1.5 text-xs data-[state=active]:bg-blue-600 data-[state=active]:text-white">
            <RefreshCw className="w-3.5 h-3.5" />
            Senkronizasyon
          </TabsTrigger>
        </TabsList>

        {/* LDAP Settings Tab */}
        <TabsContent value="ldap" className="space-y-3 mt-4">
          <Card className="border-gray-200 dark:border-gray-700">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-sm font-semibold">LDAP Yapılandırması</CardTitle>
                  <CardDescription className="text-xs">
                    Active Directory / LDAP sunucu bağlantı ayarları
                  </CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <Switch checked={ldapEnabled} onCheckedChange={setLdapEnabled} />
                  <Label className="text-xs">LDAP Aktif</Label>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label className="text-xs">LDAP Sunucu *</Label>
                  <Input defaultValue={ldapConfig.server} className="h-8 text-xs" />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs">Port *</Label>
                  <Input defaultValue={ldapConfig.port} className="h-8 text-xs" />
                </div>
                <div className="col-span-2 space-y-1.5">
                  <Label className="text-xs">Base DN *</Label>
                  <Input defaultValue={ldapConfig.baseDN} className="h-8 text-xs" />
                </div>
                <div className="col-span-2 space-y-1.5">
                  <Label className="text-xs">Bind DN *</Label>
                  <Input defaultValue={ldapConfig.bindDN} className="h-8 text-xs" />
                </div>
                <div className="col-span-2 space-y-1.5">
                  <Label className="text-xs">Bind Password *</Label>
                  <div className="relative">
                    <Input
                      type={showPassword ? "text" : "password"}
                      defaultValue={ldapConfig.bindPassword}
                      className="h-8 text-xs pr-10"
                    />
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-0 top-0 h-8 w-8"
                    >
                      {showPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    </Button>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-gray-200 dark:border-gray-700">
                <h4 className="text-xs font-semibold mb-3">Arama Ayarları</h4>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <Label className="text-xs">Kullanıcı Arama Tabanı</Label>
                    <Input defaultValue={ldapConfig.userSearchBase} className="h-8 text-xs" />
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-xs">Grup Arama Tabanı</Label>
                    <Input defaultValue={ldapConfig.groupSearchBase} className="h-8 text-xs" />
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-xs">Kullanıcı Filtresi</Label>
                    <Input defaultValue={ldapConfig.userFilter} className="h-8 text-xs" />
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-xs">Grup Filtresi</Label>
                    <Input defaultValue={ldapConfig.groupFilter} className="h-8 text-xs" />
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-gray-200 dark:border-gray-700">
                <h4 className="text-xs font-semibold mb-3">Öznitelik Eşleştirme</h4>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <Label className="text-xs">Kullanıcı Adı Özniteliği</Label>
                    <Input defaultValue={ldapConfig.usernameAttribute} className="h-8 text-xs" />
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-xs">E-posta Özniteliği</Label>
                    <Input defaultValue={ldapConfig.emailAttribute} className="h-8 text-xs" />
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-xs">Görünen Ad Özniteliği</Label>
                    <Input defaultValue={ldapConfig.displayNameAttribute} className="h-8 text-xs" />
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-xs">Üye Özniteliği</Label>
                    <Input defaultValue={ldapConfig.memberAttribute} className="h-8 text-xs" />
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-gray-200 dark:border-gray-700">
                <h4 className="text-xs font-semibold mb-3">Güvenlik ve Performans</h4>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label className="text-xs">SSL Kullan</Label>
                    <Switch defaultChecked={ldapConfig.useSSL} />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label className="text-xs">TLS Kullan</Label>
                    <Switch defaultChecked={ldapConfig.useTLS} />
                  </div>
                  <div className="grid grid-cols-2 gap-3 mt-3">
                    <div className="space-y-1.5">
                      <Label className="text-xs">Zaman Aşımı (saniye)</Label>
                      <Input defaultValue={ldapConfig.timeout} type="number" className="h-8 text-xs" />
                    </div>
                    <div className="space-y-1.5">
                      <Label className="text-xs">Sayfa Boyutu</Label>
                      <Input defaultValue={ldapConfig.pageSize} type="number" className="h-8 text-xs" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-3">
                <Button variant="outline" onClick={handleTestConnection} className="h-8 text-xs">
                  <TestTube className="w-3.5 h-3.5 mr-1" />
                  Bağlantıyı Test Et
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* SSO Settings Tab */}
        <TabsContent value="sso" className="space-y-3 mt-4">
          <Card className="border-gray-200 dark:border-gray-700">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-sm font-semibold">SSO Yapılandırması</CardTitle>
                  <CardDescription className="text-xs">
                    Single Sign-On (SAML 2.0) ayarları
                  </CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <Switch checked={ssoEnabled} onCheckedChange={setSsoEnabled} />
                  <Label className="text-xs">SSO Aktif</Label>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-1.5">
                <Label className="text-xs">SSO Sağlayıcı</Label>
                <Select defaultValue="saml">
                  <SelectTrigger className="h-8 text-xs">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="saml">SAML 2.0</SelectItem>
                    <SelectItem value="oauth">OAuth 2.0</SelectItem>
                    <SelectItem value="oidc">OpenID Connect</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="col-span-2 space-y-1.5">
                  <Label className="text-xs">Entity ID *</Label>
                  <Input defaultValue={ssoConfig.entityId} className="h-8 text-xs" />
                </div>
                <div className="col-span-2 space-y-1.5">
                  <Label className="text-xs">SSO URL *</Label>
                  <Input defaultValue={ssoConfig.ssoUrl} className="h-8 text-xs" />
                </div>
                <div className="col-span-2 space-y-1.5">
                  <Label className="text-xs">SLO URL</Label>
                  <Input defaultValue={ssoConfig.sloUrl} className="h-8 text-xs" />
                </div>
              </div>

              <div className="space-y-1.5">
                <Label className="text-xs">X.509 Sertifikası *</Label>
                <Textarea
                  defaultValue={ssoConfig.certificate}
                  rows={4}
                  className="text-xs font-mono"
                />
              </div>

              <div className="pt-3 border-t border-gray-200 dark:border-gray-700">
                <h4 className="text-xs font-semibold mb-3">SAML Ayarları</h4>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label className="text-xs">İstekleri İmzala</Label>
                    <Switch defaultChecked={ssoConfig.signRequests} />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label className="text-xs">Assertion'ları Şifrele</Label>
                    <Switch defaultChecked={ssoConfig.encryptAssertions} />
                  </div>
                  <div className="space-y-1.5 mt-3">
                    <Label className="text-xs">Name ID Format</Label>
                    <Select defaultValue="email">
                      <SelectTrigger className="h-8 text-xs">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="email">Email Address</SelectItem>
                        <SelectItem value="persistent">Persistent</SelectItem>
                        <SelectItem value="transient">Transient</SelectItem>
                        <SelectItem value="unspecified">Unspecified</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-gray-200 dark:border-gray-700">
                <h4 className="text-xs font-semibold mb-3">Öznitelik Eşleştirme</h4>
                <div className="space-y-2">
                  {Object.entries(ssoConfig.attributeMapping).map(([key, value]) => (
                    <div key={key} className="grid grid-cols-2 gap-2">
                      <Input value={key} disabled className="h-8 text-xs bg-gray-50 dark:bg-gray-800" />
                      <Input defaultValue={value} className="h-8 text-xs" />
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Mapping Tab */}
        <TabsContent value="mapping" className="space-y-3 mt-4">
          <Card className="border-gray-200 dark:border-gray-700">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-sm font-semibold">Grup ve Rol Eşleştirme</CardTitle>
                  <CardDescription className="text-xs">
                    LDAP gruplarını sistem rolleri ve departmanlarıyla eşleştirin
                  </CardDescription>
                </div>
                <Button className="h-8 text-xs bg-gradient-to-r from-blue-600 to-indigo-600">
                  <Link2 className="w-3.5 h-3.5 mr-1" />
                  Yeni Eşleştirme
                </Button>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow className="bg-gray-50 dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800">
                    <TableHead className="font-semibold text-xs h-9">LDAP Grubu</TableHead>
                    <TableHead className="font-semibold text-xs h-9">Sistem Rolü</TableHead>
                    <TableHead className="font-semibold text-xs h-9">Departman</TableHead>
                    <TableHead className="font-semibold text-xs h-9">Otomatik Atama</TableHead>
                    <TableHead className="font-semibold text-xs h-9">Öncelik</TableHead>
                    <TableHead className="text-right font-semibold text-xs h-9">İşlemler</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mappingRules.map((rule) => (
                    <TableRow key={rule.id} className="hover:bg-gray-50 dark:hover:bg-gray-800">
                      <TableCell className="text-xs py-2 font-mono">{rule.ldapGroup}</TableCell>
                      <TableCell className="py-2">
                        <Badge variant="outline" className="text-xs">
                          {rule.systemRole}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-xs py-2">{rule.department}</TableCell>
                      <TableCell className="py-2">
                        <Switch checked={rule.autoAssign} />
                      </TableCell>
                      <TableCell className="text-xs py-2">{rule.priority}</TableCell>
                      <TableCell className="text-right py-2">
                        <div className="flex justify-end gap-1">
                          <Button variant="outline" size="sm" className="h-7 text-xs">
                            Düzenle
                          </Button>
                          <Button variant="outline" size="sm" className="h-7 text-xs text-red-600">
                            Sil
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

        {/* Sync Tab */}
        <TabsContent value="sync" className="space-y-3 mt-4">
          <Card className="border-gray-200 dark:border-gray-700">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-sm font-semibold">Senkronizasyon</CardTitle>
                  <CardDescription className="text-xs">
                    LDAP kullanıcı ve gruplarını sisteme senkronize edin
                  </CardDescription>
                </div>
                <Button onClick={handleSyncNow} className="h-8 text-xs bg-gradient-to-r from-blue-600 to-indigo-600">
                  <Play className="w-3.5 h-3.5 mr-1" />
                  Şimdi Senkronize Et
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Sync Stats */}
              <div className="grid grid-cols-4 gap-3">
                <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                  <p className="text-xs text-gray-600 dark:text-gray-400">Toplam Kullanıcı</p>
                  <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">{syncStats.totalUsers}</p>
                </div>
                <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                  <p className="text-xs text-gray-600 dark:text-gray-400">Senkronize</p>
                  <p className="text-2xl font-bold text-green-600 dark:text-green-400">{syncStats.syncedUsers}</p>
                </div>
                <div className="p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                  <p className="text-xs text-gray-600 dark:text-gray-400">Toplam Grup</p>
                  <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">{syncStats.totalGroups}</p>
                </div>
                <div className="p-3 bg-red-50 dark:bg-red-900/20 rounded-lg">
                  <p className="text-xs text-gray-600 dark:text-gray-400">Başarısız</p>
                  <p className="text-2xl font-bold text-red-600 dark:text-red-400">{syncStats.failedUsers}</p>
                </div>
              </div>

              {/* Sync History */}
              <div className="pt-3 border-t border-gray-200 dark:border-gray-700">
                <h4 className="text-xs font-semibold mb-3">Senkronizasyon Geçmişi</h4>
                <ScrollArea className="h-64">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-gray-50 dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800">
                        <TableHead className="font-semibold text-xs h-9">Zaman</TableHead>
                        <TableHead className="font-semibold text-xs h-9">Tür</TableHead>
                        <TableHead className="font-semibold text-xs h-9">Kullanıcı</TableHead>
                        <TableHead className="font-semibold text-xs h-9">Grup</TableHead>
                        <TableHead className="font-semibold text-xs h-9">Süre</TableHead>
                        <TableHead className="font-semibold text-xs h-9">Durum</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {syncHistory.map((sync) => (
                        <TableRow key={sync.id} className="hover:bg-gray-50 dark:hover:bg-gray-800">
                          <TableCell className="text-xs text-gray-600 dark:text-gray-400 py-2">
                            {sync.timestamp}
                          </TableCell>
                          <TableCell className="py-2">
                            <Badge variant="outline" className="text-xs">
                              {sync.type}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-xs py-2">{sync.users}</TableCell>
                          <TableCell className="text-xs py-2">{sync.groups}</TableCell>
                          <TableCell className="text-xs py-2">{sync.duration}</TableCell>
                          <TableCell className="py-2">
                            <div className="flex items-center gap-1">
                              {getStatusIcon(sync.status)}
                              <Badge className={`text-xs ${getStatusColor(sync.status)}`}>
                                {sync.status === "success" ? "Başarılı" : "Başarısız"}
                              </Badge>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </ScrollArea>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Test Connection Dialog */}
      <Dialog open={testDialogOpen} onOpenChange={setTestDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="text-base">Bağlantı Testi</DialogTitle>
            <DialogDescription className="text-xs">
              LDAP sunucusuna bağlantı test ediliyor...
            </DialogDescription>
          </DialogHeader>
          <div className="py-6">
            {isTestingConnection ? (
              <div className="flex flex-col items-center gap-3">
                <RefreshCw className="w-8 h-8 text-blue-600 animate-spin" />
                <p className="text-sm text-gray-600 dark:text-gray-400">Bağlantı kontrol ediliyor...</p>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-3">
                <CheckCircle2 className="w-12 h-12 text-green-600" />
                <p className="text-sm font-medium">Bağlantı Başarılı!</p>
                <div className="w-full space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Sunucu:</span>
                    <span className="font-medium">{ldapConfig.server}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Port:</span>
                    <span className="font-medium">{ldapConfig.port}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">SSL:</span>
                    <Badge className="text-xs bg-green-100 text-green-800">Aktif</Badge>
                  </div>
                </div>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>

      {/* Sync Progress Dialog */}
      <Dialog open={syncDialogOpen} onOpenChange={setSyncDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="text-base">Senkronizasyon</DialogTitle>
            <DialogDescription className="text-xs">
              Kullanıcılar ve gruplar senkronize ediliyor...
            </DialogDescription>
          </DialogHeader>
          <div className="py-6 space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>İlerleme</span>
                <span className="font-medium">{syncProgress}%</span>
              </div>
              <Progress value={syncProgress} className="h-2" />
            </div>
            {isSyncing ? (
              <div className="flex items-center gap-2 text-xs text-gray-600 dark:text-gray-400">
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>Senkronizasyon devam ediyor...</span>
              </div>
            ) : (
              <div className="flex items-center gap-2 text-xs text-green-600">
                <CheckCircle2 className="w-4 h-4" />
                <span>Senkronizasyon tamamlandı!</span>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}