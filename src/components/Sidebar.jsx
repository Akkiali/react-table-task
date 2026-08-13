import { Link } from "react-router-dom";

function Sidebar() {
   return (
      <div className="sidebar">
         <h3>Admin Panel</h3>

         <ul>
            <li>
               <Link to="/">Dashboard</Link>
            </li>

            <li>Account</li>

            <li>
               <Link to="/accounts">Accounts</Link>
            </li>

            <li>Account Report</li>
            <li>Account Upload</li>
            <li>Contact</li>
            <li>Lead</li>
            <li>Deal</li>
            <li>Feedback</li>
         </ul>
      </div>
   );
}

export default Sidebar;