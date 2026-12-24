import { Config } from '@remotion/cli/config';

Config.setVideoImageFormat('jpeg');
Config.setOverwriteOutput(true);
// Gunakan 'angle' agar Chromium di Google Colab memanfaatkan GPU
Config.setChromiumOpenGlRenderer('angle');
