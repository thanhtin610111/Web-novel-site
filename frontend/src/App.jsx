import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Detail from './pages/Detail.jsx';
import Index from './pages/index.jsx';
import NovelList from './pages/NovelList.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import EditProfile from './pages/EditProfile';
import Dashboard from './pages/Dashboard.jsx';
const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/chapter/:id" element={<Detail />} />
        <Route path="/list/:id" element={<NovelList />} />
        <Route path="/Register" element={<Register />} />
        <Route path="/Login" element={<Login />} />
        <Route path="/profile/edit" element={<EditProfile />} />
        <Route path="/dashboard" element={<Dashboard />} /> 
      </Routes>
    </Router>
  );
};

export default App;