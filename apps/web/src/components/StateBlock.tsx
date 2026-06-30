type StateBlockProps = {
  title: string;
  description?: string;
};

export function StateBlock({ title, description }: StateBlockProps) {
  return (
    <div className="state-block">
      <strong>{title}</strong>
      {description ? <p>{description}</p> : null}
    </div>
  );
}
