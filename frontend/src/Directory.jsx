import {
  Users,
  Briefcase,
  PhoneCall,
  Car,
  Building2,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

function Directory() {
  const navigate = useNavigate();

  return (
    <div>
      <h1>Directory</h1>

      <button onClick={() => navigate("/residents")}>
        <Users />
        <br />
        Residents
      </button>

      <button onClick={() => navigate("/daily-help")}>
        <Briefcase />
        <br />
        Daily Help
      </button>

      <button onClick={() => navigate("/emergency-numbers")}>
        <PhoneCall />
        <br />
        Emergency Numbers
      </button>

      <button onClick={() => navigate("/search-vehicle")}>
        <Car />
        <br />
        Search Vehicle
      </button>

      <button onClick={() => navigate("/local-directory")}>
        <Building2 />
        <br />
        Local Directory
      </button>
    </div>
  );
}

export default Directory;