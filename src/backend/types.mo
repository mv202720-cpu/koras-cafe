module {
  // Menu types
  public type PriceVariant = {
    #single : Nat;
    #halfFull : { half : Nat; full : Nat };
    #twoSizes : { small : Nat; large : Nat };
  };

  public type Category = {
    #momos;
    #burger;
    #pizza;
    #shakes;
    #others;
  };

  public type MenuItem = {
    id : Nat;
    name : Text;
    category : Category;
    price : PriceVariant;
    description : Text;
    isVeg : Bool;
    isBestSeller : Bool;
  };

  // Order types
  public type ItemSize = {
    #half;
    #full;
    #small;
    #large;
    #regular;
  };

  public type OrderItem = {
    itemId : Nat;
    itemName : Text;
    size : ItemSize;
    quantity : Nat;
    unitPrice : Nat;
  };

  public type OrderStatus = {
    #pending;
    #confirmed;
    #preparing;
    #outForDelivery;
    #delivered;
  };

  public type Order = {
    orderId : Text;
    customerName : Text;
    phone : Text;
    address : Text;
    items : [OrderItem];
    paymentMethod : Text;
    couponCode : ?Text;
    subtotal : Nat;
    discount : Nat;
    totalAmount : Nat;
    status : OrderStatus;
    createdAt : Int;
  };

  public type OrderResult = {
    #ok : { orderId : Text; estimatedDelivery : Text; totalAmount : Nat };
    #err : Text;
  };

  // Coupon types
  public type CouponResult = {
    #ok : { discount : Nat; description : Text };
    #err : Text;
  };
};
