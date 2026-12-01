function Card({ totalUsers, newUsers, deleteUsers, onAddUser }) {
    return(
        <div className="card-container">
            <div className="card purple">
                <div className="icon purple">♟</div>
                <div className="icon-text">
                    <p>Total Users</p>
                    <h2>{totalUsers}</h2>
                </div>
                
            </div>
            <div className="card green">
                <div className="icon green">+</div>
                <div className="icon-text">
                <p>New Users</p>
                <h2>+ {newUsers}</h2>
                </div>
            </div>
            <div className="card orange">
                <div className="icon orange">♟</div>
                <div className="icon-text">
                <p>Deleted</p>
                <h2>-{deleteUsers}</h2>
                </div>
            </div>
            <button className="add-user" onClick={onAddUser}> + Add User </button>
        </div>
    );
}

export default Card;