const Notification = ({successMessage, errorMessage}) => {
    if (successMessage === null && errorMessage === null) {
        return null
    }
    else if (successMessage !== null) {
        return(
        <div className="success">
            <p>{successMessage}</p>
        </div>
        )
    }
    return(
        <div className="error">
            <p>{errorMessage}</p>
        </div>
    )
}

export default Notification