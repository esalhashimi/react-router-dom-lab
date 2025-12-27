import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router";
import { Spin } from 'antd';

function MailboxDetails(){
    const [mailbox , setMailbox] = useState(null)
    const {id} = useParams()

    async function getMailbox() {
        try{
            const foundMailbox = await axios.get(import.meta.env.VITE_API_URL +"/" + id)
            setMailbox(foundMailbox.data)
        }
        catch(error){
            console.error(error)
        }
    }

    useEffect(()=>{
        getMailbox()
    },[])

    return(
        <div>
            <h1>MailBox Details</h1>

            {mailbox ? (<>
            <h1>Owner: {mailbox.owner}</h1>
            <h1>Size: {mailbox.size}</h1>

            </>):<Spin />}

        </div>
    )
}

export default MailboxDetails