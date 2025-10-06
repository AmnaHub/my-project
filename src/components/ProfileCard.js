import React from 'react'

export default function ProfileCard({user}) {
  return (
    <div className="card"    >
  <img src= {user.avatar} className="card-img-top" alt={user.name}/>
  <div className="card-body" >
    
        <h5 className="card-title">{user.name}</h5>
        <h6 className="text-muted">{user.title}</h6>
        <p className="card-text">{user.bio}</p>
        <p className="mb-0"><small className="text-muted">{user.location}</small></p>
    

  <button className="btn btn-primary btn-sm mt-3">Follow</button>
  </div>
</div>
  )
}
