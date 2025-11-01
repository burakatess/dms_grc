import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { ArrowLeft, Upload, Save, Send, X, Calendar, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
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
import { createFinding } from "@/lib/api";

const initialFormState = {
  title: "",
  description: "",
  riskLevel: "",
  department: "",
  regulation: "",
  scope: "",
  targetDate: "",
};

export default function FindingCreate() {
  const navigate = useNavigate();
  const location = useLocation();
  const { toast } = useToast();
  const [isDragging, setIsDragging] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const [formData, setFormData] = useState(initialFormState);
  const [hasChanges, setHasChanges] = useState(false);
  const [showExitDialog, setShowExitDialog] = useState(false);

  // Clear form state on mount
  useEffect(() => {
    setFormData(initialFormState);
    setUploadedFiles([]);
    setHasChanges(false);
  }, [location.pathname]);

  // Track form changes
  useEffect(() => {
    const isChanged = Object.values(formData).some(value => value !== "") || uploadedFiles.length > 0;
    setHasChanges(isChanged);
  }, [formData, uploadedFiles]);

  // Auto-save draft (debounced)
  useEffect(() => {
    if (!hasChanges) return;
    
    const timer = setTimeout(() => {
      localStorage.setItem('finding_draft', JSON.stringify({ formData, uploadedFiles: uploadedFiles.map(f => f.name) }));
    }, 1500);

    return () => clearTimeout(timer);
  }, [formData, uploadedFiles, hasChanges]);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const files = Array.from(e.dataTransfer.files);
    setUploadedFiles([...uploadedFiles, ...files]);
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files);
      setUploadedFiles([...uploadedFiles, ...files]);
    }
  };

  const removeFile = (index: number) => {
    setUploadedFiles(uploadedFiles.filter((_, i) => i !== index));
  };

  const handleBack = () => {
    if (hasChanges) {
      setShowExitDialog(true);
    } else {
      navigate("/grc/dashboard", { replace: true });
    }
  };

  const handleSaveDraft = () => {
    localStorage.setItem('finding_draft', JSON.stringify({ formData, uploadedFiles: uploadedFiles.map(f => f.name) }));
    toast({
      title: "Taslak Kaydedildi",
      description: "Bulgu taslak olarak kaydedildi.",
    });
  };

  const clearFormState = () => {
    setFormData(initialFormState);
    setUploadedFiles([]);
    setHasChanges(false);
    localStorage.removeItem('finding_draft');
  };

  const handleSubmit = async () => {
    if (!formData.title || !formData.riskLevel || !formData.department || !formData.targetDate) {
      toast({
        title: "Eksik Bilgi",
        description: "Lütfen zorunlu alanları doldurun.",
        variant: "destructive",
      });
      return;
    }

    try {
      await createFinding({
        title: formData.title,
        description: formData.description,
        riskLevel: formData.riskLevel,
        department: formData.department,
        scope: formData.scope,
        regulation: formData.regulation,
        targetDate: formData.targetDate,
      });
      toast({
        title: "Bulgu Oluşturuldu",
        description: "Yeni bulgu başarıyla oluşturuldu.",
      });
    } catch (e) {
      toast({ title: "Oluşturma Hatası", description: "Bulgu oluşturulamadı", variant: "destructive" });
      return;
    }

    clearFormState();
    
    // Trigger dashboard refresh (you can use context or event)
    window.dispatchEvent(new CustomEvent('refreshDashboard'));
    
    navigate("/grc/findings", { replace: true });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="icon"
                onClick={handleBack}
              >
                <ArrowLeft className="w-5 h-5" />
              </Button>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  🧾 Yeni Bulgu Oluştur
                </h1>
                <div className="flex items-center gap-4 mt-1 text-sm text-gray-600">
                  <span>Durum: <Badge variant="secondary">Taslak</Badge></span>
                  <span>Oluşturan: Burak Ateş</span>
                  <span>Tarih: {new Date().toLocaleDateString("tr-TR")}</span>
                </div>
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" onClick={handleBack}>
                <X className="w-4 h-4 mr-2" />
                İptal Et
              </Button>
              <Button variant="outline" onClick={handleSaveDraft}>
                <Save className="w-4 h-4 mr-2" />
                Kaydet
              </Button>
              <Button onClick={handleSubmit} className="bg-blue-600 hover:bg-blue-700">
                <Send className="w-4 h-4 mr-2" />
                Süreci Başlat
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Form */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <Card>
          <CardHeader>
            <CardTitle>Bulgu Bilgileri</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Bulgu Başlığı */}
              <div className="md:col-span-2">
                <Label htmlFor="title" className="flex items-center gap-1">
                  Bulgu Başlığı <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="title"
                  placeholder="Örn: API anahtarları şifrelenmemiş"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="mt-1"
                />
              </div>

              {/* Açıklama */}
              <div className="md:col-span-2">
                <Label htmlFor="description" className="flex items-center gap-1">
                  Açıklama <span className="text-red-500">*</span>
                </Label>
                <Textarea
                  id="description"
                  placeholder="Bulgunun detaylı açıklaması..."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="mt-1 min-h-[120px]"
                />
              </div>

              {/* Risk Seviyesi */}
              <div>
                <Label htmlFor="riskLevel" className="flex items-center gap-1">
                  Risk Seviyesi <span className="text-red-500">*</span>
                </Label>
                <Select
                  value={formData.riskLevel}
                  onValueChange={(value) => setFormData({ ...formData, riskLevel: value })}
                >
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Seviye seçin" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="CRITICAL">
                      <span className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-red-600"></span>
                        Critical
                      </span>
                    </SelectItem>
                    <SelectItem value="HIGH">
                      <span className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-orange-500"></span>
                        High
                      </span>
                    </SelectItem>
                    <SelectItem value="MEDIUM">
                      <span className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-yellow-500"></span>
                        Medium
                      </span>
                    </SelectItem>
                    <SelectItem value="LOW">
                      <span className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-green-500"></span>
                        Low
                      </span>
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Sorumlu Birim */}
              <div>
                <Label htmlFor="department" className="flex items-center gap-1">
                  Sorumlu Birim <span className="text-red-500">*</span>
                </Label>
                <Select
                  value={formData.department}
                  onValueChange={(value) => setFormData({ ...formData, department: value })}
                >
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Birim seçin" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="BT_OPERASYON">BT Operasyon</SelectItem>
                    <SelectItem value="YAZILIM">Yazılım Geliştirme</SelectItem>
                    <SelectItem value="RISK_YONETIMI">Risk Yönetimi</SelectItem>
                    <SelectItem value="UYUMLULUK">Uyumluluk</SelectItem>
                    <SelectItem value="BILGI_GUVENLIGI">Bilgi Güvenliği</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Kapsam / Sistem */}
              <div>
                <Label htmlFor="scope" className="flex items-center gap-1">
                  Kapsam / Sistem <span className="text-red-500">*</span>
                </Label>
                <Select
                  value={formData.scope}
                  onValueChange={(value) => setFormData({ ...formData, scope: value })}
                >
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Sistem seçin" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="CORE_BANKING">Core Banking</SelectItem>
                    <SelectItem value="MOBILE_APP">Mobil Uygulama</SelectItem>
                    <SelectItem value="WEB_PORTAL">Web Portal</SelectItem>
                    <SelectItem value="API_GATEWAY">API Gateway</SelectItem>
                    <SelectItem value="DATABASE">Veritabanı</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Regülasyon Referansı */}
              <div>
                <Label htmlFor="regulation">Regülasyon Referansı</Label>
                <Input
                  id="regulation"
                  placeholder="Örn: BDDK Madde 5.2, ISO 27001"
                  value={formData.regulation}
                  onChange={(e) => setFormData({ ...formData, regulation: e.target.value })}
                  className="mt-1"
                />
              </div>

              {/* Hedef Kapanış Tarihi */}
              <div className="md:col-span-2">
                <Label htmlFor="targetDate" className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  Hedef Kapanış Tarihi <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="targetDate"
                  type="date"
                  value={formData.targetDate}
                  onChange={(e) => setFormData({ ...formData, targetDate: e.target.value })}
                  className="mt-1"
                  min={new Date().toISOString().split("T")[0]}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Kanıt Dosyası */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Upload className="w-5 h-5" />
              Kanıt Dosyası
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div
              className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
                isDragging
                  ? "border-blue-500 bg-blue-50"
                  : "border-gray-300 hover:border-gray-400"
              }`}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
            >
              <Upload className="w-12 h-12 mx-auto text-gray-400 mb-4" />
              <p className="text-sm text-gray-600 mb-2">
                Dosyaları buraya sürükleyin veya
              </p>
              <label htmlFor="file-upload">
                <Button variant="outline" size="sm" asChild>
                  <span>Dosya Seç</span>
                </Button>
                <input
                  id="file-upload"
                  type="file"
                  multiple
                  className="hidden"
                  onChange={handleFileInput}
                  accept=".pdf,.jpg,.jpeg,.png,.xlsx,.docx"
                />
              </label>
              <p className="text-xs text-gray-500 mt-2">
                PDF, JPG, PNG, XLSX, DOCX (Maks. 10MB)
              </p>
            </div>

            {/* Uploaded Files */}
            {uploadedFiles.length > 0 && (
              <div className="mt-4 space-y-2">
                {uploadedFiles.map((file, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-blue-100 rounded flex items-center justify-center">
                        <Upload className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">{file.name}</p>
                        <p className="text-xs text-gray-500">
                          {(file.size / 1024).toFixed(2)} KB
                        </p>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => removeFile(index)}
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Info Alert */}
        <div className="mt-6 flex items-start gap-3 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <AlertCircle className="w-5 h-5 text-blue-600 mt-0.5" />
          <div className="text-sm text-blue-900">
            <p className="font-medium mb-1">Bilgilendirme</p>
            <p>
              Bulgu oluşturulduktan sonra ilgili birime otomatik bildirim gönderilecektir.
              Eylem planları ve kanıtlar bulgu detay sayfasından eklenebilir.
            </p>
          </div>
        </div>
      </div>

      {/* Exit Confirmation Dialog */}
      <AlertDialog open={showExitDialog} onOpenChange={setShowExitDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Değişiklikler Kaydedilmedi</AlertDialogTitle>
            <AlertDialogDescription>
              Formda kaydedilmemiş değişiklikler var. Çıkmak istediğinize emin misiniz?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>İptal</AlertDialogCancel>
            <AlertDialogAction onClick={() => {
              clearFormState();
              navigate("/grc/dashboard", { replace: true });
            }}>
              Çık
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}