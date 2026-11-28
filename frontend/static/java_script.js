function showMessage(elementId, message) {
    document.getElementById(elementId).innerText = message;
    setTimeout(function () {
        document.getElementById(elementId).innerText = "";
    }, 3000); 
}

// function submitContactForm() {
   
// }
    // AJAX request to submit the form
 

    $(document).on('submit','.contact-form',function(e) {
        e.preventDefault();

        var name = document.getElementById('name').value;
        var email = document.getElementById('email').value;
        var phone = document.getElementById('phone').value;
        var message = document.getElementById('message').value;
    
        if (name == "") {
            showMessage('nameMessage', 'Please enter your name');
            return false;
        }
    
    
      
        

        var validRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/;
      
        if (email == "") {
            showMessage('emailMessage', 'Please enter your email');
            return false;
        }
    
        else if (!email.match(validRegex)) {
            showMessage('emailMessage', 'Please enter your valid email');
            return false;
        }
      
        
        if (phone == "") {
            showMessage('phoneMessage', 'Please enter your phone number');
            return false;
        }
    
        if(phone.length !==10){
            showMessage('phoneMessage','phone number must be 10 digit');
            return false;
        }
        if (message == "") {
            showMessage('messageMessage', 'Please write a message');
            return false;
        }
    var form = this;

    $.ajax({
        type: 'POST',
        url: this.action,
        data: $(this).serialize(),
       
        success: function(response) {
            if (response.n === 1) {
                Swal.fire({
                    icon: 'success',
                    title: 'Message sent!',
                    text: response.msg,
                    confirmButtonText: 'Great'
                });
                form.reset();
            } else if (response.n === 0) {
                $('#msg1').text(response.msg);
                setTimeout(function() {
                  document.getElementById("msg").innerText = "";
                }, 3000);
            } else {
                Swal.fire({
                    icon: 'error',
                    title: 'Unable to send message',
                    text: 'Please try again in a moment.'
                });
            }
        },
        error: function(error) {
            console.error("Error submitting form:", error);
            Swal.fire({
                icon: 'error',
                title: 'Message not sent',
                text: 'Please try again in a moment.'
            });
        }
    });

    return false; // Prevent form submission

});

