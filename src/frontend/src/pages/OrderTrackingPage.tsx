import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useNavigate, useParams } from "@tanstack/react-router";
import {
  Bike,
  CheckCircle,
  Circle,
  Clock,
  Home,
  MapPin,
  Package,
  Phone,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useGetOrder } from "../hooks/useOrders";
import type { Order } from "../types";

const STEPS = [
  { icon: CheckCircle, label: "Confirmed", key: "confirmed" },
  { icon: Package, label: "Preparing", key: "preparing" },
  { icon: Bike, label: "On the Way", key: "on_the_way" },
  { icon: MapPin, label: "Delivered", key: "delivered" },
];

function getStepIndex(status: string): number {
  const map: Record<string, number> = {
    placed: 0,
    confirmed: 0,
    preparing: 1,
    out_for_delivery: 2,
    on_the_way: 2,
    delivered: 3,
  };
  return map[status.toLowerCase()] ?? 0;
}

function StatusIcon({
  Icon,
  done,
  active,
}: {
  Icon: React.ElementType;
  done: boolean;
  active: boolean;
}) {
  if (active) {
    return (
      <div className="relative w-9 h-9">
        <div className="absolute inset-0 rounded-full bg-primary/20 animate-ping" />
        <div className="relative w-9 h-9 rounded-full bg-primary flex items-center justify-center shadow-elevated">
          <Icon size={15} className="text-primary-foreground" />
        </div>
      </div>
    );
  }
  if (done) {
    return (
      <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center shadow-subtle">
        <Icon size={15} className="text-primary-foreground" />
      </div>
    );
  }
  return (
    <div className="w-9 h-9 rounded-full bg-muted border-2 border-border flex items-center justify-center">
      <Circle size={14} className="text-muted-foreground" />
    </div>
  );
}

