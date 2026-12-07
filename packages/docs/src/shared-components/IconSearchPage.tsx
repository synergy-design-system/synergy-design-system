import React, {
  FC, MouseEvent, useEffect, useState,
} from 'react';
// We need to import the icon component and the registerIconLibrary function from the direct sources instead of the package,
// as otherwise it is possible, that the icons could not be loaded, as the "registerIconLibrary" function is used from a wrong source
import '../../../components/src/components/icon/icon.js';
import { registerIconLibrary } from '../../../components/src/utilities/icon-library.js';
import {
  sick2018Icons,
  sick2025FilledIcons,
  sick2025OutlineIcons,
} from '../../../assets/dist/index.js';
import { createIconRecommendationLookup } from '../../../metadata/src/public/icon-recommendations.js';
import type { IconRecommendation } from '../../../metadata/src/public/types.js';
// The new material symbols metadata can be found here: https://fonts.google.com/metadata/icons?key=material_symbols&incomplete=true
import materialIconsMetadata from '../materialSymbolsMetadata.json' with { type: 'json' };
import { THEMES, Themes } from './IconSearchPageThemes.js';

const recommendationModules = import.meta.glob<IconRecommendation[]>(
  '../../../metadata/config/icon-recommendations.js',
  { eager: true, import: 'default' },
);
const iconRecommendations = Object.values(recommendationModules)[0];
if (!iconRecommendations) {
  throw new Error('Icon recommendations configuration is unavailable.');
}
const recommendationsByTerm = createIconRecommendationLookup(iconRecommendations);

type FontIcon = {
  name: string,
  categories: Array<string>,
  tags: Array<string>,
};

type MaterialIconsMetadata = {
  icons: Array<FontIcon>
};

const getBundledIconsForMode = (mode: Themes) => {
  switch (mode) {
    case 'sick2018':
      return sick2018Icons;
    case 'sick2025-fill':
      return sick2025FilledIcons;
    case 'sick2025-outline':
    default:
      return sick2025OutlineIcons;
  }
};

const mapIconData = (icons: Record<string, string>, mode: Themes) => Object.keys(icons).map((iconName) => {
  let customIconsName = iconName;
  // Unfortunately we need a special handling for the sick2025_filled icons, as the naming is different from the other icons. They have a suffix of "_fill" in the name.
  if (mode === 'sick2025-fill') {
    customIconsName = customIconsName.replace(/_fill$/, ''); // Remove the "_fill" suffix only if it's at the end
  }
  // Sometimes there are two types of icon with the same name. The first one is always the new Material Symbols version, the second one is the old Material Icons version.
  // We just take the new version
  const metadata = ((materialIconsMetadata as MaterialIconsMetadata)?.icons || []).find((icon: FontIcon) => (icon.name === customIconsName));
  return {
    categories: metadata && (metadata.categories.length > 0 || mode === 'sick2018') ? metadata.categories : ['No category'],
    name: iconName,
    tags: metadata ? metadata.tags : [],
  };
});

const getIconsforMode = (mode: Themes): FontIcon[] => {
  switch (mode) {
    case 'sick2018':
      return mapIconData(sick2018Icons, mode);
    case 'sick2025-fill':
      return mapIconData(sick2025FilledIcons, mode);
    case 'sick2025-outline':
    default:
      return mapIconData(sick2025OutlineIcons, mode);
  }
};

const filterForCategory = (category: string) => (icon: FontIcon) => icon.categories && icon.categories.includes(category);

const filterForSearchTerm = (searchTerm: string, mode: Themes) => (icon: FontIcon) => {
  const recommendation = mode === 'sick2018' ? undefined : recommendationsByTerm.get(searchTerm.trim());
  const recommendedName = recommendation && (mode === 'sick2025-fill' ? `${recommendation.icon}_fill` : recommendation.icon);
  return searchTerm === '' || icon.name.includes(searchTerm) || icon.tags.some(tag => tag.includes(searchTerm)) || icon.name === recommendedName;
};

const getIconsForCategoryAndSearchTerm = (icons: FontIcon[]) => (category: string, searchTerm: string, mode: Themes): string[] => icons
  .filter(filterForCategory(category))
  .filter(filterForSearchTerm(searchTerm, mode))
  .map((icon: FontIcon) => icon.name);

const getCategoriesWithIcons = (icons: FontIcon[]) => (searchTerm: string, mode: Themes): string[] => {
  const categories = new Set<string>();
  icons.forEach((icon: FontIcon) => {
    if (filterForSearchTerm(searchTerm, mode)(icon)) {
      icon.categories.forEach((category: string) => categories.add(category));
    }
  });
  return Array.from(categories).sort((a, b) => a.localeCompare(b));
};

const copyToClipboard = async (event: MouseEvent) => {
  const target = event.currentTarget as HTMLElement;
  try {
    const value = target.dataset.iconName || '';
    await navigator.clipboard.writeText(value);
  } catch (e) {
    // eslint-disable-next-line no-console
    console.error('Could not copy value to clipboard. Error was:', e);
  }
};

const registerIcons = () => {
  THEMES.forEach((theme) => {
    const bundledIcons = getBundledIconsForMode(theme);
    registerIconLibrary(theme, {
      mutator: svg => svg.setAttribute('fill', 'currentColor'),
      resolver: (name) => {
        if (name in bundledIcons) {
          const defaultName = name as keyof typeof bundledIcons;
          return `data:image/svg+xml,${encodeURIComponent(bundledIcons[defaultName])}`;
        }
        return '';
      },
    });
  });
};

