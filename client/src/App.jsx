// File: client/src/App.jsx
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";

import Home from "./components/home";
import Details from "./components/details";
import AddStudent from "./components/add";
import AppLayout from "./layouts/AppLayout";
import Auth from "./components/auth";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<AppLayout />}>
          <Route index element={<Home />} />
          <Route path="/details/:id" element={<Details />} />
          <Route path="/add" element={<AddStudent />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="*" element={<h1>404 - Page Not Found</h1>} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
