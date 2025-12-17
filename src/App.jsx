import { useState } from "react";
import "./App.css";

import Resume from "./components/Resume/Resume";
import Input from "./components/Input/Input";
import Button from "./components/Button";
import Form from "./components/Form/Form";

function App() {
  const [isUserCreated, setIsUserCreated] = useState(false);
  const [isEditOn, setIsEditOn] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    school: "",
    title: "",
    studyDate: "",
    company: "",
    position: "",
    responsibilities: "",
    dateStart: "",
    dateEnd: "",
  });

  const isValid = Object.values(formData).every(
    (value) => value.trim().length > 0
  );

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prevFormData) => ({ ...prevFormData, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (isValid) {
      setIsUserCreated(true);
      setIsEditOn(false);
    } else {
      alert("Form fields should be filled.");
    }
  };

  const handleEdit = () => {
    setIsEditOn(true);
  };

  if (isUserCreated && !isEditOn) {
    return (
      <main>
        <Resume formData={formData} />
        <Button onClick={handleEdit}>Edit Resume</Button>
      </main>
    );
  } else {
    return (
      <main>
        <h1>CV Application</h1>
        <Form
          formData={formData}
          handleSubmit={handleSubmit}
          handleChange={handleChange}
        />
      </main>
    );
  }
}

export default App;
