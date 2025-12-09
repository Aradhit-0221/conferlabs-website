import { Button } from "@/components/ui/button";
import { Globe, MapPin } from "lucide-react";

export type Region = "india" | "international";

interface RegionSelectorProps {
  selectedRegion: Region;
  onRegionChange: (region: Region) => void;
}

export default function RegionSelector({ selectedRegion, onRegionChange }: RegionSelectorProps) {
  return (
    <div className="flex items-center justify-center gap-4 py-6">
      <Globe className="w-5 h-5 text-muted-foreground" />
      <span className="text-sm font-semibold text-muted-foreground">Select Region:</span>
      <div className="inline-flex rounded-xl border-2 border-border/40 p-1 bg-card shadow-md">
        <Button
          variant={selectedRegion === "india" ? "default" : "ghost"}
          size="sm"
          onClick={() => onRegionChange("india")}
          className={`rounded-lg transition-all ${selectedRegion === "india" ? "shadow-md" : ""}`}
          data-testid="button-region-india"
        >
          <MapPin className="w-4 h-4 mr-1.5" />
          India
        </Button>
        <Button
          variant={selectedRegion === "international" ? "default" : "ghost"}
          size="sm"
          onClick={() => onRegionChange("international")}
          className={`rounded-lg transition-all ${selectedRegion === "international" ? "shadow-md" : ""}`}
          data-testid="button-region-international"
        >
          <Globe className="w-4 h-4 mr-1.5" />
          International
        </Button>
      </div>
    </div>
  );
}
