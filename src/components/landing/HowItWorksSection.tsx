import PersonAddAlt1OutlinedIcon from "@mui/icons-material/PersonAddAlt1Outlined";
import UploadFileOutlinedIcon from "@mui/icons-material/UploadFileOutlined";
import EditNoteOutlinedIcon from "@mui/icons-material/EditNoteOutlined";
import SendOutlinedIcon from "@mui/icons-material/SendOutlined";

export default function HowItWorksSection() {
  const steps = [
    {
      number: "01",
      icon: <PersonAddAlt1OutlinedIcon />,
      title: "Create Your Account",
      description:
        "Sign up for Blast Hub and access your messaging workspace.",
    },
    {
      number: "02",
      icon: <UploadFileOutlinedIcon />,
      title: "Upload Your Contacts",
      description:
        "Import your recipient lists easily using a CSV file.",
    },
    {
      number: "03",
      icon: <EditNoteOutlinedIcon />,
      title: "Create Your Campaign",
      description:
        "Write your message, choose your recipients and prepare your campaign.",
    },
    {
      number: "04",
      icon: <SendOutlinedIcon />,
      title: "Send Your Campaign",
      description:
        "Launch your campaign and monitor its sending progress.",
    },
  ];

  return (
    <section className="how-it-works-section" id="how-it-works">
      <div className="how-heading">
        <span>HOW IT WORKS</span>
        <h2>Start sending in four simple steps</h2>
        <p>
          Everything you need to launch and manage your messaging
          campaigns, without unnecessary complexity.
        </p>
      </div>

      <div className="steps-grid">
        {steps.map((step) => (
          <div className="step-card" key={step.number}>
            <div className="step-number">{step.number}</div>

            <div className="step-icon">{step.icon}</div>

            <h3>{step.title}</h3>
            <p>{step.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}