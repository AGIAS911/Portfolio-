import { useState } from 'react';
import { experiences } from '../data/portfolioData';

export default function Experience() {

  const [activeIndex, setActiveIndex] = useState(0);


  const activeJob = experiences[activeIndex];

  return (
    <section className="section-content" id="experience">
      <h3>
        <span className="span-text">02.</span> Experience
      </h3>

      <div className="jobs-container">
 
        <div className="tabs-list">
          {experiences.map((job, index) => (
            <button
              key={job.id}
              onClick={() => setActiveIndex(index)}
              className={`tab-button ${activeIndex === index ? 'active' : ''}`}
            >
              {job.tabName}
            </button>
          ))}
        </div>

      
        <div className="tab-panels">
          <div className="tab-panel" style={{ display: 'block' }}>
            <h4>
              {activeJob.role} <span className="company">{activeJob.company}</span>
            </h4>
            <p className="date">{activeJob.date}</p>
            <ul className="job-details">
              {activeJob.details.map((point, i) => (
                <li key={i}>{point}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}