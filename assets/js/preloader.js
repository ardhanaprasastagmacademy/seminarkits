(function () {
    // Inject preloader HTML at start of body
    const preloaderHTML = `
    <div id="preloader" style="position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; background-color: #0b1f3a; z-index: 99999; display: flex; align-items: center; justify-content: center; transition: opacity 0.25s ease-out;">
        <div style="width: 44px; height: 44px; border: 3px solid rgba(221, 191, 90, 0.15); border-top-color: #DDBF5A; border-radius: 50%; animation: fastSpinner 0.45s linear infinite;"></div>
    </div>
    <style>
        @keyframes fastSpinner {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }
    </style>
    `;

    document.write(preloaderHTML);

    window.addEventListener('load', function () {
        const preloader = document.getElementById('preloader');
        if (preloader) {
            preloader.style.opacity = '0';
            setTimeout(function () {
                preloader.style.display = 'none';
            }, 250);
        }
    });
})();
