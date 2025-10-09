import { createBrowserRouter } from "react-router";
import Error from "../Pages/Error/Error";
import Home from "../Components/Home/Home";
import AllApps from "../Components/AllApps/AllApps";
import Installation from "../Components/Installation/Installation";
import AppDetails from "../Pages/AppDetails/AppDetails";
import Root from "../Components/Root/root";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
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
      {
        path:"/appdetails/:id",
        Component: AppDetails,
        loader: async()=>{
          const res = await fetch('./appData.json')
          return res.json()
        } 
      }
    ],
  },
]);
