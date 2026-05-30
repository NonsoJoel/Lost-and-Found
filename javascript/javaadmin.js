let popup = document.getElementById("popup");
let popup_cancel = document.getElementById("popup-cancel");
let popup_proceed = document.getElementById("popup-proceed");
let deleteindex = document.getElementById("deleteindex");
const username = "group1.admin";
const password = "admin123";
let login_button = document.getElementById("submit-button");
let submissons = [10,6,9];
let Elements = JSON.parse(localStorage.getItem('lostFoundItems') || "[]");
{/* <tr style="border-bottom: 1px solid var(--border-color);" id="index1"> */}

///Draw Items
function draw(){
    let Elements = JSON.parse(localStorage.getItem('lostFoundItems') || "[]");
    let i = 1;
    let j = Elements.length;
    let body = document.getElementById("table-body");
    Elements.forEach(element => {
        let statusclass;
        if(element.status=="Found"){
            statusclass = "found-item";
        }
        else if(element.status=="Lost"){
            statusclass = "lost-item";
        }
        else if(element.status=="Claimed"){
            statusclass = "claimed-item";
        }
        let row = document.createElement('tr');
        row.innerHTML = `<td style="padding: 12px;"><strong id="index${i}">${i}</strong></td>
                                <td style="padding: 12px;text-align: center;">${element.name}</td>
                                <td style="padding: 12px;text-align: center;">${element.reporter}</td>
                                <td style="padding: 12px;text-align: center;">${element.date}</td>
                                <td style="padding: 12px;text-align: center;">
                                    <div class=${statusclass} id="status${i}">
                                        ${element.status}
                                    </div>
                                </td>
                                <td style="padding: 12px;text-align: center;">${element.location}</td>
                                <td style="padding: 12px;text-align: right;">
                                    <button class="lost-button" value="${i}" id="lost${i}">Lost</button>
                                    <button class="found-button" value="${i}" id="found${i}">Found</button>
                                    <button class="claimed-button" value="${i}" id="claimed${i}">Claimed</button>
                                    <button class="delete-button" value="${i}" id="delete${i}">Delete</button>
                                </td>`
        body.appendChild(row);
        i++;
    });

    for(let i=1;i<=j;i++){
    let indexx = "lost"+i;
    let variable = document.getElementById(indexx);
    variable.addEventListener('click',function lost(){

        let Elements = JSON.parse(localStorage.getItem('lostFoundItems'));
        let index = parseInt(this.value) - 1;
        Elements[index].status = "Lost";
        localStorage.setItem('lostFoundItems',JSON.stringify(Elements));
        create_trend();

        let status = "status"+this.value;
        let statusview = document.getElementById(status);
        statusview.innerHTML = `<div class="lost-item" id=${status}>Lost</div>`
        statusview.style.backgroundColor="rgba(255, 122, 24, 0.12)";
    })
    }

    for(let i=1;i<=j;i++){
        let indexx = "found"+i;
        let variable = document.getElementById(indexx);
        variable.addEventListener('click',function lost(){

            let Elements = JSON.parse(localStorage.getItem('lostFoundItems'));
            let index = parseInt(this.value) - 1;
            Elements[index].status = "Found";
            localStorage.setItem('lostFoundItems',JSON.stringify(Elements));
            create_trend();

            let status = "status"+this.value;
            let statusview = document.getElementById(status);
            statusview.innerHTML = `<div class="found-item" id=${status}>Found</div>`
        })
    }

    for(let i=1;i<=j;i++){
        let indexx = "claimed"+i;
        let variable = document.getElementById(indexx);
        variable.addEventListener('click',function lost(){

            let Elements = JSON.parse(localStorage.getItem('lostFoundItems'));
            let index = parseInt(this.value) - 1;
            Elements[index].status = "Claimed";
            localStorage.setItem('lostFoundItems',JSON.stringify(Elements));
            create_trend();

            let status = "status"+this.value;
            let statusview = document.getElementById(status);
            statusview.innerHTML = `<div class="claimed-item" id=${status}>Claimed</div>`
        })
    }

    for(let i=1;i<=j;i++){
        let indexx = "delete"+i;
        let variable = document.getElementById(indexx);
        variable.addEventListener('click',function lost(){
            deleteindex.textContent = this.value;
            popup.showModal();
        })
    }
}

if(!(Elements.length=0)){
    draw();
}



function create_trend(){
    ///Generate values
    let found = 0;
    let lost = 0;
    let claimed = 0;
    let Elements = JSON.parse(localStorage.getItem('lostFoundItems') || "[]");
    Elements.forEach((element)=>{
        if(element.status=="Found"){
            found++;
        }
        else if(element.status=="Lost"){
            lost++;
        }
        else if(element.status=="Claimed"){
            claimed++;
        }
    });

    let lost_bar = document.getElementById("lost-bar");
    let lost_amount = document.getElementById("lost-amount");
    let found_bar = document.getElementById("found-bar");
    let found_amount = document.getElementById("found-amount");
    let claimed_bar = document.getElementById("claimed-bar");
    let claimed_amount = document.getElementById("claimed-amount");

    let max;
    if(lost>=found && lost>=claimed){
        max = lost;
    }
    else if(found>=lost && found>=claimed){
        max = found;
    }
    else{
        max = claimed;
    }

    lost_amount.textContent = `${lost} submissions`;
    found_amount.textContent = `${found} submissions`;
    claimed_amount.textContent = `${claimed} submissions`;

    lost_bar.style.width = `${((lost/max)*100)}%`;
    found_bar.style.width = `${((found/max)*100)}%`;
    claimed_bar.style.width = `${((claimed/max)*100)}%`;

    let unclaimed_items = lost+found;
    let claimed_overview = document.getElementById("claimed-overview");
    let unclaimed_overview = document.getElementById("unclaimed-overview");
    
    claimed_overview.textContent = claimed;
    unclaimed_overview.textContent = unclaimed_items;
}




popup_cancel.addEventListener('click', ()=>{
    popup.close();
})

popup_proceed.addEventListener('click', ()=>{
    popup.close();
    let deletevalue = document.getElementById("index"+deleteindex.textContent);

    let Elements = JSON.parse(localStorage.getItem('lostFoundItems'));
    let index = parseInt(deletevalue.textContent)-1;
    Elements.splice(index,1);

    let body = document.getElementById("table-body");
    body.innerHTML = "";

    localStorage.setItem('lostFoundItems',JSON.stringify(Elements));
    create_trend();
    draw();
})

login_button.addEventListener('click',function login(){
    let input_user = document.getElementById("username");
    let input_password = document.getElementById("password");
    if(input_user.value == username && input_password.value == password){
        let dashboard = document.getElementById("Dashboard");
        let login_page = document.getElementById("login-page");
        dashboard.style.display = "block";
        login_page.style.display = "none";
    }
    else{
        let message = document.getElementById("invalid");
        message.style.display = "block";
    }
})

if(!(Elements.length=0)){
    create_trend();
}
