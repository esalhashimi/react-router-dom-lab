import {Link} from "react-router"

function Navbar(){
    return(
    <div>
        <Link to="/">HomePage</Link>
         <Link to="/mailboxes">Mailboxes</Link>
          <Link to="/mailboxes/new-mailbox">New Mailbox</Link>
    </div>
    )
}

export default Navbar