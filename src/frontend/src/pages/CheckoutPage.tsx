import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { useNavigate } from "@tanstack/react-router";
import {
  AlertCircle,
  CheckCircle,
  Copy,
  CreditCard,
  Loader2,
  RefreshCw,
  Tag,
  Truck,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { usePlaceOrder, useValidateCoupon } from "../hooks/useOrders";
import { useCartStore } from "../store/cartStore";
import { cartItemPrice, sizeLabel } from "../types";

const PAYMENT_OPTIONS = [
  {
    id: "COD" as const,
    icon: <Truck size={18} />,
    label: "Cash on Delivery",
    description: "Pay at delivery. No advance needed.",
  },
  {
    id: "UPI" as const,
    icon: <CreditCard size={18} />,
    label: "UPI Payment",
    description: "Pay online via UPI",
  },
];

function validatePhone(phone: string): boolean {
  return /^[6-9]\d{9}$/.test(phone.replace(/\s+/g, ""));
}

export default function CheckoutPage() {
  const navigate = useNavigate();
  const {
    items,
    couponCode,
    discount,
    getSubtotal,
    getTotal,
    setCoupon,
    removeCoupon,
    clearCart,
  } = useCartStore();

  const [form, setForm] = useState({ name: "", phone: "", address: "" });
  const [errors, setErrors] = useState({ name: "", phone: "", address: "" });
  const [payment, setPayment] = useState<"COD" | "UPI">("COD");
  const [couponInput, setCouponInput] = useState("");
  const [apiError, setApiError] = useState("");

  const placeOrder = usePlaceOrder();
  const validateCoupon = useValidateCoupon();

  const handleApplyCoupon = () => {
    if (!couponInput.trim()) return;
    validateCoupon.mutate(couponInput.trim().toUpperCase(), {
      onSuccess: (data) => {
        setCoupon(couponInput.trim().toUpperCase(), data.discount);
        toast.success(`🎉 Coupon applied! You saved ₹${data.discount}`);
        setCouponInput("");
      },
      onError: (err) => {
        toast.error(err instanceof Error ? err.message : "Invalid coupon code");
      },
    });
  };

  const handleCopyUPI = () => {
    void navigator.clipboard.writeText("koras@upi");
    toast.success("UPI ID copied!");
  };

  const validate = (): boolean => {
    const newErrors = { name: "", phone: "", address: "" };
    if (!form.name.trim()) newErrors.name = "Name is required";
    if (!form.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!validatePhone(form.phone)) {
      newErrors.phone = "Enter a valid 10-digit mobile number";
    }
    if (!form.address.trim())
      newErrors.address = "Delivery address is required";
    setErrors(newErrors);
    return !newErrors.name && !newErrors.phone && !newErrors.address;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setApiError("");
    if (!validate()) return;

    placeOrder.mutate(
      {
        customerName: form.name.trim(),
        phone: form.phone.trim(),
        address: form.address.trim(),
        items,
        paymentMethod: payment,
        couponCode: couponCode || null,
      },
      {
        onSuccess: (data) => {
          clearCart();
          toast.success("Order placed successfully! 🎉");
          void navigate({
            to: "/order-tracking/$orderId",
            params: { orderId: data.orderId },
          });
        },
        onError: (err) => {
          const msg =
            err instanceof Error
              ? err.message
              : "Failed to place order. Please try again.";
          setApiError(msg);
          toast.error(msg);
        },
      },
    );
  };

  if (items.length === 0) {
    return (
      <div
        className="max-w-lg mx-auto px-4 py-20 text-center"
        data-ocid="checkout.empty_state"
      >
        <div className="text-7xl mb-4">🛒</div>
        <h2 className="text-2xl font-bold text-foreground font-display mb-2">
          Cart is empty
        </h2>
        <p className="text-muted-foreground text-sm mb-6">
          Add items to your cart before checking out.
        </p>
        <Button
          className="bg-primary text-primary-foreground rounded-xl font-bold h-11 px-8"
          onClick={() => void navigate({ to: "/menu" })}
          data-ocid="checkout.browse_menu_button"
        >
          Go to Menu 🍽️
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-6 pb-28 md:pb-6">
      <h1 className="text-2xl font-bold text-foreground font-display mb-5 flex items-center gap-2">
        🛍️ Checkout
      </h1>

      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        {/* Delivery Details */}
        <div className="bg-card rounded-2xl border border-border p-5 space-y-4">
          <h2 className="font-bold text-foreground text-base flex items-center gap-2">
            <Truck size={16} className="text-primary" />
            Delivery Details
          </h2>

          {/* Full Name */}
          <div className="space-y-1.5">
            <Label
              htmlFor="name"
              className="text-sm font-semibold text-foreground"
            >
              Full Name <span className="text-destructive">*</span>
            </Label>
            <Input
              id="name"
              data-ocid="checkout.name_input"
              type="text"
              placeholder="Rahul Sharma"
              value={form.name}
              onChange={(e) => {
                setForm({ ...form, name: e.target.value });
                if (errors.name) setErrors({ ...errors, name: "" });
              }}
              onBlur={() => {
                if (!form.name.trim())
                  setErrors({ ...errors, name: "Name is required" });
              }}
              className={`rounded-xl border-border bg-background h-11 ${errors.name ? "border-destructive focus-visible:ring-destructive" : ""}`}
            />
            {errors.name && (
              <p
                data-ocid="checkout.name.field_error"
                className="text-xs text-destructive flex items-center gap-1"
              >
                <AlertCircle size={11} /> {errors.name}
              </p>
            )}
          </div>

          {/* Phone */}
          <div className="space-y-1.5">
            <Label
              htmlFor="phone"
              className="text-sm font-semibold text-foreground"
            >
              Phone Number <span className="text-destructive">*</span>
            </Label>
            <Input
              id="phone"
              data-ocid="checkout.phone_input"
              type="tel"
              placeholder="9876543210"
              maxLength={10}
              value={form.phone}
              onChange={(e) => {
                const val = e.target.value.replace(/\D/g, "").slice(0, 10);
                setForm({ ...form, phone: val });
                if (errors.phone) setErrors({ ...errors, phone: "" });
              }}
              onBlur={() => {
                if (form.phone && !validatePhone(form.phone))
                  setErrors({
                    ...errors,
                    phone: "Enter a valid 10-digit mobile number",
                  });
              }}
              className={`rounded-xl border-border bg-background h-11 ${errors.phone ? "border-destructive focus-visible:ring-destructive" : ""}`}
            />
            {errors.phone && (
              <p
                data-ocid="checkout.phone.field_error"
                className="text-xs text-destructive flex items-center gap-1"
              >
                <AlertCircle size={11} /> {errors.phone}
              </p>
            )}
          </div>

          {/* Delivery Address */}
          <div className="space-y-1.5">
            <Label
              htmlFor="address"
              className="text-sm font-semibold text-foreground"
            >
              Delivery Address <span className="text-destructive">*</span>
            </Label>
            <Textarea
              id="address"
              data-ocid="checkout.address_input"
              placeholder="House no., Street, Area, Delhi — e.g. H-12, Rajouri Garden, New Delhi 110027"
              value={form.address}
              onChange={(e) => {
                setForm({ ...form, address: e.target.value });
                if (errors.address) setErrors({ ...errors, address: "" });
              }}
              onBlur={() => {
                if (!form.address.trim())
                  setErrors({
                    ...errors,
                    address: "Delivery address is required",
                  });
              }}
              rows={3}
              className={`rounded-xl border-border bg-background resize-none text-sm ${errors.address ? "border-destructive focus-visible:ring-destructive" : ""}`}
            />
            {errors.address && (
              <p
                data-ocid="checkout.address.field_error"
                className="text-xs text-destructive flex items-center gap-1"
              >
                <AlertCircle size={11} /> {errors.address}
              </p>
            )}
          </div>
        </div>

        {/* Payment Method */}
        <div className="bg-card rounded-2xl border border-border p-5 space-y-3">
          <h2 className="font-bold text-foreground text-base flex items-center gap-2">
            <CreditCard size={16} className="text-primary" />
            Payment Method
          </h2>
          <div className="grid grid-cols-2 gap-3">
            {PAYMENT_OPTIONS.map((option) => (
              <button
                key={option.id}
                type="button"
                data-ocid={`checkout.payment.${option.id.toLowerCase()}`}
                onClick={() => setPayment(option.id)}
                className={`p-3 rounded-xl border text-left transition-smooth ${
                  payment === option.id
                    ? "border-primary bg-primary/10 shadow-subtle"
                    : "border-border hover:border-primary/40"
                }`}
              >
                <span
                  className={`flex items-center gap-1.5 font-bold text-sm ${payment === option.id ? "text-primary" : "text-foreground"}`}
                >
                  <span
                    className={
                      payment === option.id
                        ? "text-primary"
                        : "text-muted-foreground"
                    }
                  >
                    {option.icon}
                  </span>
                  {option.label}
                </span>
                <p className="text-xs text-muted-foreground mt-1 leading-snug">
                  {option.description}
                </p>
              </button>
            ))}
          </div>

          {/* UPI details panel */}
          {payment === "UPI" && (
            <div
              data-ocid="checkout.upi_panel"
              className="bg-secondary/60 border border-border rounded-xl p-4 space-y-2"
            >
              <p className="text-sm font-semibold text-foreground">
                UPI Payment Details
              </p>
              <div className="flex items-center justify-between bg-card border border-border rounded-lg px-3 py-2">
                <div>
                  <p className="text-xs text-muted-foreground">UPI ID</p>
                  <p className="font-bold text-foreground font-mono text-sm">
                    koras@upi
                  </p>
                </div>
                <button
                  type="button"
                  data-ocid="checkout.copy_upi_button"
                  onClick={handleCopyUPI}
                  className="flex items-center gap-1.5 text-primary text-xs font-semibold hover:opacity-70 transition-smooth"
                  aria-label="Copy UPI ID"
                >
                  <Copy size={13} />
                  Copy
                </button>
              </div>
              <p className="text-xs text-muted-foreground">
                📲 Pay ₹{getTotal()} to this UPI ID and share screenshot with us
                on WhatsApp.
              </p>
            </div>
          )}
        </div>

        {/* Coupon */}
        <div className="bg-card rounded-2xl border border-border p-4 space-y-3">
          <h2 className="font-bold text-foreground text-sm flex items-center gap-2">
            <Tag size={15} className="text-primary" />
            Apply Coupon
          </h2>
          {couponCode ? (
            <div className="flex items-center justify-between bg-green-50 border border-green-200 rounded-xl px-3 py-2.5">
              <div className="flex items-center gap-2">
                <CheckCircle
                  size={15}
                  className="text-green-600 flex-shrink-0"
                />
                <span className="text-sm font-bold text-green-700">
                  {couponCode} · Saved ₹{discount}!
                </span>
              </div>
              <button
                type="button"
                data-ocid="checkout.remove_coupon_button"
                onClick={() => removeCoupon()}
                className="text-xs text-muted-foreground hover:text-destructive transition-smooth"
              >
                Remove
              </button>
            </div>
          ) : (
            <div className="flex gap-2">
              <Input
                data-ocid="checkout.coupon_input"
                type="text"
                placeholder="Enter code e.g. FLAT50"
                value={couponInput}
                onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                onKeyDown={(e) => e.key === "Enter" && handleApplyCoupon()}
                className="rounded-xl border-border bg-background flex-1 h-10 text-sm font-mono tracking-widest"
              />
              <Button
                type="button"
                data-ocid="checkout.apply_coupon_button"
                onClick={handleApplyCoupon}
                disabled={validateCoupon.isPending || !couponInput.trim()}
                variant="outline"
                className="rounded-xl border-primary text-primary hover:bg-primary/10 h-10 font-semibold px-4 min-w-[72px]"
              >
                {validateCoupon.isPending ? (
                  <Loader2 size={14} className="animate-spin" />
                ) : (
                  "Apply"
                )}
              </Button>
            </div>
          )}
        </div>

        {/* Order Summary */}
        <div className="bg-card rounded-2xl border border-border p-5 space-y-3">
          <h2 className="font-bold text-foreground text-base">
            🧾 Order Summary
          </h2>
          <div className="space-y-2 max-h-52 overflow-y-auto pr-1">
            {items.map((item, i) => {
              const label = sizeLabel(item.size);
              return (
                <div
                  key={`${item.menuItem.id}-${item.size}`}
                  data-ocid={`checkout.item.${i + 1}`}
                  className="flex justify-between text-sm"
                >
                  <span className="text-foreground min-w-0 truncate pr-2">
                    {item.menuItem.name}
                    {label ? ` (${label})` : ""} × {item.quantity}
                  </span>
                  <span className="font-semibold text-foreground flex-shrink-0">
                    ₹{cartItemPrice(item) * item.quantity}
                  </span>
                </div>
              );
            })}
          </div>
          <Separator />
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>Subtotal</span>
            <span>₹{getSubtotal()}</span>
          </div>
          {discount > 0 && (
            <div className="flex justify-between text-sm font-medium">
              <span className="flex items-center gap-1.5">
                <Badge className="bg-green-100 text-green-700 border-green-200 text-[10px] px-1.5">
                  SAVED
                </Badge>
                Coupon discount
              </span>
              <span className="text-green-600 font-bold">-₹{discount}</span>
            </div>
          )}
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>Delivery</span>
            <span className="text-green-600 font-medium">FREE</span>
          </div>
          <Separator />
          <div className="flex justify-between font-bold text-foreground text-lg">
            <span>Grand Total</span>
            <span className="text-primary">₹{getTotal()}</span>
          </div>
        </div>

        {/* API Error State */}
        {apiError && (
          <div
            data-ocid="checkout.error_state"
            className="bg-destructive/10 border border-destructive/30 rounded-xl p-4 flex items-start gap-3"
          >
            <AlertCircle
              size={16}
              className="text-destructive flex-shrink-0 mt-0.5"
            />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-destructive">
                Order failed
              </p>
              <p className="text-xs text-muted-foreground mt-0.5">{apiError}</p>
            </div>
            <button
              type="submit"
              data-ocid="checkout.retry_button"
              className="flex items-center gap-1.5 text-primary text-xs font-semibold hover:opacity-70 transition-smooth flex-shrink-0"
            >
              <RefreshCw size={13} />
              Retry
            </button>
          </div>
        )}

        {/* Submit */}
        <Button
          type="submit"
          data-ocid="checkout.submit_button"
          disabled={placeOrder.isPending}
          className="w-full bg-primary text-primary-foreground font-bold rounded-xl h-14 text-base shadow-elevated transition-smooth hover:opacity-90"
        >
          {placeOrder.isPending ? (
            <>
              <Loader2 size={16} className="mr-2 animate-spin" />
              <span data-ocid="checkout.loading_state">Placing Order...</span>
            </>
          ) : (
            `Place Order · ₹${getTotal()}`
          )}
        </Button>

        <p className="text-center text-xs text-muted-foreground pb-2">
          🕐 Estimated delivery: 30–45 minutes. By placing an order you agree to
          our terms.
        </p>
      </form>

      {/* WhatsApp alternative */}
      <div className="mt-2 bg-secondary/50 rounded-2xl border border-border p-4 text-center">
        <p className="text-sm text-muted-foreground mb-2">
          Prefer to order directly?
        </p>
        <p className="text-xs text-muted-foreground">
          Tap the <span className="font-bold text-[#25D366]">WhatsApp</span>{" "}
          button at the bottom of the screen to send your order.
        </p>
      </div>
    </div>
  );
}
