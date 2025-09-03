import React from 'react'

export default function Expert() {

    const [experts, setExperts] = React.useState([
        {id: 1, name: 'John Doe', bio: 'Expert in React', industry: 'Software Development'},
        {id: 2, name: 'Jane Smith', bio: 'Expert in Neurology', industry: 'Healthcare'},
        {id: 3, name: 'Alice Johnson', bio: 'Expert in AI', industry: 'Technology'},
    ]);
  return (
    <>
    <div>Expert page</div>
    <table>
        <thead>
            <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Bio</th>
                <th>Industry</th>
            </tr>
        </thead>
        <tbody>
           {
            experts.map((expert) => {
                return (
                    <tr key={expert.id}>
                        <td>{expert.id}</td>
                        <td>{expert.name}</td>
                        <td>{expert.bio}</td>
                        <td>{expert.industry}</td>
                        <td><button>Delete this</button></td>
                    </tr>
                )
            })
           }
        </tbody>
    </table>
    </>
  )
}
