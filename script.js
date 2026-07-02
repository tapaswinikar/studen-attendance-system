let attendance=[];
function markPresent(){
    let name = document.getElementById("studentName").value;
    if(name==""){
        alert("Enter student name");
        return;
    }
    attendance.push({
        name: name,
        status: "Present"
    });
    displayAttendance();
    document.getElementById("studentName").value="";
}
function markAbsent(){
    let name = document.getElementById("studentName").value;
    if(name==""){
        alert("Enter student name");
        return;
    }
    attendance.push({
        name: name,
        status: "Absent"
    });
    displayAttendance();
    document.getElementById("studentName").value="";
}
function displayAttendance(){
    let table=document.getElementById("attendancetable");
    table.innerHTML="";
    let presentcount=0;
    let absentcount=0;
    for(i=0;i<attendance.length;i++){
     
        let row="<tr>"
        row+="<td>" +attendance[i].name+"</td>";
        if(attendance[i].status=="Present"){
            row+='<td class="Present">Present</td>'
            presentcount++;
        }else{
            row+='<td class="Absent">Absent</td>'
            absentcount++;
        }
        row+="</tr>";
        table.innerHTML+=row;

    }
    document.getElementById("summary").innerHTML=
    "Present: "+presentcount+
    " | Absent: "+absentcount+
    " | total: "+attendance.length;  
}
