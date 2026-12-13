export const timezoneOffsets: Record<string, string> = {
	"International Date Line West": "UTC-12:00",

	"Samoa Standard Time": "UTC-11:00",

	"Hawaii–Aleutian Standard Time": "UTC-10:00",

	"Marquesas Time": "UTC-09:30",

	"Hawaii–Aleutian Daylight Time": "UTC-09:00",

	"Pacific Standard Time": "UTC-08:00",
	"Alaska Daylight Time": "UTC-08:00",

	"Mountain Standard Time": "UTC-07:00",
	"Pacific Daylight Time": "UTC-07:00",

	"Central Standard Time": "UTC-06:00",
	"Mountain Daylight Time": "UTC-06:00",

	"Eastern Standard Time": "UTC-05:00",
	"Central Daylight Time": "UTC-05:00",

	"Atlantic Standard Time": "UTC-04:00",
	"Eastern Daylight Time": "UTC-04:00",

	"Newfoundland Standard Time": "UTC-03:30",

	"Brasilia Time": "UTC-03:00",
	"Argentina Time": "UTC-03:00",
	"Atlantic Daylight Time": "UTC-03:00",

	"Newfoundland Daylight Time": "UTC-02:30",

	"Fernando de Noronha Time": "UTC-02:00",
	"West Greenland Time": "UTC-02:00",

	"Azores Standard Time": "UTC-01:00",
	"Cape Verde Time": "UTC-01:00",

	"Greenwich Mean Time": "UTC+00:00",
	"Western European Time": "UTC+00:00",
	"Coordinated Universal Time": "UTC+00:00",

	"Central European Time": "UTC+01:00",
	"West Africa Time": "UTC+01:00",
	"British Summer Time": "UTC+01:00",
	"Irish Standard Time": "UTC+01:00",

	"Eastern European Time": "UTC+02:00",
	"Central Africa Time": "UTC+02:00",
	"South Africa Standard Time": "UTC+02:00",
	"Central European Summer Time": "UTC+02:00",

	"Moscow Standard Time": "UTC+03:00",
	"Arabia Standard Time": "UTC+03:00",
	"East Africa Time": "UTC+03:00",
	"Eastern European Summer Time": "UTC+03:00",

	"Iran Standard Time": "UTC+03:30",

	"Gulf Standard Time": "UTC+04:00",
	"Samara Time": "UTC+04:00",

	"Afghanistan Time": "UTC+04:30",

	"Pakistan Standard Time": "UTC+05:00",
	"Uzbekistan Time": "UTC+05:00",
	"Yekaterinburg Time": "UTC+05:00",

	"Indian Standard Time": "UTC+05:30",
	"Sri Lanka Standard Time": "UTC+05:30",

	"Nepal Time": "UTC+05:45",

	"Indian/Chagos": "UTC+06:00",
	"Bangladesh Standard Time": "UTC+06:00",
	"Omsk Time": "UTC+06:00",

	"Myanmar Time": "UTC+06:30",

	"Indochina Time": "UTC+07:00",
	"Western Indonesia Time": "UTC+07:00",
	"Krasnoyarsk Time": "UTC+07:00",

	"China Standard Time": "UTC+08:00",
	"Australian Western Standard Time": "UTC+08:00",
	"Singapore Standard Time": "UTC+08:00",
	"Philippine Standard Time": "UTC+08:00",

	"Australian Central Western Standard Time": "UTC+08:45",

	"Pacific/Palau": "UTC+09:00",
	"Japan Standard Time": "UTC+09:00",
	"Korea Standard Time": "UTC+09:00",
	"Eastern Indonesia Time": "UTC+09:00",
	"Yakutsk Time": "UTC+09:00",

	"Australian Central Standard Time": "UTC+09:30",

	"Australian Eastern Standard Time": "UTC+10:00",
	"Vladivostok Time": "UTC+10:00",
	"Chamorro Standard Time": "UTC+10:00",

	"Lord Howe Standard Time": "UTC+10:30",
	"Australian Central Daylight Time": "UTC+10:30",

	"Solomon Islands Time": "UTC+11:00",
	"Norfolk Time": "UTC+11:00",
	"Australian Eastern Daylight Time": "UTC+11:00",

	"New Zealand Standard Time": "UTC+12:00",
	"Fiji Time": "UTC+12:00",
	"Kamchatka Time": "UTC+12:00",

	"Chatham Standard Time": "UTC+12:45",

	"Tonga Time": "UTC+13:00",
	"New Zealand Daylight Time": "UTC+13:00",

	"Line Islands Time": "UTC+14:00",
} as const;

