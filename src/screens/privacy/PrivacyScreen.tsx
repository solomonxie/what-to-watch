import React, { useEffect } from 'react';
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { openSourceCode, SOURCE_URL } from '../../config/links';
import { getKv, setKv } from '../../db/repositories/kvRepo';
import { isDemo } from '../../demo/demoMode';
import { t } from '../../i18n';
import type { RootStackParamList } from '../../navigation/types';
import { space, type, useColors } from '../../ui/theme';

const SEEN = 'privacy.noteSeen';

export async function needsPrivacyNote(): Promise<boolean> {
  return !isDemo() && !(await getKv(SEEN));
}

type Props = NativeStackScreenProps<RootStackParamList, 'Privacy'>;

export function PrivacyScreen({ navigation }: Props) {
  const c = useColors();
  const insets = useSafeAreaInsets();
  const ios = Platform.OS === 'ios';

  // Unmount covers the button, swipe-down and Android back.
  useEffect(
    () => () => {
      setKv(SEEN, '1').catch(() => {});
    },
    [],
  );

  return (
    <View
      style={[
        styles.sheet,
        { backgroundColor: c.card, paddingTop: ios ? 0 : insets.top },
      ]}
    >
      {ios ? (
        <View style={[styles.grabber, { backgroundColor: c.tertiary }]} />
      ) : null}
      <ScrollView contentContainerStyle={styles.content}>
        <View style={[styles.lock, styles.green]}>
          <Text style={styles.lockGlyph}>🔒</Text>
        </View>
        <Text style={[styles.title, { color: c.text }]}>
          {t('Your watch list\nlives on this phone')}
        </Text>
        <Text style={[styles.sub, { color: c.secondary }]}>
          {t('No account, no ads, no tracking.')}
        </Text>
        <Item
          glyph="📱"
          tint={styles.blue}
          title={t('Kept on your device')}
          body={t(
            'Your lists and ratings are stored here. There are no What to Watch servers.',
          )}
        />
        {ios ? (
          <Item
            glyph="☁️"
            tint={styles.purple}
            title={t('Your own iCloud')}
            body={t(
              'Backup to your iCloud Drive is on by default when available. Turn it off in Settings anytime.',
            )}
          />
        ) : null}
        <Item
          glyph="🌐"
          tint={styles.yellow}
          title={t('Movie lookups')}
          body={t(
            'With your own TMDB key, what you search, open or import is looked up on TMDB, and posters load from it. An OMDb key also sends OMDb the IDs of titles you open.',
          )}
        />
        <Item
          glyph="🧑‍💻"
          tint={styles.green}
          title={t('Open source')}
          body={t('Anyone can read the code and check these promises.')}
        >
          <Text
            style={[styles.body, { color: c.accent }]}
            accessibilityRole="link"
            onPress={openSourceCode}
          >
            {SOURCE_URL.replace('https://', '')}
          </Text>
        </Item>
      </ScrollView>
      <Pressable
        accessibilityRole="button"
        onPress={() => navigation.goBack()}
        style={[
          styles.button,
          {
            backgroundColor: c.accent,
            marginBottom: Math.max(insets.bottom, space.l),
          },
        ]}
      >
        <Text style={styles.buttonText}>{t('Got it')}</Text>
      </Pressable>
    </View>
  );
}

function Item({
  glyph,
  tint,
  title,
  body,
  children,
}: {
  glyph: string;
  tint: { backgroundColor: string };
  title: string;
  body: string;
  children?: React.ReactNode;
}) {
  const c = useColors();
  return (
    <View style={styles.item}>
      <View style={[styles.icon, tint]}>
        <Text style={styles.glyph}>{glyph}</Text>
      </View>
      <View style={styles.itemText}>
        <Text style={[styles.itemTitle, { color: c.text }]}>{title}</Text>
        <Text style={[styles.body, { color: c.secondary }]}>{body}</Text>
        {children}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  sheet: { flex: 1 },
  grabber: {
    width: 36,
    height: 5,
    borderRadius: 3,
    alignSelf: 'center',
    marginTop: space.s,
  },
  content: { paddingHorizontal: space.xl, paddingVertical: space.xl },
  lock: {
    width: 56,
    height: 56,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginBottom: space.m,
  },
  lockGlyph: { fontSize: 28 },
  title: { ...type.title, textAlign: 'center', marginBottom: space.s },
  sub: { fontSize: 15, textAlign: 'center', marginBottom: space.xl },
  item: { flexDirection: 'row', gap: space.m, marginBottom: space.l },
  icon: {
    width: 32,
    height: 32,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },
  glyph: { fontSize: 17 },
  itemText: { flex: 1, gap: 2 },
  itemTitle: { fontSize: 15, fontWeight: '600' },
  body: { fontSize: 14, lineHeight: 19 },
  blue: { backgroundColor: 'rgba(59,130,246,0.2)' },
  purple: { backgroundColor: 'rgba(139,92,246,0.2)' },
  yellow: { backgroundColor: 'rgba(234,179,8,0.2)' },
  green: { backgroundColor: 'rgba(52,211,153,0.2)' },
  button: {
    marginHorizontal: space.xl,
    marginTop: space.s,
    minHeight: 50,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: { color: '#FFFFFF', fontSize: 17, fontWeight: '700' },
});
