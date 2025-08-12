const statusImage = document.getElementById("statusImage");
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const loginForm = document.getElementById("loginForm");

const successModal = document.getElementById("successModal");
const closeModal = document.getElementById("closeModal");
const nextModalBtn = document.getElementById("nextModalBtn");

const secondModal = document.getElementById("secondModal");
const closeSecondModal = document.getElementById("closeSecondModal");
const closeSecondModalBtn = document.getElementById("closeSecondModalBtn");

const thirdModal = document.getElementById("thirdModal");
const closeThirdModal = document.getElementById("closeThirdModal");
const forgiveBtn = document.getElementById("forgiveBtn");
const notForgiveBtn = document.getElementById("notForgiveBtn");

let toggleImage = true;
let isSubmitted = false;
let clickCount = 0; // ตัวแปรสำหรับนับจำนวนครั้งที่กดปุ่ม "ไม่หายงอน"

function updateImage() {
  if (usernameInput.value || passwordInput.value) {
    statusImage.src = toggleImage ? "./left.jpg" : "./right.jpg";
    toggleImage = !toggleImage;
  } else if (isSubmitted) {
    statusImage.src = "./wait.jpg";
  }
}

function resetImage() {
  if (!usernameInput.value && !passwordInput.value) {
    statusImage.src = "./wait.jpg";
  }
}

usernameInput.addEventListener("input", function () {
  isSubmitted = false;
  updateImage();
});

passwordInput.addEventListener("input", function () {
  isSubmitted = false;
  updateImage();
});

usernameInput.addEventListener("blur", resetImage);
passwordInput.addEventListener("blur", resetImage);

loginForm.addEventListener("submit", function (event) {
  event.preventDefault();
  isSubmitted = true;

  if (!usernameInput.value && !passwordInput.value) {
    statusImage.src = "./wait.jpg";
    return;
  }

  if (!usernameInput.value) {
    statusImage.src = "./wait.jpg";
    return;
  }

  if (!passwordInput.value) {
    statusImage.src = "./wait.jpg";
    return;
  }

  successModal.style.display = "flex";
});

closeModal.addEventListener("click", function () {
  successModal.style.display = "none";
  isSubmitted = false;
  updateImage();
});

nextModalBtn.addEventListener("click", function () {
  successModal.style.display = "none";
  secondModal.style.display = "flex";
});

closeSecondModal.addEventListener("click", function () {
  secondModal.style.display = "none";
  thirdModal.style.display = "flex";
});

closeSecondModalBtn.addEventListener("click", function () {
  secondModal.style.display = "none";
  thirdModal.style.display = "flex";
});

// ตั้งค่าเริ่มต้นของปุ่มหายงอน
let originalForgiveFontSize = 15;
let originalForgivePadding = 12;



notForgiveBtn.addEventListener("click", function () {
  clickCount++;

  // ทำให้ปุ่ม "ไม่หายงอน" เล็กลง
  notForgiveBtn.style.padding = `${12 - clickCount * 2}px`;
  notForgiveBtn.style.fontSize = `${15 - clickCount * 2}px`;
  notForgiveBtn.style.transition = 'all 0.5s ease-in-out';

  // ทำให้ปุ่ม "ไม่หายงอน" ขยับเปลี่ยนที่
  const randomX = Math.random() * 50 - 25; // สุ่มค่าระหว่าง -25 ถึง 25
  const randomY = Math.random() * 50 - 25; // สุ่มค่าระหว่าง -25 ถึง 25
  notForgiveBtn.style.transform = `translate(${randomX}px, ${randomY}px)`;

  // ทำให้ปุ่ม "หายงอน" ใหญ่ขึ้น
  originalForgiveFontSize += 2;
  originalForgivePadding += 2;
  forgiveBtn.style.padding = `${originalForgivePadding}px`;
  forgiveBtn.style.fontSize = `${originalForgiveFontSize}px`;
  forgiveBtn.style.transition = 'all 0.5s ease-in-out';

  // ถ้ากด 5 ครั้ง ให้ปุ่ม "ไม่หายงอน" หายไป
  if (clickCount >= 5) {
    notForgiveBtn.style.display = 'none';
    forgiveBtn.style.width = '100%';
    forgiveBtn.style.transform = 'translate(0, 0)';
  }
});

closeThirdModal.addEventListener("click", function () {
  thirdModal.style.display = "none";
  isSubmitted = false;
  updateImage();
});

window.addEventListener("click", function (event) {
  if (event.target === successModal) {
    successModal.style.display = "none";
    isSubmitted = false;
    updateImage();
  }

  if (event.target === secondModal) {
    secondModal.style.display = "none";
    isSubmitted = false;
    updateImage();
  }

  if (event.target === thirdModal) {
    thirdModal.style.display = "none";
    isSubmitted = false;
    updateImage();
  }
});
// เพิ่มตัวแปรสำหรับป๊อปอัพที่สี่
const fourthModal = document.getElementById("fourthModal");
const closeFourthModal = document.getElementById("closeFourthModal");

// ... (โค้ดส่วนอื่น ๆ ที่มีอยู่)

// แก้ไข Event Listener ของปุ่ม "หายงอนแล้ว"
forgiveBtn.addEventListener("click", function () {
  thirdModal.style.display = "none";
  fourthModal.style.display = "flex"; // แสดงป๊อปอัพที่สี่
  isSubmitted = false;
  updateImage();
});

// แก้ไข Event Listener ของปุ่ม "ยังไม่หายงอน"
notForgiveBtn.addEventListener("click", function () {
  clickCount++;

  // เปลี่ยนสีพื้นหลังของปุ่มตามที่คุณต้องการ
  notForgiveBtn.style.backgroundColor = '#f44336';
  forgiveBtn.style.backgroundColor = '#4caf50';

  // ทำให้ปุ่ม "ไม่หายงอน" เล็กลงและขยับ
  notForgiveBtn.style.padding = `${12 - clickCount * 2}px`;
  notForgiveBtn.style.fontSize = `${15 - clickCount * 2}px`;
  notForgiveBtn.style.transition = 'all 0.5s ease-in-out';
  const randomX = Math.random() * 50 - 25;
  const randomY = Math.random() * 50 - 25;
  notForgiveBtn.style.transform = `translate(${randomX}px, ${randomY}px)`;

  // ทำให้ปุ่ม "หายงอน" ใหญ่ขึ้น
  originalForgiveFontSize += 2;
  originalForgivePadding += 2;
  forgiveBtn.style.padding = `${originalForgivePadding}px`;
  forgiveBtn.style.fontSize = `${originalForgiveFontSize}px`;
  forgiveBtn.style.transition = 'all 0.5s ease-in-out';

  if (clickCount >= 5) {
    notForgiveBtn.style.display = 'none';
    forgiveBtn.style.width = '100%';
    forgiveBtn.style.transform = 'translate(0, 0)';
  }
});

// เพิ่ม Event Listener สำหรับปุ่มปิดของป๊อปอัพที่สี่
closeFourthModal.addEventListener("click", function () {
  fourthModal.style.display = "none";
  isSubmitted = false;
  updateImage();
});

// แก้ไข `window.addEventListener` เพื่อจัดการกับป๊อปอัพที่สี่
window.addEventListener("click", function (event) {
  // ... (โค้ดส่วนอื่น ๆ ที่มีอยู่)

  if (event.target === fourthModal) {
    fourthModal.style.display = "none";
    isSubmitted = false;
    updateImage();
  }
});