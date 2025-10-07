import { createBrowserRouter } from "react-router";
import root from "../Components/Root/root";
import Error from "../Pages/Error/Error";
import Home from "../Components/Home/Home";
import Apps from "../Components/AllApps/Apps";
import Installation from "../Components/Installation/Installation";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: root,
    errorElement: <Error></Error>,
    children: [
      {
        path: "/home",
        index:true,
        Component: Home,
      },
      {
        path: "/apps",
        Component: Apps,
      },
      {
        path: "/install",
        Component: Installation,
      },
    ],
  },
]);
