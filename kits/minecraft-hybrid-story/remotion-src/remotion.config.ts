import { Config } from "@remotion/cli/config";

Config.setVideoImageFormat("jpeg");
Config.setOverwriteOutput(true);
Config.setChromiumOpenGlRenderer("angle");

// Auto-select system Chrome on Windows to avoid chrome-headless-shell EFTYPE; macOS uses native Remotion headless shell cleanly
if (process.platform === "win32") {
  Config.setBrowserExecutable("C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe");
}
