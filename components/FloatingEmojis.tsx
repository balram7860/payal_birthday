"use client";

export default function FloatingEmojis() {
  const emojis = ["🎂", "🎉", "✨", "💖", "🥳", "❤️"];

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {emojis.map((emoji, index) => (
        <span
          key={index}
          className="absolute animate-bounce text-4xl"
          style={{
            left: `${index * 15}%`,
            top: `${index * 10}%`,
            animationDuration: `${2 + index}s`,
          }}
        >
          {emoji}
        </span>
      ))}
    </div>
  );
}