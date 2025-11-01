import React, { useState } from "react";
import { MainLayout } from "@/components/layout/MainLayout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  GitBranch,
  Plus,
  Play,
  Pause,
  Edit,
  Trash2,
  Copy,
  Clock,
  Users,
  CheckCircle2,
  XCircle,
  AlertCircle,
  ArrowRight,
  Settings,
} from "lucide-react";
import { useToast } from "@/components/ui/use-toast";

const WorkflowDesigner = () => {
  const { toast } = useToast();
  const [createDialogOpen, setCreateDialogOpen] = useState(false);

  const workflows = [
    {
      id: "1",
      name: "Doküman Onay Süreci",
      description: "Standart doküman onay iş akışı",
      status: "active",
      steps: 4,
      avgDuration: "2.5 gün",
      completionRate: 94,
      activeInstances: 12,
      totalCompleted: 156,
    },
    {
      id: "2",
      name: "Sözleşme İmza Süreci",
      description: "Çoklu imza gerektiren sözleşme akışı",
      status: "active",
      steps: 6,
      avgDuration: "5 gün",
      completionRate: 88,
      activeInstances: 8,
      totalCompleted: 89,
    },
    {
      id: "3",
      name: "Fatura Onay Süreci",
      description: "Mali onay ve ödeme süreci",
      status: "paused",
      steps: 5,
      avgDuration: "3 gün",
      completionRate: 96,
      activeInstances: 0,
      totalCompleted: 234,
    },
  ];

  const workflowTemplates = [
    {
      id: "t1",
      name: "Basit Onay",
      description: "Tek kişi onayı",
      steps: ["Başlat", "Onay", "Tamamla"],
    },
    {
      id: "t2",
      name: "Çoklu Onay",
      description: "Sıralı çoklu onay",
      steps: ["Başlat", "1. Onay", "2. Onay", "3. Onay", "Tamamla"],
    },
    {
      id: "t3",
      name: "Paralel Onay",
      description: "Eş zamanlı onay",
      steps: ["Başlat", "Paralel Onaylar", "Birleştir", "Tamamla"],
    },
    {
      id: "t4",
      name: "Koşullu Akış",
      description: "Koşula göre yönlendirme",
      steps: ["Başlat", "Kontrol", "Yol A / Yol B", "Tamamla"],
    },
  ];

  const recentActivity = [
    {
      id: "1",
      workflow: "Doküman Onay Süreci",
      document: "Bilgi Güvenliği Politikası",
      action: "Onaylandı",
      user: "Ayşe Yılmaz",
      time: "10 dakika önce",
      status: "success",
    },
    {
      id: "2",
      workflow: "Sözleşme İmza Süreci",
      document: "Tedarikçi Sözleşmesi",
      action: "İmza Bekleniyor",
      user: "Mehmet Demir",
      time: "1 saat önce",
      status: "pending",
    },
    {
      id: "3",
      workflow: "Fatura Onay Süreci",
      document: "Ocak Ayı Faturaları",
      action: "Reddedildi",
      user: "Can Öztürk",
      time: "3 saat önce",
      status: "rejected",
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800";
      case "paused":
        return "bg-yellow-100 text-yellow-800";
      case "inactive":
        return "bg-gray-100 text-gray-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "active":
        return "Aktif";
      case "paused":
        return "Duraklatıldı";
      case "inactive":
        return "Pasif";
      default:
        return status;
    }
  };

  const getActivityStatusIcon = (status: string) => {
    switch (status) {
      case "success":
        return <CheckCircle2 className="w-4 h-4 text-green-600" />;
      case "pending":
        return <Clock className="w-4 h-4 text-orange-600" />;
      case "rejected":
        return <XCircle className="w-4 h-4 text-red-600" />;
      default:
        return <AlertCircle className="w-4 h-4 text-gray-600" />;
    }
  };

  const handleCreateWorkflow = () => {
    setCreateDialogOpen(false);
    toast({
      title: "İş Akışı Oluşturuldu",
      description: "Yeni iş akışı başarıyla oluşturuldu.",
    });
  };

  const handleEditWorkflow = (id: string) => {
    toast({
      title: "İş Akışı Düzenleniyor",
      description: "İş akışı tasarımcısı açılıyor...",
    });
  };

  const handleToggleWorkflow = (id: string, currentStatus: string) => {
    const newStatus = currentStatus === "active" ? "paused" : "active";
    toast({
      title: newStatus === "active" ? "İş Akışı Başlatıldı" : "İş Akışı Duraklatıldı",
      description: `İş akışı ${newStatus === "active" ? "aktif" : "duraklatıldı"}.`,
    });
  };

  const handleDuplicateWorkflow = (id: string) => {
    toast({
      title: "İş Akışı Kopyalandı",
      description: "İş akışının kopyası oluşturuldu.",
    });
  };

  const handleDeleteWorkflow = (id: string) => {
    toast({
      title: "İş Akışı Silindi",
      description: "İş akışı başarıyla silindi.",
      variant: "destructive",
    });
  };

  return (
    <MainLayout>
      <div className="p-4 space-y-4 bg-gray-50 dark:bg-gray-900">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-lg font-bold text-gray-900 dark:text-gray-100">İş Akışı Tasarımcısı</h1>
            <p className="text-xs text-gray-600 dark:text-gray-400 mt-0.5">
              BPMN 2.0 uyumlu iş akışları oluşturun ve yönetin
            </p>
          </div>
          <Dialog open={createDialogOpen} onOpenChange={setCreateDialogOpen}>
            <DialogTrigger asChild>
              <Button className="gap-2 h-8 text-xs bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700">
                <Plus className="w-3.5 h-3.5" />
                Yeni İş Akışı
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[600px]">
              <DialogHeader>
                <DialogTitle className="text-base">Yeni İş Akışı Oluştur</DialogTitle>
                <DialogDescription className="text-xs">
                  Sıfırdan veya şablondan yeni bir iş akışı oluşturun
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-3">
                <div className="space-y-1.5">
                  <Label htmlFor="workflow-name" className="text-xs">İş Akışı Adı</Label>
                  <Input id="workflow-name" placeholder="Örn: Doküman Onay Süreci" className="h-8 text-xs" />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="workflow-desc" className="text-xs">Açıklama</Label>
                  <Textarea id="workflow-desc" placeholder="İş akışının amacını açıklayın" rows={2} className="text-xs" />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs">Şablon Seç (Opsiyonel)</Label>
                  <div className="grid grid-cols-2 gap-2">
                    {workflowTemplates.map((template) => (
                      <Card key={template.id} className="cursor-pointer hover:border-blue-500 transition-colors">
                        <CardContent className="p-3">
                          <h4 className="text-xs font-semibold mb-1">{template.name}</h4>
                          <p className="text-[10px] text-gray-600 dark:text-gray-400 mb-2">{template.description}</p>
                          <div className="flex items-center gap-1 text-[10px] text-gray-500">
                            <GitBranch className="w-3 h-3" />
                            {template.steps.length} adım
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              </div>
              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setCreateDialogOpen(false)} className="h-8 text-xs">
                  İptal
                </Button>
                <Button onClick={handleCreateWorkflow} className="h-8 text-xs bg-gradient-to-r from-blue-600 to-indigo-600">
                  Oluştur
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="border-gray-200 dark:border-gray-700">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-gray-600 dark:text-gray-400">Toplam İş Akışı</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-gray-100 mt-1">{workflows.length}</p>
                </div>
                <div className="w-10 h-10 bg-blue-50 dark:bg-blue-900/20 rounded-lg flex items-center justify-center">
                  <GitBranch className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-gray-200 dark:border-gray-700">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-gray-600 dark:text-gray-400">Aktif Süreçler</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-gray-100 mt-1">
                    {workflows.reduce((sum, w) => sum + w.activeInstances, 0)}
                  </p>
                </div>
                <div className="w-10 h-10 bg-green-50 dark:bg-green-900/20 rounded-lg flex items-center justify-center">
                  <Play className="w-5 h-5 text-green-600 dark:text-green-400" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-gray-200 dark:border-gray-700">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-gray-600 dark:text-gray-400">Tamamlanan</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-gray-100 mt-1">
                    {workflows.reduce((sum, w) => sum + w.totalCompleted, 0)}
                  </p>
                </div>
                <div className="w-10 h-10 bg-purple-50 dark:bg-purple-900/20 rounded-lg flex items-center justify-center">
                  <CheckCircle2 className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-gray-200 dark:border-gray-700">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-gray-600 dark:text-gray-400">Ort. Tamamlanma</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-gray-100 mt-1">
                    {Math.round(workflows.reduce((sum, w) => sum + w.completionRate, 0) / workflows.length)}%
                  </p>
                </div>
                <div className="w-10 h-10 bg-orange-50 dark:bg-orange-900/20 rounded-lg flex items-center justify-center">
                  <Clock className="w-5 h-5 text-orange-600 dark:text-orange-400" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Workflows List */}
          <div className="lg:col-span-2 space-y-3">
            <h2 className="text-sm font-semibold text-gray-900 dark:text-gray-100">İş Akışları</h2>
            {workflows.map((workflow) => (
              <Card key={workflow.id} className="border-gray-200 dark:border-gray-700 hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100">{workflow.name}</h3>
                        <Badge className={`text-[10px] h-4 px-1.5 ${getStatusColor(workflow.status)}`}>
                          {getStatusText(workflow.status)}
                        </Badge>
                      </div>
                      <p className="text-xs text-gray-600 dark:text-gray-400">{workflow.description}</p>
                    </div>
                    <div className="flex items-center gap-1">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleToggleWorkflow(workflow.id, workflow.status)}
                        className="h-7 w-7 p-0"
                      >
                        {workflow.status === "active" ? (
                          <Pause className="w-3.5 h-3.5" />
                        ) : (
                          <Play className="w-3.5 h-3.5" />
                        )}
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleEditWorkflow(workflow.id)}
                        className="h-7 w-7 p-0"
                      >
                        <Edit className="w-3.5 h-3.5" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDuplicateWorkflow(workflow.id)}
                        className="h-7 w-7 p-0"
                      >
                        <Copy className="w-3.5 h-3.5" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDeleteWorkflow(workflow.id)}
                        className="h-7 w-7 p-0 text-red-600 hover:text-red-700"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </Button>
                    </div>
                  </div>

                  <div className="grid grid-cols-4 gap-3">
                    <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-2">
                      <p className="text-[10px] text-gray-600 dark:text-gray-400">Adım Sayısı</p>
                      <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">{workflow.steps}</p>
                    </div>
                    <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-2">
                      <p className="text-[10px] text-gray-600 dark:text-gray-400">Ort. Süre</p>
                      <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">{workflow.avgDuration}</p>
                    </div>
                    <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-2">
                      <p className="text-[10px] text-gray-600 dark:text-gray-400">Aktif</p>
                      <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">{workflow.activeInstances}</p>
                    </div>
                    <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-2">
                      <p className="text-[10px] text-gray-600 dark:text-gray-400">Başarı</p>
                      <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">{workflow.completionRate}%</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Recent Activity */}
          <div className="space-y-3">
            <h2 className="text-sm font-semibold text-gray-900 dark:text-gray-100">Son Aktiviteler</h2>
            <Card className="border-gray-200 dark:border-gray-700">
              <CardContent className="p-3">
                <div className="space-y-3">
                  {recentActivity.map((activity) => (
                    <div key={activity.id} className="flex gap-2 pb-3 border-b border-gray-200 dark:border-gray-700 last:border-0 last:pb-0">
                      <div className="flex-shrink-0 mt-0.5">
                        {getActivityStatusIcon(activity.status)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-medium text-gray-900 dark:text-gray-100 truncate">
                          {activity.document}
                        </p>
                        <p className="text-[10px] text-gray-600 dark:text-gray-400 truncate">
                          {activity.workflow}
                        </p>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge variant="outline" className="text-[10px] h-4 px-1.5">
                            {activity.action}
                          </Badge>
                          <span className="text-[10px] text-gray-500 dark:text-gray-500">{activity.time}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Workflow Templates */}
            <h2 className="text-sm font-semibold text-gray-900 dark:text-gray-100 mt-4">Hızlı Şablonlar</h2>
            <div className="space-y-2">
              {workflowTemplates.map((template) => (
                <Card key={template.id} className="border-gray-200 dark:border-gray-700 cursor-pointer hover:border-blue-500 transition-colors">
                  <CardContent className="p-3">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <h4 className="text-xs font-semibold text-gray-900 dark:text-gray-100">{template.name}</h4>
                        <p className="text-[10px] text-gray-600 dark:text-gray-400">{template.description}</p>
                      </div>
                      <ArrowRight className="w-4 h-4 text-gray-400" />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default WorkflowDesigner;
