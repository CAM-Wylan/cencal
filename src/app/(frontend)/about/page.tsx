import { BidBand } from '@/components/Chrome'
import { asMedia, getAbout, getHome, getSettings, paragraphs } from '@/lib/data'
import { pageMeta } from '@/lib/seo'

export async function generateMetadata() {
  const a = await getAbout()
  return pageMeta({ title: a.metaTitle, description: a.metaDescription, path: '/about/' })
}

export default async function AboutPage() {
  const [a, home, settings] = await Promise.all([getAbout(), getHome(), getSettings()])
  const leader = asMedia(a.leaderImage)
  return (
    <>
      <div className="title">
        <h1>{a.heading}</h1>
        <p className="lead">{a.intro}</p>
      </div>
      <section className="story">
        <h2>{a.storyHeading}</h2>
      <img
        src="/photos/crew-roller.jpg"
        alt="A Cen-Cal operator compacting a residential street with a roller in Lamont, California"
        width={1068}
        height={712}
        loading="lazy"
      />
        <div>
          {paragraphs(a.storyBody).map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </section>
      <section className="leader">
        <img
          src={leader?.sizes?.card?.url || leader?.url || '/photos/jason-plank.png'}
          alt={leader ? leader.alt || '' : 'Jason Plank'}
          width={402}
          height={848}
          loading="lazy"
        />
        <div>
          <h2>{a.leaderName}</h2>
          <p className="leader__role">{a.leaderRole}</p>
          <p>{a.leaderBody}</p>
          <dl>
            <div>
              <dt>California License</dt>
              <dd>{settings.licenseCA}</dd>
            </div>
            {settings.licenseNV && (
              <div>
                <dt>Nevada License</dt>
                <dd>{settings.licenseNV}</dd>
              </div>
            )}
          </dl>
        </div>
      </section>
      <section className="company">
        <img src="/photos/headquarters.jpg" alt="Aerial view of the Cen-Cal Construction headquarters in Shafter" width={1300} height={650} loading="lazy" />
        <div className="company__text">
          <h2>{a.baseHeading}</h2>
          <p>{a.baseBody}</p>
          <p>
            {settings.street}
            <br />
            {settings.cityLine}
          </p>
        </div>
      </section>
      <BidBand heading={home.bidHeading} body={home.bidBody} />
    </>
  )
}
