let editIndex = -1

const nameError = document.getElementById("nameError")
const emailError = document.getElementById("emailError")
const departmentError = document.getElementById("departmentError")
const salaryError = document.getElementById("salaryError")


const searchInput = document.getElementById("search")
const employeeForm = document.getElementById("employeeForm")
const nameInput = document.getElementById("name")
const emailInput = document.getElementById("email")
const departmentInput = document.getElementById("department")
const salaryInput = document.getElementById("salary")
const addBtn = document.getElementById("addBtn")
const employeeList = document.getElementById("employeeList")
const count = document.getElementById("count")
const clearSearch = document.getElementById("clearSearch")

let employees = []

employeeForm.addEventListener("submit", addEmployee)
searchInput.addEventListener("input", searchEmployee)

// To add the employee

function addEmployee(event){

    event.preventDefault()

    // Clear previous errors
    nameError.textContent = ""
    emailError.textContent = ""
    departmentError.textContent = ""
    salaryError.textContent = ""

    // Remove previous red borders
    nameInput.classList.remove("error-border")
    emailInput.classList.remove("error-border")
    departmentInput.classList.remove("error-border")
    salaryInput.classList.remove("error-border")

    const name = nameInput.value.trim()
    const email = emailInput.value.trim()
    const department = departmentInput.value
    const salary = Number(salaryInput.value)

    const namePattern = /^[A-Za-z\s'-]+$/

    // Name Validation
    if(name === ""){
        nameError.textContent = "Employee name is required."
        nameInput.classList.add("error-border")
        return
    }

    if(!namePattern.test(name)){
        nameError.textContent = "Name should contain only letters."
        nameInput.classList.add("error-border")
        return
    }

    // Email Validation
    if(email === ""){
        emailError.textContent = "Email is required."
        emailInput.classList.add("error-border")
        return
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if(!emailPattern.test(email)){
        emailError.textContent = "Please enter a valid email."
        emailInput.classList.add("error-border")
        return
    }

    // Department Validation
    if(department === ""){
        departmentError.textContent = "Please select a department."
        departmentInput.classList.add("error-border")
        return
    }

    // Salary Validation
    if(salary <= 0 || isNaN(salary)){
        salaryError.textContent = "Salary must be greater than 0."
        salaryInput.classList.add("error-border")   
        return
    }

    // Duplicate Email Validation
    const duplicateEmployee = employees.find((emp, index)=>{

        return (
            emp.email.toLowerCase() === email.toLowerCase() &&
            index !== editIndex
        )

    })

    if(duplicateEmployee){
        emailError.textContent = "Email already exists."
        emailInput.classList.add("error-border")
        return
    }

    const employee = {
        name,
        email,
        department,
        salary
    }

    // Add or Update Employee
    if(editIndex === -1){

        employees.push(employee)

    }else{

        employees[editIndex] = employee

        editIndex = -1

        addBtn.textContent = "Add Employee"

    }

    displayEmployees()
    saveEmployees()

    // Clear Form
    nameInput.value = ""
    emailInput.value = ""
    departmentInput.value = ""
    salaryInput.value = ""
}

// To display the employee

function displayEmployees(employeeArray = employees){

    employeeList.innerHTML = ""

    employeeArray.forEach((employee, index)=>{

        employeeList.innerHTML += `
            <tr>
                <td>${employee.name}</td>
                <td>${employee.email}</td>
                <td>${employee.department}</td>
                <td>${employee.salary}</td>

                <td>
                    <button
                        class="editBtn"
                        onclick="editEmployee(${index})">
                        Edit
                    </button>
                </td>

                <td>
                    <button
                        class="deleteBtn"
                        onclick="deleteEmployee(${index})">
                        Delete
                    </button>
                </td>
            </tr>
        `

    })

    count.textContent = employeeArray.length
}


//To delete the employee

function deleteEmployee(index){

    let result = confirm("Are you sure you want to delete this employee?")

    if(result){

        employees.splice(index,1)

        displayEmployees()
        saveEmployees()
    }

}

// To edit the employee 

function editEmployee(index){

    editIndex = index

    nameInput.value = employees[index].name
    emailInput.value = employees[index].email
    departmentInput.value = employees[index].department
    salaryInput.value = employees[index].salary

    addBtn.textContent = "Update Employee"

}

// To search the employee

function searchEmployee(){

    if(searchInput.value.trim() === ""){

    clearSearch.style.display = "none"

    }else{

        clearSearch.style.display = "block"

    }

    const searchText = searchInput.value.toLowerCase()

    const filteredEmployees = employees.filter((employee)=>{

        return employee.name.toLowerCase().includes(searchText)

    })

    displayEmployees(filteredEmployees)

}

clearSearch.addEventListener("click", () => {

    searchInput.value = ""

    displayEmployees()

    clearSearch.style.display = "none"

    searchInput.focus()

})


// To save employee

function saveEmployees(){

    localStorage.setItem("employees", JSON.stringify(employees))

}

function loadEmployees(){
    const storedEmployees = localStorage.getItem("employees")

    if(storedEmployees){
        employees = JSON.parse(storedEmployees)

        displayEmployees()
    }
}

loadEmployees()