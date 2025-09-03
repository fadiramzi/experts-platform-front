
const ContactsList = (props)=>{
    const contacts = props.contacts || [];
    return (
        <>
            <h3>Below is list of contacts</h3>
            <ul>
               {
                 contacts.map((contact)=>{
                    return <li key={contact.id}>{contact.name}</li>
                 })
               }
            </ul>
        </>
    );
}

export default ContactsList;

// export default function ContactsList(props)
// {
//     const contacts = props.contacts || [];
//     return (
//         <>
//             <h3>Below is list of contacts</h3>
//             <ul>
//                {
//                  contacts.map((contact)=>{
//                     return <li key={contact.id}>{contact.name}</li>
//                  })
//                }
//             </ul>
//         </>
//     );
// }
