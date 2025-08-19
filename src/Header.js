export default function Header() {
    let headerStyling = {
        fontSize: "30px",
        borderBottom: "3px solid #777",
        paddingBottom: "10px",
        marginBottom: "10px",
        color: "white",
        width: "100%",
        textAlign: "center",
    }
    return (
        <h1 style={headerStyling}>Requesting a Loan</h1>
    )
}