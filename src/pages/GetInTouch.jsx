import "../styles/GetInTouch.css";

export default function GetInTouch() {
  return (
    <div className="getintouch-page">
      <div className="getintouch-card">
        <h1 className="getintouch-title">Get in Touch</h1>

        <form className="getintouch-form">
          <div className="row">
            <div className="field">
              <label>First Name</label>
              <input type="text" placeholder="Enter First Name" />
            </div>

            <div className="field">
              <label>Last Name</label>
              <input type="text" placeholder="Enter Last Name" />
            </div>
          </div>

          <div className="row">
            <div className="field">
              <label>Company</label>
              <input type="text" placeholder="Your company" />
            </div>

            <div className="field">
              <label>Email Address</label>
              <input type="email" placeholder="Enter your email" />
            </div>
          </div>

          <div className="field full">
            <label>Message</label>
            <textarea placeholder="Type Your Message..." rows="4" />
          </div>

          <button type="submit" className="send-btn">Send</button>
        </form>
      </div>
    </div>
  );
}
