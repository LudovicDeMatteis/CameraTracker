/**
 * CameraTracker Web App MVP
 * - MediaPipe Pose estimation for target tracking
 * - Canvas overlay with target crosshair, bounding box, & EMA motion smoothing
 * - Target Mode: Couple Midpoint vs Solo Dancer
 * - HTML5 MediaRecorder video recording & auto-download (.webm/.mp4)
 * - WebSocket communication for ESP32 pan motor control
 */

// DOM Elements
const videoElement = document.getElementById('webcam');
const canvasElement = document.getElementById('output-canvas');
const canvasCtx = canvasElement.getContext('2d');

const fpsBadge = document.getElementById('fps-badge');
const panDeltaBadge = document.getElementById('pan-delta-badge');
const targetLockBadge = document.getElementById('target-lock-badge');
const recTimerBadge = document.getElementById('rec-timer');
const connectionDot = document.getElementById('connection-dot');

const selectTrackMode = document.getElementById('select-track-mode');
const btnToggleCamera = document.getElementById('btn-toggle-camera');
const btnToggleTracking = document.getElementById('btn-toggle-tracking');
const btnRecord = document.getElementById('btn-record');
const btnConnectEsp = document.getElementById('btn-connect-esp');
const btnClearLog = document.getElementById('btn-clear-log');
const logConsole = document.getElementById('log-console');

// Application State
let isTrackingActive = true;
let trackingMode = 'couple'; // 'couple' or 'solo'
let isRecording = false;
let currentFacingMode = 'user'; // 'user' or 'environment'
let mediaRecorder = null;
let recordedChunks = [];
let recordingStartTime = 0;
let recTimerInterval = null;

// Motion Smoothing State (Exponential Moving Average Filter)
let smoothedTargetX = null;
let smoothedTargetY = null;
const EMA_ALPHA = 0.25; // 0.1 = super smooth/slow, 0.5 = fast/responsive
let lastTargetDetectTime = 0;
const TARGET_TIMEOUT_MS = 1500;

let ws = null;
let lastFrameTime = performance.now();
let frameCount = 0;

// Logging Utility
function log(msg) {
  const timestamp = new Date().toLocaleTimeString();
  logConsole.textContent += `[${timestamp}] ${msg}\n`;
  logConsole.scrollTop = logConsole.scrollHeight;
}

btnClearLog.addEventListener('click', () => {
  logConsole.textContent = '';
});

// Setup MediaPipe Pose
const pose = new Pose({
  locateFile: (file) => `https://cdn.jsdelivr.net/npm/@mediapipe/pose/${file}`
});

pose.setOptions({
  modelComplexity: 1,
  smoothLandmarks: true,
  enableSegmentation: false,
  minDetectionConfidence: 0.5,
  minTrackingConfidence: 0.5
});

pose.onResults(onPoseResults);

// Start Camera Stream
async function startCamera() {
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    const errorMsg = "Camera access blocked: Mobile browsers require HTTPS. Please run localtunnel (npx localtunnel --port 8000) or open via localhost.";
    log(`ERROR: ${errorMsg}`);
    alert(errorMsg);
    return;
  }

  try {
    const stream = await navigator.mediaDevices.getUserMedia({
      video: {
        facingMode: currentFacingMode,
        width: { ideal: 1280 },
        height: { ideal: 720 }
      },
      audio: true
    });

    videoElement.srcObject = stream;
    log(`Camera started (facing mode: ${currentFacingMode})`);

    videoElement.onloadedmetadata = () => {
      canvasElement.width = videoElement.videoWidth;
      canvasElement.height = videoElement.videoHeight;
      requestAnimationFrame(processVideoFrame);
    };
  } catch (err) {
    log(`Error accessing camera: ${err.message}`);
  }
}

// Frame Processing Loop
async function processVideoFrame() {
  if (videoElement.paused || videoElement.ended) return;

  // Calculate FPS
  const now = performance.now();
  frameCount++;
  if (now - lastFrameTime >= 1000) {
    const currentFps = Math.round((frameCount * 1000) / (now - lastFrameTime));
    fpsBadge.textContent = `${currentFps} FPS`;
    frameCount = 0;
    lastFrameTime = now;
  }

  if (isTrackingActive && pose) {
    await pose.send({ image: videoElement });
  } else {
    canvasCtx.drawImage(videoElement, 0, 0, canvasElement.width, canvasElement.height);
  }

  requestAnimationFrame(processVideoFrame);
}

