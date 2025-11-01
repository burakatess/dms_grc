import React, { useState } from "react";
import { MainLayout } from "@/components/layout/MainLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  CheckCircle2,
  XCircle,
  Clock,
  User,
  FileText,
  AlertCircle,
} from "lucide-react";
import { useToast } from "@/components/ui/use-toast";
import { useNavigate } from "react-router-dom";

const WorkflowApprovals = () => {
  const [selectedApproval, setSelectedApproval] = useState<any>(null);
  const [reviewDialogOpen, setReviewDialogOpen] = useState(false);
  const [reviewComment, setReviewComment] = useState("");
  const { toast } = useToast();
  const navigate = useNavigate();

  const pendingApprovals = [
    {
      id: "1",
      title: "2024 4. Çeyrek Mali Raporu",
      type: "Mali",
      submittedBy: "Ayşe Yılmaz",
      submittedDate: "12.01.2024",
      dueDate: "15.01.2024",
      priority: "high",
      sla: 85,
      description: "2024 4. çeyrek için kapsamlı mali rapor",
      workflow: [
        { step: "Finans Müdürü", status: "approved", user: "Ayşe Yılmaz", date: "12.01.2024" },
        { step: "Mali İşler Müdürü İncelemesi", status: "pending", user: "Ahmet Yıldız", date: null },
        { step: "Yönetim Kurulu Onayı", status: "waiting", user: "Yönetim Kurulu Üyeleri", date: null },
      ],
    },
    {
      id: "2",
      title: "Çalışan El Kitabı Güncelleme v3.2",
      type: "Politika",
      submittedBy: "Mehmet Demir",
      submittedDate: "13.01.2024",
      dueDate: "18.01.2024",
      priority: "medium",
      sla: 60,
      description: "Yeni politikalarla güncellenmiş çalışan el kitabı",
      workflow: [
        { step: "İK Müdürü", status: "approved", user: "Mehmet Demir", date: "13.01.2024" },
        { step: "Hukuk İncelemesi", status: "pending", user: "Ahmet Yıldız", date: null },
        { step: "Yönetici Onayı", status: "waiting", user: "CEO", date: null },
      ],
    },
    {
      id: "3",
      title: "Veri Gizliliği Uyumluluk Denetimi",
      type: "Uyumluluk",
      submittedBy: "Zeynep Kaya",
      submittedDate: "13.01.2024",
      dueDate: "20.01.2024",
      priority: "high",
      sla: 92,
      description: "Yıllık veri gizliliği uyumluluk denetim raporu",
      workflow: [
        { step: "Uyumluluk Sorumlusu", status: "approved", user: "Zeynep Kaya", date: "13.01.2024" },
        { step: "Güvenlik İncelemesi", status: "pending", user: "Ahmet Yıldız", date: null },
        { step: "Yönetici İmzası", status: "waiting", user: "CEO", date: null },
      ],
    },
  ];

  const approvedDocuments = [
    {
      id: "4",
      title: "2024 Pazarlama Stratejisi",
      type: "Pazarlama",
      approvedBy: "Ahmet Yıldız",
      approvedDate: "10.01.2024",
      submittedBy: "Elif Şahin",
    },
    {
      id: "5",
      title: "Tedarikçi Sözleşmesi - TechCorp",
      type: "Hukuki",
      approvedBy: "Ahmet Yıldız",
      approvedDate: "08.01.2024",
      submittedBy: "Can Öztürk",
    },
  ];

  const rejectedDocuments = [
    {
      id: "6",
      title: "1. Çeyrek Bütçe Teklifi",
      type: "Mali",
      rejectedBy: "Ahmet Yıldız",
      rejectedDate: "09.01.2024",
      reason: "Gider dökümünün daha detaylı olması gerekiyor",
      submittedBy: "Ayşe Yılmaz",
    },
  ];

  const handleReview = (approval: any, action: "approve" | "reject") => {
    setSelectedApproval({ ...approval, action });
    setReviewDialogOpen(true);
  };

  const submitReview = () => {
    if (selectedApproval?.action === "reject" && !reviewComment.trim()) {
      toast({
        title: "Yorum Gerekli",
        description: "Lütfen red sebebini belirtin.",
        variant: "destructive",
      });
      return;
    }

    const actionText = selectedApproval?.action === "approve" ? "onaylandı" : "reddedildi";
    toast({
      title: selectedApproval?.action === "approve" ? "Doküman Onaylandı" : "Doküman Reddedildi",
      description: `${selectedApproval?.title} başarıyla ${actionText}.`,
      variant: selectedApproval?.action === "approve" ? "default" : "destructive",
    });
    setReviewDialogOpen(false);
    setReviewComment("");
    setSelectedApproval(null);
  };

  const handleViewDocument = (docId: string) => {
    navigate(`/documents/${docId}`);
  };

  return (
    <MainLayout>
      <div className="p-4 space-y-4 bg-gray-50">
        <div>
          <h1 className="text-lg font-bold text-gray-900">İş Akışı Onayları</h1>
          <p className="text-xs text-gray-600 mt-0.5">Bekleyen dokümanları inceleyin ve onaylayın</p>
        </div>

        <Tabs defaultValue="pending" className="w-full">
          <TabsList className="bg-gray-100 h-9">
            <TabsTrigger value="pending" className="gap-2 text-xs data-[state=active]:bg-blue-600 data-[state=active]:text-white">
              <Clock className="w-3.5 h-3.5" />
              Bekleyen ({pendingApprovals.length})
            </TabsTrigger>
            <TabsTrigger value="approved" className="gap-2 text-xs data-[state=active]:bg-blue-600 data-[state=active]:text-white">
              <CheckCircle2 className="w-3.5 h-3.5" />
              Onaylanan ({approvedDocuments.length})
            </TabsTrigger>
            <TabsTrigger value="rejected" className="gap-2 text-xs data-[state=active]:bg-blue-600 data-[state=active]:text-white">
              <XCircle className="w-3.5 h-3.5" />
              Reddedilen ({rejectedDocuments.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="pending" className="space-y-3 mt-4">
            {pendingApprovals.map((approval) => (
              <Card key={approval.id} className="hover:shadow-md transition-shadow border-gray-200">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1.5">
                        <h3 className="text-sm font-semibold">{approval.title}</h3>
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
                        <Badge variant="outline" className="text-[10px] h-4 px-1.5 border-gray-300">{approval.type}</Badge>
                      </div>
                      <p className="text-xs text-gray-600 mb-3">{approval.description}</p>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-3">
                        <div className="flex items-center gap-1.5 text-xs">
                          <User className="w-3.5 h-3.5 text-gray-400" />
                          <span className="text-gray-600">Gönderen:</span>
                          <span className="font-medium">{approval.submittedBy}</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-xs">
                          <Clock className="w-3.5 h-3.5 text-gray-400" />
                          <span className="text-gray-600">Son:</span>
                          <span className="font-medium">{approval.dueDate}</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-xs">
                          <AlertCircle className="w-3.5 h-3.5 text-gray-400" />
                          <span className="text-gray-600">SLA:</span>
                          <span className="font-medium">%{approval.sla}</span>
                        </div>
                      </div>

                      <div className="mb-3">
                        <div className="flex items-center justify-between mb-1.5">
                          <span className="text-xs font-medium">İş Akışı İlerlemesi</span>
                          <span className="text-xs text-gray-600">
                            {approval.workflow.filter((s) => s.status === "approved").length} /{" "}
                            {approval.workflow.length} adım
                          </span>
                        </div>
                        <Progress
                          value={
                            (approval.workflow.filter((s) => s.status === "approved").length /
                              approval.workflow.length) *
                            100
                          }
                          className="h-1.5"
                        />
                      </div>

                      <div className="flex gap-2 mb-3">
                        {approval.workflow.map((step, index) => (
                          <div key={index} className="flex-1">
                            <div
                              className={`p-2 rounded-lg border transition-all text-xs ${
                                step.status === "approved"
                                  ? "border-green-500 bg-green-50"
                                  : step.status === "pending"
                                  ? "border-orange-500 bg-orange-50"
                                  : "border-gray-300 bg-gray-50"
                              }`}
                            >
                              <div className="flex items-center gap-1.5 mb-0.5">
                                {step.status === "approved" ? (
                                  <CheckCircle2 className="w-3.5 h-3.5 text-green-600" />
                                ) : step.status === "pending" ? (
                                  <Clock className="w-3.5 h-3.5 text-orange-600" />
                                ) : (
                                  <Clock className="w-3.5 h-3.5 text-gray-400" />
                                )}
                                <span className="text-xs font-medium">{step.step}</span>
                              </div>
                              <p className="text-[10px] text-gray-600">{step.user}</p>
                              {step.date && (
                                <p className="text-[10px] text-gray-500 mt-0.5">{step.date}</p>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-2 pt-3 border-t border-gray-200">
                    <Button variant="outline" className="gap-2 h-7 text-xs" onClick={() => handleViewDocument(approval.id)}>
                      <FileText className="w-3.5 h-3.5" />
                      Dokümanı Görüntüle
                    </Button>
                    <Button
                      variant="outline"
                      className="gap-2 h-7 text-xs text-red-600 hover:text-red-700 hover:bg-red-50"
                      onClick={() => handleReview(approval, "reject")}
                    >
                      <XCircle className="w-3.5 h-3.5" />
                      Reddet
                    </Button>
                    <Button
                      className="gap-2 h-7 text-xs bg-green-600 hover:bg-green-700 text-white"
                      onClick={() => handleReview(approval, "approve")}
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Onayla
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="approved" className="space-y-3 mt-4">
            {approvedDocuments.map((doc) => (
              <Card key={doc.id} className="border-gray-200">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-sm font-semibold">{doc.title}</h3>
                        <Badge variant="outline" className="text-[10px] h-4 px-1.5 border-gray-300">{doc.type}</Badge>
                      </div>
                      <div className="flex items-center gap-3 text-xs text-gray-600">
                        <span>{doc.approvedBy} tarafından onaylandı</span>
                        <span>•</span>
                        <span>{doc.approvedDate}</span>
                        <span>•</span>
                        <span>{doc.submittedBy} tarafından gönderildi</span>
                      </div>
                    </div>
                    <Badge className="bg-green-100 text-green-800 text-[10px] h-5 px-2">
                      <CheckCircle2 className="w-3 h-3 mr-1" />
                      Onaylandı
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="rejected" className="space-y-3 mt-4">
            {rejectedDocuments.map((doc) => (
              <Card key={doc.id} className="border-gray-200">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-sm font-semibold">{doc.title}</h3>
                        <Badge variant="outline" className="text-[10px] h-4 px-1.5 border-gray-300">{doc.type}</Badge>
                      </div>
                      <div className="flex items-center gap-3 text-xs text-gray-600">
                        <span>{doc.rejectedBy} tarafından reddedildi</span>
                        <span>•</span>
                        <span>{doc.rejectedDate}</span>
                        <span>•</span>
                        <span>{doc.submittedBy} tarafından gönderildi</span>
                      </div>
                    </div>
                    <Badge className="bg-red-100 text-red-800 text-[10px] h-5 px-2">
                      <XCircle className="w-3 h-3 mr-1" />
                      Reddedildi
                    </Badge>
                  </div>
                  <div className="p-2 bg-red-50 border border-red-200 rounded-lg">
                    <p className="text-xs text-red-800">
                      <strong>Sebep:</strong> {doc.reason}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>
        </Tabs>

        {/* Review Dialog */}
        <Dialog open={reviewDialogOpen} onOpenChange={setReviewDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle className="text-base">
                {selectedApproval?.action === "approve" ? "Dokümanı Onayla" : "Dokümanı Reddet"}
              </DialogTitle>
              <DialogDescription className="text-xs">
                {selectedApproval?.action === "approve"
                  ? "Onay için yorum ekleyin"
                  : "Lütfen red sebebini belirtin"}
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-3 py-3">
              <div>
                <p className="font-medium text-sm mb-1">{selectedApproval?.title}</p>
                <p className="text-xs text-gray-600">{selectedApproval?.description}</p>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-medium">
                  {selectedApproval?.action === "approve" ? "Yorumlar (İsteğe Bağlı)" : "Red Sebebi"}
                </label>
                <Textarea
                  placeholder={
                    selectedApproval?.action === "approve"
                      ? "Yorum ekleyin..."
                      : "Bu dokümanın neden reddedildiğini açıklayın..."
                  }
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                  rows={3}
                  className="text-xs"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setReviewDialogOpen(false)} className="h-8 text-xs">
                İptal
              </Button>
              <Button
                onClick={submitReview}
                className={`h-8 text-xs ${
                  selectedApproval?.action === "approve"
                    ? "bg-green-600 hover:bg-green-700"
                    : "bg-red-600 hover:bg-red-700"
                }`}
              >
                {selectedApproval?.action === "approve" ? "Onayla" : "Reddet"}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </MainLayout>
  );
};

export default WorkflowApprovals;