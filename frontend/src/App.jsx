import {useState,useEffect} from 'react';
import axios from 'axios';

function App(){
    const[name,setName]=useState("");
    const[email,setEmail]=useState("");
    const[editName,setEditName]=useState("");
    const[editEmail,setEditEmail]=useState("");
    const[editId,setEditId]=useState("");
    const[contacts,setContacts]=useState([]);
    const[search,setSearch]=useState("");

    // eslint-disable-next-line react-hooks/immutability
    useEffect(()=>{fetchContact();},[search]);

    const fetchContact=async()=>{
        const r=await axios.get("http://localhost:5000/contact?q="+ search);
        setContacts(r.data);
    }

    const addContact=async()=>{
        await axios.post("http://localhost:5000/contact",{name,email});
        fetchContact();
        setName("");
        setEmail("");
    }

    const handleEdit=(contact)=>{
        setEditId(contact._id);
        setEditName(contact.name);
        setEditEmail(contact.email);
    }

    const saveEdit=async()=>{
        await axios.put(`http://localhost:5000/contact/${editId}`,{name:editName,email:editEmail});
        fetchContact();
        setEditId("");
        setEditName("");
        setEditEmail("");
    }

    const cancelEdit=()=>{
        setEditId("");
        setEditName("");
        setEditEmail("");
    }

    const handleDelete=async(id)=>{
        await axios.delete(`http://localhost:5000/contact/${id}`);
        fetchContact();
    }

    return(
        <>
        <h1>Contact-search App</h1>
        <input type="text" value={name} onChange={(e)=>setName(e.target.value)}/>
        <input type="email" value={email} onChange={(e)=>setEmail(e.target.value)}/>
        <button onClick={()=>addContact()}>ADD</button>
        <input type="text" value={search} onChange={(e)=>setSearch(e.target.value)}/>

        {contacts.map((contact)=>(
            <li key={contact._id}>
                {editId===contact._id ? (
                    <>
                    <input type="text" value={editName} onChange={(e)=>setEditName(e.target.value)}/>
                    <input type="email" value={editEmail} onChange={(e)=>setEditEmail(e.target.value)}/>
                    <button onClick={()=>saveEdit()}>SAVE</button>
                    <button onClick={()=>cancelEdit()}>CANCEL</button>
                    </>
                ) : (
                    <>
                    {contact.name}:{contact.email}
                    <button onClick={()=>handleEdit(contact)}>EDIT</button>
                    <button onClick={()=>handleDelete(contact._id)}>DELETE</button>
                    </>
                    )}
            </li>

        ))}
        </>
    )
}
export default App;