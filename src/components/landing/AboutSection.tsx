import FlashOnOutlinedIcon from "@mui/icons-material/FlashOnOutlined";
import GroupsOutlinedIcon from "@mui/icons-material/GroupsOutlined";
import DashboardOutlinedIcon from "@mui/icons-material/DashboardOutlined";

export default function AboutSection() {
  const benefits = [
    {
      icon: <FlashOnOutlinedIcon />,
      title: "Simplified Communication",
      description:
        "Manage your bulk SMS and email campaigns without switching between different platforms.",
    },
    {
      icon: <GroupsOutlinedIcon />,
      title: "Reach Your Audience",
      description:
        "Organise your recipient lists and communicate with customers, clients and communities.",
    },
    {
      icon: <DashboardOutlinedIcon />,
      title: "One Central Workspace",
      description:
        "Keep your contacts, campaigns and messaging activities organised in one place.",
    },
  ];

  return (
    <section className="about-section" id="about">
      <div className="about-content">
        <span className="about-label">ABOUT BLAST HUB</span>

        <h2>
          Better communication starts with
          <span> the right tools.</span>
        </h2>

        <p>
          Blast Hub is a bulk messaging platform designed to make
          communication easier. It brings SMS and email campaign
          management together, helping businesses and organisations
          reach their audiences from one central workspace.
        </p>

        <p>
          Whether you're sharing updates, announcements or promotional
          messages, Blast Hub gives you a straightforward way to
          organise and manage your campaigns.
        </p>
      </div>

      <div className="about-benefits">
        {benefits.map((benefit) => (
          <div className="about-benefit" key={benefit.title}>
            <div className="about-icon">{benefit.icon}</div>

            <div>
              <h3>{benefit.title}</h3>
              <p>{benefit.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}