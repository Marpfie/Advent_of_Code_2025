import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import "./index.scss"
import { BrowserRouter, Routes, Route } from "react-router-dom"
import { AppLayout } from "./Layout.tsx"
import { Advent } from "./pages/Advent.tsx"
import { Day } from "./pages/Day.tsx"

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AppLayout />}>
          <Route index element={<Advent />} />
          <Route path="day/:id" element={<Day />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>
)
