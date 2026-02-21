import { Outlet } from "react-router-dom"
import AnimatedCursor from "../components/AnimatedCursor"

export default function AppLayout() {
  return (
    <div className="min-h-screen flex text-slate-800">
      <AnimatedCursor />
      <Outlet />
    </div>
  )
}