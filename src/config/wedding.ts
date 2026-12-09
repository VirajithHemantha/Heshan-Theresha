// ============================================================
//  SAKURA BLOOM — WEDDING TEMPLATE SETTINGS
//  Change the values below for each new couple.
//  Every page (intro screen, invitation, admin) reads from here.
// ============================================================

export const WEDDING = {
  groom: {
    name: 'Heshan',
    parents: 'Son of Mr. P.R. Gamage & Mrs. C.M. Liyanagama',
  },
  bride: {
    name: 'Theresha',
    parents: 'Daughter of Mr. A. Ruwan Pathiranage & Mrs. R. Amarasinghe',
  },

  // Used by the countdown timer (YYYY-MM-DDTHH:MM:SS, 24-hour local time)
  dateISO: '2027-02-18T10:10:00',
  // How the date is written on the page
  dateText: 'February 18, 2027',
  monthYearText: 'February 2027',

  // Shown on the first screen (intro video), under the names and date
  introTime: 'Poruwa Ceremony • 10:10 AM',

  venue: {
    name: 'Hotel Green Court',
    hall: 'Grand Ballroom',
    city: 'Homagama',
    quote: '"A beautiful and sacred place where we will unite and celebrate our love with joy."',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Hotel+Green+Court+Homagama',
    imageUrl: '/Dusk at the Grand Hotel Entrance.png',
  },

  // Times listed in the ceremony section (add, remove or reorder freely)
  schedule: [
    { label: 'Reception', time: '9:30 AM' },
    { label: 'Poruwa Ceremony', time: '10:10 AM' },
    { label: 'Departure', time: '3:30 PM' },
  ],

  // Files in the /public folder
  // First screen image (shown before the video plays). Tip: use the video's first frame.
  introImage: '/intro-poster.jpg',
  introVideo: '/Couple_walking_along_wooden_pathway_547230dd.mp4',
  music: '/WhatsApp Video 2026-09-06 at 15 (mp3cut.net).mp3',

  // Google Apps Script web app URL that saves RSVPs and wishes
  // (deployed from google-apps-script/code.gs, see google-apps-script/SETUP.md)
  formsScriptUrl: 'https://script.google.com/macros/s/AKfycby8dvwV_xho7XUQxac4F4LKL5Tvmj89JrIAdjgWRMpnrlTIcpDUerTpNVBMX7TibWCMZA/exec',
};

export const COUPLE_NAMES = `${WEDDING.groom.name} & ${WEDDING.bride.name}`;
