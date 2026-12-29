import { BackupView } from "~/features/backup-lessons";

import { ColorModeSwitcher } from "../ColorModeSwitcher";

const Navbar = () => {
  return (
    <div className="flex gap-3 mt-4 ml-4">
      <ColorModeSwitcher />
      <BackupView />
    </div>
  );
};

export default Navbar;
