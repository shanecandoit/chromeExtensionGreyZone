
(function() {
    // Inject Grayscale CSS - remains the same for 90% page, 100% video
    // const style = document.createElement('style');
    // style.textContent = `
    //     html {
    //         filter: grayscale(90%);
    //         transition: filter 0.1s ease-out;
    //     }
    //     .html5-video-player,
    //     .html5-video-container video {
    //         filter: grayscale(100%) !important;
    //         transition: filter 0.1s ease-out;
    //     }
    // `;
    // document.head.appendChild(style);

    let tidyInterval;

    function startTidying() {
        if (tidyInterval) clearInterval(tidyInterval); // Clear any existing interval

        tidyInterval = setInterval(() => {
            const contentsDiv = document.getElementById('contents');

            if (contentsDiv) {
                // Get all direct child elements of #contents
                // These are usually the individual video/playlist items
                const childElements = Array.from(contentsDiv.children).filter(el => {
                    // Filter out elements that are not visible or are structural (like loaders, spacers)
                    // You might need to refine these checks based on YouTube's current DOM
                    return el.offsetHeight > 0 && el.offsetWidth > 0 &&
                           !el.classList.contains('ytd-continuation-item-renderer') && // 'Load more' button
                           !el.classList.contains('ytd-rich-grid-row') && // grid containers
                           !el.classList.contains('ytd-guide-entry-renderer') && // sidebar items
                           !el.classList.contains('ytd-feed-filter-chip-bar-renderer') && // filter chips
                           !el.id.includes('ad-slot') && // Ads
                           !el.id.includes('scroll-header'); // Header elements
                });


                if (childElements.length > 0) {
                    const randomIndex = Math.floor(Math.random() * childElements.length);
                    const elementToRemove = childElements[randomIndex];

                    const titleSpan = elementToRemove.querySelector('span[role="text"]');
                    const itemTitle = titleSpan ? titleSpan.textContent.trim() : 'No-Title-Found';
                    const itemTitlePrefix = itemTitle.substring(0, 100);

                    if (elementToRemove && elementToRemove.parentNode === contentsDiv) {
                        elementToRemove.remove();
                        console.log('Removed an element from #contents:', elementToRemove.id || elementToRemove.className);
                        console.log('Item Title:', itemTitlePrefix);
                    }
                } else {
                    console.log('#contents has no removable child elements left or found a non-matching contents div.');
                    // If no more items, you might want to stop the interval or wait
                    // clearInterval(tidyInterval);
                }
            } else {
                console.log('Div with id="contents" not found yet.');
            }
        }, Math.random() * (2000 - 1000) + 1000); // Remove every 1 to 2 seconds
    }

    function stopTidying() {
        if (tidyInterval) clearInterval(tidyInterval);
        console.log("Stopped tidying.");
    }

    // Start tidying when the script loads
    // It's often good to wait for the DOM to be fully loaded
    window.addEventListener('load', startTidying);
    // Alternatively, for SPAs like YouTube, a MutationObserver might be better
    // to detect when #contents is available or new items are added.
    // For now, load event or immediate execution should work for initial load.

    // If you plan to add a popup toggle:
    chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
        if (message.action === "toggleTidy") {
            if (message.enabled) {
                startTidying();
            } else {
                stopTidying();
            }
        }
    });

    console.log("YouTube Tidy Grayscale extension loaded!");
})();
