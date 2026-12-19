// Variable Assignment Object Methode
//-----------------------------------

let statusBadge = document.getElementById("status_badge");
let statusBtn = document.getElementById("status_btn");
let jobTitle = document.getElementById('job_title');
let themeBtn = document.getElementById('theme_btn');

function changeStatus() {
  if (statusBadge.textContent === "متاح للعمل") {
    statusBadge.textContent = "مشغول حاليا";
    statusBtn.textContent = "تحويل الحالة الى متاح";
    statusBadge.classList.add('busy');
    jobTitle.classList.add('busy')
  } else {
    statusBadge.textContent = "متاح للعمل";
    statusBtn.textContent = "تحويل الحالة الى مشغولل ";
    statusBadge.classList.remove('busy')
    jobTitle.classList.remove('busy')
  }
}

function changeTheme() {
  if (themeBtn.textContent === 'الوضع الليلي') {
    document.body.classList.add('dark');
    themeBtn.textContent = 'الوضع النهاري';
  } else {
    document.body.classList.remove('dark');
    themeBtn.textContent = 'الوضع الليلي';

  }
}

statusBtn.addEventListener("click", changeStatus);
themeBtn.addEventListener('click', changeTheme);