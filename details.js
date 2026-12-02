document.addEventListener("DOMContentLoaded", function () {
    const restaurantList = document.getElementById("restaurantList");
    const restaurants = window.RESTAURANTS || [];

    if (!restaurantList) return;

    const modal = document.createElement("dialog");

    modal.style.cssText = `
        position: fixed;
        margin: auto;
        width: 90%;
        max-width: 500px;
        max-height: 90vh;
        padding: 25px;
        border: none;
        border-radius: 12px;
        box-shadow: 0 0 0 100vmax rgba(0,0,0,0.6);
        line-height: 1.8;
    `;

    modal.innerHTML = `
        <img id="detailImage"
             style="width:100%; border-radius:8px;">
        <h2 id="detailName"></h2>
        <p id="detailStars" style="color:#c8102e;"></p>
        <p id="detailCity"></p>
        <p id="detailCuisine"></p>
        <p id="detailDescription"></p>
        <p id="detailPrice"></p>
        <br>
        <button id="closeDetail"
            style="background:#c8102e; color:white;
            border:none; padding:12px 25px;
            border-radius:5px; cursor:pointer;">
            닫기
        </button>
    `;

    document.body.appendChild(modal);

    restaurantList.addEventListener("click", function (event) {
        if (event.target.closest("a")) return;

        const card = event.target.closest(".restaurant-card");

        if (!card) return;

        const name = card.querySelector("h3").textContent;

        const restaurant = restaurants.find(function (item) {
            return item.name === name;
        });

        if (!restaurant) return;

        const image = card.querySelector("img");

        document.getElementById("detailImage").src = image.src;
        document.getElementById("detailImage").alt = name + " 참고용 사진";

        document.getElementById("detailName").textContent = restaurant.name;
        document.getElementById("detailStars").textContent = "★".repeat(restaurant.stars);
        document.getElementById("detailCity").textContent = "지역: " + restaurant.city;
        document.getElementById("detailCuisine").textContent = "요리 종류: " + restaurant.cuisine;
        document.getElementById("detailDescription").textContent = restaurant.description;
        document.getElementById("detailPrice").textContent = "가격: " + (restaurant.price || "매장 문의");

        modal.showModal();
    });

    document.getElementById("closeDetail").addEventListener("click", function () {
        modal.close();
    });

    modal.addEventListener("click", function (event) {
        if (event.target === modal) {
            modal.close();
        }
    });
});

function detailUpgradeCSS(css) {
    const style = document.createElement("style");
    style.textContent = css;
    document.head.appendChild(style);
}
detailUpgradeCSS(".restaurant-card {cursor:pointer;}");


detailUpgradeCSS("#detailImage {max-height:240px;object-fit:cover;}");


detailUpgradeCSS("#detailName {font-size:28px;margin:12px 0;}");


detailUpgradeCSS("#detailStars {font-size:24px;letter-spacing:4px;font-weight:bold;}");


detailUpgradeCSS("#detailCity,#detailCuisine,#detailPrice {background:#f5f5f5;padding:10px;margin:5px 0;border-radius:6px;}#detailDescription{margin:12px 0;}");


detailUpgradeCSS("@media(max-width:600px){dialog:has(#detailName){width:95%!important;padding:15px!important;}#detailImage{max-height:180px;}#detailName{font-size:22px;}}");


detailUpgradeCSS("@keyframes detailFade{from{opacity:0;}to{opacity:1;}}@media(prefers-reduced-motion:no-preference){dialog[open]:has(#detailName){animation:detailFade .25s ease;}}");


document.addEventListener("DOMContentLoaded",()=>{
    const image=document.getElementById("detailImage");
    if(!image)return;
    const note=document.createElement("p");
    note.textContent="※ 참고용 음식 사진입니다.";
    note.style.cssText="font-size:12px;color:#666;";
    image.after(note);
});


document.addEventListener("DOMContentLoaded",()=>{
    const close=document.getElementById("closeDetail");
    const dialog=close?.closest("dialog");
    if(dialog)dialog.setAttribute("aria-labelledby","detailName");
});


document.addEventListener("DOMContentLoaded",()=>{
    const list=document.getElementById("restaurantList");
    if(!list)return;
    function addButtons(){
        list.querySelectorAll(".restaurant-info").forEach(info=>{
            if(info.querySelector(".detail-button"))return;
            const button=document.createElement("button");
            button.type="button";
            button.className="detail-button";
            button.textContent="상세 정보 보기";
            button.style.cssText="background:#c8102e;color:white;padding:12px;border:0;border-radius:5px;margin-top:10px;cursor:pointer;";
            info.appendChild(button);
        });
    }
    addButtons();
    new MutationObserver(addButtons).observe(list,{childList:true,subtree:true});
});
