document.addEventListener('DOMContentLoaded', () => {
  const pengurusList = document.getElementById('pengurusList');
  const eventList = document.getElementById('eventList');
  const dokumentasiList = document.getElementById('dokumentasiList');
  const searchEvent = document.getElementById('searchEvent');
  const darkModeToggle = document.getElementById('darkModeToggle');

  // Dark Mode Toggle
  darkModeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    darkModeToggle.textContent = document.body.classList.contains('dark-mode') ? '☀️ Mode Terang' : '🌙 Mode Gelap';
  });

  // Fetch data dengan AJAX (Fetch API)
  fetch('data.json')
    .then(response => response.json())
    .then(data => {
      // Tampilkan Pengurus
      data.pengurus.forEach(item => {
        const div = document.createElement('div');
        div.classList.add('card');
        div.innerHTML = `
       <img src="${item.fotopengurus}" alt="${item.nama}" style="width:100%; border-radius:8px;">
       <h4>${item.jabatan}</h4>
       <p>${item.nama}</p>
       `;
        pengurusList.appendChild(div);
      });

      // Tampilkan Event
      renderEvents(data.event);

      // Tampilkan Dokumentasi
      data.dokumentasi.map(doc => {
        const div = document.createElement('div');
        div.classList.add('card');
        div.innerHTML = `<img src="${doc.foto}" alt="Dokumentasi">`;
        dokumentasiList.appendChild(div);
      });

      // Cari Event
      searchEvent.addEventListener('input', e => {
        const keyword = e.target.value.toLowerCase();
        const filtered = data.event.filter(ev => ev.nama.toLowerCase().includes(keyword));
        renderEvents(filtered);
      });
    })
    .catch(error => console.error('Gagal memuat data:', error));

  // Function render event
  function renderEvents(events) {
    eventList.innerHTML = '';
    if (events.length === 0) {
      eventList.innerHTML = '<p>Tidak ada event ditemukan.</p>';
    } else {
      events.forEach(ev => {
        const div = document.createElement('div');
        div.classList.add('card');
        div.innerHTML = `<h3>${ev.nama}</h3><p>Tanggal: ${ev.tanggal}</p>`;
        eventList.appendChild(div);
      });
    }
  }
   document.querySelectorAll('nav a').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();

    const targetId = this.getAttribute('href');
    const targetElement = document.querySelector(targetId);

    if (targetElement) {
      const start = window.scrollY;
      const end = targetElement.offsetTop - 50; // offset header
      const distance = end - start;
      const duration = 600; // durasi animasi (ms)
      const step = 15; // interval (ms)
      let startTime = null;

      // Gunakan setInterval untuk update posisi scroll
      const timer = setInterval(() => {
        if (!startTime) startTime = Date.now();
        const timePassed = Date.now() - startTime;
        const progress = Math.min(timePassed / duration, 1); // 0 -> 1

        // Bisa pakai easing sederhana: progress^2 untuk efek melambat
        const ease = progress * progress;

        window.scrollTo(0, start + distance * ease);

        if (progress === 1) clearInterval(timer);
      }, step);
    }
  });
});
});
