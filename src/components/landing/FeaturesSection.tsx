import SmsOutlinedIcon from "@mui/icons-material/SmsOutlined";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import UploadFileOutlinedIcon from "@mui/icons-material/UploadFileOutlined";
import CampaignOutlinedIcon from "@mui/icons-material/CampaignOutlined";

export default function FeaturesSection() {
  const features = [
    {
      icon: <SmsOutlinedIcon />,
      title: "Bulk SMS",
      description:
        "Reach your customers quickly by sending SMS messages to large recipient lists.",
    },
    {
      icon: <EmailOutlinedIcon />,
      title: "Bulk Email",
      description:
        "Create and send email campaigns to connect with your audience.",
    },
    {
      icon: <UploadFileOutlinedIcon />,
      title: "CSV Uploads",
      description:
        "Import your contacts easily by uploading recipient lists in CSV format.",
    },
    {
      icon: <CampaignOutlinedIcon />,
      title: "Campaign Management",
      description:
        "Organise your campaigns and keep track of their sending progress and status.",
    },
  ];

  return (
    <section className="features-section" id="features">
      <div className="features-heading">
        <span>OUR FEATURES</span>
        <h2>Everything you need to reach your audience</h2>
        <p>
          Simple tools to help you manage your SMS and email campaigns
          from one place.
        </p>
      </div>

      <div className="features-grid">
        {features.map((feature) => (
          <div className="feature-card" key={feature.title}>
            <div className="feature-icon">{feature.icon}</div>
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}