import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Users,
  Plus,
  Edit,
  Trash2,
  RefreshCw,
  Search,
  Building2,
  Mail,
  Calendar,
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useToast } from "@/components/ui/use-toast";
import { User, UserRole, RoleNames } from "@/types/grc";

const UserManagement = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState<string>("all");

  // Mock data
  const [users] = useState<User[]>([
    {
      UserID: 1,
      FullName: "Ahmet Yılmaz",
      Email: "ahmet.yilmaz@company.com",
      Role: "AIC",
      DepartmentID: 1,
      IsActive: true,
      CreatedDate: new Date("2024-01-15"),
    },
    {
      UserID: 2,
      FullName: "Zeynep Arslan",
      Email: "zeynep.arslan@company.com",
      Role: "AIC",
      DepartmentID: 1,
      IsActive: true,
      CreatedDate: new Date("2024-02-10"),
    },
    {
      UserID: 3,
      FullName: "Ayşe Demir",
      Email: "ayse.demir@company.com",
      Role: "MGR",
      DepartmentID: 2,
      IsActive: true,
      CreatedDate: new Date("2024-03-05"),
    },
    {
      UserID: 4,
      FullName: "Mehmet Kaya",
      Email: "mehmet.kaya@company.com",
      Role: "AIC",
      DepartmentID: 3,
      IsActive: true,
      CreatedDate: new Date("2024-01-20"),
    },
    {
      UserID: 5,
      FullName: "Can Özdemir",
      Email: "can.ozdemir@company.com",
      Role: "RSK",
      DepartmentID: 4,
      IsActive: true,
      CreatedDate: new Date("2024-02-15"),
    },
  ]);

  const departments = [
    { DeptID: 1, DeptName: "BT Güvenlik" },
    { DeptID: 2, DeptName: "Altyapı" },
    { DeptID: 3, DeptName: "Uygulama Geliştirme" },
    { DeptID: 4, DeptName: "Hukuk ve Uyum" },
  ];

  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user.FullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.Email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRole = roleFilter === "all" || user.Role === roleFilter;
    return matchesSearch && matchesRole;
  });

  const handleCreateUser = () => {
    toast({
      title: "Yeni Kullanıcı",
      description: "Yeni kullanıcı oluşturma formu açılıyor...",
    });
  };

  const handleEditUser = (userId: number) => {
    toast({
      title: "Kullanıcı Düzenleme",
      description: `Kullanıcı #${userId} düzenleniyor...`,
    });
  };

  const handleChangeRole = (userId: number) => {
    toast({
      title: "Rol Değiştirme",
      description: `Kullanıcı #${userId} için rol değiştirme formu açılıyor...`,
    });
  };

  const handleViewPermissions = (userId: number) => {
    navigate(`/grc/admin/users/${userId}/permissions`);
  };

  const handleDeactivateUser = (userId: number) => {
    toast({
      title: "Kullanıcı Devre Dışı",
      description: `Kullanıcı #${userId} devre dışı bırakılıyor...`,
      variant: "destructive",
    });
  };

  const getDepartmentName = (deptId: number) => {
    return departments.find((d) => d.DeptID === deptId)?.DeptName || "Bilinmiyor";
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-12">
      <div className="p-4 space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-lg font-bold text-gray-900">Kullanıcı Yönetimi</h1>
            <p className="text-xs text-gray-600 mt-0.5">
              Sistem kullanıcılarını ve rollerini yönetin
            </p>
          </div>
          <Button
            size="sm"
            className="h-8 text-xs bg-gradient-to-r from-blue-600 to-indigo-600"
            onClick={handleCreateUser}
          >
            <Plus className="w-3.5 h-3.5 mr-1" />
            Yeni Kullanıcı
          </Button>
        </div>

        {/* Filters */}
        <Card className="border-gray-200">
          <CardContent className="p-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className="relative">
                <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-gray-500" />
                <Input
                  placeholder="Kullanıcı ara (ad, e-posta)..."
                  className="pl-8 h-9 text-xs"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <Select value={roleFilter} onValueChange={setRoleFilter}>
                <SelectTrigger className="h-9 text-xs">
                  <SelectValue placeholder="Rol" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tüm Roller</SelectItem>
                  <SelectItem value="AIC">AuditControl Uzmanı</SelectItem>
                  <SelectItem value="RSK">Risk Yöneticisi</SelectItem>
                  <SelectItem value="MGR">Birim Yöneticisi</SelectItem>
                  <SelectItem value="EXE">Üst Yönetim</SelectItem>
                  <SelectItem value="ADM">Sistem Yöneticisi</SelectItem>
                </SelectContent>
              </Select>
              <Button
                variant="outline"
                size="sm"
                className="h-9 text-xs"
                onClick={() => {
                  setSearchQuery("");
                  setRoleFilter("all");
                }}
              >
                <RefreshCw className="w-3.5 h-3.5 mr-1" />
                Filtreleri Temizle
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Users Table */}
        <Card className="border-gray-200">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-semibold flex items-center gap-2">
              <Users className="w-4 h-4" />
              Kullanıcılar
            </CardTitle>
            <CardDescription className="text-xs">
              {filteredUsers.length} kullanıcı gösteriliyor
            </CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="text-xs">Ad Soyad</TableHead>
                    <TableHead className="text-xs">E-posta</TableHead>
                    <TableHead className="text-xs">Rol</TableHead>
                    <TableHead className="text-xs">Birim</TableHead>
                    <TableHead className="text-xs">Durum</TableHead>
                    <TableHead className="text-xs">Kayıt Tarihi</TableHead>
                    <TableHead className="text-xs text-right">İşlemler</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredUsers.map((user) => (
                    <TableRow key={user.UserID} className="hover:bg-gray-50">
                      <TableCell className="text-xs font-medium">
                        {user.FullName}
                      </TableCell>
                      <TableCell className="text-xs">
                        <div className="flex items-center gap-1">
                          <Mail className="w-3 h-3 text-gray-500" />
                          {user.Email}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className="text-[10px] h-5 px-2">
                          {RoleNames[user.Role]}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-xs">
                        <div className="flex items-center gap-1">
                          <Building2 className="w-3 h-3 text-gray-500" />
                          {getDepartmentName(user.DepartmentID)}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={user.IsActive ? "default" : "secondary"}
                          className="text-[10px] h-5 px-2"
                        >
                          {user.IsActive ? "Aktif" : "Pasif"}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-xs">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-3 h-3 text-gray-500" />
                          {new Date(user.CreatedDate).toLocaleDateString("tr-TR")}
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-1">
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-7 px-2 text-xs"
                            onClick={() => handleViewPermissions(user.UserID)}
                          >
                            Yetkiler
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-7 px-2 text-xs"
                            onClick={() => handleChangeRole(user.UserID)}
                          >
                            Rol
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-7 w-7 p-0"
                            onClick={() => handleEditUser(user.UserID)}
                          >
                            <Edit className="w-3.5 h-3.5" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-7 w-7 p-0 text-red-600 hover:text-red-700"
                            onClick={() => handleDeactivateUser(user.UserID)}
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default UserManagement;
