import { useEffect, useState, useRef } from "react";
import { motion } from "motion/react";

const styles = {
  wrapper: { display: "inline-block", whiteSpace: "pre-wrap" },
  srOnly: {
    position: "absolute",
    width: "1px",
    height: "1px",
    padding: 0,
    margin: "-1px",
    overflow: "hidden",
    clip: "rect(0,0,0,0)",
    border: 0,
  },
};

export default function DecryptedText({
  text,
  speed = 10,
  maxIterations = 20,
  sequential = true,
  revealDirection = "start",
  useOriginalCharsOnly = false,
  characters = `उज्वल मिश्रा ઉજ્વલ મિશ્ર 乌杰瓦尔·米什拉 ウジュワル・ミシュラ 우즈왈 미슈라 ਉਜਵਲ ਮਿਸ਼ਰਾ`,
  className = "",
  parentClassName = "",
  encryptedClassName = "encrypted",
  animateOn = "hover",
  ...props
}) {
  const [displayText, setDisplayText] = useState(text);
  const [revealedIndices, setRevealedIndices] = useState(new Set());
  const [isHovering, setIsHovering] = useState(false);
  const [hasAnimated, setHasAnimated] = useState(false);
  const containerRef = useRef(null);

  const getAvailableChars = () =>
    useOriginalCharsOnly
      ? Array.from(new Set(text.replaceAll(" ", "").split("")))
      : characters.split("");

  const getNextIndex = (revealed) => {
    const len = text.length;
    switch (revealDirection) {
      case "end":
        return len - 1 - revealed.size;
      case "center": {
        const middle = Math.floor(len / 2);
        const offset = Math.floor(revealed.size / 2);
        const nextIndex =
          revealed.size % 2 === 0 ? middle + offset : middle - offset - 1;
        return nextIndex >= 0 && nextIndex < len && !revealed.has(nextIndex)
          ? nextIndex
          : [...Array(len).keys()].find((i) => !revealed.has(i));
      }
      default:
        return revealed.size;
    }
  };

  const scrambleText = (original, revealed) => {
    const chars = getAvailableChars();
    return original
      .split("")
      .map((c, i) =>
        c === " " || revealed.has(i)
          ? c
          : chars[Math.floor(Math.random() * chars.length)]
      )
      .join("");
  };

  useEffect(() => {
    if (!isHovering) {
      setDisplayText(text);
      setRevealedIndices(new Set());
      return;
    }

    let iteration = 0;
    const interval = setInterval(() => {
      setRevealedIndices((prev) => {
        let newSet = new Set(prev);

        if (sequential && prev.size < text.length) {
          newSet.add(getNextIndex(prev));
        }

        setDisplayText(scrambleText(text, newSet));

        if (!sequential) {
          iteration++;
          if (iteration >= maxIterations) {
            clearInterval(interval);
            setDisplayText(text);
          }
        }

        if (sequential && newSet.size === text.length) {
          clearInterval(interval);
        }

        return newSet;
      });
    }, speed);

    return () => clearInterval(interval);
  }, [
    isHovering,
    text,
    speed,
    maxIterations,
    sequential,
    revealDirection,
    characters,
    useOriginalCharsOnly,
  ]);

  useEffect(() => {
    if (!["view", "both"].includes(animateOn) || hasAnimated) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setIsHovering(true);
          setHasAnimated(true);
        }
      },
      { threshold: 0.1 }
    );

    const currentRef = containerRef.current;
    if (currentRef) observer.observe(currentRef);

    return () => currentRef && observer.unobserve(currentRef);
  }, [animateOn, hasAnimated]);

  const hoverProps = ["hover", "both"].includes(animateOn)
    ? {
        onMouseEnter: () => setIsHovering(true),
        onMouseLeave: () => setIsHovering(false),
      }
    : {};

  return (
    <motion.span
      ref={containerRef}
      className={parentClassName}
      style={styles.wrapper}
      {...hoverProps}
      {...props}
    >
      <span style={styles.srOnly}>{displayText}</span>
      <span aria-hidden="true">
        {displayText.split("").map((c, i) => (
          <span
            key={i}
            className={
              revealedIndices.has(i) || !isHovering
                ? className
                : encryptedClassName
            }
          >
            {c}
          </span>
        ))}
      </span>
    </motion.span>
  );
}
