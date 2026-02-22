import React from 'react'
import Card from './components/Card.jsx'

const App = () => {
const jobs = [
  {
    image: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg",
    companyName: "Google",
    posted: "5 days ago",
    role: "Frontend Developer",
    tag1: "Full-time",
    tag2: "Junior Level",
    rate: "$120 per hour",
    location: "Mumbai, India"
  },
  {
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTEsx0cmENacsYu8Z3kwcrZJRqc8oFsWe2n3Q&s",
    companyName: "Microsoft",
    posted: "2 months ago",
    role: "Backend Engineer",
    tag1: "Full-time",
    tag2: "Senior Level",
    rate: "$150 per hour",
    location: "Seattle, USA"
  },
  {
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFBxnp5AONyXFjSMYTerxIfs-w1dWOSyCWzQ&s",
    companyName: "Amazon",
    posted: "10 days ago",
    role: "Cloud Developer",
    tag1: "Full-time",
    tag2: "Intermediate Level",
    rate: "$135 per hour",
    location: "Toronto, Canada"
  },
  {
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/75/Netflix_icon.svg/500px-Netflix_icon.svg.png?20220806170125",
    companyName: "Netflix",
    posted: "3 weeks ago",
    role: "UI/UX Designer",
    tag1: "Part-time",
    tag2: "Senior Level",
    rate: "$110 per hour",
    location: "Los Angeles, USA"
  },
  {
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSAel73XxRrOwTx8yGLTOvVpoqkLUELbaRSLg&s",
    companyName: "Meta",
    posted: "1 month ago",
    role: "Full Stack Developer",
    tag1: "Full-time",
    tag2: "Intermediate Level",
    rate: "$140 per hour",
    location: "London, UK"
  },
  {
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFa-ZEmjHFcQSx3HMDkP5_lziPQzDfvs_klQ&s",
    companyName: "Apple",
    posted: "4 days ago",
    role: "iOS Developer",
    tag1: "Full-time",
    tag2: "Senior Level",
    rate: "$160 per hour",
    location: "Cupertino, USA"
  },
  {
    image: "https://upload.wikimedia.org/wikipedia/commons/b/bb/Tesla_T_symbol.svg",
    companyName: "Tesla",
    posted: "6 days ago",
    role: "Embedded Systems Engineer",
    tag1: "Full-time",
    tag2: "Intermediate Level",
    rate: "$145 per hour",
    location: "Austin, USA"
  },
  {
    image: "https://upload.wikimedia.org/wikipedia/commons/1/19/Spotify_logo_without_text.svg",
    companyName: "Spotify",
    posted: "2 weeks ago",
    role: "React Developer",
    tag1: "Part-time",
    tag2: "Junior Level",
    rate: "$90 per hour",
    location: "Stockholm, Sweden"
  },
  {
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTrwQfjxYHgFGWPe6kpIwq3xWtlcSrBgjqfbA&s",
    companyName: "Adobe",
    posted: "3 months ago",
    role: "Product Engineer",
    tag1: "Full-time",
    tag2: "Senior Level",
    rate: "$155 per hour",
    location: "San Jose, USA"
  },
  {
    image: "https://upload.wikimedia.org/wikipedia/commons/5/50/Oracle_logo.svg",
    companyName: "Oracle",
    posted: "8 days ago",
    role: "Database Administrator",
    tag1: "Full-time",
    tag2: "Intermediate Level",
    rate: "$125 per hour",
    location: "Dubai, UAE"
  },
  {
    image: "https://upload.wikimedia.org/wikipedia/commons/6/69/Airbnb_Logo_Bélo.svg",
    companyName: "Airbnb",
    posted: "12 days ago",
    role: "Software Engineer",
    tag1: "Full-time",
    tag2: "Junior Level",
    rate: "$115 per hour",
    location: "Berlin, Germany"
  },
  {
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSlJIOGtHi6yLhWs9gI0Bz1T83KoUzuqCQ7IQ&s",
    companyName: "Uber",
    posted: "7 days ago",
    role: "Mobile App Developer",
    tag1: "Part-time",
    tag2: "Intermediate Level",
    rate: "$105 per hour",
    location: "Paris, France"
  },
  {
    image: "https://upload.wikimedia.org/wikipedia/commons/c/ca/LinkedIn_logo_initials.png",
    companyName: "LinkedIn",
    posted: "1 week ago",
    role: "Data Engineer",
    tag1: "Full-time",
    tag2: "Senior Level",
    rate: "$150 per hour",
    location: "New York, USA"
  },
  {
    image: "https://upload.wikimedia.org/wikipedia/commons/f/f9/Salesforce.com_logo.svg",
    companyName: "Salesforce",
    posted: "9 days ago",
    role: "CRM Developer",
    tag1: "Full-time",
    tag2: "Intermediate Level",
    rate: "$130 per hour",
    location: "Sydney, Australia"
  },
  {
    image: "https://city-png.b-cdn.net/preview/preview_public/temp/high-resolution-shopify-official-logo-11764782319wfjvemra5r.webp",
    companyName: "Shopify",
    posted: "15 days ago",
    role: "E-commerce Developer",
    tag1: "Part-time",
    tag2: "Junior Level",
    rate: "$95 per hour",
    location: "Ottawa, Canada"
  },
  {
    image: "https://upload.wikimedia.org/wikipedia/commons/6/6f/Logo_of_Twitter.svg",
    companyName: "Twitter",
    posted: "2 months ago",
    role: "Platform Engineer",
    tag1: "Full-time",
    tag2: "Senior Level",
    rate: "$145 per hour",
    location: "San Francisco, USA"
  },
  {
    image: "https://www.freeiconspng.com/uploads/intel-logo-png-7.png",
    companyName: "Intel",
    posted: "18 days ago",
    role: "Hardware Engineer",
    tag1: "Full-time",
    tag2: "Intermediate Level",
    rate: "$135 per hour",
    location: "Santa Clara, USA"
  },
  {
    image: "https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg",
    companyName: "IBM",
    posted: "20 days ago",
    role: "AI Engineer",
    tag1: "Full-time",
    tag2: "Senior Level",
    rate: "$150 per hour",
    location: "Bangalore, India"
  },
  {
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQcKaC1smZleYWcXUpO0RmHEgFh6thB4pqMYA&s",
    companyName: "Stripe",
    posted: "11 days ago",
    role: "Payment Systems Developer",
    tag1: "Part-time",
    tag2: "Intermediate Level",
    rate: "$125 per hour",
    location: "Dublin, Ireland"
  },
  {
    image: "https://upload.wikimedia.org/wikipedia/commons/7/78/Dropbox_Icon.svg",
    companyName: "Dropbox",
    posted: "25 days ago",
    role: "DevOps Engineer",
    tag1: "Full-time",
    tag2: "Senior Level",
    rate: "$140 per hour",
    location: "Amsterdam, Netherlands"
  }
];

  return (
    <div className='body'>
      {jobs.map(function(job){
        return <Card
          image={job.image}
          companyName={job.companyName}
          posted={job.posted}
          role={job.role}
          tag1={job.tag1}
          tag2={job.tag2}
          rate={job.rate}
          location={job.location}
        />
      })}
    </div>
  )
}

export default App
