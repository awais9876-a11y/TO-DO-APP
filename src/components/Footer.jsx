import "./Footer.css";
function Footer({ completedTask, totalTask }) {
  return (
    <>
      <div className="foot">
        <h1 className="task">Compeleted Task {completedTask}</h1>
        <h1 className="task"> Total Task {totalTask}</h1>
      </div>
    </>
  );
}

export default Footer;
