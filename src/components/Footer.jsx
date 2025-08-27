export default function Footer() {
  return (
    <footer>
      <div className="mt-20" id="contact">
        <hr />
        <h1 className="text-center font-bold mt-20 text-4xl">
          Iscriviti alla Newsletter
        </h1>
        <p className="text-center mt-4 text-lg">
          Resta aggiornato sulle nostre ultime etichette e offerte speciali.
        </p>
        <form className="flex justify-center mt-4 pb-20">
          <input
            type="email"
            placeholder="Inserisci la tua email"
            className="border px-4 py-2 "
          />
          <button
            type="submit"
            className="bg-gray-800 text-white px-4 cursor-pointer hover:bg-gray-900 transition-colors duration-300 "
          >
            Iscriviti
          </button>
        </form>
      </div>
      <div className="bg-[#EBEAE6]">
        <nav>
          <ul className="flex gap-x-6 text-mg text-gray-700 justify-center pt-10 ">
            <li className="hover:text-gray-950 transition-colors duration-300">
              <a href="">PRIVACY POLICY</a>
            </li>

            <li className="hover:text-gray-950 transition-colors duration-300">
              <a href="">PERSONAL DATA POLICY</a>
            </li>
            <li className="hover:text-gray-950 transition-colors duration-300">
              <a href="#shop">ACQUISTA VINO</a>
            </li>
            <li className="hover:text-gray-950 transition-colors duration-300">
              <a href="">HOME PAGE</a>
            </li>
            <li className="hover:text-gray-950 transition-colors duration-300">
              <a href="#about">CHI SIAMO</a>
            </li>
          </ul>
        </nav>
        <h3 className="text-center pt-5 text-gray-700">SEGUICI SUI SOCIAL</h3>
        <div className="flex justify-center gap-x-6 pt-5 pb-10">
          <i className="fa-brands fa-instagram text-blue-500 text-4xl"></i>
          <i className="fa-brands fa-facebook text-blue-500 text-4xl"></i>
          <i className="fa-brands fa-youtube text-blue-500 text-4xl"></i>
          <i className="fa-brands fa-tiktok text-blue-500 text-4xl"></i>
        </div>
      </div>
    </footer>
  );
}
