import React from "react";

import Input from "../Input/Input";
import Button from "../Button";

function Form({ formData, handleSubmit, handleChange }) {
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
    <form onSubmit={handleSubmit}>
      <section>
        <h2>General Information</h2>
        <fieldset>
          <Input
            sectionName="Name:"
            type="text"
            id="name"
            value={name}
            name="name"
            onChange={handleChange}
          />
          <Input
            sectionName="email:"
            type="email"
            id="email"
            value={email}
            name="email"
            onChange={handleChange}
          />
          <Input
            sectionName="Phone number:"
            type="tel"
            id="phone"
            value={phone}
            name="phone"
            onChange={handleChange}
          />
        </fieldset>
      </section>
      <section>
        <h2>Educational Experience</h2>
        <fieldset>
          <Input
            sectionName="School name:"
            type="text"
            id="school"
            value={school}
            name="school"
            onChange={handleChange}
          />
          <Input
            sectionName="Title of Study:"
            type="text"
            id="title"
            value={title}
            name="title"
            onChange={handleChange}
          />
          <Input
            sectionName="Date of Study:"
            type="date"
            id="studyDate"
            value={studyDate}
            name="studyDate"
            onChange={handleChange}
            min="1900-01-01"
            max="2025-12-31"
          />
        </fieldset>
      </section>
      <section>
        <h2>Practical Experience</h2>
        <fieldset>
          <Input
            sectionName="Company name:"
            type="text"
            id="company"
            value={company}
            name="company"
            onChange={handleChange}
          />
          <Input
            sectionName="Position Title:"
            type="text"
            id="position"
            value={position}
            name="position"
            onChange={handleChange}
          />
          <Input
            sectionName="Main Responsabilities:"
            type="text"
            id="responsibilities"
            value={responsibilities}
            name="responsibilities"
            onChange={handleChange}
          />
          <Input
            sectionName="Start Date:"
            type="date"
            id="dateStart"
            value={dateStart}
            name="dateStart"
            onChange={handleChange}
            min="1900-01-01"
            max="2025-12-31"
          />
          <Input
            sectionName="Last Day:"
            type="date"
            id="dateEnd"
            value={dateEnd}
            name="dateEnd"
            onChange={handleChange}
            min="1900-01-01"
            max="2025-12-31"
          />
        </fieldset>
      </section>
      <Button type="submit">Submit Resume</Button>
    </form>
  );
}

export default Form;
