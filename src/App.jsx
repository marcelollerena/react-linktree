import { Footer } from "./components/footer/footer";
import { Description } from "./components/description/description";
import { LinkTree } from "./components/link-tree/link-tree";
import { MyProfile } from "./components/my-profile/my-profile";

import styles from "./styles/app.module.css";

export function App() {
  return (
    <main className={styles.container}>
      <MyProfile />
      <Description />
      <LinkTree />
      <Footer />
    </main>
  );
}
