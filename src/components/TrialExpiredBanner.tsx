import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { AlertTriangle, X } from "lucide-react";
import { useState } from "react";

interface TrialExpiredBannerProps {
  daysRemaining?: number;
  isExpired?: boolean;
}

export function TrialExpiredBanner({ daysRemaining = 0, isExpired = false }: TrialExpiredBannerProps) {
  const navigate = useNavigate();
  const [isDismissed, setIsDismissed] = useState(false);

  if (isDismissed && !isExpired) return null;

  return (
    <div className={`relative ${
      isExpired 
        ? "bg-destructive/10 border-destructive/30" 
        : "bg-warning/10 border-warning/30"
    } border-b px-4 py-3`}>
      <div className="flex items-center justify-between gap-4 max-w-7xl mx-auto">
        <div className="flex items-center gap-3 flex-1">
          <AlertTriangle className={`h-5 w-5 flex-shrink-0 ${
            isExpired ? "text-destructive" : "text-warning"
          }`} />
          <p className="text-sm font-medium text-foreground">
            {isExpired ? (
              <>
                🔒 <strong>Your free trial is over.</strong> Please upgrade to continue using all features.
              </>
            ) : (
              <>
                ⏳ <strong>Your free trial ends in {daysRemaining} {daysRemaining === 1 ? 'day' : 'days'}.</strong> Upgrade now to avoid service interruption.
              </>
            )}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            size="sm"
            onClick={() => navigate("/billing")}
            className={isExpired ? "bg-destructive hover:bg-destructive/90" : "bg-warning hover:bg-warning/90"}
          >
            Upgrade Plan
          </Button>
          {!isExpired && (
            <button
              onClick={() => setIsDismissed(true)}
              className="p-1 hover:bg-muted rounded transition-colors"
              aria-label="Dismiss"
            >
              <X className="h-4 w-4 text-muted-foreground" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
