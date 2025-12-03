import React from 'react'

export default function Contact() {
  return (
    <div className="container d-flex justify-content-center align-items-center vh-100">
  <div className="w-50">
    <h1 className="text-center mb-4">Contact us</h1>
    <form>
      <div className="mb-3">
        <input type="text" className="form-control" placeholder="Nom" />
      </div>
      <div className="mb-3">
        <input type="email" className="form-control" placeholder="Email" />
      </div>
      <div className="mb-3">
        <input type="text" className="form-control" placeholder="Sujet" />
      </div>
      <div className="mb-3">
        <input type="text" className="form-control" placeholder="Message" />
      </div>
      <button type="button" className="btn w-100">
        Send
      </button>
    </form>
  </div>
</div>

  )
}
