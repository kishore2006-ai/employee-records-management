const fs = require("fs");

// Read employee data from JSON file
function readData() {
  const data = fs.readFileSync("employees.json", "utf8");
  return JSON.parse(data);
}

// Write employee data to JSON file
function writeData(data) {
  fs.writeFileSync("employees.json", JSON.stringify(data, null, 2));
}

// CREATE – Add a new employee
function addEmployee(employee) {
  const data = readData();
  data.push(employee);
  writeData(data);
  console.log("Employee Added Successfully");
}

// READ – View all employees
function viewEmployees() {
  const data = readData();
  console.log("Employee Records:");
  console.log(data);
}

// UPDATE – Update employee role using ID
function updateEmployee(id, newRole) {
  const data = readData();
  const employee = data.find(e => e.id === id);

  if (employee) {
    employee.role = newRole;
    writeData(data);
    console.log("Employee Updated Successfully");
  } else {
    console.log("Employee Not Found");
  }
}

// DELETE – Delete employee using ID
function deleteEmployee(id) {
  const data = readData().filter(e => e.id !== id);
  writeData(data);
  console.log("Employee Deleted Successfully");
}

// ---- TEST CASES ----
addEmployee({ id: 201, name: "Arun", age: 30, role: "Developer" });
viewEmployees();
updateEmployee(201, "Senior Developer");
deleteEmployee(201);
