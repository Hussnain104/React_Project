import React, { useEffect, useState } from 'react';

export default function Topbar() {

  const [currentDate, setCurrentDate] = useState("");

  useEffect(() => {

    const interval = setInterval(() => {

      let days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

      let months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

      let now = new Date();

      let day = days[now.getDay()];
      let month = months[now.getMonth()];
      let date = now.getDate();
      let year = now.getFullYear();

      let hours = now.getHours();
      let mint = now.getMinutes();
      let second = now.getSeconds();

      let ampm = hours < 12 ? "AM" : "PM";

      if (hours < 10) hours = "0" + hours;
      if (mint < 10) mint = "0" + mint;
      if (second < 10) second = "0" + second;

      let fullDate =
        day + " , " +
        month + " " +
        date + " " +
        year + " , " +
        hours + ":" +
        mint + ":" +
        second + " " +
        ampm;

      setCurrentDate(fullDate);

    }, 1000);

    return () => clearInterval(interval);

  }, []);

  return (
  <div className="container-fluid topbar py-3">
    <div className="row">
      <div className="col-12 text-center">

        <span className="topbar-date">
          <i className="fa-solid fa-clock topbar-icon"></i>
          {currentDate}
        </span>
        {/* MOVING STARS */}
<div className="stars">

  <span></span>
  <span></span>
  <span></span>
  <span></span>
  <span></span>
  <span></span>
  <span></span>
  <span></span>
  <span></span>
  <span></span>
  <span></span>
  <span></span>

</div>

      </div>
    </div>
  </div>
);
}