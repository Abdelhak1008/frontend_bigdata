import React from 'react'
import { useParams } from 'react-router-dom'

export default function MachineDetail(){
  const { id } = useParams()

  return (
    <div>
      <h2>Machine {id}</h2>
      <p>Detail page with charts and history for machine {id}.</p>
    </div>
  )
}
