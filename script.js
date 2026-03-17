const users = [
    { id: 101, name: "Alice Johnson", role: "Admin", status: "Active" },
    { id: 102, name: "Bob Smith", role: "Editor", status: "Offline" },
    { id: 103, name: "Charlie Davis", role: "Viewer", status: "Active" }
];
const fragment = document.createDocumentFragment();
users.forEach( (user) =>
{
    const row = document.createElement("tr");
    row.setAttribute('data-user-id' , user.id);
    row.setAttribute('data-role' , user.role);

    const tdname = document.createElement('td');
    tdname.textContent = user.name;

    const tdrole = document.createElement('td');
    tdrole.textContent = user.role;

    const tdstatus = document.createElement('td');
    tdstatus.textContent=user.status;
    if(user.status === "Active")
    {
        tdstatus.style.color="green";
    }
    else
    {
        tdstatus.style.color="red";
    }
    row.append(tdname , tdrole, tdstatus);
    fragment.append(row);
});
document.querySelector("table").append(fragment);
