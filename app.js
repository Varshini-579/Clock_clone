
    let intervalId;

    function updateClock() {
      const now = new Date();
      const hours = (now.getHours() < 10 ? '0' : '') + now.getHours();
      const minutes = (now.getMinutes() < 10 ? '0' : '') + now.getMinutes();
      const seconds = (now.getSeconds() < 10 ? '0' : '') + now.getSeconds();
      document.getElementById('clock').textContent = hours + ":" + minutes + ":" + seconds;
    }

    function startClock() {
      if (!intervalId) {
        updateClock(); 
        intervalId = setInterval(updateClock, 1000);
      }
    }

    function stopClock() {
      clearInterval(intervalId);
      intervalId = null;
    }
  