import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { authClient } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { toast } from "sonner";
import { Rocket, ArrowLeft, Loader2 } from "lucide-react";

export default function VerifyOtp() {
  const navigate = useNavigate();
  const location = useLocation();
  const email = location.state?.email as string;
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);

  if (!email) {
    navigate("/login");
    return null;
  }

  const handleVerify = async () => {
    if (otp.length !== 6) return;
    setLoading(true);

    const result = await authClient.signIn.emailOtp({ email, otp });
    setLoading(false);

    if (result.error) {
      toast.error(result.error.message || "Invalid code");
      setOtp("");
    } else {
      navigate("/dashboard");
    }
  };

  const handleOtpChange = (val: string) => {
    setOtp(val);
    if (val.length === 6) {
      setTimeout(() => {
        setLoading(true);
        authClient.signIn.emailOtp({ email, otp: val }).then((result) => {
          setLoading(false);
          if (result.error) {
            toast.error(result.error.message || "Invalid code");
            setOtp("");
          } else {
            navigate("/dashboard");
          }
        });
      }, 100);
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-8">
      {/* Blue top bar accent */}
      <div className="fixed top-0 left-0 right-0 h-2 bg-secondary border-b-2 border-black" />

      <div className="w-full max-w-md space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 bg-primary border-2 border-black brutal-shadow-sm flex items-center justify-center">
            <Rocket className="w-5 h-5 text-black" />
          </div>
          <span className="text-lg font-bold">LaunchTrack</span>
        </div>

        <div>
          <button
            onClick={() => navigate("/login")}
            className="flex items-center gap-1 text-muted-foreground hover:text-foreground text-sm mb-6 transition-colors font-bold"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>

          <div className="inline-block bg-secondary border-2 border-black brutal-shadow-sm px-3 py-1 mb-4">
            <span className="text-xs font-bold text-white uppercase font-mono">Check your inbox</span>
          </div>
          <h2 className="text-4xl font-bold uppercase tracking-tight">VERIFY CODE</h2>
          <p className="text-muted-foreground mt-2 font-medium">
            We sent a 6-digit code to{" "}
            <span className="text-foreground font-bold">{email}</span>
          </p>
        </div>

        <div className="space-y-6">
          <InputOTP
            maxLength={6}
            value={otp}
            onChange={handleOtpChange}
            className="gap-3"
          >
            <InputOTPGroup className="gap-3">
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <InputOTPSlot
                  key={i}
                  index={i}
                  className="w-12 h-14 text-xl font-bold brutal-input focus:outline-none"
                  style={{ borderRadius: 0 }}
                />
              ))}
            </InputOTPGroup>
          </InputOTP>

          <Button
            onClick={handleVerify}
            className="brutal-btn-yellow w-full h-12 text-base transition-all duration-100"
            disabled={otp.length !== 6 || loading}
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Verify code"}
          </Button>
        </div>

        <p className="text-xs text-muted-foreground font-mono text-center">
          Didn't receive the code? Check your spam folder.
        </p>
      </div>
    </div>
  );
}
