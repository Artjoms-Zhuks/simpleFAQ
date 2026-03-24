    const data = [
      {
        cat: "start",
        label: "Начало работы",
        items: [
          { q: "How do I get started with the product?", a: "Sign up on the website, confirm your email address, and follow the setup wizard’s instructions. The whole process takes less than 5 minutes." },
          { q: "Is there a free trial period?", a: "Yes, we offer a 14-day free trial with all the features of the Pro plan. No credit card is required." },
          { q: "Which browsers are supported?", a: "The product works in all modern browsers: Chrome, Firefox, Safari, and Edge. We recommend using the latest versions." },
        ]
      },
      {
        cat: "billing",
        label: "Payment",
        items: [
          { q: "What payment methods are available?", a: "We accept Visa, Mastercard, as well as PayPal and bank transfers for corporate clients." },
          { q: "Can I change my plan at any time?", a: "Yes, you can upgrade or downgrade your plan at any time by going to “Settings → Subscription.” The changes will take effect immediately." },
          { q: "How do I get an invoice for a business?", a: "Enter your company details in the “Settings → Invoicing” section—invoices will be generated automatically each billing period." },
        ]
      },
      {
        cat: "account",
        label: "Account",
        items: [
          { q: "How do I change my password?", a: "Go to “Settings → Security” and click “Change Password.” You can also use the link on the login page that says “Forgot your password?”»." },
          { q: "Can I invite a team?", a: "Yes, with the Team plan and higher, you can add an unlimited number of participants and assign roles to them." },
        ]
      },
      {
        cat: "integrations",
        label: "Integrations",
        items: [
          { q: "What integrations are available?", a: "We support integrations with Slack, Notion, Jira, GitHub, Zapier, and more than 50 other services via our open API." },
          { q: "Is there a public API?", a: "Yes, the complete API documentation is available at developers.yourproduct.com. API keys are generated in the “Settings → API” section." },
        ]
      },
    ];

    function render(filter, search) {
      const list = document.getElementById("faqList");
      const noRes = document.getElementById("noResults");
      list.innerHTML = "";
      let total = 0;
      const s = (search || "").toLowerCase();

      data.forEach(section => {
        if (filter !== "all" && section.cat !== filter) return;
        const items = section.items.filter(i => !s || i.q.toLowerCase().includes(s) || i.a.toLowerCase().includes(s));
        if (!items.length) return;
        total += items.length;

        const sec = document.createElement("div");
        sec.className = "faq-section";

        const label = document.createElement("p");
        label.className = "section-label";
        label.textContent = section.label;
        sec.appendChild(label);

        items.forEach(item => {
          const el = document.createElement("div");
          el.className = "faq-item";
          el.innerHTML = `
            <button class="faq-q">
              <span class="faq-q-text">${item.q}</span>
              <span class="faq-icon">
                <svg viewBox="0 0 10 10" fill="none" stroke-width="1.5">
                  <line x1="5" y1="1" x2="5" y2="9"/>
                  <line x1="1" y1="5" x2="9" y2="5"/>
                </svg>
              </span>
            </button>
            <div class="faq-a"><p class="faq-a-inner">${item.a}</p></div>
          `;
          el.querySelector(".faq-q").addEventListener("click", () => {
            const wasOpen = el.classList.contains("open");
            document.querySelectorAll(".faq-item.open").forEach(o => o.classList.remove("open"));
            if (!wasOpen) el.classList.add("open");
          });
          sec.appendChild(el);
        });

        list.appendChild(sec);
      });

      noRes.style.display = total === 0 ? "block" : "none";
    }

    document.getElementById("searchInput").addEventListener("input", e => {
      const active = document.querySelector(".cat-btn.active");
      render(active ? active.dataset.cat : "all", e.target.value);
    });

    document.getElementById("cats").addEventListener("click", e => {
      if (!e.target.classList.contains("cat-btn")) return;
      document.querySelectorAll(".cat-btn").forEach(b => b.classList.remove("active"));
      e.target.classList.add("active");
      render(e.target.dataset.cat, document.getElementById("searchInput").value);
    });

    render("all", "");