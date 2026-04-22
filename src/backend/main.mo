import Types "types";
import MenuLib "lib/menu";
import List "mo:core/List";
import MenuApi "mixins/menu-api";
import OrdersApi "mixins/orders-api";
import CouponsApi "mixins/coupons-api";

actor {
  let menuItems : List.List<Types.MenuItem> = List.empty();
  let orders : List.List<Types.Order> = List.empty();

  // Seed menu on first run
  MenuLib.seedMenuItems(menuItems);

  include MenuApi(menuItems);
  include OrdersApi(orders);
  include CouponsApi();
};
