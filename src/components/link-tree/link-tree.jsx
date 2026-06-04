import styles from "./link-tree.module.css";

const links = [
  { id: 1, link: "#", label: "Linkedin", background: "#0a66c2" },
  { id: 2, link: "#", label: "Youtube", background: "#FF0000" },
  { id: 3, link: "#", label: "Instagram", background: "#E4405F" },
  { id: 4, link: "#", label: "Whatsapp", background: "#25D366" },
];

export function LinkTree() {
  return (
    <ul className={styles.container}>
      {links.map((link) => (
        <li style={{ backgroundColor: link.background }}>
          <a href={link.id}>{link.label}</a>
        </li>
      ))}
    </ul>
  );
}
