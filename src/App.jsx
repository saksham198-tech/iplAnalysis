import React from "react";
import { BrowserRouter, Route, Routes } from 'react-router-dom'

import IPL2025Landing from "./IPL2025Landing";
import TeamAnalytics from "./pages/TeamAnalytics";
import SeasonDashBoard from "./pages/SeasonDashBoard";
import PlayerAnalytics from "./pages/PlayerAnalytics";
import MatchCenter from "./pages/MatchCenter";
import Insight from "./pages/Insight";
import Introduction from "./pages/Introduction";



export default function App() {
return (
  <BrowserRouter>
  <Routes>
    <Route path="" element={<IPL2025Landing/>}/>
    <Route path="/introduction" element={<Introduction/>}/>
    <Route path="/insight" element={<Insight/>}/>
    <Route path="/matchcenter" element={<MatchCenter/>}/>
    <Route path="/playeranalytics" element={<PlayerAnalytics/>}/>
    <Route path="/seasondashboard" element={<SeasonDashBoard/>}/>
    <Route path="/teamanalytics" element={<TeamAnalytics/>}/>
    </Routes>
    </BrowserRouter>

);
}

