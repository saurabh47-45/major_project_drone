import { BrowserRouter as Router, Routes, Route } from "react-router-dom"

import Navbar from "./components/Navbar"

import Home from "./pages/Home"
import LiveDroneFeed from "./pages/LiveDroneFeed"
import TrafficMap from "./pages/TrafficMap"
import DroneControl from "./pages/DroneControl"
import TrafficAnalytics from "./pages/TrafficAnalytics"
import Alerts from "./pages/Alerts"
import Reports from "./pages/Reports"

function App() {
  return (
    <Router>

      <Navbar />

      <div className="p-10">

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/live" element={<LiveDroneFeed />} />
          <Route path="/map" element={<TrafficMap />} />
          <Route path="/control" element={<DroneControl />} />
          <Route path="/analytics" element={<TrafficAnalytics />} />
          <Route path="/alerts" element={<Alerts />} />
          <Route path="/reports" element={<Reports />} />
        </Routes>

      </div>

    </Router>
  )
}

export default App