import Types "../types";
import List "mo:core/List";

module {
  public func seedMenuItems(items : List.List<Types.MenuItem>) {
    // MOMOS
    items.add({ id = 1; name = "Soya Steam Momos"; category = #momos; price = #halfFull({ half = 45; full = 60 }); description = "Steamed momos with soya filling"; isVeg = true; isBestSeller = false });
    items.add({ id = 2; name = "Veg Steam Momos"; category = #momos; price = #halfFull({ half = 45; full = 60 }); description = "Steamed momos with fresh vegetables"; isVeg = true; isBestSeller = true });
    items.add({ id = 3; name = "Paneer Steam Momos"; category = #momos; price = #halfFull({ half = 55; full = 80 }); description = "Steamed momos with paneer filling"; isVeg = true; isBestSeller = false });
    items.add({ id = 4; name = "Soya Butter Momos"; category = #momos; price = #halfFull({ half = 55; full = 70 }); description = "Butter tossed momos with soya filling"; isVeg = true; isBestSeller = false });
    items.add({ id = 5; name = "Veg Butter Momos"; category = #momos; price = #halfFull({ half = 55; full = 70 }); description = "Butter tossed momos with vegetables"; isVeg = true; isBestSeller = false });
    items.add({ id = 6; name = "Paneer Butter Momos"; category = #momos; price = #halfFull({ half = 65; full = 90 }); description = "Butter tossed momos with paneer"; isVeg = true; isBestSeller = true });
    items.add({ id = 7; name = "Soya Fry Momos"; category = #momos; price = #halfFull({ half = 55; full = 70 }); description = "Crispy fried momos with soya filling"; isVeg = true; isBestSeller = false });
    items.add({ id = 8; name = "Veg Fry Momos"; category = #momos; price = #halfFull({ half = 55; full = 70 }); description = "Crispy fried momos with vegetables"; isVeg = true; isBestSeller = false });
    items.add({ id = 9; name = "Soya Pan Fry Momos"; category = #momos; price = #halfFull({ half = 80; full = 120 }); description = "Pan fried momos with soya filling"; isVeg = true; isBestSeller = false });
    items.add({ id = 10; name = "Veg Pan Fry Momos"; category = #momos; price = #halfFull({ half = 80; full = 120 }); description = "Pan fried momos with vegetables"; isVeg = true; isBestSeller = true });
    items.add({ id = 11; name = "Paneer Pan Fry Momos"; category = #momos; price = #halfFull({ half = 100; full = 130 }); description = "Pan fried momos with paneer"; isVeg = true; isBestSeller = false });
    items.add({ id = 12; name = "Soya Kurkure Momos"; category = #momos; price = #halfFull({ half = 70; full = 90 }); description = "Crispy kurkure style momos with soya"; isVeg = true; isBestSeller = false });
    items.add({ id = 13; name = "Veg Kurkure Momos"; category = #momos; price = #halfFull({ half = 70; full = 90 }); description = "Crispy kurkure style momos with vegetables"; isVeg = true; isBestSeller = true });
    items.add({ id = 14; name = "Paneer Kurkure Momos"; category = #momos; price = #halfFull({ half = 90; full = 120 }); description = "Crispy kurkure style momos with paneer"; isVeg = true; isBestSeller = false });
    items.add({ id = 15; name = "Soya Afghani Momos"; category = #momos; price = #halfFull({ half = 110; full = 150 }); description = "Afghani style creamy momos with soya"; isVeg = true; isBestSeller = false });
    items.add({ id = 16; name = "Veg Afghani Momos"; category = #momos; price = #halfFull({ half = 110; full = 150 }); description = "Afghani style creamy momos with vegetables"; isVeg = true; isBestSeller = true });
    items.add({ id = 17; name = "Paneer Afghani Momos"; category = #momos; price = #halfFull({ half = 140; full = 180 }); description = "Afghani style creamy momos with paneer"; isVeg = true; isBestSeller = true });

    // BURGERS
    items.add({ id = 18; name = "Veg Tikki Burger"; category = #burger; price = #single(50); description = "Classic veg tikki burger"; isVeg = true; isBestSeller = false });
    items.add({ id = 19; name = "Cheese Veg Tikki"; category = #burger; price = #single(60); description = "Veg tikki burger with extra cheese"; isVeg = true; isBestSeller = false });
    items.add({ id = 20; name = "Paneer Tikki"; category = #burger; price = #single(80); description = "Soft paneer tikki burger"; isVeg = true; isBestSeller = true });
    items.add({ id = 21; name = "Paneer Cheese Tikki"; category = #burger; price = #single(90); description = "Paneer tikki burger with extra cheese"; isVeg = true; isBestSeller = false });
    items.add({ id = 22; name = "Veg Spicy Burger"; category = #burger; price = #single(60); description = "Spicy veg burger with chilli sauce"; isVeg = true; isBestSeller = false });
    items.add({ id = 23; name = "Veg Spicy Cheese"; category = #burger; price = #single(70); description = "Spicy veg burger with cheese"; isVeg = true; isBestSeller = false });
    items.add({ id = 24; name = "Koras Special Burger"; category = #burger; price = #single(90); description = "Our signature special burger"; isVeg = true; isBestSeller = true });
    items.add({ id = 25; name = "Kurkure Burger"; category = #burger; price = #single(110); description = "Crispy kurkure style burger"; isVeg = true; isBestSeller = true });
    items.add({ id = 26; name = "Extra Cheese"; category = #burger; price = #single(10); description = "Add extra cheese to your burger"; isVeg = true; isBestSeller = false });

    // PIZZAS
    items.add({ id = 27; name = "Tomato Pizza"; category = #pizza; price = #twoSizes({ small = 120; large = 170 }); description = "Classic tomato pizza with fresh toppings"; isVeg = true; isBestSeller = false });
    items.add({ id = 28; name = "Onion Pizza"; category = #pizza; price = #twoSizes({ small = 120; large = 170 }); description = "Pizza topped with caramelized onions"; isVeg = true; isBestSeller = false });
    items.add({ id = 29; name = "Corn Pizza"; category = #pizza; price = #twoSizes({ small = 120; large = 170 }); description = "Sweet corn pizza with cheese"; isVeg = true; isBestSeller = false });
    items.add({ id = 30; name = "Cheesy Pizza"; category = #pizza; price = #twoSizes({ small = 130; large = 190 }); description = "Extra cheesy pizza loaded with mozzarella"; isVeg = true; isBestSeller = true });
    items.add({ id = 31; name = "Veggie Pizza"; category = #pizza; price = #twoSizes({ small = 130; large = 190 }); description = "Pizza with a mix of fresh vegetables"; isVeg = true; isBestSeller = false });
    items.add({ id = 32; name = "Mexican Pizza"; category = #pizza; price = #twoSizes({ small = 140; large = 200 }); description = "Spicy Mexican style pizza"; isVeg = true; isBestSeller = true });
    items.add({ id = 33; name = "Paneer Pizza"; category = #pizza; price = #twoSizes({ small = 150; large = 210 }); description = "Pizza topped with soft paneer cubes"; isVeg = true; isBestSeller = false });
    items.add({ id = 34; name = "Supreme Pizza"; category = #pizza; price = #twoSizes({ small = 150; large = 230 }); description = "Loaded supreme pizza with all toppings"; isVeg = true; isBestSeller = true });

    // SHAKES
    items.add({ id = 35; name = "Vanilla Shake"; category = #shakes; price = #single(80); description = "Classic creamy vanilla milkshake"; isVeg = true; isBestSeller = false });
    items.add({ id = 36; name = "Cold Coffee"; category = #shakes; price = #single(80); description = "Refreshing cold coffee shake"; isVeg = true; isBestSeller = true });
    items.add({ id = 37; name = "Strawberry Shake"; category = #shakes; price = #single(80); description = "Fresh strawberry milkshake"; isVeg = true; isBestSeller = false });
    items.add({ id = 38; name = "Chocolate Shake"; category = #shakes; price = #single(80); description = "Rich chocolate milkshake"; isVeg = true; isBestSeller = true });
    items.add({ id = 39; name = "Butterscotch Shake"; category = #shakes; price = #single(90); description = "Creamy butterscotch milkshake"; isVeg = true; isBestSeller = false });
    items.add({ id = 40; name = "Choco Chip Shake"; category = #shakes; price = #single(90); description = "Chocolate shake with choco chips"; isVeg = true; isBestSeller = false });
    items.add({ id = 41; name = "Paan Shake"; category = #shakes; price = #single(80); description = "Unique paan flavoured milkshake"; isVeg = true; isBestSeller = false });
    items.add({ id = 42; name = "Oreo Shake"; category = #shakes; price = #single(100); description = "Creamy Oreo cookie milkshake"; isVeg = true; isBestSeller = true });
    items.add({ id = 43; name = "KitKat Shake"; category = #shakes; price = #single(110); description = "KitKat chocolate milkshake"; isVeg = true; isBestSeller = false });

    // OTHERS
    items.add({ id = 44; name = "White Sauce Pasta"; category = #others; price = #halfFull({ half = 110; full = 150 }); description = "Creamy white sauce pasta"; isVeg = true; isBestSeller = true });
    items.add({ id = 45; name = "French Fries"; category = #others; price = #twoSizes({ small = 60; large = 90 }); description = "Golden crispy french fries"; isVeg = true; isBestSeller = true });
    items.add({ id = 46; name = "Spring Roll"; category = #others; price = #single(40); description = "Crispy vegetable spring rolls"; isVeg = true; isBestSeller = false });
    items.add({ id = 47; name = "Kurkure Spring Roll"; category = #others; price = #single(50); description = "Extra crispy kurkure spring rolls"; isVeg = true; isBestSeller = false });
    items.add({ id = 48; name = "Manchurian"; category = #others; price = #halfFull({ half = 80; full = 120 }); description = "Indo-Chinese vegetable manchurian"; isVeg = true; isBestSeller = false });
    items.add({ id = 49; name = "Chilli Potato"; category = #others; price = #halfFull({ half = 70; full = 110 }); description = "Spicy Indo-Chinese chilli potato"; isVeg = true; isBestSeller = true });
    items.add({ id = 50; name = "Hakka Noodles"; category = #others; price = #single(70); description = "Classic hakka style noodles"; isVeg = true; isBestSeller = false });
    items.add({ id = 51; name = "Veg Noodles"; category = #others; price = #single(70); description = "Stir fried vegetable noodles"; isVeg = true; isBestSeller = false });
    items.add({ id = 52; name = "Singapore Noodles"; category = #others; price = #single(80); description = "Spicy Singapore style noodles"; isVeg = true; isBestSeller = false });
    items.add({ id = 53; name = "Butter Masala Maggi"; category = #others; price = #single(50); description = "Buttery masala maggi noodles"; isVeg = true; isBestSeller = false });
    items.add({ id = 54; name = "Veg Maggi"; category = #others; price = #single(70); description = "Vegetable loaded maggi noodles"; isVeg = true; isBestSeller = false });
    items.add({ id = 55; name = "Veg Cheese Sandwich"; category = #others; price = #single(80); description = "Grilled vegetable cheese sandwich"; isVeg = true; isBestSeller = false });
    items.add({ id = 56; name = "Paneer Cheese Sandwich"; category = #others; price = #single(100); description = "Grilled paneer cheese sandwich"; isVeg = true; isBestSeller = false });
    items.add({ id = 57; name = "Extra Cheese (Others)"; category = #others; price = #single(15); description = "Add extra cheese"; isVeg = true; isBestSeller = false });
  };

  public func categoryMatches(item : Types.MenuItem, categoryText : Text) : Bool {
    switch (categoryText) {
      case "momos" { switch (item.category) { case (#momos) true; case _ false } };
      case "burger" { switch (item.category) { case (#burger) true; case _ false } };
      case "pizza" { switch (item.category) { case (#pizza) true; case _ false } };
      case "shakes" { switch (item.category) { case (#shakes) true; case _ false } };
      case "others" { switch (item.category) { case (#others) true; case _ false } };
      case _ false;
    };
  };

  public func toPublicCategory(cat : Types.Category) : Text {
    switch (cat) {
      case (#momos) "momos";
      case (#burger) "burger";
      case (#pizza) "pizza";
      case (#shakes) "shakes";
      case (#others) "others";
    };
  };

  public func toPublicSize(size : Types.ItemSize) : Text {
    switch (size) {
      case (#half) "half";
      case (#full) "full";
      case (#small) "small";
      case (#large) "large";
      case (#regular) "regular";
    };
  };

  public func toPublicStatus(status : Types.OrderStatus) : Text {
    switch (status) {
      case (#pending) "pending";
      case (#confirmed) "confirmed";
      case (#preparing) "preparing";
      case (#outForDelivery) "outForDelivery";
      case (#delivered) "delivered";
    };
  };
};
