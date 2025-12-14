function ContactForm() {
  const [form, setForm] = React.useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = e =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = e => {
    e.preventDefault();

    if (!form.name || !form.email) {
      alert("All fields are required");
      return;
    }

    alert("Message submitted successfully");
  };

  return (
    <form onSubmit={handleSubmit} className="contact-form">
      <input name="name" placeholder="Full Name" onChange={handleChange} />
      <input name="email" placeholder="Email Address" onChange={handleChange} />
      <textarea name="message" placeholder="Message" onChange={handleChange}/>
      <button type="submit">Submit</button>
    </form>
  );
}

ReactDOM.render(<ContactForm />, document.getElementById('contact-root'));
