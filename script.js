document.querySelector('.contact-form').addEventListener('submit', function (e) {
    e.preventDefault(); 

    const newContact = {
        name: document.getElementById('full-name').value,
        email: document.getElementById('email-address').value,
        subject: document.getElementById('subject').value,
        message: document.getElementById('message').value,
        date: new Date().toLocaleString()
    };

    const savedMessages = JSON.parse(localStorage.getItem('portfolioMessages') || '[]');
    savedMessages.push(newContact);


    localStorage.setItem('portfolioMessages', JSON.stringify(savedMessages));

    alert('Message saved successfully in browser local storage!');
    this.reset();
});
