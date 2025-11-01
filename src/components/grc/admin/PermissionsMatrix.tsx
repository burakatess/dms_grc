import { useState } from "react";
import {
  Grid3x3,
  Save,
  RotateCcw,
  Download,
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useToast } from "@/components/ui/use-toast";
import { UserRole, RoleNames } from "@/types/grc";

interface PermissionRow {
  module: string;
  action: string;
  AIC: boolean;
  RSK: boolean;
  MGR: boolean;
  EXE: boolean;
  ADM: boolean;
}

const PermissionsMatrix = () => {
  const { toast } = useToast();

  // Mock data - Yetki matrisi
  const [permissions, setPermissions] = useState<PermissionRow[]>([
    {
      module: "AuditControl",
      action: "Görüntüle",
      AIC: true,
      RSK: true,
      MGR: true,
      EXE: true,
      ADM: true,
    },
    {
      module: "AuditControl",
      action: "Oluştur",
      AIC: true,
      RSK: false,
      MGR: false,
      EXE: false,
      ADM: true,
    },
    {
      module: "AuditControl",
      action: "Düzenle",
      AIC: true,
      RSK: false,
      MGR: false,
      EXE: false,
      ADM: true,
    },
    {
      module: "AuditControl",
      action: "Onayla",
      AIC: true,
      RSK: false,
      MGR: false,
      EXE: true,
      ADM: true,
    },
    {
      module: "Findings",
      action: "Oluştur",
      AIC: true,
      RSK: false,
      MGR: false,
      EXE: false,
      ADM: true,
    },
    {
      module: "Findings",
      action: "Düzenle",
      AIC: true,
      RSK: false,
      MGR: false,
      EXE: false,
      ADM: true,
    },
    {
      module: "Findings",
      action: "Görüntüle",
      AIC: true,
      RSK: true,
      MGR: true,
      EXE: true,
      ADM: true,
    },
    {
      module: "ActionPlans",
      action: "Oluştur",
      AIC: false,
      RSK: false,
      MGR: true,
      EXE: false,
      ADM: true,
    },
    {
      module: "ActionPlans",
      action: "Güncelle",
      AIC: false,
      RSK: false,
      MGR: true,
      EXE: false,
      ADM: true,
    },
    {
      module: "ActionPlans",
      action: "Görüntüle",
      AIC: true,
      RSK: true,
      MGR: true,
      EXE: true,
      ADM: true,
    },
    {
      module: "Risks",
      action: "Oluştur",
      AIC: false,
      RSK: true,
      MGR: false,
      EXE: false,
      ADM: true,
    },
    {
      module: "Risks",
      action: "Skor Güncelle",
      AIC: false,
      RSK: true,
      MGR: false,
      EXE: false,
      ADM: true,
    },
    {
      module: "Reports",
      action: "Görüntüle",
      AIC: true,
      RSK: true,
      MGR: true,
      EXE: true,
      ADM: true,
    },
    {
      module: "Admin Panel",
      action: "Erişim",
      AIC: false,
      RSK: false,
      MGR: false,
      EXE: false,
      ADM: true,
    },
  ]);

  const roles: UserRole[] = ["AIC", "RSK", "MGR", "EXE", "ADM"];

  const handleTogglePermission = (index: number, role: UserRole) => {
    const newPermissions = [...permissions];
    newPermissions[index][role] = !newPermissions[index][role];
    setPermissions(newPermissions);
  };

  const handleSave = () => {
    toast({
      title: "Yetkiler Kaydediliyor",
      description: "Yetki değişiklikleri veritabanına kaydediliyor...",
    });
    setTimeout(() => {
      toast({
        title: "Yetkiler Kaydedildi",
        description: "Tüm değişiklikler başarıyla kaydedildi.",
      });
    }, 1500);
  };

  const handleReset = () => {
    toast({
      title: "Varsayılana Dönülüyor",
      description: "Sistem varsayılan yetkilere dönülüyor...",
      variant: "destructive",
    });
  };

  const handleExport = () => {
    toast({
      title: "JSON Export",
      description: "Yetki matrisi JSON formatında indiriliyor...",
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-12">
      <div className="p-4 space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-lg font-bold text-gray-900">Yetki Haritası</h1>
            <p className="text-xs text-gray-600 mt-0.5">
              Rol bazlı modül erişim yetkilerini yönetin
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              className="h-8 text-xs"
              onClick={handleExport}
            >
              <Download className="w-3.5 h-3.5 mr-1" />
              Export JSON
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="h-8 text-xs"
              onClick={handleReset}
            >
              <RotateCcw className="w-3.5 h-3.5 mr-1" />
              Varsayılana Dön
            </Button>
            <Button
              size="sm"
              className="h-8 text-xs bg-gradient-to-r from-green-600 to-emerald-600"
              onClick={handleSave}
            >
              <Save className="w-3.5 h-3.5 mr-1" />
              Kaydet
            </Button>
          </div>
        </div>

        {/* Permissions Matrix */}
        <Card className="border-gray-200">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-semibold flex items-center gap-2">
              <Grid3x3 className="w-4 h-4" />
              Yetki Matrisi
            </CardTitle>
            <CardDescription className="text-xs">
              Modül ve aksiyon bazlı rol yetkileri
            </CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="text-xs w-32">Modül</TableHead>
                    <TableHead className="text-xs w-32">İşlem</TableHead>
                    {roles.map((role) => (
                      <TableHead key={role} className="text-xs text-center w-24">
                        <div className="flex flex-col items-center gap-1">
                          <span className="font-mono">{role}</span>
                          <Badge variant="outline" className="text-[9px] h-4 px-1">
                            {RoleNames[role].split(" ")[0]}
                          </Badge>
                        </div>
                      </TableHead>
                    ))}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {permissions.map((permission, index) => (
                    <TableRow key={index} className="hover:bg-gray-50">
                      <TableCell className="text-xs font-medium">
                        {permission.module}
                      </TableCell>
                      <TableCell className="text-xs text-gray-600">
                        {permission.action}
                      </TableCell>
                      {roles.map((role) => (
                        <TableCell key={role} className="text-center">
                          <div className="flex justify-center">
                            <Switch
                              checked={permission[role]}
                              onCheckedChange={() => handleTogglePermission(index, role)}
                            />
                          </div>
                        </TableCell>
                      ))}
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        {/* Info Card */}
        <Card className="border-blue-200 bg-blue-50">
          <CardContent className="p-4">
            <div className="flex items-start gap-3">
              <div className="bg-blue-500 p-2 rounded">
                <Grid3x3 className="w-4 h-4 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="text-sm font-semibold text-blue-900 mb-1">
                  Yetki Yönetimi Bilgilendirmesi
                </h3>
                <p className="text-xs text-blue-800">
                  • Yetki değişiklikleri tüm aktif kullanıcılar için anında geçerli olur
                  <br />
                  • Tüm değişiklikler AuditTrail tablosuna kaydedilir
                  <br />
                  • Kritik yetkiler (Silme, Arşivleme) sadece ADM rolüne tanımlanmalıdır
                  <br />
                  • Değişiklikler kaydedilmeden önce "Varsayılana Dön" ile geri alınabilir
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default PermissionsMatrix;
