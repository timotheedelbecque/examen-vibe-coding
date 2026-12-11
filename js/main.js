const openingStatus = document.getElementById("opening-status");

if (openingStatus) {
  const schedule = {
    2: [[17 * 60, 20 * 60]],
    4: [[17 * 60, 20 * 60]],
    6: [[10 * 60, 13 * 60], [14 * 60, 18 * 60]]
  };
  const weekdays = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];

  function formatHour(minutes) {
    const hour = Math.floor(minutes / 60);
    const minute = minutes % 60;
    return minute === 0 ? `${hour} h` : `${hour} h ${String(minute).padStart(2, "0")}`;
  }

  function updateOpeningStatus() {
    const now = new Date();
    const day = now.getDay();
    const minute = now.getHours() * 60 + now.getMinutes();
    const today'sHours = schedule[day] || [];
    const currentPeriod = today'sHours.find(([start, end]) => minute >= start && minute < end);

    if (currentPeriod) {
      openingStatus.textContent = `Ouvert actuellement — fermeture à ${formatHour(currentPeriod[1])}.`;
      return;
    }

    for (let offset = 0; offset < 7; offset += 1) {
      const nextDay = (day + offset) % 7;
      const periods = schedule[nextDay] || [];
      const nextPeriod = periods.find(([start]) => offset > 0 || start > minute);

      if (nextPeriod) {
        const dayLabel = offset === 0 ? "aujourd'hui" : offset === 1 ? "demain" : weekdays[nextDay];
        openingStatus.textContent = `Fermé actuellement — prochaine ouverture : ${dayLabel} à ${formatHour(nextPeriod[0])}.`;
        return;
      }
    }
  }

  updateOpeningStatus();
  window.setInterval(updateOpeningStatus, 60_000);
}
