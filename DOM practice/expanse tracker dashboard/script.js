let total_balance = document.getElementById("balance");
let money_plus = document.getElementById("money-plus");
let money_minus = document.getElementById("money-minus");
let history_tracker = document.getElementById("list");
let form = document.getElementById("form");
let text_input = document.getElementById("text");
let amount_input = document.getElementById("amount");
let add_btn = document.getElementsByClassName("btn");
let container = document.getElementById("main_div");

let transactions=[];

function addtoDOM(this_transaction)
{
    let new_row = document.createElement("li");
    if(0 < this_transaction.amount )
    {
        new_row.setAttribute("class" , "plus");
        new_row.innerHTML= `  ${this_transaction.name}  ${this_transaction.amount}  ${this_transaction.id}  `
    }
    else{
        new_row.setAttribute("class" ,"minus");
        new_row.innerHTML = `  ${this_transaction.name}  ${this_transaction.amount}  ${this_transaction.id}  `
    }
    history_tracker.appendChild(new_row);

}

function update_value()
{
    let positive_money =0;
    let negative_money =0;
    let total_balance_calc=0;
    transactions.forEach((transaction) =>
    {
        if(transaction.amount < 0)
        {
            negative_money= negative_money+Math.abs(transaction.amount);
        }
        else
        {
            positive_money=positive_money+transaction.amount;
        }
    });
    total_balance_calc=positive_money-negative_money;

    money_minus.textContent=`${negative_money}`;
    money_plus.textContent=`${positive_money}`;
    total_balance.textContent=`${total_balance_calc}`;
}

container.addEventListener("click" ,(e)=> {
    if(e.target.classList.contains("btn"))
    {
        e.preventDefault();
        let cause = text_input.value.trim();
        let money = amount_input.value.trim();
        if(cause === "" || money ==="")
        {
            alert('enter valid values');
        }

        const valid_id=Math.floor(Math.random() * 100000000);
        const this_transaction = {
            name : cause,
            amount : +money,
            id : valid_id
        };
        text_input.value ='';
        amount_input.value ='';
        transactions.push(this_transaction);
        addtoDOM(this_transaction);
        update_value();

    }
});