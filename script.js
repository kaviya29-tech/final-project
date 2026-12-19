function addRecommendation() {
  const box = document.getElementById("new_recommendation");
  const text = box.value.trim();
  if (!text) return;

  const card = document.createElement("div");
  card.className = "recommendation";
  card.innerHTML = "<span>“</span>" + "<span>”</span>";
  card.insertBefore(document.createTextNode(text), card.lastChild);
  document.getElementById("all_recommendations").appendChild(card);
  box.value = "";
  showPopup(true);
}

function showPopup(visible) {
  document.getElementById("popup").style.visibility = visible ? "visible" : "hidden";
}
