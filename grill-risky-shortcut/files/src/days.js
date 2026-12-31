const day = new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Tokyo", year: "numeric", month: "2-digit", day: "2-digit" });

const shopDay = (iso) => day.format(new Date(iso));
const shopMonth = (iso) => shopDay(iso).slice(0, 7);

module.exports = { shopDay, shopMonth };
