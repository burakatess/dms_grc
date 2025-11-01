import { useApp } from "@/contexts/AppContext";
import { Button } from "@/components/ui/button";
import { FileText, Shield } from "lucide-react";

export default function AppSwitcher() {
  const { appMode, setAppMode } = useApp();

  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-blue-600 to-indigo-600 shadow-lg">
      <div className="container mx-auto px-4 py-2 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="text-white font-bold text-lg">Enterprise Suite</div>
        </div>
        
        <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-lg p-1">
          <Button
            variant={appMode === "DYS" ? "default" : "ghost"}
            size="sm"
            onClick={() => setAppMode("DYS")}
            className={`gap-2 h-8 text-xs ${
              appMode === "DYS"
                ? "bg-white text-blue-600 hover:bg-white/90"
                : "text-white hover:bg-white/20"
            }`}
          >
            <FileText className="w-4 h-4" />
            DYS
          </Button>
          <Button
            variant={appMode === "GRC" ? "default" : "ghost"}
            size="sm"
            onClick={() => setAppMode("GRC")}
            className={`gap-2 h-8 text-xs ${
              appMode === "GRC"
                ? "bg-white text-blue-600 hover:bg-white/90"
                : "text-white hover:bg-white/20"
            }`}
          >
            <Shield className="w-4 h-4" />
            GRC
          </Button>
        </div>
      </div>
    </div>
  );
}
