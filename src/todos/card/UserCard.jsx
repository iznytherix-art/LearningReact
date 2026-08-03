import "./UserCard.css";

const UserCard = ({ id, fullName, address, phone, email, company }) => {
  return (
    <div className="user-card">
      
      <h3>{fullName}</h3>

      <p>
        <span>Email:</span> {email}
      </p>

      <p>
        <span>Phone:</span> {phone}
      </p>

      <p>
        <span>City:</span> {address}
      </p>

      <p>
        <span>Company:</span> {company}
      </p>
    </div>
  );
};

export default UserCard;