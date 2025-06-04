export function formatDateLong(date: Date): string {
  const options: Intl.DateTimeFormatOptions = {
    month: "long",
    day: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  };

  const formattedDate = date?.toLocaleString("en-US", options).toUpperCase();
  return formattedDate?.replace(",", "");
}


export function signOut() {
  localStorage.removeItem("token");
  // localStorage.removeItem("profilePhoto");
  // localStorage.removeItem("user");
  // localStorage.removeItem("userEmail");
  // localStorage.removeItem("showAccountSetupWarning");
}