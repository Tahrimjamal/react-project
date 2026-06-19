function StudentCard(props) {
  return (
    <div>
      <h2>{props.name}</h2>
      <p>Roll No: {props.rollNo}</p>
      <p>Class: {props.className}</p>
    </div>
  );
}

export default StudentCard;