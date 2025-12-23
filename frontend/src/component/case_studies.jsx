import React from "react";
import "../Stylings/Case_studies.css";
import { useState } from "react";

function Case_studies() {
  const [button, setbutton] = useState(null);

  const case_studies_headings = [
    "Sales & Lead Management Automation for an E-Commerce Business",
    "Automating Customer Support for a Growing Startup",
    "Business Process Automation for a Mid-Sized Enterprise",
  ];

  const case_studies_content = [
    {
      Problem:
        "A fast-growing startup was overwhelmed by customer support requests across email, website chat, and social media. The manual handling of queries led to delayed responses, high support costs, and inconsistent customer experiences",
      Solution:
        "CodeCelix implemented an AI-powered customer support automation system. An intelligent chatbot was integrated into the website to handle frequently asked questions, while AI-driven ticket routing automatically assigned complex issues to the right support agents",
      Results:
        "The automation solution streamlined customer interactions, improved response times, and reduced operational overhead",
      Key_Metrics: [
        "Response time reduced by 65%",
        "Human support workload reduced by 50%",
        "Support operational costs lowered by 35%",
        "Customer satisfaction increased by 40%",
      ],
    },
    {
      Problem:
        "A mid-sized enterprise relied on manual processes for invoice handling, data entry, and report generation. These repetitive tasks caused delays, frequent errors, and limited employee productivity.",
      Solution:
        "CodeCelix developed a custom AI-driven business automation platform that automated invoice processing, data extraction, validation, and report generation. The system seamlessly integrated with existing ERP and accounting software.",
      Results:
        "The enterprise achieved faster processing times, improved accuracy, and allowed employees to focus on strategic tasks.",
      Key_Metrics: [
        "Invoice processing time reduced by 70%",
        "Data entry errors reduced by 85%",
        "Operational efficiency improved by 50%",
        "ROI achieved within 6 months",
      ],
    },
    {
      Problem:
        "An e-commerce business struggled with managing leads, tracking customer behavior, and following up with potential buyers. Manual lead handling resulted in lost sales opportunities and low conversion rates.",
      Solution:
        "CodeCelix implemented an AI-powered sales automation system that tracked user behavior, scored leads based on intent, and triggered automated follow-ups through email and CRM integrations.",
      Results:
        "The business experienced higher conversion rates and improved sales efficiency with minimal manual effort.",
      Key_Metrics: [
        "Lead conversion rate increased by 45%",
        "Sales follow-up time reduced by 60%",
        "Sales team productivity increased by 40%",
        "Monthly revenue growth of 30%",
      ],
    },
  ];
  return (
    <>
      <div className="container">
        {case_studies_headings.map((value, index) => (
          <div className="case-study-card" key={index}>
            <h3 className="case-study-heading">{value}</h3>
            <button className="read-more-btn" onClick={() => setbutton(index)}>
              {button === index ? "Show Less" : "Read More"}
            </button>

            {button === index && (
              <div className="case-study-content">
                <p>
                  <strong>Problem:</strong>{" "}
                  {case_studies_content[index].Problem}
                </p>
                <p>
                  <strong>Solution:</strong>{" "}
                  {case_studies_content[index].Solution}
                </p>
                <p>
                  <strong>Results:</strong>{" "}
                  {case_studies_content[index].Results}
                </p>
                <ul>
                  {case_studies_content[index].Key_Metrics.map((metric, i) => (
                    <li key={i}>{metric}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ))}
      </div>
    </>
  );
}

export default Case_studies;
