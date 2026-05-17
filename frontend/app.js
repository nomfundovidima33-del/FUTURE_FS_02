const token = localStorage.getItem('token');

if(
    window.location.pathname.includes(
        'dashboard.html'
    )
){

    if(!token){

        alert("Please login first");

        window.location.href =
            "login.html";
    }

}

const form = document.getElementById('leadForm');

if(form){

    form.addEventListener('submit', async (e) => {

        e.preventDefault();

        const data = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            message: document.getElementById('message').value
        };

        try{

            const response = await fetch(
                'http://localhost:3000/api/leads',
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(data)
                }
            );

            const result = await response.json();

            alert(result.message);

            form.reset();

        }catch(error){

            console.log(error);

            alert("Something went wrong");
        }

    });

}
const leadsContainer = document.getElementById('leads');

async function loadLeads(){

    if(!leadsContainer) return;

    const response = await fetch(
        'http://localhost:3000/api/leads'
    );

    const leads = await response.json();

    leadsContainer.innerHTML = "";

    leads.forEach(lead => {

        leadsContainer.innerHTML += `

            <div class="lead-card">

                <h3>${lead.name}</h3>

                <p>${lead.email}</p>

                <p>${lead.phone}</p>

                <p>${lead.message}</p>

                <p>
                    <strong>Status:</strong>
                    ${lead.status}
                </p>

                <textarea
                    id="notes-${lead.id}"
                    placeholder="Add notes..."
                >${lead.notes || ""}</textarea>

                <select id="status-${lead.id}">

                    <option value="new">
                        New
                    </option>

                    <option value="contacted">
                        Contacted
                    </option>

                    <option value="converted">
                        Converted
                    </option>

                </select>

                <button onclick="updateLead(${lead.id})">
                    Update
                </button>

            </div>
        `;
    });

}

loadLeads();

async function updateLead(id){

    const status = document.getElementById(
        `status-${id}`
    ).value;

    const notes = document.getElementById(
        `notes-${id}`
    ).value;

    await fetch(
        `http://localhost:3000/api/leads/${id}`,
        {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                status,
                notes
            })
        }
    );

    alert("Lead updated");

    loadLeads();
}

const loginForm = document.getElementById('loginForm');

if(loginForm){

    loginForm.addEventListener('submit',
    async (e) => {

        e.preventDefault();

        const username =
            document.getElementById('username').value;

        const password =
            document.getElementById('password').value;

        const response = await fetch(
            'http://localhost:3000/api/auth/login',
            {
                method: 'POST',

                headers: {
                    'Content-Type': 'application/json'
                },

                body: JSON.stringify({
                    username,
                    password
                })
            }
        );

        const result = await response.json();

        if(result.token){

            localStorage.setItem(
                'token',
                result.token
            );

            alert("Login successful");

            window.location.href =
                "dashboard.html";

        }else{

            alert(result.message);

        }

    });

}