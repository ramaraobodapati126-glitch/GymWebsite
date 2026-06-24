import React from 'react'
import "./styles/Contact.css"

const Contact = () => {
  return (
   <section className="container py-5" id='contact'>
  <div className="row justify-content-center">
    <div className="col-md-8">
      <div className="card shadow p-4 contact-card">
        <h2 className="text-center mb-4"><span className='contact-title'>Contact Us</span></h2>

        <form>
          <div className="mb-3">
            <label className="form-label">Full Name</label>
            <input
              type="text"
              className="form-control"
              placeholder="Enter your name"
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Email Address</label>
            <input
              type="email"
              className="form-control"
              placeholder="Enter your email"
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Phone Number</label>
            <input
              type="tel"
              className="form-control"
              placeholder="Enter your phone number"
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Message</label>
            <textarea
              className="form-control"
              rows="5"
              placeholder="Write your message"
            ></textarea>
          </div>

          <div className="text-center">
            <button type="submit" className="btn btn-warning px-5">
              Send Message
            </button>
          </div>
        </form>

      </div>
    </div>
  </div>
</section>
  )
}

export default Contact