import { createBrowserRouter } from "react-router";
import { Login } from "./components/Login";
import { Cadastro } from "./components/Cadastro";
import { Home } from "./components/Home";
import { CadastroProdutos } from "./components/CadastroProdutos";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Login,
  },
  {
    path: "/cadastro",
    Component: Cadastro,
  },
  {
    path: "/home",
    Component: Home,
  },
  {
    path: "/cadastro-produtos",
    Component: CadastroProdutos,
  },
]);
