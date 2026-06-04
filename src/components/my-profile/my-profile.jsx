import styles from "./my-profile.module.css";

export function MyProfile() {
  return (
    <section className={styles.container}>
      <img
        className={styles.avatar}
        src="https://i.pravatar.cc/200"
        alt="Marcelo"
      />
      <h3>Marcelo Llerena</h3>
    </section>
  );
}
