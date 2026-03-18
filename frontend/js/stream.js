document.addEventListener('DOMContentLoaded', () => {
    // Get game name from URL parameter
    const params = new URLSearchParams(window.location.search);
    let gameName = params.get('game') || 'Unknown Game';
    
    // Formulate pretty name
    gameName = gameName.replace(/([A-Z])/g, ' $1').trim();

    // Update Document Header
    const subtitle = document.querySelector('p.text-primary\\/70');
    if (subtitle) {
        subtitle.textContent = `Connecting to US-East Node 7 • loading ${gameName}`;
    }

    const titleH1 = document.querySelector('h1.font-outfit');
    // Using loose selector for progress bar to avoid tailwind escaping weirdness
    const progressBars = document.querySelectorAll('.bg-primary, .h-full'); 
    let progressBar = null;
    for(let bar of progressBars) {
        if(bar.style.width === '64%') progressBar = bar;
    }
    const progressText = document.querySelector('.text-primary.font-bold');
    
    const sequence = [
        { text: "Provisioning server...", time: 0, progress: 10 },
        { text: "Attaching game volume...", time: 2000, progress: 45 },
        { text: "Starting stream...", time: 4500, progress: 85 },
        { text: "Ready", time: 6500, progress: 100 }
    ];

    sequence.forEach((step, index) => {
        setTimeout(() => {
            if (titleH1) titleH1.textContent = step.text;
            if (progressBar) progressBar.style.width = step.progress + '%';
            if (progressText) progressText.textContent = step.progress + '%';

            if (index === sequence.length - 1) {
                // Done loading, show video stream placeholder
                setTimeout(showStreamPlayer, 1000);
            }
        }, step.time);
    });

    function showStreamPlayer() {
        const main = document.querySelector('main');
        
        main.innerHTML = `
            <div style="width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; background: #000; position: absolute; inset: 0;">
                <div style="position: absolute; top: 20px; left: 20px; color: rgba(255,255,255,0.7); font-family: 'Outfit', sans-serif;">
                    Playing: ${gameName}
                </div>

                <div style="z-index: 10; cursor: pointer; color: #00e5ff; background: rgba(0, 229, 255, 0.1); border-radius: 50%; padding: 2rem; border: 1px solid rgba(0, 229, 255, 0.3); transition: all 0.3s;" onmouseover="this.style.transform='scale(1.1)'" onmouseout="this.style.transform='scale(1)'">
                    <span class="material-symbols-outlined" style="font-size: 5rem;" onclick="alert('Stream started for ${gameName}!')">play_circle</span>
                </div>

                <div style="position: absolute; bottom: 20px; right: 20px;">
                    <button style="background: rgba(239, 68, 68, 0.2); color: #ef4444; border: 1px solid rgba(239, 68, 68, 0.5); padding: 0.5rem 1rem; border-radius: 0.25rem; font-weight: bold; cursor: pointer;" onclick="window.location.href='index.html'">Exit Game</button>
                </div>
            </div>
        `;
    }
});
