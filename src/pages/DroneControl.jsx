import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const mockDrones = [
  {
    id: 'DR-001',
    name: 'Alpha Hawk',
    status: 'active',
    battery: 87,
    altitude: 120,
    speed: 25,
    location: 'Sector 7-A',
    coordinates: { lat: 37.7749, lng: -122.4194 },
    signal: 95,
    mode: 'patrol',
    lastUpdate: new Date(),
    flightTime: 45
  },
  {
    id: 'DR-002',
    name: 'Beta Eagle',
    status: 'active',
    battery: 62,
    altitude: 95,
    speed: 18,
    location: 'Highway 101',
    coordinates: { lat: 37.7849, lng: -122.4094 },
    signal: 88,
    mode: 'surveillance',
    lastUpdate: new Date(),
    flightTime: 32
  },
  {
    id: 'DR-003',
    name: 'Gamma Falcon',
    status: 'inactive',
    battery: 23,
    altitude: 0,
    speed: 0,
    location: 'Base Station',
    coordinates: { lat: 37.7649, lng: -122.4294 },
    signal: 0,
    mode: 'docked',
    lastUpdate: new Date(),
    flightTime: 0
  },
  {
    id: 'DR-004',
    name: 'Delta Raven',
    status: 'active',
    battery: 91,
    altitude: 150,
    speed: 30,
    location: 'Downtown Core',
    coordinates: { lat: 37.7949, lng: -122.3994 },
    signal: 92,
    mode: 'emergency_response',
    lastUpdate: new Date(),
    flightTime: 67
  },
  {
    id: 'DR-005',
    name: 'Epsilon Owl',
    status: 'maintenance',
    battery: 45,
    altitude: 0,
    speed: 0,
    location: 'Service Bay',
    coordinates: { lat: 37.7549, lng: -122.4394 },
    signal: 0,
    mode: 'service',
    lastUpdate: new Date(),
    flightTime: 0
  }
];

