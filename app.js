const bookingForm = document. getElementById("bookingForm");
const bookingTable = document. document.querySelector("#bookingTable tbody")

let bookings = [];

bookingForm.addEventListener("submit",function(e){
	e.preventDefault();
	
	let guestName = document.getElementById("guestName").value;
	let roomType = document.getElementById("roomType").value;
	let checkIn = document.getElementById("checkIn").value;
	let checkOut = document.getElementById("checkOut").value;
	
	//คำนวณจำนวนคืน
	let nights = calcNights(checkIn, checkOut);
	if(nights <= 0){
	 alert("วันที่เช็คเอาท์มากกว่าวันที่เช็คอิน");
     return;	 
}
 
  //คำนวณราคา
  let pricePerNight = getPrice (roomType);
  lrt toolPrice = nights * pricePerNight;
  
  let booking = { guestName, roomType,checkIn,checkOut,nights,totalPrice};
  bookings.push(booking);
  
  renderTable();
  bookingForm.reset();
});

function calcNights(inData, outData){
 let checkIn = new Date (inData);
 let checkOut = new Date (ontData);
 let diff = checkOut-checkIn );
 return diff/ (1000*60*60*24);
}

function getPrice(type){
	if (type==="Standard") return 800;
	if (type==="Deluxe") return 1500;
    if (type==="Suite") return 2500;
	return 0;
}

function renderTable(){
	 bookingTable.innerHTML ="";
	 booking.forEach((b,index) =>{
	 bookingTable.innerHTML += `
            <tr>
                <td>${b.guestName}</td>
                <td>${b.roomType}</td>
                <td>${b.checkIn}</td>
                <td>${b.checkOut}</td>
                <td>${b.nights}</td>
                <td>${b.totalPrice.toLocaleString()}฿</td>
                <button onclick="cancelBooking(${index})">✖ ยกเลิก</button></td>
              </tr>
        `;
    });
}

function cancelBooking(index) {
    if (confirm("คุณต้องการยกเลิกการจองนี้ใช่หรือไม่?")) {
        bookings.splice(index, 1);
        renderTable();
    }
}
    

 
 




  