function OrderDetailsCard({ order }: { order: Order }) {
  return (
    <div className="bg-card rounded-2xl border border-border p-5 space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="font-bold text-foreground font-display">
          Order Details
        </h2>
        <span className="text-xs text-muted-foreground">
          #{order.orderId.slice(-8)}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
        <span className="text-muted-foreground">Customer</span>
        <span className="text-foreground font-medium text-right">
          {order.customerName}
        </span>

        <span className="text-muted-foreground">Phone</span>
        <span className="text-foreground text-right">{order.phone}</span>

        <span className="text-muted-foreground">Payment</span>
        <span className="text-foreground text-right capitalize">
          {order.paymentMethod}
        </span>

        {order.couponCode && (
          <>
            <span className="text-muted-foreground">Coupon</span>
            <span className="text-primary font-semibold text-right">
              {order.couponCode}
            </span>
          </>
        )}

        {order.discount > 0 && (
          <>
            <span className="text-muted-foreground">Discount</span>
            <span className="text-green-600 font-semibold text-right">
              -₹{order.discount}
            </span>
          </>
        )}

        <span className="text-muted-foreground font-semibold">Total</span>
        <span className="text-primary font-bold text-right text-base">
          ₹{order.totalAmount}
        </span>
      </div>

      <div className="bg-secondary/60 rounded-xl p-3 flex gap-2">
        <MapPin size={14} className="text-primary shrink-0 mt-0.5" />
        <div>
          <p className="text-xs text-muted-foreground mb-0.5">Delivering to</p>
          <p className="text-sm text-foreground font-medium leading-snug">
            {order.address}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function OrderTrackingPage() {
  const { orderId } = useParams({ from: "/order-tracking/$orderId" });
  const navigate = useNavigate();
  const { data: order, isLoading } = useGetOrder(orderId);

  // Fake auto-advance timer (visual only, overrides backend status for display)
  const [fakeStep, setFakeStep] = useState<number | null>(null);
  useEffect(() => {
    if (!order) return;
    const baseStep = getStepIndex(order.status);
    if (baseStep >= 2) {
      setFakeStep(null);
      return;
    }
    let elapsed = 0;
    const interval = setInterval(() => {
      elapsed += 1;
      if (elapsed >= 30) {
        setFakeStep(2); // On the Way
      } else if (elapsed >= 10) {
        setFakeStep(1); // Preparing
      } else {
        setFakeStep(baseStep);
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [order]);

  const displayStep =
    fakeStep !== null ? fakeStep : order ? getStepIndex(order.status) : 0;

  if (isLoading) {
    return (
      <div
        data-ocid="order_tracking.loading_state"
        className="max-w-lg mx-auto px-4 py-8 space-y-4"
      >
        <Skeleton className="h-8 w-48 rounded-xl" />
        <Skeleton className="h-40 rounded-2xl" />
        <Skeleton className="h-52 rounded-2xl" />
      </div>
    );
  }

  if (!order) {
    return (
      <div
        data-ocid="order_tracking.error_state"
        className="max-w-lg mx-auto px-4 py-16 flex flex-col items-center text-center"
      >
        <div className="w-20 h-20 rounded-full bg-secondary flex items-center justify-center text-4xl mb-5">
          🔍
        </div>
        <h2 className="text-xl font-bold text-foreground font-display mb-2">
          Order Not Found
        </h2>
        <p className="text-muted-foreground text-sm mb-1">
          We couldn't find order with ID:
        </p>
        <p className="text-primary font-mono font-semibold text-sm mb-6 bg-secondary px-3 py-1 rounded-lg">
          {orderId}
        </p>
        <Button
          data-ocid="order_tracking.go_home_button"
          className="bg-primary text-primary-foreground rounded-xl font-semibold px-6 h-11"
          onClick={() => void navigate({ to: "/" })}
        >
          <Home size={15} className="mr-2" />
          Go to Home
        </Button>
      </div>
    );
  }

  const progressPct = (displayStep / (STEPS.length - 1)) * 100;

  return (
    <div
      className="max-w-lg mx-auto px-4 py-6 pb-28 md:pb-8"
      data-ocid="order_tracking.page"
    >
      {/* Header */}
      <div className="text-center mb-6">
        <div className="w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center text-3xl mx-auto mb-3 shadow-elevated">
          🛵
        </div>
        <h1 className="text-2xl font-bold text-foreground font-display">
          Order Tracking
        </h1>
        <p className="text-muted-foreground text-sm mt-1">
          Live order status for #{order.orderId.slice(-8)}
        </p>
      </div>

      {/* Status Card */}
      <div
        className="bg-card rounded-2xl border border-border p-5 mb-4"
        data-ocid="order_tracking.status_card"
      >
        <div className="flex items-center justify-between mb-5">
          <span className="font-bold text-foreground">Status</span>
          <span className="bg-primary/10 text-primary border border-primary/20 text-xs font-bold px-3 py-1 rounded-full capitalize">
            {STEPS[displayStep]?.label ?? order.status.replace(/_/g, " ")}
          </span>
        </div>

        {/* Step tracker */}
        <div className="relative">
          {/* Background line */}
          <div className="absolute top-[18px] left-[18px] right-[18px] h-0.5 bg-border" />
          {/* Progress line */}
          <div
            className="absolute top-[18px] left-[18px] h-0.5 bg-primary transition-all duration-700 ease-out"
            style={{
              width: `calc(${progressPct}% - 36px + ${progressPct === 0 ? 0 : 36}px)`,
            }}
          />

          <div className="relative flex items-start justify-between">
            {STEPS.map((step, i) => {
              const Icon = step.icon;
              const done = i < displayStep;
              const active = i === displayStep;
              return (
                <div
                  key={step.key}
                  className="flex flex-col items-center gap-2 z-10"
                  data-ocid={`tracking.step.${i + 1}`}
                >
                  <StatusIcon Icon={Icon} done={done} active={active} />
                  <span
                    className={`text-[10px] font-semibold text-center leading-tight max-w-[56px] ${
                      done || active ? "text-primary" : "text-muted-foreground"
                    }`}
                  >
                    {step.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {order.estimatedDelivery && (
          <div className="flex items-center gap-2 mt-5 bg-secondary/60 rounded-xl px-3 py-2 border border-border">
            <Clock size={14} className="text-primary shrink-0" />
            <span className="text-sm text-foreground">
              Est. delivery: <strong>{order.estimatedDelivery}</strong>
            </span>
          </div>
        )}

        {/* Fake progress info */}
        {displayStep < 3 && (
          <p className="text-xs text-muted-foreground text-center mt-3">
            {displayStep === 0 &&
              "Your order has been confirmed. We're getting started! 🎉"}
            {displayStep === 1 &&
              "Our chefs are preparing your delicious order! 👨‍🍳"}
            {displayStep === 2 && "Your order is on its way to you! 🛵"}
          </p>
        )}
        {displayStep === 3 && (
          <p className="text-xs text-green-600 font-semibold text-center mt-3">
            ✅ Delivered! Enjoy your meal!
          </p>
        )}
      </div>

      {/* Order Details */}
      <OrderDetailsCard order={order} />

      {/* CTAs */}
      <div className="flex gap-3 mt-4">
        <a
          href={`tel:${order.phone}`}
          data-ocid="order_tracking.call_button"
          className="flex-1"
        >
          <Button
            variant="outline"
            className="w-full rounded-xl h-12 font-semibold border-border hover:bg-secondary/60 transition-smooth"
          >
            <Phone size={15} className="mr-2 text-primary" />
            Call Us
          </Button>
        </a>
        <Button
          data-ocid="order_tracking.order_again_button"
          className="flex-1 bg-primary text-primary-foreground font-bold rounded-xl h-12 shadow-subtle"
          onClick={() => void navigate({ to: "/menu" })}
        >
          Order Again 🥟
        </Button>
      </div>
    </div>
  );
}
