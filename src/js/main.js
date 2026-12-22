
const track = document.getElementById('achievementTrack');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

if (track && prevBtn && nextBtn) {

    const scrollNext = () => {
        const maxScroll = track.scrollWidth - track.clientWidth;

        if (track.scrollLeft >= maxScroll - 5) {
            track.scrollTo({
                left: 0,
                behavior: 'smooth'
            });
        } else {
            track.scrollBy({
                left: track.clientWidth + 20,
                behavior: 'smooth'
            });
        }
    };

    const scrollPrev = () => {
        if (track.scrollLeft <= 5) {
            track.scrollTo({
                left: track.scrollWidth,
                behavior: 'smooth'
            });
        } else {
            track.scrollBy({
                left: -(track.clientWidth + 20),
                behavior: 'smooth'
            });
        }
    };

    nextBtn.addEventListener('click', scrollNext);
    prevBtn.addEventListener('click', scrollPrev);

    let autoScroll = setInterval(scrollNext, 3500);

    track.addEventListener('mouseenter', () => {
        clearInterval(autoScroll);
    });

    track.addEventListener('mouseleave', () => {
        clearInterval(autoScroll);
        autoScroll = setInterval(scrollNext, 3500);
    });
}
