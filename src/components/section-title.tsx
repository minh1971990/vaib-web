type SectionTitleProps = {
  children: React.ReactNode;
  className?: string;
};

function titleCaseWord(word: string) {
  if (!word) return word;
  return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
}

export function SectionTitle({ children, className = "" }: SectionTitleProps) {
  const text = typeof children === "string" ? children : "";
  const spaceIndex = text.indexOf(" ");
  const firstWord = titleCaseWord(spaceIndex === -1 ? text : text.slice(0, spaceIndex));
  const secondWord = spaceIndex === -1 ? "" : titleCaseWord(text.slice(spaceIndex + 1));

  return (
    <div className={`section-title-frame${className ? ` ${className}` : ""}`}>
      <h2 className="section-title">
        <span className="section-title__first">{firstWord}</span>
        {secondWord ? (
          <>
            {" "}
            <span className="section-title__second">{secondWord}</span>
          </>
        ) : null}
      </h2>
    </div>
  );
}
