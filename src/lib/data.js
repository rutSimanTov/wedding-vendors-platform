import categories from '../data/categories.json';
import cities from '../data/cities.json';
const mods = import.meta.glob('../data/vendors/*.json', { eager: true });
export const vendors = Object.values(mods).map((m) => m.default);
export { categories, cities };
export const cityName = (id) => cities.find((c) => c.id === id)?.he ?? id;
export const catName = (id) => categories.find((c) => c.id === id)?.he ?? id;
