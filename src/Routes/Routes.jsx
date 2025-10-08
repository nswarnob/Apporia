import { createBrowserRouter } from "react-router";
import root from "../Components/Root/root";
import Error from "../Pages/Error/Error";
import Home from "../Components/Home/Home";
import AllApps from "../Components/AllApps/AllApps";
import Installation from "../Components/Installation/Installation";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: root,
    errorElement: <Error></Error>,
    children: [
      {
        index:true,
        Component: Home,
        loader: async()=>{
          const res = await fetch('./appData.json')
          return res.json()
        } 
      },
      {
        path: "/apps",
        Component: AllApps,
        loader: async()=>{
          const res = await fetch('./appData.json')
          return res.json()
        } 
      },
      {
        path: "/install",
        Component: Installation,
      },
    ],
  },
]);
