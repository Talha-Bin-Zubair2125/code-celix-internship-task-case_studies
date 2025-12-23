import React from "react";
import "../Styling/Pricing.css";

function Pricing() {
  /*
       // Used ChatGPT for Styling and For Understanding Some Things like key 
        Notes 

        key is not a prop react uses it internally to track elements in a list 
        basically we use key for reconciliation. React’s process of comparing the previous virtual DOM with the new virtual DOM to determine the minimal changes needed in the actual DOM.

        React uses the key during reconciliation to figure out which elements in a list have changed, been added, or removed.
        This allows React to update only the affected elements in the DOM instead of re-rendering the entire list, which improves performance.

        Using the index as key is safe only for static lists—lists that don’t change, reorder, or have items added/removed.

        For dynamic lists, you should use a unique value from the data itself (like an ID or a unique property) as the key, not the index. This ensures React can correctly track each item across updates. if there is any update react re-use it not recreate
   */

  const features = [
    {
      feature: "Task Automation",
      starter: "5 tasks",
      business: "20 tasks",
      enterprise: "Unlimited",
    },
    {
      feature: "AI Chatbot & Email",
      starter: "✔",
      business: "✔",
      enterprise: "✔",
    },
    {
      feature: "Analytics Dashboard",
      starter: "Basic",
      business: "Advanced",
      enterprise: "Full Suite",
    },
    {
      feature: "Workflow Integration",
      starter: "✖",
      business: "CRM & Tools",
      enterprise: "Full ERP/CRM",
    },
    {
      feature: "Number of Users",
      starter: "Up to 5",
      business: "Up to 25",
      enterprise: "Unlimited",
    },
    {
      feature: "Support",
      starter: "Community",
      business: "Priority",
      enterprise: "24/7 + Dedicated Manager",
    },
    {
      feature: "Custom AI Solutions",
      starter: "✖",
      business: "✖",
      enterprise: "✔",
    },
  ];

  const Starter_Plan_Features = [
    "Task Automation For 5 Processes",
    "Email And Chatbot Support",
    "Basic Analytics Dashboard",
    "Up to 5 Users",
    "Community Support",
  ];

  const Business_Plan_Features = [
    "Task Automation For 20 Processes",
    "AI-Powered Email & Chatbot",
    "Advanced Analytics & Reports",
    "Workflow Integration with CRM & Tools",
    "Up to 25 Users",
    "Priority Support",
  ];

  const Enterprise_Plan_Features = [
    "Unlimited Task Automation",
    "Custom AI Solutions",
    "Full Analytics Suite with Insights",
    "ERP & CRM Integration",
    "Unlimited Users",
    "Dedicated Account Manager & 24/7 Support",
  ];

  return (
    <div className="pricing-container">
      <h2 className="pricing-heading">Upgrade Your Plan</h2>

      {/* Cards Wrapper */}
      <div className="plan-cards-wrapper">
        {/* Starter Plan */}
        <div className="plan-card">
          <h3 className="plan-title">Starter Plan</h3>
          <p className="plan-subtitle">
            Small businesses and startups looking to automate basic tasks.
          </p>
          <p className="plan-label">Features:</p>
          <ul className="plan-features">
            {Starter_Plan_Features.map((value, index) => (
              <li key={index}>{value}</li>
            ))}
          </ul>
          <p className="plan-price">$29/month</p>
          <button className="plan-button">Buy Now</button>
        </div>

        {/* Business Plan */}
        <div className="plan-card">
          <h3 className="plan-title">Business Plan</h3>
          <p className="plan-subtitle">
            Growing businesses seeking advanced automation to streamline
            operations.
          </p>
          <p className="plan-label">Features:</p>
          <ul className="plan-features">
            {Business_Plan_Features.map((value, index) => (
              <li key={index}>{value}</li>
            ))}
          </ul>
          <p className="plan-price">$79/month</p>
          <button className="plan-button">Buy Now</button>
        </div>

        {/* Enterprise Plan */}
        <div className="plan-card">
          <h3 className="plan-title">Enterprise Plan</h3>
          <p className="plan-subtitle">
            Large organizations needing comprehensive automation across
            departments.
          </p>
          <p className="plan-label">Features:</p>
          <ul className="plan-features">
            {Enterprise_Plan_Features.map((value, index) => (
              <li key={index}>{value}</li>
            ))}
          </ul>
          <p className="plan-price">$120/month</p>
          <button className="plan-button">Buy Now</button>
        </div>
      </div>

      {/* Feature Comparison Table */}
      <div className="table-wrapper">
        <table className="feature-table">
          <thead>
            <tr>
              <th>Feature</th>
              <th>Starter Plan</th>
              <th>Business Plan</th>
              <th>Enterprise Plan</th>
            </tr>
          </thead>
          <tbody>
            {features.map((item, index) => (
              <tr key={index}>
                <td>{item.feature}</td>
                <td>{item.starter}</td>
                <td>{item.business}</td>
                <td>{item.enterprise}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Pricing;
