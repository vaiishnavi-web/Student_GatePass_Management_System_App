import { useEffect, useRef, useState } from "react";
import Modal from "./Modal";
import { decodeQr } from "../qr";

export default function QRScanner({ onResult, onClose }) {
  const video = useRef(null);
  const cb = useRef(onResult);
  cb.current = onResult;
  const [msg, setMsg] = useState("Starting camera...");

  useEffect(() => {
    let stream, raf, stopped = false;
    const canvas = document.createElement("canvas");

    const tick = () => {
      const v = video.current;
      if (!stopped && v && v.readyState === v.HAVE_ENOUGH_DATA) {
        canvas.width = v.videoWidth;
        canvas.height = v.videoHeight;
        const ctx = canvas.getContext("2d", { willReadFrequently: true });
        ctx.drawImage(v, 0, 0);
        const img = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const code = decodeQr(img.data, img.width, img.height);
        if (code && code.data) { stopped = true; cb.current(code.data); return; }
      }
      raf = requestAnimationFrame(tick);
    };

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setMsg("Camera is not available here. Upload a QR image instead.");
      return;
    }
    navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } })
      .then((s) => {
        if (stopped) { s.getTracks().forEach((t) => t.stop()); return; }
        stream = s;
        video.current.srcObject = s;
        video.current.play();
        setMsg("Point the camera at the student's QR code");
        raf = requestAnimationFrame(tick);
      })
      .catch(() => setMsg("Camera blocked or not available. Upload a QR image instead."));

    return () => {
      stopped = true;
      cancelAnimationFrame(raf);
      if (stream) stream.getTracks().forEach((t) => t.stop());
    };
  }, []);

  const fromFile = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const img = new Image();
    img.onload = () => {
      const c = document.createElement("canvas");
      c.width = img.width; c.height = img.height;
      const x = c.getContext("2d");
      x.drawImage(img, 0, 0);
      const d = x.getImageData(0, 0, c.width, c.height);
      const code = decodeQr(d.data, d.width, d.height);
      URL.revokeObjectURL(img.src);
      if (code && code.data) cb.current(code.data);
      else setMsg("No QR code found in that image. Try again.");
    };
    img.src = URL.createObjectURL(file);
  };

  return (
    <Modal onClose={onClose}>
      <h3>Scan Gate Pass QR</h3>
      <video ref={video} className="scanvideo" playsInline muted />
      <p className="t" style={{ fontSize: 13 }}>{msg}</p>
      <label className="btn filebtn">Upload QR image
        <input type="file" accept="image/*" onChange={fromFile} hidden />
      </label>
      <button className="btn" style={{ marginLeft: 8 }} onClick={onClose}>Cancel</button>
    </Modal>
  );
}
