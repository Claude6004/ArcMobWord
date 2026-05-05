import 'fast-text-encoding';
import React from 'react';
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { WebView } from 'react-native-webview';
import mammoth from 'mammoth/mammoth.browser';
import { THEME } from '../theme';
import { useDocumentLoader } from '../hooks/useDocumentLoader';
import type { PickedDoc } from './DocumentViewer';

type Props = {
  doc: PickedDoc;
  onClose: () => void;
};

function buildHtml(body: string): string {
  return `<!DOCTYPE html>
<html>
<head>
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<style>
  @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=DM+Sans:wght@300;400;500&display=swap');

  * { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    font-family: 'DM Sans', -apple-system, sans-serif;
    font-size: 15px;
    font-weight: 300;
    line-height: 1.75;
    color: #b8b2a7;
    background: #080b14;
    padding: 24px 20px 48px;
  }

  h1, h2, h3, h4, h5, h6 {
    font-family: 'DM Serif Display', Georgia, serif;
    color: #e8e4dc;
    margin: 1.4em 0 0.5em;
    font-weight: 400;
    letter-spacing: -0.3px;
  }
  h1 { font-size: 26px; line-height: 1.25; }
  h2 { font-size: 20px; }
  h3 { font-size: 17px; }

  p { margin: 0.7em 0; }

  table {
    width: 100%;
    border-collapse: collapse;
    margin: 1.4em 0;
    font-size: 13px;
  }
  th {
    background: #0d1120;
    color: #c8a96e;
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    padding: 10px 12px;
    border-bottom: 1px solid rgba(200,169,110,0.2);
    text-align: left;
  }
  td {
    padding: 9px 12px;
    border-bottom: 1px solid #1a2035;
    vertical-align: top;
    color: #b8b2a7;
  }
  tr:last-child td { border-bottom: none; }

  img {
    max-width: 100%;
    height: auto;
    border-radius: 10px;
    margin: 0.8em 0;
    opacity: 0.9;
  }

  ul, ol { padding-left: 1.4em; margin: 0.7em 0; }
  li { margin: 0.25em 0; }

  strong { color: #e8e4dc; font-weight: 500; }
  em { color: #c8a96e; font-style: normal; }
  a { color: #4a7fa5; text-decoration: none; pointer-events: none; }

  hr {
    border: none;
    border-top: 1px solid rgba(200,169,110,0.15);
    margin: 2em 0;
  }

  blockquote {
    border-left: 2px solid #c8a96e;
    padding-left: 16px;
    margin: 1em 0;
    color: #6b6660;
    font-style: italic;
  }

  code {
    background: #0d1120;
    color: #c8a96e;
    padding: 2px 6px;
    border-radius: 4px;
    font-size: 13px;
  }
</style>
</head>
<body>${body}</body>
</html>`;
}

export function AdvancedDocumentViewer({ doc, onClose }: Props): React.JSX.Element {
  const { loading, error, result: html } = useDocumentLoader(
    doc,
    async buffer => {
      const res = await mammoth.convertToHtml({ arrayBuffer: buffer });
      return res.value || '<p>(empty document)</p>';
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
          <Text style={styles.subtitle}>Full rendering</Text>
        </View>

        <View style={styles.badge}>
          <Text style={styles.badgeText}>ADV</Text>
        </View>
      </View>

      {/* ── Thin accent line ── */}
      <View style={styles.accentLine} />

      {/* ── Body ── */}
      <View style={styles.body}>
        {loading && (
          <View style={styles.center}>
            <ActivityIndicator color={THEME.primary} size="large" />
            <Text style={styles.muted}>Rendering document…</Text>
          </View>
        )}

        {!loading && error && (
          <View style={styles.center}>
            <Text style={styles.errorLabel}>Unable to render</Text>
            <Text style={styles.errorText}>{error}</Text>
          </View>
        )}

        {!loading && !error && html !== null && (
          <WebView
            source={{ html: buildHtml(html) }}
            style={styles.webview}
            originWhitelist={[]}
            javaScriptEnabled={false}
            scrollEnabled
          />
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
    gap: 12,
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
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: THEME.borderLight,
    backgroundColor: THEME.primaryDim,
  },
  badgeText: {
    color: THEME.primary,
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 2,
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
  webview: {
    flex: 1,
    backgroundColor: THEME.bg,
  },
});
