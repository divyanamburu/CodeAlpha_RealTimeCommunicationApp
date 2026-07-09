const socket = io();

let currentStream;

// START CAMERA
async function startVideo() {
    try {
        currentStream = await navigator.mediaDevices.getUserMedia({
            video: true,
            audio: true
        });

        document.getElementById("localVideo").srcObject = currentStream;
    } catch (err) {
        alert("Camera Permission Denied");
    }
}

// STOP CAMERA
function stopVideo() {
    if (currentStream) {
        currentStream.getTracks().forEach(track => {
            track.stop();
        });

        document.getElementById("localVideo").srcObject = null;
    }
}

// SCREEN SHARE
async function shareScreen() {
    try {
        const stream = await navigator.mediaDevices.getDisplayMedia({
            video: true
        });

        document.getElementById("localVideo").srcObject = stream;
    } catch (err) {
        alert("Screen Sharing Cancelled");
    }
}

// CHAT
function sendMessage() {

    const username =
    document.getElementById("username").value;

    const msg =
    document.getElementById("msg").value;

    if(msg.trim()==="") return;

    socket.emit(
        "message",
        username + ": " + msg
    );

    document.getElementById("msg").value="";
}

// WHITEBOARD
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");

let drawing = false;

canvas.addEventListener("mousedown", () => {
    drawing = true;
});

canvas.addEventListener("mouseup", () => {
    drawing = false;
    ctx.beginPath();
});

canvas.addEventListener("mouseleave", () => {
    drawing = false;
    ctx.beginPath();
});

canvas.addEventListener("mousemove", (e) => {

    if (!drawing) return;

    ctx.lineWidth = 2;
    ctx.lineCap = "round";

    ctx.lineTo(e.offsetX, e.offsetY);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(e.offsetX, e.offsetY);
});

// CLEAR WHITEBOARD
function clearBoard() {
    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );
}