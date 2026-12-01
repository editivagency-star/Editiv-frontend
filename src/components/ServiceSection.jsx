import "../styles/serviceSection.css";
import {
  FiCamera,
  FiScissors,
  FiEdit3,
  FiLayout,
  FiSmile,
  FiShare2,
} from "react-icons/fi";

const services = [
  {
    title: "Content Production",
    icon: FiCamera,
    desc: "Our team shoots high-quality videos tailored for your brand content.",
    tag: "Video",
  },
  {
    title: "Video Editing",
    icon: FiScissors,
    desc: "We craft captivating videos using fast-paced, retention-focused editing.",
    tag: "Editing",
  },
  {
    title: "Research & Writing",
    icon: FiEdit3,
    desc: "For every piece of content, we research your market and write high-converting copy.",
    tag: "Copy",
  },
  {
    title: "Graphic Designing",
    icon: FiLayout,
    desc: "Our visual design experts create aesthetic designs that stand out on every feed.",
    tag: "Design",
  },
  {
    title: "Meme Marketing",
    icon: FiSmile,
    desc: "Ideate and create relatable memes that resonate with your audience.",
    tag: "Viral",
  },
  {
    title: "Social Media Management",
    icon: FiShare2,
    desc: "End-to-end social media management to optimize content and drive engagement.",
    tag: "Growth",
  },
];

export default function ServiceSection() {
  return (
    <section className="service-section" id="deliverables">
      <p className="service-label">INSIDE EVERY PARTNERSHIP</p>
      <h2 className="service-title">
        How we execute for your brand
      </h2>

      <div className="service-grid">
        {services.map((item, i) => {
          const Icon = item.icon;
          return (
            <div className="svc-card" key={i}>
              <div className="svc-icon-wrap">
                <Icon className="svc-icon" />
              </div>

              <span className="svc-tag">{item.tag}</span>

              <h3 className="svc-name">{item.title}</h3>
              <p className="svc-desc">{item.desc}</p>

              <div className="svc-line" />
            </div>
          );
        })}
      </div>
    </section>
  );
}
