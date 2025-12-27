import Navbar from "./components/NavBar"
import {Route , Routes} from "react-router"
import Homepage from "./Pages/Homepage"
import MailboxList from "./Pages/MailboxList"
import MailboxDetails from "./Pages/MailboxDetails"
import MailboxForm from "./Pages/MailboxForm"
import PageNotFound from "./Pages/PageNotFound"


function App() {
  

  return (
     <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/mailboxes" element={<MailboxList />} />
         <Route path="/mailboxes/new-mailbox" element={<MailboxForm />} />
        <Route path="/mailboxes/:id" element={<MailboxDetails />} />
        <Route path="*" element={<PageNotFound />} />

      </Routes>
     </div>
  )
}

export default App
