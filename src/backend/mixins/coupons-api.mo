import CouponsLib "../lib/coupons";

mixin () {
  public query func validateCoupon(code : Text) : async { #ok : { discount : Nat; description : Text }; #err : Text } {
    CouponsLib.validate(code);
  };
};
