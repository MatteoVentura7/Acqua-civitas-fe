import { BrowserRouter, Routes, Route } from "react-router-dom";

import { FavoritesProvider } from "./context/FavoritesContext";
// Layouts
import DefaultLayout from "./layouts/DefaultLayout";
// Pages
import HomePage from "./pages/HomePage";
import FavoritesPage from "./pages/FavoritesPage";

import PageNotFound from "./pages/PageNotFound";

export default function App() {
  return (
    <FavoritesProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<DefaultLayout />}>
            <Route index element={<HomePage />} />
            <Route path="/favorites" element={<FavoritesPage />} />
          </Route>
          <Route path="*" element={<PageNotFound />} />
        </Routes>
      </BrowserRouter>
    </FavoritesProvider>
  );
}
