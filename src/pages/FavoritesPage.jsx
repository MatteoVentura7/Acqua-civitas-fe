import { useFavorites } from "../context/FavoritesContext";

export default function FavoritesPage() {
  const { favorites, removeFavorite } = useFavorites();

  if (favorites.length === 0)
    return <div className="text-center mt-10">Nessun preferito.</div>;

  return (
    <div className="mt-10">
      <h2 className="text-2xl text-center mb-6">I tuoi preferiti</h2>
      <ul className="flex flex-wrap justify-center gap-10">
        {favorites.map((item) => (
          <li key={item.id} className="relative">
            <img
              src={`public/${item.title}.png`}
              alt=""
              className="h-152 w-64 rounded-lg shadow-lg object-fill"
            />
            <button
              className="absolute top-2 right-2 text-2xl"
              onClick={() => removeFavorite(item.id)}
              aria-label="Rimuovi dai preferiti"
            >
              ❌
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
