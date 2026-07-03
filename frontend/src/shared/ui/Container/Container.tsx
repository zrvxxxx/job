interface ContainerProps {
  paddingInline?: number;
  paddingBlock?: number;
  children?: React.ReactNode;
}

const Container = (props: ContainerProps) => {
  const { paddingInline = 13, paddingBlock = 20, children } = props;

  const myStyle: React.CSSProperties = {
    paddingInline: `${paddingInline}vw`,
    paddingBlock: paddingBlock,
  };

  return (
    <div className="container" style={myStyle}>
      {children}
    </div>
  );
};

export default Container;
