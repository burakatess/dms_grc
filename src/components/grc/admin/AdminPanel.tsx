import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Settings,
  Shield,
  Users,
  Grid3x3,
  GitBranch,
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import RoleManagement from "./RoleManagement";
import UserManagement from "./UserManagement";
import PermissionsMatrix from "./PermissionsMatrix";
import WorkflowTransitions from "./WorkflowTransitions";

const AdminPanel = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50 pt-12">
      <div className="p-4 space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-lg font-bold text-gray-900">Yetkilendirme Yönetimi</h1>
            <p className="text-xs text-gray-600 mt-0.5">
              Rol, kullanıcı ve yetki yönetimi paneli
            </p>
          </div>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="roles" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="roles" className="text-xs">
              <Shield className="w-3.5 h-3.5 mr-1" />
              Roller
            </TabsTrigger>
            <TabsTrigger value="users" className="text-xs">
              <Users className="w-3.5 h-3.5 mr-1" />
              Kullanıcılar
            </TabsTrigger>
            <TabsTrigger value="permissions" className="text-xs">
              <Grid3x3 className="w-3.5 h-3.5 mr-1" />
              Yetki Haritası
            </TabsTrigger>
            <TabsTrigger value="workflow" className="text-xs">
              <GitBranch className="w-3.5 h-3.5 mr-1" />
              Workflow İzinleri
            </TabsTrigger>
          </TabsList>

          <TabsContent value="roles" className="mt-4">
            <RoleManagement />
          </TabsContent>

          <TabsContent value="users" className="mt-4">
            <UserManagement />
          </TabsContent>

          <TabsContent value="permissions" className="mt-4">
            <PermissionsMatrix />
          </TabsContent>

          <TabsContent value="workflow" className="mt-4">
            <WorkflowTransitions />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default AdminPanel;
