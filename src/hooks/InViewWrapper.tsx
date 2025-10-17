import { ReactNode } from "react";
import { useInViewAnimation } from "@/hooks/useInViewAnimation";

interface Props {
  children: ReactNode;
  delay?: number;
}

const InViewWrapper = ({ children, delay = 0 }: Props) => {
  const [ref, isVisible] = useInViewAnimation();

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ${
        isVisible ? "animate-slide-up" : "opacity-0 translate-y-10"
      }`}
      style={{ animationDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

export default InViewWrapper;
