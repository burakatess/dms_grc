import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Shield,
  Plus,
  Edit,
  Trash2,
  Users,
  Eye,
  Search,
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useToast } from "@/components/ui/use-toast";
import { RoleNames, RoleDescriptions, UserRole } from "@/types/grc";

interface RoleData {
  roleCode: UserRole;
  roleName: string;
  description: string;
  activeUsers: number;
  status: "Aktif" | "Pasif";
}

const RoleManagement = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState("");

  // Mock data
  const [roles] = useState<RoleData[]>([
    {
      roleCode: "AIC",
      roleName: RoleNames.AIC,
      description: RoleDescriptions.AIC,
      activeUsers: 8,
      status: "Aktif",
    },
    {
      roleCode: "RSK",
      roleName: RoleNames.RSK,
      description: RoleDescriptions.RSK,
      activeUsers: 3,
      status: "Aktif",
    },
    {
      roleCode: "MGR",
      roleName: RoleNames.MGR,
      description: RoleDescriptions.MGR,
      activeUsers: 14,
      status: "Aktif",
    },
    {
      roleCode: "EXE",
      roleName: RoleNames.EXE,
      description: RoleDescriptions.EXE,
      activeUsers: 4,
      status: "Aktif",
    },
    {
      roleCode: "ADM",
      roleName: RoleNames.ADM,
      description: RoleDescriptions.ADM,
      activeUsers: 2,
      status: "Aktif",
    },
  ]);

  const filteredRoles = roles.filter((role) =>
    role.roleName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    role.roleCode.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleCreateRole = () => {
    toast({
      title: "Yeni Rol",
      description: "Yeni rol oluşturma formu açılıyor...",
    });
  };

  const handleEditRole = (roleCode: string) => {
    toast({
      title: "Rol Düzenleme",
      description: `${roleCode} rolü düzenleniyor...`,
    });
  };

  const handleDeleteRole = (roleCode: string) => {
    toast({
      title: "Rol Silme",
      description: `${roleCode} rolü siliniyor...`,
      variant: "destructive",
    });
  };

  const handleViewPermissions = (roleCode: string) => {
    navigate(`/grc/admin/roles/${roleCode}/permissions`);
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-12">
      <div className="p-4 space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-lg font-bold text-gray-900">Rol Yönetimi</h1>
            <p className="text-xs text-gray-600 mt-0.5">
              Sistem rollerini ve yetkilerini yönetin
            </p>
          </div>
          <Button
            size="sm"
            className="h-8 text-xs bg-gradient-to-r from-blue-600 to-indigo-600"
            onClick={handleCreateRole}
          >
            <Plus className="w-3.5 h-3.5 mr-1" />
            Yeni Rol
          </Button>
        </div>

        {/* Search */}
        <Card className="border-gray-200">
          <CardContent className="p-4">
            <div className="relative">
              <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-gray-500" />
              <Input
                placeholder="Rol ara (ad, kod)..."
                className="pl-8 h-9 text-xs"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </CardContent>
        </Card>

        {/* Roles Table */}
        <Card className="border-gray-200">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-semibold flex items-center gap-2">
              <Shield className="w-4 h-4" />
              Roller
            </CardTitle>
            <CardDescription className="text-xs">
              {filteredRoles.length} rol gösteriliyor
            </CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="text-xs">Rol Adı</TableHead>
                    <TableHead className="text-xs">Kod</TableHead>
                    <TableHead className="text-xs">Açıklama</TableHead>
                    <TableHead className="text-xs">Aktif Kullanıcı</TableHead>
                    <TableHead className="text-xs">Durum</TableHead>
                    <TableHead className="text-xs text-right">İşlemler</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredRoles.map((role) => (
                    <TableRow key={role.roleCode} className="hover:bg-gray-50">
                      <TableCell className="text-xs font-medium">
                        {role.roleName}
                      </TableCell>
                      <TableCell className="text-xs font-mono text-gray-600">
                        {role.roleCode}
                      </TableCell>
                      <TableCell className="text-xs text-gray-600 max-w-xs truncate">
                        {role.description}
                      </TableCell>
                      <TableCell className="text-xs">
                        <div className="flex items-center gap-1">
                          <Users className="w-3 h-3 text-gray-500" />
                          {role.activeUsers}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={role.status === "Aktif" ? "default" : "secondary"}
                          className="text-[10px] h-5 px-2"
                        >
                          {role.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-1">
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-7 w-7 p-0"
                            onClick={() => handleViewPermissions(role.roleCode)}
                          >
                            <Eye className="w-3.5 h-3.5" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-7 w-7 p-0"
                            onClick={() => handleEditRole(role.roleCode)}
                          >
                            <Edit className="w-3.5 h-3.5" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-7 w-7 p-0 text-red-600 hover:text-red-700"
                            onClick={() => handleDeleteRole(role.roleCode)}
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

export default RoleManagement;
