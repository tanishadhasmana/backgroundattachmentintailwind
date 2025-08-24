import React from "react";

const App = () => {
  return (
    <div className="space-y-10">

      {/* ===== Fixed Background ===== */}
      <div
        className="bg-[url('https://picsum.photos/id/1018/1000/600')] bg-fixed bg-cover bg-center text-white p-10 h-[400px] overflow-y-scroll"
      >
        <h2 className="text-2xl font-bold">Background Fixed</h2>
        <p>
          This background is <b>fixed to the viewport</b>. 
          Scroll this container and notice the image does not move, 
          it stays in place while the text scrolls over it.
        </p>
        <div className="space-y-4 mt-4">
          {Array.from({ length: 15 }).map((_, i) => (
            <p key={i}>Line {i + 1} - Example scrolling text...</p>
          ))}
        </div>
      </div>

      {/* ===== Local Background ===== */}
      <div
        className="bg-[url('https://picsum.photos/id/1015/1000/600')] bg-local bg-cover bg-center text-white p-10 h-[400px] overflow-y-scroll"
      >
        <h2 className="text-2xl font-bold">Background Local</h2>
        <p>
          This background is <b>attached to the container</b>. 
          Scroll inside this box and the background image scrolls 
          together with the content.
        </p>
        <div className="space-y-4 mt-4">
          {Array.from({ length: 15 }).map((_, i) => (
            <p key={i}>Line {i + 1} - Example scrolling text...</p>
          ))}
        </div>
      </div>

      {/* ===== Scroll Background ===== */}
      <div
        className="bg-[url('https://picsum.photos/id/1019/1000/600')] bg-scroll bg-cover bg-center text-white p-10 h-[400px] overflow-y-scroll"
      >
        <h2 className="text-2xl font-bold">Background Scroll</h2>
        <p>
          This background is <b>attached to the viewport scroll</b> 
          but not to the container. When you scroll this container, 
          the background doesn’t move with it—it moves with the page scroll.
        </p>
        <div className="space-y-4 mt-4">
          {Array.from({ length: 15 }).map((_, i) => (
            <p key={i}>Line {i + 1} - Example scrolling text...</p>
          ))}
        </div>
      </div>

    </div>
  );
};

export default App;
