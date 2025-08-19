import './Container.css';

import { useState } from 'react';

import Header from './Header.js';

import './Input.css';

import SubmitSeccess from './SubmitSuccess';

export default function Container() {
    let [inputsForm, setInputsForm] = useState({ name: "", phone: "", age: "", employee: false, salary: "Less than 500$" });
    let [alertState, setAlertState] = useState(false);
    let [alertMsg, setAlertMsg] = useState(null);
    let selectStyling = {
        width: "100%",
        height: "30px",
        backgroundColor: "white",
        fontSize: "20px",
        display: "block",
        border: "none",
        outline: "none",
        margin: "10px 10px",
    }

    function changeName(e) {
        setInputsForm({ ...inputsForm, name: e.target.value });
    }

    function changePhone(e) {
        setInputsForm({ ...inputsForm, phone: e.target.value });
    }

    function changeAge(e) {
        setInputsForm({ ...inputsForm, age: e.target.value });
    }

    function changeEmployee(e) {
        setInputsForm({ ...inputsForm, employee: inputsForm.employee === true ? false : true });
    }

    function changeSalary(e) {
        setInputsForm({ ...inputsForm, salary: e.target.value });
    }

    function setActive() {
        for (let attr in inputsForm) {
            if (inputsForm[attr] === "") return "";
        }
        return "active";
    }

    function checkActiveAndValid(e) {
        e.preventDefault();
        if (e.target.className === "active") {
            let valid = true;

            if (inputsForm.phone != Number(inputsForm.phone)) {
                setAlertMsg("Phone must be a number");
                valid = false;
            } else if (inputsForm.phone.length < 10 || inputsForm.phone.length > 12) {
                setAlertMsg("Phone must have a length between 10 - 12");
                valid = false;
            } else if (inputsForm.age != Number(inputsForm.age)) {
                setAlertMsg("Age must be a number");
                valid = false;
            } else if (inputsForm.age < 18 || inputsForm.age > 100) {
                setAlertMsg("Age must be a between 18 - 100");
                valid = false;
            } else {
                setAlertMsg(null);
            }

            setAlertState(true);

            if (valid) console.log(inputsForm);
        }
    }

    function removeAlert() {
        if (alertState) setAlertState(false);
    }

    return (
        <div onClick={removeAlert}>
            <div className={"container"}>
                <Header />
                <form>
                    <div className={"inputContainer"}>
                        <label>Name:</label>
                        <input type="text" value={inputsForm.name} onChange={changeName} />
                    </div>

                    <div className={"inputContainer"}>
                        <label>Phone Number:</label>
                        <input type="text" value={inputsForm.phone} onChange={changePhone} />
                    </div>

                    <div className={"inputContainer"}>
                        <label>Age:</label>
                        <input type="text" value={inputsForm.age} onChange={changeAge} />
                    </div>

                    <div className={"inputContainer"}>
                        <label>"Are you an employee?"</label>
                        <input type="checkbox" checked={inputsForm.employee} onChange={changeEmployee} />
                    </div>

                    <label style={{ color: "white", fontSize: "20px", width: "100%", textAlign: "center", display: "block" }}>Salary:</label>
                    <select style={selectStyling} value={inputsForm.salary} onChange={changeSalary}>
                        <option>Less than 500$</option>
                        <option>500$</option>
                        <option>More than 500$</option>
                    </select>
                    <div className={"inputContainer"}>
                        <input type="submit" value="Submit" className={setActive()} onClick={checkActiveAndValid} />
                    </div>
                </form>
            </div>

            <SubmitSeccess show={alertState} msg={alertMsg} />
        </div>
    )
}