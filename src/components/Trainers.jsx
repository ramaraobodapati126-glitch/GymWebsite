import React from 'react'
import {trainerData} from"../Data/Data"
import "./styles/Trainers.css";
const Trainers = () => {
  return (
   <setion className="trainers" id='trainer'>


<h2 className='section-title'>Meet Our Trainers</h2>
<div className='trainer-grid'>


{
    trainerData.map((trainer)=>(
<div className='trainer-card' key={trainer.id}>

<img src={trainer.img} alt="Error 404"/>
<h3>{trainer.name}</h3>
<p>{trainer.role}</p>



</div>


    ))
}

</div>


   </setion>
  )
}

export default Trainers