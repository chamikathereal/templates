'use client';

import type { CSSProperties, ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { contentObject, contentText, useSiteData } from '@/lib/siteDataContext';
import { pageRoute, withBasePath } from '@/lib/utils';

const PAGE_KEYS = ['home', 'about_us', 'services', 'contact'] as const;

function navigate(pageKey: string) {
  window.location.href = withBasePath(pageRoute(pageKey));
}

function NavLabel({ pageKey, value }: { pageKey: string; value: string }) {
  if (pageKey === 'home')
    return <span data-preview-field-path="common.navLabels.home">{value}</span>;
  if (pageKey === 'about_us')
    return (
      <span data-preview-field-path="common.navLabels.about_us">{value}</span>
    );
  if (pageKey === 'services')
    return (
      <span data-preview-field-path="common.navLabels.services">{value}</span>
    );
  return (
    <span data-preview-field-path="common.navLabels.contact">{value}</span>
  );
}

export default function SiteChrome({ children }: { children: ReactNode }) {
  const siteData = useSiteData();
  const pathname = usePathname();
  const content = contentObject(siteData.content);
  const common = contentObject(content.common);
  const navLabels = contentObject(common.navLabels);
  const enabledPages = siteData.requirements?.requiredPages ??
    siteData.template?.structure?.pages ?? ['home', 'contact'];
  const navPages = PAGE_KEYS.filter((page) => enabledPages.includes(page));
  const logoUrl = contentText(common.logoUrl);
  const websiteTitle = contentText(common.websiteTitle);
  const shortDescription = contentText(common.shortDescription);
  const theme = contentObject(siteData.template?.structure?.theme);
  const themeStyle = {
    '--brand-color': contentText(theme.primaryColor) || '#2563eb',
    '--brand-secondary': contentText(theme.secondaryColor) || '#0f172a',
    '--brand-accent': contentText(theme.accentColor) || '#14b8a6',
    '--page-background': contentText(theme.backgroundColor) || '#ffffff',
    '--page-text': contentText(theme.textColor) || '#0f172a',
    '--hero-min-height': contentText(theme.heroMinHeight) || '72vh',
    '--section-padding': contentText(theme.sectionPadding) || '5rem',
    '--base-size': contentText(theme.baseSize) || '16px',
    '--heading-font': contentText(theme.headingFont) || 'Inter, sans-serif',
    fontFamily: contentText(theme.bodyFont) || 'Inter, sans-serif',
  } as CSSProperties;

  return (
    <div className="site-shell" style={themeStyle}>
      <header className="site-header">
        <button
          type="button"
          className="brand"
          onClick={() => navigate('home')}
        >
          <img
            src={withBasePath(logoUrl || '/placeholder.svg')}
            alt={websiteTitle}
            data-preview-field-path="common.logoUrl"
          />
          <span data-preview-field-path="common.websiteTitle">
            {websiteTitle}
          </span>
        </button>
        <nav className="site-nav">
          {navPages.map((pageKey) => (
            <button
              type="button"
              key={pageKey}
              data-target-page={pageKey}
              className={pathname === pageRoute(pageKey) ? 'active' : ''}
              onClick={() => navigate(pageKey)}
            >
              <NavLabel
                pageKey={pageKey}
                value={contentText(navLabels[pageKey])}
              />
            </button>
          ))}
        </nav>
        {enabledPages.includes('contact') ? (
          <button
            type="button"
            data-target-page="contact"
            className="header-cta"
            onClick={() => navigate('contact')}
          >
            <span data-preview-field-path="common.headerCtaLabel">
              {contentText(common.headerCtaLabel)}
            </span>
          </button>
        ) : (
          <span
            data-target-page="contact"
            className="header-cta unavailable"
            data-preview-field-path="common.headerCtaLabel"
          >
            {contentText(common.headerCtaLabel)}
          </span>
        )}
      </header>
      <main>{children}</main>
      <footer className="site-footer">
        <div>
          <h2 data-preview-field-path="common.footerHeading">
            {contentText(common.footerHeading)}
          </h2>
          <p data-preview-field-path="common.shortDescription">
            {shortDescription}
          </p>
        </div>
        <nav className="footer-nav">
          {PAGE_KEYS.map((pageKey) =>
            enabledPages.includes(pageKey) ? (
              <button
                type="button"
                key={pageKey}
                data-target-page={pageKey}
                onClick={() => navigate(pageKey)}
              >
                <NavLabel
                  pageKey={pageKey}
                  value={contentText(navLabels[pageKey])}
                />
              </button>
            ) : (
              <span
                className="unavailable"
                key={pageKey}
                data-target-page={pageKey}
              >
                <NavLabel
                  pageKey={pageKey}
                  value={contentText(navLabels[pageKey])}
                />
              </span>
            ),
          )}
        </nav>
        <p data-preview-field-path="common.copyright">
          {contentText(common.copyright)}
        </p>
      </footer>
    </div>
  );
}
