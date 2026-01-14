var EmployeesService = {
    base_url: "http://localhost/MerjemAlic/web-programming-final/backend/rest",

    load_employees: function() {
      $.get(this.base_url + "/employees/performance", function(data) {
        let tbody = $("#employee-performance tbody");
        tbody.empty();

        data.forEach(emp => {
          let row = `<tr>
          <td class="text-center">
            <div class="btn-group" role="group">
              <button type="button" class="btn btn-warning" onclick="EmployeesService.edit_employee(${emp.id})">Edit</button>
              <button type="button" class="btn btn-danger" onclick="EmployeesService.delete_employee(${emp.id})">Delete</button>
            </div>
          </td>
            <td>${emp.full_name}</td>
            <td>${emp.email}</td>
            <td>${emp.total}</td>
          </tr>`;
          tbody.append(row);
        });
      });
    },

    delete_employee: function(employee_id) {
        if (
          confirm(
            "Do you want to delete employee with the id " + employee_id + "?"
          ) == true
        ) {
          console.log("TODO Perform deletion logic");
          $.ajax({
            url: this.base_url + "/employee/delete/" + employee_id,
            type: "DELETE",
            success: function(result) {
              alert(result.message);
              EmployeesService.load_employees(); // refresh table
            }
          });
        }
    },

    edit_employee: function(employee_id){
        // console.log("Get employee with provided id, open modal and populate modal fields with data returned from the database");
        // alert("Opened");

        $.get(this.base_url + "/employees/performance", function(data) {
          let emp = data.find(e => e.id == employee_id);

          $("#employeeNumber").val(emp.id);
          $("#firstName").val(emp.full_name.split(" ")[0]);
          $("#lastName").val(emp.full_name.split(" ")[1]);
          $("#email").val(emp.email);

          $("#edit-employee-modal").modal("show");
        });
    }
}

$(document).ready(function () {
  EmployeesService.load_employees();

  $("#edit-employee-modal form").submit(function(e) {
    e.preventDefault();

    let id = $("#employeeNumber").val();

    let payload = {
      firstName: $("#firstName").val(),
      lastName: $("#lastName").val(),
      email: $("#email").val()
    };

    $.ajax({
      url:EmployeesService.base_url + "/employee/edit/" + id,
      type: "PUT",
      data: payload,
      success: function(result) {
        alert(result.message);
        $("#edit-employee-modal").modal("hide");
        EmployeesService.load_employees();
      }
    });
  });

});