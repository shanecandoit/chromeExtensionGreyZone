
# YouTube Grayscale Extension

YouTube Grayscale is a Chrome extension that applies a grayscale filter to YouTube, giving the platform a unique monochromatic look. It also includes functionality to tidy up the YouTube homepage by randomly removing video elements.

## Features

- **Grayscale Filter**: Applies a 90% grayscale filter to most of the page and a 100% grayscale filter to videos.
- **Tidy Mode**: Randomly removes video elements from the YouTube homepage for a cleaner browsing experience. (Maybe this works, maybe it doesn't. It's random.)

## Installation

1. Clone or download this repository to your local machine.
2. Open Chrome and navigate to `chrome://extensions/`.
3. Enable **Developer mode** in the top-right corner.
4. Click **Load unpacked** and select the folder containing this project.

## Usage

- Once installed, the extension will automatically apply the grayscale filter to YouTube.
- The extension also includes a "tidy" feature that removes random video elements from the homepage.

## Files

- **`manifest.json`**: Defines the extension's metadata and permissions.
- **`content.js`**: Contains the logic for applying the grayscale filter and tidying up the homepage.
- **`grayscale.css`**: Stylesheet that applies the grayscale filter.
- **`popup.html`**: Displays a simple popup for the extension.

## Permissions

This extension requires the following permissions:
- **`activeTab`**: To interact with the currently active tab.
- **`scripting`**: To inject scripts and styles into YouTube.

## Screenshots

![Sample Screenthos](images/screenshot.png)

## License

AGPL-3.0 License
