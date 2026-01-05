
 window.addEventListener("DOMContentLoaded", () => {
      // Appointment date min today
      const dateField = document.getElementById("date");
      if (dateField) {
        const today = new Date().toISOString().split("T")[0];
        dateField.min = today;
      }

      // Forms (UI only)
      document.getElementById("appointmentForm")?.addEventListener("submit", function(e){
        e.preventDefault();
        alert("Thank you! Your appointment request has been submitted. We will contact you to confirm.");
        this.reset();
      });

      document.getElementById("contactForm")?.addEventListener("submit", function(e){
        e.preventDefault();
        alert("Thanks! We received your message and will respond soon.");
        this.reset();
      });

      // Add to cart
      document.querySelectorAll(".medicine-card button").forEach(btn => {
        btn.addEventListener("click", function(){
          const name = this.closest(".medicine-card").querySelector("h6").textContent.trim();
          alert(`Added ${name} to your cart!`);
        });
      });

      // Active nav link on scroll
      const sections = document.querySelectorAll("section, header");
      const navLinks = document.querySelectorAll(".navbar-nav .nav-link");
      window.addEventListener("scroll", () => {
        let current = "";
        sections.forEach(sec => {
          const top = sec.offsetTop;
          if (scrollY >= top - 120) current = sec.getAttribute("id");
        });
        navLinks.forEach(link => {
          link.classList.remove("active-nav");
          if (link.getAttribute("href") === `#${current}`) link.classList.add("active-nav");
        });
      });

      // Smooth anchor scroll (and close mobile nav)
      document.querySelectorAll('a[href^="#"]').forEach(a => {
        a.addEventListener("click", function(e){
          const targetId = this.getAttribute("href");
          if (targetId === "#") return;
          const el = document.querySelector(targetId);
          if (!el) return;

          e.preventDefault();
          window.scrollTo({ top: el.offsetTop - 80, behavior: "smooth" });

          const nav = document.getElementById("navbarNav");
          if (nav?.classList.contains("show")) {
            new bootstrap.Collapse(nav).hide();
          }
        });
      });

      // Medicine search
      const medicineSearch = document.getElementById("medicineSearch");
      medicineSearch?.addEventListener("keyup", function(){
        const term = this.value.toLowerCase();
        document.querySelectorAll(".medicine-card").forEach(card => {
          const text = card.innerText.toLowerCase();
          card.parentElement.style.display = text.includes(term) ? "" : "none";
        });
      });

      // Back to top
      const toTopBtn = document.getElementById("toTopBtn");
      window.addEventListener("scroll", () => {
        toTopBtn.style.display = window.scrollY > 600 ? "inline-flex" : "none";
      });
      toTopBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
    });