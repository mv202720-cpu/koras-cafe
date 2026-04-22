import { CATEGORIES, type Category } from "../types";

const categoryEmoji: Record<Category, string> = {
  All: "🍽️",
  Momos: "🥟",
  Burger: "🍔",
  Pizza: "🍕",
  Shakes: "🥤",
  Others: "🍜",
};

interface CategoryFilterProps {
  selected: Category;
  onSelect: (cat: Category) => void;
}

export function CategoryFilter({ selected, onSelect }: CategoryFilterProps) {
  return (
    <div
      className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide"
      data-ocid="category.filter"
      style={{ scrollbarWidth: "none" }}
    >
      {CATEGORIES.map((cat) => (
        <button
          key={cat}
          type="button"
          data-ocid={`category.tab.${cat.toLowerCase()}`}
          onClick={() => onSelect(cat)}
          className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-smooth border ${
            selected === cat
              ? "bg-primary text-primary-foreground border-primary shadow-subtle"
              : "bg-card text-foreground border-border hover:border-primary/50 hover:bg-secondary"
          }`}
        >
          <span>{categoryEmoji[cat]}</span>
          {cat}
        </button>
      ))}
    </div>
  );
}
