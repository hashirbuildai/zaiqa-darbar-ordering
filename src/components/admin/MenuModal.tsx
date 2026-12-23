import { useState } from 'react';
import { X } from 'lucide-react';
import { MENU_CATEGORIES, PHOTO_PRESET_OPTIONS } from '../../data/seed';
import type { MenuCategory, MenuItem, SpiceLevel } from '../../types';

interface MenuModalProps {
  initialItem: MenuItem | null;
  onClose: () => void;
  onSave: (data: Omit<MenuItem, 'id'>, existingId?: string) => void;
}

const SPICE_OPTIONS: SpiceLevel[] = ['None', 'Mild', 'Medium', 'Hot'];

export function MenuModal({ initialItem, onClose, onSave }: MenuModalProps) {
  const [name, setName] = useState(initialItem?.name ?? '');
  const [category, setCategory] = useState<MenuCategory>(
    initialItem?.category ?? 'Karahi & Handi'
  );
  const [price, setPrice] = useState(initialItem ? String(initialItem.price) : '');
  const [servingSize, setServingSize] = useState(initialItem?.servingSize ?? 'Serves 2');
  const [spiceLevel, setSpiceLevel] = useState<SpiceLevel>(
    initialItem?.spiceLevel ?? 'Medium'
  );
  const [description, setDescription] = useState(initialItem?.description ?? '');
  const [image, setImage] = useState(
    initialItem?.image ?? PHOTO_PRESET_OPTIONS[0].value
  );
  const [available, setAvailable] = useState(initialItem?.available ?? true);
  const [featured, setFeatured] = useState(Boolean(initialItem?.featured));
  const [isVeg, setIsVeg] = useState(Boolean(initialItem?.isVeg));
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const numericPrice = Number(price);
    if (!name.trim()) {
      setError('Dish name is required.');
      return;
    }
    if (!Number.isFinite(numericPrice) || numericPrice <= 0) {
      setError('Enter a valid price in Rs greater than 0.');
      return;
    }
    if (!description.trim()) {
      setError('Add a short description for the menu card.');
      return;
    }

    onSave(
      {
        name: name.trim(),
        category,
        price: Math.round(numericPrice),
        servingSize: servingSize.trim() || undefined,
        spiceLevel,
        description: description.trim(),
        image: image.trim() || PHOTO_PRESET_OPTIONS[0].value,
        imagePosition: initialItem?.image === image ? initialItem?.imagePosition : undefined,
        available,
        featured,
        isVeg,
      },
      initialItem?.id
    );
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={initialItem ? 'Edit menu dish' : 'Add menu dish'}
    >
      <button
        type="button"
        onClick={onClose}
        className="absolute inset-0 bg-black/75 backdrop-blur-[2px]"
        aria-label="Close modal"
      />

      <div className="relative z-10 max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-white/10 bg-[#161619] p-6 shadow-2xl">
        <div className="flex items-center justify-between border-b border-white/8 pb-4">
          <h2 className="font-display text-2xl font-semibold text-[#F5F3EF]">
            {initialItem ? 'Edit Dish' : 'Add New Dish'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="flex min-h-[38px] min-w-[38px] items-center justify-center rounded-lg text-[#A3A09A] hover:bg-white/5 hover:text-[#F5F3EF]"
            aria-label="Close modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label htmlFor="dish-name" className="mb-1.5 block text-xs font-medium text-[#A3A09A]">
              Dish Name *
            </label>
            <input
              id="dish-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Chicken White Karahi"
              className="min-h-[42px] w-full rounded-lg border border-white/12 bg-[#111113] px-3.5 text-sm text-[#F5F3EF] focus:border-[#E69B2E] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="dish-cat" className="mb-1.5 block text-xs font-medium text-[#A3A09A]">
                Category
              </label>
              <select
                id="dish-cat"
                value={category}
                onChange={(e) => setCategory(e.target.value as MenuCategory)}
                className="min-h-[42px] w-full rounded-lg border border-white/12 bg-[#111113] px-3 text-sm text-[#F5F3EF] focus:border-[#E69B2E] focus:outline-none"
              >
                {MENU_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="dish-price" className="mb-1.5 block text-xs font-medium text-[#A3A09A]">
                Price (Rs) *
              </label>
              <input
                id="dish-price"
                type="number"
                min={1}
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="1850"
                className="font-mono-tabular min-h-[42px] w-full rounded-lg border border-white/12 bg-[#111113] px-3.5 text-sm text-[#F5F3EF] focus:border-[#E69B2E] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="dish-spice" className="mb-1.5 block text-xs font-medium text-[#A3A09A]">
                Spice Level
              </label>
              <select
                id="dish-spice"
                value={spiceLevel}
                onChange={(e) => setSpiceLevel(e.target.value as SpiceLevel)}
                className="min-h-[42px] w-full rounded-lg border border-white/12 bg-[#111113] px-3 text-sm text-[#F5F3EF] focus:border-[#E69B2E] focus:outline-none"
              >
                {SPICE_OPTIONS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="dish-serving" className="mb-1.5 block text-xs font-medium text-[#A3A09A]">
                Serving Size
              </label>
              <input
                id="dish-serving"
                value={servingSize}
                onChange={(e) => setServingSize(e.target.value)}
                placeholder="Serves 2–3"
                className="min-h-[42px] w-full rounded-lg border border-white/12 bg-[#111113] px-3.5 text-sm text-[#F5F3EF] focus:border-[#E69B2E] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="dish-desc" className="mb-1.5 block text-xs font-medium text-[#A3A09A]">
              Description *
            </label>
            <textarea
              id="dish-desc"
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Short appetizing description for customers..."
              className="w-full rounded-lg border border-white/12 bg-[#111113] px-3.5 py-2 text-sm text-[#F5F3EF] focus:border-[#E69B2E] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="dish-image" className="mb-1.5 block text-xs font-medium text-[#A3A09A]">
              Photo URL (Preset or images.unsplash.com URL)
            </label>
            <input
              id="dish-image"
              value={image}
              onChange={(e) => setImage(e.target.value)}
              placeholder="https://images.unsplash.com/..."
              className="min-h-[42px] w-full rounded-lg border border-white/12 bg-[#111113] px-3.5 text-xs text-[#F5F3EF] focus:border-[#E69B2E] focus:outline-none"
            />
            <div className="mt-2 flex flex-wrap gap-1.5">
              {PHOTO_PRESET_OPTIONS.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => setImage(preset.value)}
                  className={`rounded border px-2 py-1 text-[11px] font-medium transition-colors ${
                    image === preset.value
                      ? 'border-[#E69B2E] bg-[#E69B2E]/15 text-[#E69B2E]'
                      : 'border-white/10 bg-[#111113] text-[#A3A09A] hover:text-[#F5F3EF]'
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-5 pt-1 text-xs text-[#F5F3EF]">
            <label className="inline-flex cursor-pointer items-center gap-2">
              <input
                type="checkbox"
                checked={available}
                onChange={(e) => setAvailable(e.target.checked)}
                className="h-4 w-4 accent-[#E69B2E]"
              />
              Available for ordering
            </label>

            <label className="inline-flex cursor-pointer items-center gap-2">
              <input
                type="checkbox"
                checked={featured}
                onChange={(e) => setFeatured(e.target.checked)}
                className="h-4 w-4 accent-[#E69B2E]"
              />
              Featured on Home
            </label>

            <label className="inline-flex cursor-pointer items-center gap-2">
              <input
                type="checkbox"
                checked={isVeg}
                onChange={(e) => setIsVeg(e.target.checked)}
                className="h-4 w-4 accent-[#E69B2E]"
              />
              Vegetarian
            </label>
          </div>

          {error && (
            <p className="rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-xs text-rose-300">
              {error}
            </p>
          )}

          <div className="flex justify-end gap-2.5 border-t border-white/8 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[42px] rounded-lg border border-white/12 px-4 text-xs font-medium text-[#A3A09A] hover:text-[#F5F3EF]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="min-h-[42px] rounded-lg bg-[#E69B2E] px-5 text-xs font-semibold text-[#111113] hover:bg-[#F0AC43]"
            >
              {initialItem ? 'Save Changes' : 'Add Dish'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
