interface ViewCountProps {
  views: number;
  loading: boolean;
  className?: string;
}

export const ViewCount = ({ views, loading, className }: ViewCountProps) => {
  return (
    <div className={`text-xs md:text-sm text-black/60 font-medium ${className ?? ""}`}>
      {loading ? "Loading views..." : `${views} views`}
    </div>
  );
};


