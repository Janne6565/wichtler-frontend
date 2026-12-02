import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { LogOut } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useSignOut } from "@/features/auth/useSignOut";
import { Avatar } from "./Avatar";

/** The name pill in the header; opens a menu with "Abmelden". */
export function AccountMenu({ id, name }: { readonly id: string; readonly name: string }) {
  const { t } = useTranslation();
  const signOut = useSignOut();
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger
        aria-label={t("common.accountOf", { name })}
        className="flex h-11 items-center gap-2 rounded-full border border-line bg-surface pr-1.5 pl-3 text-[15px] font-semibold text-ink"
      >
        {name}
        <Avatar id={id} name={name} />
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content
          align="end"
          sideOffset={8}
          className="z-50 min-w-[200px] rounded-2xl border border-line bg-surface p-1.5 text-ink shadow-pop"
        >
          <DropdownMenu.Item
            onSelect={() => void signOut()}
            className="flex min-h-[46px] cursor-pointer items-center gap-2.5 rounded-[10px] px-3 text-[15px] font-semibold outline-none data-highlighted:bg-surface2"
          >
            <LogOut size={18} aria-hidden />
            {t("common.logout")}
          </DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}
