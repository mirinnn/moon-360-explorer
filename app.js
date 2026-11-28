const viewer = pannellum.viewer('panorama', {
    type: 'equirectangular',

    // รูปภาพที่ต้องการใช้
    panorama: 'images/space360.png',

    autoLoad: true,

    // ให้ภาพหมุนเองอัตโนมัติ
    autoRotate: -2,
    autoRotateInactivityDelay: 0,

    pitch: 0,
    yaw: 0,
    hfov: 100,

    showControls: false,
    mouseZoom: false
});