import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { useNavigate } from "@tanstack/react-router";
import { Eye, EyeOff, LogOut, Shield, Star, User } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useAuthStore } from "../store/authStore";

interface FormState {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
}

function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validateForm(mode: "login" | "signup", form: FormState): FormErrors {
  const errors: FormErrors = {};
  if (mode === "signup" && !form.name.trim()) {
    errors.name = "Name is required";
  }
  if (!form.email) {
    errors.email = "Email is required";
  } else if (!validateEmail(form.email)) {
    errors.email = "Enter a valid email address";
  }
  if (!form.password) {
    errors.password = "Password is required";
  } else if (form.password.length < 6) {
    errors.password = "Password must be at least 6 characters";
  }
  if (mode === "signup") {
    if (!form.confirmPassword) {
      errors.confirmPassword = "Please confirm your password";
    } else if (form.password !== form.confirmPassword) {
      errors.confirmPassword = "Passwords do not match";
    }
  }
  return errors;
}

export default function AuthPage() {
  const { isLoggedIn, user, login, logout } = useAuthStore();
  const navigate = useNavigate();
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [forgotClicked, setForgotClicked] = useState(false);
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});

  function update(field: keyof FormState, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateForm(mode, form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    login({
      name: form.name.trim() || "Food Lover",
      phone: "9876543210",
      email: form.email.trim().toLowerCase(),
    });
    toast.success(
      mode === "login"
        ? "Welcome back! 👋"
        : "Account created! Welcome to Koras Cafe 🎉",
    );
    void navigate({ to: "/" });
  };

  function switchMode(next: "login" | "signup") {
    setMode(next);
    setErrors({});
    setForgotClicked(false);
  }

  // Logged in view
  if (isLoggedIn && user) {
    return (
      <div
        className="max-w-sm mx-auto px-4 py-12 text-center"
        data-ocid="auth.profile_page"
      >
        <div className="w-20 h-20 rounded-full gradient-primary flex items-center justify-center text-3xl font-bold text-primary-foreground mx-auto mb-4 shadow-elevated">
          {user.name.charAt(0).toUpperCase()}
        </div>
        <h1 className="text-2xl font-bold text-foreground font-display">
          {user.name}
        </h1>
        <p className="text-muted-foreground text-sm mt-1">{user.email}</p>
        <p className="text-muted-foreground text-sm">{user.phone}</p>

        <div className="mt-6 bg-card rounded-2xl border border-border p-5 text-left space-y-3">
          <h2 className="font-bold text-foreground text-sm">Account Options</h2>
          <div className="space-y-1">
            {[
              { label: "My Orders", icon: "📦" },
              { label: "Saved Addresses", icon: "📍" },
              { label: "Refer a Friend", icon: "🎁" },
              { label: "Help & Support", icon: "💬" },
            ].map((opt, i) => (
              <button
                key={opt.label}
                type="button"
                data-ocid={`auth.menu_item.${i + 1}`}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-muted transition-smooth text-left"
              >
                <span>{opt.icon}</span>
                <span className="text-sm font-medium text-foreground">
                  {opt.label}
                </span>
              </button>
            ))}
          </div>
        </div>

        <Button
          type="button"
          data-ocid="auth.logout_button"
          variant="outline"
          className="mt-5 w-full rounded-xl border-destructive text-destructive hover:bg-destructive/10 font-semibold"
          onClick={() => {
            logout();
            toast.success("Logged out successfully");
          }}
        >
          <LogOut size={14} className="mr-2" />
          Logout
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-sm mx-auto px-4 py-10" data-ocid="auth.page">
      {/* Brand mark */}
      <div className="text-center mb-8">
        <div className="w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center text-white text-2xl font-bold mx-auto mb-3 shadow-elevated">
          K
        </div>
        <h1 className="text-2xl font-bold text-foreground font-display">
          {mode === "login" ? "Welcome Back 👋" : "Join Koras Cafe 🥟"}
        </h1>
        <p className="text-muted-foreground text-sm mt-1">
          {mode === "login"
            ? "Sign in to track orders and more"
            : "Create your account to get started"}
        </p>
      </div>

      {/* Mode tabs */}
      <div className="flex bg-muted rounded-xl p-1 mb-6">
        {(["login", "signup"] as const).map((tab) => (
          <button
            key={tab}
            type="button"
            data-ocid={`auth.${tab}_tab`}
            onClick={() => switchMode(tab)}
            className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-smooth capitalize ${
              mode === tab
                ? "bg-card text-foreground shadow-subtle"
                : "text-muted-foreground"
            }`}
          >
            {tab === "login" ? "Login" : "Sign Up"}
          </button>
        ))}
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        {/* Name — signup only */}
        {mode === "signup" && (
          <div className="space-y-1">
            <Label
              htmlFor="auth-name"
              className="text-sm font-semibold text-foreground"
            >
              Full Name
            </Label>
            <div className="relative">
              <User
                size={14}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
              />
              <Input
                id="auth-name"
                data-ocid="auth.name_input"
                type="text"
                placeholder="Rahul Sharma"
                value={form.name}
                onChange={(e) => update("name", e.target.value)}
                className={`pl-8 rounded-xl h-11 border-border bg-card ${errors.name ? "border-destructive" : ""}`}
              />
            </div>
            {errors.name && (
              <p
                data-ocid="auth.name_field_error"
                className="text-xs text-destructive mt-0.5"
              >
                {errors.name}
              </p>
            )}
          </div>
        )}

        {/* Email */}
        <div className="space-y-1">
          <Label
            htmlFor="auth-email"
            className="text-sm font-semibold text-foreground"
          >
            Email
          </Label>
          <Input
            id="auth-email"
            data-ocid="auth.email_input"
            type="email"
            placeholder="rahul@example.com"
            value={form.email}
            onChange={(e) => update("email", e.target.value)}
            className={`rounded-xl h-11 border-border bg-card ${errors.email ? "border-destructive" : ""}`}
          />
          {errors.email && (
            <p
              data-ocid="auth.email_field_error"
              className="text-xs text-destructive mt-0.5"
            >
              {errors.email}
            </p>
          )}
        </div>

        {/* Password */}
        <div className="space-y-1">
          <div className="flex items-center justify-between">
            <Label
              htmlFor="auth-password"
              className="text-sm font-semibold text-foreground"
            >
              Password
            </Label>
            {mode === "login" && (
              <button
                type="button"
                data-ocid="auth.forgot_password_button"
                className="text-xs text-primary hover:underline"
                onClick={() => setForgotClicked(true)}
              >
                Forgot Password?
              </button>
            )}
          </div>
          <div className="relative">
            <Input
              id="auth-password"
              data-ocid="auth.password_input"
              type={showPassword ? "text" : "password"}
              placeholder="••••••••"
              value={form.password}
              onChange={(e) => update("password", e.target.value)}
              className={`rounded-xl h-11 border-border bg-card pr-10 ${errors.password ? "border-destructive" : ""}`}
            />
            <button
              type="button"
              data-ocid="auth.toggle_password_button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
              aria-label="Toggle password visibility"
            >
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
          {errors.password && (
            <p
              data-ocid="auth.password_field_error"
              className="text-xs text-destructive mt-0.5"
            >
              {errors.password}
            </p>
          )}
          {forgotClicked && (
            <p
              data-ocid="auth.forgot_password_info"
              className="text-xs text-muted-foreground mt-1 bg-muted px-3 py-2 rounded-lg"
            >
              🔒 Feature coming soon! For now, contact us on WhatsApp.
            </p>
          )}
        </div>

        {/* Confirm Password — signup only */}
        {mode === "signup" && (
          <div className="space-y-1">
            <Label
              htmlFor="auth-confirm"
              className="text-sm font-semibold text-foreground"
            >
              Confirm Password
            </Label>
            <div className="relative">
              <Input
                id="auth-confirm"
                data-ocid="auth.confirm_password_input"
                type={showConfirm ? "text" : "password"}
                placeholder="••••••••"
                value={form.confirmPassword}
                onChange={(e) => update("confirmPassword", e.target.value)}
                className={`rounded-xl h-11 border-border bg-card pr-10 ${errors.confirmPassword ? "border-destructive" : ""}`}
              />
              <button
                type="button"
                data-ocid="auth.toggle_confirm_button"
                onClick={() => setShowConfirm(!showConfirm)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                aria-label="Toggle confirm password visibility"
              >
                {showConfirm ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
            {errors.confirmPassword && (
              <p
                data-ocid="auth.confirm_password_field_error"
                className="text-xs text-destructive mt-0.5"
              >
                {errors.confirmPassword}
              </p>
            )}
          </div>
        )}

        <Button
          type="submit"
          data-ocid="auth.submit_button"
          className="w-full bg-primary text-primary-foreground font-bold rounded-xl h-12 text-base shadow-subtle hover:opacity-90 transition-smooth"
        >
          {mode === "login" ? "Sign In" : "Create Account"}
        </Button>
      </form>

      <Separator className="my-5" />

      {/* Toggle mode */}
      <p className="text-center text-sm text-muted-foreground">
        {mode === "login" ? "New here? " : "Already have an account? "}
        <button
          type="button"
          data-ocid="auth.toggle_mode_button"
          className="text-primary font-semibold hover:underline"
          onClick={() => switchMode(mode === "login" ? "signup" : "login")}
        >
          {mode === "login" ? "Sign Up" : "Login"}
        </button>
      </p>

      {/* Social proof */}
      <div
        data-ocid="auth.social_proof"
        className="mt-6 bg-secondary/60 rounded-2xl border border-border p-4 flex items-center gap-3"
      >
        <div className="flex -space-x-2 shrink-0">
          {(["🧑", "👩", "👦"] as const).map((emoji) => (
            <div
              key={emoji}
              className="w-8 h-8 rounded-full bg-primary/20 border-2 border-card flex items-center justify-center text-sm"
            >
              {emoji}
            </div>
          ))}
        </div>
        <div className="min-w-0">
          <div className="flex items-center gap-1 mb-0.5">
            {([1, 2, 3, 4, 5] as const).map((s) => (
              <Star
                key={`star-${s}`}
                size={11}
                className={
                  s <= 4 ? "text-accent fill-accent" : "text-muted-foreground"
                }
              />
            ))}
          </div>
          <p className="text-xs text-foreground font-medium leading-snug">
            <strong>500+ food lovers</strong> have joined Koras Cafe
          </p>
        </div>
        <Shield size={18} className="text-primary shrink-0" />
      </div>
    </div>
  );
}
