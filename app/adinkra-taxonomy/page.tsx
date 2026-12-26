import Link from "next/link";
export default function AdinkraTaxonomyPage() {
  const knowledgeDomains = [
  {
    symbol: "Sankofa",
    domain: "Heritage & Historical Knowledge",
    meaning: "Learning from the past",
    examples:
      "History, Archaeology, African Studies, Heritage Studies",
  },
  {
    symbol: "Akofena",
    domain: "Governance & Public Affairs",
    meaning: "Authority, governance, public responsibility",
    examples:
      "Law, Political Science, Governance, Public Administration",
  },
  {
    symbol: "Nkyimu",
    domain: "Medicine & Surgery",
    meaning: "Clinical expertise and healing practice",
    examples:
      "Medicine, Surgery, Clinical Sciences",
  },
  {
    symbol: "Akoma",
    domain: "Care, Healing & Human Services",
    meaning: "Empathy, compassion, human wellbeing",
    examples:
      "Nursing, Psychology, Counseling, Social Work",
  },
  {
    symbol: "Nkonsonkonson",
    domain: "Human Connectedness & Society",
    meaning: "Interdependence and social connection",
    examples:
      "Sociology, Public Health, Anthropology, Community Studies",
  },
  {
    symbol: "Dame-Dame",
    domain: "Mathematical & Computational Sciences",
    meaning: "Logical reasoning and analytical thought",
    examples:
      "Mathematics, Computing, Physics, Data Science",
  },
  {
    symbol: "Hwe Mu Dua",
    domain: "Evaluation & Quantitative Sciences",
    meaning: "Measurement, assessment and evidence",
    examples:
      "Statistics, Accounting, Econometrics, Actuarial Science, Evaluation",
  },
  {
    symbol: "Donno",
    domain: "Information & Communication Sciences",
    meaning: "Knowledge exchange and communication",
    examples:
      "Information Science, Informatics, Communication, Linguistics, Languages",
  },
  {
    symbol: "Nkyinkyim",
    domain: "Innovation & Engineering",
    meaning: "Adaptability and innovation",
    examples:
      "Engineering, Entrepreneurship, Innovation",
  },
  {
    symbol: "Asase Ye Duru",
    domain: "Environment & Sustainability",
    meaning: "Earth stewardship and sustainability",
    examples:
      "Environment, Agriculture, Climate Science, Geography",
  },
  {
    symbol: "Mpatapo",
    domain: "Peace, Security & Conflict Transformation",
    meaning: "Reconciliation and peacebuilding",
    examples:
      "Security Studies, Peace Studies, Conflict Resolution, Diplomacy",
  },
  {
    symbol: "Nyansapo",
    domain: "Education & Knowledge Systems",
    meaning: "Wisdom and lifelong learning",
    examples:
      "Education, Philosophy, Indigenous Knowledge Systems",
  },
  {
    symbol: "Nserewa",
    domain: "Business & Organizational Leadership",
    meaning: "Stewardship and organizational growth",
    examples:
      "Business, Management, Leadership Studies",
  },
  {
    symbol: "Nsoromma / Nyame Dua",
    domain: "Religion & Theology",
    meaning: "Spiritual guidance and faith",
    examples:
      "Theology, Religious Studies, Spiritual Traditions",
  },
  {
    symbol: "Adinkrahene",
    domain: "Interdisciplinary Research Leadership",
    meaning: "Coordination across knowledge domains",
    examples:
      "Cross-Disciplinary Scholarship, Research Leadership",
  },
  {
    symbol: "Ananse Ntontan",
    domain: "Architecture",
    meaning: "Design, structure and the built environment",
    examples:
      "Architecture, Built Environment, Design",
  },
];

  const scholarStages = [
  {
    stage: "Dwennimmen Research Apprentice",
    description:
      "Undergraduate students and beginning researchers",
  },
  {
    stage: "Wawa Aba Research Fellow",
    description:
      "Master's and doctoral researchers in training",
  },
  {
    stage: "Nea Onnim Emerging Scholar",
    description:
      "Newly qualified doctoral researchers, postdoctoral fellows, and early-career independent scholars",
  },
  {
    stage: "Nyansapo Established Scholar",
    description:
      "Researchers with demonstrated independent scholarly contributions",
  },
  {
    stage: "Adinkrahene Distinguished Scientist",
    description:
      "Senior scholars, distinguished researchers, and academic leaders",
  },
  {
    stage: "Boa Me Research Collaborator",
    description:
      "Practitioners, policy partners, industry collaborators, and community knowledge contributors",
  },
];


  return (
    <div className="max-w-6xl mx-auto px-6 py-10 space-y-12">
      {/* Hero Section */}
      <section>
        <h1 className="text-3xl font-bold mb-4">
          ADINCRA Taxonomy
        </h1>

        <p className="text-lg text-gray-700">
          An African-centered framework for organizing
          knowledge, scholarship, and research collaboration.
        </p>
      </section>

      {/* Why Adinkra */}
      <section>
        <h2 className="text-2xl font-bold mb-4">
          Why Adinkra?
        </h2>

        <p className="text-gray-700">
          Narrative coming soon.
        </p>
      </section>

      {/* Knowledge Domains */}
      <section>
        <h2 className="text-2xl font-bold mb-4">
          ADINCRA Knowledge Domains
        </h2>

        <p className="mb-6 text-gray-700">
          Knowledge Domains connect scholars through
          shared areas of inquiry, expertise, and collaboration.
        </p>

        <div className="overflow-x-auto">
          <table className="w-full border border-gray-300">
            <thead className="bg-gray-100">
              <tr>
                <th className="border p-3 text-left">Symbol</th>
                <th className="border p-3 text-left">Domain</th>
                <th className="border p-3 text-left">Meaning</th>
                <th className="border p-3 text-left">Example Fields</th>
              </tr>
            </thead>
            <tbody>
              {knowledgeDomains.map((item) => (
                <tr key={item.symbol}>
                  <td className="border p-3">{item.symbol}</td>
                  <td className="border p-3">{item.domain}</td>
                  <td className="border p-3">{item.meaning}</td>
                  <td className="border p-3">{item.examples}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Scholar Development Stages */}
      <section>
        <h2 className="text-2xl font-bold mb-4">
          Scholar Development Stages
        </h2>

        <p className="mb-6 text-gray-700">
          Development stages recognize growth, experience,
          and scholarly contribution over time.
        </p>

        <div className="overflow-x-auto">
          <table className="w-full border border-gray-300">
            <thead className="bg-gray-100">
              <tr>
                <th className="border p-3 text-left">Stage</th>
                <th className="border p-3 text-left">Description</th>
              </tr>
            </thead>
            <tbody>
              {scholarStages.map((item) => (
                <tr key={item.stage}>
                  <td className="border p-3">{item.stage}</td>
                  <td className="border p-3">{item.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Collaboration */}
      <section>
        <h2 className="text-2xl font-bold mb-4">
          Finding Collaborators Through Shared Domains
        </h2>

        <p className="text-gray-700">
          Narrative coming soon.
        </p>
      </section>

      {/* Examples */}
      <section>
        <h2 className="text-2xl font-bold mb-4">
          Examples
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
  <div className="border border-yellow-600 rounded-lg p-4">
    <h3 className="font-semibold">
      Example Scholar
    </h3>
    <p>
      Knowledge Domain: Akoma
    </p>
    <p>
      Scholar Stage:
      Nyansapo Established Scholar
    </p>
  </div>

  <div className="border border-yellow-600 rounded-lg p-4">
    <h3 className="font-semibold">
      Example Researcher
    </h3>
    <p>
      Knowledge Domain:
      Nkyinkyim
    </p>
    <p>
      Scholar Stage:
      Dwennimmen Research Apprentice
    </p>
  </div>

  <div className="border border-yellow-600 rounded-lg p-4">
    <h3 className="font-semibold">
      Example Collaborator
    </h3>
    <p>
      Knowledge Domain:
      Mpatapo
    </p>
    <p>
      Scholar Stage:
      Boa Me Research Collaborator
    </p>
  </div>
</div>
      </section>

      {/* Future */}
      <section>
        <h2 className="text-2xl font-bold mb-4">
          Future Development
        </h2>

        <p className="text-gray-700">
          Additional domains, refinements, and community
          feedback will help shape future versions of the
          ADINCRA Taxonomy.
        </p>
      </section>

      {/* Join */}
      <section className="text-center border-t border-yellow-600 pt-10">
        <h2 className="text-2xl font-bold mb-4">
          Join ADINCRA
        </h2>

        <p className="mb-4">
          Create a profile, discover collaborators,
          and contribute to African-centered scholarship.
        </p>

        <Link
  href="/signup"
  className="inline-block bg-yellow-600 text-white px-6 py-3 rounded-lg hover:bg-yellow-700"
>
  Join ADINCRA
</Link>
      </section>
    </div>
  );
}