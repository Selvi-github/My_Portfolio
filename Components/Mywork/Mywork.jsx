import React from 'react'
import mywork_data from '../../assets/mywork_data'
import './Mywork.css'
const Mywork = ()=>{
    return(
        <div id='work' className="mywork">
        <div className="mywork-title">
            <h1>My Latest work</h1>

        </div>
       <div className='mywork-container'>
        {mywork_data.map((work,index)=>{
            return <img key={index} src={work.w_img} alt=""/>
        })}
       </div>
       <div className="mywork-showmore">
        <p>Show more</p>
       </div>
        </div>
    )
}
export default Mywork;
