import { Link } from 'react-router-dom'
import Logo from './Logo'
import { useL } from '../i18n'
import { SCHOOL } from '../config'

export default function Footer() {
  const { t } = useL()
  return (
    <footer className="ft">
      <div className="w">
        <div className="big">
          {t('footer.big1')}
          <span>{t('footer.big2')}</span>
        </div>
        <div className="cols">
          <div>
            <Logo word="#F5F1E8" height={60} style={{ height: 60, marginBottom: 20 }} aria-hidden="true" />
            <p style={{ maxWidth: '34ch' }}>{t('footer.about')}</p>
          </div>
          <div>
            <h4>{t('footer.school')}</h4>
            <Link to="/haqida">{t('nav.about')}</Link>
            <Link to="/ustozlar">{t('nav.teachers')}</Link>
            <Link to="/hayot">{t('nav.life')}</Link>
            <Link to="/galereya">{t('nav.gallery')}</Link>
          </div>
          <div>
            <h4>{t('footer.education')}</h4>
            <Link to="/talim">{t('footer.programs')}</Link>
            <Link to="/natijalar">{t('nav.results')}</Link>
            <Link to="/qabul">{t('footer.pricing')}</Link>
            <Link to="/yangiliklar">{t('nav.news')}</Link>
          </div>
          <div>
            <h4>{t('footer.parents')}</h4>
            <Link to="/aloqa">{t('nav.contact')}</Link>
            <Link to="/aloqa#taklif">{t('footer.feedback')}</Link>
            <Link to="/qabul#ariza">{t('footer.trial')}</Link>
          </div>
        </div>
        <div className="base">
          <span>
            © {new Date().getFullYear()} {t('meta.site')}
          </span>
          <span className="socials">
            {SCHOOL.telegram && (
              <a href={`https://t.me/${SCHOOL.telegram}`} target="_blank" rel="noopener noreferrer">
                Telegram
              </a>
            )}
            {SCHOOL.instagram && (
              <a href={`https://instagram.com/${SCHOOL.instagram}`} target="_blank" rel="noopener noreferrer">
                Instagram
              </a>
            )}
            {SCHOOL.phone && (
              <a href={'tel:' + SCHOOL.phone.replace(/[^\d+]/g, '')} dir="ltr">
                {SCHOOL.phone}
              </a>
            )}
            {!SCHOOL.phone && !SCHOOL.telegram && <span>{t('footer.note')}</span>}
          </span>
        </div>
      </div>
    </footer>
  )
}
