
import { useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Signup from "./Signup";
import Login from "./Login";
import Home from "./Home";
import HelpDesk from "./Helpkdesk";
import Directory from "./Directory";
import DailyHelp from "./DailyHelp";
import LocalDirectory from "./LocalDirectory";
import Residents from "./Resident";
import SearchVehicle from "./SearchVehicle";
import Payment from "./Payment";
import Marketplace from "./Marketplace";
import Chat from "./Chat";
import VisitorNotifications from "./VisitorNotifications";
import EmergencyNumbers from "./EmergencyNumbers";
import Donation from "./Donation";


import socket from "./socket";
import GuardLogin from "./GuardLogin";
import VisitorEntry from "./VisitorEntry";
import VehicleNotifications from "./VehicleNotification";

function App() {
  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) return;

    socket.auth = { token };

    socket.connect();

    socket.on("connect", () => {
      console.log("Shared socket connected:", socket.id);
    });

    socket.on("connect_error", (error) => {
      console.log("Socket connection error:", error.message);
    });

    return () => {
      socket.off("connect");
      socket.off("connect_error");
      socket.disconnect();
    };
  }, []);

  return (
    <BrowserRouter>
   <VisitorNotifications/>
   <VehicleNotifications/>
      <Routes>
        
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/home" element={<Home />} />
        <Route path="/helpdesk" element={<HelpDesk />} />
        <Route path="/directory" element={<Directory />} />
        <Route path="/residents" element={<Residents />} />
        <Route path="/daily-help" element={<DailyHelp />} />
        <Route path="/emergency-numbers" element={<EmergencyNumbers/>} />
        <Route path="/search-vehicle" element={<SearchVehicle />} />
        <Route path="/local-directory" element={<LocalDirectory />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/marketplace" element={<Marketplace />} />
        <Route path="/chat" element={<Chat />} />
        <Route path="/guard-login" element={<GuardLogin/>}/>
        <Route path="/visitor-entry" element={<VisitorEntry/>}/>
         <Route path="/donation" element={<Donation/>}/>


      </Routes>
    </BrowserRouter>
  );
}

export default App;
