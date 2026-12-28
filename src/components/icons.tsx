import type { ReactNode } from "react";

function Icon({ children }: { children: ReactNode }) {
  return (
    <svg
      aria-hidden
      width={22}
      height={22}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </svg>
  );
}

export function SearchIcon() {
  return (
    <Icon>
      <circle cx="9.167" cy="9.167" r="6.667" />
      <path d="M17.5 17.5L13.917 13.917" />
    </Icon>
  );
}

export function CartIcon() {
  return (
    <Icon>
      <path d="M1.708 1.708H3.375L5.591 12.059C5.673 12.438 5.884 12.777 6.188 13.017C6.492 13.257 6.87 13.384 7.258 13.375H15.408C15.787 13.375 16.155 13.245 16.451 13.007C16.746 12.769 16.951 12.437 17.033 12.067L18.408 5.875H4.266" />
      <circle cx="6.667" cy="17.5" r="0.833" />
      <circle cx="15.833" cy="17.5" r="0.833" />
    </Icon>
  );
}

export const heartPath =
  "M10 17.2C10 17.2 2.2 12.7 2.2 7.2C2.2 4.7 4.1 2.9 6.4 2.9C7.9 2.9 9.3 3.7 10 5C10.7 3.7 12.1 2.9 13.6 2.9C15.9 2.9 17.8 4.7 17.8 7.2C17.8 12.7 10 17.2 10 17.2Z";

export function HeartIcon() {
  return (
    <Icon>
      <path d={heartPath} />
    </Icon>
  );
}

export function UserIcon() {
  return (
    <Icon>
      <circle cx="10" cy="6.667" r="4.167" />
      <path d="M3.333 17.5C3.333 13.818 6.318 10.833 10 10.833C13.682 10.833 16.667 13.818 16.667 17.5" />
    </Icon>
  );
}

export function BellIcon() {
  return (
    <Icon>
      <path d="M10 2.5C6.9 2.5 5 4.9 5 7.6C5 11.6 3.2 13.2 3.2 14.2H16.8C16.8 13.2 15 11.6 15 7.6C15 4.9 13.1 2.5 10 2.5ZM8.2 16.8C8.6 17.4 9.2 17.7 10 17.7C10.8 17.7 11.4 17.4 11.8 16.8" />
    </Icon>
  );
}

export function HomeIcon() {
  return (
    <Icon>
      <path d="M2.8 9L10 2.8L17.2 9M4.6 7.6V16.8H15.4V7.6M8 16.8V11.8H12V16.8" />
    </Icon>
  );
}

export function BoxIcon() {
  return (
    <Icon>
      <path d="M10 2.2L17 5.8V14.2L10 17.8L3 14.2V5.8L10 2.2ZM3 5.8L10 9.4L17 5.8M10 9.4V17.8M6.5 4L13.5 7.6" />
    </Icon>
  );
}

export function PinIcon() {
  return (
    <Icon>
      <path d="M10 17.8C13.4 14.4 15.8 11.4 15.8 8.2C15.8 4.9 13.2 2.2 10 2.2C6.8 2.2 4.2 4.9 4.2 8.2C4.2 11.4 6.6 14.4 10 17.8Z" />
      <circle cx="10" cy="8.2" r="2.1" />
    </Icon>
  );
}

export function LogOutIcon() {
  return (
    <Icon>
      <path d="M8 2.8H4.4C3.7 2.8 3.2 3.3 3.2 4V16C3.2 16.7 3.7 17.2 4.4 17.2H8M8 10H17.2M13.6 6.2L17.2 10L13.6 13.8" />
    </Icon>
  );
}

export function FilterIcon() {
  return (
    <Icon>
      <path d="M2.5 6H8.3M12.7 6H17.5M2.5 14H5.3M9.7 14H17.5" />
      <circle cx="10.5" cy="6" r="2.2" />
      <circle cx="7.5" cy="14" r="2.2" />
    </Icon>
  );
}

export function CheckIcon() {
  return (
    <Icon>
      <path d="M4 10.5L8.2 14.7L16 5.8" />
    </Icon>
  );
}

export function CloseIcon() {
  return (
    <Icon>
      <path d="M4.5 4.5L15.5 15.5M15.5 4.5L4.5 15.5" />
    </Icon>
  );
}

