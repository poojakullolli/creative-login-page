window.addEventListener('load', () => {
  console.log("Visme form embedded.");

  // Countdown Logic
  const countdown = () => {
    const targetDate = new Date("2025-08-10T18:00:00").getTime();
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const diff = targetDate - now;

      if (diff < 0) {
        clearInterval(timer);
        document.getElementById("countdown").innerHTML = "🚀 The webinar has started!";
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      document.getElementById("countdown").innerHTML =
        `⏳ Webinar Starts In: ${days}d ${hours}h ${minutes}m ${seconds}s`;
    }, 1000);
  };

  countdown();
});
