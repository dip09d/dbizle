import React from "react";

const Statistics = ({ data,style }) => {
  console.log("stats", data);

  // Define your stats array dynamically using data props
  const stats = [
    {
      title: "My Ads",
      value: data?.projects_total || 0,
      icon: "/assets/images/bullhorn.png",
      link: "https://beta.dbizle.com/projectclient/all",
    },
    {
      title: "My Searches",
      value: data?.total_save_search || 0,
      icon: "/assets/images/1665652.png",
      link: "https://beta.dbizle.com/dashboard/savesearch",
    },
    {
      title: "My Favorites",
      value: data?.favorite_total || 0,
      icon: "/assets/images/4675168.png",
      link: "https://beta.dbizle.com/dashboard/favorite",
    },
    {
      title: "Enquiries",
      value: data?.enquiries_total || 0,
      icon: "/assets/images/2081605.png",
      link: "https://beta.dbizle.com/projectclient/enquiry",
    },
  ];

  return (
    <div className={`row gx-3 ${style.dashboard_staistics}`}>
      {stats.map((item, i) => (
        <article key={i} className="col-xl-3 col-lg-6 col-md-4 col-6">
          <a
            href={item.link}
            className="fun-fact"
            data-fun-fact-color="#e53038"
          >
            <div className="fun-fact-text">
              <p>{item.title}</p>
              <h4>{item.value}</h4>
            </div>
            <div
              className="fun-fact-icon"
              style={{ backgroundColor: "rgba(229, 48, 56, 0.07)" }}
            >
              <img
                src={item.icon}
                alt={item.title}
                height="40"
                width="40"
              />
            </div>
          </a>
        </article>
      ))}
    </div>
  );
};

export default Statistics;