export function TrashIcon() {
  return (
    <Icon>
      <path d="M3 5.2H17M7.5 5.2V3.4C7.5 2.8 8 2.3 8.6 2.3H11.4C12 2.3 12.5 2.8 12.5 3.4V5.2M4.8 5.2L5.6 16.2C5.7 17 6.3 17.6 7.1 17.6H12.9C13.7 17.6 14.3 17 14.4 16.2L15.2 5.2M8.3 8.8V14M11.7 8.8V14" />
    </Icon>
  );
}

export function TruckIcon() {
  return (
    <Icon>
      <path d="M4.2 14.6H2.6C2 14.6 1.6 14.2 1.6 13.6V5.4C1.6 4.8 2 4.4 2.6 4.4H11C11.6 4.4 12 4.8 12 5.4V14.6H7.6M12 7.6H15.2L18.4 11V13.6C18.4 14.2 18 14.6 17.4 14.6H16.6M13.2 14.6H12" />
      <circle cx="5.9" cy="14.9" r="1.7" />
      <circle cx="14.9" cy="14.9" r="1.7" />
    </Icon>
  );
}

export function ArrowRightIcon() {
  return (
    <Icon>
      <path d="M4 10H16M10.8 4.8L16 10L10.8 15.2" />
    </Icon>
  );
}

/** Small line icons for payment methods that have no brand logo. */
export function BankIcon() {
  return (
    <svg
      aria-hidden
      width="15"
      height="15"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M2 6L8 2.5L14 6H2ZM3.8 6V11.5M6.6 6V11.5M9.4 6V11.5M12.2 6V11.5M2 13.5H14M3 11.5H13" />
    </svg>
  );
}

export function CashIcon() {
  return (
    <svg
      aria-hidden
      width="15"
      height="15"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="1.2" y="3.8" width="13.6" height="8.4" rx="1.2" />
      <path d="M6.2 6H9.8M6.2 7.5H9.8M6.2 6C8.9 6 8.9 9 6.2 9L8.9 10.6M3.4 8H3.5M12.5 8H12.6" />
    </svg>
  );
}

export function InstagramIcon() {
  return (
    <Icon>
      <rect x="2.5" y="2.5" width="15" height="15" rx="4.4" />
      <circle cx="10" cy="10" r="3.5" />
      <path d="M14.3 5.7H14.31" />
    </Icon>
  );
}

export function FacebookIcon() {
  return (
    <svg
      aria-hidden
      width={20}
      height={20}
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M9.6 22.5v-9.3H6.4V9.3h3.2V6.9c0-3.6 2-5.4 5.2-5.4 1.2 0 2.2.1 2.8.2v3.5h-1.9c-1.6 0-2 .8-2 2v2.1h3.8l-.6 3.9h-3.2v9.3z" />
    </svg>
  );
}

export function ThreadsIcon() {
  return (
    <svg
      aria-hidden
      width={20}
      height={20}
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.589 12c.027 3.086.718 5.496 2.057 7.164 1.43 1.783 3.631 2.698 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.704-3.73 1.79-1.202.065-2.361-.218-3.259-.801-1.063-.689-1.685-1.74-1.752-2.964-.065-1.19.408-2.285 1.33-3.082.88-.76 2.119-1.207 3.583-1.291a13.853 13.853 0 0 1 3.02.142c-.126-.742-.375-1.332-.75-1.757-.513-.586-1.308-.883-2.359-.89h-.029c-.844 0-1.992.232-2.721 1.32L7.734 7.847c.98-1.454 2.568-2.256 4.478-2.256h.044c3.194.02 5.097 1.975 5.287 5.388.108.046.216.094.321.142 1.49.7 2.58 1.761 3.154 3.07.797 1.82.871 4.79-1.548 7.158-1.85 1.81-4.094 2.628-7.277 2.65Zm1.003-11.69c-.242 0-.487.007-.739.021-1.836.103-2.98.946-2.916 2.143.067 1.256 1.452 1.839 2.784 1.767 1.224-.065 2.818-.543 3.086-3.71a10.5 10.5 0 0 0-2.215-.221z" />
    </svg>
  );
}