export const offsetToTimezoneNames: Record<number, string[]> = {
	720: ["International Date Line West"],
	660: ["Samoa Standard Time", "Niue Time"],
	600: ["Hawaii–Aleutian Standard Time", "Cook Island Time", "Tahiti Time"],
	570: ["Marquesas Time"],
	540: ["Alaska Standard Time", "Hawaii–Aleutian Daylight Time", "Gambier Time"],
	480: ["Pacific Standard Time", "Alaska Daylight Time", "Pitcairn Standard Time"],
	420: ["Mountain Standard Time", "Pacific Daylight Time"],
	360: ["Central Standard Time", "Mountain Daylight Time", "Galapagos Time", "Easter Island Standard Time"],
	300: ["Eastern Standard Time", "Central Daylight Time", "Colombia Time", "Peru Time", "Cuba Standard Time", "Easter Island Summer Time"],
	240: ["Atlantic Standard Time", "Eastern Daylight Time", "Cuba Daylight Time", "Venezuela Time", "Bolivia Time", "Amazon Time", "Chile Standard Time"],
	210: ["Newfoundland Standard Time"],
	180: ["Atlantic Daylight Time", "Brasilia Time", "Argentina Time", "Uruguay Standard Time", "Chile Summer Time"],
	150: ["Newfoundland Daylight Time"],
	120: ["Fernando de Noronha Time", "South Georgia Time", "West Greenland Time"],
	60: ["Azores Standard Time", "Cape Verde Time", "East Greenland Time", "West Greenland Summer Time"],
	0: ["Coordinated Universal Time", "Greenwich Mean Time", "Western European Time", "Azores Summer Time", "East Greenland Summer Time"],
	[-60]: ["Central European Time", "Western European Summer Time", "British Summer Time", "Irish Standard Time", "West Africa Time"],
	[-120]: ["Eastern European Time", "Central European Summer Time", "Central Africa Time", "South Africa Standard Time", "Israel Standard Time"],
	[-180]: ["Moscow Standard Time", "Eastern European Summer Time", "Israel Daylight Time", "Arabia Standard Time", "East Africa Time", "Turkey Time"],
	[-210]: ["Iran Standard Time"],
	[-240]: ["Gulf Standard Time", "Samara Time", "Azerbaijan Time", "Georgia Standard Time", "Armenia Time", "Mauritius Time"],
	[-270]: ["Iran Daylight Time", "Afghanistan Time"],
	[-300]: ["Pakistan Standard Time", "Uzbekistan Time", "Yekaterinburg Time", "Maldives Time"],
	[-330]: ["Indian Standard Time", "Sri Lanka Standard Time"],
	[-345]: ["Nepal Time"],
	[-360]: ["Bangladesh Standard Time", "Omsk Time", "Bhutan Time", "Kyrgyzstan Time"],
	[-390]: ["Myanmar Time", "Cocos Islands Time"],
	[-420]: ["Indochina Time", "Western Indonesia Time", "Krasnoyarsk Time"],
	[-480]: ["China Standard Time", "Australian Western Standard Time", "Singapore Standard Time", "Philippine Standard Time", "Central Indonesia Time", "Irkutsk Time"],
	[-525]: ["Australian Central Western Standard Time"],
	[-540]: ["Japan Standard Time", "Korea Standard Time", "Eastern Indonesia Time", "Yakutsk Time"],
	[-570]: ["Australian Central Standard Time"],
	[-600]: ["Australian Eastern Standard Time", "Chamorro Standard Time", "Vladivostok Time", "Papua New Guinea Time"],
	[-630]: ["Australian Central Daylight Time", "Lord Howe Standard Time"],
	[-660]: ["Australian Eastern Daylight Time", "Lord Howe Daylight Time", "Solomon Islands Time", "New Caledonia Time", "Magadan Time"],
	[-720]: ["New Zealand Standard Time", "Fiji Standard Time", "Kamchatka Time", "Marshall Islands Time"],
	[-765]: ["Chatham Standard Time"],
	[-780]: ["New Zealand Daylight Time", "Fiji Summer Time", "Tonga Time", "Samoa Daylight Time"],
	[-825]: ["Chatham Daylight Time"],
	[-840]: ["Line Islands Time"],
} as const;

export function fillTZOptions(select: HTMLDataListElement) {
	for (const locale of Object.keys(timezoneOffsets)) {
		const child = document.createElement("option") as HTMLOptionElement;
		child.text = locale;
		select.appendChild(child);
	}
}

export function setPlaceholderToLocal(input: HTMLInputElement) {
	const date = new Date();
	const offset = date.getTimezoneOffset();
	input.value = offsetToTimezoneNames[offset]![0]!;
}