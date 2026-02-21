import { createBrowserRouter } from "react-router-dom"
import AppLayout from "../layouts/AppLayout"
import RegionPage from "../pages/RegionPage"

const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      {
        index: true,
        element: <RegionPage />,
        loader: async () => {
          const res = await fetch("/data/indonesia_regions.json")
          return res.json()
        }
      }
    ]
  }
])

export default router