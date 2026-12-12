export type Language = "en" | "si";

export interface ScheduleEntry {
  time: string;
  title: string;
  subtitle: string;
  highlight?: boolean;
  iconKey: "clock" | "rings" | "camera" | "utensils" | "farewell";
}

export interface Translations {
  envelopeAriaLabel: string;
  hero: {
    dearGuest: (name: string) => string;
    eyebrow: string;
    headline: string;
    coupleNames: string;
    openInvitation: string;
    togetherWithFamilies: string;
    brideName: string;
    ampersand: string;
    groomName: string;
    inviteBody: string;
    poruwaTimeBadge: string;
    eventHoursBadge: string;
    venueShort: string;
    confirmRsvpBtn: string;
    exploreCue: string;
  };
  scratchCard: {
    foilTitle: string;
    foilSubtitle: string;
    month: string;
    day: string;
    weekday: string;
    year: string;
    hintUnrevealed: string;
    hintRevealed: string;
    ariaUnrevealed: string;
    ariaRevealed: string;
  };
  countdown: {
    eyebrow: string;
    scriptPrefix: string;
    heading: string;
    units: {
      days: string;
      hours: string;
      mins: string;
      secs: string;
    };
    subtitle: string;
  };
  schedule: {
    eyebrow: string;
    scriptPrefix: string;
    heading: string;
    subtitle: string;
    highlightBadge: string;
    items: ScheduleEntry[];
  };
  venue: {
    eyebrow: string;
    scriptPrefix: string;
    heading: string;
    hotelName: string;
    address: string;
    tagline: string;
    timing: string;
    seatingNote: string;
    mapsButton: string;
  };
  rsvp: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    joiningLabel: string;
    accepts: string;
    declines: string;
    nameLabel: string;
    namePlaceholder: string;
    liquorLabel: string;
    liquorZero: string;
    guestCountLabel: (count: number) => string;
    messageLabel: string;
    messagePlaceholder: string;
    sendBtn: string;
    sendingBtn: string;
    updateBtn: string;
    thankYou: (name: string) => string;
    savedAttending: (liquorCount: number) => string;
    savedDeclined: string;
    callLabel: string;
    errorSave: string;
    errorNetwork: string;
  };
  footer: {
    coupleNames: string;
    datePlace: string;
    closing: string;
  };
  music: {
    playLabel: string;
    pauseLabel: string;
    hintPrefix: string;
  };
  admin: {
    lockAria: string;
    loginTitle: string;
    loginSubtitle: string;
    passcodeLabel: string;
    passcodePlaceholder: string;
    unlockBtn: string;
    unlockingBtn: string;
    dashboardTitle: string;
    totalLiquor: string;
    attending: string;
    declined: string;
    emptyList: string;
    signOut: string;
    refresh: string;
    close: string;
  };
}

