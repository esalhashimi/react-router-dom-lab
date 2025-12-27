import axios from "axios"
import { useState } from "react"
import { useEffect } from "react"
import { Link } from "react-router"




function MailboxList(){
const [mailbox , setMailbox] = useState([])

async function getMailboxList(){
    try{
        const allMailbox = await axios.get(import.meta.env.VITE_API_URL)
        setMailbox(allMailbox.data)
    }
    catch(error){
        console.error(error)
    }
}

useEffect(()=>{
getMailboxList()
}, [])

return(
    <div>
        {mailbox.map((oneMailbox)=>
        <div key={oneMailbox._id}>
            <p>{oneMailbox.owner}</p>

            <Link to={"/mailboxes/" + oneMailbox._id}>See Details</Link>
            

        </div>
        )}
    </div>
)

}

export default MailboxList