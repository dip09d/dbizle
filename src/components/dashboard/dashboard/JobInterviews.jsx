import React from 'react';

const JobInterviews = ({ data = [], style }) => {
  // Convert raw API job_list to display-ready data
  //  console.log('89ujuiji',data);

  const interviews = data.map((job) => {
    // Decide color & label based on applicant_status
    let status = 'Pending';
    let statusColor = 'yellow';

    switch (job.applicant_status) {
      case '4':
        status = 'Call For Interview';
        statusColor = 'green';
        break;
      case '3':
        status = 'Rejected';
        statusColor = 'red';
        break;
      default:
        status = 'Pending';
        statusColor = 'yellow';
        break;
    }

    return {
      title: job.project_title,
      link: job.project_url || `https://beta.dbizle.com/item/${job.project_link}`,
      location: job.state_name,
      date: new Date(job.project_posted_date).toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
      schedule:
        job.applicant_interview?.date_time && job.applicant_interview?.venue
          ? `${new Date(job.applicant_interview.date_time).toLocaleDateString(
            'en-GB',
            { day: '2-digit', month: 'short', year: 'numeric' }
          )} at ${job.applicant_interview.venue}`
          : null,
      status,
      statusColor,
    };
  });

  return (
    <div className={`dashboard-box main-box-in-row ${style.dashboard_job}`}>
      <div className="headline">
        <h3>Call For Interview</h3>
      </div>

      <div className="content">
        {interviews.length > 0 ? (
          <ul className="dashboard-box-list">
            {interviews.map((item, i) => (
              <li key={i}>
                <div className="job-listing">
                  <div className="job-listing-details">
                    <div className="job-listing-description">
                      <h3 className="job-listing-title">
                        <a href={item.link} title={item.title}>
                          {item.title}
                        </a>
                        <span
                          className={`dashboard-status-button ${item.statusColor}`}
                        >
                          {item.status}
                        </span>
                      </h3>

                      <div className="job-listing-footer">
                        <ul>
                          <li>
                            <i className="bi bi-geo-alt"></i>{' '}
                            {item.location}
                          </li>
                          <li>
                            <i className="bi bi-calendar"></i>{' '}
                            {item.date}
                          </li>
                          {item.schedule && (
                            <li>
                              <i className="bi bi-clock"></i> Schedule:{' '}
                              <span className="text-success">
                                {item.schedule}
                              </span>
                            </li>
                          )}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="buttons-to-right d-none d-sm-block">
                  <a
                    href={item.link}
                    className="btn btn-sm btn-outline-danger ico"
                    data-tippy-placement="top"
                    title="View Details"
                  >
                    <i className="bi bi-eye"></i>
                  </a>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <div className="text-center p-3 text-muted">
            No job interviews found
          </div>
        )}
      </div>
    </div>
  );
};

export default JobInterviews;
