let alarmName="";
let alarmDateTime=null;
function setAlarm(){
    const name=document.getElementById("alarmName").value;
    const date = document.getElementById("alarmDate").value;
    const time = document.getElementById("alarmTime").value;
    console.log(name, date, time);
    if (!name || !date || !time) {
        alert("Please fill all fields");
        return;
    }

    alarmName = name;
    alarmDateTime = new Date(`${date}T${time}`);

    alert("Alarm set for " + alarmDateTime.toLocaleString());
}
let alarmInterval=setInterval(()=>{
    if(!alarmDateTime) return ;
    const now=new Date();
    if(now>alarmDateTime){
        alert(`Alarm: ${alarmName}`);
        alarmDateTime=null;
        clearInterval(alarmInterval);
    }
},1000);