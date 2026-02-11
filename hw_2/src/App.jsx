import { BrowserRouter, Routes, Route } from "react-router-dom";
import UsersPage from "./pages/UsersPage";
import UsersProfilePage from "./pages/UsersProfilePage";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<UsersPage />} />
        <Route path="/users/:id" element={<UsersProfilePage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
