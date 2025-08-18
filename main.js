const apiUrl = 'https://reqres.in/api/users?delay=1';

setTimeout(() => {
    fetch(apiUrl, {
        headers: {
            'x-api-key': 'reqres-free-v1',
        },
    })
        .then(response => {
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            return response.json();
        })
        .then(protectedData => {
            console.log('Protected Data:', protectedData);
        })
        .catch(error => {
            console.error('Error:', error);
        });
}, 2000)