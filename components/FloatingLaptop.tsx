
export default function FloatingLaptop() {
  return (
    <div className="floating-laptop-scene" aria-hidden="true">
      <div className="floating-laptop">
        <div className="floating-laptop-screen">
          <div className="floating-laptop-camera" />
          <div className="floating-laptop-display">
            <span className="floating-laptop-logo">iFLOW</span>
            <span className="floating-laptop-line" />
            <span className="floating-laptop-caption">LAPTOP CARE</span>
            <div className="floating-laptop-orb" />
          </div>
        </div>
        <div className="floating-laptop-base">
          <div className="floating-laptop-trackpad" />
        </div>
      </div>
    </div>
  );
}