export const TRANSLATIONS: Record<Language, Translations> = {
  en: {
    envelopeAriaLabel: "Open wedding invitation envelope",
    hero: {
      dearGuest: (name) => `Dear ${name}`,
      eyebrow: "Two Hearts · One Forever",
      headline: "We're Getting Married!",
      coupleNames: "Ayesha & Manuja",
      openInvitation: "Open Invitation",
      togetherWithFamilies: "Together With Their Families",
      brideName: "Ayesha",
      ampersand: "&",
      groomName: "Manuja",
      inviteBody:
        "With joyful hearts, Mr. & Mrs. Perera and Mr. & Mrs. Perera invite you to share in our happiness and bless our marriage.",
      poruwaTimeBadge: "Poruwa · 9.15 AM",
      eventHoursBadge: "9.00 AM – 3.30 PM",
      venueShort: "Hotel Suisse, Kandy",
      confirmRsvpBtn: "Confirm Attendance (RSVP)",
      exploreCue: "Explore Celebration",
    },
    scratchCard: {
      foilTitle: "S C R A T C H   T O   R E V E A L",
      foilSubtitle: "our wedding date",
      month: "JAN",
      day: "20",
      weekday: "Wednesday",
      year: "2027",
      hintUnrevealed: "Rub the gold foil gently to reveal our date",
      hintRevealed: "Save the date · We cannot wait to celebrate",
      ariaUnrevealed:
        "Scratch off gold foil to reveal the wedding date, or press Enter",
      ariaRevealed: "Wedding date: Wednesday, January 20, 2027",
    },
    countdown: {
      eyebrow: "Counting Every Heartbeat",
      scriptPrefix: "Until the",
      heading: "Auspicious Hour",
      units: {
        days: "Days",
        hours: "Hours",
        mins: "Mins",
        secs: "Secs",
      },
      subtitle: "Wednesday, Jan 20, 2027 · Poruwa at 9:15 AM",
    },
    schedule: {
      eyebrow: "Order of Celebrations",
      scriptPrefix: "The",
      heading: "Schedule",
      subtitle: "Wedding Day · 9.00 AM to 3.30 PM · January 20, 2027",
      highlightBadge: "Highlight",
      items: [
        {
          time: "9.00 AM",
          title: "Arrival & Traditional Welcome",
          subtitle: "Morning Refreshments",
          iconKey: "clock",
        },
        {
          time: "9.15 AM",
          title: "The Poruwa Ceremony",
          subtitle: "Auspicious Nakath Hour",
          highlight: true,
          iconKey: "rings",
        },
        {
          time: "10.15 AM",
          title: "Registration & Portraits",
          subtitle: "Family Keepsakes",
          iconKey: "camera",
        },
        {
          time: "12.00 PM",
          title: "Wedding Luncheon & Reception",
          subtitle: "Festive Banquet",
          iconKey: "utensils",
        },
        {
          time: "3.30 PM",
          title: "Going Away & Blessings",
          subtitle: "Fond Farewell",
          iconKey: "farewell",
        },
      ],
    },
    venue: {
      eyebrow: "The Celebration Venue",
      scriptPrefix: "the",
      heading: "Venue",
      hotelName: "Hotel Suisse, Kandy",
      address: "30 Sangaraja Mawatha, Kandy 20000, Sri Lanka",
      tagline: "Heritage elegance overlooking the serene Kandy Lake",
      timing: "Wednesday, January 20, 2027 · 9.00 AM – 3.30 PM",
      seatingNote:
        "Kindly be seated by 9.05 AM ahead of the 9.15 AM Poruwa Ceremony.",
      mapsButton: "Google Maps",
    },
    rsvp: {
      eyebrow: "Celebrate With Us",
      heading: "R.S.V.P.",
      subtitle:
        "We can't wait to celebrate our big day with your love and blessings",
      joiningLabel: "Will You Be Joining Us?",
      accepts: "Accepts",
      declines: "Declines",
      nameLabel: "Full Name(s) *",
      namePlaceholder: "e.g. Mr. & Mrs. Silva",
      liquorLabel: "Guests Taking Liquor",
      liquorZero: "0 — Non-Alcoholic Only",
      guestCountLabel: (count) =>
        `${count} ${count === 1 ? "Guest" : "Guests"}`,
      messageLabel: "Blessings & Wishes",
      messagePlaceholder: "Share a warm blessing for Ayesha & Manuja...",
      sendBtn: "Send RSVP",
      sendingBtn: "Sending RSVP...",
      updateBtn: "Update Response",
      thankYou: (name) => `Thank You, ${name}`,
      savedAttending: (liquorCount) =>
        `We are delighted to welcome you${
          liquorCount > 0
            ? ` (${liquorCount} ${
                liquorCount === 1 ? "guest" : "guests"
              } enjoying liquor)`
            : " (non-alcoholic)"
        } on January 20, 2027.`,
      savedDeclined:
        "Thank you for letting us know. You will be warmly remembered in our thoughts and prayers.",
      callLabel: "Or Tap to Call Either Family",
      errorSave:
        "Could not save your RSVP right now. Please try again or call us.",
      errorNetwork:
        "Network error while sending RSVP. Please try again or call us.",
    },
    footer: {
      coupleNames: "Ayesha & Manuja",
      datePlace: "20 · January · 2027 · Hotel Suisse, Kandy",
      closing:
        "Thank you for being part of our love story · With warm regards from Mr. & Mrs. Perera and Mr. & Mrs. Perera",
    },
    music: {
      playLabel: "Play Sanda Mithuri instrumental music",
      pauseLabel: "Pause Sanda Mithuri instrumental music",
      hintPrefix: "Add your licensed instrumental MP3 at",
    },
    admin: {
      lockAria: "Admin login",
      loginTitle: "Couple Admin",
      loginSubtitle: "Enter your private passcode to view RSVPs and liquor count",
      passcodeLabel: "Admin Passcode",
      passcodePlaceholder: "Enter passcode",
      unlockBtn: "Unlock Dashboard",
      unlockingBtn: "Unlocking...",
      dashboardTitle: "RSVP & Liquor Summary",
      totalLiquor: "Total Liquor",
      attending: "Attending",
      declined: "Declined",
      emptyList: "No RSVP responses recorded yet.",
      signOut: "Sign Out",
      refresh: "Refresh",
      close: "Close",
    },
  },
  si: {
    envelopeAriaLabel: "විවාහ ආරාධනා පත්‍රය විවෘත කරන්න",
    hero: {
      dearGuest: (name) => `හිතවත් ${name}`,
      eyebrow: "හදවත් දෙකක් · සදාතනික බැඳීමක්",
      headline: "අපි යුග දිවියට පිවිසෙමු!",
      coupleNames: "අයේෂා සහ මනුජ",
      openInvitation: "ආරාධනාව විවෘත කරන්න",
      togetherWithFamilies: "දෙපාර්ශ්වයේ දෙමාපියන්ගේ ආශිර්වාද මැද",
      brideName: "අයේෂා",
      ampersand: "සහ",
      groomName: "මනුජ",
      inviteBody:
        "පෙරේරා මහතා සහ මහත්මිය හා පෙරේරා මහතා සහ මහත්මිය, අයේෂා සහ මනුජගේ විවාහ මංගල්‍යයේ සතුට බෙදාගැනීමට ඔබ සැමට සෙනෙහසින් ආරාධනා කර සිටිති.",
      poruwaTimeBadge: "පෝරුව · පෙ.ව. 9.15",
      eventHoursBadge: "පෙ.ව. 9.00 – ප.ව. 3.30",
      venueShort: "හොටෙල් සුවිස්, මහනුවර",
      confirmRsvpBtn: "පැමිණීම තහවුරු කරන්න",
      exploreCue: "උත්සව තොරතුරු බලන්න",
    },
    scratchCard: {
      foilTitle: "මෙතැන සූරන්න",
      foilSubtitle: "අපගේ මංගල දිනය",
      month: "ජනවාරි",
      day: "20",
      weekday: "බදාදා",
      year: "2027",
      hintUnrevealed: "මංගල දිනය දැකීමට රන් තීරුව මෘදුව සූරන්න",
      hintRevealed: "දිනය මතක තබා ගන්න · ඔබ සැම පිළිගැනීමට අපි සූදානම්",
      ariaUnrevealed:
        "මංගල දිනය බැලීමට රන් තීරුව සූරන්න, නැතහොත් Enter ඔබන්න",
      ariaRevealed: "විවාහ දිනය: 2027 ජනවාරි 20 බදාදා",
    },
    countdown: {
      eyebrow: "සුබ මොහොත උදාවන තෙක්",
      scriptPrefix: "සුබ",
      heading: "නැකත් මොහොත",
      units: {
        days: "දින",
        hours: "පැය",
        mins: "මිනිත්තු",
        secs: "තත්පර",
      },
      subtitle: "2027 ජනවාරි 20 බදාදා · පෝරුව පෙ.ව. 9.15",
    },
    schedule: {
      eyebrow: "මංගල දින පෙළගැස්ම",
      scriptPrefix: "උත්සව",
      heading: "කාලසටහන",
      subtitle: "මංගල දිනය · පෙ.ව. 9.00 සිට ප.ව. 3.30 දක්වා · 2027 ජනවාරි 20",
      highlightBadge: "විශේෂ",
      items: [
        {
          time: "පෙ.ව. 9.00",
          title: "අමුත්තන් පිළිගැනීම",
          subtitle: "උදෑසන තේ පැන් සංග්‍රහය",
          iconKey: "clock",
        },
        {
          time: "පෙ.ව. 9.15",
          title: "පෝරුවේ චාරිත්‍රය",
          subtitle: "සුබ නැකත් මොහොත",
          highlight: true,
          iconKey: "rings",
        },
        {
          time: "පෙ.ව. 10.15",
          title: "ලියාපදිංචිය සහ ඡායාරූප",
          subtitle: "පවුලේ සමරු ඡායාරූප",
          iconKey: "camera",
        },
        {
          time: "ප.ව. 12.00",
          title: "මංගල දිවා භෝජන සංග්‍රහය",
          subtitle: "ප්‍රීතිමත් භෝජන සංග්‍රහය",
          iconKey: "utensils",
        },
        {
          time: "ප.ව. 3.30",
          title: "නව යුවළ පිටත්ව යාම",
          subtitle: "ආශිර්වාද හා සමුගැනීම",
          iconKey: "farewell",
        },
      ],
    },
    venue: {
      eyebrow: "උත්සව ශාලාව",
      scriptPrefix: "මංගල",
      heading: "ස්ථානය",
      hotelName: "හොටෙල් සුවිස්, මහනුවර",
      address: "අංක 30, සංඝරාජ මාවත, මහනුවර 20000, ශ්‍රී ලංකාව",
      tagline: "සෙංකඩගල නුවර වැව අසබඩ ඓතිහාසික මංගල ශාලාව",
      timing: "2027 ජනවාරි 20 බදාදා · පෙ.ව. 9.00 – ප.ව. 3.30",
      seatingNote:
        "පෙ.ව. 9.15 සුබ නැකතට පෙර පෙ.ව. 9.05 වන විට අසුන් ගන්නා මෙන් කාරුණිකව ඉල්ලා සිටිමු.",
      mapsButton: "Google Maps වෙත යන්න",
    },
    rsvp: {
      eyebrow: "අප හා එක්වන්න",
      heading: "පැමිණීම දන්වන්න",
      subtitle:
        "ඔබගේ ආදරය හා ආශිර්වාදය මැද අපේ සුන්දර දිනය සැමරීමට සාදරයෙන් ඇරයුම් කරමු",
      joiningLabel: "ඔබ සහභාගී වනවාද?",
      accepts: "සහභාගී වෙමි",
      declines: "සහභාගී නොවෙමි",
      nameLabel: "සම්පූර්ණ නම *",
      namePlaceholder: "උදා: සිල්වා මහතා සහ මහත්මිය",
      liquorLabel: "මත්පැන් ගන්නා අමුත්තන් ගණන",
      liquorZero: "0 — මත්පැන් අවශ්‍ය නොවේ",
      guestCountLabel: (count) => `${count} දෙනෙක්`,
      messageLabel: "සුබ පැතුම් සහ ආශිර්වාද",
      messagePlaceholder:
        "අයේෂා සහ මනුජ වෙත ඔබේ උණුසුම් සුබ පැතුම එක් කරන්න...",
      sendBtn: "පිළිතුර යවන්න",
      sendingBtn: "යවමින් පවතී...",
      updateBtn: "පිළිතුර වෙනස් කරන්න",
      thankYou: (name) => `ස්තුතියි, ${name}`,
      savedAttending: (liquorCount) =>
        `2027 ජනවාරි 20 වන දින ඔබව සාදරයෙන් පිළිගැනීමට අපි බලාපොරොත්තු වෙමු${
          liquorCount > 0
            ? ` (මත්පැන් ගන්නා ${liquorCount} දෙනෙක්)`
            : " (මත්පැන් නොමැතිව)"
        }.`,
      savedDeclined:
        "දැනුම් දීම පිළිබඳව ස්තුතියි. අපගේ සෙනෙහෙබර සිහිපත් කිරීම සැමදා ඔබ සමඟයි.",
      callLabel: "නැතහොත් දුරකථනයෙන් ඇමතීමට",
      errorSave:
        "මේ මොහොතේ ඔබගේ පිළිතුර සුරැකීමට නොහැකි විය. කරුණාකර නැවත උත්සාහ කරන්න.",
      errorNetwork:
        "ජාල දෝෂයකි. කරුණාකර නැවත උත්සාහ කරන්න හෝ දුරකථන ඇමතුමක් ලබා දෙන්න.",
    },
    footer: {
      coupleNames: "අයේෂා සහ මනුජ",
      datePlace: "2027 ජනවාරි 20 · හොටෙල් සුවිස්, මහනුවර",
      closing:
        "අපගේ සතුට බෙදාගත් ඔබ සැමට ස්තුතියි · පෙරේරා මහතා සහ මහත්මිය හා පෙරේරා මහතා සහ මහත්මියගේ සෙනෙහෙබර සුබ පැතුම් සමඟ",
    },
    music: {
      playLabel: "සඳ මිතුරි වාදන සංගීතය වාදනය කරන්න",
      pauseLabel: "පසුබිම් සංගීතය නවත්වන්න",
      hintPrefix: "ඔබගේ බලපත්‍රලාභී සංගීත ගොනුව මෙහි එක් කරන්න:",
    },
    admin: {
      lockAria: "පරිපාලක පිවිසුම",
      loginTitle: "පරිපාලක පිවිසුම",
      loginSubtitle:
        "RSVP පිළිතුරු සහ මත්පැන් ගන්නා අමුත්තන් ගණන බැලීමට මුරපදය ඇතුළත් කරන්න",
      passcodeLabel: "රහස් මුරපදය",
      passcodePlaceholder: "මුරපදය ඇතුළත් කරන්න",
      unlockBtn: "පිවිසෙන්න",
      unlockingBtn: "පරීක්ෂා කරමින්...",
      dashboardTitle: "RSVP සහ මත්පැන් සාරාංශය",
      totalLiquor: "මුළු මත්පැන් ගණන",
      attending: "සහභාගී වන",
      declined: "නොඑන",
      emptyList: "තවම RSVP පිළිතුරු ලැබී නොමැත.",
      signOut: "ඉවත් වන්න",
      refresh: "යාවත්කාලීන",
      close: "වසන්න",
    },
  },
};
