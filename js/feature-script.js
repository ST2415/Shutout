//FEATURE TABS 
function activeFeatureTab(evt, tabLink) {
  var i, featureContent, featureLink;
  featureContent = document.getElementsByClassName("game-content-select");
  featureLink = document.getElementsByClassName("tab-box");

  for(i=0; i<featureContent.length; i++) {
    featureContent[i].style.display = "none";
  }

  for(i=0; i<featureLink.length; i++) {
    featureLink[i].className = featureLink[i].className.replace(" active", "");
  }

  document.getElementById(tabLink).style.display = "flex";
  evt.currentTarget.className += " active";
}

// Check if user click register button that has #page-register from homepage
if (location.hash == "#page-register") {
    // Find register button in feature page
    const registerTab = document.getElementById("registration-link");

    if (registerTab) {
        registerTab.click(); // Open registration tab
    }
} 
else {
    // Check if user didn't click register button that has #page-register from homepage
    const detailTab = document.getElementById("tab-detail");

    if (detailTab) {
        detailTab.click(); // Open detail tab
    }
}



let playerCount = 1;    // ตัวจริงเริ่มต้น 1 คน (หัวหน้าทีม)
let subPlayerCount = 0; // ตัวสำรองเริ่มต้น 0 คน
let coachCount = 0;     // 👈 เพิ่มตัวแปรนี้ที่ขาดไป (โค้ชเริ่มต้น 0 คน)

const max_main_player = 4;
const max_sub_player = 2;
const max_coach = 2;

// 1. ฟังก์ชันสำหรับปุ่ม "+ เพิ่มสมาชิก" (ตัวจริง)
function addPlayer() {
    if (playerCount >= max_main_player) return;

    playerCount++;
    createPlayerCard("สมาชิกคนที่ " + playerCount, "player", playerCount);

    // ✨ จุดสำคัญ: เมื่อตัวจริงครบ 4 คนแล้ว -> ซ่อนปุ่มตัวจริง และเปิดปุ่มตัวสำรองขึ้นมาแทน
    if (playerCount >= max_main_player) {
        const btnAddMember = document.getElementById("btn-add-member");
        const btnAddSub = document.getElementById("btn-add-sub");
        
        if (btnAddMember) btnAddMember.style.display = "none"; // ซ่อนปุ่ม "+ เพิ่มสมาชิก"
        if (btnAddSub) btnAddSub.style.display = "flex";      // เปิดปุ่ม "+ เพิ่มผู้เล่นสำรอง"
    }
}

// 2. ฟังก์ชันสำหรับปุ่ม "+ เพิ่มผู้เล่นสำรอง"
function addSubPlayer() {
    if (subPlayerCount >= max_sub_player) return;

    subPlayerCount++;
    createPlayerCard("ผู้เล่นสำรองคนที่ " + subPlayerCount, "sub-player", subPlayerCount);

    // เมื่อเพิ่มสำรองครบ 2 คน (รวม 6 คน) -> ซ่อนกล่องปุ่มกดเส้นประทั้งหมด
    if (subPlayerCount >= max_sub_player) {
        const addBox = document.getElementById("player-add-box");
        if (addBox) addBox.style.display = "none";
    }
}

// 3. ฟังก์ชันกลางสำหรับสร้างการ์ดและลบ empty-box
function createPlayerCard(titleText, prefix, index) {
    const playerContainer = document.getElementById("player-box");
    const addBox = document.getElementById("player-add-box");
    const emptyBox = playerContainer.querySelector(".empty-box");

    const originalBox = document.getElementById("player-form-box");
    const newBox = originalBox.cloneNode(true);
    newBox.id = prefix + "-form-box-" + index;

    const titleEl = newBox.querySelector(".highlight-title");
    titleEl.innerText = titleText;

    const inputContainers = newBox.querySelectorAll(".input-container");
    inputContainers.forEach(container => {
        const label = container.querySelector("label");
        const input = container.querySelector("input");

        if (label && input) {
            const newId = prefix + "-" + input.id + "-" + index;
            label.setAttribute("for", newId);
            input.setAttribute("id", newId);
            input.setAttribute("name", newId);
            input.value = "";
        }
    });

    playerContainer.insertBefore(newBox, addBox);
    if (emptyBox) {
        emptyBox.remove();
    }
}

// ฟังก์ชันสำหรับเปิดกล่องโค้ชที่ซ่อนอยู่
function addCoach() {
    if (coachCount >= max_coach) {
        alert("สามารถเพิ่มโค้ชได้สูงสุด " + max_coach + " คน");
        addBox.style.display = "none"; 
        return;
    }

    coachCount++; // กด 1 ครั้ง ก็บวกจำนวนโค้ชเพิ่มขึ้นทีละ 1

    const coachContainer = document.getElementById("coach-box");
    const addBox = document.getElementById("coach-add-box");

    // 1. ก๊อปปี้แม่พิมพ์ที่ถูกซ่อนไว้มาใช้งาน
    const originalBox = document.getElementById("coach-form-box");
    const newBox = originalBox.cloneNode(true);
    
    // 2. เปลี่ยน coach ID ใหม่
    newBox.for = "coach-form-box-" + coachCount;
    newBox.id = "coach-form-box-" + coachCount;
    
    // ✨ 3. จุดสำคัญ: สั่งเปิดให้กล่องใหม่นี้มองเห็นได้ (ยกเลิกการซ่อน)
    newBox.style.display = "flex"; 

    // 4. เปลี่ยนหัวข้อให้ตรงกับลำดับ
    newBox.querySelector(".highlight-title").innerText = "โค้ชคนที่ " + coachCount;

    // 5. เคลียร์ข้อมูลที่อาจค้างอยู่ และจัดชื่อช่องกรอกให้พร้อมส่งเข้า Database
    const inputContainers = newBox.querySelectorAll(".input-container");
    inputContainers.forEach(container => {
        const label = container.querySelector("label");
        const input = container.querySelector("input");

        if (label && input) {
            const newId = input.id + "-" + coachCount; 
            
            label.setAttribute("for", newId);
            input.setAttribute("id", newId);
            input.setAttribute("name", newId);
            input.value = "";
        }
    });

    // 6. แทรกกล่องโค้ชใหม่เข้าไปก่อนหน้าปุ่ม
    coachContainer.insertBefore(newBox, addBox);

    if (coachCount >= max_coach) {
        addBox.style.display = "none"; 
    }
}



// DISABLE REGISTERED BUTTON
function disableButton(event) {
    //Stop from auto refreshing page
    if (event) {
        event.preventDefault();
    }
    
    // ล็อกปุ่ม Submit หลัก
    const submitBtn = document.querySelector("button[type='submit']");
    if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerText = "สมัครรายการแข่งนี้แล้ว";
    }

    //Disable registration button
    var btnOverallCard = document.getElementById("registration-link");
    btnOverallCard.disabled = true; //Set disabled
    btnOverallCard.innerText = "สมัครรายการแข่งนี้แล้ว";

    //Active participant tab by click the button
    var participantTab = document.getElementById("tab-participant");
    if(participantTab) {
        participantTab.click();
    }
}
