var OrdersService = {
    base_url: "http://localhost/MerjemAlic/web-programming-final/backend/rest",
    
    init: function() {
        // initialize the data table
        $("#order-details").DataTable({
            ajax: {
                url: this.base_url + "/orders/report",
                dataSrc: "",
            },

            columns: [
                { data: "details" },
                { data: "order_number"}, 
                { data: "total_amount",
                    render: function(data) {
                        return data ? parseFloat(data).toFixed(2) + " BAM" : "0.00 BAM";
                    }
                },
            ],
        });
    }, 

    show_details: function(order_id) {
        // fetch product for specific order
        $.get(this.base_url + "/order/details/" + order_id, function(data) {
            let html = "";
            let totalBill = 0; 

            data.forEach((product, index) => {
                let subtotal = product.quantity * product.price_each;
                totalBill += subtotal;

                html += `<tr>
                <th scope="row">${index + 1}</th>
                <td>${product.product_name}</td>
                <td>${product.quantity}</td> <td>${parseFloat(product.price_each).toFixed(2)}</td>
                </tr>`
            });

            // populate the total bill row 
            html += `<tr>
                <td colspan="3"><strong>Total Bill</strong><td>
                <td><strong>${totalBill.toFixed(2)} BAM</strong></td>
            </tr>`;

            $("#order-details-modal tbody").html(html);
            $("#order-details-modal").modal("show");            
        });
    },
};

$(document).ready(function() {
    OrdersService.init();
});