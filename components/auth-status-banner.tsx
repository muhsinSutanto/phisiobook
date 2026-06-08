import { AlertCircle, CheckCircle2 } from "lucide-react"

type AuthStatusBannerProps = {
  type: "success" | "error"
  message: string
}

export function AuthStatusBanner({ type, message }: AuthStatusBannerProps) {
  return (
    <div
      className={`mb-6 flex items-start gap-3 rounded-2xl border px-4 py-3 text-sm ${
        type === "success" ? "border-accent/30 bg-accent/10 text-accent" : "border-destructive/20 bg-destructive/10 text-destructive"
      }`}
    >
      {type === "success" ? (
        <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0" />
      ) : (
        <AlertCircle className="mt-0.5 h-4 w-4 flex-shrink-0" />
      )}
      <p className="font-medium">{message}</p>
    </div>
  )
}
