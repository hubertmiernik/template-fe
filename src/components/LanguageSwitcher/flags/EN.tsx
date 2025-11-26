const ENFlag = ({ className }: { className?: string }) => {
  return (
    <svg
      className={className}
      viewBox="0 0 24 16"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="24" height="16" fill="#012169" />
      <path
        d="M0,0 L24,16 M24,0 L0,16"
        stroke="#FFFFFF"
        strokeWidth="3.2"
      />
      <path
        d="M0,0 L24,16 M24,0 L0,16"
        stroke="#C8102E"
        strokeWidth="1.6"
      />
      <path
        d="M12,0 L12,16 M0,8 L24,8"
        stroke="#FFFFFF"
        strokeWidth="5.3"
      />
      <path
        d="M12,0 L12,16 M0,8 L24,8"
        stroke="#C8102E"
        strokeWidth="3.2"
      />
    </svg>
  );
};

export default ENFlag;
