import type { LibraryFacet } from '../screens/library/libraryFacets';
import type { NavigatorScreenParams } from '@react-navigation/native';
import type { Facet } from '../prefs/prefsStore';

export type TitleParams = { titleId: string };

/** Taste routes (Settings stack). */
export type TasteStackParamList = {
  Taste: undefined;
  AddFacet: { facet: Facet };
};

export type DiscoverStackParamList = {
  DiscoverHome: undefined;
  Title: TitleParams;
  Filters: undefined;
};

export type LibraryStackParamList = {
  LibraryHome: undefined;
  LibrarySection: { title: string; facet?: LibraryFacet };
  Title: TitleParams;
};

export type SettingsStackParamList = TasteStackParamList & {
  SettingsHome: undefined;
  ApiKey: { providerId: 'tmdb' | 'omdb' };
  Region: undefined;
  ICloudBackups: undefined;
};

export type SearchStackParamList = {
  SearchHome: { q?: string; focus?: number } | undefined;
  Title: TitleParams;
};

export type TabParamList = {
  DiscoverTab: NavigatorScreenParams<DiscoverStackParamList>;
  SearchTab: NavigatorScreenParams<SearchStackParamList>;
  LibraryTab: NavigatorScreenParams<LibraryStackParamList>;
};

export type RootStackParamList = {
  Tabs: NavigatorScreenParams<TabParamList>;
  Settings: NavigatorScreenParams<SettingsStackParamList>;
  Privacy: undefined;
  ScoreCard: { titleId: string; mediaType: 'movie' | 'tv' };
  WatchMark: { titleId: string; markId?: number; rating?: number };
};