type Props = {
  mode: Themes;
  searchTerm: string;
};

const IconResult: FC<{ icon: string; mode: Themes; recommended: boolean }> = ({ icon, mode, recommended }) => (
  <div
    style={{
      alignItems: 'center',
      backgroundColor: recommended ? 'var(--syn-color-primary-100)' : undefined,
      cursor: 'pointer',
      display: 'flex',
      flexDirection: 'column',
    }}
    data-icon-name={icon}
    // eslint-disable-next-line @typescript-eslint/no-misused-promises
    onClick={copyToClipboard}
  >
    <span data-icon-name={icon} style={{ fontSize: 'var(--syn-font-size-x-small)' }}>{icon}</span>
    <syn-icon data-icon-name={icon} style={{ fontSize: 'var(--syn-font-size-2x-large)' }} name={icon} library={mode}></syn-icon>
    {recommended && <span data-icon-name={icon}>Recommended</span>}
  </div>
);

export const IconsSearchPage: FC<Props> = ({ mode = 'sick2018', searchTerm = '' }) => {
  const [categories, setCategories] = useState<Array<string>>([]);
  const [iconsCache, setIconsCache] = useState<Array<FontIcon>>([]);

  useEffect(() => {
    registerIcons();
  }, []);

  useEffect(() => {
    setIconsCache(getIconsforMode(mode));
  }, [mode]);

  useEffect(() => {
    setCategories(getCategoriesWithIcons(iconsCache)(searchTerm, mode));
  }, [searchTerm, iconsCache, mode]);

  const recommendation = mode === 'sick2018' ? undefined : recommendationsByTerm.get(searchTerm.trim());
  const recommendedName = recommendation && (mode === 'sick2025-fill' ? `${recommendation.icon}_fill` : recommendation.icon);

  return (
    <>
      <div style={{ marginTop: 'calc(var(--syn-spacing-2x-large)*-1)' }}>
        {recommendedName && iconsCache.some(icon => icon.name === recommendedName) && (
          <div>
            <h2 style={{ marginTop: 'var(--syn-spacing-3x-large)' }}>Recommended</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, 150px)' }}>
              <IconResult icon={recommendedName} mode={mode} recommended />
            </div>
          </div>
        )}
        {categories.map((category) => (
          <div key={category}>
            <h2 style={{ marginTop: 'var(--syn-spacing-3x-large)' }} id={category}>{category}</h2>
            <div
              style={{
                columnGap: 'var(--syn-spacing-small)', display: 'grid', gridTemplateColumns: 'repeat(auto-fill, 150px)', rowGap: 'var(--syn-spacing-x-large)',
              }}
            >
              {getIconsForCategoryAndSearchTerm(iconsCache)(category, searchTerm, mode).map((icon) => (
                <IconResult
                  key={icon}
                  icon={icon}
                  mode={mode}
                  recommended={icon === recommendedName}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export const RecommendedIconsPage: FC<{ searchTerm: string }> = ({ searchTerm }) => {
  useEffect(() => {
    registerIcons();
  }, []);

  const recommendations = iconRecommendations
    .filter(recommendation => recommendation.terms.some(term => term.includes(searchTerm.trim()))
      || recommendation.icon.includes(searchTerm.trim()))
    .toSorted((a, b) => a.terms[0].localeCompare(b.terms[0]));

  return (
    <div
      style={{
        display: 'grid',
        gap: 'var(--syn-spacing-large)',
        gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 200px), 1fr))',
        maxWidth: 'calc(800px + var(--syn-spacing-large) + var(--syn-spacing-large) + var(--syn-spacing-large))',
      }}
    >
      <p style={{ gridColumn: '1 / -1', margin: 0 }}>
        This curated list recommends icons for different actions and use cases.
      </p>
      {recommendations.map(recommendation => (
        <div
          key={recommendation.terms[0]}
          style={{
            border: '1px solid var(--syn-color-neutral-200)',
            borderRadius: 'var(--syn-border-radius-medium)',
            overflowWrap: 'anywhere',
            padding: 'var(--syn-spacing-large)',
            textAlign: 'center',
          }}
        >
          <button
            type="button"
            aria-label={`Copy ${recommendation.icon} icon name`}
            data-icon-name={recommendation.icon}
            style={{
              alignItems: 'center',
              background: 'transparent',
              border: 0,
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              gap: 'var(--syn-spacing-small)',
              padding: 0,
              width: '100%',
            }}
            // eslint-disable-next-line @typescript-eslint/no-misused-promises
            onClick={copyToClipboard}
          >
            <span style={{ fontSize: 'var(--syn-font-size-small)' }}>{recommendation.terms.join(', ')}</span>
            {recommendation.terms[0] !== recommendation.icon && (
              <span style={{ fontSize: 'var(--syn-font-size-x-small)' }}>{recommendation.icon}</span>
            )}
            <syn-icon
              aria-hidden="true"
              name={recommendation.icon}
              library="sick2025-outline"
              style={{ fontSize: 'var(--syn-font-size-2x-large)' }}
            ></syn-icon>
          </button>
          <p style={{ fontSize: 'var(--syn-font-size-small)', marginBottom: 0 }}>{recommendation.description}</p>
          {recommendation.reason && (
            <p style={{ fontSize: 'var(--syn-font-size-small)', marginBottom: 0 }}>{recommendation.reason}</p>
          )}
        </div>
      ))}
    </div>
  );
};
