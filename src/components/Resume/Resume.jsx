import React from "react";

function Resume({ formData }) {
  const {
    name,
    email,
    phone,
    school,
    title,
    studyDate,
    company,
    position,
    responsibilities,
    dateStart,
    dateEnd,
  } = formData;

  return (
    <>
      <h1>Resume for {name}</h1>
      <section>
        <h2>General Information</h2>
        <p>
          <span>Email:</span> {email}
        </p>
        <p>
          <span>Phone:</span>
          {phone}
        </p>
      </section>
      <section>
        <h2>Educational Experience</h2>
        <p>
          <span>School Name:</span> {school}
        </p>
        <p>
          <span>Title of Study:</span>
          {title}
        </p>
        <p>
          <span>Date of Study:</span>
          {studyDate}
        </p>
      </section>
      <section>
        <h2>Practical Experience</h2>
        <p>
          <span>Company name:</span> {company}
        </p>
        <p>
          <span>Position Title:</span>
          {position}
        </p>
        <p>
          <span>Main Responsabilitiesme:</span> {responsibilities}
        </p>
        <p>
          <span>Start Date:</span>
          {dateStart}
        </p>
        <p>
          <span>Last Day:</span>
          {dateEnd}
        </p>
      </section>
    </>
  );
}

export default Resume;
