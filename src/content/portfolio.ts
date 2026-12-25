import type { ProjectContent, ResearchContent, MediaItem } from './types';

export type { ProjectContent, ResearchContent, MediaItem };

// ─────────────────────────────────────────────────────────────
// HOW TO ADD A NEW PROJECT
// Copy any project object below, change the fields, and give it
// a unique `slug` + `path`. It automatically appears in the
// homepage gallery and the Projects index, sorted by `sortDate`
// (newest first). Set image/video fields to null to show a
// labeled placeholder until real files are uploaded.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: 'Noor Ibrahim Elfar',
  title: 'Biomedical Engineering | University of California, Irvine',
  classYear: 'Third-Year BME Student',
  school: 'University of California, Irvine',
  linkedin: 'https://www.linkedin.com/in/nelfar/',
  email: 'noor.mostafa1106@gmail.com',
  phone: '(949) 738-7375',
};

export const researchSummary = {
  title: 'Biomedical Imaging & Laser-Based Treatment of Cutaneous Neurofibromas',
  institution: 'Beckman Laser Institute & Medical Clinic',
  university: 'University of California, Irvine',
  supervisor: 'Dr. Wangcun Jia',
  website: 'https://bli.uci.edu/',
  path: '/research/beckman-laser-institute',
};

export const projects: ProjectContent[] = [
  {
    slug: 'ecg-signal-quality',
    path: '/projects/ecg-signal-quality',
    title: 'ECG Signal Quality Assessment & Enhancement System',
    date: 'Fall 2026',
    course: 'BME 130',
    coverSrc: '/images/ecg/ecg-quality-checker-app.png',
    tagline:
      'A MATLAB app that automatically grades 12-lead ECG recording quality, flags likely electrode problems per lead, cleans unacceptable signals, and runs 228× faster than real-time — built for the PhysioNet/CinC 2011 challenge dataset.',
    technologies: ['MATLAB', 'Digital Signal Processing', 'Machine Learning', 'App Designer'],
    skills: [
      'Fourier / spectral feature extraction',
      'Decision-tree classification (fitctree)',
      'Z-transform IIR digital filter design',
      'Per-lead quality scoring & alerting',
      'ROC / AUC evaluation methodology',
      'Early-detection analysis',
      'Train/test split & cross-validation',
    ],
    team: {
      context:
        'Five-person group project (Erin, Noor, Hannah, Vibha, Paisley). Noor and Erin were solely responsible for the MATLAB code — the entire signal-processing pipeline, classifier, filter, and application interface. The other three teammates wrote and presented the introduction, hypothesis, methods, results, and discussion sections of the recorded presentation, and authored the written summary.',
      mine: [
        'Co-wrote the complete MATLAB codebase with one teammate (Erin): feature extraction, decision-tree training, IIR filter cascade, and the full MATLAB App Designer interface.',
        'Implemented Fourier-based feature extraction — computing FFT power fractions in four spectral bands (baseline <1 Hz, 60 Hz, high-frequency >40 Hz, QRS 5–15 Hz) — plus time-domain features (signal dropout, clipping, RR-interval consistency) across all 12 leads, yielding 24 features per recording.',
        'Trained and tuned the fitctree decision-tree classifier on the 799-recording training set with a 3:1 cost penalty on missed poor recordings and 5-fold cross-validation, then froze the model before any contact with the 199 unseen test recordings.',
        'Built the per-lead quality scoring display (0–100 scale, green/yellow/red) and the electrode-placement alert logic that localizes likely contact failures to individual limb vs. chest leads.',
        'Designed the signal-enhancement path: a Z-transform-based Butterworth IIR cascade (60 Hz notch then 4th-order 0.5–40 Hz bandpass) applied with filtfilt for zero-phase distortion, preserving QRS morphology.',
        'Implemented and ran the early-detection sweep (1–10 s of data) showing 90% overall accuracy is achievable at 10 s and ~80% at 7 s, confirming the system can flag problems before a full recording is complete.',
        'Computed and compiled all reported evaluation metrics: AUC 0.89 (95 % CI 0.81–0.96), 90% accuracy, 78% sensitivity, 94% specificity, and 228× real-time processing speed.',
      ],
      team: [
        'Hannah: authored the written project summary and delivered the introduction section of the recorded presentation.',
        'Vibha: wrote and presented the hypothesis and methods sections.',
        'Paisley: presented the results and discussion sections.',
        'All five members contributed to the citations.',
      ],
    },
    problem: [
      'Electrode misplacement is the most common ECG recording error — subtle shifts on the chest occur in 50% or more of tracings (Rehman & Rehman, 2020). When undetected, misplaced or poorly contacting leads can produce artifacts that mimic ectopic rhythm, ventricular pre-excitation, intraventricular conduction defects, or myocardial ischaemia, while also potentially concealing real abnormalities.',
      'Three distinct failure modes degrade signal quality: poor electrode contact (baseline drift, flat segments, signal clipping), patient movement (broadband noise, irregular beat detection), and electrical interference (60 Hz powerline contamination). An ideal quality-gate system would detect all three, localize the problem to the responsible lead or electrode, and attempt to recover usable signal through filtering.',
      'The objective was to build a MATLAB tool that answers, within seconds of recording start, whether a 12-lead ECG is of diagnostic quality, which lead or electrode needs attention, and what the cleaned signal looks like after noise suppression — all without replacing clinical judgment.',
    ],
    design: [
      'Step 1 — Feature extraction: for each of the 12 leads we compute 8 signal-quality features. Four come from Fourier analysis (FFT power fraction in the baseline band <1 Hz, 60 Hz band 58–62 Hz, high-frequency band >40 Hz, and QRS band 5–15 Hz). Four come from the time domain (dropout fraction, clipping fraction, RR-interval consistency, physiologic heart-rate plausibility). These are summarized across leads by mean, minimum, and maximum, giving 24 features per recording.',
      'Step 2 — Classification: a decision tree (MATLAB fitctree) is trained on 799 stratified labeled recordings from PhysioNet/CinC Challenge 2011 Set A with a 3:1 misclassification cost (missing a poor recording costs three times as much as a false alarm) and 5-fold cross-validation on training data only. Each recording is labelled Acceptable, Indeterminate (P(unacceptable) ≥ 20%), or Unacceptable, with a six-item checklist and guidance on limb vs. chest lead issues.',
      'Step 3 — Enhancement: unacceptable signals are passed through a Z-transform-based IIR filter cascade designed with the bilinear transform — first a 60 Hz notch filter, then a 4th-order 0.5–40 Hz Butterworth bandpass. Applying it with filtfilt achieves zero-phase distortion, so QRS shape and timing are preserved for downstream analysis.',
      'Step 4 — Evaluation: the classifier is evaluated on the 199 completely withheld test recordings. Additional tests probe early detection (how few seconds of data are needed), processing speed vs. real-time, and predictions on the 293 unlabeled Set B recordings.',
    ],
    designMedia: [
      {
        type: 'image' as const,
        label: 'ECG Signal Quality Checker application view',
        caption:
          'The completed MATLAB app brings together the quality verdict, cleaned ECG trace, detected beats, per-lead scores, and frequency content in one view.',
        src: '/images/ecg/ecg-quality-checker-app.png',
      },
      {
        type: 'image' as const,
        label: 'ECG signal quality decision flowchart',
        caption:
          'The decision path checks baseline stability, 60 Hz interference, high-frequency noise, QRS clarity, flatline or saturation, and RR consistency before returning a quality verdict.',
        src: '/images/ecg/ecg-quality-flowchart.png',
      },
      {
        type: 'image' as const,
        label: 'Precordial ECG lead placement diagram',
        caption:
          'The six precordial leads V1–V6 shown across the chest, connecting electrode placement to the system’s lead-specific quality checks.',
        src: '/images/ecg/ecg-precordial-leads.png',
      },
    ],
    resultsSummary:
      'On 199 completely withheld test recordings, the classifier achieved AUC 0.89 (95% CI 0.81–0.96) and 90% overall accuracy. High specificity (94%) means acceptable recordings are almost never incorrectly rejected; sensitivity (78%) reflects the conservative 3:1 cost penalty that prioritizes catching poor recordings over minimizing false alarms. The system processes a full 10-second, 12-lead recording 228× faster than real-time and reaches 90% accuracy using only 10 seconds of data — with ~80% achievable at 7 seconds.',
    discussion: {
      observations: [
        { value: '80%', label: 'good-quality recordings' },
        { value: '20%', label: 'poor-quality recordings' },
      ],
      explanation:
        'Both datasets independently showed approximately the same distribution. This pattern was observed, not deliberately created through dataset splitting.',
      question:
        'Is this 80/20 distribution consistent across ECG recordings in general, or is it specific to our datasets?',
    },
    metrics: [
      { label: 'AUC (ROC)', value: '0.89' },
      { label: 'Overall accuracy', value: '90%' },
      { label: 'Sensitivity', value: '78%' },
      { label: 'Specificity', value: '94%' },
      { label: 'Processing speed', value: '228×' },
      { label: 'Accuracy at 10 s', value: '90%' },
    ],
    resultsMedia: [
      {
        type: 'image' as const,
        label: 'System Performance dashboard with ROC, confusion matrix, and early-detection results',
        caption:
          'The final performance dashboard reports AUC 0.89, 90% accuracy, 78% sensitivity, 94% specificity, and the early-detection results across unseen recordings.',
        src: '/images/ecg/bme130pic1.png',
      },
      {
        type: 'image' as const,
        label: 'Set B prediction results dialog',
        caption:
          'The unlabeled Set B run analyzed 293 recordings and predicted 214 good-quality recordings (73%) and 79 poor-quality recordings (27%). These are predictions only because Set B has no expert labels.',
        src: '/images/ecg/bme130-pic2.png',
      },
    ],
    techStack: {
      languages: ['MATLAB'],
      hardware: [],
      software: ['MATLAB App Designer', 'MATLAB Signal Processing Toolbox'],
      techniques: [
        'Fast Fourier Transform (FFT) spectral analysis',
        'Z-transform IIR filter design (bilinear transform)',
        'Zero-phase filtering (filtfilt)',
        'Decision-tree classification (fitctree)',
        'Stratified train/test split',
        'k-fold cross-validation',
        'ROC / AUC analysis',
        'Early-detection analysis',
      ],
    },
    gallery: [
      {
        type: 'image' as const,
        label: 'Lead I ECG trace with detected heartbeat markers',
        caption:
          'A noisier Lead I recording shown before and after filtering, with detected heartbeat markers used to support the quality assessment.',
        src: '/images/ecg/ecg-trace-lead-i.png',
      },
      {
        type: 'image' as const,
        label: 'Lead I frequency content before and after filtering',
        caption:
          'The Lead I spectrum shows the broader noise profile that the filtering path is designed to reduce, including the 60 Hz reference line.',
        src: '/images/ecg/ecg-frequency-lead-i.png',
      },
    ],
    links: [
      {
        label: 'Final Presentation Slides (PDF)',
        url: '/BME_130_Final_Project-Group6_(1).pdf',
      },
    ],
    learning:
      'Two things surprised me most. First, evaluation design is engineering: freezing the classifier before touching the test set was not a formality — it was the only way to trust the numbers. Second, the 80/20 distribution appeared independently in Set A and Set B without us constructing it. We noted it honestly: it may reflect how those challenge datasets were curated, not a universal property of ECG recordings. That discipline — reporting what you observed rather than the story you wanted to tell — felt like the most transferable lesson from this project.',
  },

  {
    slug: 'heart-rate-monitor',
    path: '/projects/heart-rate-monitor',
    title: 'Heart Rate Monitor & Pulse Oximeter',
    date: 'Fall 2026',
    course: 'BME 60A',
    coverSrc: '/images/bme60a/bme60a-pic6.png',
    tagline:
      'A wearable-style ESP32 and MAX30102 system that measures heart rate, estimates SpO₂, displays live readings, and rejects unreliable photoplethysmography windows.',
    technologies: ['ESP32', 'MAX30102', 'MATLAB', 'OLED', 'SolidWorks'],
    skills: [
      'Optical sensor integration',
      'Heart rate monitoring',
      'SpO₂ estimation',
      'Ratio-of-ratios calculation',
      'Signal quality gating',
      'Custom finger enclosure',
    ],
    team: {
      context:
        'A course team project. My focus was the SpO₂ integration and its implementation; the complete hardware, software, and mechanical system was assembled through coordinated team work.',
      mine: [
        'Implemented the SpO₂ estimation path using the red and infrared photoplethysmographic signals and the ratio-of-ratios calculation.',
        'Validated the SpO₂ readout against signal quality so the system could distinguish a calculated value from a reliable measurement.',
      ],
      team: [
        'Integrated the MAX30102 optical sensor with the ESP32 microcontroller and OLED display.',
        'Implemented heart-rate extraction and the Arduino-side calculations.',
        'Built the MATLAB connection for raw red and infrared signal visualization and quality analysis.',
        'Designed and fabricated the light-blocking finger clasp in SolidWorks and through 3D printing.',
      ],
    },
    problem: [
      'Following data-acquisition lectures, the project objective was to build a device that detects heart rate, converts it into readable units, and produces data that can be evaluated for reliability. The team extended that goal by adding SpO₂ estimation and a computer-based MATLAB monitor for live feedback from the raw sensor signals.',
      'The central challenge was that photoplethysmography can produce plausible-looking numbers even when the finger is moving, the sensor is poorly connected, or ambient light is interfering. The system therefore needed both a measurement path and explicit checks for whether each window of data was trustworthy.',
    ],
    design: [
      'The MAX30102 shines red and infrared light into the fingertip and measures the reflected signal. The ESP32 receives those readings and the Arduino code calculates heart rate and SpO₂ for the OLED. In parallel, raw sensor data travels over USB to MATLAB, which plots the red signal, infrared signal, and filtered infrared signal with detected peaks.',
      'The mechanical design is a CAD-modeled, 3D-printed finger clasp. It positions the fingertip over the sensor, limits movement, blocks ambient light, and provides a path for organizing the wiring. The team soldered wires directly to the sensor after movement on the breadboard caused intermittent electrical connections.',
      'For heart rate, the MATLAB path subtracts the DC baseline from the infrared waveform and applies a forward-and-backward Butterworth bandpass filter from 0.65–3.5 Hz. Peaks are detected with a Median Absolute Deviation threshold and physiological beat-spacing limits, then median inter-beat intervals are converted to beats per minute.',
      'SpO₂ uses the red and infrared AC/DC components through the ratio of ratios, R = (AC_red/DC_red)/(AC_IR/DC_IR). The system displays both the MAX30102 library estimate and the experimental model SpO₂ = 110 − 25R. A five-second buffer provides enough samples for the signal changes needed for that calculation.',
      'A window is marked reliable only when it passes five checks: a physiological heart-rate range of 45–190 BPM, sufficient signal amplitude, consistent inter-beat intervals, spectral SNR above −8 dB, and at least four detected peaks.',
    ],
    designMedia: [
      {
        type: 'image' as const,
        label: 'Complete ESP32, MAX30102, OLED, and finger-clasp prototype',
        caption: 'The assembled system combines the ESP32, MAX30102 sensor, OLED display, breadboard wiring, and the 3D-printed finger clasp.',
        src: '/images/bme60a/bme60a-pic6.png',
      },
      {
        type: 'image' as const,
        label: 'Heart rate and SpO₂ system flowchart',
        caption: 'System flow from MAX30102 red and infrared readings through the ESP32 and Arduino code to the OLED display and MATLAB signal graphs.',
        src: '/images/bme60a/bme60a-pic5.png',
      },
      {
        type: 'image' as const,
        label: 'Finger clasp holding the optical sensor over a fingertip',
        caption: 'The custom clasp positions the finger over the sensor while shielding the optical measurement from ambient light.',
        src: '/images/bme60a/bme60a-pic1.png',
      },
    ],
    resultsSummary:
      'The system produced live heart-rate and SpO₂ outputs on the OLED, streamed raw red and infrared signals to MATLAB, and used five quality checks before accepting a window as reliable. In one reliable window, the system reported 107.1 BPM with +1.04 dB SNR and 5% IBI variation against a 30% limit. A separate window was rejected despite +4.0 dB SNR because its 46% IBI variation and extreme amplitude spikes indicated that the detected pattern was not biological.',
    metrics: [
      { label: 'Reliable-window heart rate', value: '107.1 BPM' },
      { label: 'Reliable-window SNR', value: '+1.04 dB' },
      { label: 'Reliable-window IBI variation', value: '5%' },
      { label: 'SpO₂ calculation buffer', value: '5 s' },
      { label: 'Sensor sampling rate', value: '100 Hz' },
      { label: 'OLED refresh rate', value: '4 Hz' },
    ],
    resultsMedia: [
      {
        type: 'image' as const,
        label: 'Reliable filtered infrared signal with detected peaks',
        caption: 'A reliable 24-second window: the filtered infrared signal reports 107.1 BPM and marks detected peaks across the waveform.',
        src: '/images/bme60a/bme60a-pic3.png',
      },
      {
        type: 'image' as const,
        label: 'Unreliable filtered infrared signal with erratic beat spacing',
        caption: 'An unreliable window: despite a positive SNR, the signal is rejected because its beat spacing is inconsistent and its amplitude spikes are physiologically implausible.',
        src: '/images/bme60a/bme60a-pic4.png',
      },
      {
        type: 'image' as const,
        label: 'OLED readout showing heart rate and two SpO₂ estimates',
        caption: 'The OLED presents heart rate, the MAX30102 SpO₂ estimate, the experimental model estimate, and the ratio R for live feedback.',
        src: '/images/bme60a/bme60a-pic2.png',
      },
      {
        type: 'video' as const,
        label: 'Demonstration video',
        caption: 'Demonstration of the heart-rate and SpO₂ monitor prototype in operation.',
        url: 'https://www.youtube.com/embed/edjrGg7uQkc',
      },
    ],
    techStack: {
      languages: ['MATLAB', 'C/C++'],
      hardware: ['ESP32', 'MAX30102', 'OLED display', 'Breadboard', '3D-printed finger clasp'],
      software: ['Arduino IDE', 'MATLAB', 'SolidWorks'],
      techniques: [
        'Photoplethysmography',
        'Butterworth bandpass filtering',
        'Median Absolute Deviation peak detection',
        'Inter-beat interval analysis',
        'Welch spectral SNR',
        'Ratio-of-ratios SpO₂ estimation',
        'Signal quality gating',
      ],
    },
    gallery: [
      {
        type: 'image' as const,
        label: 'Finger clasp and sensor assembly in use',
        caption: 'The clasp keeps the finger positioned over the MAX30102 while the surrounding structure reduces movement and ambient light exposure.',
        src: '/images/bme60a/bme60a-pic1.png',
      },
      {
        type: 'image' as const,
        label: 'Assembled breadboard prototype',
        caption: 'The complete breadboard setup shows the ESP32, sensor, display, wiring, and mechanical enclosure working as one system.',
        src: '/images/bme60a/bme60a-pic6.png',
      },
    ],
    links: [
      {
        label: 'Project Report (Google Doc)',
        url: 'https://docs.google.com/document/d/e/2PACX-1vTTeKqB5L6HznaIXWi0DHvnCBX5U_ze5SiphSYVbkM-xaZSPgIfDfRhzkBj16gNLRe665e_m-fJ8voa/pub',
      },
    ],
    learning:
      'The biggest engineering lesson was that reliable physiology requires more than a plausible number. Sensor movement, finger pressure, ambient light, loose connections, and mismatched Arduino/MATLAB calculations all produced misleading outputs during development. The final system therefore treated signal quality as a first-class result: it separated reliable from unreliable windows instead of displaying every calculated value as trustworthy.',
  },

  {
    slug: 'ecg-heartbeat-detection',
    path: '/projects/ecg-heartbeat-detection',
    title: 'ECG Signal Analysis & Heart Rate Classification',
    date: 'Winter 2026',
    course: 'BME 60B',
    coverSrc: '/images/ecg/heartbeat-detection/pdf-p08-1.png',
    tagline:
      'A MATLAB workflow that downloads MIT-BIH ECG records, filters raw signals, detects R-peaks, calculates heart rate from R-R intervals, and classifies rhythm by average rate.',
    technologies: ['MATLAB', 'ECG Signal Processing', 'Algorithm Development'],
    skills: [
      'R-peak detection',
      'Signal filtering & preprocessing',
      'Smoothing & noise reduction',
      'Heart rate calculation',
      'Debugging false bradycardia readings',
      'Data acquisition, processing & visualization',
    ],
    team: {
      context: 'A four-person team project with responsibilities spanning MIT-BIH data acquisition, ECG preprocessing, R-peak detection, heart-rate calculation, classification, visualization, and integration. My work centered on the R-peak and heart-rate calculation stage.',
      mine: [
        'Developed the R-peak detection and heart-rate calculation portion of the MATLAB workflow.',
        'Tuned the peak-detection parameters from a minimum height of 0.5 to 0.3 and a minimum distance of 0.6 seconds to 0.25 seconds.',
        'Converted peak sample indices into time using the sampling frequency, calculated R-R intervals, and used those intervals to compute average heart rate.',
        'Debugged false bradycardia readings by refining the interval-calculation logic and handling records with fewer than two detected peaks.',
      ],
      team: [
        'Integrated record selection and downloading from the MIT-BIH database, table-based result presentation, filtering, rhythm classification, and visualization.',
      ],
    },
    problem: [
      'Raw ECG records contain noise and waveform variation that can make individual heartbeats difficult to identify consistently. If the detector misses an R-peak, the resulting R-R interval becomes artificially long and can make the average heart rate appear falsely bradycardic.',
      'The objective was to build a MATLAB workflow that lets users select MIT-BIH records, preprocesses the ECG signal, detects R-peaks, calculates heart rate from consecutive intervals, and classifies the average rate as bradycardia, normal, or tachycardia.',
    ],
    design: [
      'The acquisition stage creates a list of available MIT-BIH record numbers, validates the user’s selection, and downloads the corresponding .dat and .hea files from PhysioNet when needed.',
      'The preprocessing stage loads the raw ECG data and applies a fourth-order Butterworth bandpass filter from 0.4 to 50 Hz with zero-phase filtering. This removes unwanted low- and high-frequency content before peak detection.',
      'The peak-detection stage uses MATLAB findpeaks with a minimum height of 0.3 times the maximum filtered signal and a minimum peak distance of 0.25 times the sampling frequency. If fewer than two peaks are found, the workflow does not calculate a heart rate.',
      'For valid records, peak sample indices are converted to time by dividing by the sampling frequency. The workflow calculates RR = diff(locs/Fs), converts each interval with HR = 60/RR, and averages those values for the record-level heart rate.',
      'The final stage classifies average heart rate below 60 BPM as bradycardia, 60–100 BPM as normal, and above 100 BPM as tachycardia, then plots the first 20 seconds of filtered ECG data with detected peaks marked in red.',
    ],
    designMedia: [
      {
        type: 'image' as const,
        label: 'MIT-BIH record acquisition code',
        caption: 'The acquisition code lists available MIT-BIH records, validates the selected record numbers, and downloads the required data files from PhysioNet.',
        src: '/images/ecg/heartbeat-detection/pdf-p03-1.png',
      },
      {
        type: 'image' as const,
        label: 'ECG loading and Butterworth filtering code',
        caption: 'The workflow reads the raw ECG signal and applies a fourth-order 0.4–50 Hz Butterworth bandpass filter before peak detection.',
        src: '/images/ecg/heartbeat-detection/pdf-p05-2.png',
      },
      {
        type: 'image' as const,
        label: 'R-peak detection and heart-rate calculation code',
        caption: 'The MATLAB code tunes the peak parameters, calculates R-R intervals from peak locations, and converts them into heart rate.',
        src: '/images/ecg/heartbeat-detection/pdf-p07-1.png',
      },
    ],
    resultsSummary:
      'For the demonstrated MIT-BIH Record 106 run, the workflow reported an average heart rate of 85.667 BPM, classified the rhythm as Normal, and counted 2,503 beats. The final visualization plotted the filtered ECG for the first 20 seconds and marked the detected R-peaks, while the parameter tuning and interval checks addressed the false-bradycardia issue.',
    metrics: [
      { label: 'Record 106 average HR', value: '85.667 BPM' },
      { label: 'Record 106 classification', value: 'Normal' },
      { label: 'Record 106 beats', value: '2,503' },
      { label: 'Butterworth bandpass', value: '0.4–50 Hz' },
      { label: 'Visualization window', value: '20 s' },
      { label: 'Minimum peak distance', value: '0.25 s' },
    ],
    resultsMedia: [
      {
        type: 'image' as const,
        label: 'Record 106 table output',
        caption: 'The demonstrated run reports Record 106, an average heart rate of 85.667 BPM, a Normal rhythm classification, and 2,503 beats.',
        src: '/images/ecg/heartbeat-detection/pdf-p04-1.png',
      },
      {
        type: 'image' as const,
        label: 'Filtered ECG signal with detected R-peaks',
        caption: 'The first 20 seconds of Record 106 are plotted after filtering, with detected R-peaks marked by red circles.',
        src: '/images/ecg/heartbeat-detection/pdf-p08-1.png',
      },
    ],
    techStack: {
      languages: ['MATLAB'],
      hardware: [],
      software: ['MATLAB'],
      techniques: [
        'MIT-BIH data acquisition',
        'ECG signal preprocessing',
        'Butterworth bandpass filtering',
        'Zero-phase filtering',
        'R-peak detection',
        'R-R interval analysis',
        'Heart-rate calculation',
        'Rhythm classification',
        'Signal visualization',
        'Algorithm debugging',
      ],
    },
    gallery: [
      {
        type: 'image' as const,
        label: 'R-peak and R-R interval explanation',
        caption: 'A visual explanation of the R-peak locations and the RR interval measured between consecutive heartbeats.',
        src: '/images/ecg/heartbeat-detection/pdf-p06-1.png',
      },
      {
        type: 'image' as const,
        label: 'Heart-rate classification thresholds',
        caption: 'The classification logic labels average heart rate below 60 BPM as bradycardia, 60–100 BPM as normal, and above 100 BPM as tachycardia.',
        src: '/images/ecg/heartbeat-detection/pdf-p09-1.png',
      },
      {
        type: 'image' as const,
        label: 'Filtered signal and detected peaks visualization',
        caption: 'The integration code plots the filtered ECG, limits the display to the first 20 seconds, and overlays the detected peaks.',
        src: '/images/ecg/heartbeat-detection/pdf-p09-2.png',
      },
    ],
    links: [
      {
        label: 'Project Presentation (PDF)',
        url: '/Sandbox_Project__ECG_(2).pdf',
      },
    ],
    learning:
      'This project gave me hands-on experience with biomedical signal processing, algorithm development, and MATLAB programming. It also taught me that debugging is part of the algorithm: tuning peak parameters and understanding how a missed heartbeat changes the interval calculation are essential to producing a meaningful heart-rate reading.',
  },

  {
    slug: 'cpr-mask',
    path: '/projects/cpr-mask',
    title: 'Improved CPR Mask Prototype',
    date: 'Spring 2026',
    course: 'BME 60C',
    coverSrc: '/images/bme60c/BME60C-pic1.png',
    tagline:
      'A hands-off CPR mask concept that uses a BOA-inspired dial and adjustable rear strap to reduce continuous manual adjustment during rescue ventilation.',
    technologies: ['SolidWorks', 'CAD', 'Medical Device Design'],
    skills: [
      'SolidWorks CAD modeling',
      'Three translational and rotational components',
      'Adjustable rear strap mechanism',
      'BOA-inspired dial adjustment',
      'User-centered medical device design',
      'Physical prototype development',
    ],
    team: {
      context: 'A six-person medical device design project. My work focused on translating the hands-off concept into CAD, refining the adjustment mechanisms, and learning from prototype feedback.',
      mine: [
        'Used SolidWorks to design and model a system with three translational and rotational components.',
        'Developed the rear translational adjustment mechanism so the fit could be loosened or tightened around the user’s head.',
        'Designed the two-in-one BOA-inspired mechanism: turning the knob tightens the mask, while pulling the knob releases the strap.',
        'Iterated through multiple design concepts and refinements, using feedback to improve usability and mechanism behavior.',
      ],
      team: [
        'Identified the challenge of maintaining a CPR mask seal while preserving the rescuer’s ability to focus on other tasks.',
        'Selected the off-the-shelf CPR mask, BOA lacing knobs, skate straps, and supplied screws for the assembly concept.',
        'Developed the physical prototype and reviewed how the mask, straps, knobs, and cable guides worked together.',
      ],
    },
    problem: [
      'Healthcare providers performing CPR may need to maintain a seal between a rescue mask and the patient’s face while also managing other critical tasks. Traditional CPR masks can require continuous manual adjustment to limit air leakage, competing for the rescuer’s hands and attention.',
      'The objective was a hands-off CPR mask concept that could maintain a secure fit with less continuous manual pressure. The design needed to let the user tighten the mask incrementally, adjust the rear band for head circumference, and release the fit quickly when needed.',
    ],
    design: [
      'The design uses three translational and rotational components: the CPR mask body, the rear band adjustment, and the knob-based tightening assembly. Separating these functions made it possible to refine fit adjustment and tightening behavior independently in CAD.',
      'The two-in-one knob uses a BOA-inspired lacing mechanism. Turning the dial engages the flex arm with the teeth, rotates the spool, winds the cable, and tightens the mask. Pulling the knob lifts the flex arm away from the teeth so the spool can spin backward and release the cable.',
      'The rear band provides a second translational adjustment so the strap length can be fitted to the circumference of the user’s head. Six evenly spaced 3D-printed loops guide the cable around the mask perimeter and help the knobs follow the mask’s facial geometry.',
      'The design process moved from brainstorming to SolidWorks modeling, mechanism refinement, and physical prototype review. Each iteration reinforced how small choices in routing, friction, adjustment range, and component placement affect usability.',
    ],
    designMedia: [
      {
        type: 'image' as const,
        label: 'CPR mask SolidWorks assembly drawing',
        caption: 'CAD views of the mask assembly, including the mask body, rear band, and dial-based adjustment system.',
        src: '/images/cpr-mask/pdf-p07-9.png',
      },
      {
        type: 'image' as const,
        label: 'Two-in-one rotational and translational knob',
        caption: 'The SolidWorks knob drawing combines the rotational tightening function with the pull-to-release motion.',
        src: '/images/cpr-mask/pdf-p10-13.png',
      },
      {
        type: 'image' as const,
        label: 'Rear band adjustment concept',
        caption: 'The rear band provides a translational adjustment for fitting the mask to the circumference of the user’s head.',
        src: '/images/cpr-mask/pdf-p11-15.png',
      },
    ],
    resultsSummary:
      'The project produced a documented hands-off CPR mask prototype concept, supported by SolidWorks drawings, a rear-band adjustment, and a two-in-one dial mechanism. The physical prototype and design review provided firsthand evidence of how routing, friction, adjustment range, and part placement must be refined together; clinical performance and patient-use validation were outside the scope of this course project.',
    metrics: [
      { label: 'Design components', value: '3' },
      { label: 'Adjustment functions', value: '2-in-1' },
      { label: 'Cable-guide loops', value: '6' },
      { label: 'Design iterations', value: 'Multiple' },
    ],
    resultsMedia: [
      {
        type: 'image' as const,
        label: 'High-resolution CPR mask prototype photograph',
        caption: 'The supplied prototype photograph shows the mask body, rear strap, and BOA-inspired dial hardware used in the design concept.',
        src: '/images/bme60c/BME60C-pic1.png',
      },
      {
        type: 'image' as const,
        label: 'High-resolution SolidWorks mask model',
        caption: 'The supplied SolidWorks render shows the modeled mask body, cable-guide features, dial housings, and rear adjustment strap.',
        src: '/images/bme60c/BME60C-pic2.png',
      },
    ],
    techStack: {
      languages: [],
      hardware: ['CPR mask', 'BOA lacing knobs', 'Skate straps', '3D-printed cable guides', 'Screws'],
      software: ['SolidWorks'],
      techniques: ['CAD assembly modeling', 'Mechanism design', 'Translational adjustment', 'Rotational adjustment', 'Design iteration', 'Prototype evaluation'],
    },
    gallery: [
      {
        type: 'image' as const,
        label: 'Mask assembly with cable guides',
        caption: 'The design uses six evenly spaced, symmetric 3D-printed loops around the mask perimeter to guide the cable line.',
        src: '/images/cpr-mask/pdf-p10-14.png',
      },
      {
        type: 'image' as const,
        label: 'Tighten and loosen operating concept',
        caption: 'The operating concept pairs dial rotation for tightening with a pull-up action for quick release.',
        src: '/images/cpr-mask/pdf-p12-16.png',
      },
    ],
    links: [
      {
        label: 'Phase 2 Design & Development (PDF)',
        url: '/Phase_2__Design_Development_(3).pdf',
      },
    ],
    learning:
      'This project strengthened my SolidWorks and CAD skills while showing me how a clinical challenge becomes an engineering solution through iteration. Moving between brainstorming, CAD, prototype review, and refinement deepened my appreciation for user-centered medical device design and the trial-and-error required to make a mechanism usable.',
  },

  {
    slug: 'carepatch',
    path: '/projects/carepatch',
    title: 'CarePatch: Accessible Bandage Concept for Diabetic Foot Ulcers',
    date: 'Fall 2024',
    course: 'BME 1',
    coverSrc: '/images/carepatch/pdf-p07-3.png',
    tagline:
      'A research-driven conceptual bandage designed for diabetic foot ulcers, with a framed application process and accessibility considerations for older adults with limited mobility.',
    technologies: ['Biomedical Design', 'User-Centered Design', 'Medical Device Concepts'],
    skills: [
      'Biomedical problem framing',
      'Research-driven concept development',
      'User-centered design',
      'Product schematics',
      'Application process design',
      'Medical device communication',
    ],
    team: {
      context:
        'Team design project. My contributions centered on concept research, user-centered reasoning, and communicating how CarePatch could address an accessibility need; the manufacturing and regulatory sections were team proposal work.',
      mine: [
        'Conducted research-driven conceptual design work around diabetic foot ulcers and the needs of older-adult users.',
        'Contributed to the CarePatch concept: a bandage system intended to make application more accessible, straightforward, and practical for users with limited mobility.',
        'Helped translate a medical need into product requirements, including a guided application frame, multiple patch sizes, and clear process documentation.',
      ],
      team: [
        'Compared CarePatch with existing wound-care products and discussed the intended target population.',
        'Developed the bandage schematic, proposed testing system, manufacturing concept, and regulatory/IP pathway.',
        'Combined the research, design, business, and proposed clinical considerations into the final group presentation.',
      ],
    },
    problem: [
      'Diabetic foot ulcers can require repeated wound care, while older adults with low mobility or limited access to assistance may face additional barriers during dressing changes. The project focused on the gap between a technically promising wound-care material and a product that a patient, family member, or caregiver could apply with less complexity.',
      'The objective was to develop CarePatch as a conceptual bandage that combines a dermal substitute with an adhesive component and an engineered frame. The frame was intended to guide placement and then be removed, making the application sequence easier to understand and repeat.',
    ],
    design: [
      'The CarePatch concept uses a layered structure: an adhesive outer component, a sterile wound dressing, and an absorbable polymer scaffold. The presentation also describes a cellulose/collagen component and fibroblast-based dermal substitute as part of the proposed design concept; these materials were not clinically validated through this student project.',
      'The application sequence is documented in three steps: clean and disinfect the wound, apply the appropriate CarePatch size using the frame, and remove the frame. The concept includes small, medium, and large bandages to accommodate different wound sizes, with accessibility and ease of use treated as design requirements.',
      'The presentation also proposed alginate microencapsulation as a manufacturing approach for preserving fibroblast cells in a graft, alongside a polyglactin mesh scaffold. These are proposed manufacturing concepts from the team presentation, not processes I independently developed or validated.',
    ],
    designMedia: [
      {
        type: 'image' as const,
        label: 'CarePatch dermal substitute bandage schematic',
        caption:
          'The product schematic identifies the adhesive component, sterile wound dressing, and absorbable polymer scaffold in the proposed CarePatch structure.',
        src: '/images/carepatch/pdf-p07-3.png',
      },
      {
        type: 'image' as const,
        label: 'CarePatch application sequence',
        caption:
          'The proposed three-step sequence moves from wound cleaning to framed placement and frame removal.',
        src: '/images/carepatch/pdf-p05-3.png',
      },
      {
        type: 'image' as const,
        label: 'Engineered application frame schematic',
        caption:
          'The frame is shown surrounding the bandage to guide a smooth, clean placement before removal.',
        src: '/images/carepatch/pdf-p08-4.png',
      },
    ],
    resultsSummary:
      'The project produced a complete CarePatch product concept: target-user research, a layered bandage schematic, an application sequence, proposed material and manufacturing ideas, and a future-trial outline. The presentation referenced prior Dermagraft trial results as background and proposed future measurements such as wound size and blood flow; those figures are not CarePatch results.',
    metrics: [
      { label: 'Application sequence', value: '3 steps' },
      { label: 'Proposed patch sizes', value: '3' },
      { label: 'Target age group', value: '65+' },
      { label: 'Proposed change interval', value: '3–4 days' },
    ],
    resultsMedia: [
      {
        type: 'image' as const,
        label: 'Proposed CarePatch size range',
        caption:
          'The concept presents small, medium, and large bandages for different wound sizes; these are proposed design dimensions, not validated clinical sizing.',
        src: '/images/carepatch/pdf-p05-4.png',
      },
      {
        type: 'image' as const,
        label: 'Proposed future trial framework',
        caption:
          'The team proposed studying wound size and blood flow in diabetic adults aged 65 and older over a 12-week trial, with bandage changes every 3–4 days.',
        src: '/images/carepatch/slide-11-future-trials.png',
      },
    ],
    techStack: {
      languages: [],
      hardware: [],
      software: [],
      techniques: [
        'User-centered design',
        'Biomedical concept development',
        'Product schematic communication',
        'Application process design',
        'Comparative market research',
        'Proposed clinical-trial planning',
      ],
    },
    gallery: [
      {
        type: 'image' as const,
        label: 'Concept bandage without labels',
        caption: 'A clean view of the proposed CarePatch structure and absorbable polymer scaffold.',
        src: '/images/carepatch/pdf-p04-4.png',
      },
      {
        type: 'image' as const,
        label: 'Alginate microencapsulation process diagram',
        caption:
          'The team presentation describes alginate microencapsulation through ionic gelation in a calcium chloride bath as a proposed way to preserve fibroblast cells.',
        src: '/images/carepatch/pdf-p13-4.png',
      },
      {
        type: 'image' as const,
        label: 'CarePatch target population context',
        caption:
          'The market analysis identified diabetic foot ulcers and older adults with low mobility, including people living in nursing homes, as the intended user context.',
        src: '/images/carepatch/slide-03-market-context.png',
      },
      {
        type: 'image' as const,
        label: 'CarePatch product design slide',
        caption:
          'Full slide view of the proposed product design, showing the layered bandage structure and labeled components.',
        src: '/images/carepatch/slide-07-product-design.png',
      },
      {
        type: 'image' as const,
        label: 'Application process slide',
        caption:
          'Full slide view of the three-step application process: clean and disinfect, apply with the frame, and remove the frame.',
        src: '/images/carepatch/slide-05-application-process.png',
      },
      {
        type: 'image' as const,
        label: 'Application frame slide',
        caption:
          'Full slide view of the engineered frame that guides placement of the bandage before being removed.',
        src: '/images/carepatch/slide-08-application-frame.png',
      },
      {
        type: 'image' as const,
        label: 'Manufacturing concept slide',
        caption:
          'Full slide view of the proposed alginate microencapsulation and polyglactin mesh manufacturing concept.',
        src: '/images/carepatch/slide-13-manufacturing.png',
      },
    ],
    links: [
      {
        label: 'CarePatch Project Presentation (PDF)',
        url: '/BME1_Project_3_Presentation_-_Group_20.pptx.pdf',
      },
    ],
    learning:
      'CarePatch strengthened my ability to translate a medical need into a biomedical concept while keeping accessibility, ease of use, and real-world implementation in view. It also reinforced that a device concept should communicate not only what it is made of, but how a person would actually use it.',
  },
];