// MediaPipe Results Callback
function onPoseResults(results) {
  canvasCtx.save();
  canvasCtx.clearRect(0, 0, canvasElement.width, canvasElement.height);
  canvasCtx.drawImage(results.image, 0, 0, canvasElement.width, canvasElement.height);

  const width = canvasElement.width;
  const height = canvasElement.height;
  const centerX = width / 2;
  const centerY = height / 2;
  const now = Date.now();

  if (results.poseLandmarks) {
    lastTargetDetectTime = now;
    targetLockBadge.textContent = 'Target: Locked';
    targetLockBadge.className = 'hud-badge locked';

    // Extract landmarks
    const landmarks = results.poseLandmarks;
    const leftHip = landmarks[23];
    const rightHip = landmarks[24];
    const leftShoulder = landmarks[11];
    const rightShoulder = landmarks[12];
    const nose = landmarks[0];

    let rawTargetX, rawTargetY;

    if (trackingMode === 'couple') {
      // Couple Mode: Midpoint between torso bounds
      rawTargetX = ((leftHip.x + rightHip.x + leftShoulder.x + rightShoulder.x) / 4) * width;
      rawTargetY = ((leftHip.y + rightHip.y + leftShoulder.y + rightShoulder.y) / 4) * height;
    } else {
      // Solo Mode: Centroid centered on chest/spine
      rawTargetX = ((leftShoulder.x + rightShoulder.x) / 2) * width;
      rawTargetY = ((leftShoulder.y + rightShoulder.y + nose.y) / 3) * height;
    }

    // Apply Exponential Moving Average (EMA) Filter
    if (smoothedTargetX === null) {
      smoothedTargetX = rawTargetX;
      smoothedTargetY = rawTargetY;
    } else {
      smoothedTargetX = EMA_ALPHA * rawTargetX + (1 - EMA_ALPHA) * smoothedTargetX;
      smoothedTargetY = EMA_ALPHA * rawTargetY + (1 - EMA_ALPHA) * smoothedTargetY;
    }

    // Calculate Bounding Box around target
    let minX = width, maxX = 0, minY = height, maxY = 0;
    landmarks.forEach((lm) => {
      const px = lm.x * width;
      const py = lm.y * height;
      if (px < minX) minX = px;
      if (px > maxX) maxX = px;
      if (py < minY) minY = py;
      if (py > maxY) maxY = py;
    });

    // Draw Skeleton Keypoints
    canvasCtx.fillStyle = '#38bdf8';
    landmarks.forEach((lm) => {
      canvasCtx.beginPath();
      canvasCtx.arc(lm.x * width, lm.y * height, 3, 0, 2 * Math.PI);
      canvasCtx.fill();
    });

    // Draw Subject Bounding Box
    canvasCtx.strokeStyle = 'rgba(56, 189, 248, 0.5)';
    canvasCtx.lineWidth = 1;
    canvasCtx.strokeRect(minX, minY, maxX - minX, maxY - minY);

    // Draw Target Crosshair at Smoothed Position
    canvasCtx.strokeStyle = '#22c55e';
    canvasCtx.lineWidth = 3;
    canvasCtx.beginPath();
    canvasCtx.arc(smoothedTargetX, smoothedTargetY, 18, 0, 2 * Math.PI);
    canvasCtx.stroke();

    // Draw Error Vector Line (Center to Smoothed Target)
    canvasCtx.strokeStyle = '#eab308';
    canvasCtx.lineWidth = 2;
    canvasCtx.beginPath();
    canvasCtx.moveTo(centerX, centerY);
    canvasCtx.lineTo(smoothedTargetX, smoothedTargetY);
    canvasCtx.stroke();

    // Calculate Normalized Pan Delta (-1.0 to +1.0)
    const rawPanDelta = (smoothedTargetX - centerX) / (width / 2);
    panDeltaBadge.textContent = `Pan Delta: ${rawPanDelta.toFixed(2)}`;

    // Send Motor Command via WebSocket
    sendMotorCommand(rawPanDelta);
  } else {
    // Target lost timeout handling
    if (now - lastTargetDetectTime > TARGET_TIMEOUT_MS) {
      targetLockBadge.textContent = 'Target: Searching';
      targetLockBadge.className = 'hud-badge searching';
      panDeltaBadge.textContent = 'Pan Delta: No Target';
      smoothedTargetX = null;
      smoothedTargetY = null;
    }
  }

  canvasCtx.restore();
}

