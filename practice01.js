
// Data from local storage
const PersistedData = JSON.parse(localStorage.getItem('empDataArr'));

// Data from local storage is stored in an array if it exists otherwise an empty array is created
const empDataArray = (PersistedData ? PersistedData : []);

// Adding the data BTN
const addEmp = document.querySelector('.bar').children[0];
console.log("   Add Employee Button Selected: ", addEmp);
// Adding form
const CreateEmpform = document.querySelector('.createForm');
console.log("Add EMployee Form Slected: ", CreateEmpform);
// Main View Box
const viewBox = document.querySelector('.viewBox');

const viewEmp = document.querySelector('.bar').children[1];

const updateBtn = document.querySelector('.bar').children[2]; // second name is updateEmpBar


showEmp();

// Form Events Listener All are Here 
addEmp.addEventListener('click', showForm);

function showForm() {

    console.log('Form Page initiated successfully');
    

    // Active State of the Button
    CreateEmpform.classList.remove('hidden');
    addEmp.classList.add('activeBtn');
    viewEmp.classList.remove('activeBtn');
    updateBtn.classList.remove('activeBtn');

    console.log("Check Class is Adding or not in Employee Creation Form: ", CreateEmpform.classList);

    // Unhide the  form and hide the view box 
    CreateEmpform.classList.remove('hidden');
    viewBox.classList.add('hidden');
    updateBtn.classList.add('hidden');
    // viewBox.innerHTML = "";
    console.log(viewBox.classList, "in show form function after adding hidden class");
}

CreateEmpform.addEventListener('submit', submitForm);

function submitForm(e) {
    e.preventDefault();
    console.log('Form Submitted');

    // show the view box and hide the form both
    viewBox.classList.remove('hidden');
    CreateEmpform.classList.add('hidden');
    updateBtn.classList.remove('hidden');

    // Add the new employee to the view

    console.log(e);



    viewBox.innerHTML = `<div class="card" style="">


                <div style=" width:100%; display:flex; justify-content: center;" >
                    <img src="https://fastly.picsum.photos/id/182/200/300.jpg?hmac=W6MnOpe7fP0LlNAyWl6rzWbjyLOM3ix2TXRcFx7vEPE" alt="loading..."  />
                </div>


                <div style=" display:flex; flex-direction: column; gap:10px;" >

                    <h2>${e.target[0].value}</h2>
                    <h3>Age: ${e.target[1].value}</h3>
                    <h3>Email: ${e.target[2].value}</h3>
                    <h3>Department: ${e.target[3].value}</h3>
                    <h3>Salary: $${e.target[4].value}</h3>
                </div>
                <p>
                    bio: Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas, doloremque! Molestias
                </p>


            </div>`
           
            alert('Employee Data Added Successfully');


    // Persisting the data in local storage
    const empData = {
        name: e.target[0].value,
        age: e.target[1].value,
        email: e.target[2].value,
        department: e.target[3].value,
        salary: e.target[4].value
    }

    console.log("Employee Data Object: before adding in Array ", empData);
    empDataArray.push(empData);
    console.log("Employee Data Object: after adding in Array ", empData);

    localStorage.setItem('empDataArr', JSON.stringify(empDataArray));

}


console.log("View Employee Button Selected: ", viewEmp);

viewEmp.addEventListener('click', showEmp);

function showEmp() {
    console.log('clicked');

    viewEmp.classList.add('activeBtn');
    updateBtn.classList.remove('activeBtn');
    updateBtn.classList.remove('hidden');
    addEmp.classList.remove('activeBtn');
    viewBox.innerHTML = "";
    console.log("Employee Data Array: ", empDataArray.length);
    if ((empDataArray.length)) {

        for (let i = 0; i < empDataArray.length; i++) {

            viewBox.innerHTML += `<div class="card" data-index="${i}" style="">


                <div style=" width:100%; display:flex; justify-content: center;" >
                    <img src="https://fastly.picsum.photos/id/182/200/300.jpg?hmac=W6MnOpe7fP0LlNAyWl6rzWbjyLOM3ix2TXRcFx7vEPE" alt="loading..."  />
                </div>


                <div style=" display:flex; flex-direction: column; gap:10px;" >

                    <h2>${empDataArray[i].name}</h2>
                    <h3>Age: ${empDataArray[i].age}</h3>
                    <h3>Email: ${empDataArray[i].email}</h3>
                    <h3>Department: ${empDataArray[i].department}</h3>
                    <h3>Salary: $${empDataArray[i].salary}</h3>
                </div>
            <div class="btns hidden">
            
            <div class="edit" data-index="${i}" style=" background-color: #cbc54a; color:black; padding:5px 10px; width:80px; text-align:center; border-radius:5px; cursor:pointer;" >
            Edit
            
            </div>
            <div class="del" data-index="${i}" style=" background-color: #ff2d16; color:black; padding:5px 10px; width:80px; text-align:center; border-radius:5px; cursor:pointer;" >
            Delete 
            
            </div>
            
            </div>
                <p>
                    bio: Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas, doloremque! Molestias
                </p>


            </div>`




            // Apprach one we call it apprach uing add listener while vreating compopnets 
             const edits = document.querySelectorAll('.edit');
             console.log("Edit Buttons: ", edits[0].dataset.index);
             console.log("Edit Buttons: ", edits);

              edits.forEach(btn => {

             btn.addEventListener('click', ()=>updateEmp(btn.dataset.index));

});


        }
    } else {
        viewBox.classList.remove('hidden');
        document.querySelector('.viewBox').innerHTML = "<h1> No Employee Data Found Please Create an Employee first</h1>";
        updateBtn.classList.add('hidden');
        CreateEmpform.classList.add('hidden');
        console.log('Employee data not existed Please Create an Employee first');
        return;
    }



    viewBox.classList.remove('hidden');
    CreateEmpform.classList.add('hidden');





}


