import Types "../types";
import MenuLib "../lib/menu";
import List "mo:core/List";

mixin (menuItems : List.List<Types.MenuItem>) {

  public type PriceVariantPublic = {
    #single : Nat;
    #halfFull : { half : Nat; full : Nat };
    #twoSizes : { small : Nat; large : Nat };
  };

  public type MenuItemPublic = {
    id : Nat;
    name : Text;
    category : Text;
    price : PriceVariantPublic;
    description : Text;
    isVeg : Bool;
    isBestSeller : Bool;
  };

  func toPublicItem(item : Types.MenuItem) : MenuItemPublic {
    {
      id = item.id;
      name = item.name;
      category = MenuLib.toPublicCategory(item.category);
      price = item.price;
      description = item.description;
      isVeg = item.isVeg;
      isBestSeller = item.isBestSeller;
    };
  };

  public query func getMenuItems() : async [MenuItemPublic] {
    menuItems.map<Types.MenuItem, MenuItemPublic>(toPublicItem).toArray();
  };

  public query func getMenuItemsByCategory(category : Text) : async [MenuItemPublic] {
    menuItems.filter(func(item) { MenuLib.categoryMatches(item, category) })
      .map<Types.MenuItem, MenuItemPublic>(toPublicItem)
      .toArray();
  };
};
