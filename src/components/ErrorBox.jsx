export default function ErrorBox({ error }) {
    if (!error) return null;
  
    return (
      <div className="rounded-md border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm">
        {error}
      </div>
    );
  }