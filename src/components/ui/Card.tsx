import React from "react";

// Correction : On étend React.HTMLAttributes<HTMLDivElement>
// Cela permet au composant d'accepter 'style', 'onClick', 'id', etc.
interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
}

export const Card = ({ children, className = "", ...props }: CardProps) => {
  return (
    <div
      className={`bg-[#1c1f2e] border border-white/10 rounded-xl ${className}`}
      {...props} // On déverse les autres props (comme style) ici
    >
      {children}
    </div>
  );
};
