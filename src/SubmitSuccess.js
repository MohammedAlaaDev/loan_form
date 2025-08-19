import './SubmitSeccess.css';

export default function SubmitSeccess(props) {
    return (
        <div className='successDiv' style={{ display: props.show === true ? "block" : "none" }}>
            <p className={"success"} style={{ color: props.msg === null ? "green" : "red" }}>{props.msg === null ? "The Form Has Been Submitted Successfully" : props.msg}</p>
        </div>
    )
}
