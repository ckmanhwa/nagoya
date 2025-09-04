document.addEventListener('DOMContentLoaded', () => {
    // 실제 이미지 경로를 에피소드별로 그룹화
    const episodes = [
        ['ep00_01.jpg', 'ep00_02.jpg'],
        ['ep01_01.jpg', 'ep01_02.jpg', 'ep01_03.jpg', 'ep01_04.jpg', 'ep01_05.jpg'],
        ['ep02_01.jpg', 'ep02_02.jpg', 'ep02_03.jpg', 'ep02_04.jpg', 'ep02_05.jpg', 'ep02_06.jpg', 'ep02_07.jpg', 'ep02_08.jpg', 'ep02_09.jpg', 'ep02_10.jpg', 'ep02_11.jpg', 'ep02_12.jpg'],
        ['ep03_01.jpg', 'ep03_02.jpg', 'ep03_03.jpg', 'ep03_04.jpg'],
        ['ep04_01.jpg', 'ep04_02.jpg', 'ep04_03.jpg', 'ep04_04.jpg', 'ep04_05.jpg', 'ep04_06.jpg', 'ep04_07.jpg', 'ep04_08.jpg'],
        ['ep05_01.jpg', 'ep05_02.jpg', 'ep05_03.jpg', 'ep05_04.jpg', 'ep05_05.jpg', 'ep05_06.jpg', 'ep05_07.jpg'],
        ['ep06_01.jpg', 'ep06_02.jpg', 'ep06_03.jpg', 'ep06_04.jpg', 'ep06_05.jpg', 'ep06_06.jpg', 'ep06_07.jpg', 'ep06_08.jpg', 'ep06_09.jpg', 'ep06_10.jpg', 'ep06_11.jpg'],
        ['ep07_01.jpg', 'ep07_02.jpg', 'ep07_03.jpg', 'ep07_04.jpg', 'ep07_05.jpg', 'ep07_06.jpg', 'ep07_07.jpg', 'ep07_08.jpg'],
        ['ep08_01.jpg', 'ep08_02.jpg', 'ep08_03.jpg', 'ep08_04.jpg', 'ep08_05.jpg', 'ep08_06.jpg', 'ep08_07.jpg', 'ep08_08.jpg', 'ep08_09.jpg', 'ep08_10.jpg', 'ep08_11.jpg'],
        ['ep09_01.jpg', 'ep09_02.jpg', 'ep09_03.jpg', 'ep09_04.jpg', 'ep09_05.jpg', 'ep09_06.jpg', 'ep09_07.jpg'],
        ['ep10_01.jpg', 'ep10_02.jpg', 'ep10_03.jpg', 'ep10_04.jpg', 'ep10_05.jpg', 'ep10_06.jpg', 'ep10_07.jpg', 'ep10_08.jpg', 'ep10_09.jpg', 'ep10_10.jpg', 'ep10_11.jpg', 'ep10_12.jpg', 'ep10_13.jpg', 'ep10_14.jpg', 'ep10_15.jpg', 'ep10_16.jpg', 'ep10_17.jpg']
    ];

    let currentEpisodeIndex = 0;
    let currentPageIndex = 0;
    let autoPlayTimer = null;
    let resumeTimer = null;

    const comicImage = document.getElementById("comic-image");
    const info = document.getElementById("episode-info");
    const startBtn = document.getElementById("start-btn");

    function updateImage() {
        comicImage.src = episodes[currentEpisodeIndex][currentPageIndex];
        comicImage.style.display = "block";
        updateInfo();
    }

    function updateInfo() {
        if (currentEpisodeIndex === 0) {
            info.textContent = `홈 화면 (${currentPageIndex + 1}/${episodes[0].length})`;
        } else {
            info.textContent = `${currentPageIndex + 1}/${episodes[currentEpisodeIndex].length} (제 ${currentEpisodeIndex}화)`;
        }
    }

    function nextImage() {
        let newPageIndex = currentPageIndex + 1;
        let newEpisodeIndex = currentEpisodeIndex;

        if (newPageIndex >= episodes[newEpisodeIndex].length) {
            newEpisodeIndex = (newEpisodeIndex + 1) % episodes.length;
            newPageIndex = 0;
        }

        currentEpisodeIndex = newEpisodeIndex;
        currentPageIndex = newPageIndex;
        updateImage();
    }

    function prevImage() {
        let newPageIndex = currentPageIndex - 1;
        let newEpisodeIndex = currentEpisodeIndex;

        if (newPageIndex < 0) {
            newEpisodeIndex = (newEpisodeIndex - 1 + episodes.length) % episodes.length;
            newPageIndex = episodes[newEpisodeIndex].length - 1;
        }

        currentEpisodeIndex = newEpisodeIndex;
        currentPageIndex = newPageIndex;
        updateImage();
    }

    function goHome() {
        currentEpisodeIndex = 0;
        currentPageIndex = 0;
        updateImage();
    }

    function startAutoPlay() {
        stopAutoPlay();
        autoPlayTimer = setInterval(nextImage, 5000);
    }

    function stopAutoPlay() {
        if (autoPlayTimer) {
            clearInterval(autoPlayTimer);
            autoPlayTimer = null;
        }
    }

    function handleInteraction() {
        stopAutoPlay();
        if (resumeTimer) clearTimeout(resumeTimer);
        resumeTimer = setTimeout(() => {
            goHome();
            startAutoPlay();
        }, 15000);
    }

    // --- 이벤트 ---
    comicImage.addEventListener("click", () => {
        handleInteraction();
        nextImage();
    });

    document.addEventListener("keydown", e => {
        handleInteraction();
        if (e.key === "ArrowRight") {
            nextImage();
        } else if (e.key === "ArrowLeft") {
            prevImage();
        } else if (e.key === "Home" || e.key === "h") {
            goHome();
        }
    });

    // 마우스 휠
    document.addEventListener("wheel", (e) => {
        handleInteraction();
        if (e.deltaY > 0) {
            nextImage();
        } else {
            prevImage();
        }
    });

    // 우클릭 메뉴 방지
    document.addEventListener("contextmenu", (e) => e.preventDefault());

    // 시작 버튼
    startBtn.addEventListener("click", () => {
        startBtn.style.display = "none";
        updateImage();
        startAutoPlay();
        
        if (document.documentElement.requestFullscreen) {
            document.documentElement.requestFullscreen();
        }
    });
});