// Send Coordinates to ESP32
function sendMotorCommand(panDelta) {
  if (ws && ws.readyState === WebSocket.OPEN) {
    const payload = JSON.stringify({ pan: parseFloat(panDelta.toFixed(3)) });
    ws.send(payload);
  }
}

// Select Mode Change
selectTrackMode.addEventListener('change', (e) => {
  trackingMode = e.target.value;
  smoothedTargetX = null;
  smoothedTargetY = null;
  log(`Tracking mode set to: ${trackingMode}`);
});

// Toggle Camera Front/Back
btnToggleCamera.addEventListener('click', () => {
  currentFacingMode = currentFacingMode === 'user' ? 'environment' : 'user';
  startCamera();
});

// Toggle Tracking Pause
btnToggleTracking.addEventListener('click', () => {
  isTrackingActive = !isTrackingActive;
  btnToggleTracking.textContent = isTrackingActive ? 'Pause Tracking' : 'Resume Tracking';
  log(`Tracking ${isTrackingActive ? 'resumed' : 'paused'}`);
});

// Video Recording & Download (MediaRecorder)
btnRecord.addEventListener('click', () => {
  if (!isRecording) {
    startRecording();
  } else {
    stopRecording();
  }
});

function startRecording() {
  const stream = videoElement.srcObject;
  if (!stream) return;

  recordedChunks = [];
  try {
    const options = { mimeType: 'video/webm;codecs=vp9,opus' };
    mediaRecorder = new MediaRecorder(stream, MediaRecorder.isTypeSupported(options.mimeType) ? options : {});

    mediaRecorder.ondataavailable = (e) => {
      if (e.data.size > 0) recordedChunks.push(e.data);
    };

    mediaRecorder.onstop = saveVideoFile;

    mediaRecorder.start();
    isRecording = true;
    btnRecord.textContent = 'Stop & Save Video';
    btnRecord.classList.add('recording');
    recTimerBadge.style.display = 'inline-block';

    recordingStartTime = Date.now();
    recTimerInterval = setInterval(() => {
      const elapsedSec = Math.floor((Date.now() - recordingStartTime) / 1000);
      const mins = String(Math.floor(elapsedSec / 60)).padStart(2, '0');
      const secs = String(elapsedSec % 60).padStart(2, '0');
      recTimerBadge.textContent = `REC ${mins}:${secs}`;
    }, 1000);

    log('Video recording started...');
  } catch (err) {
    log(`Failed to start recording: ${err.message}`);
  }
}

function stopRecording() {
  if (mediaRecorder && isRecording) {
    mediaRecorder.stop();
    isRecording = false;
    btnRecord.textContent = 'Start Recording';
    btnRecord.classList.remove('recording');
    recTimerBadge.style.display = 'none';
    clearInterval(recTimerInterval);
    log('Recording stopped. Preparing download...');
  }
}

function saveVideoFile() {
  const blob = new Blob(recordedChunks, { type: 'video/webm' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.style.display = 'none';
  a.href = url;
  const dateStr = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
  a.download = `CameraTracker_${dateStr}.webm`;
  document.body.appendChild(a);
  a.click();

  setTimeout(() => {
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  }, 100);

  log(`Video saved to device: CameraTracker_${dateStr}.webm`);
}

// ESP32 WebSocket Connection
btnConnectEsp.addEventListener('click', () => {
  const espIp = prompt('Enter ESP32 IP address:', '192.168.4.1');
  if (!espIp) return;

  log(`Connecting to ESP32 WebSocket at ws://${espIp}/ws ...`);
  ws = new WebSocket(`ws://${espIp}/ws`);

  ws.onopen = () => {
    connectionDot.className = 'status-dot connected';
    btnConnectEsp.textContent = 'ESP32 Connected';
    log('Connected to ESP32 motor controller.');
  };

  ws.onclose = () => {
    connectionDot.className = 'status-dot disconnected';
    btnConnectEsp.textContent = 'Connect ESP32';
    log('Disconnected from ESP32.');
  };

  ws.onerror = (err) => {
    log(`WebSocket Error: ${err}`);
  };
});

// Initialize on Load
startCamera();