export const research: ResearchContent = {
  title: 'Biomedical Imaging & Laser-Based Treatment of Cutaneous Neurofibromas',
  institution: 'Beckman Laser Institute & Medical Clinic',
  university: 'University of California, Irvine',
  supervisor: 'Dr. Wangcun Jia',
  website: 'https://bli.uci.edu/',
  path: '/research/beckman-laser-institute',
  date: 'Current — ongoing',
  overview:
    "The Jia Lab studies the characterization and treatment of cutaneous neurofibromas (cNFs), benign skin tumors associated with Neurofibromatosis Type 1 (NF1). The work uses high-frequency ultrasound imaging to visualize and characterize neurofibromas beneath the skin, including their shape, width, thickness, and depth. Understanding these structural characteristics supports the lab's efforts toward more targeted treatment approaches. A broader objective is to develop laser-based treatment approaches that minimize disruption to surrounding healthy tissue by combining biomedical imaging, experimental testing, and laser technology.",
  areas: [
    'Biomedical Imaging',
    'High-Frequency Ultrasound',
    'Optical Imaging',
    'Cutaneous Neurofibromas',
    'Laser-Based Treatment Development',
    'Experimental Biomedical Research',
  ],
  myContribution:
    'As a member of the research team, I assist with experimental testing and research activities related to cutaneous neurofibroma imaging and treatment development. My current involvement includes assisting with testing and experimental procedures, participating in window chamber experiments, and assisting with human subject testing, supporting ongoing research activities related to imaging and characterization of cutaneous neurofibromas. Through this experience, I am gaining hands-on exposure to biomedical imaging, experimental research, laser-based technologies, and translational biomedical engineering.',
  contributionList: [
    'Assisting with testing and experimental procedures',
    'Participating in window chamber experiments',
    'Assisting with human subject testing',
    'Supporting ongoing research activities related to imaging and characterization of cutaneous neurofibromas',
  ],
  labDisclaimer:
    'The techniques, imaging systems, and treatment-development work described on this page belong to the laboratory led by Dr. Wangcun Jia. My role is that of an undergraduate research assistant supporting the team’s experiments — I did not develop these imaging techniques or lead the published studies.',
  publications: [
    {
      title: 'Optical and Acoustic Scattering in Cutaneous Neurofibromas: Implications for Early Detection',
      journal: 'Journal of Investigative Dermatology',
      year: 2026,
      firstAuthor: 'Wangcun Jia',
      url: 'https://doi.org/10.1016/j.jid.2026.02.015',
      note: 'Lab publication — first author Dr. Wangcun Jia. I am not an author; this is included as the published work of the laboratory I support.',
    },
    {
      title:
        'Comparative Evaluation of R134a and HFO‐1234ze Cryogen Spray Cooling Using a Mouse Model With Controllable Epidermal Pigmentation',
      journal: 'Lasers in Surgery and Medicine',
      year: 2026,
      firstAuthor: 'Wangcun Jia',
      url: 'https://doi.org/10.1002/lsm.70115',
      note: 'Lab publication — first author Dr. Wangcun Jia. I am not an author; this is included as the published work of the laboratory I support.',
    },
    {
      title:
        'Effects of O+ and a Non‐O+ Blood Type, Number Concentration, and Membrane Phosphatidylserine Flipping on the Circulation Dynamics and Biodistribution of Microsized Erythrocyte-Derived Optical Particles in Mice',
      journal: 'ACS Applied Bio Materials',
      year: 2026,
      firstAuthor: 'Grant Swajian',
      url: 'https://doi.org/10.1021/acsabm.5c01903',
      note: 'Lab publication — included as related work from the laboratory (Dr. Wangcun Jia is a co-author). I am not an author.',
    },
    {
      title:
        'Intravital Vascular Phototheranostics and Real-Time Circulation Dynamics of Micro- and Nanosized Erythrocyte-Derived Carriers',
      journal: 'ACS Applied Materials & Interfaces',
      year: 2020,
      firstAuthor: 'Bahman Anvari',
      url: 'https://doi.org/10.1021/acsami.9b18624',
      note: 'Lab publication. Included as related work from the laboratory; I am not an author.',
    },
  ],
  exposure: [
    { label: 'Biomedical Imaging', mine: true },
    { label: 'High-Frequency Ultrasound', mine: true },
    { label: 'Spatial Frequency Domain Imaging', mine: false },
    { label: 'Laser-Based Biomedical Research', mine: true },
    { label: 'Experimental Testing', mine: true },
    { label: 'Window Chamber Experiments', mine: true },
    { label: 'Human Subject Research', mine: true },
    { label: 'Translational Biomedical Engineering', mine: true },
    { label: 'Cryogen Spray Cooling Research', mine: false },
  ],
  media: {
    ultrasound: [
      {
        type: 'image' as const,
        label: 'Multimodal HFUS and SFDI imaging of a cutaneous neurofibroma',
        caption: 'Color, SFDI scattering, and HFUS views of suspected nascent cutaneous neurofibromas in a young subject.',
        source: 'Jia et al., Journal of Investigative Dermatology, 2026 — Figure 1',
        src: '/images/research/jid-figure-1-multimodal.png',
      },
      {
        type: 'image' as const,
        label: 'Multimodal imaging across lesion morphologies',
        caption: 'Color, SFDI, lesion-stage illustration, and HFUS views of multiple cutaneous neurofibromas.',
        source: 'Jia et al., Journal of Investigative Dermatology, 2026 — Figure 2',
        src: '/images/research/jid-figure-2-multimodal.png',
      },
    ],
    setup: [
      {
        type: 'image' as const,
        label: 'Intravital window-chamber imaging',
        caption: 'Bright-field and NIR fluorescence views of mouse skin microvasculature through a window chamber.',
        source: 'Jia et al., ACS Applied Materials & Interfaces, 2020 — Figure 2',
        src: '/images/research/pta-figure-2-window-chamber.png',
      },
      {
        type: 'image' as const,
        label: 'Intravital fluorescence dynamics',
        caption: 'Time-series NIR fluorescence images showing circulation dynamics in mouse skin microvasculature.',
        source: 'Jia et al., ACS Applied Materials & Interfaces, 2020 — Figure 3',
        src: '/images/research/pta-figure-3-intravital-fluorescence.png',
      },
      {
        type: 'image' as const,
        label: 'Window-chamber circulation imaging by blood type',
        caption: 'Representative fluorescence images and normalized intensity traces comparing circulation dynamics across blood-type-derived particles.',
        source: 'Swajian et al., ACS Applied Bio Materials, 2026 — Figure 3',
        src: '/images/research/swj-figure-3-circulation.png',
      },
    ],
    cryogen: [
      {
        type: 'image' as const,
        label: 'Cryogen spray cooling treatment sites on mouse dorsal skin',
        caption: 'Five marked treatment sites on the dorsal skin of a transgenic mouse, each randomly assigned to R134a or HFO-1234ze cryogen spray before laser irradiation.',
        source: 'Jia et al., Lasers in Surgery and Medicine, 2026 — Figure 1',
        src: '/images/research/cryogen-fig1-treatment-sites.png',
      },
      {
        type: 'image' as const,
        label: 'Hypopigmentation scoring workflow',
        caption: 'Dermoscopic images at Day 0 and Day 7 for three treatment sites, with threshold-based segmentation maps used to guide blinded scoring of epidermal injury (0–1.0 scale).',
        source: 'Jia et al., Lasers in Surgery and Medicine, 2026 — Figure 2',
        src: '/images/research/cryogen-fig2-scoring-workflow.png',
      },
      {
        type: 'image' as const,
        label: 'Surface temperature traces: R134a vs HFO-1234ze',
        caption: 'Thin-film thermocouple measurements during a 50 ms cryogen spray. R134a reached ~10°C colder minimum temperatures; both produced sub-zero cooling.',
        source: 'Jia et al., Lasers in Surgery and Medicine, 2026 — Figure 8',
        src: '/images/research/cryogen-fig8-temperature-traces.png',
      },
      {
        type: 'image' as const,
        label: 'Simulated subsurface temperature profiles at 80 ms',
        caption: 'Simulated temperature vs. depth (0–100 µm) at the moment of laser irradiation. The inter-cryogen difference narrows to ~2°C within the viable epidermis.',
        source: 'Jia et al., Lasers in Surgery and Medicine, 2026 — Figure 9',
        src: '/images/research/cryogen-fig9-simulated-profiles.png',
      },
    ],
  },
};
