import { useState } from "react";

function RegistrationForm() {

  // Поля формы
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState("");

  // Ошибки
  const [nameError, setNameError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [ageError, setAgeError] = useState("");

  const [success, setSuccess] = useState(false);

  // Валидация имени
  function validateName(value) {
    if (!value) return "Name is required";
    if (value.length < 2) return "Name must be at least 2 characters";
    return "";
  }

  // Валидация email
  function validateEmail(value) {
    if (!value) return "Email is required";
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regex.test(value)) return "Invalid email format";
    return "";
  }

  // Валидация возраста
  function validateAge(value) {
    if (!value) return "Age is required";
    if (isNaN(value)) return "Age must be a number";
    if (Number(value) < 18) return "Must be 18 or older";
    return "";
  }

  function handleSubmit(e) {
    e.preventDefault(); // предотвращаем перезагрузку страницы

    const nameErr = validateName(name);
    const emailErr = validateEmail(email);
    const ageErr = validateAge(age);

    setNameError(nameErr);
    setEmailError(emailErr);
    setAgeError(ageErr);

    if (nameErr || emailErr || ageErr) {
      setSuccess(false);
      return;
    }

    setSuccess(true);

    // очищаем форму
    setName("");
    setEmail("");
    setAge("");
  }

  return (
    <form onSubmit={handleSubmit} style={{ padding: "20px" }}>
      <h2>Registration Form</h2>

      <input
        type="text"
        placeholder="Name"
        value={name}
        onChange={(e) => {
          const value = e.target.value;
          setName(value);
          setNameError(validateName(value));
        }}
      />
      {nameError && <p style={{ color: "red" }}>{nameError}</p>}

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => {
          const value = e.target.value;
          setEmail(value);
          setEmailError(validateEmail(value));
        }}
      />
      {emailError && <p style={{ color: "red" }}>{emailError}</p>}

      <input
        type="number"
        placeholder="Age"
        value={age}
        onChange={(e) => {
          const value = e.target.value;
          setAge(value);
          setAgeError(validateAge(value));
        }}
      />
      {ageError && <p style={{ color: "red" }}>{ageError}</p>}

      <button type="submit">Submit</button>

      {success && (
        <p style={{ color: "green" }}>Registration successful!</p>
      )}
    </form>
  );
}

export default RegistrationForm;
