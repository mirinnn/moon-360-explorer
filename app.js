const button = document.getElementById("permissionButton");
const camera = document.getElementById("camera");

button.addEventListener("click", async () => {
  try {
    // ขออนุญาตเซนเซอร์สำหรับ iPhone และ iPad
    if (
      typeof DeviceOrientationEvent !== "undefined" &&
      typeof DeviceOrientationEvent.requestPermission === "function"
    ) {
      const permission =
        await DeviceOrientationEvent.requestPermission();

      if (permission !== "granted") {
        alert("กรุณาอนุญาตการใช้เซนเซอร์");
        return;
      }
    }

    // เปิดการหมุนตามโทรศัพท์
    camera.setAttribute(
      "look-controls",
      "magicWindowTrackingEnabled: true; touchEnabled: true; mouseEnabled: true"
    );

    button.textContent = "เปิดการหมุนแล้ว";
    button.style.display = "none";

  } catch (error) {
    alert("ไม่สามารถเปิดเซนเซอร์ได้");
    console.error(error);
  }
});