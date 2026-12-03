import { socket } from "../App";
import { useState , useContext , useEffect } from "react";

import { AuthContext } from "../context/auth.context";
import { UserContext } from "../context/user.context";
import { SelectedUserContext } from "../context/selectedUser.context";

import { useNavigate } from "react-router-dom";

import ChatWindow from "./ChatWindow/chat-window.component";
import Conversations from "./Conversations/converswations.component";
import Users from "./Users/users.component";

const Dashboard = () => {

    const [users , setUsers ] = useState([]);
    const [conversations, setConversations] = useState([]);
    // console.log("conversations:::" , conversations , "length" , conversations.length);

    useEffect(() => {
      fetch("http://localhost:5000/api/yap/users" , {
        method:"GET",
        headers : {
          "Content-Type":"application/json"
        }
      }).
      then(res => res.json()).
      then(data => setUsers(data?.data)).
      catch(err => { console.log(err.message); })

    } , []);

    const { logout } = useContext(AuthContext);
    const { currentUser , setUserOnLogout } = useContext(UserContext);
    // console.log("current user id::" , currentUser?.id);
    const { setSelectedUser } = useContext(SelectedUserContext);

    const navigate = useNavigate();

    // console.log("socket in the dashboard comp" , socket);

    const handleSetSelectedUser = (user) => {
      // console.log("ypu clicked the suer" , user);
      setSelectedUser({
        id:user._id,
        name:user.name
      });

    }

    return(
        <div className="flex w-screen">
            {/* COLUMN 1 */}
            <Users />

            {/* COLUMN 2: MAIN CHAT WINDOW */}
            <ChatWindow />


             {/* COLUMN 3: CONVERSATIONS COLUMN */}
            <Conversations onClick={ () => { setUserOnLogout(); logout(); navigate("/sign-in"); }} />
        </div>
    );
}


export default Dashboard;