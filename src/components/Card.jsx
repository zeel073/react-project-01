import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {faFloppyDisk} from '@fortawesome/free-solid-svg-icons' 

const Card = (props) => {
  return (
    <div className='parent'>
      <div className="top">
        <img src={props.image} />
        <button> Save <FontAwesomeIcon icon={faFloppyDisk} /></button>
      </div>
      <div className="center">
        <div className="amazon_name">
          <p>{props.companyName}</p>
          <span>{props.posted}</span>
        </div>
        <h2>{props.role}</h2>
        <div className="blocks">
          <p>{props.tag1}</p>
          <p>{props.tag2}</p>
        </div>
      </div>
      <div className="bottom">
        <div className="pay">
          <h2>{props.rate}</h2>
          <span>{props.location}</span>
        </div>
        <button>Apply Now</button>
      </div>
    </div>
  )
}

export default Card