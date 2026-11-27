const extraStats = [
  { label: "Programmes", value: 5 },
  { label: "Donors", value: 108 },
  { label: "Pledges", value: 33 },
  { label: "Our impact", value: 6 },
  { label: "Joined volunteers", value: 8 },
  { label: "Volunteer applications", value: 88 },
];

function Home()
{
  const stats = [
    { label: "Countries", value: 5 },
    { label: "States", value: 5 },
    { label: "Languages", value: 5 },
    ...extraStats,
  ];
   
  return (
    <>
    <main className="page">  
      <div className="page-heading">
        <h2>Dashboard</h2>
      </div>
      <section className="stats-grid">
        {
          stats.map((stat)=>(
            <article className="stat-card" key={stat.label}>
              <p className="stat-label">
                {stat.label}
              </p>
              <p className="stat-value">
                {stat.value}
              </p>

            </article>
            
          ))
        }
      </section>
    </main>
    </>
  );
}

export default Home;