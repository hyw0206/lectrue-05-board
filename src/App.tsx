import { BrowserRouter, Route, Routes } from "react-router";
import Home from "./routes/Home.tsx";
import Detail from "./routes/Detail.tsx";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/:id" element={<Detail />} />
      </Routes>
    </BrowserRouter>
  );
}
