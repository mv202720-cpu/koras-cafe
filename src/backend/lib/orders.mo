import Types "../types";
import List "mo:core/List";
import Time "mo:core/Time";
import Nat "mo:core/Nat";

module {
  public func generateOrderId(counter : Nat) : Text {
    "ORD-" # (1000 + counter).toText();
  };

  public func applyDiscount(subtotal : Nat, discount : Nat) : Nat {
    if (discount >= subtotal) 0 else subtotal - discount;
  };

  public func calcSubtotal(items : [Types.OrderItem]) : Nat {
    var total : Nat = 0;
    for (item in items.vals()) {
      total += item.unitPrice * item.quantity;
    };
    total;
  };

  public func buildOrder(
    orderId : Text,
    customerName : Text,
    phone : Text,
    address : Text,
    items : [Types.OrderItem],
    paymentMethod : Text,
    couponCode : ?Text,
    subtotal : Nat,
    discount : Nat,
  ) : Types.Order {
    {
      orderId;
      customerName;
      phone;
      address;
      items;
      paymentMethod;
      couponCode;
      subtotal;
      discount;
      totalAmount = applyDiscount(subtotal, discount);
      status = #confirmed;
      createdAt = Time.now();
    };
  };

  public func findOrder(orders : List.List<Types.Order>, orderId : Text) : ?Types.Order {
    orders.find(func(o) { o.orderId == orderId });
  };
};
