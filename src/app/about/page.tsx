export const metadata = {
  title: 'About — ScrollCorner',
  description: 'How ScrollCorner works: an automated, AI-assisted news digest covering world events, technology, finance, science, entertainment, and sports.',
};

export default function AboutPage() {
  return (
    <div className="max-w-2xl mx-auto py-8">
      <h1 className="text-3xl font-black text-white mb-8">About ScrollCorner</h1>

      <div className="space-y-6 text-white/60 leading-relaxed">
        <p>
          ScrollCorner is an independent personal project: an experiment in what a fully automated news digest can look like.
          It covers six areas — World News, Technology, Finance, Science, Entertainment, and Sports — and refreshes every few hours.
        </p>

        <div className="border-t border-white/10 pt-6">
          <h2 className="text-lg font-bold text-white mb-3">How it works</h2>
          <p>
            There is no newsroom behind this site. An automated pipeline collects headlines from public news feeds,
            filters them by topic, and removes duplicates. A large language model then writes each article from the
            headline and the short summary the feed provides. Articles stay up for about a week before they are removed.
          </p>
        </div>

        <div className="border-t border-white/10 pt-6">
          <h2 className="text-lg font-bold text-white mb-3">Read with care</h2>
          <p>
            Every article on ScrollCorner is AI-generated and is not reviewed by a human before publishing. The model
            works from a brief summary, so background, context, or details can be incomplete or wrong. Each article
            links to its original report — treat that as the authoritative version, especially for anything you plan to
            act on or share.
          </p>
        </div>

        <div className="border-t border-white/10 pt-6">
          <h2 className="text-lg font-bold text-white mb-3">Sources</h2>
          <p>
            Stories come from publicly available RSS feeds (primarily BBC News) and from NewsAPI, which aggregates
            outlets such as AP, NPR, CNBC, and others. Images belong to their original publishers. ScrollCorner is not
            affiliated with or endorsed by any of these organisations.
          </p>
        </div>

        <div className="border-t border-white/10 pt-6">
          <h2 className="text-lg font-bold text-white mb-3">Contact</h2>
          <p>
            Spotted an error, or want something taken down? Email{' '}
            <a href="mailto:contact@scrollcorner.com" className="text-[#e63946] hover:underline">
              contact@scrollcorner.com
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
