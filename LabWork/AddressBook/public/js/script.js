
document.addEventListener("DOMContentLoaded", function () {

    document.querySelectorAll(".delete-btn").forEach(button => {

        button.addEventListener("click", async function () {

            const id = this.getAttribute("data-id");

            if (!confirm("Are you sure you want to delete this contact?")) {
                return;
            }

            try {

                const response = await fetch("/delete?id=" + id, {
                    method: "DELETE"
                });

                const result = await response.json();

                if (response.status === 401) {
                    alert(result.message);
                    window.location.href = "/login";
                    return;
                }

                if (!response.ok) {
                    alert(result.message);
                    return;
                }

                // Remove contact row from webpage
                const row = document.getElementById("contact-" + id);

                if (row) {
                    row.remove();
                }

                document.getElementById("ajaxMessage").textContent =
                    result.message;

            } catch (error) {

                console.error("Delete Error:", error);
                alert("Unable to delete contact!");

            }

        });

    });

});
