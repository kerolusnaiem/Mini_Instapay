

import moment from "moment";
import { useEffect, useRef, useState } from "react"
import { useLocation, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";


export default function InstapayPage() {
    const location = useLocation();
    const amountInput = useRef();
    const navigate = useNavigate();
    // const [user, setUser] = useState({
    //     name: "Kerolus Naiem Youssef",
    // });

    const userName = location.state?.userName;

    const [transactions, setTransactions] = useState([]);

    const [balance, setBalance] = useState();
    const [balanceIndex, setBalanceIndex] = useState(false);
    const [transactionsIndex, setTransactionsIndex] = useState(false);

    const showTransactions = () => {
        transactionsIndex ? setTransactionsIndex(false) : setTransactionsIndex(true);
    }
    const showBalance = () => {
        balanceIndex ? setBalanceIndex(false) : setBalanceIndex(true);
    }

    const depositAmount = () => {
        let amount = +amountInput.current.value;
        let newBalance = balance + amount;
        let time = moment().format('YY-MM-DD - hh:mm:ss A');
        let newDepositData = {
            beforeBalance: balance,
            amount: amount,
            type: "deposit",
            date: time,
            afterBalance: newBalance,
        };
        let copy = [...transactions, newDepositData];
        localStorage.setItem("balance", newBalance);
        localStorage.setItem("transactions", JSON.stringify(copy));
        setTransactions(copy);
        setBalance(newBalance);
        amountInput.current.value = "";
        Swal.fire({
            icon: "success",
            text: "The proccess is successful",
        });
    }
    const withdrawAmount = () => {
        let amount = +amountInput.current.value;
        if (amount <= balance) {
            Swal.fire({
                icon: 'question',
                text: "Are you sure you want to withdraw this amount of money?",
                showConfirmButton: true,
                showCancelButton: true,
            }).then((res) => {
                if (res.isConfirmed) {
                    let newBalance = balance - amount;
                    let time = moment().format('YY-MM-DD - hh:mm:ss A');
                    let newWithdrawData = {
                        beforeBalance: balance,
                        amount: amount,
                        type: "withdraw",
                        date: time,
                        afterBalance: newBalance,
                    };
                    let copy = [...transactions, newWithdrawData];
                    localStorage.setItem("balance", newBalance);
                    localStorage.setItem("transactions", JSON.stringify(copy));
                    setTransactions(copy);
                    setBalance(newBalance);
                    amountInput.current.value = "";
                    Swal.fire({
                        icon: "success",
                        text: "Congrats the proccess is successful",
                    });
                }
            })
        } else {
            alert("Be careful ! There is no enough money");
        }

    }


    useEffect(() => {
        let haslogged = sessionStorage.getItem('haslogged') || localStorage.getItem('haslogged') ;
        if (haslogged == "true") {
            let balanceLocalStorage = JSON.parse(localStorage.getItem("balance")) || 0;
            let transactionLocalStorage = JSON.parse(localStorage.getItem("transactions")) || [];
            setBalance(balanceLocalStorage);
            setTransactions(transactionLocalStorage);
        } else {
           navigate('/');
        }

    }, [])

    const logoutChange = ()=> {
        localStorage.removeItem('haslogged') || sessionStorage.removeItem('haslogged') ;
        navigate('/');
    }
    return (
        <div className="w-full h-dvh overflow-auto bg-amber-100">
            <div className="w-full p-15 flex flex-col gap-3">
                <div className="flex justify-between">
                    <h1 className="text-3xl font-bold">Welcome, <span className="text-red-600 text-[30px]">{userName}</span></h1>
                    <button className="btn btn-error w-[120px] text-[18px] font-bold text-white" onClick={logoutChange}>Logout</button>
                </div>
                <p className="text-2xl font-medium">Balance : <span className="text-[25px]">{balanceIndex ? balance : "*******"}</span></p>
                <div className="flex gap-2">
                    <button className="btn btn-neutral w-[150px] p-[5px]" onClick={showTransactions}>{transactionsIndex ? "Hide Transactions" : "Show Transactions"}</button>
                    <button className={`btn w-[150px] text-[18px] font-bold p-[5px] ${balanceIndex ? "btn-warning" : "btn-primary"}`} onClick={showBalance}>{balanceIndex ? "Hide Balance" : "Show Balance"}</button>
                </div>

                {
                    balanceIndex && (
                        <div className="flex flex-col gap-3">
                            <input ref={amountInput} className="input bg-white/50 outline-0 rounded-xl h-[50px] text-xl font-bold" type="text" />
                            <div className="w-[300px] flex justify-center gap-2">
                                <button onClick={depositAmount} className="btn btn-success w-[120px] text-[18px] font-bold">deposit</button>
                                <button onClick={withdrawAmount} className="btn btn-error w-[120px] text-[18px] font-bold">withdraw</button>
                            </div>
                        </div>)
                }

                {
                    transactionsIndex && (
                        transactions.length == 0 ?
                            <div className="text-2xl text-red-400 font-bold text-center">There are no Transactions</div>
                            : (
                                <div className="mt-7">
                                    <table className="table text-center border-5 border-amber-700">
                                        <thead>
                                            <tr className="text-[20px] text-black">
                                                <th>#</th>
                                                <th>Before Balance</th>
                                                <th>Amount</th>
                                                <th>Type</th>
                                                <th>After Balance</th>
                                                <th>Date</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {
                                                transactions.map((el, index) => {
                                                    return (
                                                        <tr className={`text-[18px] font-bold ${el.type == "deposit" ? "text-green-600" : "text-red-600"}`} key={index}>
                                                            <td>{index + 1}</td>
                                                            <td>{el.beforeBalance}</td>
                                                            <td>{el.amount}</td>
                                                            <td>
                                                                <button className={`btn text-[18px] font-bold$ ${el.type == "deposit" ? "btn-success" : "btn-error"}`}>{el.type}</button>
                                                            </td>
                                                            <td>{el.afterBalance}</td>
                                                            <td>{el.date}</td>
                                                        </tr>
                                                    )
                                                })
                                            }
                                        </tbody>
                                    </table>
                                </div>)

                    )
                }



            </div>
        </div>
    )
}
