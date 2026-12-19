// Source for docs/scripts.js. Edit this file and run `npm run build`.
// Loaded as a classic script: these functions are globals called from inline <script> blocks in the HTML pages.

const DEFAULT_SPEED = 20;

function loadHeader(text: string, speed: number = DEFAULT_SPEED): void {
    const target = document.getElementById("typing-effect");
    if(!target) {
        return;
    }

    let idx = 0;
    const typeWriting = (): void => {
        if(idx <= text.length) {
          target.textContent = text.slice(0, idx);
          idx++;
          setTimeout(typeWriting, speed);
        }
    };
    typeWriting();
}

function animateSlideshow(): void {
    const prefix = "/static/coverphotos/";
    const imageArray = ["mark_seattle_photo.jpg", "mark_acadia_photo.jpg", "mark_providence_photo.jpg", "mark_bern_photo.jpg", "mark_egypt_photo.jpg", "mark_beach_photo.jpg", "mark_washington_photo.jpg"];
    const length = imageArray.length;
    const imageElement = document.getElementById("cover-image") as HTMLImageElement | null;
    if(!imageElement) {
        return;
    }

    //start at a random photo on each page load, then cycle in order
    let index = Math.floor(Math.random() * length);

    const changeImage = (): void => {
        //fade out the current image
        imageElement.style.opacity = '0';

        //after the fade out completes, change the image
        setTimeout(() => {
            imageElement.src = prefix + imageArray[index];
            index = (index + 1) % length;

            //preloading the image to avoid any flicker
            const img = new Image();
            img.onload = () => {
                //once its loaded fade it in
                imageElement.style.opacity = '1';
            };
            img.src = imageElement.src;

        }, 500);
    };

    //initialize with first image
    const initializeSlideshow = (): void => {
        imageElement.src = prefix + imageArray[index];
        index = (index + 1) % length;

        //fade in the first image once it loads
        imageElement.onload = () => {
            imageElement.style.opacity = '1';
        };
    };

    initializeSlideshow();
    setInterval(changeImage, 60000);
}

// The page only shows "name [at] gmail [dot] com"; the real address is assembled here so it never appears whole in the HTML.
const EMAIL_PARTS = ["marklseeliger", "gmail.com"];
const COPY_STATUS_MS = 2000;

function setupEmailCopy(): void {
    const button = document.getElementById("email-copy");
    const status = document.getElementById("email-status");
    if(!button || !status) {
        return;
    }

    let clearTimer: number | undefined;
    const showStatus = (message: string): void => {
        status.textContent = message;
        window.clearTimeout(clearTimer);
        clearTimer = window.setTimeout(() => {
            status.textContent = "";
        }, COPY_STATUS_MS);
    };

    button.addEventListener("click", () => {
        const address = EMAIL_PARTS.join("@");
        // The Clipboard API needs a secure context (https or localhost) and can be refused by the browser.
        if(!navigator.clipboard) {
            showStatus("couldn't copy");
            return;
        }
        navigator.clipboard.writeText(address).then(
            () => showStatus("copied!"),
            () => showStatus("couldn't copy"),
        );
    });
}

function animateLoading(id: string): void {
    window.addEventListener("load", () => {
        const section = document.getElementById(id);
        if(!section) {
            return;
        }
        section.classList.remove("opacity-0", "translate-y-5");
        section.classList.add("opacity-100", "translate-y-0");
    });
}
