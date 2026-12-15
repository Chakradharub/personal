import { Fragment } from "react";

type PageName = "professional" | "personal";

interface ContactLink {
  value: string; // text shown on the page
  href: string; // where it links to
}

interface ContactItem {
  label: string;
  links: ContactLink[];
  external?: boolean; // opens in a new tab
  display: Record<PageName, boolean>; // true = shown on that page
}

// Edit these with your real details.
// Set a page to true to show the item there, or false to hide it.
const contacts: ContactItem[] = [
  {
    label: "Phone",
    links: [
      { value: "+91 88790 82819", href: "tel:+918879082819" },
      { value: "+44 78671 09660", href: "tel:+447867109660" },
    ],
    display: { professional: true, personal: true },
  },
  {
    label: "Email",
    links: [
      { value: "chakriub318@gmail.com", href: "mailto:chakriub318@gmail.com" },
    ],
    display: { professional: true, personal: true },
  },
  {
    label: "GitHub",
    links: [
      {
        value: "github.com/your-username",
        href: "https://github.com/your-username",
      },
    ],
    external: true,
    display: { professional: false, personal: false },
  },
  {
    label: "LinkedIn",
    links: [
      {
        value: "My linkedIn profile",
        href: "https://www.linkedin.com/in/bhanusundar-chakradhar-upadrashta-99b393193",
      },
    ],
    external: true,
    display: { professional: true, personal: false },
  },
  {
    label: "Instagram",
    links: [
      {
        value: "instagram.com/your-username",
        href: "https://www.instagram.com/your-username",
      },
    ],
    external: true,
    display: { professional: false, personal: true },
  },
];

function Contact({ page }: { page: PageName }) {
  const visibleContacts = contacts.filter((contact) => contact.display[page]);

  return (
    <footer className="contact-section">
      <div className="section-heading">
        <h1>Contact Me</h1>
      </div>

      <ul className="contact-list">
        {visibleContacts.map((contact) => (
          <li className="contact-item" key={contact.label}>
            <span className="contact-label">{contact.label}</span>
            <span className="contact-values">
              {contact.links.map((link, index) => (
                <Fragment key={link.href}>
                  {index > 0 && <span className="contact-separator"> / </span>}
                  <a
                    className="contact-link"
                    href={link.href}
                    {...(contact.external && {
                      target: "_blank",
                      rel: "noopener noreferrer",
                    })}
                  >
                    {link.value}
                  </a>
                </Fragment>
              ))}
            </span>
          </li>
        ))}
      </ul>
    </footer>
  );
}

export default Contact;