const updateEmpBar = document.querySelector('.bar').children[2];



function updateEmp(dataIndex) {
    console.log('clicked');
    
    let findObj = empDataArray.find((emp) => {
        console.log(emp, "Employee Object: ", empDataArray.indexOf(emp), "Index: ", Number(dataIndex));
        return empDataArray.indexOf(emp) === Number(dataIndex);
    });
    viewBox.innerHTML = "";
    
    console.log(Number(dataIndex)," Employee Object to Update: ", findObj);
    
    updateEmpBar.classList.add('activeBtn');
    viewEmp.classList.remove('activeBtn');
    addEmp.classList.remove('activeBtn');
    addEmp.classList.add('hidden');

     viewBox.innerHTML = `<form class="card update-form" style="border: 2px solid yellow; padding:20px; display:flex; flex-direction: column; gap:20px;" >


                <div style=" width:100%; display:flex; justify-content: center;" >
                    <img src="https://fastly.picsum.photos/id/182/200/300.jpg?hmac=W6MnOpe7fP0LlNAyWl6rzWbjyLOM3ix2TXRcFx7vEPE" alt="loading..."  />
                </div>


                <div style=" display:flex; flex-direction: column; gap:10px;" >

                    <input type="text" value="${findObj.name}" />
                    <input type="number" value="${findObj.age}" />
                    <input type="email" value="${findObj.email}" />
                    <input type="text" value="${findObj.department}" />
                    <input type="number" value="${findObj.salary}" />
                </div>
                <p>
                    bio: Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas, doloremque! Molestias
                </p>

                <button type="submit">Update Employee</button>
            </form>`

            const updateBtn = document.querySelector('.update-form');
            updateBtn.addEventListener('submit', (e=>{
                e.preventDefault();
                console.log('Update Button Clicked', e);

                const UpdatedEmpData = {
                    name: e.target[0].value,
                    age: e.target[1].value,
                    email: e.target[2].value,
                    department: e.target[3].value,
                    salary: e.target[4].value

                };

                console.log(e,"Updated Employee Data Object: ", UpdatedEmpData);

                empDataArray.splice((Number(dataIndex)),1,UpdatedEmpData);
                localStorage.setItem('empDataArr', JSON.stringify(empDataArray));
                alert('Employee Data Updated Successfully');
                showEmp();

                addEmp.classList.remove('hidden');

            }));


}

updateBtn.addEventListener('click', showAccBtn);;

function showAccBtn() {

    confirm('Are you sure you want to update the employee data?');

    console.log('clicked');

    document.querySelectorAll('.btns').forEach(btn => {
        btn.classList.remove('hidden');
    });

    updateBtn.classList.add('activeBtn');
    viewEmp.classList.remove('activeBtn');
    addEmp.classList.remove('activeBtn');




}

viewBox.addEventListener('click', (e)=>{
    console.log(e.target, "Clicked Element: ⭐⭐⭐ ", e.target.classList);

    if(e.target.classList.contains('del')){
        console.log(e, "   -> ", e.target, "   -> ", e.target.classList);
        const dataIndex = Number(e.target.dataset.index);

        console.log("Delete Button Clicked for Index: ", typeof dataIndex, dataIndex);
        deleteEmp(dataIndex);


    }
})


function deleteEmp(Index){
    console.log("ppppp---- ",empDataArray)
    let objs = empDataArray.find((emp)=>{
        console.log(emp, "Employee Object: ", empDataArray.indexOf(emp), "Index: ", (Index));
        return (empDataArray.indexOf(emp) === (Index))
    });

    console.log("Employee Object to Delete: ", objs);

    if(objs){
        empDataArray.splice(Index,1);
        console.log("Updated Employee Array after Deletion: ", empDataArray);
        localStorage.setItem('empDataArr', JSON.stringify(empDataArray));
        alert('Employee Data Deleted Successfully');
        showEmp();
    }else{

        alert('Employee Data Not Found');
        showEmp();
    }
}



