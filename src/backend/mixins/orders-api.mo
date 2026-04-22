import Types "../types";
import OrdersLib "../lib/orders";
import CouponsLib "../lib/coupons";
import List "mo:core/List";
import Nat "mo:core/Nat";

mixin (orders : List.List<Types.Order>) {
  var orderCounter : Nat = 0;

  public type OrderItemInput = {
    itemId : Nat;
    itemName : Text;
    size : Text;
    quantity : Nat;
    unitPrice : Nat;
  };

  public type OrderPublic = {
    orderId : Text;
    customerName : Text;
    phone : Text;
    address : Text;
    items : [OrderItemInput];
    paymentMethod : Text;
    couponCode : ?Text;
    subtotal : Nat;
    discount : Nat;
    totalAmount : Nat;
    status : Text;
    createdAt : Int;
  };

  func parseSize(s : Text) : Types.ItemSize {
    switch (s) {
      case "half" #half;
      case "full" #full;
      case "small" #small;
      case "large" #large;
      case _ #regular;
    };
  };

  func toInternalItem(i : OrderItemInput) : Types.OrderItem {
    {
      itemId = i.itemId;
      itemName = i.itemName;
      size = parseSize(i.size);
      quantity = i.quantity;
      unitPrice = i.unitPrice;
    };
  };

  func toPublicOrderItem(i : Types.OrderItem) : OrderItemInput {
    {
      itemId = i.itemId;
      itemName = i.itemName;
      size = switch (i.size) {
        case (#half) "half";
        case (#full) "full";
        case (#small) "small";
        case (#large) "large";
        case (#regular) "regular";
      };
      quantity = i.quantity;
      unitPrice = i.unitPrice;
    };
  };

  func toPublicOrder(o : Types.Order) : OrderPublic {
    {
      orderId = o.orderId;
      customerName = o.customerName;
      phone = o.phone;
      address = o.address;
      items = o.items.map<Types.OrderItem, OrderItemInput>(toPublicOrderItem);
      paymentMethod = o.paymentMethod;
      couponCode = o.couponCode;
      subtotal = o.subtotal;
      discount = o.discount;
      totalAmount = o.totalAmount;
      status = switch (o.status) {
        case (#pending) "pending";
        case (#confirmed) "confirmed";
        case (#preparing) "preparing";
        case (#outForDelivery) "outForDelivery";
        case (#delivered) "delivered";
      };
      createdAt = o.createdAt;
    };
  };

  public func placeOrder(
    customerName : Text,
    phone : Text,
    address : Text,
    itemInputs : [OrderItemInput],
    paymentMethod : Text,
    couponCode : ?Text,
  ) : async Types.OrderResult {
    if (customerName == "") return #err("Customer name is required");
    if (phone == "") return #err("Phone number is required");
    if (address == "") return #err("Delivery address is required");
    if (itemInputs.size() == 0) return #err("Order must contain at least one item");

    let internalItems = itemInputs.map(toInternalItem);
    let subtotal = OrdersLib.calcSubtotal(internalItems);

    let discount : Nat = switch (couponCode) {
      case (?code) {
        switch (CouponsLib.validate(code)) {
          case (#ok(result)) result.discount;
          case (#err(_)) 0;
        };
      };
      case null 0;
    };

    orderCounter += 1;
    let orderId = OrdersLib.generateOrderId(orderCounter);
    let order = OrdersLib.buildOrder(orderId, customerName, phone, address, internalItems, paymentMethod, couponCode, subtotal, discount);
    orders.add(order);

    #ok({
      orderId;
      estimatedDelivery = "30 mins";
      totalAmount = order.totalAmount;
    });
  };

  public query func getOrder(orderId : Text) : async ?OrderPublic {
    switch (OrdersLib.findOrder(orders, orderId)) {
      case (?o) ?toPublicOrder(o);
      case null null;
    };
  };

  public query func getAllOrders() : async [OrderPublic] {
    orders.map<Types.Order, OrderPublic>(toPublicOrder).toArray();
  };
};
