import React from 'react'
import './Services.css'
import Services_data from '../../assets/Services_data'
const Services = () =>{
    return(
        <div id='expertise' className='services'>
        <div className="services-title">
            <h1>My Expertise</h1>
        </div>
        <div className='services-container'>
            {Services_data.map((services,index)=>{
                return <div key={index} className='services-format'>
                 <h3>{services.s_no}</h3>
                 <h2>{services.s_name}</h2>
                 <p>{services.s_desc}</p>
                 <div className='services-readmore'>
                    <p>Read more</p>
                 </div>
            
            </div>
            })}
        </div>

        </div>
    )
}
export default Services;