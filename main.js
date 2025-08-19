fetchData()

const URL = 'https://reqres.in/api/users?delay=1';
function fetchData() {

    const fetchWithHeaderButton = document.getElementById('fetch-with-header');
    const fetchWithoutHeaderButton = document.getElementById('fetch-without-header');

    const loader = document.getElementById('loader');
    const data = document.getElementById('data');

    fetchWithHeaderButton.addEventListener('click', async () => {
        data.textContent = "";
        loader.style.display = 'block';
        const result = await fetchWithHeader();
        setTimeout(() => {
            loader.style.display = 'none';
            result.forEach(name => {
                const p = document.createElement("p");
                p.textContent = name;
                data.appendChild(p);
            });
        }, 1000)
        console.log('Done');
    });
    fetchWithoutHeaderButton.addEventListener('click', async () => {
        data.textContent = "";
        loader.style.display = 'block';
        await fetchWithoutHeader();
        data.textContent = "No users";
        loader.style.display = 'none';
    });
}

function fetchWithHeader() {
    return fetch(URL, {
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
        .then(json => {
            const names = json.data.map(user => `${user.first_name} ${user.last_name}`);
            return names;
        })
        .catch(error => {
            return `Error: ${error.message}`;
        });
}

function fetchWithoutHeader() {
    return fetch(URL, null)
        .then(response => {
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            return response.json();
        })
        .then(json => {
            const names = json.data.map(user => `${user.first_name} ${user.last_name}`);
            return names;
        })
        .catch(error => {
            return `Error: ${error.message}`;
        });
}