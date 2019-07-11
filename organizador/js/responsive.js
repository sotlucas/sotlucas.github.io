function tableCreate() {
  var content = document.querySelector(".tbl-content"),
    header = document.querySelector(".tbl-header"),
    headerAlt = document.querySelector(".tbl-header-alt"),
    tbl = document.createElement("table"),
    tblHead = document.createElement("table"),
    tblHeadAlt = document.createElement("table");

  tbl.classList.add("table");
  tblHead.classList.add("table");
  tblHeadAlt.classList.add("table");

  // Head
  var dias = ["", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"];
  var diasAlt = ["", "L", "M", "X", "J", "V", "S", "D"];
  
  var head = tblHead.createTHead();
  var headAlt = tblHeadAlt.createTHead();
  var tr = head.insertRow();
  var trAlt = headAlt.insertRow();
  for (var j = 0; j < 8; j++) {
    var td = tr.insertCell();
    var tdAlt = trAlt.insertCell();
    td.appendChild(document.createTextNode(dias[j]));
    tdAlt.appendChild(document.createTextNode(diasAlt[j]));
    td.classList.add("th");
    tdAlt.classList.add("th");
  }

  // Body
  var hora = "07:30";
  for (var i = 0; i < 32; i++) {
    var tr = tbl.insertRow();
    tr.classList.add("tr");
    for (var j = 0; j < 8; j++) {
      var td = tr.insertCell();
      td.classList.add("td");
      if (j == 0) {
        td.appendChild(document.createTextNode(hora));
        hora = addMinutes(hora, '30');
      }
    }
  }
  header.appendChild(tblHead);
  headerAlt.appendChild(tblHeadAlt);
  content.appendChild(tbl);
}

function addMinutes(time, minsToAdd) {
  function D(J){ return (J<10? '0':'') + J;};
  var piece = time.split(':');
  var mins = piece[0]*60 + +piece[1] + +minsToAdd;

  return D(mins%(24*60)/60 | 0) + ':' + D(mins%60);  
}

$(document).ready(function(){
    tableCreate();

    // Closing functions
    function onCartel1Close(e) {
        $(".cartel-1").removeClass("active");
    }
    function onCartel2Close(e) {
        $(".cartel-2").removeClass("active");
    }
    function onCartel3Close(e) {
        $(".cartel-3").removeClass("active");
    }

    $('body').find(".cartel-1-close").on("click", onCartel1Close);
    $('body').find(".cartel-2-close").on("click", onCartel2Close);
    $('body').find(".cartel-3-close").on("click", onCartel3Close);

    // Toggle buttons on navbar
    $('.1').on("click", function(e) {
        $('.cartel-1').toggleClass('active');
        // Close all others
        onCartel2Close(e);
        onCartel3Close(e);
    });
    $('.2').on("click", function(e) {
        $('.cartel-2').toggleClass('active');
        // Close all others
        onCartel1Close(e);
        onCartel3Close(e);
    });
    $('.3').on("click", function(e) {
        $('.cartel-3').toggleClass('active');
        // Close all others
        onCartel1Close(e);
        onCartel2Close(e);
    });
});