export default function DroneControl() {
  const [drones, setDrones] = useState(mockDrones);
  const [selectedDrone, setSelectedDrone] = useState(null);
  const [controlMode, setControlMode] = useState('individual');
  const [globalCommand, setGlobalCommand] = useState('');

  useEffect(() => {
    const interval = setInterval(() => {
      setDrones(prev => prev.map(drone => {
        if (drone.status === 'active') {
          const batteryDrain = Math.random() * 0.5;
          const newBattery = Math.max(0, drone.battery - batteryDrain);
          const altitudeChange = (Math.random() - 0.5) * 10;
          const speedChange = (Math.random() - 0.5) * 5;
          
          return {
            ...drone,
            battery: newBattery,
            altitude: Math.max(0, drone.altitude + altitudeChange),
            speed: Math.max(0, Math.min(50, drone.speed + speedChange)),
            signal: Math.max(70, Math.min(100, drone.signal + (Math.random() - 0.5) * 5)),
            lastUpdate: new Date(),
            flightTime: drone.flightTime + 1
          };
        }
        return drone;
      }));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const handleDroneCommand = (droneId, command) => {
    setDrones(prev => prev.map(drone => {
      if (drone.id === droneId) {
        switch (command) {
          case 'start':
            return { ...drone, status: 'active', mode: 'patrol', altitude: 50, speed: 15 };
          case 'stop':
            return { ...drone, status: 'inactive', mode: 'docked', altitude: 0, speed: 0 };
          case 'return':
            return { ...drone, status: 'inactive', mode: 'returning', altitude: 20, speed: 25 };
          case 'emergency':
            return { ...drone, status: 'emergency', mode: 'emergency_land', altitude: 10, speed: 5 };
          default:
            return drone;
        }
      }
      return drone;
    }));
  };

  const getStatusColor = (status) => {
    const colors = {
      active: '#4ade80',
      inactive: '#6b7280',
      maintenance: '#f59e0b',
      emergency: '#ef4444',
      returning: '#3b82f6'
    };
    return colors[status] || '#6b7280';
  };

  const getBatteryColor = (battery) => {
    if (battery > 60) return '#4ade80';
    if (battery > 30) return '#f59e0b';
    return '#ef4444';
  };

  const getSignalBars = (signal) => {
    const bars = Math.floor(signal / 20);
    return Array.from({ length: 5 }, (_, i) => i < bars);
  };

  const DroneCard = ({ drone }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02, boxShadow: '0 4px 12px rgba(133,57,83,0.15)' }}
      className="bg-white rounded-lg p-6 cursor-pointer border-l-4"
      style={{ borderLeftColor: getStatusColor(drone.status) }}
      onClick={() => setSelectedDrone(drone)}
    >
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-xl font-bold" style={{ color: '#2C2C2C' }}>{drone.name}</h3>
          <p className="text-sm" style={{ color: '#666' }}>{drone.id}</p>
        </div>
        <div className="flex items-center gap-2">
          <motion.div
            className="w-3 h-3 rounded-full"
            style={{ backgroundColor: getStatusColor(drone.status) }}
            animate={drone.status === 'active' ? { scale: [1, 1.2, 1] } : {}}
            transition={{ repeat: Infinity, duration: 2 }}
          />
          <span className="text-sm font-medium" style={{ color: getStatusColor(drone.status) }}>
            {drone.status.toUpperCase()}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <p className="text-xs" style={{ color: '#888' }}>Battery</p>
          <div className="flex items-center gap-2">
            <div className="w-full rounded-full h-2"
                style={{ backgroundColor: 'rgba(133,57,83,0.1)' }}>
              <motion.div
                className="h-2 rounded-full"
                style={{ backgroundColor: getBatteryColor(drone.battery) }}
                initial={{ width: 0 }}
                animate={{ width: `${drone.battery}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
            <span className="text-sm font-medium" style={{ color: getBatteryColor(drone.battery) }}>
              {drone.battery.toFixed(1)}%
            </span>
          </div>
        </div>
        
        <div>
          <p className="text-xs" style={{ color: '#888' }}>Signal</p>
          <div className="flex items-center gap-1">
            {getSignalBars(drone.signal).map((isActive, i) => (
              <motion.div
                key={i}
                className="w-1 rounded-full"
                style={{ 
                  height: `${(i + 1) * 3}px`,
                  backgroundColor: isActive ? getStatusColor(drone.status) : 'rgba(133,57,83,0.2)'
                }}
                animate={isActive && drone.status === 'active' ? { opacity: [1, 0.5, 1] } : {}}
                transition={{ repeat: Infinity, duration: 1.5, delay: i * 0.1 }}
              />
            ))}
            <span className="text-sm font-medium ml-2" style={{ color: '#666' }}>
              {drone.signal}%
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2 mb-4 text-sm">
        <div>
          <p className="text-xs" style={{ color: '#888' }}>Altitude</p>
          <p className="font-medium" style={{ color: '#2C2C2C' }}>{drone.altitude.toFixed(0)}m</p>
        </div>
        <div>
          <p className="text-xs" style={{ color: '#888' }}>Speed</p>
          <p className="font-medium" style={{ color: '#2C2C2C' }}>{drone.speed.toFixed(0)}km/h</p>
        </div>
        <div>
          <p className="text-xs" style={{ color: '#888' }}>Flight Time</p>
          <p className="font-medium" style={{ color: '#2C2C2C' }}>{drone.flightTime}min</p>
        </div>
      </div>

      <div className="mb-4">
        <p className="text-xs" style={{ color: '#888' }}>Location</p>
        <p className="text-sm font-medium" style={{ color: '#2C2C2C' }}>📍 {drone.location}</p>
      </div>

      <div className="flex gap-2">
        {drone.status === 'inactive' && (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={(e) => {
              e.stopPropagation();
              handleDroneCommand(drone.id, 'start');
            }}
            style={{ backgroundColor: '#853953', color: '#F3F4F4' }}
            className="px-3 py-1 rounded text-sm font-medium hover:opacity-80 transition-opacity"
          >
            Start
          </motion.button>
        )}
        {drone.status === 'active' && (
          <>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={(e) => {
                e.stopPropagation();
                handleDroneCommand(drone.id, 'stop');
              }}
              style={{ backgroundColor: '#ef4444', color: '#F3F4F4' }}
              className="px-3 py-1 rounded text-sm font-medium hover:opacity-80 transition-opacity"
            >
              Stop
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={(e) => {
                e.stopPropagation();
                handleDroneCommand(drone.id, 'return');
              }}
              style={{ backgroundColor: '#3b82f6', color: '#F3F4F4' }}
              className="px-3 py-1 rounded text-sm font-medium hover:opacity-80 transition-opacity"
            >
              Return Home
            </motion.button>
          </>
        )}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={(e) => {
            e.stopPropagation();
            handleDroneCommand(drone.id, 'emergency');
          }}
          style={{ backgroundColor: '#dc2626', color: '#F3F4F4' }}
          className="px-3 py-1 rounded text-sm font-medium hover:opacity-80 transition-opacity"
        >
          Emergency
        </motion.button>
      </div>
    </motion.div>
  );

  const JoystickControl = ({ drone }) => (
    <div className="flex flex-col items-center">
      <div className="relative w-48 h-48 rounded-full border-4"
          style={{ 
            background: 'rgba(133,57,83,0.05)', 
            borderColor: 'rgba(133,57,83,0.2)'
          }}>
        <div className="absolute inset-4 rounded-full"
            style={{ background: 'rgba(133,57,83,0.1)' }}>
          <motion.div
            className="absolute w-12 h-12 rounded-full top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 cursor-grab active:cursor-grabbing"
            style={{ backgroundColor: '#853953' }}
            whileDrag={{ scale: 1.1 }}
            drag
            dragConstraints={{ top: -60, left: -60, right: 60, bottom: 60 }}
            dragElastic={0.2}
          />
        </div>
        <div className="absolute top-2 left-1/2 transform -translate-x-1/2 text-xs font-medium" style={{ color: '#853953' }}>N</div>
        <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 text-xs font-medium" style={{ color: '#853953' }}>S</div>
        <div className="absolute left-2 top-1/2 transform -translate-y-1/2 text-xs font-medium" style={{ color: '#853953' }}>W</div>
        <div className="absolute right-2 top-1/2 transform -translate-y-1/2 text-xs font-medium" style={{ color: '#853953' }}>E</div>
      </div>
      <p className="text-sm mt-2" style={{ color: '#888' }}>Virtual Joystick Control</p>
    </div>
  );

  return (
    <div style={{ background: "#F3F4F4", color: "#2C2C2C", fontFamily: "'Courier New', monospace" }} className="min-h-screen p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2" style={{ color: "#853953" }}>
            Drone Control Center
          </h1>
          <p style={{ color: "#888" }}>Advanced fleet management and real-time control systems</p>
        </div>

        {/* Fleet Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div style={{ background: "#2C2C2C", color: "#F3F4F4" }} className="rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p style={{ color: "#aaa" }} className="text-sm">Total Fleet</p>
                <p className="text-2xl font-bold">{drones.length}</p>
              </div>
              <div className="text-3xl">🚁</div>
            </div>
          </div>
          <div style={{ background: "#2C2C2C", color: "#F3F4F4" }} className="rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p style={{ color: "#aaa" }} className="text-sm">Active</p>
                <p className="text-2xl font-bold" style={{ color: "#4ade80" }}>
                  {drones.filter(d => d.status === 'active').length}
                </p>
              </div>
              <div className="text-3xl">▶️</div>
            </div>
          </div>
          <div style={{ background: "#2C2C2C", color: "#F3F4F4" }} className="rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p style={{ color: "#aaa" }} className="text-sm">Avg Battery</p>
                <p className="text-2xl font-bold">
                  {(drones.reduce((sum, d) => sum + d.battery, 0) / drones.length).toFixed(0)}%
                </p>
              </div>
              <div className="text-3xl">🔋</div>
            </div>
          </div>
          <div style={{ background: "#2C2C2C", color: "#F3F4F4" }} className="rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p style={{ color: "#aaa" }} className="text-sm">In Maintenance</p>
                <p className="text-2xl font-bold" style={{ color: "#f59e0b" }}>
                  {drones.filter(d => d.status === 'maintenance').length}
                </p>
              </div>
              <div className="text-3xl">🔧</div>
            </div>
          </div>
        </div>

        {/* Control Mode Selector */}
        <div style={{ background: "#2C2C2C", color: "#F3F4F4" }} className="rounded-lg p-4 mb-6">
          <div className="flex items-center justify-between">
            <div className="flex gap-4">
              <button
                onClick={() => setControlMode('individual')}
                className={`px-4 py-2 rounded font-medium transition-colors ${
                  controlMode === 'individual' 
                    ? 'bg-opacity-100' 
                    : 'bg-opacity-20 hover:bg-opacity-30'
                }`}
                style={{ 
                  backgroundColor: controlMode === 'individual' ? '#853953' : 'rgba(133,57,83,0.2)',
                  color: controlMode === 'individual' ? '#F3F4F4' : '#853953'
                }}
              >
                Individual Control
              </button>
              <button
                onClick={() => setControlMode('fleet')}
                className={`px-4 py-2 rounded font-medium transition-colors ${
                  controlMode === 'fleet' 
                    ? 'bg-opacity-100' 
                    : 'bg-opacity-20 hover:bg-opacity-30'
                }`}
                style={{ 
                  backgroundColor: controlMode === 'fleet' ? '#853953' : 'rgba(133,57,83,0.2)',
                  color: controlMode === 'fleet' ? '#F3F4F4' : '#853953'
                }}
              >
                Fleet Control
              </button>
            </div>
            
            {controlMode === 'fleet' && (
              <div className="flex gap-2">
                <select
                  value={globalCommand}
                  onChange={(e) => setGlobalCommand(e.target.value)}
                  style={{ 
                    background: 'rgba(133,57,83,0.1)', 
                    border: '1px solid rgba(133,57,83,0.3)',
                    color: '#853953' 
                  }}
                >
                  <option value="">Select Command</option>
                  <option value="start_all">Start All</option>
                  <option value="stop_all">Stop All</option>
                  <option value="return_all">Return All</option>
                  <option value="emergency_all">Emergency Land All</option>
                </select>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    if (globalCommand) {
                      drones.forEach(drone => {
                        const command = globalCommand.replace('_all', '');
                        if (command === 'start' && drone.status === 'inactive') handleDroneCommand(drone.id, command);
                        if (command === 'stop' && drone.status === 'active') handleDroneCommand(drone.id, command);
                        if (command === 'return' && drone.status === 'active') handleDroneCommand(drone.id, command);
                        if (command === 'emergency') handleDroneCommand(drone.id, command);
                      });
                      setGlobalCommand('');
                    }
                  }}
                  style={{ backgroundColor: '#853953', color: '#F3F4F4' }}
                  className="px-4 py-2 rounded font-medium hover:opacity-80 transition-opacity"
                >
                  Execute
                </motion.button>
              </div>
            )}
          </div>
        </div>

        {/* Drones Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <AnimatePresence>
            {drones.map((drone) => (
              <DroneCard key={drone.id} drone={drone} />
            ))}
          </AnimatePresence>
        </div>

        {/* Drone Detail Modal */}
        {selectedDrone && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 flex items-center justify-center p-4 z-50"
            style={{ background: "rgba(44,44,44,0.8)" }}
            onClick={() => setSelectedDrone(null)}
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              style={{ background: "#2C2C2C", color: "#F3F4F4" }}
              className="rounded-lg p-6 max-w-4xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold flex items-center gap-3">
                  <span className="text-3xl">🚁</span>
                  {selectedDrone.name} - {selectedDrone.id}
                </h2>
                <button
                  onClick={() => setSelectedDrone(null)}
                  style={{ color: "#aaa" }}
                  className="hover:text-white transition-colors text-2xl"
                >
                  ✕
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Left Column - Stats */}
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div style={{ background: "#3a3a3a" }} className="p-3 rounded">
                      <p className="text-sm" style={{ color: "#aaa" }}>Status</p>
                      <div className="flex items-center gap-2 mt-1">
                        <motion.div
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: getStatusColor(selectedDrone.status) }}
                          animate={selectedDrone.status === 'active' ? { scale: [1, 1.2, 1] } : {}}
                          transition={{ repeat: Infinity, duration: 2 }}
                        />
                        <p className="font-medium">{selectedDrone.status.toUpperCase()}</p>
                      </div>
                    </div>
                    <div style={{ background: "#3a3a3a" }} className="p-3 rounded">
                      <p className="text-sm" style={{ color: "#aaa" }}>Mode</p>
                      <p className="font-medium">{selectedDrone.mode.replace('_', ' ').toUpperCase()}</p>
                    </div>
                  </div>

                  <div style={{ background: "#3a3a3a" }} className="p-3 rounded">
                    <p className="text-sm" style={{ color: "#aaa" }}>Battery Level</p>
                    <div className="mt-2">
                      <div className="w-full rounded-full h-3"
                          style={{ backgroundColor: 'rgba(133,57,83,0.1)' }}>
                        <motion.div
                          className="h-3 rounded-full"
                          style={{ backgroundColor: getBatteryColor(selectedDrone.battery) }}
                          initial={{ width: 0 }}
                          animate={{ width: `${selectedDrone.battery}%` }}
                          transition={{ duration: 0.5 }}
                        />
                      </div>
                      <p className="text-lg font-bold mt-1" style={{ color: getBatteryColor(selectedDrone.battery) }}>
                        {selectedDrone.battery.toFixed(1)}%
                      </p>
                    </div>
                  </div>

                  <div style={{ background: "#3a3a3a" }} className="p-3 rounded">
                    <p className="text-sm" style={{ color: "#aaa" }}>Signal Strength</p>
                    <div className="flex items-center gap-2 mt-2">
                      <div className="flex gap-1">
                        {getSignalBars(selectedDrone.signal).map((isActive, i) => (
                          <motion.div
                            key={i}
                            className="w-2 rounded"
                            style={{ 
                              height: `${(i + 1) * 4}px`,
                              backgroundColor: isActive ? getStatusColor(selectedDrone.status) : 'rgba(133,57,83,0.2)'
                            }}
                            animate={isActive && selectedDrone.status === 'active' ? { opacity: [1, 0.5, 1] } : {}}
                            transition={{ repeat: Infinity, duration: 1.5, delay: i * 0.1 }}
                          />
                        ))}
                      </div>
                      <p className="font-medium">{selectedDrone.signal}%</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    <div style={{ background: "#3a3a3a" }} className="p-3 rounded text-center">
                      <p className="text-sm" style={{ color: "#aaa" }}>Altitude</p>
                      <p className="text-lg font-bold">{selectedDrone.altitude.toFixed(0)}m</p>
                    </div>
                    <div style={{ background: "#3a3a3a" }} className="p-3 rounded text-center">
                      <p className="text-sm" style={{ color: "#aaa" }}>Speed</p>
                      <p className="text-lg font-bold">{selectedDrone.speed.toFixed(0)}km/h</p>
                    </div>
                    <div style={{ background: "#3a3a3a" }} className="p-3 rounded text-center">
                      <p className="text-sm" style={{ color: "#aaa" }}>Flight Time</p>
                      <p className="text-lg font-bold">{selectedDrone.flightTime}min</p>
                    </div>
                  </div>
                </div>

                {/* Right Column - Joystick & Location */}
                <div className="space-y-4">
                  <JoystickControl drone={selectedDrone} />
                  
                  <div style={{ background: "#3a3a3a" }} className="p-3 rounded">
                    <p className="text-sm" style={{ color: "#aaa" }}>Current Location</p>
                    <p className="font-medium mt-1">📍 {selectedDrone.location}</p>
                    <p className="text-sm font-mono mt-1" style={{ color: "#888" }}>
                      {selectedDrone.coordinates.lat.toFixed(6)}, {selectedDrone.coordinates.lng.toFixed(6)}
                    </p>
                  </div>

                  <div style={{ background: "#3a3a3a" }} className="p-3 rounded">
                    <p className="text-sm" style={{ color: "#aaa" }}>Last Update</p>
                    <p className="font-medium">{selectedDrone.lastUpdate.toLocaleString()}</p>
                  </div>

                  <div className="flex gap-2">
                    {selectedDrone.status === 'inactive' && (
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleDroneCommand(selectedDrone.id, 'start')}
                        style={{ backgroundColor: '#853953', color: '#F3F4F4' }}
                        className="px-4 py-2 rounded font-medium hover:opacity-80 transition-opacity flex-1"
                      >
                        🚀 Start Mission
                      </motion.button>
                    )}
                    {selectedDrone.status === 'active' && (
                      <>
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => handleDroneCommand(selectedDrone.id, 'stop')}
                          style={{ backgroundColor: '#ef4444', color: '#F3F4F4' }}
                          className="px-4 py-2 rounded font-medium hover:opacity-80 transition-opacity flex-1"
                        >
                          ⏹️ Stop
                        </motion.button>
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => handleDroneCommand(selectedDrone.id, 'return')}
                          style={{ backgroundColor: '#3b82f6', color: '#F3F4F4' }}
                          className="px-4 py-2 rounded font-medium hover:opacity-80 transition-opacity flex-1"
                        >
                          🏠 Return Home
                        </motion.button>
                      </>
                    )}
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleDroneCommand(selectedDrone.id, 'emergency')}
                      style={{ backgroundColor: '#dc2626', color: '#F3F4F4' }}
                      className="px-4 py-2 rounded font-medium hover:opacity-80 transition-opacity flex-1"
                    >
                      🚨 Emergency
                    </motion.button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </div>
    </div>
  );
}