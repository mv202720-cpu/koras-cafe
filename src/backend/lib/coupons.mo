module {
  public func validate(code : Text) : { #ok : { discount : Nat; description : Text }; #err : Text } {
    switch (code) {
      case "FLAT50" {
        #ok({ discount = 50; description = "FLAT50 – ₹50 off on your order" });
      };
      case _ {
        #err("Invalid or expired coupon code");
      };
    };
  };
};
