import {
  UserCheck,
  Wallet,
  CircleHelp,
  Newspaper,
  Shield,
  BookUser,
} from "lucide-react";

import { useNavigate } from "react-router-dom";

import Community from "./Community";
function Home() {
  const navigate=useNavigate();
  return (
    <div>
      <h2>Quick Actions</h2>

      <button>
        <UserCheck />
        <span> Pre-Approve</span>
      </button>

      <button>
        <Wallet />
        <span> Payments</span>
      </button>

        <button onClick={() => navigate("/helpdesk")}>
        <CircleHelp />
        <span> Helpdesk</span>
      </button>

      <button>
        <Newspaper />
        <span> Posts</span>
      </button>

      <button>
        <Shield />
        <span> Security</span>
      </button>

        
        
      <button onClick={() => navigate("/directory")}>
        <BookUser />
        <span> Directory</span>
      </button>

      <Community/>
    </div>

  );
}

export default Home;