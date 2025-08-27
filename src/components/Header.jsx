import MainNav from "./MainNav";
import { useFavorites } from "../context/FavoritesContext";
import { Link } from "react-router-dom";

export default function Header() {
  const { favorites } = useFavorites();
  return (
    <header className="bg-[#F4EFE8] text-white pl-14 pr-14 pt-5 pb-5  sticky top-0 z-50">
      <div className="flex items-center justify-between ">
        <img className="w-24" src="public\logoAqua.png" alt="" />
        <div className="flex items-center gap-10">
          <Link to="/favorites">
            <span className="text-3xl">
              <i class="fa-solid fa-heart text-red-600  "></i>
            </span>
            {favorites.length > 0 && (
              <span className=" bg-red-500 text-white rounded-full px-2 text-xs">
                {favorites.length}
              </span>
            )}
          </Link>
          <i class="fa-solid fa-cart-shopping text-black text-2xl"></i>
        </div>
      </div>
      <div className="flex justify-center">
        <MainNav />
      </div>
    </header>
  );
}
