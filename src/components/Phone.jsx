export default function Phone({ product }) {
  return (
    <div aria-hidden="true" className={"art " + product.tone}>
      <div className="device back">
        <i />
        <i />
      </div>
      <div className="device screen" />
    </div>
  );
}
