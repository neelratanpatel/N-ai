import "./Testimonials.css";

function Testimonials() {
  return (
    <section className="testimonials" id="testimonials">

      <p className="testimonial-tag">
        TRUSTED WORLDWIDE
      </p>

      <h2 className="testimonial-title">
        Teams love working with N-AI
      </h2>

      <div className="testimonial-grid">

        <div className="testimonial-card">
          <p>
            "Our sales team increased conversions by
            35% using AI Sales Agent."
          </p>

          <div className="user-info">
            <h4>Rahul Sharma</h4>
            <span>Sales Manager</span>
          </div>
        </div>

        <div className="testimonial-card">
          <p>
            "Hiring became much faster with the AI HR
            assistant."
          </p>

          <div className="user-info">
            <h4>Priya Patel</h4>
            <span>HR Lead</span>
          </div>
        </div>

        <div className="testimonial-card">
          <p>
            "Managing clients and properties has never
            been easier."
          </p>

          <div className="user-info">
            <h4>Aman Verma</h4>
            <span>Real Estate Owner</span>
          </div>
        </div>

      </div>

    </section>
  );
}

export default Testimonials;