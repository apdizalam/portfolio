function Lines() {
  return <div className="sk-lines"><i /><i /><i /></div>;
}

export function ActivitySkeleton() {
  return (
    <div className="sk sk-panel" aria-hidden="true">
      <i className="sk-heading" /><div className="sk-calendar" /><i style={{ width: "24%" }} />
    </div>
  );
}

function Timeline({ count }: { count: number }) {
  return (
    <div>
      <i className="sk-heading" />
      {Array.from({ length: count }, (_, i) => (
        <div className="sk-entry" key={i}><i /><Lines /></div>
      ))}
    </div>
  );
}

export default function PortfolioSkeleton({ initial = false }: { initial?: boolean }) {
  return (
    <div className={initial ? "sk sk-page sk-initial" : "sk sk-page"} role="status" aria-label="Loading portfolio">
      <div className="hero"><i className="sk-photo" />
        <div className="sk-person">
          <i /><i /><i /><i /><div className="sk-icons"><i /><i /><i /></div>
        </div>
      </div>
      <div><i className="sk-heading" /><Lines /></div>
      <ActivitySkeleton />
      <Timeline count={2} />
      <Timeline count={4} />
      <div>
        <i className="sk-heading" />
        {[5,4,3,2,3,5].map((count, i) => (
          <div className="sk-tools" key={i}>
            <i />{Array.from({ length: count }, (_, j) => <i key={j} />)}
          </div>
        ))}
      </div>
      <div>
        <i className="sk-heading" />
        <div className="sk-projects">
          {[0,1,2].map(i => <div className="sk-panel" key={i}><i className="sk-cover" /><Lines /></div>)}
        </div>
      </div>
      <div className="sk-panel sk-form">
        <i className="sk-heading" /><i />
        <div className="sk-icons"><i /><i /><i /><i /><i /></div>
        <i /><i /><i />
      </div>
    </div>
  );
}
