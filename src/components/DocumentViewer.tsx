import 'fast-text-encoding';
import React from 'react';
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import mammoth from 'mammoth/mammoth.browser';
import { THEME } from '../theme';
import { useDocumentLoader } from '../hooks/useDocumentLoader';

export type PickedDoc = {
  uri?: string;
  base64?: string;
  name?: string | null;
};

type Props = {
  doc: PickedDoc;
  onClose: () => void;
};

export function DocumentViewer({ doc, onClose }: Props): React.JSX.Element {
  const { loading, error, result: text } = useDocumentLoader(
    doc,
    async buffer => {
      const res = await mammoth.extractRawText({ arrayBuffer: buffer });
      return res.value || '(empty document)';
    },
  );

  return (
    <View style={styles.container}>

      {/* ── Header ── */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={onClose}
          style={styles.backBtn}
          accessibilityLabel="Go back"
          accessibilityRole="button">
          <Text style={styles.backArrow}>←</Text>
          <Text style={styles.backText}>Back</Text>
        </TouchableOpacity>

        <View style={styles.titleBlock}>
          <Text style={styles.title} numberOfLines={1}>
            {doc.name ?? 'Document'}
          </Text>
          <Text style={styles.subtitle}>Plain text</Text>
        </View>
      </View>

      {/* ── Thin accent line ── */}
      <View style={styles.accentLine} />

      {/* ── Body ── */}
      <View style={styles.body}>
        {loading && (
          <View style={styles.center}>
            <ActivityIndicator color={THEME.primary} size="large" />
            <Text style={styles.muted}>Reading document…</Text>
          </View>
        )}

        {!loading && error && (
          <View style={styles.center}>
            <Text style={styles.errorLabel}>Unable to open file</Text>
            <Text style={styles.errorText}>{error}</Text>
          </View>
        )}

        {!loading && !error && text !== null && (
          <ScrollView
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}>
            <Text style={styles.docText}>{text}</Text>
          </ScrollView>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: THEME.bg,
  },

  // ── Header ──
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 52,
    paddingBottom: 16,
    gap: 16,
    backgroundColor: THEME.bgDeep,
  },
  backBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingRight: 4,
  },
  backArrow: {
    color: THEME.primary,
    fontSize: 18,
    fontWeight: '300',
  },
  backText: {
    color: THEME.primary,
    fontSize: 13,
    fontWeight: '500',
    letterSpacing: 0.5,
  },
  titleBlock: {
    flex: 1,
    gap: 2,
  },
  title: {
    color: THEME.text,
    fontSize: 15,
    fontWeight: '600',
    letterSpacing: 0.2,
  },
  subtitle: {
    color: THEME.muted,
    fontSize: 11,
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  accentLine: {
    height: 1,
    backgroundColor: THEME.borderLight,
    marginHorizontal: 20,
    opacity: 0.6,
  },

  // ── Body ──
  body: {
    flex: 1,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    paddingHorizontal: 32,
  },
  muted: {
    color: THEME.muted,
    fontSize: 13,
    letterSpacing: 0.4,
  },
  errorLabel: {
    color: THEME.danger,
    fontSize: 15,
    fontWeight: '600',
  },
  errorText: {
    color: THEME.muted,
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 20,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingVertical: 28,
    paddingBottom: 60,
  },
  docText: {
    color: THEME.textSoft,
    fontSize: 15,
    lineHeight: 26,
    letterSpacing: 0.1,
  },
});
